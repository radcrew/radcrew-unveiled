import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, Loader2 } from "lucide-react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { streamChatMessage } from "@/lib/chatbot-api";
import { announceOverlayOpened, useChatRequests, useCloseOnOtherOverlayOpen } from "@/lib/overlay-events";
import { TypingDots } from "./TypingDots";
import { WELCOME_MESSAGE, type ChatMessage } from "./types";

const SUGGESTIONS = [
  "What does radcrew specialize in?",
  "How quickly can you start a project?",
  "Do you build on Solana?",
];

/**
 * Marks the launcher and the panel as the widget's own surfaces, so a
 * pointerdown can be tested with `closest()` instead of element refs.
 *
 * A ref would be the obvious choice, but the panel is a direct child of
 * `AnimatePresence`, and framer-motion's `PopChild` reads `children.props.ref`
 * to compose its own ref. On React 18 that property is React's warning getter,
 * so passing a ref there logs "`ref` is not a prop" on every open. The ref
 * still resolves (framer-motion falls back to `element.ref`), but the console
 * noise is not worth it when hit-testing does not need a ref at all.
 */
const OWN_SURFACE_ATTR = "data-chat-surface";

/** Renders the assistant's Markdown (summary + bullet lists) as real HTML. */
const MARKDOWN_COMPONENTS: Components = {
  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
  ul: ({ children }) => <ul className="my-1.5 list-disc space-y-1 pl-4 last:mb-0">{children}</ul>,
  ol: ({ children }) => <ol className="my-1.5 list-decimal space-y-1 pl-4 last:mb-0">{children}</ol>,
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  // Backend strips links/URLs; render any stray anchor text without a navigable link.
  a: ({ children }) => <span className="underline">{children}</span>,
  h1: ({ children }) => <p className="mb-1 font-semibold">{children}</p>,
  h2: ({ children }) => <p className="mb-1 font-semibold">{children}</p>,
  h3: ({ children }) => <p className="mb-1 font-semibold">{children}</p>,
};

/**
 * Width cap shared by answer bubbles and the hint chips under them. Both are
 * children of the same scroll container, so one value keeps their edges aligned.
 */
const BUBBLE_MAX_WIDTH = "max-w-[85%]";

/** Tappable questions: the openers before the first message, and the follow-up hints after an answer. */
const SuggestionChips = ({
  items,
  label,
  onPick,
}: {
  items: string[];
  label: string;
  onPick: (item: string) => void;
}) => (
  <div role="group" aria-label={label} className={`flex ${BUBBLE_MAX_WIDTH} flex-col gap-2 pt-1`}>
    {items.map((item) => (
      <button
        key={item}
        type="button"
        onClick={() => onPick(item)}
        className="rounded-xl px-3 py-2 text-left text-xs transition-all duration-200 hover:scale-[1.02]"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(138,164,255,0.3)",
          color: "#E4E6EA",
        }}
      >
        {item}
      </button>
    ))}
  </div>
);

/** Matches floating control height for panel stacking above the launcher. */
const CHAT_FLOAT_BUTTON_PX = 56;
const FLOAT_PANEL_GAP_PX = 12;
/** Distance from the viewport bottom edge (matches `bottom-6`). */
const FLOAT_BOTTOM_PX = 24;

export const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [streamStarted, setStreamStarted] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useCloseOnOtherOverlayOpen("chat", () => setOpen(false));

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(`[${OWN_SURFACE_ATTR}]`)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, pending, open]);

  useEffect(() => {
    if (!open) return;
    if (messages.length > 0) return;
    const t = window.setTimeout(() => {
      setMessages([WELCOME_MESSAGE]);
    }, 300);
    return () => window.clearTimeout(t);
  }, [open, messages.length]);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 400);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const canSend = draft.trim().length >= 2 && !pending;

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (trimmed.length < 2 || pending) return;

    const history = messages
      .filter((m) => m.id !== "welcome")
      .slice(-12)
      .map((m) => ({
        role: m.role,
        content: m.content.slice(0, 2000),
      }));

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const assistantId = `a-${Date.now()}`;

    setMessages((m) => [...m, userMsg, { id: assistantId, role: "assistant", content: "" }]);
    setDraft("");
    setErrorBanner(null);
    setPending(true);
    setStreamStarted(false);

    try {
      await streamChatMessage(
        trimmed,
        {
          onChunk: (chunk) => {
            setStreamStarted(true);
            setMessages((existing) =>
              existing.map((msg) =>
                msg.id === assistantId ? { ...msg, content: `${msg.content}${chunk}` } : msg,
              ),
            );
          },
          onHints: (hints) => {
            setMessages((existing) =>
              existing.map((msg) => (msg.id === assistantId ? { ...msg, hints } : msg)),
            );
          },
        },
        history,
      );
    } catch (err) {
      setMessages((existing) =>
        existing.filter((msg) => !(msg.id === assistantId && msg.content.trim().length === 0)),
      );
      setErrorBanner(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setPending(false);
      setStreamStarted(false);
    }
  };

  // Another part of the page (the home page's lab section) asked to open the
  // chat, maybe with a question to ask straight away.
  useChatRequests((question) => {
    setOpen(true);
    announceOverlayOpened("chat");
    if (question) void sendMessage(question);
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(draft);
  };

  // Only the newest answer offers follow-ups, so the transcript doesn't
  // accumulate rows of stale chips. The armed hint reads from the same value,
  // which is what keeps the placeholder and the first chip from disagreeing.
  const lastMessage = messages[messages.length - 1];
  const activeHints =
    !pending && lastMessage?.role === "assistant" ? lastMessage.hints ?? [] : [];
  const activeHint = activeHints[0] ?? null;

  /**
   * Tab asks the armed hint. It only claims the key when there is nothing else
   * the press could mean: forward Tab, empty draft, hint available. Shift+Tab
   * and any typed character both hand the key back, so focus is never trapped.
   */
  const onInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Tab" || e.shiftKey) return;
    if (!activeHint || draft.trim().length > 0) return;
    e.preventDefault();
    void sendMessage(activeHint);
  };

  // The panel is 360px wide, so an over-long hint would be clipped mid-word by
  // the input. Cut it deliberately; the full question is on the chip above.
  const placeholder = activeHint
    ? activeHint.length > 38
      ? `${activeHint.slice(0, 37)}…`
      : activeHint
    : "Ask anything about radcrew…";

  const showSuggestions =
    messages.filter((m) => m.role === "user").length === 0 && !pending && !streamStarted;

  const panelBottomPx = FLOAT_BOTTOM_PX + CHAT_FLOAT_BUTTON_PX + FLOAT_PANEL_GAP_PX;

  return (
    <>
      <motion.button
        {...{ [OWN_SURFACE_ATTR]: "launcher" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        type="button"
        onClick={() =>
          setOpen((v) => {
            const next = !v;
            if (next) announceOverlayOpened("chat");
            return next;
          })
        }
        aria-expanded={open}
        aria-controls="radcrew-chat-panel"
        className="group pointer-events-auto fixed bottom-6 right-6 z-[60] flex items-center gap-2.5 rounded-full border-2 border-primary bg-[#111317] px-5 py-3.5 text-white shadow-2xl ring-1 ring-primary/30 transition-all duration-300 hover:bg-[#181B21] hover:ring-primary/50"
        style={{
          boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(138,164,255,0.3)",
        }}
      >
        <Sparkles className="h-4 w-4 text-primary transition-transform duration-300 group-hover:rotate-12" />
        <span className="text-sm font-light uppercase tracking-widest">Ask radcrew</span>
        <span className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-primary opacity-75" />
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-primary" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            {...{ [OWN_SURFACE_ATTR]: "panel" }}
            id="radcrew-chat-panel"
            role="dialog"
            aria-label="RadCrew chat"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto fixed right-6 z-[55] flex w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl shadow-2xl"
            style={{
              bottom: `${panelBottomPx}px`,
              height: "520px",
              background: "#111317",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
            }}
          >
            <div
              className="flex items-center justify-between border-b px-5 py-4"
              style={{ borderColor: "rgba(255,255,255,0.08)", background: "#0C0D10" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  style={{ background: "rgba(138,164,255,0.15)", border: "1px solid rgba(138,164,255,0.3)" }}
                >
                  <Sparkles className="h-4 w-4" style={{ color: "#8AA4FF" }} />
                </div>
                <div>
                  <div className="text-sm font-light uppercase tracking-widest text-white">radcrew</div>
                  <div className="text-xs" style={{ color: "rgba(138,164,255,0.8)" }}>
                    AI Assistant
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4 text-white/60" />
              </button>
            </div>

            {errorBanner ? (
              <div className="border-b border-amber-200/40 bg-amber-50 px-4 py-2 text-xs text-amber-950">{errorBanner}</div>
            ) : null}

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" style={{ scrollbarWidth: "thin" }}>
              {messages.map((msg, index) => {
                const hints = index === messages.length - 1 ? activeHints : [];

                return (
                  <Fragment key={msg.id}>
                    <div className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`${BUBBLE_MAX_WIDTH} rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === "user" ? "rounded-br-sm text-background" : "rounded-bl-sm"
                        }`}
                        style={
                          msg.role === "user"
                            ? { background: "#2E5BFF", color: "#FFFFFF" }
                            : {
                                background: "rgba(255,255,255,0.05)",
                                color: "#E4E6EA",
                                border: "1px solid rgba(255,255,255,0.08)",
                              }
                        }
                      >
                        {msg.role === "assistant" ? (
                          msg.content ? (
                            <div className="break-words">
                              <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN_COMPONENTS}>
                                {msg.content}
                              </ReactMarkdown>
                            </div>
                          ) : pending && !streamStarted ? (
                            <TypingDots />
                          ) : null
                        ) : (
                          msg.content
                        )}
                      </div>
                    </div>

                    {hints.length > 0 ? (
                      <SuggestionChips
                        items={hints}
                        label="Suggested follow-up questions"
                        onPick={(hint) => void sendMessage(hint)}
                      />
                    ) : null}
                  </Fragment>
                );
              })}

              {showSuggestions ? (
                <SuggestionChips
                  items={SUGGESTIONS}
                  label="Suggested questions"
                  onPick={(suggestion) => void sendMessage(suggestion)}
                />
              ) : null}

              <div ref={bottomRef} />
            </div>

            <div className="border-t px-4 pb-4 pt-3" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
              <form onSubmit={onSubmit} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={onInputKeyDown}
                    placeholder={placeholder}
                    aria-label="Ask radcrew a question"
                    aria-keyshortcuts={activeHint ? "Tab" : undefined}
                    aria-describedby={activeHint ? "radcrew-chat-hint-shortcut" : undefined}
                    disabled={pending}
                    className={`w-full rounded-xl py-3 pl-4 text-sm outline-none transition-all placeholder:text-white/40 disabled:opacity-50 ${
                      activeHint ? "pr-14" : "pr-4"
                    }`}
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#F2F3F5",
                    }}
                  />
                  {activeHint ? (
                    <>
                      {/* A placeholder alone doesn't announce a key binding. */}
                      <kbd
                        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-1.5 py-0.5 text-[10px] uppercase tracking-wide"
                        style={{
                          background: "rgba(138,164,255,0.12)",
                          border: "1px solid rgba(138,164,255,0.35)",
                          color: "rgba(255,255,255,0.6)",
                        }}
                      >
                        Tab
                      </kbd>
                      {/* The badge and the truncated placeholder are both visual. */}
                      <span id="radcrew-chat-hint-shortcut" className="sr-only">
                        {`Press Tab to ask: ${activeHint}`}
                      </span>
                    </>
                  ) : null}
                </div>
                <button
                  type="submit"
                  disabled={!canSend}
                  className="flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 hover:scale-105 disabled:opacity-40"
                  style={{ background: "#2E5BFF" }}
                >
                  {pending ? (
                    <Loader2 className="h-4 w-4 animate-spin" style={{ color: "#FFFFFF" }} />
                  ) : (
                    <Send className="h-4 w-4" style={{ color: "#FFFFFF" }} />
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

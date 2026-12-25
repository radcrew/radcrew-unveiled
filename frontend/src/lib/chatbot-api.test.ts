import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchAssistantHealth, streamChatMessage } from "./chatbot-api";

/** Build a fetch Response whose body streams the given SSE text in arbitrary slices. */
function sseResponse(sse: string, slices = 1, ok = true): Response {
  const bytes = new TextEncoder().encode(sse);
  const chunkSize = Math.ceil(bytes.length / slices) || bytes.length;
  let offset = 0;

  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset >= bytes.length) {
        controller.close();
        return;
      }
      controller.enqueue(bytes.slice(offset, offset + chunkSize));
      offset += chunkSize;
    },
  });

  return new Response(body, { status: ok ? 200 : 500 });
}

function event(obj: Record<string, unknown>): string {
  return `data: ${JSON.stringify(obj)}\n\n`;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("streamChatMessage", () => {
  it("emits each chunk to onChunk in order", async () => {
    const sse =
      event({ type: "chunk", content: "Hello" }) +
      event({ type: "chunk", content: " world" }) +
      event({ type: "done" });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(sseResponse(sse)));

    const chunks: string[] = [];
    await streamChatMessage("hi", { onChunk: (c) => chunks.push(c) });

    expect(chunks).toEqual(["Hello", " world"]);
  });

  it("reassembles events split across stream reads", async () => {
    const sse =
      event({ type: "chunk", content: "split" }) + event({ type: "done" });
    // Force the bytes to arrive in many small slices.
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(sseResponse(sse, 8)));

    const chunks: string[] = [];
    await streamChatMessage("hi", { onChunk: (c) => chunks.push(c) });

    expect(chunks).toEqual(["split"]);
  });

  it("sends message and history in the request body", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(sseResponse(event({ type: "done" })));
    vi.stubGlobal("fetch", fetchMock);

    const history = [{ role: "user" as const, content: "earlier" }];
    await streamChatMessage("now", { onChunk: () => {} }, history);

    const [, init] = fetchMock.mock.calls[0];
    expect(JSON.parse(init.body)).toEqual({ message: "now", history });
  });

  it("omits history key when none is provided", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(sseResponse(event({ type: "done" })));
    vi.stubGlobal("fetch", fetchMock);

    await streamChatMessage("solo", { onChunk: () => {} });

    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ message: "solo" });
  });

  it("throws the server error message on a non-ok response", async () => {
    const res = new Response(JSON.stringify({ error: "rate limited" }), {
      status: 500,
    });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(res));

    await expect(
      streamChatMessage("hi", { onChunk: () => {} }),
    ).rejects.toThrow("rate limited");
  });

  it("passes hints to onHints after the answer", async () => {
    const sse =
      event({ type: "chunk", content: "We build software." }) +
      event({ type: "hints", hints: ["How do I start a project?", "Do you work with Rust?"] }) +
      event({ type: "done" });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(sseResponse(sse)));

    const onHints = vi.fn();
    await streamChatMessage("hi", { onChunk: () => {}, onHints });

    expect(onHints).toHaveBeenCalledWith(["How do I start a project?", "Do you work with Rust?"]);
  });

  it("drops malformed hints without failing the stream", async () => {
    const sse =
      event({ type: "chunk", content: "answer" }) +
      event({ type: "hints", hints: "not an array" }) +
      event({ type: "hints", hints: [42, "  ", null] }) +
      event({ type: "done" });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(sseResponse(sse)));

    const chunks: string[] = [];
    const onHints = vi.fn();
    await streamChatMessage("hi", { onChunk: (c) => chunks.push(c), onHints });

    expect(onHints).not.toHaveBeenCalled();
    expect(chunks).toEqual(["answer"]);
  });

  it("ignores a hints event when no onHints handler is given", async () => {
    const sse =
      event({ type: "hints", hints: ["anything?"] }) + event({ type: "done" });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(sseResponse(sse)));

    await expect(streamChatMessage("hi", { onChunk: () => {} })).resolves.toBeUndefined();
  });

  it("ignores unknown event types", async () => {
    // Guards the mixed-version case: a newer backend event must not break an
    // older frontend, since the two Vercel projects deploy independently.
    const sse =
      event({ type: "chunk", content: "kept" }) +
      event({ type: "something-new", payload: 1 }) +
      event({ type: "done" });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(sseResponse(sse)));

    const chunks: string[] = [];
    await streamChatMessage("hi", { onChunk: (c) => chunks.push(c) });

    expect(chunks).toEqual(["kept"]);
  });

  it("throws on an in-stream error event", async () => {
    const sse =
      event({ type: "chunk", content: "partial" }) +
      event({ type: "error", error: "model exploded" });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(sseResponse(sse)));

    await expect(
      streamChatMessage("hi", { onChunk: () => {} }),
    ).rejects.toThrow("model exploded");
  });
});

describe("fetchAssistantHealth", () => {
  const healthResponse = (body: unknown, status = 200) =>
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

  it("reports online with the document count when a provider is configured", async () => {
    vi.stubGlobal("fetch", healthResponse({ ok: true, chunks: 14, provider: "openrouter", embeddings: true }));

    await expect(fetchAssistantHealth()).resolves.toEqual({ online: true, documents: 14 });
  });

  it("is not online when the API is up but has no provider to answer with", async () => {
    vi.stubGlobal("fetch", healthResponse({ ok: true, chunks: 14, provider: "none", embeddings: false }));

    await expect(fetchAssistantHealth()).resolves.toEqual({ online: false, documents: 14 });
  });

  it("returns null for an error status or an unreachable API", async () => {
    vi.stubGlobal("fetch", healthResponse({ error: "down" }, 503));
    await expect(fetchAssistantHealth()).resolves.toBeNull();

    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    await expect(fetchAssistantHealth()).resolves.toBeNull();
  });
});

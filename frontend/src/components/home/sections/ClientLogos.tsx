import { Reveal } from "@components/motion/Reveal";
import { placeholderClients } from "../placeholder-content";

/**
 * The client strip under the hero, in the ruled grid most agency sites use. A
 * client with a `logo` shows the image; the rest are set as wordmarks.
 */
export const ClientLogos = () => (
  <section aria-labelledby="clients-heading" className="border-b border-border">
    <Reveal className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:gap-12">
      <h2 id="clients-heading" className="shrink-0 text-[0.9375rem] font-medium text-muted-foreground md:w-[200px]">
        Teams we have built with
      </h2>
      <ul className="grid flex-1 grid-cols-2 border-l border-t border-border sm:grid-cols-4">
        {placeholderClients.map((client) => (
          <li
            key={client.name}
            className="flex h-20 items-center justify-center border-b border-r border-border px-4 text-center"
          >
            {client.logo ? (
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                className="max-h-8 w-auto max-w-full opacity-70 brightness-0 invert"
              />
            ) : (
              <span className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-white/55">{client.name}</span>
            )}
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
);

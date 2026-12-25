import { Reveal } from "@components/motion/Reveal";

/**
 * Real logos of products RadCrew has shipped, traced from their own sites into
 * white SVGs in public/products/. Each has a height that gives the three marks
 * a similar visual weight, since CRYPTO PETS is much wider than the others.
 * Add client logos here only with the client's permission.
 */
const products = [
  { name: "RadEstate", logo: "/products/radestate.svg", className: "h-7" },
  { name: "Crypto Pets", logo: "/products/cryptopets.svg", className: "h-5" },
  { name: "Forgeng", logo: "/products/forgeng.svg", className: "h-7" },
] as const;

/** The logo strip under the hero, in the ruled grid most agency sites use. */
export const ClientLogos = () => (
  <section aria-labelledby="clients-heading" className="border-b border-border">
    <Reveal className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:gap-12">
      <h2 id="clients-heading" className="shrink-0 text-[0.9375rem] font-medium text-muted-foreground md:w-[200px]">
        Products we have shipped
      </h2>
      <ul className="grid flex-1 grid-cols-1 border-l border-t border-border sm:grid-cols-3">
        {products.map((product) => (
          <li key={product.name} className="flex h-24 items-center justify-center border-b border-r border-border px-6">
            <img
              src={product.logo}
              alt={product.name}
              loading="lazy"
              className={`${product.className} w-auto max-w-full opacity-75 transition-opacity duration-300 hover:opacity-100`}
            />
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
);

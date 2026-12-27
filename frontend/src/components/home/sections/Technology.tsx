import { Marquee } from "@components/motion/Marquee";
import { Reveal } from "@components/motion/Reveal";
import { stack, tickerItems } from "@/content/technology";

/** The SVGs are single-colour black, so each <img> below uses brightness-0 invert to render them white. */
const logoSrc = (slug: string) => `/tech/${slug}.svg`;

export const Technology = () => (
  <section aria-labelledby="tech-heading" className="overflow-hidden bg-muted">
    <div className="container-site flex flex-wrap gap-x-12 gap-y-10 pt-28">
      <div className="flex flex-[1_1_300px] flex-col gap-3.5">
        <p className="eyebrow">Technology</p>
        <h2 id="tech-heading" className="text-[clamp(1.875rem,2.8vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          The stack we run <span className="accent-serif">in production.</span>
        </h2>
      </div>
      <Reveal className="grid min-w-0 flex-[3_1_720px] grid-cols-2 gap-8 md:grid-cols-4">
        {stack.map((column) => (
          <div key={column.group} className="flex flex-col gap-2.5">
            <h3 className="mb-1 text-[0.9375rem] font-medium text-muted-foreground">{column.group}</h3>
            <ul className="leading-[1.9]">
              {column.items.map((item) => (
                <li key={item.name} className="flex items-center gap-2.5">
                  <img
                    src={logoSrc(item.logo)}
                    alt=""
                    width={16}
                    height={16}
                    loading="lazy"
                    className="h-4 w-4 shrink-0 opacity-70 brightness-0 invert"
                  />
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </div>

    {/* Decorative: the same names as the columns above, so it is hidden from assistive tech. */}
    <div
      aria-hidden="true"
      className="mt-[72px] border-t border-border pb-28 pt-7 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <Marquee duration={48}>
        {tickerItems.map((item) => (
          <span
            key={item.name}
            className="flex items-center gap-4 whitespace-nowrap pr-14 text-[1.875rem] font-medium tracking-[-0.02em] text-white/40"
          >
            <img src={logoSrc(item.logo)} alt="" width={30} height={30} loading="lazy" className="h-[30px] w-[30px] opacity-40 brightness-0 invert" />
            {item.name}
          </span>
        ))}
      </Marquee>
    </div>
  </section>
);

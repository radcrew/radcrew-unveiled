import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@components/motion/Reveal";
import { SamplePill } from "@components/SamplePill";
import { journalPosts } from "@/content/journal";

export const Insights = () => (
  <section id="insights" aria-labelledby="insights-heading" className="container-site flex flex-col gap-10 py-28 md:py-32">
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
      <div className="flex flex-col gap-3.5">
        <p className="eyebrow">Insights</p>
        <h2 id="insights-heading" className="section-title">
          Notes <span className="accent-serif">from the work.</span>
        </h2>
      </div>
      <Link to="/journal" className="inline-flex items-center gap-2 py-2.5 font-medium transition-colors hover:text-primary">
        All articles
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
      </Link>
    </div>

    <Reveal className="grid gap-8 md:grid-cols-3">
      {journalPosts.map((post) => (
        <article key={post.slug} className="group relative flex flex-col gap-4">
          <div className="overflow-hidden rounded-xl bg-graphite">
            <img
              src={post.cover}
              alt=""
              loading="lazy"
              className="block aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </div>
          <p className="flex items-center gap-3 text-sm text-muted-foreground">
            {post.tag} · {post.readingTime} read
            <SamplePill note={post.sample} />
          </p>
          <h3 className="text-[1.375rem] font-medium leading-[1.3] tracking-[-0.02em]">
            <Link
              to={`/journal/${post.slug}`}
              className="transition-colors after:absolute after:inset-0 hover:text-primary group-hover:text-primary"
            >
              {post.title}
            </Link>
          </h3>
        </article>
      ))}
    </Reveal>
  </section>
);

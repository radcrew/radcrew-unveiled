import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@components/motion/Reveal";
import { SamplePill } from "@components/SamplePill";
import { journalPosts } from "@/content/journal";
import { formatPostDate } from "@/lib/format-date";
import { NotFound } from "./NotFound";

/**
 * A wide page with a readable column: the header and cover use the full site
 * width, while the body stays near 70 characters a line, with the post's
 * details beside it on wide screens.
 */
export const JournalPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = journalPosts.find((p) => p.slug === slug);

  if (!post) return <NotFound />;


  return (
    <main className="min-h-[100dvh] bg-background pb-32 pt-[calc(var(--site-header-height)+3rem)]">
      <article className="container-site flex flex-col gap-12">
        <Reveal>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All posts
          </Link>
        </Reveal>

        <header className="flex max-w-[1040px] flex-col gap-6">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="text-primary">{post.tag}</span>
            <time dateTime={post.date} className="text-muted-foreground">
              {formatPostDate(post.date)}
            </time>
            <span className="text-muted-foreground">{post.readingTime}</span>
            <SamplePill note={post.sample} />
          </div>
          <h1 className="text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-foreground md:text-6xl lg:text-7xl">
            {post.title}
          </h1>
          <p className="max-w-[760px] text-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
        </header>

        <div className="overflow-hidden rounded-2xl bg-graphite">
          <img src={post.cover} alt="" className="block aspect-[21/9] w-full object-cover" />
        </div>

        <div className="flex flex-wrap gap-x-16 gap-y-10 pt-4">
          <aside className="flex min-w-0 flex-[1_1_240px] flex-col gap-6 text-sm lg:max-w-[300px]">
            <dl className="flex flex-col gap-4 border-t border-border pt-6">
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Topic</dt>
                <dd className="m-0 text-foreground">{post.tag}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Published</dt>
                <dd className="m-0 text-foreground">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Reading time</dt>
                <dd className="m-0 text-foreground">{post.readingTime}</dd>
              </div>
            </dl>
          </aside>

          <div className="flex min-w-0 flex-[3_1_560px] flex-col gap-8">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="max-w-[70ch] text-[1.1875rem] leading-[1.75] text-foreground/80">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

      </article>
    </main>
  );
};

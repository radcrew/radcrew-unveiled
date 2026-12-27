import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@components/motion/Reveal";
import { SplitText } from "@components/motion/SplitText";
import { SamplePill } from "@components/SamplePill";
import { journalPosts, type JournalPost } from "@/content/journal";
import { formatPostDate } from "@/lib/format-date";

const PostMeta = ({ post }: { post: JournalPost }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
    <span className="text-primary">{post.tag}</span>
    <time dateTime={post.date} className="text-muted-foreground">
      {formatPostDate(post.date)}
    </time>
    <span className="text-muted-foreground">{post.readingTime}</span>
    <SamplePill note={post.sample} />
  </div>
);

const ReadMore = () => (
  <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
    Read
    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
  </span>
);

const cardLink =
  "group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background";

export const JournalIndex = () => {
  const [featured, ...rest] = journalPosts;

  return (
    <main className="min-h-[100dvh] bg-background pb-32 pt-[calc(var(--site-header-height)+4rem)]">
      <div className="container-site flex flex-col gap-16">
        <header className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 border-b border-border pb-12">
          <h1 className="text-5xl font-medium tracking-[-0.04em] text-foreground md:text-7xl">
            <SplitText text="Journal" />
          </h1>
          <Reveal delay={0.2}>
            <p className="max-w-[460px] text-xl leading-relaxed text-muted-foreground">
              Notes from the work, not the marketing.
            </p>
          </Reveal>
        </header>

        {featured && (
          <Reveal>
            <Link
              to={`/journal/${featured.slug}`}
              className={`${cardLink} flex flex-wrap items-center gap-x-12 gap-y-8 rounded-2xl`}
            >
              <div className="min-w-0 flex-[1.4_1_520px] overflow-hidden rounded-2xl bg-graphite">
                <img
                  src={featured.cover}
                  alt=""
                  className="block aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
                <PostMeta post={featured} />
                <h2 className="text-3xl font-medium leading-tight tracking-[-0.03em] text-foreground transition-colors duration-500 group-hover:text-primary md:text-[2.75rem]">
                  {featured.title}
                </h2>
                <p className="text-lg leading-relaxed text-muted-foreground">{featured.excerpt}</p>
                <ReadMore />
              </div>
            </Link>
          </Reveal>
        )}

        <div className="grid gap-x-8 gap-y-14 border-t border-border pt-14 md:grid-cols-2">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.08}>
              <Link to={`/journal/${post.slug}`} className={`${cardLink} flex flex-col gap-4 rounded-2xl`}>
                <div className="overflow-hidden rounded-2xl bg-graphite">
                  <img
                    src={post.cover}
                    alt=""
                    loading="lazy"
                    className="block aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <PostMeta post={post} />
                <h2 className="text-2xl font-medium leading-snug tracking-[-0.025em] text-foreground transition-colors duration-500 group-hover:text-primary md:text-[2rem]">
                  {post.title}
                </h2>
                <p className="leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <ReadMore />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
};

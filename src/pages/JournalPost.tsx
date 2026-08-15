import { Link, useParams } from "react-router-dom";
import { getArticle, journalArticles } from "../data/content";
import Reveal from "../components/Reveal";
import Button from "../components/Button";
import usePageMeta from "../hooks/usePageMeta";

export default function JournalPost() {
  const { slug } = useParams();
  const article = slug ? getArticle(slug) : undefined;

  usePageMeta(article ? article.title : "Journal", article?.excerpt);

  if (!article) {
    return (
      <div className="pt-44 pb-32 text-center px-5">
        <p className="font-serif text-4xl font-light">Story not found</p>
        <div className="mt-8">
          <Button to="/journal">Back to the journal</Button>
        </div>
      </div>
    );
  }

  const others = journalArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <article>
        {/* Header */}
        <header className="mx-auto max-w-3xl px-5 pt-36 sm:pt-44 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.32em] text-terra">
              {article.category}
            </p>
            <h1 className="mt-5 font-serif text-4xl sm:text-6xl font-light leading-[1.08] text-charcoal">
              {article.title}
            </h1>
            <p className="mt-5 text-[13px] uppercase tracking-[0.22em] text-cocoa/60">
              {article.date} · {article.readTime} · The Weave &amp; Wild Studio
            </p>
          </Reveal>
        </header>

        <Reveal className="mx-auto max-w-5xl px-5 mt-12">
          <div className="img-frame aspect-[16/9] bg-cream">
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="mx-auto max-w-2xl px-5 mt-12 sm:mt-16 space-y-12">
          {article.body.map((section, i) => (
            <Reveal key={section.heading} delay={i * 60}>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-charcoal">
                {section.heading}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.9] text-cocoa/90">
                {section.text}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto max-w-2xl px-5 mt-14">
          <div className="bg-cream/70 border-l-2 border-terra p-6">
            <p className="font-serif italic text-lg text-charcoal">
              "The hands are the library. We must keep it stocked."
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-cocoa/60">
              — A weaver's proverb, passed between generations
            </p>
          </div>
        </Reveal>

        <div className="mx-auto max-w-2xl px-5 mt-14 pb-16 flex flex-col sm:flex-row items-center justify-between gap-5 border-b border-charcoal/10">
          <div className="flex gap-3">
            <Button to="/journal" variant="outline" size="sm" arrow={false}>
              ← All stories
            </Button>
            <Button to="/shop" variant="primary" size="sm">
              Shop the collection
            </Button>
          </div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa/50">
            Share: Facebook · Instagram · Pinterest
          </p>
        </div>
      </article>

      {/* Related */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-16 sm:py-24">
        <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal text-center">
          Keep reading
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {others.map((a, i) => (
            <Reveal key={a.slug} delay={i * 80}>
              <Link to={`/journal/${a.slug}`} className="group block">
                <div className="img-frame aspect-[4/3] bg-cream">
                  <img
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-terra">
                  {a.category}
                </p>
                <h3 className="mt-2 font-serif text-xl font-light leading-snug group-hover:text-terra transition-colors">
                  {a.title}
                </h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

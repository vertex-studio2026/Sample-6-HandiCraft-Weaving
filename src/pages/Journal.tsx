import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import Button from "../components/Button";
import { journalArticles } from "../data/content";
import usePageMeta from "../hooks/usePageMeta";

export default function Journal() {
  usePageMeta("Journal", "Stories, process, and philosophy from the WEAVE & WILD studio.");

  const [feature, ...rest] = journalArticles;

  return (
    <>
      <section className="bg-cream/80 pt-36 sm:pt-44 pb-14 sm:pb-20 border-b border-charcoal/8">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.32em] text-terra">
              The Journal
            </p>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-light text-charcoal">
              Notes from the studio.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-cocoa/85">
              Craft, stories, and slow living — written between weaving
              sessions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-14 sm:py-20">
        {/* Feature article */}
        <Reveal>
          <Link
            to={`/journal/${feature.slug}`}
            className="group grid lg:grid-cols-2 gap-10 items-center border-b border-charcoal/10 pb-14"
          >
            <div className="img-frame aspect-[16/10] bg-cream">
              <img
                src={feature.image}
                alt={feature.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-terra">
                Featured · {feature.category}
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light leading-tight text-charcoal group-hover:text-terra transition-colors">
                {feature.title}
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-cocoa/80">
                {feature.excerpt}
              </p>
              <p className="mt-5 text-[12px] uppercase tracking-[0.2em] text-cocoa/55">
                {feature.date} · {feature.readTime}
              </p>
              <span className="mt-6 inline-block text-[12px] uppercase tracking-[0.22em] text-terra border-b border-terra/40 pb-1">
                Read the story →
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Grid */}
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 90}>
              <Link to={`/journal/${a.slug}`} className="group block">
                <div className="img-frame aspect-[4/3] bg-cream">
                  <img
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-5 text-[11px] uppercase tracking-[0.3em] text-terra">
                  {a.category}
                </p>
                <h3 className="mt-2.5 font-serif text-2xl font-light leading-snug text-charcoal group-hover:text-terra transition-colors">
                  {a.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-cocoa/75 clamp-2">
                  {a.excerpt}
                </p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-cocoa/50">
                  {a.date} · {a.readTime}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Newsletter CTA */}
        <Reveal className="mt-20 bg-charcoal text-ivory p-10 sm:p-16 text-center">
          <p className="font-serif text-3xl sm:text-4xl font-light">
            Never miss a <span className="italic">story.</span>
          </p>
          <p className="mt-4 text-[14px] text-sand/80 max-w-md mx-auto">
            New journal entries, collections, and artisan notes — one email,
            every few weeks.
          </p>
          <div className="mt-8">
            <Button to="/contact#newsletter" variant="light" arrow>
              Join the list
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}

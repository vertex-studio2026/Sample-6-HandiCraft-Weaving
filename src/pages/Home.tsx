import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import { bestsellers } from "../data/products";
import { collections, img, processSteps, sustainabilityFeatures, testimonials, instagramPosts } from "../data/content";
import { site } from "../data/site";
import { useStore } from "../store/StoreContext";
import usePageMeta from "../hooks/usePageMeta";
import {
  IconArrow,
  IconBox,
  IconChevron,
  IconHand,
  IconInstagram,
  IconLeaf,
  IconShield,
  IconStar,
} from "../components/Icons";

/* ── Hero ─────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative h-svh min-h-[640px] overflow-hidden">
      <img
        src={img("hero.jpg")}
        alt="Handcrafted woven bag from WEAVE & WILD"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal/70" />
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col items-center justify-center px-5 text-center sm:px-8">
        <p className="animate-fade-up text-[11px] uppercase tracking-[0.4em] text-sand/90">
          Est. 2016 · Small batch · {site.locationLabel}
        </p>
        <h1 className="mt-7 max-w-4xl font-serif text-[clamp(2.6rem,7vw,5.5rem)] leading-[1.04] font-light text-ivory animate-fade-up [animation-delay:150ms]">
          Woven by hand.
          <br />
          <span className="italic text-sand">Made to be remembered.</span>
        </h1>
        <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-ivory/85 animate-fade-up [animation-delay:300ms]">
          {site.intro}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-up [animation-delay:450ms]">
          <Button to="/shop" variant="light" size="lg">
            Shop the Collection
          </Button>
          <Button to="/craft" variant="outline" size="lg" className="!border-ivory/40 !text-ivory hover:!border-ivory hover:!text-ivory hover:!bg-ivory/10">
            Meet the Makers
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#craft-intro"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3 text-ivory/70 hover:text-ivory transition-colors"
        aria-label="Scroll to discover"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <span className="h-10 w-px bg-ivory/50 overflow-hidden relative block">
          <span className="absolute top-0 left-0 h-3 w-px bg-ivory animate-[scrollhint_1.8s_ease-in-out_infinite]" />
        </span>
        <style>{`@keyframes scrollhint{0%{transform:translateY(-12px)}60%{transform:translateY(40px)}100%{transform:translateY(40px)}}`}</style>
      </a>
    </section>
  );
}

/* ── Craftsmanship intro ─────────────────────────────── */
function CraftIntro() {
  return (
    <section id="craft-intro" className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6 order-2 lg:order-1">
          <div className="relative">
            <div className="img-frame aspect-[4/5] max-w-[520px] bg-cream">
              <img
                src={img("craft-intro.jpg")}
                alt="An artisan weaving by hand"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 right-4 sm:-right-8 max-w-[240px] bg-charcoal text-ivory p-7">
              <p className="font-serif italic text-xl leading-snug">
                "Every thread carries a story."
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-sand/70">
                A day in the studio
              </p>
            </div>
          </div>
        </Reveal>
        <div className="lg:col-span-6 order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow text-[11px] uppercase tracking-[0.32em] text-terra">
              The Craft
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-light leading-[1.1] text-charcoal">
              Every thread
              <br />
              carries a <span className="italic text-terra">story.</span>
            </h2>
            <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-cocoa/85 sm:text-base">
              From the first strand to the final stitch, every Weave &amp;
              Wild piece is shaped by skilled hands. We work with traditional
              techniques, natural materials, and thoughtful design to create
              objects meant to be used, loved, and passed forward.
            </p>
            <div className="mt-9">
              <Button to="/craft" variant="primary" arrow>
                Discover Our Craft
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 sm:gap-10 text-[11px] uppercase tracking-[0.22em] text-cocoa/60">
              <span className="flex items-center gap-2 whitespace-nowrap">
                <IconLeaf width={15} height={15} className="text-terra" />
                Natural materials
              </span>
              <span className="flex items-center gap-2 whitespace-nowrap">
                <IconHand width={15} height={15} className="text-terra" />
                Made by hand
              </span>
              <span className="flex items-center gap-2 whitespace-nowrap">
                <IconShield width={15} height={15} className="text-terra" />
                Small batch
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Featured collections ────────────────────────────── */
function FeaturedCollections() {
  return (
    <section className="bg-cream/70 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Explore the Collection"
          title="Four ways to carry the craft."
          description="From everyday totes to considered objects for the home — each collection is woven around a way of living."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {collections.map((c, i) => (
            <Reveal key={c.id} delay={i * 80} className={i === 0 ? "sm:row-span-2" : ""}>
              <Link
                to={c.to}
                className={`group relative block overflow-hidden bg-charcoal ${
                  i === 0 ? "aspect-[3/4] sm:aspect-auto sm:h-full sm:min-h-[680px]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-90 transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-sand/80">
                      {String(i + 1).padStart(2, "0")} · Collection
                    </p>
                    <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-ivory">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-sand/85">{c.subtitle}</p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/50 text-ivory transition-all duration-500 group-hover:bg-ivory group-hover:text-charcoal">
                    <IconArrow width={18} height={18} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Bestsellers ─────────────────────────────────────── */
function Bestsellers() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32">
      <div className="flex flex-col sm:flex-row items-end justify-between gap-6">
        <SectionHeading
          align="left"
          eyebrow="Bestsellers"
          title="Made to be carried."
          description="The pieces our community reaches for first — woven in small batches, loved for years."
        />
        <Reveal>
          <Button to="/shop" variant="ghost" arrow className="mb-1 shrink-0">
            View all pieces
          </Button>
        </Reveal>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
        {bestsellers.slice(0, 8).map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 90}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Making process ──────────────────────────────────── */
function MakingProcess() {
  return (
    <section className="bg-charcoal py-24 sm:py-32 text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="The Making Process"
          title="From fiber to form."
          description="Four quiet steps stand between raw nature and the piece in your hands."
        />
        <div className="mt-16 grid gap-5 md:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.num} delay={i * 100} className={i === 0 ? "md:mt-10" : i === 2 ? "md:mt-10" : ""}>
              <article className="group">
                <div className="img-frame relative aspect-[3/4] bg-charcoal/40">
                  <img
                    src={step.image}
                    alt={`Step ${step.num} — ${step.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-700"
                  />
                  <span className="absolute left-4 top-4 font-serif text-5xl font-light text-ivory/85">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-2xl font-light tracking-wide">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-sand/75">
                  {step.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 text-center">
          <Button to="/craft" variant="light" arrow>
            See the full craft
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Artisan story ───────────────────────────────────── */
function ArtisanStory() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.32em] text-terra">
              The People
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-light leading-[1.1] text-charcoal">
              Made by hands,
              <br />
              <span className="italic">not machines.</span>
            </h2>
            <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-cocoa/85 sm:text-base">
              Behind every Weave &amp; Wild piece is a person who has spent
              years learning the rhythm of their craft. Our collections are
              created in collaboration with artisans who carry generations of
              knowledge in their hands.
            </p>
            <div className="mt-9">
              <Button to="/story#artisans" variant="primary" arrow>
                Meet Our Artisans
              </Button>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { value: "12+", label: "Artisan partners" },
              { value: "40+", label: "Traditional weaves" },
              { value: "100%", label: "Made by hand" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <p className="font-serif text-3xl sm:text-4xl font-light text-terra">
                  {s.value}
                </p>
                <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.2em] text-cocoa/70">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="lg:col-span-6" delay={150}>
          <div className="relative">
            <div className="img-frame aspect-[4/5] max-w-[560px] ml-auto bg-cream">
              <img
                src={img("artisan.jpg")}
                alt="An artisan who weaves for WEAVE & WILD"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figure className="absolute -left-2 sm:-left-8 bottom-10 max-w-[260px] bg-ivory border border-charcoal/10 shadow-soft p-6">
              <blockquote className="font-serif italic text-[15px] leading-snug text-charcoal">
                "My mother taught me when I was nine. Now I teach my daughters
                — the pattern continues, which is all that matters."
              </blockquote>
              <figcaption className="mt-3 text-[11px] uppercase tracking-[0.22em] text-terra">
                Sunita Devi · 22 years at the loom
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Sustainability ──────────────────────────────────── */
function Sustainability() {
  return (
    <section className="bg-cream/70 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Sustainability"
          title="Beautiful things, thoughtfully made."
          description="Care for craft and care for the earth are the same practice."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sustainabilityFeatures.map((f, i) => (
            <Reveal key={f.title} delay={i * 90}>
              <article className="group">
                <div className="img-frame aspect-[4/5] bg-charcoal">
                  <img
                    src={f.image}
                    alt={f.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="pt-5 flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/15 text-terra">
                    {i === 0 ? (
                      <IconLeaf width={17} height={17} />
                    ) : i === 1 ? (
                      <IconHand width={17} height={17} />
                    ) : i === 2 ? (
                      <IconBox width={17} height={17} />
                    ) : (
                      <IconShield width={17} height={17} />
                    )}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-normal">{f.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-cocoa/75">
                      {f.text}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Editorial banner ────────────────────────────────── */
function EditorialBanner() {
  return (
    <section className="relative overflow-hidden py-36 sm:py-48">
      <img
        src={img("banner-texture.jpg")}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/60" />
      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.4em] text-sand/85">
            The Imperfect Series
          </p>
          <h2 className="mt-6 font-serif text-4xl sm:text-6xl font-light leading-[1.08] text-ivory">
            The beauty of <span className="italic">imperfection.</span>
          </h2>
          <p className="mt-6 text-[15px] sm:text-base text-sand/90">
            No two handmade pieces are exactly alike — and that's the point.
          </p>
          <div className="mt-10">
            <Button to="/shop?sort=featured" variant="light" size="lg" arrow>
              Explore Handmade
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Testimonials ────────────────────────────────────── */
function Testimonials() {
  const [index, setIndex] = useState(0);
  const items = testimonials.slice(0, 3);

  useEffect(() => {
    const t = window.setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      6500
    );
    return () => window.clearInterval(t);
  }, [items.length]);

  return (
    <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Kind Words"
        title="Loved, carried, remembered."
      />
      <div className="relative mt-14 mx-auto max-w-3xl text-center">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {items.map((t, i) => (
              <figure key={i} className="w-full shrink-0 px-2">
                <span className="flex justify-center text-terra gap-1">
                  {[...Array(5)].map((_, s) => (
                    <IconStar key={s} width={14} height={14} />
                  ))}
                </span>
                <blockquote className="mt-6 font-serif text-2xl sm:text-3xl font-light leading-snug text-charcoal">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 text-[12px] uppercase tracking-[0.25em] text-cocoa/70">
                  {t.name} · {t.detail}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="mt-9 flex items-center justify-center gap-5">
          <button
            onClick={() => setIndex((index - 1 + items.length) % items.length)}
            className="p-2 border border-charcoal/20 hover:border-terra hover:text-terra transition-colors cursor-pointer"
            aria-label="Previous testimonial"
          >
            <IconChevron width={16} height={16} className="rotate-90" />
          </button>
          <div className="flex gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-1.5 transition-all duration-300 cursor-pointer ${
                  i === index ? "w-7 bg-terra" : "w-1.5 bg-charcoal/20 hover:bg-charcoal/40"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setIndex((index + 1) % items.length)}
            className="p-2 border border-charcoal/20 hover:border-terra hover:text-terra transition-colors cursor-pointer"
            aria-label="Next testimonial"
          >
            <IconChevron width={16} height={16} className="-rotate-90" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Instagram ───────────────────────────────────────── */
function Instagram() {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="On the Journal of Our Days"
            title="Follow the craft."
          />
          <Reveal>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 text-[12px] uppercase tracking-[0.22em] text-charcoal hover:text-terra transition-colors"
            >
              <IconInstagram width={20} height={20} className="text-terra" />
              @weaveandwild
            </a>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramPosts.map((src, i) => (
            <Reveal key={i} delay={i * 60}>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="View on Instagram"
                className="group relative block aspect-square overflow-hidden bg-cream"
              >
                <img
                  src={src}
                  alt={`Weave & Wild behind the scenes ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-charcoal/0 group-hover:bg-charcoal/35 transition-all duration-500 opacity-0 group-hover:opacity-100">
                  <IconInstagram width={24} height={24} className="text-ivory" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Newsletter ──────────────────────────────────────── */
function Newsletter() {
  const { toast } = useStore();
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast("Please enter a valid email address");
      return;
    }
    setEmail("");
    toast("Welcome to the community — see you in your inbox");
  };

  return (
    <section className="bg-terra/10 border-y border-terra/15 py-20 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.32em] text-terra">
            The Newsletter
          </p>
          <h2 className="mt-5 font-serif text-3xl sm:text-5xl font-light leading-tight text-charcoal">
            Stories, collections &{" "}
            <span className="italic">slow-made</span> inspiration.
          </h2>
          <p className="mt-5 text-[15px] text-cocoa/80">
            Join our community for new collections, artisan stories, and
            thoughtful things.
          </p>
          <form onSubmit={submit} className="mt-9 flex flex-col sm:flex-row max-w-lg mx-auto gap-3">
            <label htmlFor="nl-email" className="sr-only">
              Email address
            </label>
            <input
              id="nl-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-transparent border-b-2 border-charcoal/25 py-3.5 px-2 text-[15px] focus:border-terra focus:outline-none transition-colors placeholder:text-cocoa/40"
            />
            <Button type="submit" size="md" className="sm:w-auto">
              Join Us
            </Button>
          </form>
          <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-cocoa/50">
            One thoughtful email, every few weeks. No spam.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Page ────────────────────────────────────────────── */
export default function Home() {
  usePageMeta(
    "",
    "Handcrafted woven bags, baskets and lifestyle accessories by WEAVE & WILD. Woven by hand, made to be remembered."
  );

  return (
    <>
      <Hero />
      <CraftIntro />
      <FeaturedCollections />
      <Bestsellers />
      <MakingProcess />
      <ArtisanStory />
      <Sustainability />
      <EditorialBanner />
      <Testimonials />
      <Instagram />
      <Newsletter />
    </>
  );
}

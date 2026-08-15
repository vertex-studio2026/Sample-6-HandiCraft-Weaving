import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import { artisans, img } from "../data/content";
import usePageMeta from "../hooks/usePageMeta";

function Section({
  reverse = false,
  eyebrow,
  title,
  text,
  image,
  alt,
}: {
  reverse?: boolean;
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <Reveal className={reverse ? "lg:order-2" : ""}>
        <div className="img-frame aspect-[4/3] bg-cream">
          <img src={image} alt={alt} loading="lazy" className="h-full w-full object-cover" />
        </div>
      </Reveal>
      <Reveal className={reverse ? "lg:order-1" : ""} delay={120}>
        <p className="text-[11px] uppercase tracking-[0.32em] text-terra">{eyebrow}</p>
        <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-light leading-tight text-charcoal">
          {title}
        </h3>
        <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-cocoa/85 max-w-lg">
          {text}
        </p>
      </Reveal>
    </div>
  );
}

export default function Story() {
  usePageMeta("Our Story", "The story of WEAVE & WILD — a slower way of making, built around traditional craft, artisan collaboration, and natural materials.");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="h-[70vh] min-h-[520px] relative">
          <img
            src={img("story-hero.jpg")}
            alt="Hand-weaving silk by an artisan"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal/70" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.4em] text-sand/85">
                Our Story
              </p>
              <h1 className="mt-6 font-serif text-5xl sm:text-7xl font-light leading-[1.05] text-ivory">
                A slower way of <span className="italic">making.</span>
              </h1>
              <p className="mt-7 max-w-xl mx-auto text-[15px] sm:text-base leading-relaxed text-ivory/85">
                Weave &amp; Wild began with a simple idea: that the things we
                use every day can carry more meaning when they are made by
                hand.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline of the brand */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32 space-y-24 sm:space-y-32">
        <Section
          eyebrow="The Beginning"
          title="A loom in a small courtyard."
          text="In 2016, in a small courtyard in Rajasthan, our founder watched a weaver shape a single strand of jute into something strong and beautiful. That morning changed everything. We started with one loom, two artisans, and a belief: craft this good deserves a wider stage."
          image={img("story-1.jpg")}
          alt="Weavers at their looms"
        />
        <Section
          reverse
          eyebrow="The Collaboration"
          title="Craft is a conversation."
          text="We never tell artisans what to make — we ask what they love to weave. Our collections emerge from that conversation: traditional techniques met with contemporary silhouettes, natural dyes met with modern palettes. Each partnership is long-term and fairly paid, because craft cannot be rushed and trust cannot be bought."
          image={img("story-2.jpg")}
          alt="An artisan at work on a loom"
        />
        <Section
          eyebrow="The Materials"
          title="From the earth, back to it."
          text="Jute, seagrass, palm, bamboo, cotton, cane. We choose materials that grow quickly, feel beautifully, and return to the earth without a trace. Dyes are plant-based. Waste is woven back into smaller pieces. Nothing about our process is accidental — least of all its gentleness."
          image={img("story-3.jpg")}
          alt="Natural weaving materials"
        />
        <Section
          reverse
          eyebrow="The Future"
          title="Preserving what cannot be replaced."
          text="Every order supports a weaver, a family, and a skill that machines cannot copy. As we grow, we invest in the next generation — apprenticeships, fair wages, and tools that let old hands do their best work. The loom is ancient. Our promise is simple: it will outlive us."
          image={img("story-4.jpg")}
          alt="A weaver in the studio"
        />
      </section>

      {/* Artisans */}
      <section id="artisans" className="bg-charcoal py-24 sm:py-32 text-ivory scroll-mt-36">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <SectionHeading
            dark
            eyebrow="Our Artisans"
            title="The hands behind the weave."
            description="Long-term collaborators, master craftswomen and craftsmen, each carrying decades of knowledge in their fingers."
          />
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {artisans.map((a, i) => (
              <Reveal key={a.name} delay={i * 100}>
                <article className="group text-center">
                  <div className="img-frame aspect-[4/5] mx-auto max-w-[340px] bg-charcoal/40">
                    <img
                      src={a.image}
                      alt={`${a.name} — ${a.craft}`}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                    />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-light">{a.name}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-terra">
                    {a.craft}
                  </p>
                  <p className="mt-1 text-[12px] text-sand/60">
                    {a.village} · {a.years} at the craft
                  </p>
                  <blockquote className="mt-5 mx-auto max-w-xs font-serif italic text-[15px] leading-relaxed text-sand/85">
                    "{a.quote}"
                  </blockquote>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16 text-center">
            <Button to="/journal" variant="light" arrow>
              Read their stories
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Sustainability values */}
      <section id="sustainability" className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32 scroll-mt-36">
        <SectionHeading
          eyebrow="Our Promises"
          title="What we stand for."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", t: "Fair Pay", d: "Artisans earn 2–3× the regional standard, paid on delivery." },
            { n: "02", t: "Natural Only", d: "Plant fibers, plant dyes, zero plastic in our supply chain." },
            { n: "03", t: "Small Batch", d: "We make what we can sell — never more, never less." },
            { n: "04", t: "Repair First", d: "We mend, repair, and restore pieces for life. Replacement is a last resort." },
          ].map((v, i) => (
            <Reveal key={v.n} delay={i * 80}>
              <div className="border border-charcoal/10 p-7 h-full">
                <p className="font-serif text-3xl font-light text-terra">{v.n}</p>
                <h3 className="mt-3 font-serif text-xl">{v.t}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-cocoa/75">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16">
          <div className="relative overflow-hidden h-[300px] sm:h-[420px] bg-charcoal">
            <img
              src={img("story-6.jpg")}
              alt="A craft community at work"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 to-transparent flex items-center">
              <div className="p-8 sm:p-16 max-w-xl">
                <p className="font-serif text-2xl sm:text-3xl font-light italic leading-snug text-ivory">
                  "Craft is not a business for us. It is a continuation — of
                  families, of villages, of the oldest language humans know."
                </p>
                <p className="mt-5 text-[11px] uppercase tracking-[0.25em] text-sand/80">
                  — The Weave &amp; Wild team
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import { img, processDetail, processSteps } from "../data/content";
import usePageMeta from "../hooks/usePageMeta";

export default function Craft() {
  usePageMeta("Our Craft", "How WEAVE & WILD pieces are made — traditional techniques, natural materials, and unhurried production.");

  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal text-ivory pt-36 sm:pt-44 pb-20 sm:pb-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.32em] text-terra">
                Our Craft
              </p>
              <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-light leading-[1.05]">
                Techniques older than <span className="italic text-sand">written history.</span>
              </h1>
              <p className="mt-6 max-w-lg text-[15px] sm:text-base leading-relaxed text-sand/85">
                Weaving is one of the oldest human skills. We practice it the
                way it has always been practiced — slowly, by hand, with
                materials that come from the earth.
              </p>
            </Reveal>
            <Reveal delay={150} className="lg:justify-self-end">
              <div className="grid grid-cols-3 gap-8 text-center">
                {[
                  { v: "40+", l: "Weaves mastered" },
                  { v: "3 gen", l: "Per artisan, avg." },
                  { v: "0", l: "Machines in the chain" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-serif text-3xl sm:text-4xl font-light text-terra">{s.v}</p>
                    <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.2em] text-sand/70">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process steps */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 sm:py-32">
        <SectionHeading
          eyebrow="From fiber to form"
          title="Four steps, many hours."
          description="Every piece passes through the same four rituals — each one unhurried, each one essential."
        />
        <div className="mt-16 space-y-20">
          {processSteps.map((step, i) => (
            <div
              key={step.num}
              className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? "" : ""}`}
            >
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <div className="relative">
                  <div className="img-frame aspect-[4/3] bg-cream">
                    <img
                      src={step.image}
                      alt={`${step.title} — ${step.text}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="absolute -top-8 left-4 font-serif text-[100px] sm:text-[140px] leading-none text-terra/15 select-none">
                    {step.num}
                  </span>
                </div>
              </Reveal>
              <Reveal className={i % 2 ? "lg:order-1" : ""} delay={120}>
                <p className="text-[11px] uppercase tracking-[0.32em] text-terra">
                  Step {step.num}
                </p>
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-5 max-w-lg text-[15px] sm:text-base leading-relaxed text-cocoa/85">
                  {step.text}
                </p>
                {i === 3 && (
                  <div className="mt-8">
                    <Button to="/shop" variant="primary" arrow>
                      See the finished pieces
                    </Button>
                  </div>
                )}
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* Techniques & materials */}
      <section className="bg-cream/70 py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="The Details"
            title="What makes the difference."
          />
          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            {processDetail.map((d, i) => (
              <Reveal key={d.title} delay={i * 100}>
                <article className="group bg-ivory border border-charcoal/8 shadow-card h-full">
                  <div className="img-frame aspect-[4/3] bg-cream">
                    <img
                      src={d.image}
                      alt={d.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7">
                    <p className="font-serif text-2xl font-light text-charcoal">
                      {d.title}
                    </p>
                    <p className="mt-3 text-[14px] leading-relaxed text-cocoa/80">
                      {d.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="relative overflow-hidden py-32 sm:py-40">
        <img
          src={img("t3.jpg")}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="relative z-10 mx-auto max-w-2xl px-5 text-center">
          <Reveal>
            <h2 className="font-serif text-4xl sm:text-5xl font-light leading-tight text-ivory">
              Hold a piece of this <span className="italic">craft.</span>
            </h2>
            <p className="mt-5 text-[15px] text-sand/90">
              Every piece in the collection is one of a kind — woven by hands,
              finished by heart.
            </p>
            <div className="mt-9">
              <Button to="/shop" variant="light" size="lg" arrow>
                Shop the collection
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

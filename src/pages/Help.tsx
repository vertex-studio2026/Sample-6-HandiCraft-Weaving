import Reveal from "../components/Reveal";
import Button from "../components/Button";
import Accordion from "../components/Accordion";
import { faqs } from "../data/content";
import { formatPrice, site } from "../data/site";
import usePageMeta from "../hooks/usePageMeta";

export default function Help() {
  usePageMeta("Help Centre", "Shipping, returns, care guide and FAQs from the WEAVE & WILD studio.");

  const blocks = [
    {
      id: "shipping",
      title: "Shipping",
      paragraphs: [
        `Every order is dispatched within 3–5 working days — the time it takes to photograph, wrap, and sign each piece properly.`,
        `Domestic (India): 4–8 working days via trusted courier partners. International: 8–15 working days, fully tracked.`,
        `Shipping is ${formatPrice(site.shippingFlat)} across India and free on orders over ${formatPrice(site.freeShippingThreshold)}. International rates are calculated at checkout.`,
      ],
    },
    {
      id: "returns",
      title: "Returns & Exchanges",
      paragraphs: [
        `Unused items can be returned or exchanged within 7 days of delivery. Return shipping is on us for genuine quality issues.`,
        `Custom, bulk, and private-label orders are made to order and are non-returnable — every piece is quality-checked before dispatch.`,
        `Because pieces are handmade, slight variations in texture, color, and shape are not considered defects — they are the character of the craft.`,
      ],
    },
    {
      id: "care",
      title: "Care Guide",
      paragraphs: [
        `Keep woven pieces dry and out of direct sunlight when not in use. Natural fibers age beautifully, like leather or wood.`,
        `Spot clean with a barely damp cloth and air dry flat. Avoid machine washing, bleaching, and tumble drying.`,
        `Dents and softness are normal — gently reshape with your hands. If a strap or handle ever needs repair, write to us: we mend our pieces for life.`,
      ],
    },
    {
      id: "privacy",
      title: "Privacy Policy",
      paragraphs: [
        `We collect only what we need — your name, contact details, and order information — to deliver your pieces and share studio updates you opted into.`,
        `We never sell or rent your data. Payment details are handled by our payment partners; we never store card numbers.`,
        `You can request a copy or deletion of your data at any time by writing to ${site.email}.`,
      ],
    },
    {
      id: "terms",
      title: "Terms & Conditions",
      paragraphs: [
        `Prices are in Indian Rupees and include all applicable taxes. We reserve the right to withdraw or amend products, prices, and offers.`,
        `All products are handmade and therefore one of a kind; photographs are indicative and slight variations are expected.`,
        `Orders are confirmed only after payment is successfully processed. Custom and bulk orders are governed by a separate written agreement.`,
      ],
    },
  ];

  return (
    <>
      <section className="bg-cream/80 pt-36 sm:pt-44 pb-14 sm:pb-20 border-b border-charcoal/8">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.32em] text-terra">Help Centre</p>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-light text-charcoal">
              Everything you need to know.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-cocoa/85">
              Shipping, returns, care, and the fine print — written in plain
              language, the way craft should be.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24 space-y-14">
        {blocks.map((b, i) => (
          <Reveal key={b.id} delay={i * 50}>
            <div id={b.id} className="scroll-mt-40">
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal">
                {b.title}
              </h2>
              <div className="mt-5 space-y-4">
                {b.paragraphs.map((p) => (
                  <p key={p} className="text-[15px] leading-[1.85] text-cocoa/85">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div id="faqs" className="scroll-mt-40">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal">
              Frequently asked questions
            </h2>
            <div className="mt-6">
              <Accordion items={faqs.map((f) => ({ title: f.q, content: f.a }))} />
            </div>
          </div>
        </Reveal>

        <Reveal className="text-center border border-charcoal/10 bg-cream/40 p-10">
          <p className="font-serif text-2xl font-light text-charcoal">
            Still curious?
          </p>
          <p className="mt-2 text-[14px] text-cocoa/75">
            Write to {site.email} — a human (not a bot) replies within 2
            working days.
          </p>
          <div className="mt-7">
            <Button to="/contact">Contact the studio</Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}

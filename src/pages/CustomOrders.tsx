import { useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import { customOrderOptions, customServices, estimatedQuantities, img } from "../data/content";
import { site } from "../data/site";
import { useStore } from "../store/StoreContext";
import usePageMeta from "../hooks/usePageMeta";
import { IconCheck } from "../components/Icons";

interface FormState {
  name: string;
  business: string;
  email: string;
  phone: string;
  lookingFor: string;
  quantity: string;
  message: string;
}

const empty: FormState = {
  name: "",
  business: "",
  email: "",
  phone: "",
  lookingFor: "",
  quantity: "",
  message: "",
};

export default function CustomOrders() {
  usePageMeta("Custom & Bulk Orders", "Custom bags, corporate gifting, wedding favors, private-label and bulk orders — made for your brand.");
  const { toast } = useStore();
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const set = (k: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Please share your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "A valid email is required";
    if (!form.phone.trim()) e.phone = "A phone number helps us reach you";
    if (!form.lookingFor) e.lookingFor = "Select what you're looking for";
    if (!form.quantity) e.quantity = "An estimated quantity helps us plan";
    if (form.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) {
      toast("A few fields need attention");
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
      toast("Inquiry sent — we'll reply within 2 working days");
    }, 900);
  };

  if (sent) {
    return (
      <section className="pt-44 pb-32 px-5">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terra/10 text-terra">
            <IconCheck width={28} height={28} />
          </span>
          <h1 className="mt-7 font-serif text-4xl sm:text-5xl font-light text-charcoal">
            Thank you, {form.name.split(" ")[0]}.
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-cocoa/80">
            Your inquiry is with our studio team. We'll write back to{" "}
            <span className="font-medium text-charcoal">{form.email}</span>{" "}
            within 2 working days with samples, timelines, and pricing.
          </p>
          <p className="mt-3 text-[13px] text-cocoa/60">
            Reference: {form.business || "Individual order"} · {form.quantity}{" "}
            pieces · {form.lookingFor}
          </p>
          <div className="mt-9 flex justify-center gap-4">
            <Button to="/shop" variant="primary">
              Browse the collection
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSent(false);
                setForm(empty);
              }}
            >
              Send another inquiry
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-36 sm:pt-44 pb-20 sm:pb-24 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 items-end">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.32em] text-terra">
                Custom & Bulk Orders
              </p>
              <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-light leading-[1.05]">
                Made for <span className="italic text-sand">your brand.</span>
              </h1>
              <p className="mt-6 max-w-lg text-[15px] sm:text-base leading-relaxed text-sand/85">
                From boutique collections to corporate gifting and private-label
                production — we build handwoven ranges around your identity,
                your colors, and your story.
              </p>
            </Reveal>
            <Reveal delay={150} className="lg:justify-self-end">
              <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                {[
                  { v: "50+", l: "Brands served" },
                  { v: "5,000+", l: "Pieces in one run" },
                  { v: "2 wks", l: "Sample turnaround" },
                  { v: "100%", l: "Handmade, always" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-serif text-3xl sm:text-4xl font-light text-terra">{s.v}</p>
                    <p className="mt-1 text-[10.5px] uppercase tracking-[0.2em] text-sand/70">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
        <img
          src={img("custom-1.jpg")}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/60" />
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24">
        <SectionHeading
          eyebrow="What we can create"
          title="Craft, at your scale."
        />
        <div className="mt-14 grid gap-px bg-charcoal/10 border border-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
          {customServices.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 70}>
              <div className="bg-ivory p-7 h-full">
                <p className="font-serif text-2xl font-light text-terra">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-xl text-charcoal">{s.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-cocoa/75">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process strip */}
      <section className="bg-cream/70 py-16">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-4">
            {[
              { n: "01", t: "Tell us the idea", d: "A call or a form — we listen first." },
              { n: "02", t: "We weave samples", d: "Physical samples within 2 weeks." },
              { n: "03", t: "You approve", d: "Colors, weave, price, timeline." },
              { n: "04", t: "Production begins", d: "Fair-wage, hand-finished, on schedule." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 70}>
                <div className="flex gap-4">
                  <p className="font-serif text-4xl font-light text-terra/50">{s.n}</p>
                  <div>
                    <p className="font-serif text-lg text-charcoal">{s.t}</p>
                    <p className="mt-1 text-[13px] text-cocoa/70">{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.32em] text-terra">
                Start a conversation
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-charcoal">
                Discuss a <span className="italic">custom order.</span>
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-cocoa/85 max-w-md">
                Tell us what you're dreaming of. We'll respond within 2 working
                days with ideas, samples, and honest pricing.
              </p>
              <div className="mt-10 space-y-4">
                <div className="img-frame aspect-[4/3] max-w-md bg-cream">
                  <img
                    src={img("custom-2.jpg")}
                    alt="Artisans collaborating in the studio"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-cocoa/55 max-w-md">
                  Or write to us directly — {site.email}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={100}>
            <form onSubmit={submit} noValidate className="border border-charcoal/10 bg-cream/40 p-6 sm:p-10">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Name *" error={errors.name}>
                  <input
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Your full name"
                    className={inputCls(!!errors.name)}
                  />
                </Field>
                <Field label="Business Name" error={undefined}>
                  <input
                    value={form.business}
                    onChange={set("business")}
                    placeholder="Store, brand, or company"
                    className={inputCls(false)}
                  />
                </Field>
                <Field label="Email *" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@business.com"
                    className={inputCls(!!errors.email)}
                  />
                </Field>
                <Field label="Phone *" error={errors.phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="+91 …"
                    className={inputCls(!!errors.phone)}
                  />
                </Field>
                <Field label="What are you looking for? *" error={errors.lookingFor}>
                  <select
                    value={form.lookingFor}
                    onChange={set("lookingFor")}
                    className={`${inputCls(!!errors.lookingFor)} ${form.lookingFor ? "" : "text-cocoa/60"}`}
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    {customOrderOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Estimated quantity *" error={errors.quantity}>
                  <select
                    value={form.quantity}
                    onChange={set("quantity")}
                    className={`${inputCls(!!errors.quantity)} ${form.quantity ? "" : "text-cocoa/60"}`}
                  >
                    <option value="" disabled>
                      Select a range
                    </option>
                    {estimatedQuantities.map((q) => (
                      <option key={q} value={q}>
                        {q} pieces
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="mt-6">
                <Field label="Message *" error={errors.message}>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={set("message")}
                    placeholder="Colors, patterns, timeline, inspiration — anything that helps us understand the dream."
                    className={`${inputCls(!!errors.message)} resize-none`}
                  />
                </Field>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <Button type="submit" size="lg" disabled={sending}>
                  {sending ? "Sending…" : "Send Inquiry"}
                </Button>
                <p className="text-[12px] text-cocoa/60 leading-relaxed">
                  No spam, no obligation. Your details stay between us and your
                  future collection.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pb-24">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {[img("custom-3.jpg"), img("t13.jpg"), img("story-5.jpg")].map((src, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="img-frame aspect-[4/3] bg-cream">
                <img src={src} alt="Weave & Wild craft in production" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

const inputCls = (error: boolean) =>
  `w-full bg-transparent border-b-2 py-3 text-[14px] transition-colors focus:outline-none placeholder:text-cocoa/40 ${
    error
      ? "border-red-800/50 focus:border-red-800"
      : "border-charcoal/20 focus:border-terra"
  }`;

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cocoa/70">
        {label}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-[11.5px] text-red-800">{error}</span>}
    </label>
  );
}

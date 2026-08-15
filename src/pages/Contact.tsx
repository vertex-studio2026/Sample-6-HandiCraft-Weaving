import { useState } from "react";
import Reveal from "../components/Reveal";
import Button from "../components/Button";
import Accordion from "../components/Accordion";
import { faqs } from "../data/content";
import { site } from "../data/site";
import { useStore } from "../store/StoreContext";
import usePageMeta from "../hooks/usePageMeta";
import {
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
  IconWhatsapp,
} from "../components/Icons";

export default function Contact() {
  usePageMeta("Contact", "Get in touch with the WEAVE & WILD studio — orders, custom work, press, or a hello.");
  const { toast } = useStore();
  const [form, setForm] = useState({ name: "", email: "", subject: "General enquiry", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 10) {
      toast("Please complete the required fields");
      return;
    }
    setSent(true);
    toast("Message sent — we'll reply within 2 working days");
  };

  const faqItems = faqs.map((f) => ({ title: f.q, content: f.a }));

  return (
    <>
      <section className="bg-cream/80 pt-36 sm:pt-44 pb-14 sm:pb-20 border-b border-charcoal/8">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.32em] text-terra">Contact</p>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-light text-charcoal">
              Say <span className="italic">hello.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-cocoa/85">
              Orders, custom work, press, or just to talk craft — the studio
              door is always open.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-20">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Info */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="img-frame aspect-[16/11] bg-cream">
                <img
                  src="/images/contact-1.jpg"
                  alt="The Weave & Wild studio"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
            <div className="grid gap-5">
              {[
                {
                  icon: <IconPin width={18} height={18} />,
                  title: "Visit the studio",
                  lines: [site.address, site.hours],
                },
                {
                  icon: <IconMail width={18} height={18} />,
                  title: "Write to us",
                  lines: [site.email],
                  href: `mailto:${site.email}`,
                },
                {
                  icon: <IconPhone width={18} height={18} />,
                  title: "Call us",
                  lines: [site.phone],
                  href: `tel:${site.phone.replace(/\s/g, "")}`,
                },
                {
                  icon: <IconWhatsapp width={18} height={18} />,
                  title: "WhatsApp",
                  lines: ["Fastest for custom & bulk orders"],
                  href: `https://wa.me/${site.whatsapp}`,
                },
              ].map((c, i) => (
                <Reveal key={c.title} delay={i * 60}>
                  <div className="flex gap-4 border border-charcoal/10 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-charcoal text-terra">
                      {c.icon}
                    </span>
                    <div>
                      <p className="font-serif text-lg text-charcoal">{c.title}</p>
                      {c.lines.map((l) => (
                        <p key={l} className="text-[13.5px] text-cocoa/75">
                          {c.href ? (
                            <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="hover:text-terra transition-colors">
                              {l}
                            </a>
                          ) : (
                            l
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Form */}
          <Reveal className="lg:col-span-7" delay={120}>
            {sent ? (
              <div className="border border-charcoal/10 bg-cream/40 p-10 sm:p-14 text-center h-full flex flex-col items-center justify-center">
                <p className="font-serif text-3xl sm:text-4xl font-light text-charcoal">
                  Message received.
                </p>
                <p className="mt-4 max-w-sm text-[14.5px] text-cocoa/80">
                  Thank you, {form.name.split(" ")[0]}. The studio will reply to{" "}
                  {form.email} within 2 working days.
                </p>
                <div className="mt-8">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: "", email: "", subject: "General enquiry", message: "" });
                    }}
                  >
                    Send another message
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="border border-charcoal/10 bg-cream/40 p-6 sm:p-10">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cocoa/70">Name *</span>
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className={inputCls}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cocoa/70">Email *</span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@email.com"
                      className={inputCls}
                    />
                  </label>
                </div>
                <label className="block mt-6">
                  <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cocoa/70">Subject</span>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className={inputCls}
                  >
                    <option>General enquiry</option>
                    <option>Order support</option>
                    <option>Custom & bulk orders</option>
                    <option>Press & collaborations</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label className="block mt-6">
                  <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cocoa/70">Message *</span>
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help?"
                    className={`${inputCls} resize-none`}
                  />
                </label>
                <div className="mt-8">
                  <Button type="submit" size="lg">
                    Send Message
                  </Button>
                </div>
              </form>
            )}

            {/* Studio hours strip */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border border-charcoal/10 p-5 text-[13px] text-cocoa/75">
              <span className="flex items-center gap-2.5">
                <IconClock width={16} height={16} className="text-terra" />
                {site.hours}
              </span>
              <span className="hidden sm:block h-4 w-px bg-charcoal/15" />
              <span>WhatsApp replies within a few hours</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="bg-cream/70 py-20 sm:py-24 scroll-mt-36">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <p className="text-center text-[11px] uppercase tracking-[0.32em] text-terra">FAQs</p>
            <h2 className="mt-4 text-center font-serif text-4xl font-light text-charcoal">
              Questions, answered.
            </h2>
          </Reveal>
          <Reveal className="mt-10">
            <Accordion items={faqItems} />
          </Reveal>
        </div>
      </section>
    </>
  );
}

const inputCls =
  "w-full bg-transparent border-b-2 border-charcoal/20 py-3 text-[14px] transition-colors focus:border-terra focus:outline-none placeholder:text-cocoa/40";

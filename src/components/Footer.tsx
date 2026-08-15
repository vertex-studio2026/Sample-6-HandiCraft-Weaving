import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { footerLinks, site } from "../data/site";
import { useStore } from "../store/StoreContext";
import {
  IconFacebook,
  IconInstagram,
  IconMail,
  IconPinterest,
  IconPin,
  IconWhatsapp,
} from "./Icons";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; to: string }[];
}) {
  return (
    <div>
      <h3 className="text-[11px] uppercase tracking-[0.3em] text-sand mb-5">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.to}
              className="text-[14px] text-sand/75 hover:text-ivory transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useStore();
  const navigate = useNavigate();

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast("Please enter a valid email address");
      return;
    }
    setEmail("");
    toast("Welcome to the community — see you in your inbox");
  };

  return (
    <footer className="bg-charcoal text-sand">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <p className="font-serif text-3xl tracking-[0.18em] text-ivory">
              WEAVE{" "}
              <span className="text-terra font-light">&</span> WILD
            </p>
            <p className="mt-4 font-serif italic text-lg text-sand/85">
              "Woven by hand. Made to be remembered."
            </p>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-sand/70">
              Thoughtfully crafted accessories celebrating traditional
              weaving, natural materials, and the hands behind every piece.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {[
                { icon: <IconInstagram width={17} height={17} />, href: site.instagram, label: "Instagram" },
                { icon: <IconFacebook width={17} height={17} />, href: site.facebook, label: "Facebook" },
                { icon: <IconPinterest width={17} height={17} />, href: site.pinterest, label: "Pinterest" },
                { icon: <IconWhatsapp width={17} height={17} />, href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-sand/25 text-sand/80 hover:bg-terra hover:border-terra hover:text-ivory transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <div className="mt-8 space-y-2 text-[13px] text-sand/60">
              <p className="flex items-start gap-2.5">
                <IconPin width={15} height={15} className="mt-0.5 text-terra shrink-0" />
                {site.address}
              </p>
              <p className="flex items-center gap-2.5">
                <IconMail width={15} height={15} className="text-terra shrink-0" />
                <a href={`mailto:${site.email}`} className="hover:text-ivory transition-colors">
                  {site.email}
                </a>
              </p>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 lg:col-span-5">
            <FooterColumn title="Shop" links={footerLinks.shop} />
            <FooterColumn title="About" links={footerLinks.about} />
            <FooterColumn title="Help" links={footerLinks.help} />
            <FooterColumn title="Business" links={footerLinks.business} />
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-sand mb-5">
              Newsletter
            </h3>
            <p className="text-[14px] text-sand/70 leading-relaxed">
              Stories, collections & slow-made inspiration. One thoughtful
              email, every few weeks.
            </p>
            <form onSubmit={subscribe} className="mt-5">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full border-b border-sand/30 bg-transparent py-3 text-[14px] text-ivory placeholder:text-sand/40 focus:border-terra focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="mt-5 w-full bg-sand text-charcoal uppercase tracking-[0.2em] text-[12px] py-3.5 hover:bg-terra hover:text-ivory transition-colors cursor-pointer"
              >
                Join Us
              </button>
            </form>
            <p className="mt-4 text-[11px] text-sand/45">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-sand/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-sand/50">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <button
              onClick={() => navigate("/help#privacy")}
              className="hover:text-sand transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => navigate("/help#terms")}
              className="hover:text-sand transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks, site } from "../data/site";
import { useStore } from "../store/StoreContext";
import {
  IconBag,
  IconClose,
  IconHeart,
  IconMenu,
  IconSearch,
  IconUser,
} from "./Icons";

function Logo({ light }: { light: boolean }) {
  return (
    <Link
      to="/"
      className={`flex flex-col items-start leading-none select-none ${light ? "text-ivory" : "text-charcoal"}`}
      aria-label="WEAVE & WILD — home"
    >
      <span className="font-serif text-[21px] tracking-[0.22em] font-medium">
        {site.nameParts.first}
      </span>
      <span className="flex items-baseline gap-1.5">
        <span className="text-terra text-[21px] font-serif leading-[0.6]">
          {site.nameParts.mid}
        </span>
        <span className="font-serif text-[21px] tracking-[0.22em] font-medium">
          {site.nameParts.last}
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { cartCount, wishlist, openCart, openSearch } = useStore();

  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = !onHome || scrolled || mobileOpen;
  const light = onHome && !scrolled && !mobileOpen;

  return (
    <>
      <div
        className={`fixed top-0 inset-x-0 z-50 h-8 flex items-center justify-center text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.28em] uppercase px-2 whitespace-nowrap overflow-hidden text-center transition-colors duration-500 ${
          light ? "bg-transparent text-ivory/90" : "bg-charcoal text-sand"
        }`}
      >
        <span className="px-4">
          <span className="hidden sm:inline">Handwoven · Small batch · </span>
          Free shipping over {site.currency}2,999
        </span>
      </div>

      <header
        className={`fixed inset-x-0 z-40 transition-all duration-500 ${
          solid
            ? "top-[34px] bg-ivory/95 backdrop-blur-md border-b border-charcoal/10 shadow-[0_10px_30px_-20px_rgba(38,33,28,0.25)]"
            : "top-[34px] bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex h-[72px] items-center justify-between gap-6">
            {/* Left: mobile menu + logo */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileOpen(true)}
                className={`lg:hidden p-2 -ml-2 transition-colors ${light ? "text-ivory" : "text-charcoal"}`}
                aria-label="Open menu"
              >
                <IconMenu width={22} height={22} />
              </button>
              <Logo light={light} />
            </div>

            {/* Center nav */}
            <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={`relative text-[12px] uppercase tracking-[0.2em] transition-colors py-1 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-current after:transition-all after:duration-300 ${
                    light
                      ? "text-ivory/90 hover:text-ivory"
                      : "text-charcoal/70 hover:text-charcoal"
                  } ${l.to === pathname ? "after:w-full font-medium" : "after:w-0 hover:after:w-full"}`}
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            {/* Right icons */}
            <div
              className={`flex items-center gap-0.5 sm:gap-1 ${light ? "text-ivory" : "text-charcoal"}`}
            >
              <button
                onClick={openSearch}
                className="p-2.5 hover:text-terra transition-colors"
                aria-label="Search"
              >
                <IconSearch width={20} height={20} />
              </button>
              <Link
                to="/account"
                className="hidden sm:block p-2.5 hover:text-terra transition-colors"
                aria-label="Account"
              >
                <IconUser width={20} height={20} />
              </Link>
              <Link
                to="/wishlist"
                className="relative p-2.5 hover:text-terra transition-colors"
                aria-label={`Wishlist (${wishlist.length})`}
              >
                <IconHeart width={20} height={20} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-0.5 text-[9px] font-bold text-terra">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button
                onClick={openCart}
                className="relative p-2.5 hover:text-terra transition-colors"
                aria-label={`Shopping bag (${cartCount})`}
              >
                <IconBag width={20} height={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-terra text-[10px] font-semibold text-ivory">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-charcoal/50 backdrop-blur-sm transition-opacity duration-500 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute inset-y-0 left-0 w-[86%] max-w-sm bg-ivory flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-charcoal/10">
            <Logo light={false} />
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 text-charcoal hover:text-terra"
              aria-label="Close menu"
            >
              <IconClose width={22} height={22} />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <li
                  key={l.to}
                  className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-6"
                  }`}
                  style={{ transitionDelay: `${80 + i * 55}ms` }}
                >
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3.5 border-b border-charcoal/8 font-serif text-[26px] font-light ${
                        isActive ? "text-terra" : "text-charcoal"
                      }`
                    }
                  >
                    {l.label}
                    <span className="text-[12px] text-charcoal/30 font-sans">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-6 py-6 border-t border-charcoal/10 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-cocoa/70">
            <Link to="/account" className="hover:text-terra">
              Account
            </Link>
            <Link to="/wishlist" className="hover:text-terra">
              Wishlist ({wishlist.length})
            </Link>
            <Link to="/contact" className="hover:text-terra">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

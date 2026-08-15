import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { categories, priceRanges, products, sortOptions } from "../data/products";
import { site } from "../data/site";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { IconClose } from "../components/Icons";
import usePageMeta from "../hooks/usePageMeta";

const collectionLabels: Record<string, string> = {
  "woven-bags": "Woven Bags",
  "market-baskets": "Market Baskets",
  "travel-totes": "Travel & Totes",
  "home-living": "Home & Living",
};

export default function Shop() {
  usePageMeta("The Collection");
  const [params, setParams] = useSearchParams();
  const [mobileFilters, setMobileFilters] = useState(false);

  const cat = params.get("cat") ?? "all";
  const price = params.get("price") ?? "all";
  const collection = params.get("collection") ?? "all";
  const sort = params.get("sort") ?? "featured";
  const q = (params.get("q") ?? "").toLowerCase().trim();

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === "all" || value === "") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: false });
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (collection !== "all" && p.collection !== collection) return false;
      const range = priceRanges.find((r) => r.id === price);
      if (range && price !== "all") {
        if (p.price < range.min || p.price > range.max) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.tagline} ${p.material} ${p.artisan.name} ${p.artisan.village}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list = [...list].sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
        break;
      default:
        list = [...list].sort(
          (a, b) => Number(b.bestseller ?? false) - Number(a.bestseller ?? false)
        );
    }
    return list;
  }, [cat, price, collection, sort, q]);

  const activeFilters =
    (cat !== "all" ? 1 : 0) +
    (collection !== "all" ? 1 : 0) +
    (price !== "all" ? 1 : 0) +
    (q ? 1 : 0);

  const clearAll = () => setParams({});

  const FilterPanel = (
    <>
      {/* Categories */}
      <div className="border-b border-charcoal/10 pb-7">
        <h3 className="text-[11px] uppercase tracking-[0.3em] text-cocoa/60 mb-4">
          Category
        </h3>
        <ul className="space-y-2.5">
          {categories.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => setParam("cat", c.id)}
                className={`text-[14px] transition-colors cursor-pointer ${
                  cat === c.id
                    ? "text-terra font-medium"
                    : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {c.label}
                {c.id !== "all" && (
                  <span className="ml-2 text-[11px] text-cocoa/40">
                    {products.filter((p) => p.category === c.id).length}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Collections */}
      <div className="border-b border-charcoal/10 py-7">
        <h3 className="text-[11px] uppercase tracking-[0.3em] text-cocoa/60 mb-4">
          Collection
        </h3>
        <ul className="space-y-2.5">
          {[
            { id: "all", label: "All collections" },
            { id: "woven-bags", label: "Woven Bags" },
            { id: "market-baskets", label: "Market Baskets" },
            { id: "travel-totes", label: "Travel & Totes" },
            { id: "home-living", label: "Home & Living" },
          ].map((c) => (
            <li key={c.id}>
              <button
                onClick={() => setParam("collection", c.id)}
                className={`text-[14px] transition-colors cursor-pointer ${
                  collection === c.id
                    ? "text-terra font-medium"
                    : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div className="border-b border-charcoal/10 py-7">
        <h3 className="text-[11px] uppercase tracking-[0.3em] text-cocoa/60 mb-4">
          Price
        </h3>
        <ul className="space-y-2.5">
          {priceRanges.map((r) => (
            <li key={r.id}>
              <button
                onClick={() => setParam("price", r.id)}
                className={`text-[14px] transition-colors cursor-pointer ${
                  price === r.id
                    ? "text-terra font-medium"
                    : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {r.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Note */}
      <div className="pt-7">
        <p className="text-[13px] leading-relaxed text-cocoa/70">
          Every piece is woven by hand in small batches. Because of this,
          slight variations in texture, color, and shape are part of its
          character.
        </p>
      </div>
    </>
  );

  return (
    <>
      {/* Page hero */}
      <section className="bg-cream/80 pt-36 sm:pt-44 pb-14 sm:pb-20 border-b border-charcoal/8">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.32em] text-terra">
              {site.name}
            </p>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-light text-charcoal">
              The Collection
            </h1>
            <p className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-cocoa/85">
              Handwoven bags and objects created slowly, thoughtfully, and by
              hand.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
          {/* Desktop filters */}
          <aside className="hidden lg:block sticky top-36 self-start max-h-[calc(100vh-10rem)] overflow-y-auto no-scrollbar">
            {FilterPanel}
          </aside>

          <div>
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-charcoal/10">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setMobileFilters(true)}
                  className="lg:hidden text-[11px] uppercase tracking-[0.2em] border border-charcoal/25 px-5 py-2.5 hover:border-terra hover:text-terra transition-colors cursor-pointer"
                >
                  Filters {activeFilters > 0 && `(${activeFilters})`}
                </button>
                <p className="text-[13px] text-cocoa/70">
                  {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
                  {q && (
                    <>
                      {" "}
                      for{" "}
                      <span className="text-charcoal font-medium">"{q}"</span>
                    </>
                  )}
                  {collection !== "all" && (
                    <>
                      {" "}
                      in{" "}
                      <span className="text-charcoal font-medium">
                        {collectionLabels[collection]}
                      </span>
                    </>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {activeFilters > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-[11px] uppercase tracking-[0.2em] text-cocoa/60 hover:text-terra transition-colors cursor-pointer"
                  >
                    Clear all
                  </button>
                )}
                <label htmlFor="sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => setParam("sort", e.target.value)}
                  className="border border-charcoal/20 bg-transparent text-[12px] uppercase tracking-[0.14em] py-2.5 px-4 focus:border-terra focus:outline-none cursor-pointer"
                >
                  {sortOptions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div className="py-28 text-center">
                <p className="font-serif text-3xl font-light text-charcoal">
                  Nothing matches that search
                </p>
                <p className="mt-3 text-[14px] text-cocoa/70">
                  Try a different combination — or browse the full collection.
                </p>
                <button
                  onClick={clearAll}
                  className="mt-7 bg-charcoal text-ivory uppercase tracking-[0.18em] text-[12px] px-8 py-3.5 hover:bg-terra transition-colors cursor-pointer"
                >
                  View all pieces
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-12 pt-8">
                {filtered.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 3) * 80}>
                    <ProductCard product={p} priority={i < 3} />
                  </Reveal>
                ))}
              </div>
            )}

            {/* Handmade note */}
            <div className="mt-20 bg-cream/70 border border-charcoal/8 p-8 sm:p-10 text-center">
              <p className="font-serif text-2xl font-light italic text-charcoal">
                Looking for something in a different size, color, or volume?
              </p>
              <p className="mt-3 text-[14px] text-cocoa/75 max-w-xl mx-auto">
                We work with businesses on custom bags, corporate gifting, and
                private-label collections — from a handful of pieces to
                thousands.
              </p>
              <Link
                to="/custom-orders"
                className="mt-7 inline-block bg-charcoal text-ivory uppercase tracking-[0.18em] text-[12px] px-8 py-3.5 hover:bg-terra transition-colors"
              >
                Discuss a custom order
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      <div
        className={`fixed inset-0 z-[70] lg:hidden transition-all duration-500 ${
          mobileFilters ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileFilters}
      >
        <div
          className={`absolute inset-0 bg-charcoal/50 backdrop-blur-sm transition-opacity duration-500 ${
            mobileFilters ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileFilters(false)}
        />
        <aside
          className={`absolute inset-y-0 left-0 w-[86%] max-w-sm bg-ivory flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileFilters ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <header className="flex items-center justify-between px-6 py-5 border-b border-charcoal/10">
            <h2 className="font-serif text-2xl font-light">Filters</h2>
            <button
              onClick={() => setMobileFilters(false)}
              className="p-2 hover:text-terra transition-colors cursor-pointer"
              aria-label="Close filters"
            >
              <IconClose width={20} height={20} />
            </button>
          </header>
          <div className="flex-1 overflow-y-auto px-6 py-6">{FilterPanel}</div>
          <footer className="px-6 py-5 border-t border-charcoal/10 flex gap-3">
            <button
              onClick={clearAll}
              className="flex-1 border border-charcoal/25 py-3.5 text-[12px] uppercase tracking-[0.18em] hover:border-terra hover:text-terra transition-colors cursor-pointer"
            >
              Clear all
            </button>
            <button
              onClick={() => setMobileFilters(false)}
              className="flex-1 bg-charcoal text-ivory py-3.5 text-[12px] uppercase tracking-[0.18em] hover:bg-terra transition-colors cursor-pointer"
            >
              Show {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </button>
          </footer>
        </aside>
      </div>
    </>
  );
}

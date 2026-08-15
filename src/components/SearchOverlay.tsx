import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useStore } from "../store/StoreContext";
import { IconClose, IconSearch } from "./Icons";
import ProductCard from "./ProductCard";

export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setQuery("");
      const t = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) =>
        `${p.name} ${p.material} ${p.category} ${p.artisan.name} ${p.artisan.village} ${p.colors.join(" ")}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 8);
  }, [query]);

  if (!searchOpen) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      closeSearch();
      navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const suggestions = [
    "Tote",
    "Market basket",
    "Clutch",
    "Indigo",
    "Jute",
  ];

  return (
    <div className="fixed inset-0 z-[80]">
      <div
        className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm animate-fade-in"
        onClick={closeSearch}
        aria-hidden
      />
      <div className="absolute inset-x-0 top-0 bg-ivory animate-slide-down max-h-[85vh] overflow-y-auto shadow-soft">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 py-8">
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cocoa/60">
              Search the collection
            </p>
            <button
              onClick={closeSearch}
              className="p-2 hover:text-terra transition-colors cursor-pointer"
              aria-label="Close search"
            >
              <IconClose width={20} height={20} />
            </button>
          </div>

          <form onSubmit={submit} className="mt-4 flex items-end gap-4 border-b-2 border-charcoal pb-3 focus-within:border-terra transition-colors">
            <IconSearch width={22} height={22} className="text-cocoa/60 shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bags, baskets, materials…"
              className="flex-1 bg-transparent font-serif text-2xl sm:text-3xl font-light outline-none placeholder:text-cocoa/35"
              aria-label="Search products"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-[11px] uppercase tracking-[0.2em] text-cocoa/50 hover:text-terra cursor-pointer"
              >
                Clear
              </button>
            )}
          </form>

          {!query && (
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] uppercase tracking-[0.2em] text-cocoa/50 mr-1">
                Try:
              </span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setQuery(s)}
                  className="border border-charcoal/15 px-4 py-2 text-[13px] hover:border-terra hover:text-terra transition-colors cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {query && (
            <div className="mt-8">
              {results.length === 0 ? (
                <p className="py-8 text-center text-cocoa/60">
                  No pieces match "{query}" — try "tote" or "basket".
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8">
                  {results.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
              {results.length > 0 && (
                <button
                  onClick={submit}
                  className="mt-8 w-full border border-charcoal/15 py-3.5 text-[12px] uppercase tracking-[0.2em] hover:border-terra hover:text-terra transition-colors cursor-pointer"
                >
                  View all results
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

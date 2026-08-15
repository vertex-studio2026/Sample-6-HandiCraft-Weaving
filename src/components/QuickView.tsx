import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../store/StoreContext";
import { formatPrice } from "../data/site";
import { IconBag, IconClose, IconHeart, IconStar } from "./Icons";

export default function QuickView() {
  const { quickView, closeQuickView, addToCart, toggleWishlist, isWishlisted } =
    useStore();
  const [qty, setQty] = useState(1);

  if (!quickView) return null;
  const p = quickView;
  const wished = isWishlisted(p.id);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8">
      <div
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm animate-fade-in"
        onClick={closeQuickView}
        aria-hidden
      />
      <div
        role="dialog"
        aria-label={`Quick view — ${p.name}`}
        className="relative w-full max-w-4xl bg-ivory animate-fade-up max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={closeQuickView}
          className="absolute right-3 top-3 z-10 p-2.5 text-charcoal/70 hover:text-terra transition-colors cursor-pointer"
          aria-label="Close quick view"
        >
          <IconClose width={20} height={20} />
        </button>
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[540px] bg-cream overflow-hidden">
            <img
              src={p.image}
              alt={p.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {p.badge && (
              <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em]">
                {p.badge}
              </span>
            )}
          </div>
          <div className="p-7 sm:p-10 flex flex-col">
            <p className="text-[11px] uppercase tracking-[0.3em] text-terra">
              {p.artisan.name} · {p.artisan.village}
            </p>
            <h3 className="mt-3 font-serif text-3xl font-light leading-tight">
              {p.name}
            </h3>
            <div className="mt-3 flex items-center gap-2 text-[13px]">
              <span className="flex text-terra">
                {[...Array(5)].map((_, i) => (
                  <IconStar
                    key={i}
                    width={13}
                    height={13}
                    className={
                      i < Math.round(p.rating) ? "" : "opacity-25"
                    }
                  />
                ))}
              </span>
              <span className="text-cocoa/70">
                {p.rating} · {p.reviews} reviews
              </span>
            </div>
            <p className="mt-4 text-xl font-medium">
              {formatPrice(p.price)}
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-cocoa/85">
              {p.description}
            </p>
            <p className="mt-4 text-[13px] text-cocoa/75">
              <span className="font-semibold text-charcoal">Material:</span>{" "}
              {p.material}
            </p>
            <p className="mt-1 text-[13px] text-cocoa/75">
              <span className="font-semibold text-charcoal">Dimensions:</span>{" "}
              {p.dimensions}
            </p>
            <p className="mt-1 text-[13px] text-cocoa/75">
              <span className="font-semibold text-charcoal">Color:</span>{" "}
              {p.color}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center border border-charcoal/20">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-3 hover:text-terra transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-8 text-center text-[14px]">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="px-3.5 py-3 hover:text-terra transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => toggleWishlist(p.id)}
                aria-pressed={wished}
                className={`p-3 border transition-all cursor-pointer ${
                  wished
                    ? "border-terra text-terra"
                    : "border-charcoal/20 text-charcoal/70 hover:border-terra hover:text-terra"
                }`}
                aria-label={
                  wished ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                <IconHeart width={17} height={17} filled={wished} />
              </button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  addToCart(p, qty);
                  closeQuickView();
                }}
                className="flex-1 bg-charcoal text-ivory uppercase tracking-[0.18em] text-[12px] py-4 flex items-center justify-center gap-2.5 hover:bg-terra transition-colors cursor-pointer"
              >
                <IconBag width={16} height={16} /> Add to Bag
              </button>
              <Link
                to={`/product/${p.id}`}
                onClick={closeQuickView}
                className="flex-1 border border-charcoal/25 text-[12px] uppercase tracking-[0.18em] py-4 text-center hover:border-terra hover:text-terra transition-colors"
              >
                Full Details
              </Link>
            </div>
            <p className="mt-4 text-[11px] italic text-cocoa/60">
              Handmade in small batches — slight variations are part of its
              character.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

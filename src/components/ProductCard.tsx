import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../data/products";
import { formatPrice } from "../data/site";
import { useStore } from "../store/StoreContext";
import { IconEye, IconHeart } from "./Icons";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { toggleWishlist, isWishlisted, addToCart, openQuickView, openCart } =
    useStore();
  const [loaded, setLoaded] = useState(false);
  const wished = isWishlisted(product.id);

  return (
    <article className="group relative flex flex-col">
      <div className="img-frame relative aspect-[4/5] bg-cream overflow-hidden">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={product.image}
            alt={product.name}
            loading={priority ? "eager" : "lazy"}
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
          {/* hover swap */}
          <img
            src={product.hoverImage}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        </Link>

        {/* Badges */}
        {product.badge && (
          <span className="absolute left-3 top-3 bg-ivory/90 backdrop-blur px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-charcoal">
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wished
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wished}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 backdrop-blur transition-all duration-300 hover:scale-110 cursor-pointer ${
            wished ? "text-terra" : "text-charcoal/70 hover:text-terra"
          }`}
        >
          <IconHeart width={16} height={16} filled={wished} />
        </button>

        {/* Quick actions on hover */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() => {
              addToCart(product, 1, true);
              openCart();
            }}
            className="flex-1 bg-charcoal/90 backdrop-blur text-ivory text-[11px] uppercase tracking-[0.18em] py-3 hover:bg-terra transition-colors cursor-pointer"
          >
            Add to Bag
          </button>
          <button
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-[42px] w-[42px] items-center justify-center bg-ivory/95 text-charcoal hover:text-terra transition-colors cursor-pointer"
          >
            <IconEye width={17} height={17} />
          </button>
        </div>
      </div>

      <div className="pt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-serif text-[17px] leading-snug text-charcoal">
            <Link
              to={`/product/${product.id}`}
              className="hover:text-terra transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-[12px] text-cocoa/65">
            {product.artisan.name} · {product.artisan.village}
          </p>
        </div>
        <p className="text-[14px] font-medium text-charcoal whitespace-nowrap">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  );
}

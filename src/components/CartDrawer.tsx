import { Link } from "react-router-dom";
import { useStore } from "../store/StoreContext";
import { formatPrice, site } from "../data/site";
import { IconClose, IconHeart, IconMinus, IconPlus, IconTruck } from "./Icons";

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    closeCart,
    updateQty,
    removeFromCart,
    cartTotal,
    cartCount,
  } = useStore();

  if (!cartOpen) return null;

  const freeShip = Math.max(0, site.freeShippingThreshold - cartTotal);
  const progress = Math.min(
    100,
    (cartTotal / site.freeShippingThreshold) * 100
  );

  return (
    <div className="fixed inset-0 z-[70]">
      <div
        className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm animate-fade-in"
        onClick={closeCart}
        aria-hidden
      />
      <aside
        role="dialog"
        aria-label="Shopping bag"
        className="absolute inset-y-0 right-0 w-full max-w-md bg-ivory shadow-soft flex flex-col animate-slide-in-right"
      >
        <header className="flex items-center justify-between px-6 py-5 border-b border-charcoal/10">
          <h2 className="font-serif text-2xl font-light">
            Your Bag{" "}
            <span className="text-[13px] text-cocoa/60 font-sans">
              ({cartCount} {cartCount === 1 ? "item" : "items"})
            </span>
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:text-terra transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <IconClose width={20} height={20} />
          </button>
        </header>

        {/* Free shipping progress */}
        <div className="px-6 pt-5 pb-4 border-b border-charcoal/8 bg-cream/60">
          {freeShip > 0 ? (
            <p className="text-[12px] text-cocoa/80">
              You're {formatPrice(freeShip)} away from{" "}
              <span className="font-semibold text-charcoal">free shipping</span>
            </p>
          ) : (
            <p className="text-[12px] font-medium text-terra">
              You've unlocked free shipping
            </p>
          )}
          <div className="mt-2.5 h-[3px] bg-charcoal/10 overflow-hidden">
            <div
              className="h-full bg-terra transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <IconTruck width={40} height={40} className="text-cocoa/30" />
            <p className="mt-5 font-serif text-2xl font-light">
              Your bag is empty
            </p>
            <p className="mt-2 text-[13px] text-cocoa/70">
              Fill it with something made by hand.
            </p>
            <button
              onClick={closeCart}
              className="mt-7 bg-charcoal text-ivory uppercase tracking-[0.18em] text-[12px] px-8 py-3.5 hover:bg-terra transition-colors cursor-pointer"
            >
              Shop the Collection
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6 divide-y divide-charcoal/8">
              {cart.map(({ product, qty }) => (
                <li key={product.id} className="py-5 flex gap-4">
                  <Link
                    to={`/product/${product.id}`}
                    onClick={closeCart}
                    className="shrink-0 w-20 h-24 overflow-hidden bg-cream"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <Link
                        to={`/product/${product.id}`}
                        onClick={closeCart}
                        className="font-serif text-[15px] leading-snug hover:text-terra transition-colors"
                      >
                        {product.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-cocoa/50 hover:text-terra transition-colors cursor-pointer mt-0.5"
                        aria-label={`Remove ${product.name}`}
                      >
                        <IconClose width={14} height={14} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[11px] text-cocoa/60">
                      {product.color}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center border border-charcoal/20">
                        <button
                          onClick={() => updateQty(product.id, qty - 1)}
                          className="p-2 hover:text-terra transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <IconMinus width={13} height={13} />
                        </button>
                        <span className="w-8 text-center text-[13px]">
                          {qty}
                        </span>
                        <button
                          onClick={() => updateQty(product.id, qty + 1)}
                          className="p-2 hover:text-terra transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <IconPlus width={13} height={13} />
                        </button>
                      </div>
                      <p className="text-[14px] font-medium">
                        {formatPrice(product.price * qty)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="px-6 py-6 border-t border-charcoal/10 bg-cream/60">
              <div className="flex items-center justify-between text-[13px] text-cocoa/80">
                <span>Subtotal</span>
                <span className="font-medium text-charcoal">
                  {formatPrice(cartTotal)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-cocoa/60">
                {site.taxLabel} · Shipping calculated at checkout
              </p>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="mt-4 block w-full bg-charcoal text-ivory text-center uppercase tracking-[0.2em] text-[12px] py-4 hover:bg-terra transition-colors"
              >
                Checkout · {formatPrice(cartTotal)}
              </Link>
              <button
                onClick={closeCart}
                className="mt-2.5 w-full text-[11px] uppercase tracking-[0.2em] text-cocoa/70 hover:text-terra py-2 transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

export function WishlistDrawer() {
  return null;
}

export function WishlistHeart({ id }: { id: string }) {
  const { toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(id);
  return (
    <button
      onClick={() => toggleWishlist(id)}
      aria-label="Toggle wishlist"
      className={wished ? "text-terra" : "text-charcoal/60 hover:text-terra transition-colors"}
    >
      <IconHeart width={18} height={18} filled={wished} />
    </button>
  );
}

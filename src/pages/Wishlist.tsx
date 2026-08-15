import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useStore } from "../store/StoreContext";
import ProductCard from "../components/ProductCard";
import Button from "../components/Button";
import { IconHeart } from "../components/Icons";
import usePageMeta from "../hooks/usePageMeta";

export default function Wishlist() {
  usePageMeta("Wishlist");
  const { wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <section className="bg-cream/80 pt-36 sm:pt-44 pb-14 sm:pb-20 border-b border-charcoal/8">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.32em] text-terra">Saved for later</p>
          <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-light text-charcoal">
            Your wishlist
          </h1>
          <p className="mt-5 text-[15px] text-cocoa/85">
            {items.length === 0
              ? "The pieces you love, kept safe until you're ready."
              : `${items.length} ${items.length === 1 ? "piece" : "pieces"} waiting for you.`}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 py-14 sm:py-20">
        {items.length === 0 ? (
          <div className="py-24 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terra/10 text-terra">
              <IconHeart width={26} height={26} />
            </span>
            <p className="mt-6 font-serif text-3xl font-light text-charcoal">
              Nothing saved — yet.
            </p>
            <p className="mt-3 text-[14px] text-cocoa/70 max-w-sm mx-auto">
              Tap the heart on any piece to keep it here, ready for when the
              moment feels right.
            </p>
            <div className="mt-8">
              <Button to="/shop" arrow>
                Explore the collection
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>
        )}

        {items.length > 0 && (
          <p className="mt-16 text-center">
            <Link
              to="/custom-orders"
              className="text-[12px] uppercase tracking-[0.2em] text-terra hover:text-terra/70 transition-colors"
            >
              Want this in another color, size, or volume? → Custom orders
            </Link>
          </p>
        )}
      </section>
    </>
  );
}

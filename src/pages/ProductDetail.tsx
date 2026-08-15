import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct, relatedProducts } from "../data/products";
import { formatPrice, site } from "../data/site";
import { useStore } from "../store/StoreContext";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import Button from "../components/Button";
import Accordion from "../components/Accordion";
import SectionHeading from "../components/SectionHeading";
import {
  IconBag,
  IconBox,
  IconHeart,
  IconShield,
  IconSparkle,
  IconStar,
  IconTruck,
} from "../components/Icons";
import usePageMeta from "../hooks/usePageMeta";

export default function ProductDetail() {
  const { id } = useParams();
  const product = id ? getProduct(id) : undefined;
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [color, setColor] = useState(product?.color ?? "");
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    setQty(1);
    setActiveImg(0);
    if (product) setColor(product.color);
    window.scrollTo({ top: 0 });
  }, [product]);

  usePageMeta(
    product ? product.name : "Product",
    product?.description
  );

  if (!product) {
    return (
      <div className="pt-44 pb-32 text-center px-5">
        <p className="font-serif text-4xl font-light">Piece not found</p>
        <p className="mt-4 text-cocoa/70">
          This piece may have sold out or moved on.
        </p>
        <div className="mt-8">
          <Button to="/shop">Back to the collection</Button>
        </div>
      </div>
    );
  }

  const wished = isWishlisted(product.id);
  const related = relatedProducts(product);
  const lowStock = product.stock <= 8;

  const accordionItems = [
    {
      title: "Materials",
      content: (
        <>
          <p>
            {product.material}. Sourced from farms and co-operatives we know
            by name, dyed with plant-based dyes wherever color is needed.
          </p>
          <p className="mt-2 text-[13px] text-cocoa/70">
            {product.artisan.name} ({product.artisan.village}) selects and
            prepares every strand personally.
          </p>
        </>
      ),
    },
    {
      title: "How It's Made",
      content: (
        <p>
          Woven entirely by hand using traditional techniques — pit loom,
          hand-coiling, and twining — the {product.name} takes between 6 and
          14 hours of focused craft, spread over several days of drying,
          weaving, and finishing.
        </p>
      ),
    },
    {
      title: "Dimensions",
      content: <p>{product.dimensions}. Handmade dimensions vary slightly.</p>,
    },
    {
      title: "Care Instructions",
      content: (
        <p>
          Keep dry and out of direct sunlight when not in use. Spot clean with
          a barely damp cloth. Reshape gently after washing. Avoid machine
          washing — it is a handwoven piece, after all.
        </p>
      ),
    },
    {
      title: "Shipping & Returns",
      content: (
        <p>
          Dispatches in 3–5 working days. Domestic delivery 4–8 working days,
          international 8–15. Unused items can be returned within 7 days of
          delivery. Full details in our Help section.
        </p>
      ),
    },
  ];

  const proceedToCheckout = () => {
    setBuying(true);
    addToCart(product, qty, true);
    window.setTimeout(() => {
      window.location.assign("/checkout");
    }, 250);
  };

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-32 sm:pt-40 pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.22em] text-cocoa/60">
          <Link to="/" className="hover:text-terra transition-colors">Home</Link>
          <span className="mx-2.5">/</span>
          <Link to="/shop" className="hover:text-terra transition-colors">Shop</Link>
          <span className="mx-2.5">/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="relative img-frame aspect-[4/5] bg-cream">
              <img
                src={product.gallery[activeImg]}
                alt={`${product.name} — view ${activeImg + 1}`}
                key={activeImg}
                className="absolute inset-0 h-full w-full object-cover animate-fade-in"
              />
              {product.badge && (
                <span className="absolute left-4 top-4 bg-ivory/90 backdrop-blur px-3 py-1.5 text-[10px] uppercase tracking-[0.22em]">
                  {product.badge}
                </span>
              )}
              {lowStock && (
                <span className="absolute right-4 top-4 bg-terra text-ivory px-3 py-1.5 text-[10px] uppercase tracking-[0.18em]">
                  Only {product.stock} left
                </span>
              )}
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.gallery.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`aspect-square overflow-hidden transition-all duration-300 cursor-pointer ${
                    activeImg === i
                      ? "ring-2 ring-terra ring-offset-2 ring-offset-ivory"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:pl-4">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.3em] text-terra">
                Handwoven by {product.artisan.name} · {product.artisan.village}
              </p>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-light leading-[1.08]">
                {product.name}
              </h1>
              <div className="mt-4 flex items-center gap-3 text-[13px]">
                <span className="flex text-terra">
                  {[...Array(5)].map((_, i) => (
                    <IconStar
                      key={i}
                      width={14}
                      height={14}
                      className={i < Math.round(product.rating) ? "" : "opacity-25"}
                    />
                  ))}
                </span>
                <span className="text-cocoa/70">
                  {product.rating} · {product.reviews} reviews
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                <p className="text-2xl font-medium">{formatPrice(product.price)}</p>
                {product.compareAt && (
                  <p className="text-[15px] text-cocoa/50 line-through">
                    {formatPrice(product.compareAt)}
                  </p>
                )}
                <span className="text-[11px] text-cocoa/50 uppercase tracking-[0.15em]">
                  {site.taxLabel}
                </span>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-cocoa/85">
                {product.description}
              </p>

              {/* Specs */}
              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 text-[14px]">
                <div className="border-t border-charcoal/10 pt-3">
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-cocoa/55">Material</dt>
                  <dd className="mt-1 font-medium">{product.material}</dd>
                </div>
                <div className="border-t border-charcoal/10 pt-3">
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-cocoa/55">Dimensions</dt>
                  <dd className="mt-1 font-medium">{product.dimensions}</dd>
                </div>
                <div className="border-t border-charcoal/10 pt-3">
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-cocoa/55">Color</dt>
                  <dd className="mt-1 font-medium">{color}</dd>
                </div>
                <div className="border-t border-charcoal/10 pt-3">
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-cocoa/55">Origin</dt>
                  <dd className="mt-1 font-medium">{product.artisan.village}</dd>
                </div>
              </dl>

              {/* Colors */}
              <div className="mt-7">
                <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa/55 mb-3">
                  Color — <span className="text-charcoal">{color}</span>
                </p>
                <div className="flex gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      aria-label={`Color: ${c}`}
                      className={`px-4 py-2 text-[12px] border transition-all cursor-pointer ${
                        color === c
                          ? "border-terra text-terra bg-terra/5"
                          : "border-charcoal/20 text-charcoal/70 hover:border-charcoal/50"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Qty + actions */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <div className="flex items-center border border-charcoal/20 self-start">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-4 py-3.5 hover:text-terra transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-[15px]">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                    className="px-4 py-3.5 hover:text-terra transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => {
                    addToCart(product, qty);
                  }}
                  className="flex-1 bg-charcoal text-ivory uppercase tracking-[0.18em] text-[12px] py-4 flex items-center justify-center gap-2.5 hover:bg-terra transition-colors cursor-pointer"
                >
                  <IconBag width={16} height={16} /> Add to Bag
                </button>
                <button
                  onClick={proceedToCheckout}
                  disabled={buying}
                  className="flex-1 border-2 border-charcoal text-charcoal uppercase tracking-[0.18em] text-[12px] py-4 hover:bg-charcoal hover:text-ivory transition-colors cursor-pointer disabled:opacity-50"
                >
                  {buying ? "Redirecting…" : "Buy Now"}
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={wished}
                  aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                  className={`w-[52px] border flex items-center justify-center transition-all cursor-pointer ${
                    wished
                      ? "border-terra text-terra"
                      : "border-charcoal/25 text-charcoal/60 hover:border-terra hover:text-terra"
                  }`}
                >
                  <IconHeart width={19} height={19} filled={wished} />
                </button>
              </div>

              {/* Trust row */}
              <div className="mt-7 grid grid-cols-3 gap-3 text-center">
                {[
                  { icon: <IconTruck width={18} height={18} />, label: "Ships in 3–5 days" },
                  { icon: <IconShield width={18} height={18} />, label: "7-day returns" },
                  { icon: <IconBox width={18} height={18} />, label: "Hand-finished" },
                ].map((t) => (
                  <div key={t.label} className="border border-charcoal/10 py-4 px-2">
                    <span className="mx-auto flex justify-center text-terra">{t.icon}</span>
                    <p className="mt-2 text-[10.5px] uppercase tracking-[0.16em] text-cocoa/75">
                      {t.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Accordions */}
              <div className="mt-10">
                <Accordion items={accordionItems} />
              </div>

              {/* Handmade note */}
              <div className="mt-8 bg-cream/70 border-l-2 border-terra p-5">
                <p className="flex items-start gap-3 text-[13px] leading-relaxed text-cocoa/85">
                  <IconSparkle width={16} height={16} className="text-terra shrink-0 mt-0.5" />
                  Because this piece is handmade, slight variations in texture,
                  color, and shape are part of its character — and part of its
                  charm.
                </p>
              </div>

              {/* Artisan box */}
              <div className="mt-10 flex items-center gap-5 border border-charcoal/10 p-5">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-cream">
                  <img
                    src={product.hoverImage}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-serif text-lg">Woven by {product.artisan.name}</p>
                  <p className="text-[12px] text-cocoa/70">
                    {product.artisan.village} · every piece signed by its maker
                  </p>
                  <Link
                    to="/story#artisans"
                    className="mt-1.5 inline-block text-[11px] uppercase tracking-[0.22em] text-terra hover:text-terra/70 transition-colors"
                  >
                    Meet the makers →
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pb-24 sm:pb-32">
        <SectionHeading
          eyebrow="Complete the story"
          title="You may also like."
        />
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12">
          {related.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

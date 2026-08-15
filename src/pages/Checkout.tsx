import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../store/StoreContext";
import { formatPrice, site } from "../data/site";
import Button from "../components/Button";
import usePageMeta from "../hooks/usePageMeta";
import {
  IconCard,
  IconCheck,
  IconChevron,
  IconMinus,
  IconPlus,
  IconRupee,
  IconShield,
  IconTruck,
} from "../components/Icons";

type Step = "details" | "payment" | "review";
type PayMethod = "card" | "upi" | "netbanking" | "cod";

const steps: { id: Step; label: string }[] = [
  { id: "details", label: "Details" },
  { id: "payment", label: "Payment" },
  { id: "review", label: "Review" },
];

const payMethods: { id: PayMethod; label: string; note: string }[] = [
  { id: "card", label: "Credit / Debit Card", note: "Visa, Mastercard, RuPay, Amex" },
  { id: "upi", label: "UPI", note: "GPay, PhonePe, Paytm & more" },
  { id: "netbanking", label: "Net Banking", note: "All major Indian banks" },
  { id: "cod", label: "Cash on Delivery", note: "Pay when it arrives" },
];

export default function Checkout() {
  usePageMeta("Checkout");
  const { cart, cartTotal, cartCount, updateQty, removeFromCart, clearCart, toast } = useStore();
  const [step, setStep] = useState<Step>("details");
  const [pay, setPay] = useState<PayMethod>("card");
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [placing, setPlacing] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pin: "",
    notes: "",
  });

  const shipping = cartTotal >= site.freeShippingThreshold ? 0 : site.shippingFlat;
  const total = cartTotal + shipping;

  const set = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const detailsValid =
    form.firstName.trim() &&
    form.email.includes("@") &&
    form.phone.trim().length >= 10 &&
    form.address.trim() &&
    form.city.trim() &&
    form.state.trim() &&
    form.pin.trim().length >= 4;

  const placeOrder = () => {
    setPlacing(true);
    window.setTimeout(() => {
      setPlacing(false);
      setPlaced(true);
      setOrderId(`WW${Date.now().toString().slice(-6)}`);
      clearCart();
      window.scrollTo({ top: 0 });
    }, 1200);
  };

  /* ── Success screen ─────────────────────────────────── */
  if (placed) {
    return (
      <section className="pt-44 pb-32 px-5">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terra/10 text-terra">
            <IconCheck width={28} height={28} />
          </span>
          <h1 className="mt-7 font-serif text-4xl sm:text-5xl font-light text-charcoal">
            Thank you — it's on its way.
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-cocoa/80">
            Order <span className="font-semibold text-charcoal">{orderId}</span>{" "}
            confirmed. A woven piece is being prepared by hand for{" "}
            <span className="font-medium text-charcoal">
              {form.firstName} {form.lastName}
            </span>
            . You'll receive dispatch and tracking details at{" "}
            <span className="font-medium text-charcoal">{form.email}</span>.
          </p>
          <p className="mt-4 text-[13px] text-cocoa/60 italic">
            Handmade means patient — your piece ships in 3–5 working days.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button to="/shop" variant="primary">
              Continue shopping
            </Button>
            <Button to="/journal" variant="outline">
              Read the journal
            </Button>
          </div>
        </div>
      </section>
    );
  }

  /* ── Empty cart guard ───────────────────────────────── */
  if (cart.length === 0) {
    return (
      <section className="pt-44 pb-32 px-5 text-center">
        <IconTruck width={44} height={44} className="mx-auto text-cocoa/30" />
        <h1 className="mt-6 font-serif text-4xl font-light text-charcoal">
          Your bag is empty
        </h1>
        <p className="mt-3 text-cocoa/70">
          Fill it with something woven by hand.
        </p>
        <div className="mt-8">
          <Button to="/shop">Shop the collection</Button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-36 sm:pt-44 pb-24">
      <nav aria-label="Checkout progress" className="flex items-center justify-center gap-0 sm:gap-6">
        {steps.map((s, i) => {
          const active = step === s.id;
          const done = steps.findIndex((x) => x.id === step) > i;
          return (
            <div key={s.id} className="flex items-center gap-0 sm:gap-6">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-[12px] transition-colors ${
                    active
                      ? "bg-terra text-ivory"
                      : done
                        ? "bg-charcoal text-ivory"
                        : "border border-charcoal/25 text-cocoa/60"
                  }`}
                >
                  {done ? <IconCheck width={13} height={13} /> : i + 1}
                </span>
                <span
                  className={`text-[11px] uppercase tracking-[0.22em] ${
                    active ? "text-charcoal font-medium" : "text-cocoa/50"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <span className="mx-3 sm:mx-4 h-px w-8 sm:w-16 bg-charcoal/15" />
              )}
            </div>
          );
        })}
      </nav>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_420px]">
        {/* Left column */}
        <div>
          {step === "details" && (
            <div className="animate-fade-in">
              <h2 className="font-serif text-3xl font-light">Delivery details</h2>
              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <Field label="First name *">
                  <input value={form.firstName} onChange={set("firstName")} placeholder="First name" className={inputCls} />
                </Field>
                <Field label="Last name">
                  <input value={form.lastName} onChange={set("lastName")} placeholder="Last name" className={inputCls} />
                </Field>
                <Field label="Email *">
                  <input type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" className={inputCls} />
                </Field>
                <Field label="Phone *">
                  <input type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 …" className={inputCls} />
                </Field>
              </div>
              <div className="mt-6">
                <Field label="Address *">
                  <input value={form.address} onChange={set("address")} placeholder="House, street, area" className={inputCls} />
                </Field>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                <Field label="City *">
                  <input value={form.city} onChange={set("city")} placeholder="City" className={inputCls} />
                </Field>
                <Field label="State *">
                  <input value={form.state} onChange={set("state")} placeholder="State" className={inputCls} />
                </Field>
                <Field label="PIN *">
                  <input value={form.pin} onChange={set("pin")} placeholder="PIN code" className={inputCls} />
                </Field>
              </div>
              <div className="mt-6">
                <Field label="Order notes (optional)">
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={set("notes")}
                    placeholder="Gift wrapping, delivery preferences…"
                    className={`${inputCls} resize-none`}
                  />
                </Field>
              </div>
              <div className="mt-9">
                <Button
                  size="lg"
                  disabled={!detailsValid}
                  onClick={() => {
                    if (!detailsValid) {
                      toast("Please complete all required delivery fields");
                      return;
                    }
                    setStep("payment");
                    window.scrollTo({ top: 0 });
                  }}
                >
                  Continue to payment
                </Button>
              </div>
            </div>
          )}

          {step === "payment" && (
            <div className="animate-fade-in">
              <h2 className="font-serif text-3xl font-light">Payment method</h2>
              <p className="mt-2 text-[13px] text-cocoa/65">
                Demo checkout — no real payment is processed.
              </p>
              <div className="mt-7 space-y-3">
                {payMethods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setPay(m.id)}
                    aria-pressed={pay === m.id}
                    className={`w-full flex items-center justify-between gap-4 border p-5 text-left transition-all cursor-pointer ${
                      pay === m.id
                        ? "border-terra bg-terra/5"
                        : "border-charcoal/15 hover:border-charcoal/40"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className={`flex h-11 w-11 items-center justify-center ${
                          pay === m.id ? "bg-terra text-ivory" : "bg-charcoal/5 text-cocoa/70"
                        }`}
                      >
                        {m.id === "upi" ? (
                          <IconRupee width={18} height={18} />
                        ) : (
                          <IconCard width={18} height={18} />
                        )}
                      </span>
                      <span>
                        <span className="block text-[15px] font-medium text-charcoal">{m.label}</span>
                        <span className="block text-[12px] text-cocoa/65">{m.note}</span>
                      </span>
                    </span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                        pay === m.id ? "border-terra" : "border-charcoal/25"
                      }`}
                    >
                      {pay === m.id && <span className="h-2.5 w-2.5 rounded-full bg-terra" />}
                    </span>
                  </button>
                ))}
              </div>

              {/* Simulated payment fields */}
              {pay === "card" && (
                <div className="mt-6 border border-charcoal/15 p-6 bg-cream/40 animate-fade-in">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Card number">
                      <input placeholder="1234 5678 9012 3456" className={inputCls} />
                    </Field>
                    <Field label="Name on card">
                      <input placeholder="As printed on card" className={inputCls} />
                    </Field>
                    <Field label="Expiry">
                      <input placeholder="MM / YY" className={inputCls} />
                    </Field>
                    <Field label="CVV">
                      <input type="password" placeholder="•••" className={inputCls} />
                    </Field>
                  </div>
                </div>
              )}
              {pay === "upi" && (
                <div className="mt-6 border border-charcoal/15 p-6 bg-cream/40 animate-fade-in">
                  <Field label="UPI ID">
                    <input placeholder="yourname@upi" className={inputCls} />
                  </Field>
                  <p className="mt-3 text-[12px] text-cocoa/65">
                    A collect request will be sent to this UPI ID on placement.
                  </p>
                </div>
              )}
              {pay === "netbanking" && (
                <div className="mt-6 border border-charcoal/15 p-6 bg-cream/40 animate-fade-in">
                  <Field label="Select bank">
                    <select className={inputCls}>
                      <option>HDFC Bank</option>
                      <option>State Bank of India</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Other bank</option>
                    </select>
                  </Field>
                </div>
              )}
              {pay === "cod" && (
                <div className="mt-6 border border-charcoal/15 p-6 bg-cream/40 animate-fade-in flex items-start gap-3">
                  <IconTruck width={18} height={18} className="text-terra shrink-0 mt-0.5" />
                  <p className="text-[13.5px] text-cocoa/80 leading-relaxed">
                    Pay in cash or by UPI when your handwoven piece arrives.
                    A {formatPrice(49)} handling fee applies — keep it simple,
                    carry the craft.
                  </p>
                </div>
              )}

              <div className="mt-9 flex items-center gap-4">
                <button
                  onClick={() => setStep("details")}
                  className="text-[12px] uppercase tracking-[0.2em] text-cocoa/60 hover:text-terra transition-colors cursor-pointer flex items-center gap-2"
                >
                  <IconChevron width={14} height={14} className="rotate-90" /> Back
                </button>
                <Button size="lg" onClick={() => { setStep("review"); window.scrollTo({ top: 0 }); }}>
                  Review order
                </Button>
              </div>
            </div>
          )}

          {step === "review" && (
            <div className="animate-fade-in">
              <h2 className="font-serif text-3xl font-light">Review your order</h2>
              <div className="mt-7 grid gap-8 sm:grid-cols-2">
                <div className="border border-charcoal/10 p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-[0.25em] text-cocoa/60">Deliver to</p>
                    <button onClick={() => setStep("details")} className="text-[11px] uppercase tracking-[0.2em] text-terra hover:text-terra/70 cursor-pointer">
                      Edit
                    </button>
                  </div>
                  <p className="mt-3 text-[15px] font-medium text-charcoal">
                    {form.firstName} {form.lastName}
                  </p>
                  <p className="mt-1 text-[13.5px] text-cocoa/75 leading-relaxed">
                    {form.address}, {form.city}, {form.state} — {form.pin}
                  </p>
                  <p className="mt-1 text-[13.5px] text-cocoa/75">{form.phone}</p>
                  <p className="text-[13.5px] text-cocoa/75">{form.email}</p>
                </div>
                <div className="border border-charcoal/10 p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-[0.25em] text-cocoa/60">Payment</p>
                    <button onClick={() => setStep("payment")} className="text-[11px] uppercase tracking-[0.2em] text-terra hover:text-terra/70 cursor-pointer">
                      Edit
                    </button>
                  </div>
                  <p className="mt-3 text-[15px] font-medium text-charcoal">
                    {payMethods.find((m) => m.id === pay)?.label}
                  </p>
                  <p className="mt-1 text-[13px] text-cocoa/70">
                    {pay === "cod"
                      ? `Pay on delivery · ${formatPrice(49)} handling fee`
                      : "Secured · simulated for this demo"}
                  </p>
                  <p className="mt-4 flex items-center gap-2 text-[12px] text-cocoa/60">
                    <IconShield width={14} height={14} className="text-terra" />
                    Protected by 256-bit encryption
                  </p>
                </div>
              </div>

              <div className="mt-9 flex items-center gap-4">
                <button
                  onClick={() => setStep("payment")}
                  className="text-[12px] uppercase tracking-[0.2em] text-cocoa/60 hover:text-terra transition-colors cursor-pointer flex items-center gap-2"
                >
                  <IconChevron width={14} height={14} className="rotate-90" /> Back
                </button>
                <Button size="lg" disabled={placing} onClick={placeOrder}>
                  {placing
                    ? "Placing order…"
                    : pay === "cod"
                      ? `Place order · ${formatPrice(total + 49)}`
                      : `Place order · ${formatPrice(total)}`}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <aside className="lg:sticky lg:top-40 self-start">
          <div className="border border-charcoal/10 bg-cream/40 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-light">Order summary</h2>
            <ul className="mt-6 space-y-5">
              {cart.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-4">
                  <div className="relative shrink-0 w-16 h-20 bg-charcoal overflow-hidden">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    <span className="absolute -top-0 -right-0 bg-charcoal text-ivory text-[10px] h-5 w-5 flex items-center justify-center">
                      {qty}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13.5px] font-medium text-charcoal leading-snug">{product.name}</p>
                    <p className="text-[11.5px] text-cocoa/60">{product.color}</p>
                    <div className="mt-1.5 flex items-center gap-3">
                      <div className="flex items-center border border-charcoal/20">
                        <button
                          onClick={() => updateQty(product.id, qty - 1)}
                          className="p-1.5 hover:text-terra transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <IconMinus width={11} height={11} />
                        </button>
                        <span className="w-6 text-center text-[12px]">{qty}</span>
                        <button
                          onClick={() => updateQty(product.id, qty + 1)}
                          className="p-1.5 hover:text-terra transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <IconPlus width={11} height={11} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-[10.5px] uppercase tracking-[0.15em] text-cocoa/50 hover:text-terra transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="text-[13.5px] font-medium whitespace-nowrap">
                    {formatPrice(product.price * qty)}
                  </p>
                </li>
              ))}
            </ul>

            <dl className="mt-7 space-y-2.5 border-t border-charcoal/10 pt-5 text-[14px]">
              <div className="flex justify-between text-cocoa/80">
                <dt>Subtotal ({cartCount} {cartCount === 1 ? "item" : "items"})</dt>
                <dd className="font-medium text-charcoal">{formatPrice(cartTotal)}</dd>
              </div>
              <div className="flex justify-between text-cocoa/80">
                <dt>Shipping</dt>
                <dd className="font-medium text-charcoal">
                  {shipping === 0 ? (
                    <span className="text-terra">Free</span>
                  ) : (
                    formatPrice(shipping)
                  )}
                </dd>
              </div>
              {pay === "cod" && step !== "details" && (
                <div className="flex justify-between text-cocoa/80">
                  <dt>COD handling</dt>
                  <dd className="font-medium text-charcoal">{formatPrice(49)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-charcoal/10 pt-3 text-[16px]">
                <dt className="font-medium text-charcoal">Total</dt>
                <dd className="font-semibold text-charcoal">
                  {formatPrice(total + (pay === "cod" && step !== "details" ? 49 : 0))}
                </dd>
              </div>
              <p className="text-[11px] text-cocoa/55">{site.taxLabel} · shipping calculated</p>
            </dl>

            <p className="mt-6 flex items-center gap-2.5 text-[12px] text-cocoa/65">
              <IconTruck width={15} height={15} className="text-terra shrink-0" />
              {shipping === 0
                ? "Free shipping unlocked — nice choice."
                : `Free shipping over ${formatPrice(site.freeShippingThreshold)}`}
            </p>
          </div>

          <Link
            to="/shop"
            className="mt-5 block text-center text-[12px] uppercase tracking-[0.2em] text-cocoa/60 hover:text-terra transition-colors"
          >
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}

const inputCls =
  "w-full bg-transparent border-b-2 border-charcoal/20 py-3 text-[14px] transition-colors focus:border-terra focus:outline-none placeholder:text-cocoa/40";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cocoa/70">{label}</span>
      {children}
    </label>
  );
}

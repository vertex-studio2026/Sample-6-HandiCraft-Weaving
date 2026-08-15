import { useState } from "react";
import Button from "../components/Button";
import { site } from "../data/site";
import { useStore } from "../store/StoreContext";
import usePageMeta from "../hooks/usePageMeta";
import { IconCheck } from "../components/Icons";

export default function Account() {
  usePageMeta("Account");
  const { toast } = useStore();
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
      toast("Please enter a valid email and password (6+ characters)");
      return;
    }
    setSignedIn(true);
    toast(mode === "signin" ? "Welcome back" : "Account created — welcome");
  };

  if (signedIn) {
    const displayName = name.trim() || email.split("@")[0];
    return (
      <section className="pt-44 pb-32 px-5">
        <div className="mx-auto max-w-2xl">
          <div className="border border-charcoal/10 bg-cream/40 p-8 sm:p-12 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-terra/10 text-terra">
              <IconCheck width={24} height={24} />
            </span>
            <h1 className="mt-6 font-serif text-4xl font-light text-charcoal">
              Hello, {displayName}.
            </h1>
            <p className="mt-3 text-[14px] text-cocoa/75">
              This is a demo account area. In the full store, this is where
              orders, addresses, and wishlist sync live.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { v: "0", l: "Orders" },
                { v: "1", l: "Wishlist" },
                { v: "0", l: "Addresses" },
              ].map((s) => (
                <div key={s.l} className="border border-charcoal/10 bg-ivory p-5">
                  <p className="font-serif text-2xl font-light text-terra">{s.v}</p>
                  <p className="mt-1 text-[10.5px] uppercase tracking-[0.2em] text-cocoa/60">{s.l}</p>
                </div>
              ))}
            </div>
            <div className="mt-9">
              <Button variant="outline" onClick={() => setSignedIn(false)}>
                Sign out
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-44 pb-32 px-5">
      <div className="mx-auto max-w-md">
        <p className="text-center text-[11px] uppercase tracking-[0.32em] text-terra">
          {site.name}
        </p>
        <h1 className="mt-4 text-center font-serif text-4xl sm:text-5xl font-light text-charcoal">
          {mode === "signin" ? "Welcome back." : "Join the community."}
        </h1>
        <p className="mt-4 text-center text-[14px] text-cocoa/75">
          {mode === "signin"
            ? "Sign in to track orders and keep your wishlist in sync."
            : "Create an account for a slower, more personal shopping experience."}
        </p>

        <div className="mt-9 flex border border-charcoal/15">
          {(["signin", "register"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 py-3.5 text-[12px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                mode === m
                  ? "bg-charcoal text-ivory"
                  : "text-cocoa/60 hover:text-charcoal"
              }`}
            >
              {m === "signin" ? "Sign in" : "Register"}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-8 border border-charcoal/10 bg-cream/40 p-7 sm:p-9">
          {mode === "register" && (
            <label className="block">
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cocoa/70">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={inputCls}
              />
            </label>
          )}
          <label className={`block ${mode === "register" ? "mt-6" : ""}`}>
            <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cocoa/70">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className={inputCls}
            />
          </label>
          <label className="block mt-6">
            <span className="mb-1.5 block text-[11px] uppercase tracking-[0.22em] text-cocoa/70">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputCls}
            />
          </label>
          {mode === "signin" && (
            <p className="mt-4 text-right">
              <button type="button" onClick={() => toast("Password reset link sent (demo)")} className="text-[12px] text-cocoa/60 hover:text-terra transition-colors cursor-pointer">
                Forgot password?
              </button>
            </p>
          )}
          <div className="mt-8">
            <Button type="submit" size="lg" className="w-full">
              {mode === "signin" ? "Sign in" : "Create account"}
            </Button>
          </div>
          <p className="mt-5 text-center text-[12px] text-cocoa/60">
            Demo mode — any email and password (6+ characters) will work.
          </p>
        </form>
      </div>
    </section>
  );
}

const inputCls =
  "w-full bg-transparent border-b-2 border-charcoal/20 py-3 text-[14px] transition-colors focus:border-terra focus:outline-none placeholder:text-cocoa/40";

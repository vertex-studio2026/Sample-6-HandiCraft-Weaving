import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "../data/products";

export interface CartItem {
  product: Product;
  qty: number;
}

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  searchOpen: boolean;
  quickView: Product | null;
  toasts: { id: number; message: string }[];
  addToCart: (product: Product, qty?: number, silent?: boolean) => void;
  updateQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  toast: (message: string) => void;
  cartCount: number;
  cartTotal: number;
}

const StoreContext = createContext<StoreState | null>(null);

const readLS = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readLS("ww-cart", []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readLS("ww-wishlist", [])
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);
  const toastId = useRef(0);

  useEffect(() => {
    localStorage.setItem("ww-cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("ww-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setSearchOpen(false);
        setQuickView(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      cartOpen || searchOpen || quickView ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, searchOpen, quickView]);

  const toast = useCallback((message: string) => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, message }]);
    window.setTimeout(
      () => setToasts((t) => t.filter((x) => x.id !== id)),
      2600
    );
  }, []);

  const addToCart = useCallback(
    (product: Product, qty = 1, silent = false) => {
      setCart((c) => {
        const existing = c.find((i) => i.product.id === product.id);
        if (existing) {
          return c.map((i) =>
            i.product.id === product.id
              ? { ...i, qty: Math.min(i.qty + qty, 20) }
              : i
          );
        }
        return [...c, { product, qty }];
      });
      if (!silent) toast(`Added to bag — ${product.name}`);
    },
    [toast]
  );

  const updateQty = useCallback((id: string, qty: number) => {
    setCart((c) =>
      qty <= 0
        ? c.filter((i) => i.product.id !== id)
        : c.map((i) =>
            i.product.id === id ? { ...i, qty: Math.min(qty, 20) } : i
          )
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((c) => c.filter((i) => i.product.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (id: string) => {
      setWishlist((w) => {
        const has = w.includes(id);
        toast(has ? "Removed from wishlist" : "Saved to wishlist");
        return has ? w.filter((x) => x !== id) : [...w, id];
      });
    },
    [toast]
  );

  const isWishlisted = useCallback(
    (id: string) => wishlist.includes(id),
    [wishlist]
  );

  const openCart = useCallback(() => {
    setSearchOpen(false);
    setQuickView(null);
    setCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openSearch = useCallback(() => {
    setCartOpen(false);
    setQuickView(null);
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openQuickView = useCallback((product: Product) => {
    setCartOpen(false);
    setSearchOpen(false);
    setQuickView(product);
  }, []);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  const cartCount = useMemo(
    () => cart.reduce((n, i) => n + i.qty, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () => cart.reduce((n, i) => n + i.qty * i.product.price, 0),
    [cart]
  );

  const value: StoreState = {
    cart,
    wishlist,
    cartOpen,
    searchOpen,
    quickView,
    toasts,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    openCart,
    closeCart,
    openSearch,
    closeSearch,
    openQuickView,
    closeQuickView,
    toast,
    cartCount,
    cartTotal,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

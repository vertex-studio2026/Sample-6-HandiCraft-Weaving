import { useEffect } from "react";

/** Sets document title per page for good SEO structure. */
export default function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} — WEAVE & WILD`
      : "WEAVE & WILD — Handcrafted Bags, Baskets & Accessories";
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", description);
    }
  }, [title, description]);
}

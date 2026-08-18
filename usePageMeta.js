import { useEffect } from "react";

/**
 * Sets a unique document title and meta description per page, and scrolls
 * to top on route change. Keeps SEO tags accurate without adding a
 * head-management dependency.
 */
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    if (description) meta.setAttribute("content", description);

    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [title, description]);
}

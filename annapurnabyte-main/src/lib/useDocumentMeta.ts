import { useEffect } from "react";

/**
 * Sets document.title and the meta description tag, restoring the
 * previous values on unmount. This is a client-side stand-in for what
 * a meta-tag library or SSR setup would normally do - it's not a full
 * substitute for server-rendered meta tags (a crawler that doesn't run
 * JS won't see it), but it covers Google/Bing, which do render JS.
 */
export function useDocumentMeta(title: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    const prevDescription = meta?.getAttribute("content") ?? null;

    if (description) {
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }

    return () => {
      document.title = prevTitle;
      if (meta && prevDescription !== null) {
        meta.setAttribute("content", prevDescription);
      }
    };
  }, [title, description]);
}

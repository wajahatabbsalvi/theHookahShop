import { useEffect } from "react";
const SITE_NAME = "The Hookah Shop Pakistan";
const BASE_URL = "https://hookahshoppakistan.store";
const DEFAULT_DESCRIPTION = "Shop premium hookahs, authentic shisha flavours, bowls, and accessories with nationwide delivery across Pakistan. Trusted since 2016.";

function upsertMeta(selector, attributes) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
}
function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}
export default function SeoHead({ title, description = DEFAULT_DESCRIPTION, path = "/", noIndex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Premium Hookahs & Accessories`;
    const canonicalUrl = `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
    document.title = fullTitle;
    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[name="robots"]', { name: "robots", content: noIndex ? "noindex, nofollow" : "index, follow" });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: fullTitle });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
    upsertCanonical(canonicalUrl);
  }, [title, description, path, noIndex]);
  return null;
}

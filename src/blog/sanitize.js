import DOMPurify from "dompurify";

/*
 * Article bodies written in the formatting editor are stored as HTML and shown
 * on the public site, so they are always cleaned before being displayed:
 * only ordinary text tags survive, and inline styles are limited to the
 * formatting the editor offers (colour, highlight, font, size, alignment).
 * Anything else — scripts, event handlers, embeds, layout CSS pasted from
 * other documents — is removed.
 */

const ALLOWED_TAGS = [
  "p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "del",
  "sub", "sup", "mark", "span", "a", "ul", "ol", "li", "blockquote", "hr", "code",
];

const ALLOWED_ATTR = ["style", "href", "target", "rel", "data-color", "start", "type"];

const ALLOWED_STYLES = new Set(["color", "background-color", "font-family", "font-size", "text-align"]);

const SAFE_VALUE = /^[#(),.%\w\s"'-]+$/;

function cleanStyle(value) {
  return String(value || "")
    .split(";")
    .map((decl) => {
      const i = decl.indexOf(":");
      if (i < 0) return null;
      const prop = decl.slice(0, i).trim().toLowerCase();
      const val = decl.slice(i + 1).trim();
      if (!ALLOWED_STYLES.has(prop) || !val || !SAFE_VALUE.test(val) || /url\s*\(|expression/i.test(val)) {
        return null;
      }
      return `${prop}: ${val}`;
    })
    .filter(Boolean)
    .join("; ");
}

let configured = false;

function configure() {
  if (configured) return;
  configured = true;

  DOMPurify.addHook("uponSanitizeAttribute", (_node, data) => {
    if (data.attrName === "style") {
      const cleaned = cleanStyle(data.attrValue);
      if (cleaned) data.attrValue = cleaned;
      else data.keepAttr = false;
    }
  });

  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    if (node.tagName === "A") {
      const href = node.getAttribute("href") || "";
      const external = /^https?:\/\//i.test(href);
      if (external) {
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener noreferrer nofollow");
      } else {
        node.removeAttribute("target");
      }
    }
  });
}

export function sanitizeArticleHtml(html) {
  configure();
  return DOMPurify.sanitize(String(html || ""), {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|tel:|\/|#)/i,
  });
}

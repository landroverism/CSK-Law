export function formatDate(ms) {
  if (!ms) return "";
  try {
    return new Date(ms).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export function formatShortDate(ms) {
  if (!ms) return { day: "", rest: "" };
  try {
    const d = new Date(ms);
    return {
      day: d.toLocaleDateString(undefined, { day: "2-digit" }),
      rest: d.toLocaleDateString(undefined, { month: "short", year: "numeric" }),
    };
  } catch {
    return { day: "", rest: "" };
  }
}

/** Estimated reading time in minutes (≈220 words per minute, minimum 1). */
export function readingTime(...texts) {
  const words = texts
    .filter(Boolean)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/**
 * Split a plain-text body into paragraphs: each line (or block separated by
 * blank lines) becomes its own paragraph, as authors write in the admin textarea.
 */
export function toParagraphs(body) {
  return String(body || "")
    .replace(/\r\n?/g, "\n")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/**
 * Turn a plain-text body into readable blocks without changing its words:
 *  - "# Heading" lines become headings and "- item" lines become list items;
 *  - a short standalone line that does not end like a sentence
 *    (e.g. "First, what can be inherited?") becomes a subheading;
 *  - runs of such short lines become a bulleted list.
 * Returns [{ type: "h" | "p", text } | { type: "ul", items: string[] }].
 */
export function toBlocks(body) {
  const lines = toParagraphs(body);
  const last = lines.length - 1;
  const typed = lines.map((text, i) => {
    const md = text.match(/^#{1,6}\s+(.*)$/);
    if (md) return { type: "h", text: md[1] };
    const bullet = text.match(/^[-*•]\s+(.*)$/);
    if (bullet) return { type: "li", text: bullet[1] };
    const short =
      i > 0 &&
      i < last &&
      text.length <= 90 &&
      /^[A-Z0-9]/.test(text) &&
      !/[.,;:…"”')\]]$/.test(text) &&
      !/[|@\t]|https?:/.test(text);
    return { type: short ? "short" : "p", text };
  });

  const isShortish = (j) => typed[j] && (typed[j].type === "short" || typed[j].type === "li");
  const resolved = typed.map((b, i) => {
    if (b.type !== "short") return b;
    const inRun = isShortish(i - 1) || isShortish(i + 1);
    if (!inRun) {
      // A lone long sentence-like line is body text, not a heading.
      return { type: wordCount(b.text) > 10 && !isTitleCase(b.text) ? "p" : "h", text: b.text };
    }
    // A Title Case line that opens a run, or leads into body text, is a heading.
    const startsRun = !isShortish(i - 1) && isShortish(i + 1);
    const leadsIntoText = typed[i + 1]?.type === "p";
    return { type: isTitleCase(b.text) && (startsRun || leadsIntoText) ? "h" : "li", text: b.text };
  });

  const blocks = [];
  for (const b of resolved) {
    if (b.type === "li") {
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === "ul") prev.items.push(b.text);
      else blocks.push({ type: "ul", items: [b.text] });
    } else {
      blocks.push(b);
    }
  }
  return blocks;
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

/** True when most longer words start with a capital ("Common Pitfalls for Foreign Founders"). */
function isTitleCase(text) {
  const words = text.split(/\s+/).filter((w) => /^[A-Za-z]{4,}/.test(w));
  if (words.length < 2) return false;
  const caps = words.filter((w) => /^[A-Z]/.test(w)).length;
  return caps / words.length >= 0.6;
}

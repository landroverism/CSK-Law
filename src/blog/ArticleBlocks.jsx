import { useMemo } from "react";
import { isHtmlBody, toBlocks } from "./blogFormat";
import { sanitizeArticleHtml } from "./sanitize";

/**
 * Renders an article body. Bodies written in the formatting editor are HTML
 * (cleaned before display); older plain-text bodies become paragraphs,
 * subheadings and lists.
 */
export default function ArticleBlocks({ body }) {
  const html = useMemo(() => (isHtmlBody(body) ? sanitizeArticleHtml(body) : null), [body]);

  if (html !== null) {
    return <div className="rich-body" dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return toBlocks(body).map((b, i) => {
    if (b.type === "h") return <h2 key={i}>{b.text}</h2>;
    if (b.type === "ul")
      return (
        <ul key={i}>
          {b.items.map((item, j) => (
            <li key={j}>{item}</li>
          ))}
        </ul>
      );
    return <p key={i}>{b.text}</p>;
  });
}

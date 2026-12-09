import { toBlocks } from "./blogFormat";

/** Renders a plain-text article body as paragraphs, subheadings and lists. */
export default function ArticleBlocks({ body }) {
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

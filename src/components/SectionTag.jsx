/** Small numbered pill that introduces each homepage section. */
export default function SectionTag({ n, children, id }) {
  return (
    <p className="section-tag" id={id}>
      {n ? <span className="section-tag__n">{n}</span> : null}
      <span className="section-tag__label">{children}</span>
    </p>
  );
}

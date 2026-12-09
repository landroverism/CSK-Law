// Original line-art illustrations for the "Contemporary Editorial Law" system.
// Thin black strokes, warm fills and a single lime accent.

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, vectorEffect: "non-scaling-stroke" };
const FILLED = { ...S, fill: "var(--c-beige)" };

function range(n, fn) {
  return Array.from({ length: n }, (_, i) => fn(i));
}

/** Hero: an abstract Nairobi civic skyline — portico, rotunda tower and slab. */
export function HeroIllustration({ className = "" }) {
  const columns = [62, 105, 148, 191, 234, 277];
  return (
    <svg className={className} viewBox="0 0 640 560" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="hero-grid" width="17" height="18" patternUnits="userSpaceOnUse">
          <path d="M17 0V18M0 18H17" stroke="currentColor" strokeWidth="0.6" opacity="0.55" fill="none" />
        </pattern>
      </defs>

      {/* lime sun */}
      <circle className="draw-fill" cx="506" cy="122" r="74" fill="var(--c-lime)" stroke="currentColor" strokeWidth="1.25" />

      {/* slab tower */}
      <g className="draw">
        <rect x="428" y="66" width="56" height="22" {...FILLED} />
        <path d="M456 66V30" {...S} />
        <rect x="384" y="88" width="168" height="456" {...FILLED} />
        <rect x="384" y="88" width="168" height="456" fill="url(#hero-grid)" stroke="none" />
        <rect x="384" y="88" width="168" height="456" {...S} />
      </g>

      {/* rotunda tower */}
      <g className="draw">
        <path d="M200 206V544H300V206" {...FILLED} />
        {range(14, (i) => (
          <path key={i} d={`M200 ${228 + i * 22}A50 10 0 0 0 300 ${228 + i * 22}`} {...S} opacity="0.7" />
        ))}
        <ellipse cx="250" cy="206" rx="50" ry="10" {...FILLED} />
        <path d="M232 178L250 126L268 178" {...FILLED} />
        <ellipse cx="250" cy="186" rx="80" ry="15" {...FILLED} />
        <path d="M250 126V92" {...S} />
        <circle cx="250" cy="90" r="2.5" {...S} />
      </g>

      {/* flow line */}
      <path className="draw" d="M178 360C238 262 318 300 384 238" {...S} strokeDasharray="4 5" />

      {/* portico */}
      <g className="draw">
        <path d="M40 412L175 360L310 412Z" {...FILLED} />
        <path d="M72 405L175 372L278 405Z" {...S} />
        <rect x="40" y="412" width="270" height="16" {...FILLED} />
        <path d="M40 420H310" {...S} opacity="0.6" />
        {columns.map((x) => (
          <g key={x}>
            <rect x={x - 3} y="428" width="24" height="6" {...FILLED} />
            <rect x={x} y="434" width="18" height="84" {...FILLED} />
            <path d={`M${x + 6} 438V514M${x + 12} 438V514`} {...S} opacity="0.5" />
          </g>
        ))}
        <rect x="30" y="518" width="290" height="9" {...FILLED} />
        <rect x="20" y="527" width="310" height="9" {...FILLED} />
        <rect x="10" y="536" width="330" height="8" {...FILLED} />
      </g>

      {/* ground */}
      <path className="draw" d="M0 544H640" {...S} />
    </svg>
  );
}

/** Small decorative portico used in the About visual card (on black). */
export function ColonnadeIllustration({ className = "" }) {
  const columns = [40, 96, 152, 208, 264];
  return (
    <svg className={className} viewBox="0 0 320 300" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke">
        <path d="M14 92L160 30L306 92Z" />
        <path d="M50 84L160 42L270 84Z" opacity="0.6" />
        <rect x="14" y="92" width="292" height="20" />
        <path d="M14 102H306" opacity="0.5" />
        {columns.map((x) => (
          <g key={x}>
            <rect x={x - 4} y="112" width="32" height="8" />
            <rect x={x} y="120" width="24" height="132" />
            <path d={`M${x + 8} 124V248M${x + 16} 124V248`} opacity="0.45" />
          </g>
        ))}
        <rect x="6" y="252" width="308" height="12" />
        <rect x="0" y="264" width="320" height="12" />
      </g>
      <circle cx="160" cy="72" r="9" fill="var(--c-lime)" />
    </svg>
  );
}

/* ── Footer object row: books, briefcase, deed, column, pen, open book, envelope ── */
const OBJECTS = [
  // book stack
  (x) => (
    <g key={`b${x}`} transform={`translate(${x} 0)`}>
      <rect x="0" y="80" width="84" height="16" rx="2" />
      <rect x="8" y="64" width="72" height="16" rx="2" />
      <rect x="2" y="48" width="78" height="16" rx="2" />
      <path d="M14 80V96M20 64V80M68 48V64" />
    </g>
  ),
  // briefcase
  (x) => (
    <g key={`c${x}`} transform={`translate(${x} 0)`}>
      <rect x="0" y="42" width="88" height="54" rx="6" />
      <path d="M30 42V32Q30 28 34 28H54Q58 28 58 32V42" />
      <path d="M0 64H88" />
      <rect x="38" y="58" width="12" height="12" rx="2" />
    </g>
  ),
  // deed with seal
  (x) => (
    <g key={`d${x}`} transform={`translate(${x} 0)`}>
      <path d="M6 14H54L70 30V96H6Z" />
      <path d="M54 14V30H70" />
      <path d="M18 44H58M18 54H58M18 64H44" />
      <circle cx="52" cy="80" r="9" />
      <path d="M46 88L42 100M58 88L62 100" />
    </g>
  ),
  // column
  (x) => (
    <g key={`p${x}`} transform={`translate(${x} 0)`}>
      <rect x="0" y="16" width="52" height="8" />
      <rect x="4" y="24" width="44" height="6" />
      <rect x="10" y="30" width="32" height="58" />
      <path d="M18 32V86M26 32V86M34 32V86" />
      <rect x="4" y="88" width="44" height="4" />
      <rect x="0" y="92" width="52" height="4" />
    </g>
  ),
  // fountain pen
  (x) => (
    <g key={`f${x}`} transform={`translate(${x} 0)`}>
      <rect x="12" y="6" width="20" height="58" rx="10" />
      <path d="M12 50H32M28 12V38" />
      <path d="M12 64L22 96L32 64" />
      <path d="M22 72V88" />
    </g>
  ),
  // open book
  (x) => (
    <g key={`o${x}`} transform={`translate(${x} 0)`}>
      <path d="M0 44Q24 34 48 44V96Q24 86 0 96Z" />
      <path d="M48 44Q72 34 96 44V96Q72 86 48 96Z" />
      <path d="M10 56Q24 51 38 56M10 66Q24 61 38 66M58 56Q72 51 86 56M58 66Q72 61 86 66" opacity="0.7" />
    </g>
  ),
  // envelope
  (x) => (
    <g key={`e${x}`} transform={`translate(${x} 0)`}>
      <rect x="0" y="46" width="84" height="50" rx="3" />
      <path d="M0 48L42 76L84 48" />
    </g>
  ),
];

export function LegalObjectsRow({ className = "" }) {
  const items = [];
  let x = 10;
  let i = 0;
  while (x < 1560) {
    items.push(OBJECTS[i % OBJECTS.length](x));
    x += 124;
    i += 1;
  }
  return (
    <svg className={className} viewBox="0 0 1580 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke">
        {items}
        <path d="M0 99H1580" />
      </g>
    </svg>
  );
}

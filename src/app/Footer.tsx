/** The name drawn with dots of light. Decorative: the name is already in the header and title. */
export function Footer() {
  return (
    <footer className="overflow-hidden pt-10 pb-6">
      <svg viewBox="0 0 1200 190" aria-hidden="true" className="page-width block">
        <defs>
          <pattern id="footer-dots" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="3.5" cy="3.5" r="1.9" fill="var(--color-accent)" />
          </pattern>
          <linearGradient id="footer-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
          </linearGradient>
          <mask id="footer-mask">
            <rect width="1200" height="190" fill="url(#footer-fade)" />
          </mask>
        </defs>
        <text
          x="600"
          y="138"
          textAnchor="middle"
          textLength="1180"
          lengthAdjust="spacingAndGlyphs"
          fontSize="150"
          fontWeight="650"
          fill="url(#footer-dots)"
          mask="url(#footer-mask)"
        >
          Jonas Jiunchetti
        </text>
      </svg>
    </footer>
  );
}

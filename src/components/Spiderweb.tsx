/**
 * Decorative corner spiderweb with a spider that dangles up & down on its silk.
 *
 * - Doubled web density (~9 radial threads + 6 capture spirals) anchored at the
 *   top-left origin; the caller flips it with `-scale-x-100` to corner it top-right.
 * - A hanging spider drops down its thread then climbs back up, looping smoothly
 *   (SMIL <animate>/<animateTransform>; the silk's length stays synced to the
 *   spider so it rides the end of the thread).
 * - Web is subtle; the spider is more opaque so the motion reads.
 *
 * aria-hidden, pointer-events-none — purely decorative.
 */
export function Spiderweb({ className = '' }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 200 300"
      preserveAspectRatio="xMaxYMin meet"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      {/* WEB — anchored at the corner (0,0). Doubled density. */}
      <g strokeLinecap="round" opacity="0.4">
        <line x1="0" y1="0" x2="200" y2="0" />
        <line x1="0" y1="0" x2="196" y2="42" />
        <line x1="0" y1="0" x2="184" y2="80" />
        <line x1="0" y1="0" x2="164" y2="116" />
        <line x1="0" y1="0" x2="138" y2="138" />
        <line x1="0" y1="0" x2="116" y2="164" />
        <line x1="0" y1="0" x2="80" y2="184" />
        <line x1="0" y1="0" x2="42" y2="196" />
        <line x1="0" y1="0" x2="0" y2="200" />
        {/* concentric capture spirals between the radials */}
        <path d="M28 0 Q24 24 0 28" />
        <path d="M58 0 Q50 50 0 58" />
        <path d="M92 0 Q80 80 0 92" />
        <path d="M126 0 Q110 110 0 126" />
        <path d="M160 0 Q140 140 0 160" />
        <path d="M196 0 Q172 172 0 196" />
      </g>

      {/* HANGING SPIDER — silk drops from a web point (~120,52), spider rides the end. */}
      <g opacity="0.92">
        <line x1="120" y1="52" x2="120" y2="120" strokeWidth="0.9">
          <animate
            attributeName="y2"
            values="120;210;120"
            dur="5.5s"
            repeatCount="indefinite"
            keyTimes="0;0.5;1"
            calcMode="spline"
            keySplines="0.42 0 0.58 1; 0.42 0 0.58 1"
          />
        </line>
        <g>
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0; 0 90; 0 0"
            dur="5.5s"
            repeatCount="indefinite"
            keyTimes="0;0.5;1"
            calcMode="spline"
            keySplines="0.42 0 0.58 1; 0.42 0 0.58 1"
          />
          {/* legs — 4 per side, centered on the body at (120,120) */}
          <g strokeWidth="1.1" strokeLinecap="round">
            <path d="M120 120 C 111 115 104 119 99 112" />
            <path d="M120 120 C 111 120 103 126 98 123" />
            <path d="M120 120 C 112 123 106 131 101 132" />
            <path d="M120 120 C 114 126 110 134 107 139" />
            <path d="M120 120 C 129 115 136 119 141 112" />
            <path d="M120 120 C 129 120 137 126 142 123" />
            <path d="M120 120 C 128 123 134 131 139 132" />
            <path d="M120 120 C 126 126 130 134 133 139" />
          </g>
          {/* body: cephalothorax + larger abdomen */}
          <ellipse cx="120" cy="117" rx="3.1" ry="3" fill="currentColor" stroke="none" />
          <ellipse cx="120" cy="124" rx="4.3" ry="5.4" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  );
}

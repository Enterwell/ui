import { brandPath } from "../../lib/site";

// Each layer shares the same isometric face and bevel. The artwork inherits
// the page palette so shadows and guide lines stay visible in both themes.
export function StackIllustration() {
  return (
    <svg className="stack-art" viewBox="0 0 640 440" fill="none" aria-hidden="true">
      <defs>
        <pattern id="grid" width="84" height="46" patternUnits="userSpaceOnUse" x="27" y="12">
          <path d="M0 0 84 46M0 46 84 0" stroke="var(--guide)" strokeWidth=".8" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".45" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="vignette">
          <ellipse cx="320" cy="220" rx="326" ry="223" fill="url(#fade)" />
        </mask>
        <linearGradient id="graphite" x2=".18" y2="1">
          <stop stopColor="var(--tile-top)" />
          <stop offset="1" stopColor="var(--tile-bottom)" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="var(--edge-dark)" />
          <stop offset=".06" stopColor="var(--edge-light)" />
          <stop offset=".466" stopColor="var(--edge-light)" />
          <stop offset=".526" stopColor="var(--tile-top)" />
          <stop offset=".586" stopColor="var(--edge-dark)" />
          <stop offset=".95" stopColor="var(--edge-dark)" />
          <stop offset="1" stopColor="var(--edge-light)" />
        </linearGradient>
        <linearGradient id="red-edge">
          <stop stopColor="var(--ew-red-dark)" />
          <stop offset=".08" stopColor="var(--ew-red)" />
          <stop offset=".486" stopColor="var(--ew-red-gradient)" />
          <stop offset=".526" stopColor="var(--ew-red)" />
          <stop offset=".606" stopColor="var(--ew-red-dark)" />
          <stop offset=".94" stopColor="var(--ew-red-dark)" />
          <stop offset="1" stopColor="var(--ew-red-gradient)" />
        </linearGradient>
        <filter
          id="soft-shadow"
          x="-60%"
          y="-100%"
          width="220%"
          height="300%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="13" />
        </filter>
        {/* The mark is taller than it is wide. Offset the front and back corners
            by 8 units to give it the same inset along all four sloping edges. */}
        <path
          id="face"
          d="M-145-16.36 -30-79Q-8-91 14-79L145-7.64Q167 4.36 145 16.36L30 79Q8 91-14 79L-145 7.64Q-167-4.36-145-16.36Z"
        />
        <path
          id="side"
          d="M-156-4.36V17.64Q-156 24.64-145 30.64L-14 102Q8 114 30 102L145 39.36Q156 33.36 156 26.36V4.36L8 78Z"
        />
        <g id="layer" stroke="var(--rim)" strokeLinejoin="round">
          <use href="#side" fill="url(#edge)" />
          <use href="#face" fill="url(#graphite)" />
          <use href="#face" transform="scale(.96)" stroke="var(--tile-glint)" />
          <g transform="translate(95 49.36) skewY(-29)" stroke="none" fill="var(--socket)">
            <rect width="29" height="4" rx="2" />
            <circle cx="37" cy="2" r="2" />
          </g>
        </g>
        <g id="node" stroke="var(--ew-red)" fill="var(--surface)">
          <circle r="4" strokeWidth="1.5" />
        </g>
        <path id="plus" d="M-4 0H4M0-4V4" stroke="var(--ew-red)" strokeWidth="1.5" />
      </defs>

      <path d="M0 0H640V440H0Z" fill="url(#grid)" mask="url(#vignette)" />
      <g stroke="var(--ew-red)" strokeWidth="1.2" strokeDasharray="4 5" strokeLinejoin="round">
        <path d="M111 150 237 81 321 127 489 35" />
        <path d="m405 219 126-69 42 23" />
        <path d="M69 265 153 219 321 311 447 380" />
        <path d="m447 288 84 46" />
        <path d="m153 357 84-46" />
      </g>
      {[
        [111, 150],
        [489, 35],
        [573, 173],
        [69, 265],
        [447, 380],
        [531, 334],
        [153, 357],
      ].map(([x, y]) => (
        <use key={`${x}-${y}`} href="#node" x={x} y={y} />
      ))}
      <use href="#plus" x="153" y="81" />
      <use href="#plus" x="111" y="311" />
      <use href="#plus" x="531" y="242" />
      <g transform="translate(321 282)">
        <use href="#face" y="36" fill="var(--ew-black)" opacity=".32" filter="url(#soft-shadow)" />
        <use href="#layer" />
        <use
          href="#face"
          transform="translate(0 -10) scale(.91)"
          fill="var(--ew-red-gradient)"
          opacity=".48"
          filter="url(#soft-shadow)"
        />
        <g transform="translate(0 -75)">
          <use href="#side" fill="url(#red-edge)" stroke="var(--ew-red-dark)" />
          <use href="#face" fill="var(--ew-red)" />
          <use
            href="#face"
            transform="translate(0 -10) scale(.94)"
            fill="var(--ew-black)"
            opacity=".86"
            filter="url(#soft-shadow)"
          />
        </g>
        <g transform="translate(0 -150)">
          <use href="#layer" />
          {/* Center on the artwork bounds in the 256-unit SVG, then rotate in
              the plane of the tile before applying its vertical projection. */}
          <image
            href={`${brandPath}/ew-logomark-color-negative-256.svg`}
            transform="scale(1 .545) rotate(-45) scale(.92)"
            x="-126.72"
            y="-126.72"
            width="256"
            height="256"
          />
        </g>
      </g>
    </svg>
  );
}

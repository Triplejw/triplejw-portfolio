import { mark } from "../brand";

// The mark as a plain SVG with fixed colours, for the image renderers
// (social card and Apple touch icon), which can't read CSS variables.
export function BrandMark({ size, radius = mark.radius }: { size: number; radius?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <defs>
        <linearGradient id="brand-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={mark.gradient[0]} />
          <stop offset="1" stopColor={mark.gradient[1]} />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx={radius} fill="url(#brand-g)" />
      <path
        d={mark.path}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={mark.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

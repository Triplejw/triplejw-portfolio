import { useId } from "react";
import { mark } from "../brand";

// The site mark (see app/brand.ts) in a gradient tile that follows the theme.
export function Logo({ size = 30 }: { size?: number }) {
  const id = useId();
  const gradient = `logo-gradient-${id}`;

  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--grad-a)" />
          <stop offset="1" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx={mark.radius} fill={`url(#${gradient})`} />
      <path
        className="logo-line"
        d={mark.path}
        fill="none"
        stroke="#ffffff"
        strokeWidth={mark.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

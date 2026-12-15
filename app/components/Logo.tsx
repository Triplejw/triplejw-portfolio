import { useId } from "react";

// The site mark: a code tag "</>" in a gradient tile.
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
      <rect width="32" height="32" rx="9" fill={`url(#${gradient})`} />
      <g fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path className="logo-left" d="M11.5 10.5 7 16l4.5 5.5" />
        <path className="logo-slash" d="M18.25 9.5 13.75 22.5" />
        <path className="logo-right" d="M20.5 10.5 25 16l-4.5 5.5" />
      </g>
    </svg>
  );
}

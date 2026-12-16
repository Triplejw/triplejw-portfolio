// The TripleJW mark: one unbroken line where the J's stem runs straight into
// a W, giving three equal peaks (Triple J W). Drawn on a 32 x 32 grid inside a
// rounded gradient tile. Used by the header logo, the favicon (app/icon.svg,
// keep it in step), the Apple touch icon and the social card.

export const mark = {
  path: "M5 19.5a3 3 0 0 0 6 0V9L14.5 23 17.75 9 21 23 27 9",
  stroke: 2.8,
  radius: 9,
  // Light theme gradient; the header logo uses the theme tokens instead.
  gradient: ["#0A78B4", "#3346D3"] as const,
};

import localFont from "next/font/local";

// Fonts are self-hosted (app/fonts/*.woff2) so builds and dev are fully
// offline — no fonts.googleapis.com / gstatic fetch at build time.
// Mono carries the whole interface; Space Grotesk appears only at display sizes.
export const mono = localFont({
  variable: "--font-mono",
  display: "swap",
  src: [
    { path: "../app/fonts/jetbrains-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/jetbrains-mono-500.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/jetbrains-mono-700.woff2", weight: "700", style: "normal" },
  ],
});

export const display = localFont({
  variable: "--font-display",
  display: "swap",
  src: [
    { path: "../app/fonts/space-grotesk-500.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/space-grotesk-700.woff2", weight: "700", style: "normal" },
  ],
});

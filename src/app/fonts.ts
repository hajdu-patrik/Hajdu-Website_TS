import { Inter } from "next/font/google";

/**
 * Only the core latin file is preloaded; the latin-ext face (ő, ű) loads on demand through unicode-range.
 * Preloading latin-ext as well was measured with Lighthouse (mobile, slow 4G): the 84 KB file helps the
 * text-LCP pages by about 0.05 s but delays the LCP image on /termekek and /palyazatok by 0.15-0.2 s, so
 * it stays on demand. The fallback metrics are size-adjusted by next/font, so the late swap does not shift layout.
 */
export const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

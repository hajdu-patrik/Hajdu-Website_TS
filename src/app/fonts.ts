import { Inter } from "next/font/google";
import localFont from "next/font/local";

/** Inter's core latin file is the only Google subset that is preloaded; every other subset loads on demand. */
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

/**
 * The four Hungarian letters missing from Inter's latin file. Google ships them in the 84 KB latin-ext file, so every
 * page had to fetch it for ő and ű alone. This 2 KB subset has the same outlines and is small enough to preload, and
 * latin-ext stays declared as the on-demand fallback for any other accented letter. To regenerate it after an Inter
 * update, run fonttools on the latin-ext file from .next/static/media:
 *   pyftsubset latin-ext.woff2 --unicodes="U+0150,U+0151,U+0170,U+0171" --layout-features="" --name-IDs="*" --flavor=woff2
 */
const interHungarian = localFont({
  src: "../assets/fonts/inter-hungarian.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter-hungarian",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+150-151, U+170-171" }],
});

/** Goes on <html>: declares the font variables that `--font-sans` in globals.css reads. */
export const fontVariables = `${inter.variable} ${interHungarian.variable}`;

import { Archivo } from "next/font/google";

/**
 * English page font. Archivo is a variable font with weight and width axes:
 * condensed/heavy for display, normal width for text (design-system.md §3.2).
 */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

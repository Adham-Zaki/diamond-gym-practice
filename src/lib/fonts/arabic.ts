import { Archivo, IBM_Plex_Sans_Arabic, Noto_Kufi_Arabic } from "next/font/google";

/** Arabic display (headlines, large numerals). Only the heavy weights are used. */
export const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-kufi",
});

/** Arabic body and UI text. */
export const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-arabic",
});

/**
 * Latin runs inside Arabic pages (brand name, digits, "EGP"). Same family as the
 * English page so the brand reads identically; not preloaded to protect the Arabic LCP.
 */
export const archivoLatinSupport = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  preload: false,
  variable: "--font-archivo",
});

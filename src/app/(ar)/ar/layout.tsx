import type { Metadata } from "next";
import type { ReactNode } from "react";
import { archivoLatinSupport, ibmPlexSansArabic, notoKufiArabic } from "@/lib/fonts/arabic";
import { buildMetadata } from "@/lib/seo/metadata";
import "../../globals.css";

export const metadata: Metadata = buildMetadata("ar");

/** Root layout for `/ar/` (Arabic, RTL). Separate `<html lang dir>` from the English layout. */
export default function ArabicRootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${notoKufiArabic.variable} ${ibmPlexSansArabic.variable} ${archivoLatinSupport.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

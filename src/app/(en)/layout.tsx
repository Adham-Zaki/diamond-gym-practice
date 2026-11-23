import type { Metadata } from "next";
import type { ReactNode } from "react";
import { archivo } from "@/lib/fonts/latin";
import { buildMetadata } from "@/lib/seo/metadata";
import "../globals.css";

export const metadata: Metadata = buildMetadata("en");

/** Root layout for `/` (English, LTR). There is intentionally no top-level app/layout.tsx. */
export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}

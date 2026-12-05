import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import "../styles.css";
import { AppProviders } from "@/components/providers/AppProviders";
import favicon from "@/assets/favicon.svg";

export const metadata: Metadata = {
  title: "JUSTFARUQINNIT (JFI) — Wear Your Identity",
  description: "Premium UK streetwear for real people. Modern. Comfortable. Authentic.",
  openGraph: {
    title: "JUSTFARUQINNIT (JFI) — Wear Your Identity",
    description: "Premium UK streetwear for real people. Modern. Comfortable. Authentic.",
    type: "website",
  },
  twitter: { card: "summary_large_image", site: "@Lovable" },
  icons: {
  icon: { url: favicon.src, type: "image/svg+xml" },
},
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,900&display=swap" />
      </head>
      <body>
        <Suspense fallback={null}><AppProviders>{children}</AppProviders></Suspense>
      </body>
    </html>
  );
}

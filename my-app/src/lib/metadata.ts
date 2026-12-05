import type { Metadata } from "next";

const siteUrl = process.env["NEXT_PUBLIC_SITE_URL"] ?? "http://localhost:3000";

/** Shared metadata shape: page titles stay short, while social cards repeat the JFI description. */
export function pageMetadata(
  title: string,
  description: string,
  options: { path?: string; noindex?: boolean; type?: "website" | "article"; card?: "summary" | "summary_large_image"; image?: string } = {},
): Metadata {
  const path = options.path ?? "/";
  return {
    title,
    description,
    ...(options.noindex ? { robots: { index: false, follow: false } } : {}),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: options.type ?? "website",
      url: path,
      ...(options.image ? { images: [{ url: options.image }] } : {}),
    },
    twitter: {
      card: options.card ?? "summary",
      ...(options.image ? { images: [options.image] } : {}),
    },
    metadataBase: new URL(siteUrl),
  };
}

import type { Metadata } from "next";

const SITE_NAME = "Shopify";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://shopify-store.vercel.app";
const DEFAULT_DESCRIPTION =
  "Shop fashion, electronics, home decor and more. Free shipping on orders over $50, 30-day returns, and secure checkout.";

export function createMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "",
  image,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - Discover Style That Speaks`;
  const url = `${SITE_URL}${path}`;
  const ogImage = image || `${SITE_URL}/og-default.jpg`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION };

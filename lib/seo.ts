import type { Metadata } from "next";
import { brand } from "@/lib/theme";

const siteUrl = "https://apex-real-estate.vercel.app";

export function createMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: brand.name,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
          width: 1600,
          height: 900,
          alt: "Luxury skyline view",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80"],
    },
  };
}

export function realEstateJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: brand.name,
    url: siteUrl,
    telephone: brand.phone,
    email: brand.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1450 Biscayne Boulevard",
      addressLocality: "Miami",
      addressRegion: "FL",
      postalCode: "33132",
      addressCountry: "US",
    },
    areaServed: ["Miami", "Brickell", "Downtown", "Coral Gables"],
  };
}

export function offerJsonLd({
  title,
  price,
  slug,
}: {
  title: string;
  price: number;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: title,
    price,
    priceCurrency: "USD",
    url: `${siteUrl}/properties/${slug}`,
    availability: "https://schema.org/InStock",
    seller: {
      "@type": "RealEstateAgent",
      name: brand.name,
    },
  };
}


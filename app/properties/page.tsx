import { PropertiesBrowser } from "@/components/shared/properties-browser";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Properties",
  description: "Browse verified buy and rent listings with advanced filters, favorites, and compare tools.",
  path: "/properties",
});

export default function PropertiesPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  return <PropertiesBrowser searchParams={searchParams} />;
}


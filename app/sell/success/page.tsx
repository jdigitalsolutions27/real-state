import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo";
import { brand } from "@/lib/theme";

export const metadata = createMetadata({
  title: "Seller Request Submitted",
  description: "Thank you for submitting your seller request to Apex Real Estate.",
  path: "/sell/success",
});

export default function SellSuccessPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const name = typeof searchParams.name === "string" ? searchParams.name : "there";
  const wa = typeof searchParams.wa === "string" ? searchParams.wa : "";

  return (
    <div className="container-tight section-pad">
      <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border bg-white p-8 text-center premium-shadow">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h1 className="font-heading text-4xl text-slate-900">Thanks, {name}.</h1>
        <p className="text-slate-600">
          Your property intake request has been received. Our listing desk will review and contact you shortly.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <a href={`https://wa.me/${brand.whatsapp.replace(/\D/g, "")}?text=${wa}`} target="_blank" rel="noreferrer">
              Send details on WhatsApp
            </a>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/properties">Browse Listings</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}


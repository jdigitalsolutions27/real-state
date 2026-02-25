import { Camera, ChartLine, Globe2, Handshake } from "lucide-react";
import { SellerIntakeForm } from "@/components/forms/seller-intake-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Sell with Apex",
  description: "List your property with strategic pricing, premium media, and qualified buyer exposure.",
  path: "/sell",
});

export default function SellPage() {
  return (
    <div className="container-tight section-pad space-y-10">
      <section className="rounded-2xl border bg-white p-8 premium-shadow">
        <SectionHeading
          eyebrow="Seller Funnel"
          title="List your property with Apex"
          subtitle="Professional photos, market-driven pricing, wide buyer reach, and guided negotiation support."
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Camera, title: "Professional media", text: "Listing visuals designed for high-intent inquiries." },
          { icon: ChartLine, title: "Market pricing", text: "Data-backed pricing strategy before launch." },
          { icon: Globe2, title: "Wide reach", text: "Distribution across high-visibility channels." },
          { icon: Handshake, title: "Fast closing", text: "Structured process from showing to agreement." },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border bg-white p-5">
            <item.icon className="h-6 w-6 text-amber-700" />
            <h3 className="mt-3 text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border bg-white p-6">
        <h2 className="font-heading text-3xl text-slate-900">How it works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            "Property intake",
            "Pricing and media prep",
            "Listing launch and outreach",
            "Offer review and close",
          ].map((step, index) => (
            <div key={step} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">Step {index + 1}</p>
              <p className="mt-2 text-sm font-medium text-slate-800">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <SellerIntakeForm />
    </div>
  );
}


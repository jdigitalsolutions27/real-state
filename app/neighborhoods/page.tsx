import { SmoothImage } from "@/components/shared/smooth-image";
import { SectionHeading } from "@/components/shared/section-heading";
import { neighborhoods } from "@/data/neighborhoods";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Neighborhoods",
  description: "Explore curated area guides with lifestyle highlights and pricing context.",
  path: "/neighborhoods",
});

export default function NeighborhoodsPage() {
  return (
    <div className="container-tight section-pad space-y-8">
      <SectionHeading
        eyebrow="Areas"
        title="Curated neighborhood guides"
        subtitle="Compare vibe, access, and pricing signals before booking tours."
      />
      <section className="grid gap-6 md:grid-cols-2">
        {neighborhoods.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl border bg-white premium-shadow smooth-lift">
            <div className="relative aspect-[16/9]">
              <SmoothImage src={item.image} alt={item.name} fill className="object-cover" sizes="50vw" />
            </div>
            <div className="space-y-3 p-5">
              <h2 className="font-heading text-3xl text-slate-900">{item.name}</h2>
              <p className="text-sm text-slate-600">{item.description}</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700">{item.avgPrice}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">Walk score {item.walkScore}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.highlights.map((highlight) => (
                  <span key={highlight} className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">{highlight}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}


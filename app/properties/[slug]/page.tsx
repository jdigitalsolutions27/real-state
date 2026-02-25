import Link from "next/link";
import { notFound } from "next/navigation";
import { Bath, BedDouble, Calendar, CheckCircle2, MapPin, MessageCircle, Phone, Ruler } from "lucide-react";
import { ViewingForm } from "@/components/forms/viewing-form";
import { MortgageCalculator } from "@/components/shared/mortgage-calculator";
import { PropertyCard } from "@/components/shared/property-card";
import { PropertyGallery } from "@/components/shared/property-gallery";
import { SectionReveal } from "@/components/shared/section-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { agents, getAgentById } from "@/data/agents";
import { properties } from "@/data/properties";
import { createMetadata, offerJsonLd, realEstateJsonLd } from "@/lib/seo";
import { formatCurrency } from "@/lib/utils";

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const property = properties.find((item) => item.slug === params.slug);
  if (!property) {
    return createMetadata({
      title: "Property not found",
      description: "The listing you requested is not available.",
      path: "/properties",
    });
  }

  return createMetadata({
    title: `${property.title} in ${property.areaName}`,
    description: `${property.beds} beds, ${property.baths} baths, ${property.areaSqft} sqft in ${property.areaName}. Verified by Apex Real Estate.`,
    path: `/properties/${property.slug}`,
  });
}

export default function PropertyDetailsPage({ params }: { params: { slug: string } }) {
  const property = properties.find((item) => item.slug === params.slug);
  if (!property) notFound();

  const agent = getAgentById(property.agentId) ?? agents[0];

  const similar = properties
    .filter((item) => item.slug !== property.slug)
    .filter(
      (item) =>
        item.areaName === property.areaName ||
        item.type === property.type ||
        Math.abs(item.price - property.price) <= property.price * 0.2
    )
    .slice(0, 3);

  const jsonLd = [realEstateJsonLd(), offerJsonLd({ title: property.title, price: property.price, slug: property.slug })];

  return (
    <div className="container-tight section-pad space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="grid gap-8 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="mb-2 flex flex-wrap gap-2">
                {property.verified ? <Badge variant="success">Verified Listing</Badge> : null}
                {property.featured ? <Badge variant="accent">Featured</Badge> : null}
                {property.isNew ? <Badge>New</Badge> : null}
              </div>
              <h1 className="font-heading text-4xl text-slate-900">{property.title}</h1>
              <p className="mt-2 inline-flex items-center gap-1 text-slate-600">
                <MapPin className="h-4 w-4" /> {property.address}
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-semibold text-slate-900">{formatCurrency(property.price)}</p>
              <p className="text-sm uppercase tracking-[0.12em] text-slate-500">{property.status === "rent" ? "Per Month" : "Asking Price"}</p>
            </div>
          </div>

          <SectionReveal delay={0.05}>
            <PropertyGallery images={property.gallery} title={property.title} />
          </SectionReveal>

          <SectionReveal delay={0.1} className="grid grid-cols-2 gap-3 rounded-2xl border bg-white p-4 md:grid-cols-4">
            <p className="inline-flex items-center gap-2 text-sm text-slate-700"><BedDouble className="h-4 w-4 text-amber-700" /> {property.beds} Beds</p>
            <p className="inline-flex items-center gap-2 text-sm text-slate-700"><Bath className="h-4 w-4 text-amber-700" /> {property.baths} Baths</p>
            <p className="inline-flex items-center gap-2 text-sm text-slate-700"><Ruler className="h-4 w-4 text-amber-700" /> {property.areaSqft} sqft</p>
            <p className="inline-flex items-center gap-2 text-sm text-slate-700"><Calendar className="h-4 w-4 text-amber-700" /> Built {property.yearBuilt}</p>
          </SectionReveal>

          <SectionReveal delay={0.14}>
            <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="amenities">Amenities</TabsTrigger>
              <TabsTrigger value="location">Location</TabsTrigger>
              <TabsTrigger value="finance">Financing Estimate</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <div className="rounded-2xl border bg-white p-6">
                <p className="leading-relaxed text-slate-700">{property.description}</p>
              </div>
            </TabsContent>
            <TabsContent value="amenities">
              <div className="rounded-2xl border bg-white p-6">
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {property.amenities.map((item) => (
                    <p key={item} className="inline-flex items-center gap-2 rounded-xl border bg-slate-50 px-3 py-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {item}
                    </p>
                  ))}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="location">
              <div className="space-y-4 rounded-2xl border bg-white p-6">
                <div className="overflow-hidden rounded-xl">
                  <iframe
                    title="Property location"
                    src={`https://maps.google.com/maps?q=${property.coordinates.lat},${property.coordinates.lng}&z=14&output=embed`}
                    className="h-72 w-full"
                    loading="lazy"
                  />
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {property.nearby.map((item) => (
                    <div key={item.label} className="rounded-xl bg-slate-50 p-3 text-sm">
                      <p className="font-semibold text-slate-900">{item.label}</p>
                      <p className="text-slate-600">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="finance">
              <MortgageCalculator price={property.price} />
            </TabsContent>
            </Tabs>
          </SectionReveal>

          <SectionReveal delay={0.18} className="rounded-2xl border bg-white p-6">
            <h3 className="text-2xl font-semibold text-slate-900">Similar Listings</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </SectionReveal>
        </div>

        <aside className="space-y-5 xl:sticky xl:top-24 xl:h-fit">
          <SectionReveal delay={0.08}>
            <ViewingForm propertyTitle={property.title} />
          </SectionReveal>
          <SectionReveal delay={0.13}>
            <Button variant="outline" className="w-full smooth-lift" asChild>
              <Link href={`/inquiry?property=${property.slug}`}>Full inquiry form</Link>
            </Button>
          </SectionReveal>

          <SectionReveal delay={0.17} className="rounded-2xl border bg-white p-5 premium-shadow smooth-lift">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">Assigned Agent</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">{agent.name}</h3>
            <p className="text-sm text-slate-600">{agent.role}</p>
            <p className="mt-3 text-sm text-slate-600">{agent.bio}</p>
            <div className="mt-4 grid gap-2">
              <Button variant="outline" asChild>
                <a href={`tel:${agent.phone}`}><Phone className="mr-2 h-4 w-4" /> Call Agent</a>
              </Button>
              <Button variant="outline" asChild>
                <a href={`mailto:${agent.email}`}>Email Agent</a>
              </Button>
              <Button asChild>
                <a href={`https://wa.me/${agent.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                </a>
              </Button>
            </div>
          </SectionReveal>
        </aside>
      </section>
    </div>
  );
}


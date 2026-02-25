import { SmoothImage } from "@/components/shared/smooth-image";
import Link from "next/link";
import { BadgeCheck, Building2, Handshake, Home, KeyRound, ShieldCheck, Sparkles } from "lucide-react";
import { FeaturedListingsCarousel } from "@/components/shared/featured-listings-carousel";
import { QuickInquireDialog } from "@/components/shared/quick-inquire-dialog";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionReveal } from "@/components/shared/section-reveal";
import { SmartSearchWidget } from "@/components/shared/smart-search-widget";
import { TestimonialsCarousel } from "@/components/shared/testimonials-carousel";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/data/faqs";
import { featuredProperties, recentlyClosedProperties } from "@/data/properties";
import { neighborhoods } from "@/data/neighborhoods";
import { createMetadata, realEstateJsonLd } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Find the Right Home. Faster. Safer. Smarter.",
  description:
    "Explore verified Apex listings, compare properties, and book viewings with trusted local experts.",
  path: "/",
});

export default function HomePage() {
  const jsonLd = realEstateJsonLd();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <SmoothImage
            src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=2000&q=80"
            alt="Luxury city skyline"
            fill
            priority
            className="object-cover hero-image-zoom"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-950/60" />
          <div className="hero-orb-float pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="hero-orb-float-2 pointer-events-none absolute right-8 top-28 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />
        </div>
        <div className="container-tight py-20 md:py-28">
          <SectionReveal className="max-w-3xl space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              <Sparkles className="h-3.5 w-3.5" /> Verified premium inventory
            </p>
            <h1 className="font-heading text-4xl leading-tight text-white md:text-6xl">
              Find the Right Home. Faster. Safer. Smarter.
            </h1>
            <p className="max-w-2xl text-lg text-slate-200">
              Verified listings, expert agents, and smooth viewing scheduling.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-amber-500 text-slate-950 hover:bg-amber-400">
                <Link href="/properties">Browse Properties</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/50 bg-white/10 text-white hover:bg-white/20">
                <Link href="/inquiry">Book a Viewing</Link>
              </Button>
              <QuickInquireDialog />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.2} className="mt-10">
            <SmartSearchWidget />
          </SectionReveal>
          <SectionReveal delay={0.33} className="mt-6">
            <div className="flex flex-wrap gap-3 text-xs text-slate-200">
              <p className="rounded-full border border-white/25 bg-white/10 px-3 py-1">16+ premium listings</p>
              <p className="rounded-full border border-white/25 bg-white/10 px-3 py-1">Verified inventory workflow</p>
              <p className="rounded-full border border-white/25 bg-white/10 px-3 py-1">Same-day viewing coordination</p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-tight space-y-8">
          <SectionHeading
            eyebrow="Featured Listings"
            title="Curated homes with verified details"
            subtitle="High-performing inventory selected for buyers and investors who move with precision."
          />
          <FeaturedListingsCarousel listings={featuredProperties} />
        </div>
      </section>

      <section className="bg-slate-50 section-pad">
        <div className="container-tight">
          <SectionHeading
            eyebrow="Trust Layer"
            title="We verify listings before you view"
            subtitle="Every listing goes through availability and quality checks, so you spend time only on serious options."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              { icon: BadgeCheck, title: "Ownership checks", text: "Basic ownership and listing authenticity workflow." },
              { icon: ShieldCheck, title: "Data consistency", text: "Price, specs, and status are routinely reviewed." },
              { icon: Handshake, title: "Agent accountability", text: "Dedicated advisor from first inquiry to closing." },
              { icon: KeyRound, title: "Secure process", text: "Guided scheduling and transparent next steps." },
            ].map((item, index) => (
              <SectionReveal key={item.title} delay={index * 0.07} className="rounded-2xl border bg-white p-5 smooth-lift">
                <item.icon className="h-6 w-6 text-amber-700" />
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.text}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-tight space-y-8">
          <SectionHeading
            eyebrow="Services"
            title="Full-service support across every property stage"
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Buy", text: "Strategic home search and offer support.", icon: Home },
              { title: "Sell", text: "Pricing, media, and launch execution.", icon: Building2 },
              { title: "Rent", text: "Fast rental matching and screening.", icon: KeyRound },
              { title: "Management", text: "Portfolio support for owners.", icon: ShieldCheck },
            ].map((service, index) => (
              <SectionReveal key={service.title} delay={index * 0.06}>
                <div className="rounded-2xl border bg-white p-5 smooth-lift">
                  <service.icon className="h-6 w-6 text-slate-900" />
                  <h3 className="mt-3 text-lg font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{service.text}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-14 text-slate-100">
        <div className="container-tight">
          <SectionHeading
            eyebrow="Recently Closed"
            title="Recently sold and rented"
            subtitle="Proof of active market execution across premium neighborhoods."
          />
          <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {recentlyClosedProperties.map((item, index) => (
              <SectionReveal key={item.id} delay={index * 0.05}>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 smooth-lift">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-300">{item.areaName} | {item.status === "rent" ? "Rented" : "Sold"}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.15em] text-amber-300">Closed</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-tight space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionHeading
              eyebrow="Neighborhoods"
              title="Location-first guidance for better decisions"
            />
            <Button variant="outline" asChild>
              <Link href="/neighborhoods">View all areas</Link>
            </Button>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {neighborhoods.slice(0, 4).map((item, index) => (
              <SectionReveal key={item.id} delay={index * 0.06}>
                <article className="overflow-hidden rounded-2xl border bg-white smooth-lift">
                  <div className="relative aspect-[4/3]">
                    <SmoothImage src={item.image} alt={item.name} fill className="object-cover" sizes="30vw" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">{item.avgPrice}</p>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 section-pad">
        <div className="container-tight space-y-8">
          <SectionHeading
            eyebrow="Client Stories"
            title="What clients say after working with Apex"
          />
          <TestimonialsCarousel />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-tight grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border bg-white p-6 premium-shadow">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Seller CTA</p>
            <h3 className="font-heading mt-3 text-3xl text-slate-900">Want to Sell Faster?</h3>
            <p className="mt-3 text-sm text-slate-600">
              Launch your listing with professional media, pricing strategy, and direct buyer distribution.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/sell">Start Seller Intake</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/contact">Talk to a Listing Expert</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">FAQs</p>
            <Accordion type="single" collapsible className="mt-3">
              {faqs.slice(0, 4).map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}


import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo";
import { brand } from "@/lib/theme";

export const metadata = createMetadata({
  title: "Contact",
  description: "Visit Apex Real Estate, contact our office, or submit a message for quick support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="container-tight section-pad space-y-8">
      <SectionHeading
        eyebrow="Contact"
        title="Talk to our team"
        subtitle="Office support for buyers, sellers, and business partnerships."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="overflow-hidden rounded-2xl border bg-white">
            <iframe
              title="Apex office map"
              src="https://maps.google.com/maps?q=1450%20Biscayne%20Boulevard%20Miami&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-[320px] w-full"
              loading="lazy"
            />
          </div>
          <div className="rounded-2xl border bg-white p-5">
            <div className="space-y-2 text-sm text-slate-700">
              <p className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-amber-700" /> {brand.address}</p>
              <p className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-amber-700" /> {brand.phone}</p>
              <p className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-amber-700" /> {brand.email}</p>
              <p className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-amber-700" /> {brand.hours}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" asChild>
                <a href={`tel:${brand.phone}`}>Call</a>
              </Button>
              <Button asChild>
                <a href={`https://wa.me/${brand.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}


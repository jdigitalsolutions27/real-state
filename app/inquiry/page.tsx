import { InquiryForm } from "@/components/forms/inquiry-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Book Viewing",
  description: "Submit a structured property inquiry and get a reference number instantly.",
  path: "/inquiry",
});

export default function InquiryPage() {
  return (
    <div className="container-tight section-pad space-y-8">
      <SectionHeading
        eyebrow="Buyer Funnel"
        title="Book a viewing or share your requirement"
        subtitle="Tell us your budget, timeline, and preferred location. We will match verified options and coordinate viewings quickly."
      />
      <InquiryForm />
    </div>
  );
}


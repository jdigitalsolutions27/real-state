"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { properties } from "@/data/properties";
import { brand } from "@/lib/theme";
import { createRef } from "@/lib/utils";

const schema = z.object({
  propertySlug: z.string().optional(),
  requirement: z.string().min(3, "Please share your requirement"),
  budget: z.string().min(1, "Select budget"),
  locationPreference: z.string().min(2, "Select location preference"),
  timeline: z.string().min(1, "Select timeline"),
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(8, "Enter phone number"),
  notes: z.string().optional(),
});

type InquiryFormValues = z.infer<typeof schema>;

export function InquiryForm() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [reference, setReference] = useState("");

  const selectedProperty = useMemo(() => {
    const slug = searchParams.get("property");
    return slug ? properties.find((item) => item.slug === slug) : undefined;
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      propertySlug: selectedProperty?.slug,
      requirement: selectedProperty
        ? `Interested in ${selectedProperty.title} (${selectedProperty.areaName})`
        : "I am looking for a verified property",
      budget: "$500K - $1M",
      locationPreference: selectedProperty?.areaName || "Brickell",
      timeline: "ASAP",
    },
  });

  const nextStep = async () => {
    const fields: Record<number, (keyof InquiryFormValues)[]> = {
      1: ["requirement"],
      2: ["budget", "locationPreference", "timeline"],
      3: ["name", "email", "phone"],
    };
    const valid = await trigger(fields[step]);
    if (valid) setStep((prev) => Math.min(prev + 1, 3));
  };

  const onSubmit = async (values: InquiryFormValues) => {
    const ref = createRef("INQ");
    const payload = { ...values, reference: ref, createdAt: new Date().toISOString() };

    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      toast.error("Could not submit inquiry");
      return;
    }

    setReference(ref);
    toast.success("Inquiry submitted successfully");
  };

  const whatsappMessage = encodeURIComponent(
    `Inquiry Ref: ${reference}\nName: ${watch("name") || "-"}\nBudget: ${watch("budget") || "-"}\nLocation: ${watch("locationPreference") || "-"}\nTimeline: ${watch("timeline") || "-"}\nRequirement: ${watch("requirement") || "-"}`
  );

  if (reference) {
    return (
      <div className="space-y-5 rounded-2xl border bg-white p-7 premium-shadow">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Inquiry created</p>
        <h2 className="font-heading text-3xl text-slate-900">Reference {reference}</h2>
        <p className="text-sm text-slate-600">Our team has received your inquiry. A specialist will contact you shortly.</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={`https://wa.me/${brand.whatsapp.replace(/\D/g, "")}?text=${whatsappMessage}`} target="_blank" rel="noreferrer">
              Send to WhatsApp
            </a>
          </Button>
          <Button variant="outline" onClick={() => setReference("")}>Submit another inquiry</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-2xl border bg-white p-6 premium-shadow">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Step {step} of 3</span>
          <span>{Math.round((step / 3) * 100)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full bg-amber-500 transition-all" style={{ width: `${(step / 3) * 100}%` }} />
        </div>
      </div>

      {step === 1 ? (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Choose property (optional)</Label>
            <Select
              value={watch("propertySlug") || "general"}
              onValueChange={(value) => {
                setValue("propertySlug", value === "general" ? "" : value);
                if (value !== "general") {
                  const property = properties.find((item) => item.slug === value);
                  if (property) {
                    setValue("locationPreference", property.areaName);
                    setValue("requirement", `Interested in ${property.title} (${property.areaName})`);
                  }
                }
              }}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General requirement</SelectItem>
                {properties.map((property) => (
                  <SelectItem key={property.id} value={property.slug}>{property.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Requirement</Label>
            <Textarea {...register("requirement")} placeholder="Share your preference" />
            {errors.requirement ? <p className="text-xs text-rose-600">{errors.requirement.message}</p> : null}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Budget</Label>
            <Select value={watch("budget")} onValueChange={(value) => setValue("budget", value)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {["<$500K", "$500K - $1M", "$1M - $2M", "$2M+", "$4K - $8K rent", "$8K+ rent"].map((item) => (
                  <SelectItem key={item} value={item}>{item}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Location preference</Label>
            <Input {...register("locationPreference")} />
            {errors.locationPreference ? <p className="text-xs text-rose-600">{errors.locationPreference.message}</p> : null}
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Timeline</Label>
            <Select value={watch("timeline")} onValueChange={(value) => setValue("timeline", value)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {[
                  "ASAP",
                  "1-3 months",
                  "3-6 months",
                  "6+ months",
                ].map((item) => (
                  <SelectItem key={item} value={item}>{item}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Full name</Label>
            <Input {...register("name")} />
            {errors.name ? <p className="text-xs text-rose-600">{errors.name.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input {...register("email")} />
            {errors.email ? <p className="text-xs text-rose-600">{errors.email.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input {...register("phone")} />
            {errors.phone ? <p className="text-xs text-rose-600">{errors.phone.message}</p> : null}
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Notes (optional)</Label>
            <Textarea {...register("notes")} placeholder="Any additional details" />
          </div>
        </div>
      ) : null}

      <div className="flex items-center justify-between">
        <Button type="button" variant="outline" onClick={() => setStep((prev) => Math.max(prev - 1, 1))} disabled={step === 1}>
          Previous
        </Button>
        {step < 3 ? (
          <Button type="button" onClick={nextStep}>Next</Button>
        ) : (
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit inquiry"}</Button>
        )}
      </div>
    </form>
  );
}


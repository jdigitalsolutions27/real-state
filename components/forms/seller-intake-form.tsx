"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  propertyType: z.string().min(2, "Select property type"),
  location: z.string().min(2, "Enter location"),
  priceRange: z.string().min(2, "Select a price range"),
  condition: z.string().min(2, "Select property condition"),
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter valid email"),
  phone: z.string().min(8, "Enter phone number"),
  notes: z.string().optional(),
  photos: z.any().optional(),
});

type SellerFormValues = z.infer<typeof schema>;

export function SellerIntakeForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<SellerFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      propertyType: "Apartment",
      priceRange: "$500K - $1M",
      condition: "Excellent",
    },
  });

  const nextStep = async () => {
    const fieldsByStep: Record<number, (keyof SellerFormValues)[]> = {
      1: ["propertyType", "location"],
      2: ["priceRange", "condition"],
      3: [],
      4: ["name", "email", "phone"],
    };

    const fields = fieldsByStep[step] ?? [];
    const valid = fields.length === 0 ? true : await trigger(fields);
    if (valid) setStep((prev) => Math.min(prev + 1, 4));
  };

  const onSubmit = async (values: SellerFormValues) => {
    const message = `Hi Apex, I want to list my ${values.propertyType} in ${values.location}. Estimated range: ${values.priceRange}. Condition: ${values.condition}. Name: ${values.name}, Phone: ${values.phone}, Email: ${values.email}.`;
    const encoded = encodeURIComponent(message);

    toast.success("Request submitted. We will contact you shortly.");
    router.push(`/sell/success?name=${encodeURIComponent(values.name)}&wa=${encoded}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-2xl border bg-white p-6 premium-shadow">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Step {step} of 4</span>
          <span>{step * 25}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full bg-amber-500 transition-all" style={{ width: `${step * 25}%` }} />
        </div>
      </div>

      {step === 1 ? (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Property type</Label>
            <Select value={watch("propertyType")} onValueChange={(value) => setValue("propertyType", value)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {[
                  "Apartment",
                  "Villa",
                  "Penthouse",
                  "Townhouse",
                  "Loft",
                  "Studio",
                ].map((item) => (
                  <SelectItem key={item} value={item}>{item}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.propertyType ? <p className="text-xs text-rose-600">{errors.propertyType.message}</p> : null}
          </div>
          <div className="space-y-2">
            <Label>Location</Label>
            <Input placeholder="City / neighborhood" {...register("location")} />
            {errors.location ? <p className="text-xs text-rose-600">{errors.location.message}</p> : null}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Estimated price range</Label>
            <Select value={watch("priceRange")} onValueChange={(value) => setValue("priceRange", value)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {["$300K - $500K", "$500K - $1M", "$1M - $2M", "$2M+"]
                  .map((item) => (
                    <SelectItem key={item} value={item}>{item}</SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Condition</Label>
            <Select value={watch("condition")} onValueChange={(value) => setValue("condition", value)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {["Excellent", "Good", "Needs Renovation"].map((item) => (
                  <SelectItem key={item} value={item}>{item}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="space-y-2">
          <Label>Upload photos (mock)</Label>
          <div className="rounded-xl border border-dashed p-6 text-center">
            <Input type="file" multiple onChange={(event) => setValue("photos", event.target.files)} />
            <p className="mt-2 text-xs text-slate-500">JPG/PNG placeholders accepted. Upload is UI-only in this demo.</p>
          </div>
        </div>
      ) : null}

      {step === 4 ? (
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
            <Label>Additional notes</Label>
            <Textarea {...register("notes")} placeholder="Anything else we should know?" />
          </div>
        </div>
      ) : null}

      <div className="flex items-center justify-between">
        <Button type="button" variant="outline" onClick={() => setStep((prev) => Math.max(prev - 1, 1))} disabled={step === 1}>
          Previous
        </Button>
        {step < 4 ? (
          <Button type="button" onClick={nextStep}>Next</Button>
        ) : (
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit listing request"}</Button>
        )}
      </div>
    </form>
  );
}


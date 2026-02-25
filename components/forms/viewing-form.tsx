"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(8, "Enter your phone"),
  preferredTime: z.string().min(2, "Choose a time slot"),
});

type ViewingValues = z.infer<typeof schema>;

export function ViewingForm({ propertyTitle }: { propertyTitle: string }) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ViewingValues>({
    resolver: zodResolver(schema),
    defaultValues: { preferredTime: "Tomorrow - Morning" },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    toast.success(`Viewing request sent for ${propertyTitle}`);
    reset();
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-3 rounded-2xl border bg-white p-5 premium-shadow smooth-lift"
    >
      <h3 className="text-lg font-semibold text-slate-900">Book viewing</h3>
      <div className="space-y-1.5">
        <Label>Name</Label>
        <Input {...register("name")} />
        {errors.name ? <p className="text-xs text-rose-600">{errors.name.message}</p> : null}
      </div>
      <div className="space-y-1.5">
        <Label>Email</Label>
        <Input {...register("email")} />
        {errors.email ? <p className="text-xs text-rose-600">{errors.email.message}</p> : null}
      </div>
      <div className="space-y-1.5">
        <Label>Phone</Label>
        <Input {...register("phone")} />
        {errors.phone ? <p className="text-xs text-rose-600">{errors.phone.message}</p> : null}
      </div>
      <div className="space-y-1.5">
        <Label>Preferred time</Label>
        <Select value={watch("preferredTime")} onValueChange={(value) => setValue("preferredTime", value)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {[
              "Today - Evening",
              "Tomorrow - Morning",
              "Tomorrow - Afternoon",
              "This Weekend",
            ].map((slot) => (
              <SelectItem key={slot} value={slot}>{slot}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Schedule Viewing"}</Button>
    </motion.form>
  );
}

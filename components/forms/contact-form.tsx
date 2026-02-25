"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter valid email"),
  phone: z.string().min(8, "Enter phone"),
  message: z.string().min(8, "Tell us more"),
});

type ContactValues = z.infer<typeof schema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    toast.success("Message sent successfully");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border bg-white p-6 premium-shadow">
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
      <div className="space-y-2">
        <Label>Message</Label>
        <Textarea {...register("message")} />
        {errors.message ? <p className="text-xs text-rose-600">{errors.message.message}</p> : null}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? "Sending..." : "Send Message"}</Button>
    </form>
  );
}

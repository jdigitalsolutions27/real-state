import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("space-y-3", align === "center" && "mx-auto max-w-2xl text-center")}>
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">{eyebrow}</p> : null}
      <h2 className="font-heading text-3xl leading-tight text-slate-900 md:text-4xl">{title}</h2>
      {subtitle ? <p className="text-base text-slate-600">{subtitle}</p> : null}
    </div>
  );
}


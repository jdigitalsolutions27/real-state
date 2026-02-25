import { SmoothImage } from "@/components/shared/smooth-image";
import { MessageCircle, Phone, Mail } from "lucide-react";
import type { Agent } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <article className="overflow-hidden rounded-2xl border bg-white premium-shadow smooth-lift">
      <div className="relative aspect-[4/3]">
        <SmoothImage src={agent.image} alt={agent.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 30vw" />
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{agent.name}</h3>
          <p className="text-sm text-slate-600">{agent.role}</p>
          <p className="mt-1 text-xs text-slate-500">{agent.experienceYears} years experience</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {agent.specialties.map((item) => (
            <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-600">{item}</span>
          ))}
        </div>
        <p className="text-xs text-slate-500">Languages: {agent.languages.join(", ")}</p>
        <div className="grid grid-cols-3 gap-2">
          <Button size="sm" variant="outline" asChild>
            <a href={`tel:${agent.phone}`}><Phone className="h-3.5 w-3.5" /></a>
          </Button>
          <Button size="sm" variant="outline" asChild>
            <a href={`mailto:${agent.email}`}><Mail className="h-3.5 w-3.5" /></a>
          </Button>
          <Button size="sm" variant="outline" asChild>
            <a href={`https://wa.me/${agent.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><MessageCircle className="h-3.5 w-3.5" /></a>
          </Button>
        </div>
      </div>
    </article>
  );
}


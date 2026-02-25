import { AgentCard } from "@/components/shared/agent-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { agents } from "@/data/agents";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Agents",
  description: "Meet Apex specialists for buyers, renters, investors, and sellers.",
  path: "/agents",
});

export default function AgentsPage() {
  return (
    <div className="container-tight section-pad space-y-10">
      <SectionHeading
        eyebrow="Meet the Team"
        title="Trusted advisors focused on outcomes"
        subtitle="Each Apex agent combines market intelligence with proactive communication so clients can move faster and safer."
      />

      <section className="rounded-2xl border bg-white p-6">
        <h2 className="font-heading text-3xl text-slate-900">Meet your agent</h2>
        <p className="mt-3 max-w-3xl text-sm text-slate-600">
          We prioritize verification, clear strategy, and timely execution. Your assigned advisor remains accountable from first conversation through contract milestones.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </section>
    </div>
  );
}


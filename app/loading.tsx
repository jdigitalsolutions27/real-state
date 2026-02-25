import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container-tight section-pad space-y-5">
      <Skeleton className="h-12 w-1/3" />
      <Skeleton className="h-8 w-2/3" />
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-72" />
        ))}
      </div>
    </div>
  );
}

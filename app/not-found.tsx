import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-tight section-pad">
      <div className="mx-auto max-w-2xl rounded-2xl border bg-white p-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">404</p>
        <h1 className="font-heading mt-3 text-4xl text-slate-900">Page not found</h1>
        <p className="mt-2 text-sm text-slate-600">The page you requested does not exist or has moved.</p>
        <Button asChild className="mt-5">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </div>
  );
}

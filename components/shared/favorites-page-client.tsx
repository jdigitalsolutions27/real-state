"use client";

import Link from "next/link";
import { PropertyCard } from "@/components/shared/property-card";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/properties";
import { usePropertyStore } from "@/lib/store";

export function FavoritesPageClient() {
  const favorites = usePropertyStore((state) => state.favorites);
  const saved = properties.filter((property) => favorites.includes(property.slug));

  return (
    <div className="container-tight section-pad space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Favorites</p>
        <h1 className="font-heading text-4xl text-slate-900">Saved properties</h1>
        <p className="mt-2 text-sm text-slate-600">Your shortlist is stored locally in this browser.</p>
      </div>

      {saved.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-white p-10 text-center">
          <h2 className="text-xl font-semibold text-slate-900">No saved listings yet</h2>
          <p className="mt-2 text-sm text-slate-600">Tap the heart icon on any property to save it here.</p>
          <Button asChild className="mt-4">
            <Link href="/properties">Browse properties</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {saved.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}


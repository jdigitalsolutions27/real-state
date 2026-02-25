"use client";

import { SmoothImage } from "@/components/shared/smooth-image";
import Link from "next/link";
import { Scale, Trash2 } from "lucide-react";
import { properties } from "@/data/properties";
import { usePropertyStore } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function CompareDrawer() {
  const compare = usePropertyStore((state) => state.compare);
  const removeFromCompare = usePropertyStore((state) => state.removeFromCompare);
  const clearCompare = usePropertyStore((state) => state.clearCompare);

  const selected = properties.filter((item) => compare.includes(item.slug));

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="fixed bottom-24 left-4 z-40 gap-2 shadow-xl md:bottom-6 md:left-6" variant="default">
          <Scale className="h-4 w-4" /> Compare ({selected.length})
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Compare Properties</SheetTitle>
        </SheetHeader>

        {selected.length === 0 ? (
          <p className="mt-6 text-sm text-slate-600">Select up to three properties to compare key stats.</p>
        ) : (
          <div className="mt-4 space-y-4">
            {selected.map((item) => (
              <div key={item.id} className="rounded-xl border p-3">
                <div className="relative mb-3 aspect-[16/10] overflow-hidden rounded-lg">
                  <SmoothImage src={item.gallery[0]} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 90vw, 300px" />
                </div>
                <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-500">{item.areaName}</p>
                <p className="mt-1 text-sm font-semibold text-amber-700">{formatCurrency(item.price)}</p>
                <p className="mt-1 text-xs text-slate-600">{item.beds} beds | {item.baths} baths | {item.areaSqft} sqft</p>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/properties/${item.slug}`}>Details</Link>
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => removeFromCompare(item.slug)}>
                    <Trash2 className="mr-1 h-4 w-4" /> Remove
                  </Button>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full" onClick={clearCompare}>
              Clear compare
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}


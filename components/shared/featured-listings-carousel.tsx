"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect } from "react";
import type { Property } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/shared/property-card";

export function FeaturedListingsCarousel({ listings }: { listings: Property[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const id = setInterval(() => emblaApi.scrollNext(), 5200);
    return () => clearInterval(id);
  }, [emblaApi]);

  return (
    <div className="space-y-6">
      <div className="flex justify-end gap-2">
        <Button variant="outline" size="icon" className="smooth-lift" onClick={scrollPrev}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" className="smooth-lift" onClick={scrollNext}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
        <div className="flex gap-5">
          {listings.map((property) => (
            <div key={property.id} className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_55%] lg:flex-[0_0_33%]">
              <PropertyCard property={property} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


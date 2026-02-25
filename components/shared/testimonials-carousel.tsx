"use client";

import useEmblaCarousel from "embla-carousel-react";
import { Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { testimonials } from "@/data/testimonials";

export function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const id = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => clearInterval(id);
  }, [emblaApi]);

  return (
    <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
      <div className="flex gap-5">
        {loading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="min-w-0 flex-[0_0_90%] sm:flex-[0_0_48%] lg:flex-[0_0_32%]">
                <div className="rounded-2xl border bg-white p-5">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="mt-4 h-20 w-full" />
                  <div className="mt-4 flex items-center gap-3">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-28" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  </div>
                </div>
              </div>
            ))
          : testimonials.map((item) => (
              <div key={item.id} className="min-w-0 flex-[0_0_90%] sm:flex-[0_0_48%] lg:flex-[0_0_32%]">
                <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 premium-shadow">
                  <div className="mb-4 flex gap-1 text-amber-500">
                    {Array.from({ length: item.rating }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="min-h-24 text-sm leading-relaxed text-slate-700">&ldquo;{item.quote}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3">
                    <Image src={item.avatar} alt={item.name} width={46} height={46} className="rounded-full object-cover" onError={(event) => { event.currentTarget.src = "/images/avatar-fallback.svg"; }} />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.role}</p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
      </div>
    </div>
  );
}


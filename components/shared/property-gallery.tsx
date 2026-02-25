"use client";

import { SmoothImage } from "@/components/shared/smooth-image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PropertyGallery({ images, title }: { images: string[]; title: string }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi || paused) return;
    const id = setInterval(() => emblaApi.scrollNext(), 5200);
    return () => clearInterval(id);
  }, [emblaApi, paused]);

  return (
    <div className="space-y-4">
      <div
        className="relative overflow-hidden rounded-2xl cursor-grab active:cursor-grabbing"
        ref={emblaRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex">
          {images.map((image, index) => (
            <div key={`${image}-${index}`} className="min-w-0 flex-[0_0_100%]">
              <div className="relative aspect-[16/9]">
                <SmoothImage
                  src={image}
                  alt={`${title} image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1280px) 100vw, 70vw"
                  priority={index === 0}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />
        <div className="absolute inset-x-4 top-4 flex justify-end gap-2">
          <Button variant="outline" size="icon" className="border-white/70 bg-white/80 smooth-lift" onClick={() => emblaApi?.scrollPrev()}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="border-white/70 bg-white/80 smooth-lift" onClick={() => emblaApi?.scrollNext()}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
          <div className="flex flex-1 gap-1.5">
            {images.map((_, index) => (
              <span
                key={`progress-${index}`}
                className={`h-1 flex-1 rounded-full transition-all ${selected === index ? "bg-white" : "bg-white/40"}`}
              />
            ))}
          </div>
          <p className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs text-white backdrop-blur">
            {selected + 1}/{images.length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {images.slice(0, 4).map((image, index) => (
          <button
            key={`${image}-thumb-${index}`}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`relative overflow-hidden rounded-xl border ${selected === index ? "border-amber-500" : "border-slate-200"}`}
          >
            <div className="relative aspect-[4/3]">
              <SmoothImage src={image} alt={`${title} thumbnail ${index + 1}`} fill className="object-cover" sizes="20vw" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}


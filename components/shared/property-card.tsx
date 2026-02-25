"use client";

import { SmoothImage } from "@/components/shared/smooth-image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bath, BedDouble, Heart, MapPin, MoveRight, Ruler, Scale } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Property } from "@/lib/types";
import { usePropertyStore } from "@/lib/store";
import { cn, formatCurrency } from "@/lib/utils";

export function PropertyCard({ property }: { property: Property }) {
  const favorites = usePropertyStore((state) => state.favorites);
  const toggleFavorite = usePropertyStore((state) => state.toggleFavorite);
  const addToCompare = usePropertyStore((state) => state.addToCompare);

  const isFavorite = favorites.includes(property.slug);

  const handleFavorite = () => {
    toggleFavorite(property.slug);
    toast.success(isFavorite ? "Removed from favorites" : "Saved to favorites");
  };

  const handleCompare = () => {
    const result = addToCompare(property.slug);
    if (result.ok) {
      toast.success("Added to compare");
    } else {
      toast.error(result.reason ?? "Unable to add");
    }
  };

  return (
    <motion.article
      whileHover={{ y: -7, scale: 1.008 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white premium-shadow smooth-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <SmoothImage
          src={property.gallery[0]}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {property.featured ? <Badge variant="accent">Featured</Badge> : null}
          {property.verified ? <Badge variant="success">Verified</Badge> : null}
          {property.isNew ? <Badge>New</Badge> : null}
        </div>
        <div className="absolute right-3 top-3 flex gap-2">
          <button
            onClick={handleFavorite}
            className={cn(
              "rounded-full border border-white/70 bg-white/90 p-2 shadow-sm transition hover:scale-105",
              isFavorite && "text-rose-600"
            )}
            aria-label="Add to favorites"
          >
            <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
          </button>
          <button
            onClick={handleCompare}
            className="rounded-full border border-white/70 bg-white/90 p-2 shadow-sm transition hover:scale-105"
            aria-label="Add to compare"
          >
            <Scale className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xl font-semibold text-slate-900">{formatCurrency(property.price)}</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">{property.title}</h3>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-slate-500">
            <MapPin className="h-4 w-4" /> {property.areaName}, {property.city}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" /> {property.beds} Beds</span>
          <span className="inline-flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> {property.baths} Baths</span>
          <span className="inline-flex items-center gap-1"><Ruler className="h-3.5 w-3.5" /> {property.areaSqft} sqft</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button asChild>
            <Link href={`/properties/${property.slug}`}>
              View details <MoveRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/inquiry?property=${property.slug}`}>Inquire</Link>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}


"use client";

import Image, { type ImageProps } from "next/image";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type SmoothImageProps = ImageProps & {
  fallbackSrc?: string;
};

export function SmoothImage({ src, alt, className, fallbackSrc = "/images/property-fallback.svg", ...props }: SmoothImageProps) {
  const initialSrc = useMemo(() => {
    if (typeof src === "string" && src.trim().length === 0) return fallbackSrc;
    return src;
  }, [fallbackSrc, src]);

  const [resolvedSrc, setResolvedSrc] = useState(initialSrc);
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded ? <div className="absolute inset-0 animate-pulse bg-slate-200/80" aria-hidden /> : null}
      <Image
        {...props}
        src={resolvedSrc}
        alt={alt}
        className={cn(
          "object-cover transition duration-500",
          loaded ? "scale-100 opacity-100" : "scale-[1.01] opacity-0",
          className
        )}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (resolvedSrc !== fallbackSrc) {
            setResolvedSrc(fallbackSrc);
            setLoaded(false);
          } else {
            setLoaded(true);
          }
        }}
      />
    </>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ImageFallbackProps {
  src?: string | null;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  loading?: "lazy" | "eager";
}

export const ImageFallback = ({
  src,
  alt,
  className,
  fallbackSrc = "/images/placeholder.svg",
  fill,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  quality = 75,
  loading,
}: ImageFallbackProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const effectiveSrc = !src || failedSrc === src ? fallbackSrc : src;
  const isSvg = effectiveSrc.endsWith(".svg");
  const useFill = fill ?? (width === undefined && height === undefined);

  return (
    <Image
      src={effectiveSrc}
      alt={alt || "Image"}
      className={className}
      fill={useFill}
      width={useFill ? undefined : width}
      height={useFill ? undefined : height}
      sizes={useFill ? sizes : undefined}
      priority={priority}
      loading={priority ? undefined : loading || "lazy"}
      quality={quality}
      unoptimized={isSvg}
      onError={() => {
        if (src && failedSrc !== src) {
          setFailedSrc(src);
        }
      }}
    />
  );
};

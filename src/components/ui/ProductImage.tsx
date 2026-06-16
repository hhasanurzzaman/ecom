"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Package } from "lucide-react";
import { cn } from "@/lib/utils";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop";

type ProductImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  containerClassName?: string;
  sizes?: string;
  priority?: boolean;
};

export function ProductImage({
  src,
  alt,
  fill = true,
  width,
  height,
  className,
  containerClassName,
  sizes,
  priority,
}: ProductImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gray-light",
          fill && "absolute inset-0",
          containerClassName
        )}
        role="img"
        aria-label={alt}
      >
        <Package className="w-10 h-10 text-gray-text/50" aria-hidden="true" />
      </div>
    );
  }

  const imageProps = fill
    ? { fill: true as const }
    : { width: width ?? 600, height: height ?? 600 };

  return (
    <Image
      {...imageProps}
      src={imgSrc}
      alt={alt}
      className={className}
      sizes={sizes}
      priority={priority}
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) {
          setImgSrc(FALLBACK_IMAGE);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}

export { FALLBACK_IMAGE };

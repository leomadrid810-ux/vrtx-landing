"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * next/image con skeleton shimmer mientras carga
 * y fade-in + micro-zoom al aparecer. Lazy por defecto.
 */
export default function SmartImage({
  className,
  alt,
  ...props
}: ImageProps & { alt: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative h-full w-full overflow-hidden", !loaded && "skeleton")}>
      <Image
        alt={alt}
        {...props}
        onLoad={() => setLoaded(true)}
        className={cn(
          "transition-[opacity,transform] duration-[1200ms] ease-luxe",
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]",
          className
        )}
      />
    </div>
  );
}

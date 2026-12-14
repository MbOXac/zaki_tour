"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

interface FallbackImageProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
}

export default function FallbackImage({
  src,
  fallbackSrc = "/images/hero-atlas-sahara.jpg",
  alt,
  ...rest
}: FallbackImageProps) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);
  const resolvedSrc = failedSrc === src ? fallbackSrc : src;

  return (
    <Image
      {...rest}
      src={resolvedSrc}
      alt={alt}
      onError={() => {
        if (resolvedSrc !== fallbackSrc) {
          setFailedSrc(src);
        }
      }}
    />
  );
}

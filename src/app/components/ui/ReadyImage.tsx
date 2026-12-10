"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";

export default function ReadyImage({
  className = "",
  alt,
  onLoad,
  onError,
  ...props
}: ComponentProps<typeof Image>) {
  const [loadedSource, setLoadedSource] = useState<ComponentProps<typeof Image>["src"] | null>(null);

  return (
    <Image
      {...props}
      alt={alt}
      className={`ready-image ${className}`}
      data-loaded={loadedSource === props.src}
      onLoad={(event) => {
        setLoadedSource(props.src);
        onLoad?.(event);
      }}
      onError={(event) => {
        setLoadedSource(props.src);
        onError?.(event);
      }}
    />
  );
}

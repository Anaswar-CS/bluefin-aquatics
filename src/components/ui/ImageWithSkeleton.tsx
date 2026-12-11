"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface ImageWithSkeletonProps extends Omit<ImageProps, "onLoad"> {
  wrapperClassName?: string;
}

export default function ImageWithSkeleton({
  wrapperClassName = "",
  className = "",
  alt,
  ...props
}: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-navy/10 ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-navy/10 via-teal/15 to-navy/10"
        />
      )}
      <Image
        alt={alt}
        className={`transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
        onLoad={() => setLoaded(true)}
        {...props}
      />
    </div>
  );
}

"use client";

import React, { useEffect, useState } from 'react';

interface ImageFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export const ImageFallback = ({ 
  src, 
  alt, 
  className, 
  fallbackSrc = "/images/placeholder.svg",
  ...props 
}: ImageFallbackProps) => {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setImgSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <img 
      src={imgSrc} 
      alt={alt || "Image"} 
      className={className}
      loading={props.loading || "lazy"}
      decoding="async"
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
      {...props}
    />
  );
};

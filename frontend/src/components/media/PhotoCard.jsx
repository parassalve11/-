"use client";

import { useState } from "react";

// Renders a remote photograph over a themed gradient. The gradient is painted
// first and never removed, so a blocked CDN, an offline device, or a slow
// connection degrades to a clean coloured panel instead of a broken image icon.
function PhotoCard({
  image,
  alt,
  className = "",
  imageClassName = "",
  overlay = false,
  rounded = "rounded-3xl",
  children,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative isolate overflow-hidden ${rounded} ${className}`}
      style={{ backgroundImage: image.gradient }}
    >
      {!failed && (
        <img
          alt={alt ?? image.alt ?? ""}
          className={`absolute inset-0 h-full w-full object-cover ${imageClassName}`}
          decoding="async"
          loading="lazy"
          onError={() => setFailed(true)}
          src={image.src}
        />
      )}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
      )}
      {children && <div className="relative">{children}</div>}
    </div>
  );
}

export { PhotoCard };

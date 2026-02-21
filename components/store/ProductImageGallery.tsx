"use client";

import { useState } from "react";

export function ProductImageGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="gallery">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="gallery-main" src={active} alt={name} />
      <div className="gallery-thumbs">
        {images.map((image) => (
          <button
            key={image}
            className={image === active ? "active" : ""}
            onClick={() => setActive(image)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={`${name} preview`} />
          </button>
        ))}
      </div>
    </div>
  );
}

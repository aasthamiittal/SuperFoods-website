"use client";
import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-sand">
        <Image src={images[active]} alt={`${name}${images.length > 1 ? ` — image ${active + 1}` : ""} by Super Foods`} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3" aria-label="Product images">
          {images.map((src, i) => (
            <li key={src}>
              <button type="button" onClick={() => setActive(i)} aria-label={`Show image ${i + 1}`} aria-current={i === active ? "true" : undefined} className={`relative block aspect-square w-full overflow-hidden rounded-xl border-2 transition ${i === active ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"}`}>
                <Image src={src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

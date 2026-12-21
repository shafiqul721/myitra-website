"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[603/420] overflow-hidden rounded-3xl bg-white shadow-xl shadow-forest/15">
        <Image
          key={images[active]}
          src={images[active]}
          alt={`${name}, view ${active + 1} of ${images.length}`}
          fill
          priority={active === 0}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="animate-fade-in object-contain"
        />
      </div>

      {images.length > 1 && (
        <ul className="mt-4 flex gap-3">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active}
                className={`relative block h-20 w-28 overflow-hidden rounded-xl border-2 bg-white transition ${
                  i === active ? "border-leaf" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="112px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

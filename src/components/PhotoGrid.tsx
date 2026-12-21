"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Reveal from "./Reveal";

type Photo = { src: string; alt: string };

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const step = (dir: 1 | -1) =>
    setIndex((i) => (i === null ? i : (i + dir + photos.length) % photos.length));

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  }

  const [first, ...rest] = photos;

  const tile = (photo: Photo, i: number, className: string, sizes: string) => (
    <Reveal key={photo.src} delay={i * 100} from="scale" className={className}>
      <button
        type="button"
        onClick={() => setIndex(i)}
        aria-label={`Open photo: ${photo.alt}`}
        className="group relative block h-full w-full overflow-hidden rounded-[inherit] text-left"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-forest/0 opacity-0 transition duration-300 group-hover:bg-forest/40 group-hover:opacity-100">
          <ZoomIn size={36} className="text-white" />
        </span>
      </button>
    </Reveal>
  );

  return (
    <>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="relative aspect-[778/434] rounded-[39px]">
          {tile(first, 0, "h-full w-full overflow-hidden rounded-[39px]", "(min-width: 768px) 50vw, 100vw")}
        </div>
        <div className="grid grid-cols-2 gap-4">
          {rest.map((photo, i) => (
            <div key={photo.src} className="relative aspect-[4/3] rounded-lg">
              {tile(photo, i + 1, "h-full w-full overflow-hidden rounded-lg", "(min-width: 768px) 25vw, 50vw")}
            </div>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          if (e.target === dialog.current) setIndex(null);
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        {index !== null && (
          <div className="relative h-[80vh] w-[92vw] max-w-5xl">
            <Image
              key={photos[index].src}
              src={photos[index].src}
              alt={photos[index].alt}
              fill
              sizes="92vw"
              className="animate-fade-in object-contain"
            />
            <button
              type="button"
              onClick={() => setIndex(null)}
              aria-label="Close photo"
              className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white transition hover:bg-leaf"
            >
              <X size={24} />
            </button>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-leaf"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-leaf"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

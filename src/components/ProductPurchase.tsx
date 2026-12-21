"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import AddToCartButton from "./AddToCartButton";

type Props = { slug: string; name: string; price: string };

export default function ProductPurchase({ slug, name, price }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [showBar, setShowBar] = useState(false);
  const anchor = useRef<HTMLDivElement>(null);

  // Show a sticky buy bar once the main buy buttons have scrolled out of view.
  useEffect(() => {
    const el = anchor.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={anchor} className="mt-8 flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-xl border border-black/15 bg-white">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="p-3 transition hover:text-leaf"
          >
            <Minus size={18} />
          </button>
          <span className="w-10 text-center font-medium" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            className="p-3 transition hover:text-leaf"
          >
            <Plus size={18} />
          </button>
        </div>
        <AddToCartButton slug={slug} quantity={quantity} className="px-8" />
      </div>

      <div
        inert={!showBar}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 backdrop-blur transition duration-300 ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <div>
            <p className="font-heading font-semibold">{name}</p>
            <p className="text-forest">{price}</p>
          </div>
          <AddToCartButton slug={slug} quantity={quantity} />
        </div>
      </div>
    </>
  );
}

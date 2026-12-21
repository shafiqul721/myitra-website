"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import AddToCartButton from "./AddToCartButton";

export default function ProductPurchase({ slug }: { slug: string }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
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
  );
}

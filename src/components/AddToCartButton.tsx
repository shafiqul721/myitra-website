"use client";

import { useEffect, useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { addToCart } from "@/lib/cart";

type Props = {
  slug: string;
  quantity?: number;
  className?: string;
};

export default function AddToCartButton({ slug, quantity = 1, className = "" }: Props) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <button
      type="button"
      onClick={() => {
        addToCart(slug, quantity);
        setAdded(true);
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-medium text-white transition active:scale-95 ${
        added ? "bg-forest" : "bg-leaf hover:bg-forest"
      } ${className}`}
    >
      {added ? <Check size={20} /> : <ShoppingCart size={20} />}
      <span aria-live="polite">{added ? "Added to cart" : "Add to cart"}</span>
    </button>
  );
}

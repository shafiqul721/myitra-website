import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { formatPrice, type Product } from "@/data/products";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg shadow-forest/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/product/${product.slug}`} className="block overflow-hidden bg-cream-soft">
        <div className="relative aspect-[4/3]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-heading text-2xl font-bold text-forest">
          <Link href={`/product/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h2>
        <p className="mt-1 text-black/60">Includes personal hygiene items</p>

        <ul className="mt-4 space-y-2">
          {product.includes.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check size={18} className="shrink-0 text-leaf" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <p className="font-heading text-2xl font-semibold">{formatPrice(product.price)}</p>
          <AddToCartButton slug={product.slug} />
        </div>
      </div>
    </article>
  );
}

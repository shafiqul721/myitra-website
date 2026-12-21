import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { formatPrice, products } from "@/data/products";
import AddToCartButton from "./AddToCartButton";
import Reveal from "./Reveal";

export default function FeaturedProduct() {
  const product = products[0];

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <Reveal from="scale">
        <div className="relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-xl shadow-forest/15 md:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-64 w-64 animate-float rounded-full bg-lime/30 blur-3xl"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <Link href={`/product/${product.slug}`} className="group block">
              <div className="relative aspect-[603/420] overflow-hidden rounded-3xl bg-cream-soft shadow-lg">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
            </Link>

            <div>
              <p className="font-nav text-sm uppercase tracking-[0.3em] text-leaf">Featured product</p>
              <h2 className="mt-3 text-4xl font-bold text-forest md:text-5xl">{product.name}</h2>
              <p className="mt-3 text-lg text-black/70">{product.tagline}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {product.includes.map((item) => (
                  <li key={item} className="flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-sm">
                    <Check size={14} className="text-leaf" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-8 font-heading text-4xl font-semibold">{formatPrice(product.price)}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <AddToCartButton slug={product.slug} className="px-8" />
                <Link
                  href={`/product/${product.slug}`}
                  className="inline-flex items-center gap-2 font-medium text-forest transition hover:gap-3"
                >
                  View details <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

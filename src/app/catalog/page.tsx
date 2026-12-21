import type { Metadata } from "next";
import { PackageOpen } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Catalog | MYITRA",
  description: "Shop Kotak Cantik, the personal hygiene kit for B40 women and families.",
};

export default function CatalogPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-14 md:py-20">
      <Reveal>
        <p className="font-nav text-sm uppercase tracking-[0.3em] text-leaf">Shop</p>
        <h1 className="mt-3 font-heading text-4xl font-bold md:text-5xl">Catalog</h1>
        <p className="mt-3 max-w-xl text-lg text-black/70">
          Hygiene essentials made for B40 women and families. Every purchase supports our mission.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, i) => (
          <Reveal key={product.slug} delay={i * 120}>
            <ProductCard product={product} />
          </Reveal>
        ))}

        <Reveal delay={products.length * 120}>
          <article className="flex h-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-forest/30 bg-white/50 p-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-forest/10 text-forest">
              <PackageOpen size={40} />
            </span>
            <h2 className="mt-6 font-heading text-2xl font-bold text-forest">New products await</h2>
            <p className="mt-3 max-w-xs text-black/70">
              There seems to be a dead end. Don&apos;t worry, more products will soon arrive.
            </p>
          </article>
        </Reveal>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import CatalogBrowser from "@/components/CatalogBrowser";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Catalog | MYITRA",
  description: "Shop Kotak Cantik, the personal hygiene kit for B40 women and families.",
};

export default function CatalogPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-forest">
        <Image src="/images/hero-bg.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/95 via-forest/80 to-bark/70" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 text-white md:py-20 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="font-nav text-sm uppercase tracking-[0.3em] text-lime">Shop</p>
            <h1 className="mt-3 font-heading text-5xl font-bold md:text-6xl">Catalog</h1>
            <p className="mt-4 max-w-xl text-lg text-white/85">
              Hygiene essentials made for B40 women and families. Every purchase supports our mission.
            </p>
          </div>
          <div className="mx-auto hidden w-72 rotate-3 lg:block">
            <div className="animate-float overflow-hidden rounded-3xl shadow-2xl shadow-black/40 ring-4 ring-cream/60">
              <Image
                src="/images/products/kotak-cantik.jpg"
                alt="Kotak Cantik hygiene kit box"
                width={603}
                height={420}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <CatalogBrowser products={products} />
      </section>
    </main>
  );
}

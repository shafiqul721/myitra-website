import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, HeartHandshake, Package, ShieldCheck, type LucideIcon } from "lucide-react";
import ProductPurchase from "@/components/ProductPurchase";
import Reveal from "@/components/Reveal";
import { formatPrice, getProduct, products } from "@/data/products";

type PageProps = { params: Promise<{ slug: string }> };

const benefitIcons: LucideIcon[] = [Package, ShieldCheck, HeartHandshake];

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found | MYITRA" };
  return { title: `${product.name} | MYITRA`, description: product.tagline };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main>
      <div className="mx-auto max-w-7xl px-6 pt-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-black/60">
          <Link href="/catalog" className="hover:underline">Catalog</Link>
          <ChevronRight size={16} />
          <span className="text-black">{product.name}</span>
        </nav>
      </div>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-10 md:py-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[603/420] overflow-hidden rounded-3xl bg-white shadow-xl shadow-forest/15">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="font-nav text-sm uppercase tracking-[0.3em] text-leaf">Hygiene kit</p>
          <h1 className="mt-3 font-heading text-4xl font-bold md:text-5xl">{product.name}</h1>
          <p className="mt-3 text-lg text-black/70">{product.tagline}</p>
          <p className="mt-6 font-heading text-4xl font-semibold text-forest">{formatPrice(product.price)}</p>

          <h2 className="mt-8 font-heading text-xl font-semibold">Contains the following</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {product.includes.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check size={18} className="shrink-0 text-leaf" />
                {item}
              </li>
            ))}
          </ul>

          <ProductPurchase slug={product.slug} />
        </Reveal>
      </section>

      <section className="bg-forest py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          {product.benefits.map((b, i) => {
            const Icon = benefitIcons[i % benefitIcons.length];
            return (
              <Reveal key={b.title} delay={i * 120}>
                <article className="h-full rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/15">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-leaf">
                    <Icon size={28} />
                  </span>
                  <h3 className="mt-6 font-heading text-xl font-semibold">{b.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/85">{b.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}

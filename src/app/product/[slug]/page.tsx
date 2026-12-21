import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bath,
  Brush,
  ChevronRight,
  Droplets,
  Flower2,
  HeartHandshake,
  Package,
  ShieldCheck,
  Smile,
  type LucideIcon,
} from "lucide-react";
import ProductGallery from "@/components/ProductGallery";
import ProductPurchase from "@/components/ProductPurchase";
import Reveal from "@/components/Reveal";
import { formatPrice, getProduct, products } from "@/data/products";

type PageProps = { params: Promise<{ slug: string }> };

const benefitIcons: LucideIcon[] = [Package, ShieldCheck, HeartHandshake];

const itemIcons: Record<string, LucideIcon> = {
  "Sanitary pads": Flower2,
  "Hair shampoo": Droplets,
  Toothbrush: Brush,
  Toothpaste: Smile,
  "Bar soap": Bath,
};

const steps = [
  { title: "You buy a Kotak Cantik", text: "Choose your kit and add it to your cart." },
  { title: "A portion funds MYITRA", text: "A portion of every sale funds MYITRA's initiatives." },
  {
    title: "Women and families are empowered",
    text: "Women and families in PPR areas gain skills training and employment opportunities.",
  },
];

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found | MYITRA" };
  return { title: `${product.name} | MYITRA`, description: product.tagline };
}

function ProductSkeleton() {
  return (
    <main aria-busy="true" className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid animate-pulse gap-12 lg:grid-cols-2">
        <div className="aspect-[603/420] rounded-3xl bg-white/70" />
        <div className="space-y-4">
          <div className="h-8 w-40 rounded-full bg-white/70" />
          <div className="h-12 w-3/4 rounded-xl bg-white/70" />
          <div className="h-6 w-1/2 rounded-xl bg-white/70" />
          <div className="h-14 w-40 rounded-xl bg-white/70" />
        </div>
      </div>
    </main>
  );
}

export default function ProductPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const price = formatPrice(product.price);

  return (
    <main>
      <div className="mx-auto max-w-7xl px-6 pt-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-black/60">
          <Link href="/catalog" className="hover:underline">Catalog</Link>
          <ChevronRight size={16} />
          <span className="text-black">{product.name}</span>
        </nav>
      </div>

      {/* Gallery and buy box */}
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-6 py-10 md:py-14 lg:grid-cols-2">
        <Reveal from="left">
          <ProductGallery images={product.gallery} name={product.name} />
        </Reveal>

        <Reveal from="right" delay={150}>
          <span className="inline-block rounded-full bg-forest px-4 py-1 text-sm font-medium text-cream">
            Supports B40 women
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold md:text-5xl">{product.name}</h1>
          <p className="mt-3 text-lg text-black/70">{product.tagline}</p>
          <p className="mt-6 font-heading text-5xl font-semibold text-forest">{price}</p>
          <p className="mt-2 text-sm text-black/60">Contains {product.includes.length} essential items.</p>
          <ProductPurchase slug={product.slug} name={product.name} price={price} />
        </Reveal>
      </section>

      {/* What's inside */}
      <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-24">
        <Reveal className="text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">What&apos;s inside</h2>
          <p className="mx-auto mt-3 max-w-xl text-black/70">Everything in one box.</p>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
          {product.includes.map((item, i) => {
            const Icon = itemIcons[item] ?? Package;
            return (
              <li key={item}>
                <Reveal delay={i * 80} from="scale">
                  <div className="group flex h-full flex-col items-center rounded-3xl bg-white p-6 text-center shadow-md shadow-forest/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest text-cream transition duration-300 group-hover:bg-leaf">
                      <Icon size={30} />
                    </span>
                    <p className="mt-4 font-heading font-semibold">{item}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      {/* How your purchase helps */}
      <section className="bg-cream-soft/70 py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="text-center">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">How your purchase helps</h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 150}>
                  <div className="relative h-full rounded-3xl bg-white p-8 pt-12 shadow-md shadow-forest/10">
                    <span className="absolute -top-6 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-leaf font-heading text-xl font-bold text-white shadow-lg">
                      {i + 1}
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-forest">{s.title}</h3>
                    <p className="mt-3 text-black/70">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-forest py-16 text-white md:py-24">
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

      <section className="mx-auto max-w-4xl px-6 py-16 text-center md:py-24">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold">Want to know more about our mission?</h2>
          <Link
            href="/why-choose-us"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-8 py-3 font-medium text-cream transition hover:bg-leaf"
          >
            Why choose us <ArrowRight size={18} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

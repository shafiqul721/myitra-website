"use client";

import { useMemo, useState } from "react";
import { PackageOpen, Search, X } from "lucide-react";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

type Sort = "featured" | "price-asc" | "price-desc";

export default function CatalogBrowser({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? products.filter((p) => [p.name, p.tagline, ...p.includes].join(" ").toLowerCase().includes(q))
      : products;
    return [...matches].sort((a, b) =>
      sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : 0,
    );
  }, [products, query, sort]);

  const searching = query.trim() !== "";

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-md shadow-forest/10 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search products</span>
          <Search size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-black/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, e.g. shampoo"
            className="w-full rounded-xl border border-black/10 bg-cream/40 py-3 pl-12 pr-4 outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/30"
          />
        </label>
        <label className="flex items-center gap-3">
          <span className="text-sm text-black/60">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-xl border border-black/10 bg-white px-4 py-3 outline-none focus:border-leaf"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <p className="mt-6 text-sm text-black/60" aria-live="polite">
        Showing {results.length} product{results.length === 1 ? "" : "s"}
        {searching && ` for “${query.trim()}”`}
      </p>

      <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((product, i) => (
          <Reveal key={product.slug} delay={i * 120} from="scale">
            <ProductCard product={product} />
          </Reveal>
        ))}

        {!searching && (
          <Reveal delay={results.length * 120} from="scale">
            <article className="flex h-full min-h-[22rem] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-forest/30 bg-white/50 p-8 text-center">
              <span className="flex h-20 w-20 animate-float items-center justify-center rounded-full bg-forest/10 text-forest">
                <PackageOpen size={40} />
              </span>
              <h2 className="mt-6 font-heading text-2xl font-bold text-forest">New products await</h2>
              <p className="mt-3 max-w-xs text-black/70">
                There seems to be a dead end. Don&apos;t worry, more products will soon arrive.
              </p>
            </article>
          </Reveal>
        )}
      </div>

      {results.length === 0 && (
        <div className="mt-6 rounded-3xl bg-white p-10 text-center shadow-md">
          <p className="font-heading text-xl font-semibold">No products match your search.</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-2 text-cream transition hover:bg-leaf"
          >
            <X size={16} /> Clear search
          </button>
        </div>
      )}
    </div>
  );
}

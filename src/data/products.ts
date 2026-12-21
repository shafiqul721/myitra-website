export type Benefit = { title: string; text: string };

export type Product = {
  slug: string;
  name: string;
  price: number; // in RM
  image: string;
  gallery: string[];
  tagline: string;
  includes: string[];
  benefits: Benefit[];
};

export const products: Product[] = [
  {
    slug: "kotak-cantik",
    name: "Kotak Cantik",
    price: 15,
    image: "/images/products/kotak-cantik.jpg",
    gallery: ["/images/products/kotak-cantik.jpg", "/images/kotak-cantik-box.png"],
    tagline: "A personal hygiene kit for B40 women and families.",
    includes: ["Sanitary pads", "Hair shampoo", "Toothbrush", "Toothpaste", "Bar soap"],
    benefits: [
      {
        title: "Personal hygiene kit for B40 women & families",
        text: "Provides essential hygiene items to support monthly hygiene needs, designed specifically for communities with limited access to such products.",
      },
      {
        title: "Improves access to quality hygiene products",
        text: "Ensures underprivileged communities can obtain high-quality, reliable, and safe hygiene items without high financial burden.",
      },
      {
        title: "Each purchase supports community upliftment",
        text: "A portion of every sale funds MYITRA's initiatives, empowering women and families in PPR areas through skills training and employment opportunities.",
      },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(amount: number) {
  return `RM${amount.toFixed(2)}`;
}

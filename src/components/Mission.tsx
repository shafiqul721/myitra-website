import Image from "next/image";
import Link from "next/link";

const values = [
  {
    title: "Empathy",
    text: "We care for the dignity and needs of every individual.",
    image: "/images/value-empathy.png",
  },
  {
    title: "Sustainability",
    text: "We provide eco-friendly hygiene solutions for the future.",
    image: "/images/value-sustainability.png",
  },
  {
    title: "Accessibility",
    text: "Affordable products for every woman.",
    image: "/images/value-accessibility.png",
  },
  {
    title: "Social Impact",
    text: "Empowering communities and driving change.",
    image: "/images/value-impact.png",
  },
];

export default function Mission() {
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      <Image src="/images/mission-bg.jpg" alt="" fill className="-z-10 object-cover" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div className="text-white md:pl-16">
          <h2 className="text-4xl font-bold">Our Mission</h2>
          <p className="mt-6 max-w-sm">
            Myitra is dedicated to eliminating period poverty and empowering B40 women
            through sustainable hygiene products and education.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-block rounded-lg bg-white px-12 py-3 font-medium text-black/60 hover:bg-white/90"
          >
            Our Story
          </Link>
        </div>

        <ul className="space-y-3">
          {values.map(({ title, text, image }) => (
            <li key={title} className="flex items-start gap-4 rounded-md border border-white/20 p-4 text-white">
              <Image
                src={image}
                alt={`${title} icon`}
                width={100}
                height={100}
                className="h-[100px] w-[100px] shrink-0 object-cover"
              />
              <div>
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
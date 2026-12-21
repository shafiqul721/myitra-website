import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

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
      <Image src="/images/mission-bg.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-forest/70 to-bark/60" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <Reveal from="left">
          <div className="text-white md:pl-16">
            <p className="font-nav text-sm uppercase tracking-[0.3em] text-lime">What drives us</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Our Mission</h2>
            <p className="mt-6 max-w-sm text-lg text-white/90">
              Myitra is dedicated to eliminating period poverty and empowering B40 women through
              sustainable hygiene products and education.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block rounded-lg bg-white px-12 py-3 font-medium text-black/70 transition hover:bg-lime hover:text-bark"
            >
              Our Story
            </Link>
          </div>
        </Reveal>

        <ul className="space-y-3">
          {values.map(({ title, text, image }, i) => (
            <li key={title}>
              <Reveal delay={i * 130} from="right">
                <div className="flex items-start gap-4 rounded-2xl border border-white/20 bg-white/5 p-4 text-white backdrop-blur-sm transition duration-300 hover:-translate-x-1 hover:border-lime/60 hover:bg-white/15">
                  <Image
                    src={image}
                    alt={`${title} icon`}
                    width={100}
                    height={100}
                    className="h-[100px] w-[100px] shrink-0 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-medium">{title}</h3>
                    <p className="mt-2 text-white/85">{text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

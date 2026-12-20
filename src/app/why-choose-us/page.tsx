import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  Leaf,
  Megaphone,
  Recycle,
  Sprout,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Why Choose Us | MYITRA",
  description:
    "Eco-friendly hygiene products, community-driven initiatives and real impact for B40 communities in Malaysia.",
};

const products: { title: string; icon: LucideIcon }[] = [
  { title: "Biodegradable soaps", icon: Leaf },
  { title: "Reusable sanitary pads", icon: Recycle },
  { title: "Bamboo toothbrushes", icon: Sprout },
];

const focusAreas = ["Hygiene", "Education", "Employment"];

const impact: { title: string; icon: LucideIcon; text: string }[] = [
  {
    title: "Raise Awareness",
    icon: Megaphone,
    text: "Period poverty is not only about products — it is also about knowledge and breaking taboos. We actively run campaigns, workshops, and discussions to raise awareness about menstrual health. By bringing these conversations into schools, universities, and local communities, we aim to educate, reduce stigma, and inspire positive change in society.",
  },
  {
    title: "Encourage Community Engagement",
    icon: Users,
    text: "Our work encourages people to come together for a common cause. Volunteers, donors, and partners join us in creating an ecosystem of support that amplifies our mission. This collective effort strengthens the community spirit and gives individuals an opportunity to directly contribute towards eliminating period poverty.",
  },
  {
    title: "Support B40 Communities",
    icon: HeartHandshake,
    text: "At Myitra, we are dedicated to addressing the struggles of the B40 community in Malaysia, especially women who face barriers in accessing basic hygiene products. Through our Kotak Cantik boxes, we provide affordable and essential care items that reduce the financial burden on families and ensure that women can live with dignity and confidence.",
  },
  {
    title: "Drive Long-Term Impact",
    icon: TrendingUp,
    text: "The impact of our work goes beyond immediate relief. By ensuring girls can stay in school, women can participate fully in society, and families can manage essential needs at lower costs, we are shaping a sustainable future. Moving forward, we aim to expand our reach, introduce eco-friendly hygiene solutions, and build partnerships that will multiply our positive impact across Malaysia.",
  },
];

export default function WhyChooseUsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-forest">
        <Image
          src="/images/mission-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-forest/90 via-forest/80 to-bark/85" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 text-white md:py-28 lg:grid-cols-2">
          <div>
            <p className="font-nav text-sm uppercase tracking-[0.3em] text-lime">Why Choose Us</p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight md:text-6xl">
              Hygiene that cares for people and the planet.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              At Myitra, we are dedicated to providing eco-friendly hygiene products that promote
              sustainability and well-being. Our carefully curated selection includes
              biodegradable soaps, reusable sanitary pads, and bamboo toothbrushes. We believe in
              making a positive impact on the environment without compromising on quality. With
              Myitra, you can make a difference with every purchase, contributing to a greener
              future for all. Join us in our mission towards a cleaner planet.
            </p>
          </div>

          <ul className="grid gap-4">
            {products.map(({ title, icon: Icon }, i) => (
              <li key={title}>
                <Reveal delay={i * 120}>
                  <div className="flex items-center gap-5 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/15">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                      <Icon size={28} />
                    </span>
                    <span className="font-heading text-xl font-semibold">{title}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who are we */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <Reveal>
          <div className="grid gap-10 rounded-3xl bg-white p-8 shadow-lg shadow-forest/10 md:grid-cols-[1fr_2fr] md:p-14">
            <div>
              <p className="font-nav text-sm uppercase tracking-[0.3em] text-leaf">About MYITRA</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-forest">Who are We</h2>
            </div>
            <div>
              <p className="text-xl leading-relaxed text-black/75">
                MYITRA Social Enterprise is dedicated to empowering B40 communities by addressing
                challenges in hygiene, education, and employment. Through sustainable,
                community-driven initiatives like the Kotak Cantik, MYITRA strives to improve
                living standards while promoting dignity, health, and opportunity for all.
              </p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full bg-forest px-5 py-2 font-nav text-cream"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Impact */}
      <section className="mx-auto max-w-7xl px-6 pb-20 md:pb-28">
        <Reveal className="text-center">
          <h2 className="font-heading text-4xl font-bold">Our Impact</h2>
          <p className="mx-auto mt-3 max-w-xl text-black/70">
            Four ways we create lasting change in our communities.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {impact.map(({ title, icon: Icon, text }, i) => (
            <Reveal key={title} delay={(i % 2) * 150}>
              <article className="relative h-full overflow-hidden rounded-3xl bg-white p-8 shadow-lg shadow-forest/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-2 font-heading text-7xl font-bold text-forest/10"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream">
                  <Icon size={28} />
                </span>
                <h3 className="mt-6 font-heading text-2xl font-semibold text-forest">{title}</h3>
                <p className="mt-3 leading-relaxed text-black/70">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-forest to-bark px-8 py-14 text-center text-white md:px-16">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">Be part of the change</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              Shop Kotak Cantik, volunteer, or partner with us to end period poverty in Malaysia.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-8 py-3 font-medium text-bark transition hover:bg-white"
              >
                Shop now <ArrowRight size={18} />
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-white/70 px-8 py-3 font-medium transition hover:bg-white/10"
              >
                Meet the team
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

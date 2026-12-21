import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Recycle, Sprout, type LucideIcon } from "lucide-react";
import ImpactTabs from "@/components/ImpactTabs";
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

const marqueeWords = [
  "Eco-friendly",
  "Biodegradable",
  "Reusable",
  "Bamboo",
  "Dignity",
  "B40 communities",
  "Kotak Cantik",
];

export default function WhyChooseUsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-forest">
        <Image src="/images/mission-bg.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-forest/90 via-forest/80 to-bark/90" />
        <div
          aria-hidden="true"
          className="absolute -left-24 top-10 -z-10 h-72 w-72 animate-float rounded-full bg-leaf/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-16 bottom-0 -z-10 h-80 w-80 animate-float rounded-full bg-lime/20 blur-3xl [animation-delay:-3s]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 text-white md:py-28 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="font-nav text-sm uppercase tracking-[0.3em] text-lime">Why Choose Us</p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight md:text-6xl">
              Hygiene that cares for people and the <span className="text-lime">planet.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
              At Myitra, we are dedicated to providing eco-friendly hygiene products that promote
              sustainability and well-being. Our carefully curated selection includes
              biodegradable soaps, reusable sanitary pads, and bamboo toothbrushes. We believe in
              making a positive impact on the environment without compromising on quality. With
              Myitra, you can make a difference with every purchase, contributing to a greener
              future for all. Join us in our mission towards a cleaner planet.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {products.map(({ title, icon: Icon }, i) => (
                <li key={title}>
                  <Reveal delay={i * 120} from="scale">
                    <div className="flex h-full items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/20">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-leaf">
                        <Icon size={22} />
                      </span>
                      <span className="font-heading text-sm font-semibold leading-snug">{title}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-full bg-leaf px-8 py-3 font-medium transition hover:bg-lime hover:text-bark"
              >
                Shop Kotak Cantik <ArrowRight size={18} />
              </Link>
              <a
                href="#impact"
                className="rounded-full border border-white/70 px-8 py-3 font-medium transition hover:bg-white/10"
              >
                See our impact
              </a>
            </div>
          </div>

          <div className="mx-auto w-64 md:w-80">
            <div className="rotate-3">
              <div className="animate-float overflow-hidden rounded-3xl shadow-2xl shadow-black/40 ring-4 ring-cream/60">
                <Image
                  src="/images/kotak-cantik-box.png"
                  alt="Kotak Cantik hygiene kit"
                  width={324}
                  height={426}
                  priority
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling keywords */}
      <div className="overflow-hidden bg-bark py-4 text-cream" aria-hidden="true">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...marqueeWords, ...marqueeWords].map((word, i) => (
            <span key={i} className="flex items-center gap-10 pr-10 font-nav text-xl">
              {word}
              <Leaf size={18} className="text-lime" />
            </span>
          ))}
        </div>
      </div>

      {/* Who are we */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal from="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl shadow-forest/20">
              <Image
                src="/images/hero-bg.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bark/80 via-forest/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-nav text-sm uppercase tracking-[0.3em] text-lime">Social enterprise</p>
                <p className="mt-2 font-heading text-2xl font-bold">Empowering B40 communities</p>
              </div>
            </div>
          </Reveal>

          <Reveal from="right">
            <p className="font-nav text-sm uppercase tracking-[0.3em] text-leaf">About MYITRA</p>
            <h2 className="mt-3 font-heading text-4xl font-bold text-forest">Who are We</h2>
            <p className="mt-6 text-xl leading-relaxed text-black/75">
              MYITRA Social Enterprise is dedicated to empowering B40 communities by addressing
              challenges in hygiene, education, and employment. Through sustainable,
              community-driven initiatives like the Kotak Cantik, MYITRA strives to improve living
              standards while promoting dignity, health, and opportunity for all.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full bg-forest px-6 py-2 font-nav text-cream transition hover:-translate-y-0.5 hover:bg-leaf"
                >
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="mx-auto max-w-7xl scroll-mt-8 px-6 pb-20 md:pb-28">
        <Reveal className="text-center">
          <h2 className="font-heading text-4xl font-bold">Our Impact</h2>
          <p className="mx-auto mt-3 max-w-xl text-black/70">
            Four ways we create lasting change in our communities.
          </p>
        </Reveal>
        <div className="mt-12">
          <Reveal>
            <ImpactTabs />
          </Reveal>
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
        <Reveal from="scale">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest to-bark px-8 py-14 text-center text-white md:px-16">
            <div aria-hidden="true" className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-lime/20 blur-2xl" />
            <h2 className="relative font-heading text-3xl font-bold md:text-4xl">Be part of the change</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/85">
              Shop Kotak Cantik, volunteer, or partner with us to end period poverty in Malaysia.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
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

import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";
import Reveal from "./Reveal";

export default function Ceo() {
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      <Image src="/images/ceo-bg.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/40" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <Reveal from="left">
          <div className="text-white md:pl-16">
            <p className="font-nav text-sm uppercase tracking-[0.3em] text-lime">Leadership</p>
            <h2 className="mt-3 text-4xl font-bold">Word From The CEO</h2>
            <Quote size={48} className="mt-8 text-lime/80" aria-hidden="true" />
            <p className="mt-2 max-w-lg text-2xl font-semibold leading-snug">
              We&apos;re dedicated to bringing essential products to women everywhere, with a focus on
              equity and accessibility.
            </p>
            <p className="mt-4 font-nav text-white/70">— CEO, MYITRA</p>
            <Link
              href="/about"
              className="mt-8 inline-block text-xl font-semibold underline underline-offset-8 transition hover:text-lime"
            >
              Learn More About Our Team
            </Link>
          </div>
        </Reveal>

        <Reveal from="right" delay={150}>
          <div className="group relative mx-auto w-full max-w-[360px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[20px] border-2 border-lime/70 transition duration-500 group-hover:translate-x-6 group-hover:translate-y-6"
            />
            <div className="relative aspect-[463/695] overflow-hidden rounded-[20px] shadow-2xl shadow-black/40">
              <Image
                src="/images/ceo.png"
                alt="The CEO of MYITRA"
                fill
                sizes="(min-width: 768px) 360px, 80vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

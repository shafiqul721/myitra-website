import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 animate-slow-zoom object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />
      <div
        aria-hidden="true"
        className="absolute -left-20 bottom-0 -z-10 h-72 w-72 animate-float rounded-full bg-leaf/25 blur-3xl"
      />

      <div className="mx-auto grid min-h-[32rem] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="text-white">
          <p
            style={delay(0)}
            className="animate-fade-up font-nav text-sm uppercase tracking-[0.3em] text-lime"
          >
            Social enterprise · Malaysia
          </p>
          <h1
            style={delay(150)}
            className="mt-4 animate-fade-up text-4xl font-bold leading-tight md:text-6xl"
          >
            Empowering Women, One Box at a <span className="text-lime">Time.</span>
          </h1>
          <p style={delay(300)} className="mt-6 max-w-md animate-fade-up text-lg text-white/90">
            Through sustainable, community-driven initiatives, Myitra strives to improve living
            standards while promoting dignity and opportunity for all.
          </p>
          <div style={delay(450)} className="mt-8 flex animate-fade-up flex-wrap gap-4">
            <Link
              href="/about"
              className="rounded-lg border border-white px-8 py-3 font-medium transition hover:bg-white/15"
            >
              Learn More
            </Link>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 rounded-lg bg-black px-8 py-3 font-medium transition hover:gap-3 hover:bg-leaf"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-[270px] md:w-[324px]">
          <div className="rotate-3">
            <div className="animate-float overflow-hidden rounded-3xl shadow-2xl shadow-black/50 ring-4 ring-cream/60">
              <Image
                src="/images/kotak-cantik-box.png"
                alt="Kotak Cantik hygiene kit box"
                width={324}
                height={426}
                priority
                sizes="(min-width: 768px) 324px, 270px"
                className="h-auto w-full"
              />
            </div>
          </div>
          <span className="absolute -left-6 top-10 animate-float rounded-full bg-cream px-4 py-2 font-heading font-semibold text-bark shadow-lg [animation-delay:-2s]">
            RM15.00
          </span>
          <span className="absolute -right-4 bottom-16 animate-float rounded-full bg-forest px-4 py-2 text-sm font-medium text-cream shadow-lg [animation-delay:-4s]">
            5 essentials in one box
          </span>
        </div>
      </div>

      <a
        href="#impact"
        aria-label="Scroll to our impact"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 animate-bounce text-white/80 md:block"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}

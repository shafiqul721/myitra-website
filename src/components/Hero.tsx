import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      <Image src="/images/hero-bg.jpg" alt="" fill priority className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/40" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="text-white">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Empowering Women, One Box at a Time.
          </h1>
          <p className="mt-5 max-w-md">
            Through sustainable, community-driven initiatives, Myitra strives to improve
            living standards while promoting dignity and opportunity for all.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/about" className="rounded-lg border border-white px-8 py-3 font-medium hover:bg-white/10">
              Learn More
            </Link>
            <Link href="/catalog" className="rounded-lg bg-black px-8 py-3 font-medium hover:bg-black/80">
              Shop Now
            </Link>
          </div>
        </div>

        <div className="relative mx-auto h-[360px] w-[270px] md:h-[426px] md:w-[324px]">
          <Image
            src="/images/kotak-cantik-box.png"
            alt="Kotak Cantik hygiene kit box"
            fill
            priority
            className="object-contain drop-shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
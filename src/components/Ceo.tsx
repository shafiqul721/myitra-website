import Image from "next/image";
import Link from "next/link";

export default function Ceo() {
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      <Image src="/images/ceo-bg.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/30" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="text-white md:pl-16">
          <h2 className="text-4xl font-bold">Word From The CEO</h2>
          <p className="mt-6 max-w-lg text-2xl font-semibold leading-snug">
            We&apos;re dedicated to bringing essential products to women everywhere, with a
            focus on equity and accessibility.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-block text-xl font-semibold underline underline-offset-8 hover:text-cream"
          >
            Learn More About Our Team
          </Link>
        </div>

        <div className="relative mx-auto aspect-[463/695] w-full max-w-[360px] overflow-hidden rounded-[20px]">
          <Image
            src="/images/ceo.png"
            alt="The CEO of MYITRA"
            fill
            sizes="(min-width: 768px) 360px, 80vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
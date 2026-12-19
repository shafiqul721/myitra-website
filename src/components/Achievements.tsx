import Image from "next/image";
import Link from "next/link";

const photos = ["/images/ach-2.png", "/images/ach-3.png", "/images/ach-4.png", "/images/ach-5.png"];

export default function Achievements() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h2 className="text-center font-nav text-3xl md:text-4xl">Our Achievements &amp; Activities</h2>
      <p className="mx-auto mt-8 max-w-4xl text-center font-nav text-xl leading-relaxed md:text-2xl">
        At Myitra, every milestone tells a story of empowerment and purpose. From meaningful
        community activities to recognition for our efforts, these moments remind us why we do
        what we do.
      </p>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="relative aspect-[778/434] overflow-hidden rounded-[39px]">
          <Image
            src="/images/ach-1.png"
            alt="MYITRA event photo"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {photos.map((src, i) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={src}
                alt={`MYITRA activity photo ${i + 1}`}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-6">
        <Link
          href="/stories"
          className="rounded-full bg-forest px-8 py-4 font-nav text-xl text-cream hover:opacity-90 md:text-3xl"
        >
          MYITRA Launching
        </Link>
        <Link
          href="/stories"
          className="rounded-full bg-forest px-8 py-4 font-nav text-xl text-white hover:opacity-90 md:text-3xl"
        >
          Our Community Outreach
        </Link>
      </div>
    </section>
  );
}

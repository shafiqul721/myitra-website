import Link from "next/link";
import PhotoGrid from "./PhotoGrid";
import Reveal from "./Reveal";

const photos = [
  { src: "/images/ach-1.png", alt: "MYITRA event photo" },
  { src: "/images/ach-2.png", alt: "MYITRA activity photo 1" },
  { src: "/images/ach-3.png", alt: "MYITRA activity photo 2" },
  { src: "/images/ach-4.png", alt: "MYITRA activity photo 3" },
  { src: "/images/ach-5.png", alt: "MYITRA activity photo 4" },
];

export default function Achievements() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <Reveal>
        <h2 className="text-center font-nav text-3xl md:text-4xl">Our Achievements &amp; Activities</h2>
        <p className="mx-auto mt-8 max-w-4xl text-center font-nav text-xl leading-relaxed md:text-2xl">
          At Myitra, every milestone tells a story of empowerment and purpose. From meaningful
          community activities to recognition for our efforts, these moments remind us why we do
          what we do.
        </p>
      </Reveal>

      <PhotoGrid photos={photos} />

      <Reveal>
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          <Link
            href="/stories"
            className="rounded-full bg-forest px-8 py-4 font-nav text-xl text-cream transition hover:-translate-y-1 hover:bg-leaf md:text-3xl"
          >
            MYITRA Launching
          </Link>
          <Link
            href="/stories"
            className="rounded-full bg-forest px-8 py-4 font-nav text-xl text-white transition hover:-translate-y-1 hover:bg-leaf md:text-3xl"
          >
            Our Community Outreach
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

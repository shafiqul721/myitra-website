import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us | MYITRA",
  description: "Our story, vision, mission and the team behind MYITRA and Kotak Cantik.",
};

const pillars = [
  {
    title: "Our Vision",
    badge: "/images/about/sdg-3.png",
    badgeAlt: "UN Sustainable Development Goal 3: Good Health and Well-being",
    text: "Empowering communities through social entrepreneurship.",
  },
  {
    title: "Our Mission",
    badge: "/images/about/sdg-1.png",
    badgeAlt: "UN Sustainable Development Goal 1: No Poverty",
    text: "Every underprivileged woman should have the right to affordable sanitary items every month.",
  },
];

const team = [
  {
    name: "Sebastian Yew Seik Xuan",
    role: "Chief Executive Officer",
    photo: "/images/about/team-sebastian.jpg",
    bio: "At MYITRA, we are aiming to bring a change to B40 women by contributing to the eco-system of small businesses and underprivileged women.",
  },
  {
    name: "Ousmane Sow",
    role: "Chief Operating Officer",
    photo: "/images/about/team-ousmane.jpg",
    bio: "At Myitra, we are dedicated to helping with period poverty, especially in B40 communities that struggle to access menstrual hygiene products. Our mission is to provide individuals with essential resources, ensuring dignity during menstrual cycles.",
  },
  {
    name: "Deon Chin Jzi Jey",
    role: "Chief Communication Officer",
    photo: "/images/about/team-deon.jpg",
    bio: "",
  },
  {
    name: "Bridget Wee Xin Ling",
    role: "Chief Marketing Officer",
    photo: "/images/about/team-bridget.jpg",
    bio: "",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-forest">
        <Image
          src="/images/ach-3.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[50%_75%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest/80 via-forest/70 to-bark/80" />
        <div className="mx-auto max-w-4xl px-6 pb-32 pt-20 text-center text-white md:pb-40 md:pt-28">
          <p className="font-nav text-sm uppercase tracking-[0.3em] text-lime">Our Story</p>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-tight md:text-6xl">
            Our vision, purpose and impact.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">
            MYITRA is a social enterprise working to end period poverty and bring dignity to
            women in B40 communities across Malaysia.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/catalog"
              className="rounded-full bg-leaf px-8 py-3 font-medium text-white transition hover:bg-lime hover:text-bark"
            >
              Shop Kotak Cantik
            </Link>
            <a
              href="#team"
              className="rounded-full border border-white/70 px-8 py-3 font-medium transition hover:bg-white/10"
            >
              Meet the team
            </a>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="relative z-10 mx-auto -mt-20 max-w-6xl px-6 md:-mt-28">
        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 150}>
              <article className="h-full rounded-3xl bg-white p-8 shadow-xl shadow-forest/15 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <Image
                  src={p.badge}
                  alt={p.badgeAlt}
                  width={72}
                  height={72}
                  className="h-[72px] w-[72px] rounded-md"
                />
                <h2 className="mt-6 font-heading text-3xl font-bold text-forest">{p.title}</h2>
                <p className="mt-3 text-xl leading-relaxed text-black/75">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section id="team" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-20 md:py-28">
        <Reveal className="text-center">
          <h2 className="font-heading text-4xl font-bold">Meet The Team</h2>
          <p className="mx-auto mt-3 max-w-xl text-black/70">
            The people behind Kotak Cantik and MYITRA.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 120}>
              <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-lg shadow-forest/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/5] overflow-hidden bg-white">
                  <Image
                    src={m.photo}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold">{m.name}</h3>
                  <p className="mt-1 font-nav text-leaf">{m.role}</p>
                  {m.bio && <p className="mt-4 text-sm leading-relaxed text-black/70">{m.bio}</p>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-forest to-bark px-8 py-14 text-center text-white md:px-16">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">Ready to make a difference?</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              Explore Kotak Cantik and support our mission, or get in touch to partner with us.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/catalog"
                className="rounded-full bg-cream px-8 py-3 font-medium text-bark transition hover:bg-white"
              >
                Shop now
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/70 px-8 py-3 font-medium transition hover:bg-white/10"
              >
                Contact us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

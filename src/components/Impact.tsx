import { HandHeart, MapPin, Package, Users, type LucideIcon } from "lucide-react";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

const metrics: { label: string; end: number; suffix: string; icon: LucideIcon }[] = [
  { label: "Boxes Distributed", end: 1250, suffix: "+", icon: Package },
  { label: "Women Supported", end: 980, suffix: "+", icon: Users },
  { label: "Communities Reached", end: 12, suffix: "", icon: MapPin },
  { label: "Volunteers", end: 45, suffix: "", icon: HandHeart },
];

export default function Impact() {
  return (
    <section id="impact" className="mx-auto max-w-7xl scroll-mt-4 px-6 py-16 text-center md:py-24">
      <Reveal>
        <h2 className="text-4xl font-bold">Our Impact</h2>
        <p className="mt-3 text-black/70">Updated monthly — real impact, measurable results.</p>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {metrics.map(({ label, end, suffix, icon: Icon }, i) => (
          <Reveal key={label} delay={i * 120} from="scale">
            <div className="group h-full rounded-3xl bg-white p-6 text-left shadow-md shadow-forest/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-cream transition duration-300 group-hover:bg-leaf">
                <Icon size={24} />
              </span>
              <p className="mt-5 font-heading text-4xl font-bold text-forest">
                <CountUp end={end} suffix={suffix} />
              </p>
              <p className="mt-1 text-black/60">{label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

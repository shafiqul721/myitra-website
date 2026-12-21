"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { HeartHandshake, Megaphone, TrendingUp, Users, type LucideIcon } from "lucide-react";

const items: { title: string; icon: LucideIcon; text: string }[] = [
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

export default function ImpactTabs() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Move to the next tab every 8 seconds unless the visitor is interacting.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % items.length), 8000);
    return () => clearInterval(timer);
  }, [paused, active]);

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") setActive((i) => (i + 1) % items.length);
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") setActive((i) => (i - 1 + items.length) % items.length);
  }

  const { title, icon: Icon, text } = items[active];

  return (
    <div
      className="grid gap-6 lg:grid-cols-[340px_1fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        role="tablist"
        aria-label="Our impact"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {items.map((item, i) => {
          const selected = i === active;
          const TabIcon = item.icon;
          return (
            <button
              key={item.title}
              id={`impact-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="impact-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex shrink-0 items-center gap-4 rounded-2xl p-4 text-left transition duration-300 ${
                selected
                  ? "bg-forest text-cream shadow-lg shadow-forest/30"
                  : "bg-white text-black/70 hover:bg-white/70"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  selected ? "bg-leaf text-white" : "bg-forest/10 text-forest"
                }`}
              >
                <TabIcon size={22} />
              </span>
              <span className="font-heading font-semibold">{item.title}</span>
            </button>
          );
        })}
      </div>

      <div
        key={active}
        id="impact-panel"
        role="tabpanel"
        aria-labelledby={`impact-tab-${active}`}
        className="relative animate-fade-in overflow-hidden rounded-3xl bg-gradient-to-br from-forest to-bark p-8 text-white md:p-12"
      >
        <span
          aria-hidden="true"
          className="absolute -right-2 -top-8 font-heading text-[10rem] font-bold leading-none text-white/10"
        >
          {String(active + 1).padStart(2, "0")}
        </span>
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-leaf">
          <Icon size={32} />
        </span>
        <h3 className="relative mt-6 font-heading text-3xl font-bold">{title}</h3>
        <p className="relative mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{text}</p>
        <div className="relative mt-8 flex gap-2" aria-hidden="true">
          {items.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-10 bg-lime" : "w-4 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

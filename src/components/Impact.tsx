const metrics = [
  { label: "Boxes Distributed", value: "1,250+" },
  { label: "Women Supported", value: "980+" },
  { label: "Communities Reached", value: "12" },
  { label: "Volunteers", value: "45" },
];

export default function Impact() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 text-center">
      <h2 className="text-4xl font-bold">Our Impact</h2>
      <p className="mt-3">Updated monthly — real impact, measurable results.</p>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {metrics.map(({ label, value }) => (
          <div key={label} className="rounded-md border border-black/10 p-4 text-left">
            <p className="text-black/50">{label}</p>
            <p className="text-3xl font-medium">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

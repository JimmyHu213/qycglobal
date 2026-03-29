const metrics = [
  { value: "$2.5B+", label: "Assets Under Management" },
  { value: "150+", label: "Institutional Investors" },
  { value: "30+", label: "Tokenized Assets" },
  { value: "12", label: "Jurisdictions Covered" },
];

export default function KeyMetrics() {
  return (
    <section className="bg-navy py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <p className="font-display text-[clamp(32px,5vw,56px)] font-light text-gold">
                {metric.value}
              </p>
              <p className="mt-2 font-body text-xs font-medium uppercase tracking-[2px] text-slate">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

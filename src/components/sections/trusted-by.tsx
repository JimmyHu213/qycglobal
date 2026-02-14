const partners = [
  "BlackRock",
  "Goldman Sachs",
  "JP Morgan",
  "Fidelity",
  "Citi",
];

export default function TrustedBy() {
  return (
    <section className="bg-white py-12 border-y border-off-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-slate text-center mb-8">
          Trusted by Leading Institutions
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((name) => (
            <span
              key={name}
              className="font-body text-sm font-medium text-slate/40 tracking-wide select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

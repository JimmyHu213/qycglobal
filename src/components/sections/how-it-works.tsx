const steps = [
  {
    number: "01",
    title: "Consult",
    description:
      "We assess your asset and structure the optimal tokenization strategy, ensuring full regulatory compliance.",
  },
  {
    number: "02",
    title: "Structure",
    description:
      "Legal and technical structuring of the digital security, including smart contract development and documentation.",
  },
  {
    number: "03",
    title: "Issue",
    description:
      "Launch your tokenized asset on blockchain with compliant investor onboarding and primary distribution.",
  },
  {
    number: "04",
    title: "Manage",
    description:
      "Ongoing lifecycle management including secondary trading, distributions, and investor reporting.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
            Our Process
          </p>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy">
            How It Works
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              {i < steps.length - 1 && (
                <div className="absolute top-6 left-[calc(50%+24px)] right-0 hidden h-px bg-gold-pale lg:block" />
              )}
              <div className="text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold font-body text-sm font-semibold text-gold">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-slate">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

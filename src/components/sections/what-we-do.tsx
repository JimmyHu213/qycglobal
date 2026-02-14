import { Layers, ArrowLeftRight, Settings } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Layers,
    title: "Tokenize",
    description:
      "Transform real-world assets into digital securities on blockchain. From real estate to private equity, we handle the full lifecycle of token issuance.",
  },
  {
    icon: ArrowLeftRight,
    title: "Trade",
    description:
      "Enable secondary market liquidity for tokenized assets. Our compliant trading infrastructure connects issuers with qualified investors globally.",
  },
  {
    icon: Settings,
    title: "Manage",
    description:
      "Streamline cap table management, dividend distributions, and investor relations through automated smart contract operations.",
  },
];

export default function WhatWeDo() {
  return (
    <section className="bg-off-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
            What We Do
          </p>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy">
            End-to-End Asset Tokenization
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-white rounded-sm border border-off-white p-8 transition-all duration-300 hover:border-gold-pale hover:shadow-lg cursor-pointer"
            >
              <feature.icon
                size={32}
                strokeWidth={1.5}
                className="text-gold mb-6 transition-colors duration-300 group-hover:text-gold-light"
              />
              <h3 className="font-display text-xl font-semibold text-navy mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-slate">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

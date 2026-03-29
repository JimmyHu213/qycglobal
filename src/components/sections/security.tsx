import { Shield, Scale, Globe, Lock } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface TrustItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const trustItems: TrustItem[] = [
  {
    icon: Shield,
    title: "Regulatory Compliance",
    description:
      "Fully compliant with securities regulations across multiple jurisdictions. Licensed and regulated operations.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "Bank-grade encryption, multi-signature custody, and SOC 2 Type II audited infrastructure.",
  },
  {
    icon: Scale,
    title: "Legal Framework",
    description:
      "Every token issuance backed by robust legal structure. Investor protections built into smart contracts.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Operating across 12+ jurisdictions with local regulatory expertise and cross-border settlement capabilities.",
  },
];

export default function Security() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
            Trust & Security
          </p>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy">
            Institutional-Grade Infrastructure
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div key={item.title} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold-pale">
                <item.icon size={24} strokeWidth={1.5} className="text-gold" />
              </div>
              <h3 className="font-display text-lg font-semibold text-navy mb-2">
                {item.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-slate">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

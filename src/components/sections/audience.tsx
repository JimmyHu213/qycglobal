import Link from "next/link";
import { ArrowRight, Building2, TrendingUp } from "lucide-react";

const audiences = [
  {
    icon: Building2,
    title: "For Issuers",
    description:
      "Unlock liquidity, reach global investors, and streamline your capital raise with compliant tokenization.",
    benefits: [
      "Fractional ownership enables broader investor access",
      "24/7 secondary market liquidity",
      "Automated compliance and investor management",
    ],
    href: "/issuers",
    cta: "Learn More",
  },
  {
    icon: TrendingUp,
    title: "For Investors",
    description:
      "Access institutional-quality assets previously reserved for the few. Diversify with tokenized real-world assets.",
    benefits: [
      "Lower minimum investments via fractionalization",
      "Transparent, on-chain ownership records",
      "Seamless portfolio management and reporting",
    ],
    href: "/investors",
    cta: "Explore Opportunities",
  },
];

export default function Audience() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
            Built For You
          </p>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy">
            Two Sides, One Platform
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="bg-white rounded-sm border border-off-white p-8 lg:p-10"
            >
              <audience.icon size={28} strokeWidth={1.5} className="text-gold mb-4" />
              <h3 className="font-display text-2xl font-semibold text-navy mb-3">
                {audience.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-slate mb-6">
                {audience.description}
              </p>
              <ul className="space-y-3 mb-8">
                {audience.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span className="font-body text-sm text-slate">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={audience.href}
                className="inline-flex items-center gap-2 font-body text-sm font-semibold text-gold transition-colors duration-200 hover:text-gold-light cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {audience.cta}
                <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

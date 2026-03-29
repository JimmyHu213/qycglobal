import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  PieChart,
  Eye,
  Droplets,
  ShieldCheck,
  Building2,
  Landmark,
  Briefcase,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "For Investors | Quantum Yield Capital",
  description:
    "Access institutional-quality tokenized assets. Diversify your portfolio with real-world assets on blockchain.",
};

interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: PieChart,
    title: "Portfolio Diversification",
    description:
      "Access asset classes previously reserved for large institutions — real estate, private equity, and private credit.",
  },
  {
    icon: Droplets,
    title: "Enhanced Liquidity",
    description:
      "Trade tokenized securities on compliant secondary markets. No more lock-up periods or illiquid positions.",
  },
  {
    icon: Eye,
    title: "Full Transparency",
    description:
      "On-chain ownership records, real-time portfolio tracking, and automated reporting you can trust.",
  },
  {
    icon: ShieldCheck,
    title: "Investor Protections",
    description:
      "Every token backed by real legal agreements. Smart contracts enforce compliance and protect your rights.",
  },
];

interface AssetClass {
  icon: LucideIcon;
  title: string;
  description: string;
}

const assetClasses: AssetClass[] = [
  {
    icon: Building2,
    title: "Tokenized Real Estate",
    description:
      "Fractional ownership in premium commercial and residential properties across global markets.",
  },
  {
    icon: Landmark,
    title: "Private Equity Tokens",
    description:
      "Access to vetted fund interests and LP stakes with lower minimums and greater liquidity.",
  },
  {
    icon: Briefcase,
    title: "Digital Credit",
    description:
      "Yield-generating debt instruments and credit facilities with transparent on-chain performance data.",
  },
];

export default function InvestorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-6">
              For Investors
            </p>
            <h1 className="font-display text-[clamp(36px,5vw,64px)] font-light leading-[1.1] text-navy mb-6">
              Invest in the{" "}
              <span className="text-gold">Assets of Tomorrow</span>
            </h1>
            <p className="font-body text-lg leading-relaxed text-slate max-w-2xl mx-auto mb-10">
              Access institutional-quality real-world assets through tokenization. Lower minimums, greater liquidity, full transparency.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold text-navy font-body text-sm font-semibold tracking-wide px-8 py-3.5 rounded-sm transition-colors duration-200 hover:bg-gold-light cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Explore Opportunities
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy">
              Why Invest with QYC
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {benefits.map((b) => (
              <div key={b.title} className="flex gap-4 p-6 rounded-sm border border-off-white">
                <b.icon size={28} strokeWidth={1.5} className="text-gold shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy mb-2">{b.title}</h3>
                  <p className="font-body text-sm leading-relaxed text-slate">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Asset Classes */}
      <section className="bg-off-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
              Asset Classes
            </p>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy">
              What You Can Invest In
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {assetClasses.map((ac) => (
              <div key={ac.title} className="bg-white rounded-sm border border-off-white p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold-pale">
                  <ac.icon size={24} strokeWidth={1.5} className="text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold text-navy mb-3">{ac.title}</h3>
                <p className="font-body text-sm leading-relaxed text-slate">{ac.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gold py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="font-display text-[clamp(28px,4vw,40px)] font-light text-navy mb-4">
            Start Building Your Portfolio
          </h2>
          <p className="font-body text-base text-navy/70 max-w-xl mx-auto mb-8">
            Connect with our team to explore available tokenized investment opportunities.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-navy text-white font-body text-sm font-semibold tracking-wide px-8 py-3.5 rounded-sm transition-colors duration-200 hover:bg-navy-mid cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Get in Touch
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

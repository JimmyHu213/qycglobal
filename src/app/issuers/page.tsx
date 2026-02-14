import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Zap,
  Users,
  BarChart3,
  Building2,
  Landmark,
  Briefcase,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "For Issuers | Quantum Yield Capital",
  description:
    "Tokenize your real-world assets with institutional-grade infrastructure. Unlock global liquidity and streamline capital raises.",
};

interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: Globe,
    title: "Global Investor Access",
    description:
      "Reach qualified investors across 12+ jurisdictions through a single compliant platform.",
  },
  {
    icon: Zap,
    title: "Faster Capital Raises",
    description:
      "Reduce time-to-market from months to weeks with automated compliance and streamlined onboarding.",
  },
  {
    icon: Users,
    title: "Fractional Ownership",
    description:
      "Lower minimum investment thresholds to attract a broader, more diverse investor base.",
  },
  {
    icon: BarChart3,
    title: "Automated Management",
    description:
      "Smart contracts handle distributions, compliance checks, and investor reporting automatically.",
  },
];

interface UseCase {
  icon: LucideIcon;
  title: string;
  description: string;
}

const useCases: UseCase[] = [
  {
    icon: Building2,
    title: "Real Estate",
    description:
      "Commercial and residential properties tokenized for fractional investment and global distribution.",
  },
  {
    icon: Landmark,
    title: "Private Equity",
    description:
      "Fund interests and LP stakes made accessible and liquid through compliant digital securities.",
  },
  {
    icon: Briefcase,
    title: "Private Credit",
    description:
      "Debt instruments and credit facilities tokenized for broader investor participation and transparency.",
  },
];

export default function IssuersPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-6">
              For Issuers
            </p>
            <h1 className="font-display text-[clamp(36px,5vw,64px)] font-light leading-[1.1] text-navy mb-6">
              Tokenize Your Assets with Confidence
            </h1>
            <p className="font-body text-lg leading-relaxed text-slate max-w-2xl mx-auto mb-10">
              From structuring to issuance to lifecycle management, we provide the infrastructure and expertise to bring your assets on-chain.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold text-navy font-body text-sm font-semibold tracking-wide px-8 py-3.5 rounded-sm transition-colors duration-200 hover:bg-gold-light cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Start Your Tokenization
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
              Why Tokenize with QYC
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

      {/* Use Cases */}
      <section className="bg-off-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
              Asset Classes
            </p>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy">
              What You Can Tokenize
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {useCases.map((uc) => (
              <div key={uc.title} className="bg-white rounded-sm border border-off-white p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold-pale">
                  <uc.icon size={24} strokeWidth={1.5} className="text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold text-navy mb-3">{uc.title}</h3>
                <p className="font-body text-sm leading-relaxed text-slate">{uc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gold py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="font-display text-[clamp(28px,4vw,40px)] font-light text-navy mb-4">
            Ready to Get Started?
          </h2>
          <p className="font-body text-base text-navy/70 max-w-xl mx-auto mb-8">
            Our team will guide you through every step of the tokenization process.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-navy text-white font-body text-sm font-semibold tracking-wide px-8 py-3.5 rounded-sm transition-colors duration-200 hover:bg-navy-mid cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Schedule a Consultation
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

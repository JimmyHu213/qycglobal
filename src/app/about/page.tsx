import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Shield, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "About | Quantum Yield Capital",
  description:
    "Learn about Quantum Yield Capital's mission to bridge traditional finance and digital assets through institutional-grade tokenization.",
};

const values = [
  {
    icon: Target,
    title: "Precision",
    description:
      "Every tokenization structured with meticulous attention to legal, technical, and regulatory detail.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "On-chain records, open communication, and clear reporting. No hidden fees, no surprises.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description:
      "Regulatory compliance and investor protection are non-negotiable foundations of everything we build.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-6">
              About Us
            </p>
            <h1 className="font-display text-[clamp(36px,5vw,64px)] font-light leading-[1.1] text-navy mb-6">
              Bridging Finance and{" "}
              <span className="text-gold">Digital Innovation</span>
            </h1>
            <p className="font-body text-lg leading-relaxed text-slate max-w-2xl mx-auto">
              Quantum Yield Capital is building the infrastructure for the next generation of capital markets — where traditional assets meet blockchain efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
                Our Mission
              </p>
              <h2 className="font-display text-[clamp(28px,4vw,40px)] font-light text-navy mb-6">
                Democratizing Access to Premium Assets
              </h2>
              <p className="font-body text-base leading-relaxed text-slate mb-4">
                The world&apos;s most valuable assets — real estate, private equity, infrastructure — have historically been accessible only to the largest institutions.
              </p>
              <p className="font-body text-base leading-relaxed text-slate">
                We&apos;re changing that. Through tokenization, we&apos;re making these assets accessible to a broader range of qualified investors while giving issuers powerful new tools for capital formation and asset management.
              </p>
            </div>
            <div className="bg-off-white rounded-sm p-10 lg:p-12">
              <blockquote className="font-display text-2xl font-light leading-relaxed text-navy italic">
                &ldquo;Tokenization isn&apos;t just a technology upgrade — it&apos;s a fundamental shift in how capital markets operate.&rdquo;
              </blockquote>
              <div className="mt-6 h-px w-12 bg-gold" />
              <p className="mt-4 font-body text-sm font-medium text-navy">
                QYC Leadership
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-off-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
              Our Values
            </p>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy">
              What Guides Us
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-sm border border-off-white p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold-pale">
                  <v.icon size={24} strokeWidth={1.5} className="text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold text-navy mb-3">{v.title}</h3>
                <p className="font-body text-sm leading-relaxed text-slate">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-4">
              Get in Touch
            </p>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy">
              Reach Out to Us
            </h2>
          </div>
          <div className="mx-auto flex max-w-md flex-col items-center gap-6">
            <a
              href="tel:+61430067311"
              className="flex items-center gap-3 font-body text-base text-navy transition-colors hover:text-gold"
            >
              <Phone size={20} strokeWidth={1.5} className="text-gold" />
              +61 430 067 311
            </a>
            <a
              href="mailto:unhappybanking@gmail.com"
              className="flex items-center gap-3 font-body text-base text-navy transition-colors hover:text-gold"
            >
              <Mail size={20} strokeWidth={1.5} className="text-gold" />
              unhappybanking@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gold py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="font-display text-[clamp(28px,4vw,40px)] font-light text-navy mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="font-body text-base text-navy/70 max-w-xl mx-auto mb-8">
            Whether you&apos;re looking to tokenize assets or invest in them, we&apos;d love to hear from you.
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

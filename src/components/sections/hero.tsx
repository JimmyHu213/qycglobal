import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-cream pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-body text-xs font-semibold uppercase tracking-[3px] text-gold mb-6">
            Institutional-Grade Tokenization
          </p>
          <h1 className="font-display text-[clamp(36px,5vw,64px)] font-light leading-[1.1] text-navy mb-6">
            Unlock the Future of
            <br />
            <span className="text-gold">Real-World Assets</span>
          </h1>
          <p className="font-body text-lg leading-relaxed text-slate max-w-2xl mx-auto mb-10">
            Quantum Yield Capital bridges traditional finance and blockchain technology, enabling institutions to tokenize, trade, and manage assets with unparalleled efficiency.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/issuers"
              className="inline-flex items-center gap-2 bg-gold text-navy font-body text-sm font-semibold tracking-wide px-8 py-3.5 rounded-sm transition-colors duration-200 hover:bg-gold-light cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              For Issuers
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/investors"
              className="inline-flex items-center gap-2 border border-navy text-navy font-body text-sm font-semibold tracking-wide px-8 py-3.5 rounded-sm transition-colors duration-200 hover:bg-navy hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              For Investors
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

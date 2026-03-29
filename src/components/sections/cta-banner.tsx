import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="bg-gold py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="font-display text-[clamp(28px,4vw,44px)] font-light text-navy mb-4">
          Ready to Tokenize Your Assets?
        </h2>
        <p className="font-body text-base text-navy/70 max-w-xl mx-auto mb-8">
          Join leading institutions already leveraging blockchain technology to transform their asset management.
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
  );
}

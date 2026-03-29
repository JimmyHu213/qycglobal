import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  Platform: [
    { href: "/issuers", label: "For Issuers" },
    { href: "/investors", label: "For Investors" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Image
              src="/QYC-logo-transparent-white.svg"
              alt="Quantum Yield Capital"
              width={48}
              height={48}
            />
            <p className="mt-4 font-body text-sm leading-relaxed text-slate">
              Bridging traditional finance and digital assets through institutional-grade tokenization.
            </p>
            <div className="mt-4 space-y-2">
              <a href="tel:+61430067311" className="block font-body text-sm text-slate transition-colors hover:text-white">
                +61 430 067 311
              </a>
              <a href="mailto:unhappybanking@gmail.com" className="block font-body text-sm text-slate transition-colors hover:text-white">
                unhappybanking@gmail.com
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-body text-xs font-semibold uppercase tracking-[2px] text-gold-pale">
                {category}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body text-sm text-slate transition-colors duration-200 hover:text-white cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider + Legal */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="font-body text-xs text-slate text-center">
            &copy; {new Date().getFullYear()} Quantum Yield Capital Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

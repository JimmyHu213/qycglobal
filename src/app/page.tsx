import Hero from "@/components/sections/hero";
import TrustedBy from "@/components/sections/trusted-by";
import WhatWeDo from "@/components/sections/what-we-do";
import HowItWorks from "@/components/sections/how-it-works";
import KeyMetrics from "@/components/sections/key-metrics";
import Audience from "@/components/sections/audience";
import Security from "@/components/sections/security";
import CtaBanner from "@/components/sections/cta-banner";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <WhatWeDo />
      <HowItWorks />
      <KeyMetrics />
      <Audience />
      <Security />
      <CtaBanner />
    </>
  );
}

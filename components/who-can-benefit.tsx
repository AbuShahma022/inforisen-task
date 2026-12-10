import Image from "next/image";
import { JetBrains_Mono } from "next/font/google";
import { ArrowUpRight } from "lucide-react";

import {
  FeatureAccordion,
  type FeatureAccordionItem,
} from "@/components/feature-accordion";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const benefitItems: FeatureAccordionItem[] = [
  {
    id: "agencies",
    title: "Digital Marketing Agencies",
    description:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    id: "ecommerce",
    title: "E-commerce & Local Businesses",
    description:
      "Build trust and visibility fast. Boost your social proof so new customers feel confident buying from you.",
  },
  {
    id: "influencers",
    title: "Influencers & Content Creators",
    description:
      "Grow your followers, views, and engagement to attract brand deals and reach a wider audience.",
  },
  {
    id: "artists",
    title: "Musicians & Artists",
    description:
      "Get your music and content noticed with more plays, likes, and followers across platforms.",
  },
  {
    id: "startups",
    title: "Startups & New Brands",
    description:
      "Launch with momentum. Build an audience from day one without a large marketing budget.",
  },
  {
    id: "nonprofits",
    title: "Non-Profits & Event Organisers",
    description:
      "Spread your message and promote events to more people at a price that fits your budget.",
  },
];

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

interface WhoCanBenefitProps {
  items?: FeatureAccordionItem[];
}

export function WhoCanBenefit({ items = benefitItems }: WhoCanBenefitProps) {
  return (
    <section className="relative isolate overflow-hidden bg-black py-20 text-white">
      {/* Background */}
      <Image
        src="/images/digitalmarkeBG.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-24">
        {/* Left */}
        <div className={`${mono.className} max-w-sm`}>
          <div className="mb-3 flex items-center gap-1.5 text-white/80">
            <Sparkle className="size-2.5" />
            <Sparkle className="size-4" />
            <Sparkle className="size-2.5" />
          </div>

          <span className="inline-block rounded border border-orange-500/50 bg-orange-950/60 px-3 py-0.5 text-[10px] text-orange-400">
            Who can benefit
          </span>

          <h2 className="mt-4 text-2xl font-medium leading-snug">
            <span className="text-orange-500">Who Can Benefit</span> From Our
            SMM Services?
          </h2>

          <p className="mt-4 text-xs leading-relaxed text-white/75">
            From solo creators to large agencies, our panel serves anyone who
            needs faster, more reliable social media growth at a price that
            makes sense for their budget.
          </p>

          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-orange-300/40 bg-gradient-to-b from-orange-400 to-orange-600 px-4 py-2 text-xs font-medium text-white shadow-[0_0_24px_rgba(249,115,22,0.55)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
          >
            Don&apos;t Wait
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        {/* Right */}
        <FeatureAccordion items={items} defaultValue="agencies" />
      </div>
    </section>
  );
}
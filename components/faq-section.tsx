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

const faqItems: FeatureAccordionItem[] = [
  {
    id: "what-is-smm-panel",
    title: "What is an SMM panel?",
    description:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    id: "account-safe",
    title: "Is my account safe? Do you need my password?",
    description:
      "We never ask for your password. All we need is a public link or username for the service you order, so your account stays fully under your control.",
  },
  {
    id: "delivery-start",
    title: "How fast does delivery start?",
    description:
      "Most orders start within minutes of being placed. The exact start time and speed are listed on each service, so you can pick the one that fits your campaign.",
  },
  {
    id: "refills",
    title: "Do you offer refills?",
    description:
      "Yes. Services marked with a refill option are covered for a set period, and any drop in count during that time is topped up at no extra cost.",
  },
  {
    id: "refund",
    title: "Can I get a refund?",
    description:
      "If an order cannot be completed, the unused amount is returned to your panel balance automatically. Contact support if you think an order qualifies for a refund.",
  },
  {
    id: "drip-feed",
    title: "What is drip feed delivery?",
    description:
      "Drip feed spreads one order over time in smaller batches, for example 100 likes per day, so your growth looks natural instead of arriving all at once.",
  },
  {
    id: "minimum-order",
    title: "What is the minimum order?",
    description:
      "The minimum order depends on the service and is shown on its details page. Many services start from a very small quantity, so you can test before buying in bulk.",
  },
];

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

interface FaqSectionProps {
  items?: FeatureAccordionItem[];
  contactHref?: string;
}

export function FaqSection({
  items = faqItems,
  contactHref = "#",
}: FaqSectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-black py-20 text-white">
      {/* Background */}
      <Image
        src="/images/menbg.png"
        alt="menimages"
        fill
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
            Frequently Asked Question
          </span>

          <h2 className="mt-4 text-2xl font-medium leading-snug">
            <span className="text-orange-500">Most Asked Questions</span>
            <br />
            On Our SMM Panel
          </h2>

          <p className="mt-4 text-xs leading-relaxed text-white/75">
            See our replies to some of the most asked questions about SMM
            panels.
          </p>

          <a
            href={contactHref}
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-orange-300/40 bg-gradient-to-b from-orange-400 to-orange-600 px-4 py-2 text-xs font-medium text-white shadow-[0_0_24px_rgba(249,115,22,0.55)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
          >
            Contact Us
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        {/* Right: reusable accordion */}
        <FeatureAccordion items={items} defaultValue="what-is-smm-panel" />
      </div>
    </section>
  );
}
"use client";

import * as React from "react";
import { JetBrains_Mono } from "next/font/google";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  FeatureCard,
  type FeatureCardProps,
} from "@/components/feature-card";
import { cn } from "@/lib/utils";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const features: FeatureCardProps[] = [
  {
    icon: "/images/keyfeature/apiicon.png",
    title: "API Integration",
    description:
      "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
  },
  {
    icon: "/images/keyfeature/massicon.png",
    title: "Mass Order",
    description:
      "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign, the more you order, the more you save.",
  },
  {
    icon: "/images/keyfeature/drepfeedIcon.png",
    title: "Drip Feed System",
    description:
      "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
  },
];

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

interface KeyFeaturesProps {
  items?: FeatureCardProps[];
  badge?: string;
}

export function KeyFeatures({
  items = features,
  badge = "Key Features",
}: KeyFeaturesProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [page, setPage] = React.useState(0);
  const [pages, setPages] = React.useState(1);

  const measure = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, Math.ceil((el.scrollWidth - 4) / el.clientWidth));
    setPages(total);
    setPage(Math.min(total - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, []);

  React.useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, items.length]);

  const go = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section className="relative isolate overflow-hidden bg-black py-16 text-white md:py-24">
      {/* Soft warm glows on the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 -z-10 size-96 rounded-full bg-orange-900/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 -z-10 size-96 rounded-full bg-orange-900/20 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-6">
        <div className={`${mono.className} flex flex-col items-center text-center`}>
          <div className="mb-2 flex items-center gap-1.5 text-white/70">
            <Sparkle className="size-1.5" />
            <Sparkle className="size-2.5" />
            <Sparkle className="size-4" />
            <Sparkle className="size-2.5" />
            <Sparkle className="size-1.5" />
          </div>

          <span className="rounded border border-orange-500/50 bg-orange-950/60 px-3 py-0.5 text-[10px] text-orange-400">
            {badge}
          </span>

          <h2 className="mt-3 text-xl font-medium">
            Key Features of <span className="text-orange-500">Our SMM Panel</span>
          </h2>

          <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/75">
            From API integration to drip-feed control, every feature in our SMM
            panel is built to give resellers, creators, and agencies full
            control over how their orders run.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={trackRef}
          onScroll={measure}
          className={cn(
            "mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-1",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          )}
        >
         {[...items, ...items, ...items].map((item, index) => (
  <div
    key={`${item.title}-${index}`}
    className="w-full shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
  >
    <FeatureCard {...item} />
  </div>
))}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-center gap-3 text-orange-500">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={page === 0}
            aria-label="Previous features"
            className="rounded p-1 transition-opacity hover:text-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex items-center gap-1.5" aria-hidden>
            {Array.from({ length: pages }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-0.5 rounded-full transition-all",
                  i === page ? "w-5 bg-orange-500" : "w-2 bg-orange-500/40"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            disabled={page >= pages - 1}
            aria-label="Next features"
            className="rounded p-1 transition-opacity hover:text-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
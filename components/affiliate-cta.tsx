import Image from "next/image";
import { JetBrains_Mono } from "next/font/google";
import { Lock } from "lucide-react";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

interface AffiliateCtaProps {
  badge?: string;
  headingWhite?: string;
  headingOrange?: string;
  paragraph?: string;
  highlight?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function AffiliateCta({
  badge = "Affiliate & Child Panel",
  headingWhite = "Want To Earn Money With",
  headingOrange = "Affiliate & Child Panel In Bangladesh?",
  paragraph = "If you're interested in partnering with us and starting to earn through our Affiliate or Child Panel program, this is the perfect opportunity for you. We provide high profit margins, a private child panel setup, and a super easy earning system — even if you have no technical skills.",
  highlight = "Contact Us Now & Start Earning Instantly (Limited Offer).",
  ctaLabel = "Sign Up for Free",
  ctaHref = "#",
}: AffiliateCtaProps) {
  return (
    <section className="relative isolate overflow-hidden bg-black py-16 text-white md:py-24">
      {/* Background */}
      <Image
        src="/images/wanttoearnbg.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-8">
        {/* Left */}
        <div className={`${mono.className} max-w-lg`}>
          <div className="mb-3 flex items-center gap-1.5 text-white/80">
            <Sparkle className="size-2.5" />
            <Sparkle className="size-4" />
            <Sparkle className="size-2.5" />
          </div>

          <span className="inline-block rounded border border-orange-500/50 bg-orange-950/60 px-3 py-0.5 text-[10px] text-orange-400">
            {badge}
          </span>

          <h2 className="mt-4 text-2xl font-medium leading-snug">
            {headingWhite}{" "}
            <span className="text-orange-500">{headingOrange}</span>
          </h2>

          <p className="mt-4 text-xs leading-relaxed text-white/75">
            {paragraph}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-white/90">
            {highlight}
          </p>

          <a
            href={ctaHref}
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-orange-300/40 bg-gradient-to-b from-orange-400 to-orange-600 px-4 py-2 text-xs font-medium text-white shadow-[0_0_24px_rgba(249,115,22,0.55)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
          >
            <Lock className="size-3.5" />
            {ctaLabel}
          </a>
        </div>

        {/* Right */}
        <div className="relative mx-auto aspect-square w-full max-w-md md:ml-auto">
          <Image
            src="/images/Want-to-Earn-Money-with-Affiliate.png"
            alt="Smiling woman in an orange suit giving thumbs up beside an affiliate network illustration"
            fill
            sizes="(min-width: 768px) 28rem, 90vw"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
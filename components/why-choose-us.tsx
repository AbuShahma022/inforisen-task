import Image from "next/image";
import { JetBrains_Mono } from "next/font/google";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export interface ReviewPlatform {
  name: string;
  logo: string;
  rating?: number;
  /** Tailwind classes to resize an individual logo, e.g. "w-32" */
  logoClassName?: string;
}

const platforms: ReviewPlatform[] = [
  { name: "Google", logo: "/images/googlelogo.png", rating: 5 },
  { name: "Trustpilot", logo: "/images/trustpitlot.png", rating: 5 },
  { name: "Facebook", logo: "/images/facebooklogo.png", rating: 5 },
];

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div
      className="flex items-center justify-center gap-1.5"
      role="img"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <Image
          key={i}
          src="/images/Star.png"
          alt=""
          width={48}
          height={48}
          className="h-6 w-6 object-contain"
        />
      ))}
    </div>
  );
}
/** Reusable glass card: a platform logo with its star rating */
export function ReviewCard({ name, logo, rating = 5, logoClassName }: ReviewPlatform) {
  return (
    <div className="flex h-32 flex-col items-center justify-center gap-4 rounded-2xl border border-orange-400/40 bg-white/5 px-6 backdrop-blur-md transition-colors hover:border-orange-400/70 sm:h-36">
      <div className={`relative h-10 w-44 ${logoClassName ?? ""}`}>
        <Image
          src={logo}
          alt={`${name} logo`}
          fill
          sizes="176px"
          className="object-contain"
        />
      </div>
      <Stars count={rating} />
    </div>
  );
}

interface WhyChooseUsProps {
  badge?: string;
  title?: string;
  items?: ReviewPlatform[];
}

export function WhyChooseUs({
  badge = "Why Choose Us",
  title = "Why Users Choose Us?",
  items = platforms,
}: WhyChooseUsProps) {
  return (
    <section className="relative isolate overflow-hidden bg-black py-16 text-white md:py-24">
      {/* Background (change the extension if your file isn't .png) */}
      <Image
        src="/images/whyuseBg.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center"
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

          <h2 className="mt-3 text-base font-medium">{title}</h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ReviewCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
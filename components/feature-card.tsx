import Image from "next/image";

import { cn } from "@/lib/utils";

export interface FeatureCardProps {
  /** Path to the icon in /public, e.g. "/images/keyfeature/apiicon.png" */
  icon: string;
  title: string;
  description: React.ReactNode;
  className?: string;
}

/** Reusable dark card with an icon, orange title and short description */
export function FeatureCard({
  icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col gap-4 rounded-2xl border-2 border-orange-800/70 bg-neutral-900 p-5 transition-colors hover:border-orange-500/70",
        className
      )}
    >
      <Image
        src={icon}
        alt=""
        width={56}
        height={56}
        className="size-14 object-contain"
      />
      <h3 className="text-sm font-medium text-orange-500">{title}</h3>
      <p className="text-xs leading-relaxed text-white/85">{description}</p>
    </article>
  );
}
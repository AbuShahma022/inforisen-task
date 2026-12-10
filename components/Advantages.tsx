import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import { AdvantageCard } from "@/components/ui/advantage-card"
import { Button } from "@/components/ui/button"
import { Spark } from "@/components/ui/spark"

const advantages = [
  {
    icon: "/images/advantage/high-quality-engagements.png",
    title: "High-Quality Engagements",
    description:
      "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
  },
  {
    icon: "/images/advantage/wide-range-of-services.png",
    title: "Wide Range of Services",
    description:
      "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
  },
  {
    icon: "/images/advantage/user-friendly-dashboard.png",
    title: "User-Friendly Dashboard",
    description:
      "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance.",
  },
  {
    icon: "/images/advantage/cost-effective-smm-services.png",
    title: "Cost-Effective SMM Services",
    description:
      "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
  },
  {
    icon: "/images/advantage/ten-methods-payment-system.png",
    title: "10+ Methods Payment System",
    description:
      "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
  },
  {
    icon: "/images/advantage/order-start-in-1-minute.png",
    title: "Order Start in 1 Minute",
    description:
      "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
  },
  {
    icon: "/images/advantage/avg-response-under-5-minutes.png",
    title: "Avg Response Under 5 Minutes",
    description:
      "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
  },
  {
    icon: "/images/advantage/refund-opportunity.png",
    title: "Refund Opportunity",
    description:
      "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
  },
  {
    icon: "/images/advantage/country-specific-services.png",
    title: "Country-Specific Services",
    description:
      "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
  },
];
export default function Advantages() {
  return (
    <section
      id="advantages"
      className="relative overflow-hidden bg-black py-20 text-white sm:py-24"
    >
      <Image
        src="/images/advantage/anvantage%20of%20our%20uning%20service%20Bg.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/70"
      />

      <div className="relative mx-auto max-w-360 px-6 lg:px-12">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="flex items-end justify-center gap-2 text-[#FE751F]"
            aria-hidden="true"
          >
            <Spark className="size-2 opacity-70" />
            <Spark className="size-3.5 opacity-90" />
            <Spark className="size-2.5" />
            <Spark className="size-1.5 opacity-70" />
          </div>

          <span className="mt-5 inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.03] px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-white/60 uppercase">
            <span className="size-1 rounded-full bg-[#FE751F]" />
            Advantages
          </span>

          <h2 className="mt-4 text-[26px] leading-tight font-semibold tracking-tight sm:text-[32px] lg:text-[38px]">
            The Key <span className="text-[#FE751F]">Advantages</span> of
            <span className="mt-1 block">Using Our SMM Panel</span>
          </h2>

          <p className="mx-auto mt-4 max-w-160 text-xs leading-6 text-white/55 sm:text-[13px]">
            Built for speed, trust, and growth. Everything you need to run
            social media campaigns from one panel.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {advantages.map((item) => (
            <AdvantageCard key={item.title} {...item} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button className="h-11 gap-2 rounded-lg bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-6 text-sm font-semibold text-white shadow-[0_12px_40px_-10px_rgba(254,117,31,0.9)] hover:opacity-90">
            Get Started
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

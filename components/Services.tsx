import { ArrowUpRight } from "lucide-react"

import BestSmmPanelFacebook from "@/components/services/BestSmmPanelFacebook"
import PlatformLogos from "@/components/services/PlatformLogos"
import { Button } from "@/components/ui/button"
import { Spark } from "@/components/ui/spark"

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-black py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-360 px-6 lg:px-12">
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
            SMM Panel Services
          </span>

          <h2 className="mt-4 text-[28px] leading-tight font-semibold tracking-tight sm:text-[34px] lg:text-[40px]">
            Our Affordable{" "}
            <span className="text-[#FE751F]">SMM Panel Services</span> for Your
            Brand Success
          </h2>

          <p className="mx-auto mt-4 max-w-155 text-xs leading-6 text-white/55 sm:text-[13px]">
            Our social media marketing panel services cover every major platform
            at prices starting at $0.01. Resellers, creators, and businesses use
            our panel to grow their follower base, increase engagement, and drive
            conversions without overspending on social media marketing.
          </p>
        </div>

        {/* Platform Logos */}
        <div className="mt-10">
          <PlatformLogos />
        </div>

        {/* Featured Platform Panel */}
        <div className="mt-10">
          <BestSmmPanelFacebook />
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <Button className="h-11 gap-2 rounded-lg bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-6 text-sm font-semibold text-white shadow-[0_12px_40px_-10px_rgba(254,117,31,0.9)] hover:opacity-90">
            View More Services &amp; Prices
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

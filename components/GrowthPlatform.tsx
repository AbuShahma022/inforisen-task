import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spark } from "@/components/ui/spark"

export default function GrowthPlatform() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black py-20 text-white sm:py-24"
    >
      <Spark className="absolute top-8 left-1/2 size-3 -translate-x-1/2 text-[#FE751F]" />

      <div className="relative mx-auto grid max-w-360 items-start gap-14 px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-12">
        {/* Left Content */}
        <div className="max-w-155">
          <span className="inline-flex items-center gap-2 rounded-md border border-[#FE751F]/60 px-3 py-1.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase shadow-[0_0_16px_-2px_rgba(254,117,31,0.75)]">
            <Spark className="size-2.5 text-[#FE751F]" />
            Global Leader in SMM
          </span>

          <h2 className="mt-7 text-[30px] leading-[1.3] font-medium tracking-[0.02em] sm:text-4xl lg:text-[40px]">
            <span className="text-[#FE751F]">#1</span> Global Growth Platform
          </h2>

          <p className="mt-5 max-w-140 text-lg leading-9 tracking-[0.02em] text-white/90 sm:text-xl">
            Join us today, and let&apos;s take your social media expertise to the
            next level!
          </p>

          <div className="mt-10 flex items-center gap-3 text-[#FE751F]/50">
            <Spark className="size-4" />
            <span className="h-px w-16 bg-[#FE751F]/25" />
          </div>
        </div>

        {/* Right Content */}
        <div className="max-w-115 lg:justify-self-end">
          <p className="text-[15px] leading-7 text-white/60">
            We started as a wholesale SMM panel built for resellers. We grew into
            a platform trusted by creators, agencies, and brands across 20+
            countries, with one dashboard, fast delivery, and pricing that
            actually leaves room for profit.
          </p>

          <Button className="mt-8 h-11 gap-2 rounded-lg bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-5 text-sm font-semibold text-white shadow-[0_12px_40px_-10px_rgba(254,117,31,0.9)] hover:opacity-90">
            Get In Touch
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

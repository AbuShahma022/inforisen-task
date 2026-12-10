import Image from "next/image"
import { Lock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spark } from "@/components/ui/spark"

const paragraphs = [
  "Inforisen started in 2020 after our founder experienced overloaded panels, frequent scams, slow delivery, and poor refunds first-hand. So we built what the market was missing.",
  "Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries. We serve creators, agencies, resellers, and the brands that need us — no reseller risk for your password or bank details. Our Trade License is publicly listed, and every transaction runs through verified payment gateways.",
  "We exist because resellers, creators, and businesses deserve a panel they can actually trust.",
]

export default function AboutStory() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-black text-white"
    >
      {/* Backdrop */}
      <Image
        src="/images/SMM%20Panel%20Services%20Provider%20bg.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/50 lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.55)_45%,rgba(0,0,0,0.05)_80%)]"
      />

      <div className="relative mx-auto grid max-w-360 items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12 lg:py-24">
        {/* Content */}
        <div className="max-w-140">
          <div
            className="flex items-end gap-2 text-[#FE751F]"
            aria-hidden="true"
          >
            <Spark className="size-2 opacity-70" />
            <Spark className="size-3.5 opacity-90" />
            <Spark className="size-2.5" />
            <Spark className="size-1.5 opacity-70" />
          </div>

          <span className="mt-5 inline-flex items-center gap-2 rounded-sm border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-white/60 uppercase">
            <span className="size-1 rounded-full bg-[#FE751F]" />
            SMM Panel Services Provider
          </span>

          <h2 className="mt-4 text-[26px] leading-tight font-semibold tracking-tight sm:text-3xl lg:text-[34px]">
            The Story Behind <span className="text-[#FE751F]">Inforisen</span>
          </h2>

          <div className="mt-5 space-y-4">
            {paragraphs.map((text) => (
              <p
                key={text.slice(0, 24)}
                className="max-w-135 text-xs leading-6 text-white/60 sm:text-[13px]"
              >
                {text}
              </p>
            ))}
          </div>

          <Button className="mt-7 h-10 gap-2 rounded-md bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-5 text-xs font-semibold text-white shadow-[0_12px_36px_-10px_rgba(254,117,31,0.9)] hover:opacity-90">
            <Lock className="size-3.5" />
            Sign Up For Free
          </Button>
        </div>

        {/* Bitcoin artwork */}
        <div className="relative flex items-center justify-center lg:justify-end">
          <Image
            src="/images/Bitcoin.png"
            alt="Inforisen SMM panel illustration"
            width={639}
            height={580}
            className="h-auto w-full max-w-130 object-contain"
          />
        </div>
      </div>
    </section>
  )
}

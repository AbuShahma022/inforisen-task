import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function BestSmmPanelFacebook() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#FE751F]/35 bg-[#0A0908] shadow-[0_0_70px_-25px_rgba(254,117,31,0.65)]">
      <div className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">
        {/* Illustration */}
        <div className="flex items-center justify-center">
          <Image
            src="/images/best-smm-panel-for-facebook.png"
            alt="Best SMM panel for Facebook illustration"
            width={640}
            height={520}
            className="h-auto w-full max-w-145 object-contain"
          />
        </div>

        {/* Content */}
        <div className="max-w-135 lg:pr-6">
          <h3 className="text-xl leading-snug font-semibold tracking-tight text-[#FE751F] sm:text-2xl lg:text-[28px]">
            Best SMM Panel for Facebook
          </h3>

          <p className="mt-4 text-sm leading-6 text-white/60">
            Use our Facebook SMM panel customized advertising and engagement
            methods to extend your reach and drive meaningful conversations on
            Facebook. It&apos;s essential to choose a reputable and trustworthy
            provider that prioritizes security and adheres to best practices to
            ensure the safety of your accounts.
          </p>

          <Button className="mt-7 h-10 gap-2 rounded-lg bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-5 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(254,117,31,0.9)] hover:opacity-90">
            Our Facebook Service
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

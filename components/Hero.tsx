
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative min-h-162.5 overflow-hidden bg-black bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: "url('/images/svg/bg.svg')",
      }}
    >
      <div className="relative z-10 mx-auto grid min-h-162.5 max-w-360 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12">
        {/* Left Content */}
        <div className="max-w-150">
          <p className="mb-6 text-sm font-semibold tracking-[3px] text-[#FE751F] uppercase">
            World's #1 SMM PANEL
          </p>

          <h1 className="text-4xl leading-[1.15] font-bold tracking-tight sm:text-5xl lg:text-[64px]">
            World's Best and
            <span className="block text-[#FE751F]">Cheapest SMM Panel</span>
            Services Provider
          </h1>

          <p className="mt-6 max-w-125 text-base leading-8 text-white/65 sm:text-lg">
            4,562+ services across 12 platforms. 2.4M+ orders delivered.
            Starting at $0.01/1K. Orders begin in 1 minute.
          </p>
          <span>Special Offer: Deposit $100 and get a 5% Bonus instantly.</span>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Button className="h-12 rounded-2xl bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-7 text-sm font-semibold text-white hover:opacity-90">
              <Lock className="mr-2 size-4" />
              Sign In
            </Button>

            <Button
              variant="outline"
              className="h-12 rounded-2xl border-white/30 bg-transparent px-7 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              Create An Account
            </Button>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="relative flex items-center justify-center">
          <Image
            src="/images/Hero-image.png"
            alt="Inforisen digital solutions illustration"
            width={600}
            height={500}
            priority
            className="h-auto w-full max-w-162.5 object-contain"
          />
        </div>
      </div>
    </section>
  )
}

import { ArrowUpRight } from "lucide-react"

import PaymentOrbit from "@/components/services/PaymentOrbit"
import { Button } from "@/components/ui/button"
import { Spark } from "@/components/ui/spark"

export default function Payments() {
  return (
    <section
      id="payments"
      className="relative overflow-hidden bg-black py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_50%_100%,rgba(254,117,31,0.14),transparent_65%)]"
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
            Payment Methods
          </span>

          <h2 className="mt-4 text-[26px] leading-tight font-semibold tracking-tight sm:text-[32px] lg:text-[38px]">
            <span className="text-[#FE751F]">
              10+ Payment Methods Available
            </span>
            <span className="mt-1 block text-white">
              For International User and Local Users
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-160 text-xs leading-6 text-white/55 sm:text-[13px]">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
            Upaisa, OK Wallet, Tap, Islamic Wallet, Coins.ph, MTB, CityTouch,
            Dmoney, MCash, DBBL, Nexus, and MegaPayPlus — all accepted. Every
            transaction is verified through Pay Station and EPS gateways.
          </p>

          <Button className="mt-6 h-11 gap-2 rounded-lg bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-6 text-sm font-semibold text-white shadow-[0_12px_40px_-10px_rgba(254,117,31,0.9)] hover:opacity-90">
            Create An Account
            <ArrowUpRight className="size-4" />
          </Button>
        </div>

        {/* Orbit visual */}
        <div className="mt-10">
          <PaymentOrbit />
        </div>
      </div>
    </section>
  )
}

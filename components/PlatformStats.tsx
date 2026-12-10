import {
  ArrowUpRight,
  ClipboardList,
  Package,
  Target,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const stats = [
  {
    label: "Total Active Users",
    value: "13,485",
    icon: Users,
  },
  {
    label: "Total Services",
    value: "4,298",
    icon: Target,
  },
  {
    label: "Total Users",
    value: "13,590",
    icon: UserPlus,
  },
  {
    label: "Total Orders",
    value: "13,90,199",
    icon: ClipboardList,
  },
  {
    label: "Total Completed Orders",
    value: "11,09,869",
    icon: Package,
    className: "lg:col-start-2",
  },
  {
    label: "Total Ticket",
    value: "10,561",
    icon: Wallet,
  },
]

export default function PlatformStats() {
  return (
    <section className="relative overflow-hidden bg-black py-16 text-white sm:py-20">
      <div className="mx-auto max-w-360 px-6 lg:px-12">
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {stats.map(({ label, value, icon: Icon, className }) => (
            <div
              key={label}
              className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#080808] px-4 py-7 text-center transition-colors duration-300 hover:border-[#FE751F]/40 ${className ?? ""}`}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_110%_at_50%_125%,rgba(254,117,31,0.4),rgba(254,117,31,0.06)_45%,transparent_70%)]" />

              <div className="relative">
                <Icon className="mx-auto size-7 text-[#FE751F]" />

                <p className="mt-5 text-[11px] font-medium tracking-wide text-white/60">
                  {label}
                </p>

                <p className="mt-1.5 text-2xl font-semibold tracking-tight text-[#FE751F]">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button className="h-11 gap-2 rounded-lg bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-6 text-sm font-semibold text-white shadow-[0_12px_40px_-10px_rgba(254,117,31,0.9)] hover:opacity-90">
            Starting Prices
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

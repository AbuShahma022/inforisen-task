import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"

type StepCardProps = {
  step: string
  title: string
  description: string
  action: string
  href?: string
  primary?: boolean
}

export function StepCard({
  step,
  title,
  description,
  action,
  href = "#",
  primary = false,
}: StepCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0C0A09] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FE751F]/60 hover:shadow-[0_20px_60px_-25px_rgba(254,117,31,0.7)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:7px_7px] opacity-70"
      />

      <span className="absolute top-3 right-3 rounded-sm bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-2 py-0.5 text-[10px] font-bold text-black/90">
        {step}
      </span>

      <div className="relative">
        <h3 className="text-base font-semibold tracking-tight text-white sm:text-lg">
          {title}
        </h3>

        <p className="mt-2 max-w-110 text-xs leading-6 text-white/55 sm:text-[13px]">
          {description}
        </p>

        <Button
          asChild
          variant="ghost"
          className={
            primary
              ? "mt-5 h-9 rounded-md bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-4 text-xs font-semibold text-white shadow-[0_10px_30px_-10px_rgba(254,117,31,0.9)] hover:opacity-90"
              : "mt-5 h-9 rounded-md border border-[#FE751F]/40 bg-transparent px-4 text-xs font-medium text-white/85 hover:border-transparent hover:bg-linear-to-b hover:from-[#FF8A3D] hover:to-[#FE6511] hover:text-white hover:shadow-[0_10px_30px_-10px_rgba(254,117,31,0.8)]"
          }
        >
          <Link href={href}>
            {action}
            <ArrowUpRight className="size-3.5" />
          </Link>
        </Button>
      </div>
    </article>
  )
}

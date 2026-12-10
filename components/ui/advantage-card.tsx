import Image from "next/image"

export type AdvantageCardProps = {
  icon: string
  title: string
  description: string
}

export function AdvantageCard({ icon, title, description }: AdvantageCardProps) {
  return (
    <article className="group rounded-xl border border-white/10 bg-black/40 p-5 backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1 hover:border-[#FE751F]/60 hover:shadow-[0_20px_60px_-25px_rgba(254,117,31,0.7)] sm:p-6">
      <div className="flex size-12 items-center justify-center rounded-lg bg-[#FE751F]/10 ring-1 ring-[#FE751F]/20">
        <Image
          src={icon}
          alt=""
          width={40}
          height={40}
          className="size-9 object-contain"
        />
      </div>

      <h3 className="mt-4 text-sm leading-snug font-semibold tracking-tight text-white sm:text-[15px]">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-6 text-white/55 sm:text-[13px]">
        {description}
      </p>
    </article>
  )
}

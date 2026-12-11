import Image from "next/image"

export type TestimonialCardProps = {
  quote: string
  name: string
  role: string
  avatar: string
  active?: boolean
}

export function TestimonialCard({
  quote,
  name,
  role,
  avatar,
  active = false,
}: TestimonialCardProps) {
  return (
    <figure
      className={`w-[min(86vw,600px)] shrink-0 snap-center transition-all duration-500 ${
        active ? "opacity-100" : "opacity-50"
      }`}
    >
      <div
        className={`flex min-h-45 flex-col rounded-xl border p-5 transition-all duration-500 sm:p-6 ${
          active
            ? "border-[#FE751F]/70 bg-[#0D0B09] shadow-[0_18px_60px_-30px_rgba(254,117,31,0.9)]"
            : "border-white/10 bg-[#090807]"
        }`}
      >
        <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Image
              key={i}
              src="/images/Star.png"
              alt=""
              width={48}
              height={48}
              className="size-3.5 object-contain"
            />
          ))}
        </div>

        <blockquote className="mt-3 flex-1 text-xs leading-6 text-white/70 sm:text-[13px]">
          {quote}
        </blockquote>
      </div>

      <figcaption className="mt-4 flex items-center gap-3">
        <Image
          src={avatar}
          alt={name}
          width={56}
          height={56}
          className="size-11 rounded-full object-cover ring-1 ring-white/20 sm:size-12"
        />
        <div>
          <p className="text-xs font-semibold text-[#FE751F] sm:text-[13px]">
            {name}
          </p>
          <p className="mt-0.5 text-[11px] text-white/50">{role}</p>
        </div>
      </figcaption>
    </figure>
  )
}

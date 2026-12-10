import Image from "next/image"

type PaymentMethod = {
  name: string
  icon: string
  /** Center position, in % of the orbit artwork (1400x484). */
  x: number
  y: number
}

const methods: PaymentMethod[] = [
  { name: "UnionPay", icon: "/images/UnionPay.png", x: 26.9, y: 14.5 },
  { name: "Mastercard", icon: "/images/mastercard.png", x: 73.7, y: 14.5 },
  {
    name: "American Express",
    icon: "/images/american-express.png",
    x: 50,
    y: 30.8,
  },
  { name: "Upay", icon: "/images/Upay.png", x: 36, y: 49.6 },
  { name: "Bkash", icon: "/images/Bkash.png", x: 63.8, y: 49.6 },
  { name: "Visa", icon: "/images/Visa.png", x: 16.4, y: 60.1 },
  { name: "Nexus Pay", icon: "/images/Nexus%20pay.png", x: 50, y: 74.6 },
  { name: "Nagad", icon: "/images/Nagad.png", x: 84.9, y: 60.1 },
]

export default function PaymentOrbit() {
  return (
    <div className="relative mx-auto w-full max-w-350">
      {/* Orbit rings + glow */}
      <div className="relative aspect-[1400/484] w-full">
        <Image
          src="/images/PaymentBgSVG.png"
          alt=""
          fill
          priority={false}
          sizes="(max-width: 1400px) 100vw, 1400px"
          className="object-contain"
        />

        {methods.map(({ name, icon, x, y }) => (
          <div
            key={name}
            title={name}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <div className="relative flex size-[clamp(38px,5.2vw,72px)] items-center justify-center rounded-full bg-white shadow-[0_10px_30px_-6px_rgba(0,0,0,0.9)] ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-110">
              <Image
                src={icon}
                alt={name}
                width={64}
                height={64}
                className="size-[55%] object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

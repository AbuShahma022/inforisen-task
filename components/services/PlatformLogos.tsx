import Image from "next/image"

type Platform = {
  name: string
  icon: string
  active?: boolean
}

const platforms: Platform[] = [
  {
    name: "Facebook",
    icon: "/images/facebook-smm-panel-icon.png",
    active: true,
  },
  { name: "Instagram", icon: "/images/instagram-smm-panel-icon.png" },
  { name: "YouTube", icon: "/images/youtube-smm-panel-icon.png" },
  { name: "LinkedIn", icon: "/images/linkedin-smm-panel-icon.png" },
  { name: "X (Twitter)", icon: "/images/x-twitter-smm-panel-icon.png" },
  { name: "TikTok", icon: "/images/tiktok-smm-panel-icon.png" },
  { name: "Telegram", icon: "/images/telegram-smm-panel-icon.png" },
  { name: "Spotify", icon: "/images/spotify-smm-panel-icon.png" },
  { name: "Sound Cloud", icon: "/images/sound-cloud-smm-panel-icon.png" },
  { name: "Threads", icon: "/images/threads-smm-panel-icon.png" },
  { name: "Discord", icon: "/images/discord-smm-panel-icon.png" },
  { name: "Traffic", icon: "/images/website-traffic-smm-panel-icon.png" },
  { name: "Shopee", icon: "/images/shopee-smm-panel-icon.png" },
]

export default function PlatformLogos() {
  return (
    <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
      {platforms.map(({ name, icon, active }) => (
        <button
          key={name}
          type="button"
          aria-pressed={active ?? false}
          className={`group inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 sm:px-4 sm:py-2.5 sm:text-[13px] ${
            active
              ? "border-transparent bg-linear-to-b from-[#FF8A3D] to-[#FE6511] text-white shadow-[0_8px_24px_-8px_rgba(254,117,31,0.8)]"
              : "border-white/10 bg-white/[0.03] text-white/85 hover:border-[#FE751F]/60 hover:bg-linear-to-b hover:from-[#FF8A3D] hover:to-[#FE6511] hover:text-white hover:shadow-[0_8px_24px_-8px_rgba(254,117,31,0.7)]"
          }`}
        >
          <Image
            src={icon}
            alt=""
            width={18}
            height={18}
            className={`size-4.5 shrink-0 rounded-full ${
              active ? "bg-white p-[2px]" : ""
            }`}
          />
          {name}
        </button>
      ))}
    </div>
  )
}

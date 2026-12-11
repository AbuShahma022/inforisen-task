import Image from "next/image"
import Link from "next/link"

const socials = [
  { name: "Facebook", icon: "/images/facebook-smm-panel-icon.png", href: "#" },
  {
    name: "Instagram",
    icon: "/images/instagram-smm-panel-icon.png",
    href: "#",
  },
  { name: "LinkedIn", icon: "/images/linkedin-smm-panel-icon.png", href: "#" },
  {
    name: "X (Twitter)",
    icon: "/images/x-twitter-smm-panel-icon.png",
    href: "#",
  },
  { name: "TikTok", icon: "/images/tiktok-smm-panel-icon.png", href: "#" },
  { name: "Telegram", icon: "/images/telegram-smm-panel-icon.png", href: "#" },
]

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "#services" },
  { name: "Sign Up", href: "#" },
]

const helpLinks = [
  { name: "API", href: "#" },
  { name: "Payment Method", href: "#payments" },
  { name: "Blog", href: "#" },
  { name: "Tutorial Video", href: "#" },
]

const ourServices = [
  { name: "Facebook SMM Panel", href: "#services" },
  { name: "YouTube SMM Channel", href: "#services" },
  { name: "TikTok SMM Channel", href: "#services" },
  { name: "X(Twitter) SMM Channel", href: "#services" },
  { name: "Telegram SMM Channel", href: "#services" },
  { name: "Spotify SMM Channel", href: "#services" },
]

const serviceAreas = [
  { name: "SMM Panel BD", href: "#" },
  { name: "SMM Panel UK", href: "#" },
  { name: "SMM Panel India", href: "#" },
  { name: "SMM Panel Indonesia", href: "#" },
  { name: "SMM Panel Thailand", href: "#" },
  { name: "SMM Panel Pakistan", href: "#" },
]

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { name: string; href: string }[]
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-[#FE751F]">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              className="text-xs text-white/60 transition-colors hover:text-[#FE751F]"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <div className="relative z-10 mx-auto max-w-360 px-6 pt-12 lg:px-12">
        {/* Top */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-100">
            <Image
              src="/images/Inforisenlogo.png"
              alt="Inforisen"
              width={280}
              height={53}
              className="h-9 w-auto"
            />
            <p className="mt-4 text-[11px] leading-5 text-white/50">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              service provider. All our panels are cost-effective and genuine,
              with no bots or fake accounts.
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-[11px] font-medium text-white/70">
              Follow Us On Social Media
            </p>
            <div className="mt-3 flex flex-wrap gap-2 sm:justify-end">
              {socials.map(({ name, icon, href }) => (
                <Link
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex size-9 items-center justify-center rounded-md bg-linear-to-b from-[#FE751F]/20 to-[#FE751F]/5 ring-1 ring-[#FE751F]/30 transition-colors hover:from-[#FF8A3D] hover:to-[#FE6511]"
                >
                  <Image
                    src={icon}
                    alt=""
                    width={18}
                    height={18}
                    className="size-4 object-contain"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 h-px w-full bg-white/10" />

        {/* Link columns */}
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.3fr_1.1fr]">
          <div>
            <h3 className="text-xs font-semibold text-[#FE751F]">Address</h3>
            <p className="mt-4 max-w-55 text-xs leading-5 text-white/60">
              Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
            </p>

            <h3 className="mt-5 text-xs font-semibold text-[#FE751F]">
              Email
            </h3>
            <Link
              href="mailto:info@dummny.com"
              className="mt-2 inline-block text-xs text-white/60 transition-colors hover:text-[#FE751F]"
            >
              info@dummny.com
            </Link>
          </div>

          <FooterColumn title="Quick Links" links={quickLinks} />
          <FooterColumn title="Help" links={helpLinks} />
          <FooterColumn title="Our Services" links={ourServices} />
          <FooterColumn title="Service Area" links={serviceAreas} />
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 py-5 text-[10px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © Copyright 2026 inforisen | Owned and Operated by IT CRM | Trade
            License (TRAD/CHUQ/01/2012/2025)
          </p>

          <div className="flex items-center gap-5">
            <Link href="#" className="transition-colors hover:text-[#FE751F]">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-[#FE751F]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Glass watermark */}
      <Image
        src="/images/footerInforisenglass.png"
        alt=""
        width={1920}
        height={372}
        className="mt-2 h-auto w-full object-cover"
      />
    </footer>
  )
}

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export type BlogCardProps = {
  image: string
  tag: string
  date: string
  title: string
  excerpt: string
  href: string
}

export function BlogCard({
  image,
  tag,
  date,
  title,
  excerpt,
  href,
}: BlogCardProps) {
  return (
    <article className="group flex flex-col">
      <Link
        href={href}
        className="relative block overflow-hidden rounded-xl"
      >
        <div className="relative aspect-[7/6] w-full">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold text-black backdrop-blur-sm">
          {tag}
        </span>
      </Link>

      <p className="mt-4 text-[10px] font-medium text-[#FE751F]">{date}</p>

      <h3 className="mt-2 text-sm leading-snug font-semibold tracking-tight text-white sm:text-[15px]">
        <Link href={href} className="transition-colors hover:text-[#FE751F]">
          {title}
        </Link>
      </h3>

      <p className="mt-2 line-clamp-3 flex-1 text-xs leading-5 text-white/50">
        {excerpt}
      </p>

      <Link
        href={href}
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#FE751F] transition-opacity hover:opacity-80"
      >
        Read More
        <ArrowUpRight className="size-3.5" />
      </Link>
    </article>
  )
}

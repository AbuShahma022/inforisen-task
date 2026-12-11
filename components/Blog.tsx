import { ArrowUpRight } from "lucide-react"

import { BlogCard } from "@/components/ui/blog-card"
import { Button } from "@/components/ui/button"
import { Spark } from "@/components/ui/spark"

const posts = [
  {
    image: "/images/blog/brain.png",
    tag: "Best Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a ...",
    href: "#blog",
  },
  {
    image: "/images/blog/cube.png",
    tag: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title:
      "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guideline. TikTok SMM Panel if you want to improve your TikTok presence, gain more followers, likes, views, and comments...",
    href: "#blog",
  },
  {
    image: "/images/blog/triangle.png",
    tag: "Best Seller",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the ...",
    href: "#blog",
  },
]

export default function Blog() {
  return (
    <section id="blog" className="relative overflow-hidden bg-black py-20 text-white sm:py-24">
      <div className="mx-auto max-w-360 px-6 lg:px-12">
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
            Our Blogs
          </span>

          <h2 className="mt-4 text-[26px] leading-tight font-semibold tracking-tight sm:text-[32px] lg:text-[38px]">
            Recently <span className="text-[#FE751F]">Posted Blog</span>
          </h2>

          <p className="mx-auto mt-4 max-w-160 text-xs leading-6 text-white/55 sm:text-[13px]">
            This section addresses frequent asked questions to help you better
            understand our services, timelines, and how we deliver consistent,
            high-quality results.
          </p>
        </div>

        {/* Posts */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {posts.map((post) => (
            <BlogCard key={post.title} {...post} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Button className="h-11 gap-2 rounded-lg bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-6 text-sm font-semibold text-white shadow-[0_12px_40px_-10px_rgba(254,117,31,0.9)] hover:opacity-90">
            View Our All Blog Post
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

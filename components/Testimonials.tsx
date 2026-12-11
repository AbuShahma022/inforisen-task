"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { TestimonialCard } from "@/components/ui/testimonial-card"
import { Spark } from "@/components/ui/spark"

const testimonials = [
  {
    quote:
      "I've been using Inforisen's SMM panel services for a few months now and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    name: "Zin Min Khant",
    role: "Business Owner",
    avatar: "/images/feedback/zin.png",
  },
  {
    quote:
      "Inforisen made growing my pages feel effortless. Delivery starts fast, support answers questions within minutes, and the dashboard is simple enough to use without any tutorial. My clients keep coming back for more.",
    name: "Emily",
    role: "Social Media Influencer",
    avatar: "/images/feedback/emaily.png",
  },
  {
    quote:
      "I tested several panels before choosing Inforisen. Prices are honest, refunds arrive without drama, and engagement actually holds after delivery. It is the only panel I recommend to my reseller team now.",
    name: "Zin Mkhante",
    role: "Business Owner",
    avatar: "/images/feedback/zinmnkhante.png",
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [offset, setOffset] = useState(0)

  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const layout = useCallback(
    (activeIndex: number) => {
      const viewport = viewportRef.current
      const track = trackRef.current
      if (!viewport || !track) return

      const slide = track.children[0] as HTMLElement | undefined
      if (!slide) return

      const gap = window.innerWidth >= 640 ? 24 : 20
      const next =
        viewport.clientWidth / 2 -
        slide.offsetWidth / 2 -
        activeIndex * (slide.offsetWidth + gap)

      setOffset(next)
    },
    []
  )

  useEffect(() => {
    layout(index)

    const onResize = () => layout(index)
    window.addEventListener("resize", onResize)

    const observer = new ResizeObserver(onResize)
    if (viewportRef.current) observer.observe(viewportRef.current)

    return () => {
      window.removeEventListener("resize", onResize)
      observer.disconnect()
    }
  }, [index, layout])

  useEffect(() => {
    if (paused) return

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length)
    }, 4200)

    return () => window.clearInterval(id)
  }, [paused])

  const progress = ((index + 1) / testimonials.length) * 100

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-black py-20 text-white sm:py-24"
    >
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
            Testimonial
          </span>

          <h2 className="mt-4 text-[26px] leading-tight font-semibold tracking-tight sm:text-[32px] lg:text-[38px]">
            Client Feedback on our
            <span className="mt-1 block text-[#FE751F]">
              Cheap SMM Panel Services
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-160 text-xs leading-6 text-white/55 sm:text-[13px]">
            Nothing speaks louder than the voices of satisfied customers. At
            Inforisen, we pride ourselves on the positive impacts we&apos;ve
            made on our clients.
          </p>
        </div>

        {/* Slider */}
        <div
          ref={viewportRef}
          className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <div
            ref={trackRef}
            className="flex items-center gap-5 transition-transform duration-700 ease-out sm:gap-6"
            style={{ transform: `translateX(${offset}px)` }}
          >
            {testimonials.map((item, i) => (
              <TestimonialCard
                key={item.name}
                {...item}
                active={i === index}
              />
            ))}
          </div>
        </div>

        {/* Progress */}
        <div className="mt-12 flex justify-center">
          <div className="relative h-3.5 w-full max-w-5xl">
            <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-white/15" />

            <div
              className="absolute top-1/2 left-0 h-[3px] -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,#22C55E_0%,#EAB308_45%,#FE751F_80%,#EF4444_100%)] transition-[width] duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />

            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === index}
                className="absolute top-0 h-full w-8 -translate-x-1/2"
                style={{
                  left: `${((i + 1) / testimonials.length) * 100}%`,
                }}
              >
                {i === index ? (
                  <span className="absolute top-1/2 left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FE751F] bg-[#1A0F08] shadow-[0_0_10px_rgba(254,117,31,0.8)]" />
                ) : (
                  <span className="absolute top-1/2 left-1/2 h-[9px] w-px -translate-x-1/2 -translate-y-1/2 bg-white/25" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

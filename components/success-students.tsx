"use client"

import { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import { Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { ScrollReveal } from "@/components/scroll-reveal"
import {
  TABS,
  STUDENT_DATA,
  CTA_DATA,
  BADGE_TEXT,
  HEADING_MAIN,
  HEADING_GRADIENT,
  SUBTITLE,
} from "@/lib/success-students-data"

export default function SuccessStudents() {
  const [activeTab, setActiveTab] = useState("mbbs")
  const [slide, setSlide] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(1)
  const [paused, setPaused] = useState(false)
  const activeData = STUDENT_DATA.find((data) => data.id === activeTab)

  // Every image for this course — main portrait + all secondary photos — becomes its own card.
  const slides = useMemo(
    () => (activeData ? [activeData.imageGrid.main, ...activeData.imageGrid.secondary] : []),
    [activeData]
  )

  const maxIndex = Math.max(0, slides.length - cardsPerView)

  // How many cards fit side by side at the current viewport width.
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) setCardsPerView(3)
      else if (window.innerWidth >= 640) setCardsPerView(2)
      else setCardsPerView(1)
    }
    updateCardsPerView()
    window.addEventListener("resize", updateCardsPerView)
    return () => window.removeEventListener("resize", updateCardsPerView)
  }, [])

  // Jump back to the first card whenever the course tab changes.
  useEffect(() => {
    setSlide(0)
  }, [activeTab])

  // Auto-rotate — advances one card at a time, loops, pauses on hover.
  useEffect(() => {
    if (paused || slides.length <= cardsPerView) return
    const timer = setInterval(() => {
      setSlide((s) => (s >= maxIndex ? 0 : s + 1))
    }, 3200)
    return () => clearInterval(timer)
  }, [paused, maxIndex, slides.length, cardsPerView])

  const goTo = (index: number) => setSlide(Math.min(Math.max(index, 0), maxIndex))

  return (
    <section className="py-16 md:py-28 bg-[#FAFAF8]">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {/* ===== HEADER ===== */}
        <ScrollReveal className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#F3534C]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3534C]">
              {BADGE_TEXT}
            </span>
            <span className="h-px w-6 bg-[#F3534C]" />
          </div>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-[3.4rem] tracking-tight text-[#0A1F44]">
            {HEADING_MAIN} <em className="italic text-[#F3534C] not-italic font-serif">{HEADING_GRADIENT}</em>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-[15px] leading-relaxed text-[#5B6472]">
            {SUBTITLE}
          </p>
        </ScrollReveal>

        {/* ===== TAB NAV — underline style, not pills ===== */}
        <ScrollReveal className="mb-10 md:mb-14">
          <div className="flex justify-center">
            <div className="flex items-center gap-1 border-b border-[#0A1F44]/10 overflow-x-auto">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative px-4 md:px-6 py-3 text-sm md:text-[15px] font-medium whitespace-nowrap transition-colors duration-300",
                    activeTab === tab.id ? "text-[#0A1F44]" : "text-[#5B6472] hover:text-[#0A1F44]"
                  )}
                >
                  {tab.label}
                  <span
                    className={cn(
                      "absolute left-0 right-0 -bottom-px h-[2px] transition-all duration-300 ease-out",
                      activeTab === tab.id ? "bg-[#F3534C] opacity-100" : "opacity-0"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* ===== ACTIVE RECORD ===== */}
        {activeData && (
          <div
            key={activeData.id}
            className="rounded-[28px] bg-white border border-[#0A1F44]/8 shadow-[0_20px_60px_-30px_rgba(10,31,68,0.25)] overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-500"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-6 pt-6 md:px-9 md:pt-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A1F44]/5">
                <activeData.icon className="h-5 w-5 text-[#0A1F44]" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="font-serif text-2xl md:text-[1.7rem] text-[#0A1F44] leading-tight">
                  {activeData.title}
                </h3>
                <p className="text-sm text-[#5B6472]">{activeData.subtitle}</p>
              </div>
            </div>

            {/* Card carousel — one card per image, auto-rotating */}
            <div
              className="mt-6 px-6 md:px-9"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="relative">
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-700 ease-out"
                    style={{ transform: `translateX(-${slide * (100 / cardsPerView)}%)` }}
                  >
                    {slides.map((img, index) => (
                      <div
                        key={img.src}
                        className="shrink-0 px-2"
                        style={{ width: `${100 / cardsPerView}%` }}
                      >
                        <div className="rounded-2xl overflow-hidden bg-white ring-1 ring-[#0A1F44]/8 shadow-[0_10px_30px_-18px_rgba(10,31,68,0.25)]">
                          <div className="relative aspect-[4/5] bg-[#0A1F44]/[0.03]">
                            <Image
                              src={img.src}
                              alt={img.alt}
                              fill
                              className="object-contain"
                              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                              priority={index === 0}
                            />
                          </div>
                          <div className="px-4 py-3 text-center border-t border-[#0A1F44]/8">
                            <p className="font-serif text-[15px] text-[#0A1F44] truncate">{img.name}</p>
                            <p className="mt-0.5 text-[11px] uppercase tracking-wide text-[#5B6472] truncate">
                              {img.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Prev / next controls — centered on the card row itself */}
                {slides.length > cardsPerView && (
                  <>
                    <button
                      aria-label="Previous"
                      onClick={() => goTo(slide - 1)}
                      className="absolute left-1 md:left-2 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0A1F44] shadow-md ring-1 ring-[#0A1F44]/10 transition-transform hover:scale-105"
                    >
                      <ChevronLeft className="h-4.5 w-4.5" />
                    </button>
                    <button
                      aria-label="Next"
                      onClick={() => goTo(slide + 1)}
                      className="absolute right-1 md:right-2 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0A1F44] shadow-md ring-1 ring-[#0A1F44]/10 transition-transform hover:scale-105"
                    >
                      <ChevronRight className="h-4.5 w-4.5" />
                    </button>
                  </>
                )}
              </div>

              {/* Dot indicators — one per scroll position */}
              {slides.length > cardsPerView && (
                <div className="mt-5 flex justify-center gap-1.5">
                  {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                    <button
                      key={index}
                      aria-label={`Go to position ${index + 1}`}
                      onClick={() => goTo(index)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        index === slide ? "w-6 bg-[#F3534C]" : "w-1.5 bg-[#0A1F44]/15 hover:bg-[#0A1F44]/30"
                      )}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="px-6 pb-7 pt-6 md:px-9 md:pb-9 text-center">
              <button className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0A1F44] transition-colors hover:text-[#F3534C]">
                {activeData.buttonText.replace(" →", "")}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        )}

        {/* ===== BOTTOM CTA ===== */}
        <ScrollReveal delay={100} className="mt-14 md:mt-20">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0A1F44] px-6 py-10 md:px-12 md:py-14 text-white">
            <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#F3534C]/10 blur-3xl" />

            <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <Quote className="h-8 w-8 flex-shrink-0 text-[#F3534C]/70" strokeWidth={1.5} />

              <div className="flex-1 text-center md:text-left">
                <p className="font-serif text-xl md:text-2xl leading-snug">
                  {CTA_DATA.title}
                </p>
                <p className="mt-2 text-sm text-white/60">{CTA_DATA.subtitle}</p>
              </div>

              <button className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3 bg-white text-[#0A1F44] rounded-full font-semibold text-sm transition-all duration-300 hover:bg-[#F3534C] hover:text-white">
                {CTA_DATA.buttonText}
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
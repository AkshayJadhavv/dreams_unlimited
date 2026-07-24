"use client"

import { useState } from "react"
import Image from "next/image"
import { Quote } from "lucide-react"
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
  THEME_COLORS,
} from "@/lib/success-students-data"

export default function SuccessStudents() {
  const [activeTab, setActiveTab] = useState("mbbs")

  // Get the active student data
  const activeData = STUDENT_DATA.find((data) => data.id === activeTab)

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* ===== HEADER ===== */}
        <ScrollReveal className="text-center mb-10 md:mb-12">
          <span className="inline-block text-sm font-semibold uppercase tracking-wide text-[#f3534c]">
            {BADGE_TEXT}
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
            <span className="text-[#001e45]">{HEADING_MAIN} </span>
            <span className="bg-gradient-to-r from-[#f3534c] to-[#ff8a7a] bg-clip-text text-transparent">
              {HEADING_GRADIENT}
            </span>
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-gray-600">
            {SUBTITLE}
          </p>
        </ScrollReveal>

        {/* ===== TABS ===== */}
        <ScrollReveal className="mb-10 md:mb-12">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-6 md:px-8 py-2.5 md:py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300",
                  activeTab === tab.id
                    ? "bg-[#001e45] text-white shadow-lg shadow-[#001e45]/25 scale-105"
                    : "bg-white text-[#001e45] border-2 border-[#001e45]/20 hover:border-[#001e45]/50 hover:scale-105 hover:shadow-md"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* ===== SINGLE ACTIVE CARD ===== */}
        <div className="grid grid-cols-1 gap-6">
          {activeData && (
            <div
              key={activeData.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
            >
              {/* Card Header */}
              <div className="p-4 md:p-5 pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#001e45]/5">
                    <activeData.icon className="h-5 w-5 text-[#001e45]" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-[#001e45]">{activeData.title}</h3>
                    <p className="text-sm text-gray-600">{activeData.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Image Grid - Auto resizing based on images */}
              <div className="px-4 md:px-5">
                <div className="grid grid-cols-3 gap-2">
                  {/* Main Image - 2/3 width */}
                  <div className="col-span-2 relative rounded-xl overflow-hidden">
                    <Image
                      src={activeData.imageGrid.main.src}
                      alt={activeData.imageGrid.main.alt}
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 33vw"
                      priority
                    />
                  </div>

                  {/* Secondary Images - 1/3 width, stacked */}
                  <div className="col-span-1 grid grid-rows-2 gap-2">
                    {activeData.imageGrid.secondary.map((img, index) => (
                      <div key={index} className="relative rounded-xl overflow-hidden">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={400}
                          height={300}
                          className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                          sizes="(max-width: 768px) 25vw, 16vw"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Statistics */}
              <div className="px-4 md:px-5 pt-3 pb-2">
                <div className={cn("grid grid-cols-4 gap-2 p-4 rounded-xl", THEME_COLORS[activeData.themeColor as keyof typeof THEME_COLORS].statsBg)}>
                  {activeData.stats.map((stat, index) => {
                    const theme = THEME_COLORS[activeData.themeColor as keyof typeof THEME_COLORS]
                    return (
                      <div key={index} className="text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <stat.icon className={cn("h-4 w-4", theme.statsText)} />
                          <span className={cn("text-lg md:text-xl font-extrabold", theme.statsText)}>
                            {stat.value}{stat.suffix || ""}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider mt-0.5">
                          {stat.label}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Button */}
              <div className="px-4 md:px-5 pb-4 md:pb-5">
                <button
                  className={cn(
                    "w-full py-2.5 md:py-3 rounded-xl font-semibold text-sm text-white transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",
                    THEME_COLORS[activeData.themeColor as keyof typeof THEME_COLORS].bg,
                    THEME_COLORS[activeData.themeColor as keyof typeof THEME_COLORS].hover
                  )}
                >
                  {activeData.buttonText}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ===== BOTTOM CTA ===== */}
        <ScrollReveal delay={100} className="mt-12 md:mt-16">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#001e45] to-[#002a6b] p-6 md:p-8 lg:p-10 text-white shadow-2xl">
            {/* Decorative elements */}
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#f3534c]/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-[#ff8a7a]/10 blur-3xl" />

            <div className="relative flex flex-col md:flex-row items-center gap-6 md:gap-8">
              {/* Left: Quote Icon + Text */}
              <div className="flex-shrink-0">
                <div className="flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-[#f3534c]/20 backdrop-blur-sm border border-white/10">
                  <Quote className="h-6 w-6 md:h-7 md:w-7 text-[#ff8a7a]" />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <p className="text-base md:text-lg font-semibold leading-relaxed">
                  &ldquo;{CTA_DATA.title}&rdquo;
                </p>
                <p className="text-sm text-white/80 mt-1">{CTA_DATA.subtitle}</p>
              </div>

              {/* Right: Button */}
              <div className="flex-shrink-0">
                <button className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-3.5 bg-white text-[#001e45] rounded-full font-semibold text-sm md:text-base shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 hover:bg-gray-50">
                  {CTA_DATA.buttonText}
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
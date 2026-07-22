"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { ArrowRight, Phone, ShieldCheck, Stethoscope, Volume2, VolumeX } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function HeroSection() {
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section id="home" className="relative overflow-hidden bg-light-blue">
      {/* soft decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-brand-green/10 blur-2xl"
      />

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-24 lg:px-8">
        <ScrollReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/20 bg-background px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
            <ShieldCheck className="h-4 w-4 text-secondary" aria-hidden="true" />
            Trusted Education Guidance Since 2021
          </span>

          <h1 className="mt-5 text-pretty text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
            Your Dream Medical Career Starts With{" "}
            <span className="text-primary">The Right Guidance.</span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Personalised guidance for students and parents exploring medical education, NEET
            counselling and admission opportunities across India and abroad.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-blue-dark"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Get Free Counselling
            </a>
            <a
              href="#courses"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-accent"
            >
              Explore Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {[
              { label: "Medical Education", icon: Stethoscope },
              { label: "NEET Guidance" },
              { label: "Student & Parent Support" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
                <dt className="text-sm font-medium text-foreground/80">{item.label}</dt>
              </div>
            ))}
          </dl>
        </ScrollReveal>

        <ScrollReveal delay={120} className="relative">
          <div className="relative mx-auto max-w-sm lg:max-w-md">
            {/* Reduced max-width from max-w-md to max-w-sm on mobile, max-w-md on desktop */}
            <div className="relative overflow-hidden rounded-3xl border border-background bg-background shadow-xl">
              <video
                ref={videoRef}
                src="/videos/hero-counselling.mp4"
                poster="/images/hero-counselling-poster.jpg"
                width={600}
                height={600}
                className="h-full w-full object-cover aspect-square"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                <p className="p-4 text-center text-muted-foreground">
                  Your browser doesn't support the video.
                  <a href="/videos/hero-counselling.mp4" className="text-primary underline">
                    Download it here
                  </a>
                </p>
              </video>

              {/* Mute/Unmute Button */}
              <button
                onClick={toggleMute}
                className="absolute bottom-3 right-3 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/80 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Smaller floating badge */}
            <div className="absolute -bottom-4 -left-3 hidden items-center gap-2 rounded-xl border border-border bg-background p-3 shadow-lg sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-light-green text-secondary">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-bold text-foreground">NEET Admission</p>
                <p className="text-[10px] text-muted-foreground">Counselling Guidance</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
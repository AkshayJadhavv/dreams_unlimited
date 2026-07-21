"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

// Editable placeholder testimonials — replace with real student/parent feedback later.
const TESTIMONIALS = [
  {
    quote:
      "Dreams Unlimited helped us understand the admission process clearly and gave us confidence while making an important decision for our child's future.",
    person: "Parent",
    detail: "MBBS Aspirant",
    branch: "Baramati",
  },
  {
    quote:
      "The counselling was friendly and easy to understand. They guided me through course options and the steps I needed to take next.",
    person: "Student",
    detail: "BDS Aspirant",
    branch: "Satara",
  },
  {
    quote:
      "As parents, we felt supported throughout. Every question was answered patiently and the guidance was very clear.",
    person: "Parent",
    detail: "BAMS Aspirant",
    branch: "Daund",
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)
  const total = TESTIMONIALS.length

  const go = (dir: number) => setActive((prev) => (prev + dir + total) % total)
  const current = TESTIMONIALS[active]

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <span className="text-sm font-semibold uppercase tracking-wide text-secondary">
          Testimonials
        </span>
        <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Every Dream Has a Journey.
        </h2>

        <div className="relative mt-10 rounded-3xl border border-border bg-light-blue/50 p-8 shadow-sm sm:p-12">
          <Quote className="mx-auto h-10 w-10 text-primary/30" aria-hidden="true" />
          <blockquote className="mt-5 text-pretty text-lg font-medium leading-relaxed text-foreground sm:text-xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <div className="mt-6">
            <p className="text-base font-bold text-primary">{current.person}</p>
            <p className="text-sm text-muted-foreground">
              {current.detail} · {current.branch} Branch
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:bg-accent"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex gap-2" role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === active ? "w-6 bg-primary" : "w-2.5 bg-border"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:bg-accent"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}

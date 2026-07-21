"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { PHONE_DISPLAY } from "@/lib/site"

const FAQS = [
  {
    q: "What courses do you provide guidance for?",
    a: "We provide guidance for medical education courses including MBBS, BDS, BAMS, BHMS and BPT, helping you choose a pathway that suits your academic background and goals.",
  },
  {
    q: "Do you provide NEET counselling guidance?",
    a: "Yes. We help students and parents understand the NEET counselling process, required documents and important admission steps.",
  },
  {
    q: "Do you provide admission guidance in India?",
    a: "Yes. We guide students in exploring course options, college choices and admission processes across India.",
  },
  {
    q: "Do you provide guidance for studying abroad?",
    a: "Yes. We provide guidance for international medical education opportunities, including course selection, university guidance and application support.",
  },
  {
    q: "Can parents participate in counselling?",
    a: "Absolutely. We encourage parents to participate so families can make informed education decisions together with confidence.",
  },
  {
    q: "What documents are required for NEET counselling?",
    a: "Requirements include basic, educational, identity, category and special category documents. You can view the full categorised checklist in our NEET Counselling section, and requirements may vary by authority and category.",
  },
  {
    q: "How can I contact Dreams Unlimited?",
    a: `You can call or WhatsApp us at ${PHONE_DISPLAY}, submit the counselling enquiry form on this website, or visit your nearest branch.`,
  },
  {
    q: "Which branch is nearest to me?",
    a: "We have our main branch in Baramati along with branches in Satara, Daund and one more location. Select the branch closest to you in the enquiry form and our team will connect with you.",
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-very-light-blue py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">FAQ</span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-foreground">{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 flex-shrink-0 text-primary transition-transform duration-300",
                      isOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

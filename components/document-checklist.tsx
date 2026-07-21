"use client"

import { useState } from "react"
import {
  AlertCircle,
  BadgeCheck,
  ChevronDown,
  FileText,
  GraduationCap,
  Shield,
  UserCheck,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { WHATSAPP_URL } from "@/lib/site"

const CATEGORIES = [
  {
    id: "basic",
    title: "Basic Documents",
    icon: FileText,
    items: [
      "APAAR ID (If Applicable)",
      "NEET UG Admit Card",
      "NEET UG Score Card",
      "Online Application Form / Registration Form",
      "NEET UG Exam Application Form / Confirmation Page",
      "Selection Letter (After College Allotment)",
    ],
  },
  {
    id: "educational",
    title: "Educational Documents",
    icon: GraduationCap,
    items: [
      "SSC Passing Certificate / 10th Marksheet",
      "HSC Mark Sheet",
      "HSC Transfer Certificate / Leaving Certificate",
      "HSC Migration Certificate (For Deemed Universities / Other State)",
    ],
  },
  {
    id: "identity",
    title: "Identity & Personal Documents",
    icon: UserCheck,
    items: [
      "Candidate's Passport Size Photographs With White Background",
      "Nationality Certificate",
      "Domicile Certificate",
      "Aadhaar Card Xerox Copy of Candidate",
      "Aadhaar Card Xerox Copy of Parent / Guardian",
      "Character Certificate",
    ],
  },
  {
    id: "category",
    title: "Category & Reservation Documents",
    icon: BadgeCheck,
    items: [
      "Caste Certificate (If Applicable)",
      "Caste Validity Certificate (If Applicable)",
      "Non-Creamy Layer Certificate (If Applicable)",
      "EWS Certificate (If Applicable)",
      "Self-Declaration Gap Certificate (If Applicable)",
      "Hilly Area Certificate (If Applicable)",
      "Income Certificate (If Applicable)",
      "Jain / Muslim Minority Certificate / Affidavit",
      "Orphan Certificate (If Applicable)",
    ],
  },
  {
    id: "special",
    title: "Special Category Documents",
    icon: Shield,
    items: [
      "Defence Certificate D1/D2/D3 (If Applicable)",
      "7/4 / 8A Reservation Certificate for Central Government Employees",
      "Medical Fitness Certificate",
      "Any Proof Showing Candidate's SSC and/or HSC from Hilly Village or Taluka of Parents' Domicile",
      "Domicile Certificate of Candidate's Father",
    ],
  },
]

export function DocumentChecklist() {
  const [open, setOpen] = useState<string | null>("basic")

  return (
    <section id="neet-counselling" className="bg-light-green py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">
            NEET Counselling
          </span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold leading-snug tracking-tight text-foreground sm:text-4xl">
          Documents Required for Counselling
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Prepare the important documents required for your NEET counselling and admission process.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {CATEGORIES.map((cat) => {
            const isOpen = open === cat.id
            return (
              <div
                key={cat.id}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : cat.id)}
                  className="flex w-full items-center gap-3 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                    <cat.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-base font-bold text-foreground">{cat.title}</span>
                  <span className="hidden text-xs font-medium text-muted-foreground sm:inline">
                    {cat.items.length} documents
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform duration-300",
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
                    <ul className="space-y-2.5 border-t border-border px-5 py-4">
                      {cat.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <BadgeCheck
                            className="mt-0.5 h-4 w-4 flex-shrink-0 text-secondary"
                            aria-hidden="true"
                          />
                          <span className="text-sm leading-relaxed text-foreground/80">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-brand-green/20 bg-card p-6 text-center shadow-sm sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-foreground">Need Help With Your Documents?</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Our counsellors will guide you through every requirement.
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-sm transition-colors hover:bg-brand-green-dark"
          >
            Talk to a Counsellor
          </a>
        </div>

        <p className="mt-6 flex items-start gap-2 rounded-xl bg-background/70 p-4 text-xs leading-relaxed text-muted-foreground">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
          Document requirements may vary depending on the counselling authority, category and
          admission type. Please confirm the latest requirements with our counsellors.
        </p>
      </div>
    </section>
  )
}

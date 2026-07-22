"use client"

import { useState, type FormEvent } from "react"
import { CheckCircle2, Send, Download } from "lucide-react"
import { BRANCHES } from "@/lib/site"

const COURSES = ["MBBS", "BDS", "BAMS", "BHMS", "BPT", "Other"]
const LOCATIONS = ["India", "Abroad", "Not Sure"]

// Google Apps Script Web App URL (deployed from the Baramati/Master spreadsheet)
const SHEET_WEBHOOK_URL = process.env.NEXT_PUBLIC_SHEET_WEBHOOK_URL!

// Path to your brochure PDF inside the /public folder
const BROCHURE_URL = "/brochures/dreams-unlimited-brochure.pdf"

type Errors = {
  studentName?: string
  phone?: string
}

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
const labelClass = "mb-1.5 block text-sm font-semibold text-foreground"

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(false)

  function handleDownloadBrochure() {
    const link = document.createElement("a")
    link.href = BROCHURE_URL
    link.download = "Dreams-Unlimited-Brochure.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const studentName = String(data.get("studentName") || "").trim()
    const phone = String(data.get("phone") || "").trim()

    const nextErrors: Errors = {}
    if (!studentName) nextErrors.studentName = "Please enter the student name."
    const phoneDigits = phone.replace(/\D/g, "")
    if (!phone) {
      nextErrors.phone = "Please enter a mobile number."
    } else if (!/^[6-9]\d{9}$/.test(phoneDigits.replace(/^91/, ""))) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number."
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const payload = {
      studentName,
      parentName: String(data.get("parentName") || ""),
      phone,
      email: String(data.get("email") || ""),
      course: String(data.get("course") || ""),
      location: String(data.get("location") || ""),
      neetScore: String(data.get("neetScore") || ""),
      branch: String(data.get("branch") || ""),
      message: String(data.get("message") || ""),
    }

    setSubmitting(true)
    setSubmitError(false)

    try {
      await fetch(SHEET_WEBHOOK_URL, {
        method: "POST",
        body: JSON.stringify(payload),
      })
      setSubmitted(true)
      form.reset()
    } catch (err) {
      console.error("Failed to submit enquiry:", err)
      setSubmitError(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-brand-green/30 bg-light-green p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-bold text-foreground">Thank you!</h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
          Thank you for contacting Dreams Unlimited! Our counsellor will get in touch with you soon.
        </p>

        <button
          type="button"
          onClick={handleDownloadBrochure}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-blue-dark"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Brochure
        </button>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
        >
          Submit Another Enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="studentName" className={labelClass}>
            Student Name <span className="text-secondary">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="Enter student name"
            className={inputClass}
            aria-invalid={!!errors.studentName}
            aria-describedby={errors.studentName ? "studentName-error" : undefined}
          />
          {errors.studentName && (
            <p id="studentName-error" className="mt-1.5 text-xs font-medium text-destructive">
              {errors.studentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="parentName" className={labelClass}>
            Parent / Guardian Name
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            placeholder="Enter parent or guardian name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number <span className="text-secondary">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="Enter mobile number"
            className={inputClass}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-destructive">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter email address"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="course" className={labelClass}>
            Interested Course
          </label>
          <select id="course" name="course" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select...
            </option>
            {COURSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="location" className={labelClass}>
            Preferred Study Location
          </label>
          <select id="location" name="location" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select...
            </option>
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="neetScore" className={labelClass}>
            NEET Score / Rank
          </label>
          <input
            id="neetScore"
            name="neetScore"
            type="text"
            placeholder="Enter NEET score or rank"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="branch" className={labelClass}>
            Select Your Nearest Branch
          </label>
          <select id="branch" name="branch" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select Branch
            </option>
            {BRANCHES.map((b) => (
              <option key={b.id} value={b.name}>
                {b.isMain ? `${b.name} — Main Branch` : b.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us about your education goals or any questions you have..."
            className={`${inputClass} resize-y`}
          />
        </div>
      </div>

      {submitError && (
        <p className="mt-4 text-sm font-medium text-destructive">
          Something went wrong sending your enquiry. Please try again, or call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {submitting ? "Sending..." : "Request Free Counselling"}
      </button>
    </form>
  )
}
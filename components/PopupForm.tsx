"use client"

import { useState, useEffect, forwardRef, useImperativeHandle } from "react"
import { X, Send, CheckCircle2, Download } from "lucide-react"
import { BRANCHES } from "@/lib/site"

const COURSES = ["MBBS", "BDS", "BAMS", "BHMS", "BPT", "Other"]
const LOCATIONS = ["India", "Abroad", "Not Sure"]

type Errors = {
  studentName?: string
  phone?: string
}

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
const labelClass = "mb-1 block text-sm font-semibold text-foreground"

const TRANSITION_MS = 250
const BROCHURE_URL = "/brochures/dreams-unlimited-brochure.pdf"

// ============================================
// 1. Types for the ref
// ============================================
export interface PopupFormRef {
  openPopup: () => void
  closePopup: () => void
}

// ============================================
// 2. Global reference and functions with safety checks
// ============================================
let globalPopupRef: PopupFormRef | null = null
let pendingOpenCalls: (() => void)[] = []

/**
 * Call this from any component to open the popup form.
 */
export const openPopupForm = () => {
  console.log('🔔 openPopupForm called')

  if (globalPopupRef && typeof globalPopupRef.openPopup === 'function') {
    console.log('✅ Opening popup via ref')
    globalPopupRef.openPopup()
  } else {
    console.warn('⚠️ PopupForm not ready, queuing open request')
    // Store the call for later
    pendingOpenCalls.push(() => {
      if (globalPopupRef && typeof globalPopupRef.openPopup === 'function') {
        globalPopupRef.openPopup()
      }
    })
  }
}

/**
 * Call this from any component to close the popup form.
 */
export const closePopupForm = () => {
  if (globalPopupRef && typeof globalPopupRef.closePopup === 'function') {
    globalPopupRef.closePopup()
  }
}

// ============================================
// 3. The PopupForm component
// ============================================
export const PopupForm = forwardRef<PopupFormRef>((props, ref) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  const SHEET_WEBHOOK_URL = process.env.NEXT_PUBLIC_SHEET_WEBHOOK_URL

  // ============================================
  // 4. Internal functions
  // ============================================
  function openPopup() {
    setIsOpen(true)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsVisible(true))
    })
  }

  function closePopup() {
    setIsVisible(false)
    setTimeout(() => {
      setIsOpen(false)
      setSubmitted(false)
    }, TRANSITION_MS)
  }

  // ============================================
  // 5. Expose methods via ref
  // ============================================
  useImperativeHandle(ref, () => ({
    openPopup: () => {
      console.log('🔓 PopupForm: openPopup called via ref')
      openPopup()
    },
    closePopup: () => {
      console.log('🔒 PopupForm: closePopup called via ref')
      closePopup()
    }
  }))

  // ============================================
  // 6. Register global ref and process pending calls
  // ============================================
  useEffect(() => {
    // Register global ref — use ref.current (the actual imperative handle),
    // not the ref object itself. The ref object is { current: { openPopup, closePopup } };
    // openPopupForm() expects the methods directly on globalPopupRef.
    const current = (ref as React.RefObject<PopupFormRef>)?.current
    globalPopupRef = current ?? null
    console.log('✅ PopupForm: Registered global ref', globalPopupRef)

    // Process any pending open calls
    if (globalPopupRef && pendingOpenCalls.length > 0) {
      console.log(`📋 Processing ${pendingOpenCalls.length} pending calls`)
      pendingOpenCalls.forEach(callback => callback())
      pendingOpenCalls = []
    }

    return () => {
      globalPopupRef = null
      console.log('🧹 PopupForm: Cleaned up')
    }
  })

  // ============================================
  // 7. Auto-open effects
  // ============================================
  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem("hasSeenPopup")
      if (!hasSeenPopup) {
        openPopup()
        sessionStorage.setItem("hasSeenPopup", "true")
      }
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = window.scrollY / document.body.scrollHeight
      if (scrollPercent > 0.5 && !sessionStorage.getItem("hasSeenPopup")) {
        openPopup()
        sessionStorage.setItem("hasSeenPopup", "true")
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Prevent body scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopup()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [isOpen])

  // ============================================
  // 8. Handlers
  // ============================================
  function handleDownloadBrochure() {
    const link = document.createElement("a")
    link.href = BROCHURE_URL
    link.download = "Dreams-Unlimited-Brochure.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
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
      if (!SHEET_WEBHOOK_URL) {
        throw new Error("Webhook URL is not configured")
      }

      const response = await fetch(SHEET_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      setSubmitted(true)
      form.reset()
    } catch (err) {
      console.error("Failed to submit enquiry:", err)
      setSubmitError(true)
    } finally {
      setSubmitting(false)
    }
  }

  // ============================================
  // 9. Render
  // ============================================
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-form-heading"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-250 ease-out"
        style={{ opacity: isVisible ? 1 : 0, transitionDuration: `${TRANSITION_MS}ms` }}
        onClick={closePopup}
      />

      {/* Modal */}
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl bg-background p-6 shadow-2xl transition-all ease-out sm:p-8 [&::-webkit-scrollbar]:hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0) scale(1)" : "translateY(12px) scale(0.96)",
          transitionDuration: `${TRANSITION_MS}ms`,
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {/* Close button */}
        <button
          onClick={closePopup}
          className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Close popup"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-light-green text-secondary">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-bold text-foreground">Thank you!</h3>
            <p className="mt-3 text-muted-foreground">
              Our counsellor will get in touch with you soon.
            </p>

            <button
              type="button"
              onClick={handleDownloadBrochure}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-blue-dark"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Brochure
            </button>

            <button
              type="button"
              onClick={closePopup}
              className="mt-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 text-center">
              <h2 id="popup-form-heading" className="text-2xl font-bold text-foreground">
                🎓 Get Free Counselling
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in your details and our expert will contact you
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-4">
                <div>
                  <label htmlFor="popup-studentName" className={labelClass}>
                    Student Name <span className="text-secondary">*</span>
                  </label>
                  <input
                    id="popup-studentName"
                    name="studentName"
                    type="text"
                    placeholder="Enter student name"
                    className={inputClass}
                    aria-invalid={!!errors.studentName}
                  />
                  {errors.studentName && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.studentName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="popup-parentName" className={labelClass}>
                    Parent / Guardian Name
                  </label>
                  <input
                    id="popup-parentName"
                    name="parentName"
                    type="text"
                    placeholder="Enter parent or guardian name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="popup-phone" className={labelClass}>
                    Phone Number <span className="text-secondary">*</span>
                  </label>
                  <input
                    id="popup-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="Enter mobile number"
                    className={inputClass}
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="popup-email" className={labelClass}>
                    Email Address
                  </label>
                  <input
                    id="popup-email"
                    name="email"
                    type="email"
                    placeholder="Enter email address"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="popup-course" className={labelClass}>
                    Interested Course
                  </label>
                  <select id="popup-course" name="course" defaultValue="" className={inputClass}>
                    <option value="" disabled>Select...</option>
                    {COURSES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="popup-location" className={labelClass}>
                    Preferred Study Location
                  </label>
                  <select id="popup-location" name="location" defaultValue="" className={inputClass}>
                    <option value="" disabled>Select...</option>
                    {LOCATIONS.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="popup-neetScore" className={labelClass}>
                    NEET Score / Rank
                  </label>
                  <input
                    id="popup-neetScore"
                    name="neetScore"
                    type="text"
                    placeholder="Enter NEET score or rank"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="popup-branch" className={labelClass}>
                    Select Your Nearest Branch
                  </label>
                  <select id="popup-branch" name="branch" defaultValue="" className={inputClass}>
                    <option value="" disabled>Select Branch</option>
                    {BRANCHES.map((b) => (
                      <option key={b.id} value={b.name}>
                        {b.isMain ? `${b.name} — Main Branch` : b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="popup-message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="popup-message"
                    name="message"
                    rows={2}
                    placeholder="Tell us about your education goals..."
                    className={`${inputClass} resize-y`}
                  />
                </div>
              </div>

              {submitError && (
                <p className="mt-3 text-sm font-medium text-destructive">
                  Something went wrong. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? "Sending..." : "Request Free Counselling"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
})

PopupForm.displayName = "PopupForm"
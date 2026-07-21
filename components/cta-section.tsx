import { MessageCircle, Phone } from "lucide-react"
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site"

export function CTASection() {
  return (
    <section className="bg-primary py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-balance text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">
          Your Dream. Your Future. Your Next Step.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/85">
          Take the next step towards your medical education journey with the right guidance.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#enquiry"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-primary shadow-sm transition-transform hover:scale-[1.02] sm:w-auto"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Get Free Counselling
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground shadow-sm transition-colors hover:bg-brand-green-dark sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Us
          </a>
        </div>

        <a
          href={`tel:${PHONE_TEL}`}
          className="mt-6 inline-block text-sm font-medium text-primary-foreground/85 transition-colors hover:text-primary-foreground"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
    </section>
  )
}

import { AtSign, MapPin, MessageCircle, Phone } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import {
  BRANCHES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
} from "@/lib/site"

export function ContactSection() {
  const otherBranches = BRANCHES.filter((b) => !b.isMain)

  return (
    <section id="contact" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">Contact</span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Get in Touch With Dreams Unlimited
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <div className="flex h-full flex-col gap-5 rounded-3xl border border-border bg-card p-8 shadow-sm">
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Dreams Unlimited Education Foundation &amp; Consultancy
                </h3>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Main Branch</p>
                  <p className="text-sm text-muted-foreground">Baramati, Maharashtra – 413102</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Other Branches: {otherBranches.map((b) => b.name).join(", ")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Phone</p>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                  <AtSign className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Instagram</p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-blue-dark"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-brand-green-dark"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="flex h-full min-h-[20rem] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="flex items-center gap-2 border-b border-border px-6 py-4">
                <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                <p className="text-sm font-semibold text-foreground">Find Us on the Map</p>
              </div>
              {/* Google Maps placeholder — replace src with the confirmed branch location embed */}
              <div className="flex flex-1 items-center justify-center bg-light-blue p-8 text-center">
                <div>
                  <MapPin className="mx-auto h-10 w-10 text-primary/40" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-foreground">Google Maps Placeholder</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Baramati, Maharashtra – 413102
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Embed the confirmed branch map location here.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

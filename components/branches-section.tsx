import { MapPin, MessageCircle, Phone, Star } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { BRANCHES, PHONE_TEL, WHATSAPP_URL, type Branch } from "@/lib/site"

function BranchCard({ branch }: { branch: Branch }) {
  return (
    <div
      className={`group flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
        branch.isMain ? "border-brand-blue/40 ring-1 ring-brand-blue/20" : "border-border"
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            branch.isMain ? "bg-primary text-primary-foreground" : "bg-light-blue text-primary"
          }`}
        >
          <MapPin className="h-6 w-6" aria-hidden="true" />
        </span>
        {branch.isMain && (
          <span className="inline-flex items-center gap-1 rounded-full bg-light-green px-3 py-1 text-xs font-semibold text-secondary">
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            Main Branch
          </span>
        )}
      </div>

      <h3 className="mt-4 text-xl font-bold text-foreground">{branch.name}</h3>
      <p className="mt-1 text-sm font-medium text-primary">{branch.type}</p>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{branch.address}</p>

      <div className="mt-5 flex flex-col gap-2.5">
        <div className="flex gap-2.5">
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-blue-dark"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-semibold text-secondary transition-colors hover:bg-light-green"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
        <a
          href="#enquiry"
          className="inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-primary transition-colors hover:text-brand-blue-dark"
        >
          {branch.isMain ? "Contact Baramati Branch" : "Select This Branch"}
        </a>
      </div>
    </div>
  )
}

export function BranchesSection() {
  return (
    <section id="branches" className="bg-very-light-blue py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">
            Our Branches
          </span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Find Your Nearest Dreams Unlimited Branch
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Get guidance from a Dreams Unlimited branch near you.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BRANCHES.map((branch, i) => (
            <ScrollReveal key={branch.id} delay={i * 80}>
              <BranchCard branch={branch} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

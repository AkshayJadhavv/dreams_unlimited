import Image from "next/image"
import { ArrowRight, CalendarDays, MapPin, Target } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const FACTS = [
  { icon: CalendarDays, label: "Established", value: "2023" },
  { icon: MapPin, label: "Main Branch", value: "Baramati" },
  { icon: Target, label: "Focus", value: "Medical Education & Admission Guidance" },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-very-light-blue py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <ScrollReveal className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-3xl border border-border shadow-lg">
            <Image
              src="/images/about-guidance.png"
              alt="An education counsellor guiding a student and reviewing documents"
              width={720}
              height={560}
              className="h-full w-full object-cover"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100} className="order-1 lg:order-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">
            About Us
          </span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Your Dreams. Our Guidance.
          </h2>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Dreams Unlimited Education Foundation &amp; Consultancy helps students and parents
              navigate important medical education and admission decisions with confidence.
            </p>
            <p>
              We guide students in exploring suitable courses, understanding admission processes and
              finding the right education opportunities based on their academic background and future
              goals.
            </p>
            <p>
              Based in Baramati, Maharashtra, Dreams Unlimited is committed to supporting students and
              parents through their education journey.
            </p>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {FACTS.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                <fact.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <dt className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-bold text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <a
            href="#enquiry"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground shadow-sm transition-colors hover:bg-brand-green-dark"
          >
            Start Your Education Journey
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}

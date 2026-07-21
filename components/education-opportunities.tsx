import { ArrowRight, Check, Globe2, MapPinned } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const OPPORTUNITIES = [
  {
    icon: MapPinned,
    title: "Study in India",
    description:
      "Explore medical education opportunities across India with guidance for course selection, college options and admission processes.",
    features: [
      "Course Guidance",
      "College Selection Support",
      "Admission Guidance",
      "Documentation Support",
    ],
    cta: "Explore India Opportunities",
    accent: "blue" as const,
  },
  {
    icon: Globe2,
    title: "Study Abroad",
    description:
      "Explore international medical education opportunities with guidance through the admission journey.",
    features: [
      "Course Guidance",
      "University Guidance",
      "Application Support",
      "Documentation Guidance",
    ],
    cta: "Explore Abroad Opportunities",
    accent: "green" as const,
  },
]

export function EducationOpportunities() {
  return (
    <section className="bg-very-light-blue py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">
            Opportunities
          </span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Education Opportunities in India &amp; Abroad
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {OPPORTUNITIES.map((item, i) => {
            const isBlue = item.accent === "blue"
            return (
              <ScrollReveal key={item.title} delay={i * 90}>
                <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                      isBlue ? "bg-light-blue text-primary" : "bg-light-green text-secondary"
                    }`}
                  >
                    <item.icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-2xl font-bold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <span
                          className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                            isBlue ? "bg-light-blue text-primary" : "bg-light-green text-secondary"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-medium text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#enquiry"
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors ${
                      isBlue
                        ? "bg-primary hover:bg-brand-blue-dark"
                        : "bg-secondary hover:bg-brand-green-dark"
                    }`}
                  >
                    {item.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

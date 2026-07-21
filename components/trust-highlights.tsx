import { GraduationCap, Globe2, HeartHandshake, Stethoscope } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: "Student-Focused Guidance",
    text: "Personalised support for every student's education journey.",
  },
  {
    icon: HeartHandshake,
    title: "Parent-Friendly Counselling",
    text: "Clear and transparent guidance for important education decisions.",
  },
  {
    icon: Globe2,
    title: "India & Abroad Opportunities",
    text: "Explore suitable education options based on your goals.",
  },
  {
    icon: Stethoscope,
    title: "NEET Admission Guidance",
    text: "Understand counselling, courses and admission processes.",
  },
]

export function TrustHighlights() {
  return (
    <section className="bg-background">
      <div className="mx-auto -mt-10 grid max-w-[1280px] gap-5 px-4 pb-16 sm:px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {HIGHLIGHTS.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 80}>
            <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-blue text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

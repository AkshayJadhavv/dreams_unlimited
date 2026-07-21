import { Building2, HeartHandshake, MessagesSquare, Sparkles, Stethoscope, Users } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const FEATURES = [
  {
    icon: Sparkles,
    title: "Personalised Guidance",
    text: "Every student's journey is different.",
  },
  {
    icon: Users,
    title: "Student & Parent Support",
    text: "We help families make informed education decisions.",
  },
  {
    icon: Stethoscope,
    title: "Medical Education Focus",
    text: "Our guidance is focused on medical education opportunities.",
  },
  {
    icon: HeartHandshake,
    title: "NEET Counselling Support",
    text: "Get help understanding important counselling steps.",
  },
  {
    icon: Building2,
    title: "Multiple Branches",
    text: "Connect with a Dreams Unlimited branch near you.",
  },
  {
    icon: MessagesSquare,
    title: "Clear & Friendly Guidance",
    text: "We make complex admission processes easier to understand.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">
            Why Choose Us
          </span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Why Choose Dreams Unlimited?
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={(i % 3) * 80}>
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-md">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

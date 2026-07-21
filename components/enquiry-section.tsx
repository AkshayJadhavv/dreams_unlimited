import { ScrollReveal } from "@/components/scroll-reveal"
import { EnquiryForm } from "@/components/enquiry-form"

export function EnquirySection() {
  return (
    <section id="enquiry" className="bg-very-light-blue py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">
            Free Counselling
          </span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Start Your Education Journey Today
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Fill in your details and our counsellor will help you understand your next steps.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100} className="mt-10">
          <EnquiryForm />
        </ScrollReveal>
      </div>
    </section>
  )
}

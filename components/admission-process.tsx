import { ScrollReveal } from "@/components/scroll-reveal"

const STEPS = [
  {
    num: "01",
    title: "Understand Your Goals",
    text: "We understand your academic background, interests and career goals.",
  },
  {
    num: "02",
    title: "Course Selection",
    text: "Explore suitable medical education courses based on your profile.",
  },
  {
    num: "03",
    title: "Explore Opportunities",
    text: "Understand suitable colleges, universities and admission options.",
  },
  {
    num: "04",
    title: "Admission Guidance",
    text: "Get support with important admission steps and documentation.",
  },
  {
    num: "05",
    title: "Move Forward With Confidence",
    text: "Take your next step towards your dream career.",
  },
]

export function AdmissionProcess() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">
            Admission Guidance Process
          </span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            From Dream to Admission — We Guide You Through the Journey
          </h2>
        </ScrollReveal>

        {/* Desktop horizontal timeline */}
        <div className="mt-14 hidden lg:block">
          <div className="relative">
            <div className="absolute left-0 right-0 top-6 h-0.5 bg-border" aria-hidden="true" />
            <ol className="relative grid grid-cols-5 gap-4">
              {STEPS.map((step, i) => (
                <ScrollReveal as="li" key={step.num} delay={i * 100}>
                  <div className="flex flex-col items-center text-center">
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-md">
                      {step.num}
                    </span>
                    <h3 className="mt-5 text-base font-bold text-foreground">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </ol>
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <ol className="mt-12 space-y-6 lg:hidden">
          {STEPS.map((step, i) => (
            <ScrollReveal as="li" key={step.num} delay={i * 60}>
              <div className="relative flex gap-4 pb-2">
                <div className="flex flex-col items-center">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-md">
                    {step.num}
                  </span>
                  {i < STEPS.length - 1 && (
                    <span className="mt-1 w-0.5 flex-1 bg-border" aria-hidden="true" />
                  )}
                </div>
                <div className="pb-4">
                  <h3 className="text-base font-bold text-foreground">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

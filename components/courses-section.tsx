import { ArrowRight, Stethoscope, Smile, Leaf, FlaskConical, Activity, type LucideIcon } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import Link from "next/link"

type Course = {
  code: string
  name: string
  description: string
  icon: LucideIcon
  href: string
}

const COURSES: Course[] = [
  {
    code: "MBBS",
    name: "MBBS",
    description:
      "Build your journey towards becoming a medical professional with proper course and admission guidance.",
    icon: Stethoscope,
    href: "/courses/mbbs",
  },
  {
    code: "BDS",
    name: "BDS",
    description: "Explore opportunities in dental education and understand the admission process.",
    icon: Smile,
    href: "/courses/bds",
  },
  {
    code: "BAMS",
    name: "BAMS",
    description: "Discover opportunities in Ayurvedic medical education.",
    icon: Leaf,
    href: "/courses/bams",
  },
  {
    code: "BHMS",
    name: "BHMS",
    description: "Explore homeopathic medical education opportunities.",
    icon: FlaskConical,
    href: "/courses/bhms",
  },
  {
    code: "BPT",
    name: "BPT",
    description: "Understand opportunities in physiotherapy education and career development.",
    icon: Activity,
    href: "/courses/bpt",
  },
]

function CourseCard({ course }: { course: Course }) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-md">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-blue text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <course.icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-foreground">{course.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{course.description}</p>
      <Link
        href={course.href}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-brand-blue-dark"
      >
        Explore {course.name}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  )
}

export function CoursesSection() {
  return (
    <section id="courses" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-secondary">Courses</span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Explore Your Future in Medical Education
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Explore suitable medical education pathways with the right guidance.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course, i) => (
            <ScrollReveal key={course.code} delay={i * 70}>
              <CourseCard course={course} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
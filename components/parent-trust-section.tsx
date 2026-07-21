import Image from "next/image"
import { HeartHandshake } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { WHATSAPP_URL } from "@/lib/site"

export function ParentTrustSection() {
  return (
    <section className="bg-light-green py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <ScrollReveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-1.5 text-xs font-semibold text-secondary shadow-sm">
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            Parent Trust
          </span>
          <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
            Your Child&apos;s Future Deserves the Right Guidance.
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Choosing the right course and education path is an important decision for every family.
            </p>
            <p>
              Dreams Unlimited helps students and parents understand available opportunities, admission
              requirements and important next steps so they can make informed decisions with
              confidence.
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground shadow-sm transition-colors hover:bg-brand-green-dark"
          >
            Talk to a Counsellor
          </a>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="overflow-hidden rounded-3xl border border-background shadow-lg">
            <Image
              src="/images/parent-student.png"
              alt="A parent and student happily discussing their future with an education counsellor"
              width={720}
              height={560}
              className="h-full w-full object-cover"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

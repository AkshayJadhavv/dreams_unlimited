import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TrustHighlights } from "@/components/trust-highlights"
import { AboutSection } from "@/components/about-section"
import { CoursesSection } from "@/components/courses-section"
import { EducationOpportunities } from "@/components/education-opportunities"
import { AdmissionProcess } from "@/components/admission-process"
import { DocumentChecklist } from "@/components/document-checklist"
import { BranchesSection } from "@/components/branches-section"
import { WhyChooseUs } from "@/components/why-choose-us"
import { ParentTrustSection } from "@/components/parent-trust-section"
import { EnquirySection } from "@/components/enquiry-section"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { CTASection } from "@/components/cta-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import SuccessStudents from "@/components/success-students"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustHighlights />
        <AboutSection />
        <CoursesSection />
        <EducationOpportunities />
        <AdmissionProcess />
        <DocumentChecklist />
        <BranchesSection />
        <WhyChooseUs />
        <ParentTrustSection />
        <SuccessStudents />
        <EnquirySection />
        <Testimonials />
        <FAQ />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

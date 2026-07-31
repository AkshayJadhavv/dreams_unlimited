import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { Fraunces, Inter } from "next/font/google"
import './globals.css'
import PopupFormProvider from "@/components/PopupFormProvider"

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-serif" })
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title:
    'Dreams Unlimited Education Consultancy | NEET & Medical Admission Guidance in Baramati',
  description:
    'Dreams Unlimited Education Foundation & Consultancy provides guidance for MBBS, BDS, BAMS, BHMS, BPT, NEET counselling and medical education opportunities in India and abroad.',
  generator: 'v0.app',
  keywords: [
    'Education Consultancy in Baramati',
    'NEET Counselling Baramati',
    'Medical Admission Consultancy Baramati',
    'MBBS Admission Guidance Baramati',
    'Medical Education Consultancy Maharashtra',
    'MBBS BDS BAMS BHMS Admission Guidance',
  ],
}

export const viewport: Viewport = {
  themeColor: '#1268a8',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light ${jakarta.variable}`}>
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <PopupFormProvider />
      </body>
    </html>
  )
}
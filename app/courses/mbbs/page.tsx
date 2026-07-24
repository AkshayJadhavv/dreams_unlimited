"use client"

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { openPopupForm } from "@/components/PopupForm";

interface WhyChooseItem {
  icon: string;
  line1: string;
  line2: string;
}

interface Country {
  flag: string;
  name: string;
}

// WhatsApp contact — update the number/message here if needed
const WHATSAPP_NUMBER = "919370987043";
const WHATSAPP_MESSAGE = "Hi, I'm interested in MBBS admission guidance. Could you please help me?";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const whyChoose: WhyChooseItem[] = [
  {
    icon: "👥",
    line1: "Respected",
    line2: "Profession",
  },
  {
    icon: "🌐",
    line1: "High Demand",
    line2: "Worldwide",
  },
  {
    icon: "✦",
    line1: "Opportunity to",
    line2: "Specialize",
  },
  {
    icon: "📍",
    line1: "Good Career",
    line2: "Growth",
  },
  {
    icon: "🩺",
    line1: "Work in Hospitals,",
    line2: "Clinics & Research",
  },
  {
    icon: "♡",
    line1: "Serve the",
    line2: "Community",
  },
];

const countries: Country[] = [
  {
    flag: "🇷🇺",
    name: "Russia",
  },
  {
    flag: "🇬🇪",
    name: "Georgia",
  },
  {
    flag: "🇰🇿",
    name: "Kazakhstan",
  },
  {
    flag: "🇺🇿",
    name: "Uzbekistan",
  },
  {
    flag: "🇳🇵",
    name: "Nepal",
  },
  {
    flag: "🇰🇬",
    name: "Kyrgyzstan",
  },
];

// Top Universities data
const topUniversities = [
  {
    name: "Kazan Federal University",
    country: "Russia",
    flag: "🇷🇺",
  },
  {
    name: "Tbilisi State Medical University",
    country: "Georgia",
    flag: "🇬🇪",
  },
  {
    name: "Al-Farabi Kazakh National Medical University",
    country: "Kazakhstan",
    flag: "🇰🇿",
  },
  {
    name: "Samarkand State Medical University",
    country: "Uzbekistan",
    flag: "🇺🇿",
  },
  {
    name: "Kyrgyz Russian Slavic University",
    country: "Kyrgyzstan",
    flag: "🇰🇬",
  },
];

const MBBSPage: React.FC = () => {
  return (
    <div>
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative min-h-[380px] bg-gradient-to-br from-[#001233] via-[#062e5c] to-[#0f4c8c] flex items-center overflow-hidden pt-10 pb-10">
        {/* ambient glow accents */}
        <div className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#f3534c]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-10 h-80 w-80 rounded-full bg-[#0f7ed6]/20 blur-3xl" />

        <div className="w-1/2 pl-[4.5%] z-10">
          <span className="inline-block text-[11px] font-bold tracking-[0.2em] text-[#ff8a7a] uppercase mb-2">
            Medical Admissions Guidance
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-sm">
            Study MBBS
            <span className="block bg-gradient-to-r from-[#ff8a7a] to-[#f3534c] bg-clip-text text-transparent">
              in India & Abroad
            </span>
          </h1>
          <p className="text-white/90 max-w-[520px] leading-relaxed text-sm mt-3">
            Get expert guidance for MBBS admissions in India, Russia,
            Georgia, Kazakhstan and more top destinations.
          </p>
          <p className="text-white/90 max-w-[520px] leading-relaxed text-sm mt-2">
            We make your dream of becoming a doctor come true.
          </p>
          <div className="flex flex-wrap gap-4 mt-5">
            <button
              onClick={openPopupForm}
              className="bg-gradient-to-r from-[#f6534c] to-[#e0443e] text-white px-5 py-3 rounded-lg font-bold shadow-lg shadow-[#f3534c]/30 hover:shadow-xl hover:shadow-[#f3534c]/40 transition-all hover:-translate-y-0.5"
            >
              Apply Now →
            </button>
            <button
              onClick={openPopupForm}
              className="bg-white/5 backdrop-blur-sm border border-white/30 text-white px-5 py-3 rounded-lg font-bold hover:bg-white/15 hover:border-white/50 transition-all hover:-translate-y-0.5"
            >
              Book Counselling 📅
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-lg font-bold shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 hover:bg-[#20bd5a] transition-all hover:-translate-y-0.5"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Right side: illustrated medical graphic filling the blank space */}
        <div className="relative hidden md:flex w-1/2 h-full items-center justify-center pr-[3%] z-10">
          <svg
            viewBox="0 0 420 380"
            className="w-full max-w-[420px] h-auto opacity-95"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* soft ring frame */}
            <circle cx="210" cy="180" r="150" fill="none" stroke="white" strokeOpacity="0.08" strokeWidth="1.5" />
            <circle cx="210" cy="180" r="115" fill="none" stroke="white" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="4 8" />

            {/* dotted orbit accents */}
            <circle cx="210" cy="30" r="4" fill="#ff8a7a" opacity="0.8" />
            <circle cx="365" cy="180" r="3" fill="#ffffff" opacity="0.5" />
            <circle cx="55" cy="180" r="3" fill="#ffffff" opacity="0.4" />
            <circle cx="210" cy="330" r="4" fill="#ff8a7a" opacity="0.6" />

            {/* medical cross badge */}
            <g transform="translate(210,150)">
              <rect x="-46" y="-46" width="92" height="92" rx="24" fill="url(#crossGrad)" opacity="0.95" />
              <rect x="-8" y="-30" width="16" height="60" rx="6" fill="white" />
              <rect x="-30" y="-8" width="60" height="16" rx="6" fill="white" />
            </g>

            {/* pulse / heartbeat line running through the scene */}
            <path
              d="M20 250 H130 L150 200 L175 285 L200 150 L225 250 L250 220 L270 250 H400"
              fill="none"
              stroke="#ff8a7a"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.9"
            />

            {/* small dna-like molecule cluster, bottom-left */}
            <g opacity="0.5" stroke="white" strokeWidth="1.5">
              <line x1="60" y1="300" x2="90" y2="330" />
              <line x1="90" y1="300" x2="60" y2="330" />
              <circle cx="60" cy="300" r="4" fill="#ffffff" stroke="none" />
              <circle cx="90" cy="300" r="4" fill="#ffffff" stroke="none" />
              <circle cx="60" cy="330" r="4" fill="#ffffff" stroke="none" />
              <circle cx="90" cy="330" r="4" fill="#ffffff" stroke="none" />
            </g>

            <defs>
              <linearGradient id="crossGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff8a7a" />
                <stop offset="100%" stopColor="#f3534c" />
              </linearGradient>
            </defs>
          </svg>

          {/* stats badge, now anchored within the illustration instead of floating alone */}
          <div className="absolute bottom-2 right-[6%] bg-[#082d5b]/80 backdrop-blur-md p-5 rounded-xl text-white border border-white/10 shadow-2xl shadow-black/30">
            <div className="flex gap-3 my-3 text-sm">
              <span>🏛️</span> <span>Top Universities</span>
            </div>
            <div className="flex gap-3 my-3 text-sm">
              <span>₹</span> <span>Affordable Fees</span>
            </div>
            <div className="flex gap-3 my-3 text-sm">
              <span>♧</span> <span>Expert Guidance</span>
            </div>
            <div className="flex gap-3 my-3 text-sm">
              <span>🛡️</span> <span>100% Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT IS MBBS ================= */}
      <section className="py-9 px-[4%] flex flex-col md:flex-row gap-10 items-center">
        <div className="w-full md:w-[30%]">
          <div className="relative">
            <div className="absolute -inset-2 rounded-xl bg-gradient-to-br from-[#f3534c]/10 to-[#001e45]/10 blur-lg" />
            <Image
              src="/images/mbbs-stethoscope.jpg"
              alt="Medical stethoscope and study materials"
              width={400}
              height={300}
              className="relative w-full rounded-lg shadow-xl ring-1 ring-black/5"
            />
          </div>
        </div>

        <div className="flex-1">
          <span className="inline-block text-[11px] font-bold tracking-[0.2em] text-[#f04d4d] uppercase mb-1">
            Overview
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-3 text-[#001e45]">What is MBBS?</h2>
          <p className="leading-relaxed text-sm max-w-[750px] text-gray-600">
            MBBS (Bachelor of Medicine and Bachelor of Surgery) is an
            undergraduate medical degree that prepares students to become
            licensed doctors. The program combines classroom learning
            with practical clinical training in hospitals.
          </p>

          <div className="flex flex-col md:flex-row mt-6 gap-4">
            <div className="flex-1 flex gap-4 pr-5 border-r border-gray-200">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f04d4d]/10 text-[#f04d4d] text-2xl">◷</span>
              <div>
                <strong className="text-xs text-[#001e45]">Duration</strong>
                <p className="text-xs mt-1.5 font-medium">5.5 Years</p>
                <small className="text-[10px] text-gray-500">(Including 1 Year Internship)</small>
              </div>
            </div>

            <div className="flex-1 flex gap-4 px-5 border-r border-gray-200">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f04d4d]/10 text-[#f04d4d] text-2xl">🎓</span>
              <div>
                <strong className="text-xs text-[#001e45]">Degree Awarded</strong>
                <p className="text-xs mt-1.5 font-medium">MBBS</p>
                <small className="text-[10px] text-gray-500">Bachelor of Medicine & Bachelor of Surgery</small>
              </div>
            </div>

            <div className="flex-1 flex gap-4 pl-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f04d4d]/10 text-[#f04d4d] text-2xl">📖</span>
              <div>
                <strong className="text-xs text-[#001e45]">Mode of Study</strong>
                <p className="text-xs mt-1.5 font-medium">Full Time</p>
                <small className="text-[10px] text-gray-500">(Classroom + Clinical Training)</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE MBBS ================= */}
      <section className="py-9 px-[4%] bg-gradient-to-b from-[#fafafa] to-white">
        <div className="text-center mb-6">
          <span className="inline-block text-[11px] font-bold tracking-[0.2em] text-[#f04d4d] uppercase mb-1">
            The Career
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#001e45]">Why Choose MBBS?</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {whyChoose.map((item: WhyChooseItem, index: number) => (
            <div
              className="group relative text-center p-4 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all min-h-[115px] bg-white overflow-hidden ring-1 ring-black/5"
              key={index}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#f3534c] to-[#ff8a7a] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <div className="text-3xl text-[#ef4d4d] mb-2">{item.icon}</div>
              <h3 className="text-xs leading-relaxed text-[#001e45] font-medium">{item.line1}</h3>
              <h3 className="text-xs leading-relaxed text-[#001e45] font-medium">{item.line2}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ROW 1: 3 CARDS ================= */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-[4%] pt-9">
        {/* STUDY MBBS INDIA */}
        <div className="p-5 rounded-lg shadow-md hover:shadow-xl transition-shadow bg-white ring-1 ring-black/5 border-t-4 border-[#f3534c]">
          <h2 className="text-xl font-bold mb-3 text-[#001e45]">🇮🇳 Study MBBS in India</h2>
          <p className="text-sm leading-relaxed text-gray-600">
            Choose from top Government, Private and Deemed Universities across India.
          </p>
          
          <div className="mt-3">
            <p className="text-xs font-semibold text-[#001e45] mb-1">Top Government Colleges:</p>
            <ul className="text-xs leading-relaxed text-gray-600 space-y-0.5">
              <li>• AIIMS, Delhi</li>
              <li>• AFMC, Pune</li>
              <li>• MAMC, Delhi</li>
              <li>• Grant Medical College, Mumbai</li>
            </ul>
          </div>

          <div className="mt-2">
            <p className="text-xs font-semibold text-[#001e45] mb-1">Top Private Colleges:</p>
            <ul className="text-xs leading-relaxed text-gray-600 space-y-0.5">
              <li>• CMC, Vellore</li>
              <li>• St. John's, Bangalore</li>
              <li>• Kasturba Medical College, Manipal</li>
            </ul>
          </div>

          <button
            onClick={openPopupForm}
            className="bg-gradient-to-r from-[#f3534c] to-[#e0443e] text-white px-4 py-2 rounded font-bold mt-3 text-sm shadow-md shadow-[#f3534c]/20 hover:shadow-lg hover:shadow-[#f3534c]/30 transition-all w-full"
          >
            View All Colleges →
          </button>
        </div>

        {/* STUDY MBBS ABROAD */}
        <div className="p-5 rounded-lg shadow-md hover:shadow-xl transition-shadow bg-white ring-1 ring-black/5 border-t-4 border-[#0f4c8c]">
          <h2 className="text-xl font-bold mb-3 text-[#001e45]">🌍 Study MBBS Abroad</h2>
          <p className="text-sm leading-relaxed text-gray-600">
            Affordable tuition fees, world-class infrastructure and global exposure.
          </p>

          <div className="mt-3">
            <p className="text-xs font-semibold text-[#001e45] mb-1">Key Benefits:</p>
            <ul className="text-xs leading-relaxed text-gray-600 space-y-0.5">
              <li>✓ Affordable tuition fees</li>
              <li>✓ Globally recognized degrees (WHO, NMC)</li>
              <li>✓ English medium instruction</li>
              <li>✓ International exposure</li>
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-1.5 mt-3">
            {countries.map((country: Country, index: number) => (
              <div
                className="border border-gray-100 text-center p-2 rounded hover:shadow-md hover:border-[#0f4c8c]/20 transition-all bg-gray-50"
                key={index}
              >
                <span className="text-xl">{country.flag}</span>
                <p className="text-[10px]">{country.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TOP UNIVERSITIES */}
        <div className="p-5 rounded-lg shadow-md hover:shadow-xl transition-shadow bg-white ring-1 ring-black/5 border-t-4 border-[#f04d4d]">
          <h2 className="text-xl font-bold mb-3 text-[#001e45]">🏛️ Top Universities (Abroad)</h2>
          <p className="text-sm leading-relaxed text-gray-600">
            Leading medical universities for MBBS abroad.
          </p>

          <div className="mt-3 space-y-2">
            {topUniversities.map((uni, index) => (
              <div key={index} className="flex items-center justify-between text-sm border-b border-gray-100 pb-1.5">
                <span className="font-medium text-gray-700">{uni.name}</span>
                <span className="text-gray-500">{uni.flag}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 text-xs text-gray-500 space-y-0.5">
            <p>🌍 English medium instruction</p>
            <p>🏛️ Degrees recognized by WHO, NMC</p>
          </div>
        </div>
      </section>

      {/* ================= ROW 2: 2 CARDS ================= */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 px-[4%] pt-4 pb-9">
        {/* WHY CHOOSE US - Simplified with 3 points */}
        <div className="p-5 rounded-lg shadow-md hover:shadow-xl transition-shadow bg-white ring-1 ring-black/5">
          <h2 className="text-xl font-bold mb-3 text-[#001e45]">✅ Why Choose Us?</h2>
          
          <div className="grid grid-cols-3 gap-3 mt-2">
            <div className="text-center p-3 bg-gradient-to-b from-gray-50 to-white rounded-lg ring-1 ring-black/5">
              <div className="text-2xl mb-1">🎯</div>
              <p className="text-xs font-semibold text-gray-700">Career Counselling</p>
              <p className="text-[10px] text-gray-500">Personalized guidance</p>
            </div>
            <div className="text-center p-3 bg-gradient-to-b from-gray-50 to-white rounded-lg ring-1 ring-black/5">
              <div className="text-2xl mb-1">📚</div>
              <p className="text-xs font-semibold text-gray-700">University Selection</p>
              <p className="text-[10px] text-gray-500">Best fit for you</p>
            </div>
            <div className="text-center p-3 bg-gradient-to-b from-gray-50 to-white rounded-lg ring-1 ring-black/5">
              <div className="text-2xl mb-1">📄</div>
              <p className="text-xs font-semibold text-gray-700">Admission Support</p>
              <p className="text-[10px] text-gray-500">Documentation & visa</p>
            </div>
          </div>
        </div>

        {/* CTA - START YOUR MBBS JOURNEY */}
        <div className="relative p-5 rounded-lg shadow-xl bg-gradient-to-br from-[#f6534c] to-[#d63a34] text-white text-center flex flex-col justify-center overflow-hidden">
          <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <h2 className="text-xl font-bold relative">
            Start Your MBBS
            <br />
            Journey Today!
          </h2>
          <p className="text-sm leading-relaxed mt-2 relative text-white/90">
            Book a counselling session with our experts
            and find the right medical university for you.
          </p>
          
          <div className="mt-4 space-y-2 relative">
            <button
              onClick={openPopupForm}
              className="w-full py-3 bg-white text-[#111] rounded font-bold shadow-md hover:scale-[1.02] transition-transform text-sm"
            >
              Book Counselling 📅
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white rounded font-bold shadow-md hover:scale-[1.02] transition-transform text-sm"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MBBSPage;
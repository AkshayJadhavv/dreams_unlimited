import {
    Users,
    Building2,
    Globe2,
    Trophy,
    GraduationCap,
    Smile,
    Leaf,
    FlaskConical,
  } from "lucide-react"
  
  export const TABS = [
    { id: "mbbs", label: "MBBS" },
    { id: "bds", label: "BDS" },
    { id: "bams", label: "BAMS" },
    { id: "bhms", label: "BHMS" },
  ]
  
  export const STUDENT_DATA = [
    {
      id: "mbbs",
      title: "MBBS Students",
      subtitle: "Building Tomorrow's Doctors",
      icon: GraduationCap,
      themeColor: "blue",
      imageGrid: {
        main: {
          src: "/students/mbbs/mbbs1.png",
          alt: "MBBS student portrait",
        },
        secondary: [
          {
            src: "/students/mbbs/mbbs2.png",
            alt: "MBBS students in classroom",
          },
          {
            src: "/students/mbbs/mbbs3.jpeg",
            alt: "MBBS students with stethoscope",
          },
        ],
      },
      stats: [
        { icon: Users, value: 850, label: "Students", suffix: "+" },
        { icon: Building2, value: 120, label: "Colleges", suffix: "+" },
        { icon: Globe2, value: 15, label: "States", suffix: "+" },
        { icon: Trophy, value: 95, label: "Success Rate", suffix: "%" },
      ],
      buttonText: "View MBBS Students →",
    },
    {
      id: "bds",
      title: "BDS Students",
      subtitle: "Creating Confident Smiles",
      icon: Smile,
      themeColor: "green",
      imageGrid: {
        main: {
          src: "/students/bds/bds1.png",
          alt: "BDS student portrait",
        },
        secondary: [
          {
            src: "/students/bds/bds2.png",
            alt: "BDS students in dental lab",
          },
          {
            src: "/students/bds/bds3.png",
            alt: "BDS students practicing",
          },
        ],
      },
      stats: [
        { icon: Users, value: 420, label: "Students", suffix: "+" },
        { icon: Building2, value: 85, label: "Colleges", suffix: "+" },
        { icon: Globe2, value: 12, label: "States", suffix: "+" },
        { icon: Trophy, value: 92, label: "Success Rate", suffix: "%" },
      ],
      buttonText: "View BDS Students →",
    },
    {
      id: "bams",
      title: "BAMS Students",
      subtitle: "Embracing Ayurveda, Enriching Lives",
      icon: Leaf,
      themeColor: "orange",
      imageGrid: {
        main: {
          src: "/students/bams/bams1.jpeg",
          alt: "BAMS student portrait",
        },
        secondary: [
          {
            src: "/students/bams/bams2.jpeg",
            alt: "BAMS students studying Ayurveda",
          },
          {
            src: "/students/bams/bams3.jpeg",
            alt: "BAMS students in herbal garden",
          },
        ],
      },
      stats: [
        { icon: Users, value: 300, label: "Students", suffix: "+" },
        { icon: Building2, value: 60, label: "Colleges", suffix: "+" },
        { icon: Globe2, value: 10, label: "States", suffix: "+" },
        { icon: Trophy, value: 90, label: "Success Rate", suffix: "%" },
      ],
      buttonText: "View BAMS Students →",
    },
    {
      id: "bhms",
      title: "BHMS Students",
      subtitle: "Healing with Homeopathy",
      icon: FlaskConical,
      themeColor: "purple",
      imageGrid: {
        main: {
          src: "/students/bhms/bhms1.png",
          alt: "BHMS student portrait",
        },
        secondary: [
          {
            src: "/students/bhms/bhms2.jpeg",
            alt: "BHMS students in homeopathy lab",
          },
          {
            src: "/students/bhms/bhms3.png",
            alt: "BHMS students studying",
          },
        ],
      },
      stats: [
        { icon: Users, value: 380, label: "Students", suffix: "+" },
        { icon: Building2, value: 70, label: "Colleges", suffix: "+" },
        { icon: Globe2, value: 12, label: "States", suffix: "+" },
        { icon: Trophy, value: 88, label: "Success Rate", suffix: "%" },
      ],
      buttonText: "View BHMS Students →",
    },
  ]
  
  export const CTA_DATA = {
    title: "Every student's success is a step towards a healthier tomorrow.",
    subtitle: "We are with you at every step of your journey.",
    buttonText: "Be Our Next Success Story →",
  }
  
  export const BADGE_TEXT = "Our Successes"
  export const HEADING_MAIN = "Our"
  export const HEADING_GRADIENT = "Successful Students"
  export const SUBTITLE = "We are proud of our students who are achieving their dreams and building a successful career in the medical field."
  
  export const THEME_COLORS = {
    blue: {
      bg: "bg-[#001e45]",
      hover: "hover:bg-[#002a6b]",
      text: "text-[#001e45]",
      border: "border-[#001e45]/20",
      hoverBorder: "hover:border-[#001e45]/50",
      shadow: "shadow-[#001e45]/25",
      statsBg: "bg-blue-50",
      statsText: "text-blue-700",
      badgeBg: "bg-blue-50",
      badgeText: "text-blue-700",
    },
    green: {
      bg: "bg-[#059669]",
      hover: "hover:bg-[#047857]",
      text: "text-[#059669]",
      border: "border-[#059669]/20",
      hoverBorder: "hover:border-[#059669]/50",
      shadow: "shadow-[#059669]/25",
      statsBg: "bg-green-50",
      statsText: "text-green-700",
      badgeBg: "bg-green-50",
      badgeText: "text-green-700",
    },
    orange: {
      bg: "bg-[#ea580c]",
      hover: "hover:bg-[#c2410c]",
      text: "text-[#ea580c]",
      border: "border-[#ea580c]/20",
      hoverBorder: "hover:border-[#ea580c]/50",
      shadow: "shadow-[#ea580c]/25",
      statsBg: "bg-orange-50",
      statsText: "text-orange-700",
      badgeBg: "bg-orange-50",
      badgeText: "text-orange-700",
    },
    purple: {
      bg: "bg-[#7c3aed]",
      hover: "hover:bg-[#6d28d9]",
      text: "text-[#7c3aed]",
      border: "border-[#7c3aed]/20",
      hoverBorder: "hover:border-[#7c3aed]/50",
      shadow: "shadow-[#7c3aed]/25",
      statsBg: "bg-purple-50",
      statsText: "text-purple-700",
      badgeBg: "bg-purple-50",
      badgeText: "text-purple-700",
    },
  }
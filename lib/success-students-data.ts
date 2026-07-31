import {
  Users,
  Building2,
  Globe2,
  Trophy,
  GraduationCap,
  Smile,
  Leaf,
  FlaskConical,
  Heart,
} from "lucide-react"

export const TABS = [
  { id: "mbbs", label: "MBBS" },
  { id: "bds", label: "BDS" },
  { id: "bams", label: "BAMS" },
  { id: "bhms", label: "BHMS" },
  { id: "bpth", label: "BPTh" },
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
        src: "/students/mbbs/mbbs1.jpeg",
        alt: "MBBS student portrait",
        name: "Aditi Waghmare",
        description: "GMC Baramati"
      },
      secondary: [
        {
          src: "/students/mbbs/mbbs2.jpeg",
          alt: "MBBS students in classroom",
          name: "Prakruti Kamble",
          description: "GMC Parbhani"
        },
        {
          src: "/students/mbbs/mbbs3.jpeg",
          alt: "MBBS students with stethoscope",
          name: "Anjali Jadhav",
          description: "Creamy Federal University, Russia"
        },
        {
          src: "/students/mbbs/mbbs4.jpeg",
          alt: "MBBS student",
          name: "Abhay Devkate",
          description: "D.Y. Patil Medical College, Kolhapur"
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
        src: "/students/bds/bds1.jpeg",
        alt: "BDS student portrait",
        name: "Vedika Agawane",
        description: "VasantDada Patil Dental Medical College, Sangli"
      },
      secondary: [],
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
        name: "Tanuja",
        description: "Ayurvedic Medical College, Pet Vadgaon"
      },
      secondary: [
        {
          src: "/students/bams/bams2.jpeg",
          alt: "BAMS students studying Ayurveda",
          name: "Rutuja Dnyandeo Shendage",
          description: "Greenfinger Ayurvedic Medical College"
        },
        {
          src: "/students/bams/bams3.jpeg",
          alt: "BAMS students in herbal garden",
          name: "Pranav Kashid",
          description: "Ayurvedic Medical College, Pet Vadgaon"
        },
        {
          src: "/students/bams/bams4.jpeg",
          alt: "BAMS student",
          name: "Bhumika Jadhav",
          description: "Shubhangi Patil Ayurvedic Medical College, Ichalkaranji"
        },
        {
          src: "/students/bams/bams5.jpeg",
          alt: "BAMS student",
          name: "Shubham Ladkat",
          description: "Greenfinger Ayurvedic Medical College, Akluj"
        },
        {
          src: "/students/bams/bams6.jpeg",
          alt: "BAMS student",
          name: "Tanvi Bhosle",
          description: "Swakar Ayurvedic Medical College, Satara"
        },
        {
          src: "/students/bams/bams7.jpeg",
          alt: "BAMS student",
          name: "Karan Ladkat",
          description: "Pradeep Patil Ayurvedic Medical College, Kolhapur"
        },
        {
          src: "/students/bams/bams8.jpeg",
          alt: "BAMS student",
          name: "Harshad Kadam",
          description: "Dharti Ayurvedic Medical College, Parbhani"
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
        src: "/students/bhms/bhms1.jpeg",
        alt: "BHMS student portrait",
        name: "Anushka Santosh Gore",
        description: "Mahalaxmi Homeopathic Medical College, Satara"
      },
      secondary: [
        {
          src: "/students/bhms/bhms2.jpeg",
          alt: "BHMS students in homeopathy lab",
          name: "Swarali Sul",
          description: "Mahalaxmi Homeopathic Medical College, Satara"
        },
        {
          src: "/students/bhms/bhms3.jpeg",
          alt: "BHMS students studying",
          name: "Sonali Waghmode-Patil",
          description: "Ashokrao Mane Homeopathic Medical College, Kolhapur"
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
  {
    id: "bpth",
    title: "BPTh Students",
    subtitle: "Healing Through Movement",
    icon: Heart,
    themeColor: "pink",
    imageGrid: {
      main: {
        src: "/students/bpth/bpth1.jpeg",
        alt: "BPTh student portrait",
        name: "Sanjana Agri",
        description: "D. Patil Physiotherapy College, Pune"
      },
      secondary: [],
    },
    stats: [
      { icon: Users, value: 250, label: "Students", suffix: "+" },
      { icon: Building2, value: 45, label: "Colleges", suffix: "+" },
      { icon: Globe2, value: 8, label: "States", suffix: "+" },
      { icon: Trophy, value: 90, label: "Success Rate", suffix: "%" },
    ],
    buttonText: "View BPTh Students →",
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
  pink: {
    bg: "bg-[#db2777]",
    hover: "hover:bg-[#be185d]",
    text: "text-[#db2777]",
    border: "border-[#db2777]/20",
    hoverBorder: "hover:border-[#db2777]/50",
    shadow: "shadow-[#db2777]/25",
    statsBg: "bg-pink-50",
    statsText: "text-pink-700",
    badgeBg: "bg-pink-50",
    badgeText: "text-pink-700",
  },
}
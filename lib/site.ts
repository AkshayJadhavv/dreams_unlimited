// -----------------------------------------------------------------------------
// Dreams Unlimited Education Foundation & Consultancy — editable site content
// Update the placeholder values below once the client confirms final details.
// -----------------------------------------------------------------------------

export const PHONE_DISPLAY = "+91 9370987043"
export const PHONE_TEL = "+919370987043"
export const WHATSAPP_URL = "https://wa.me/919370987043"
export const INSTAGRAM_HANDLE = "dreamunlimited42@gmail.com"
export const INSTAGRAM_URL = "https://instagram.com/dreamunlimited"

export const BUSINESS_NAME = "Dreams Unlimited Education Foundation & Consultancy"
export const ESTABLISHED = "2021"

export const THIRD_BRANCH_NAME = "[Third Branch Name]"

export type Branch = {
  id: string
  name: string
  type: string
  address: string
  isMain?: boolean
}

export const BRANCHES: Branch[] = [
  {
    id: "baramati",
    name: "Baramati",
    type: "Main Branch",
    address: "Baramati, Maharashtra – 413102",
    isMain: true,
  },
  {
    id: "satara",
    name: "Satara",
    type: "Education Guidance Branch",
    address: "Satara, Maharashtra",
  },
  {
    id: "daund",
    name: "Daund",
    type: "Education Guidance Branch",
    address: "Daund, Maharashtra",
  },
  {
    id: "third-branch",
    name: THIRD_BRANCH_NAME,
    type: "Education Guidance Branch",
    address: "Maharashtra",
  },
]

// ================= NAVIGATION LINKS =================
// These are the main navigation links for the website
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "NEET Counselling", href: "#neet-counselling" },
  { label: "Our Branches", href: "#branches" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
]

// ================= HOME PAGE SECTION IDS =================
// These are used for smooth scrolling on the homepage
export const HOME_SECTIONS = {
  home: "home",
  about: "about",
  courses: "courses",
  neetCounselling: "neet-counselling",
  branches: "branches",
  whyUs: "why-us",
  contact: "contact",
}
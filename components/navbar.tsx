"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Phone, X, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { NAV_LINKS } from "@/lib/site"

// Course options for dropdown
const COURSES = [
  { label: "MBBS", href: "/courses/mbbs" },
  { label: "BDS", href: "/courses/bds" },
  { label: "BAMS", href: "/courses/bams" },
  { label: "BHMS", href: "/courses/bhms" },
  { label: "BPT", href: "/courses/bpt" },
]

// Map nav labels to section IDs for smooth scrolling
const SECTION_MAP: Record<string, string> = {
  "Home": "home",
  "About Us": "about",
  "Courses": "courses",
  "NEET Counselling": "neet-counselling",
  "Our Branches": "branches",
  "Why Choose Us": "why-us",
  "Contact": "contact",
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    setDropdownOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false)
    }, 150)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  // Handle navigation - goes to homepage with hash for sections
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, label: string) => {
    const sectionId = SECTION_MAP[label]
    if (!sectionId) return

    if (isHomePage) {
      // On homepage, smooth scroll to section
      e.preventDefault()
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
    // On other pages, default behavior navigates to "/#section-id"
    setOpen(false)
  }

  // Get the correct href for a nav link
  const getNavHref = (label: string) => {
    const sectionId = SECTION_MAP[label]
    if (!sectionId) return "/"
    
    // Always return "/#section-id" so it navigates to homepage with hash
    return `/#${sectionId}`
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border bg-background transition-shadow",
        scrolled ? "shadow-sm" : "shadow-none",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo - Left */}
        <Link href="/" className="flex flex-shrink-0 items-center gap-2.5" aria-label="Dreams Unlimited home">
          <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-xl">
            <Image
              src="/images/logo.png"
              alt="Dreams Unlimited Logo"
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-base font-extrabold text-primary">Dreams Unlimited</span>
            <span className="text-[11px] font-medium text-muted-foreground">
              Education Foundation &amp; Consultancy
            </span>
          </span>
        </Link>

        {/* Navigation Links - Center */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            if (link.label === "Courses") {
              return (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        dropdownOpen && "rotate-180"
                      )}
                    />
                  </button>
                  
                  {dropdownOpen && (
                    <div className="absolute left-0 top-full mt-1 min-w-[180px] overflow-hidden rounded-lg border border-border bg-background py-1 shadow-lg">
                      {COURSES.map((course) => (
                        <Link
                          key={course.label}
                          href={course.href}
                          onClick={() => {
                            setDropdownOpen(false)
                            setOpen(false)
                          }}
                          className="block px-4 py-2.5 text-sm text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
                        >
                          {course.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              )
            }
            
            const href = getNavHref(link.label)
            
            return (
              <li key={link.href}>
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, link.label)}
                  className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* CTA Button - Right */}
        <div className="hidden lg:flex lg:flex-shrink-0">
          <a
            href={isHomePage ? "#enquiry" : "/#enquiry"}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-blue-dark"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Get Free Counselling
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-t border-border bg-background transition-[max-height] duration-300 ease-in-out lg:hidden",
          open ? "max-h-[40rem]" : "max-h-0 border-t-0",
        )}
      >
        <ul className="flex flex-col gap-1 px-4 py-3">
          {NAV_LINKS.map((link) => {
            if (link.label === "Courses") {
              return (
                <li key={link.href}>
                  <div className="mb-1 text-sm font-medium text-muted-foreground">Courses</div>
                  <div className="ml-2 flex flex-col gap-1 border-l-2 border-border pl-2">
                    {COURSES.map((course) => (
                      <Link
                        key={course.label}
                        href={course.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-md px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
                      >
                        {course.label}
                      </Link>
                    ))}
                  </div>
                </li>
              )
            }
            
            const href = getNavHref(link.label)
            
            return (
              <li key={link.href}>
                <a
                  href={href}
                  onClick={(e) => {
                    handleNavClick(e, link.label)
                    setOpen(false)
                  }}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            )
          })}
          <li className="pt-2">
            <a
              href={isHomePage ? "#enquiry" : "/#enquiry"}
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Get Free Counselling
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
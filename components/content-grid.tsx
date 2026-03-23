"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContentGrid() {
  const [activeSection, setActiveSection] = useState(0)
  const [scrollProgress, setScrollProgress] = useState<number[]>([0, 0, 0])
  const sectionsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionsRef.current) return

      const sections = sectionsRef.current.querySelectorAll(".business-section")
      const newProgress: number[] = []

      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect()
        const sectionTop = rect.top
        const sectionHeight = rect.height

        // Calculate progress (0 = fully in view, 1 = scrolled past)
        const progress = Math.max(0, Math.min(1, -sectionTop / sectionHeight))
        newProgress[index] = progress

        // Determine active section
        if (sectionTop < window.innerHeight / 2 && sectionTop > -sectionHeight / 2) {
          setActiveSection(index)
        }
      })

      setScrollProgress(newProgress)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Initial check

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const businessLines = [
    {
      id: "transport",
      title: "Driving the future of transport with power, and performance",
      ctaText: "Explore Transport",
      ctaLink: "/transport",
      secondaryTitle: "Construction Solutions",
      description:
        "From high-performance coupling systems to specialized construction equipment, our advanced solutions drive the world's most ambitious building projects. We combine engineering excellence, reliability, and innovation to deliver construction professionals trust.",
      bgImage: "/transport-shipping-containers.jpg",
      bgColor: "from-blue-900/60 to-blue-800/60",
      nextSection: "Agriculture",
    },
    {
      id: "agriculture",
      title: "Powering modern farming with smart technology",
      ctaText: "Explore Agriculture",
      ctaLink: "/agriculture",
      secondaryTitle: "Industrial Machinery",
      description:
        "Advanced agricultural machinery and equipment engineered to maximize productivity, sustainability, and efficiency. From bale wrappers to precision farming tools, our solutions empower modern agriculture — helping farmers cultivate smarter, harvest faster, and grow stronger.",
      bgImage: "/agriculture-woman-with-cow.jpg",
      bgColor: "from-amber-900/60 to-amber-800/60",
      nextSection: "Hydraulics",
    },
    {
      id: "hydraulics",
      title: "Precision hydraulics powering modern industry",
      ctaText: "Explore Hydraulics",
      ctaLink: "/hydraulics",
      secondaryTitle: "Infrastructure Development",
      description:
        "High-performance hydraulic systems and components designed for the toughest industrial and mobile applications. Our precision-engineered solutions deliver unmatched power, control, and durability -ensuring smooth performance.",
      bgImage: "/hydraulics-road-construction.jpg",
      bgColor: "from-yellow-900/60 to-yellow-800/60",
      nextSection: "News",
    },
  ]

  return (
    <div ref={sectionsRef} className="relative">
      {businessLines.map((line, index) => {
        const scale = 1 - scrollProgress[index] * 0.05
        const opacity = 1 - scrollProgress[index] * 0.3

        return (
          null
        )
      })}
    </div>
  )
}

"use client"

import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight, Calendar } from "lucide-react"
import { useState } from "react"

export default function NewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const newsArticles = [
    {
      id: 1,
      image: "/blue-jost-truck-with-crane.jpg",
      date: "July 12, 2025",
      title:
        "Excitement right up to the Finish Line: JOST at the Season Finale of the European Truck Racing Championship",
      description:
        "Motorsport fever in France and Spain: With the races in Le Mans (September 20–21) and Jarama (October 4–5), the FIA European Truck Racing Championship reaches its exciting conclusion.",
      link: "#",
    },
    {
      id: 2,
      image: "/industrial-truck-equipment.jpg",
      date: "July 12, 2025",
      title: "JOST and Hyva at NUFAM 2025: Smart Systems and Sustainable Solutions",
      description:
        "From 25 to 28 September 2025, JOST World will present its latest innovations at NUFAM in Karlsruhe. Together with Hyva, which has been part of the JOST Group since 2022, we are showcasing cutting-edge technology.",
      link: "#",
    },
    {
      id: 3,
      image: "/truck-driver-with-tablet-technology.jpg",
      date: "July 12, 2025",
      title: "ROCKINGER Celebrate of Innovation",
      description:
        "ROCKINGER, a global leader in towing hitch technology, is celebrating its 150th anniversary. Since its founding in 1875, the brand has stood for quality and innovation.",
      link: "#",
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % newsArticles.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + newsArticles.length) % newsArticles.length)
  }

  return (
    null
  )
}

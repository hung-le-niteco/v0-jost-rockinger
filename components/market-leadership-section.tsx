"use client"

import { Clock, Globe, Shield, LifeBuoy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function MarketLeadershipSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  const leadershipCards = [
    {
      icon: Clock,
      number: "70+",
      label: "YEARS",
      title: "Heritage of Excellence",
      description: "Seven decades of engineering expertise and innovation in commercial vehicle technology.",
    },
    {
      icon: Globe,
      number: "#1",
      label: "GLOBAL",
      title: "Market Leadership",
      description: "From family company to world's leading supplier of systems for commercial vehicles.",
    },
    {
      icon: Shield,
      number: "100%",
      label: "QUALITY",
      title: "Innovation & Precision",
      description: "Cutting-edge solutions that comply with the highest industry benchmarks and standards.",
    },
    {
      icon: LifeBuoy,
      number: "24/7",
      label: "SUPPORT",
      title: "Comprehensive Service",
      description: "Global service network ensuring continuous support and maintenance excellence worldwide.",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section className="bg-white py-20" ref={sectionRef}>
      <div className="container mx-auto px-6 text-card">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-bold text-gray-900 mb-4 text-balance text-4xl">
            Leading the Industry Worldwide
          </h2>
          <p className="text-gray-600 text-lg">Decades of innovation and excellence in safety-critical systems</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-w-[100rem] mx-auto gap-3">
          {leadershipCards.map((card, index) => {
            const IconComponent = card.icon
            return (
              <div
                key={index}
                className={`bg-white p-8 rounded-lg transition-all duration-700 hover:shadow-xl hover:scale-105 hover:-translate-y-2 px-2.5 py-2.5 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: isVisible ? `${index * 150}ms` : "0ms" }}
              >
                <div className="mb-6">
                  <IconComponent className="text-jost-blue w-10 h-10" strokeWidth={1.5} />
                </div>
                <div className="mb-2">
                  <h3 className="text-5xl font-bold text-gray-900 my-2">{card.number}</h3>
                  <p className="text-sm font-bold tracking-wide text-jost-blue">{card.label}</p>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 mt-4">{card.title}</h4>
                <p className="text-gray-600 leading-relaxed">{card.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

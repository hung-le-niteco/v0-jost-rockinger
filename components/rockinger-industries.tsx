"use client"

import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function RockingerIndustries() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  const industries = [
    {
      title: "Farming",
      description: "Comprehensive agricultural equipment and coupling systems for modern farming operations worldwide.",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=500&fit=crop",
      link: "#farming",
    },
    {
      title: "Harvesting",
      description: "Advanced harvesting equipment and hitch systems designed for efficiency and durability.",
      image: "https://images.unsplash.com/photo-1574518611645-c61a65d2c0de?w=600&h=500&fit=crop",
      link: "#harvesting",
    },
    {
      title: "Forestry",
      description: "Specialized equipment and systems for forestry operations with superior load capacity.",
      image: "https://images.unsplash.com/photo-1488521787991-ed7fe863a62f?w=600&h=500&fit=crop",
      link: "#forestry",
    },
    {
      title: "Transport",
      description: "Reliable coupling and hitch systems for agricultural transport and logistics.",
      image: "https://images.unsplash.com/photo-1503387087107-bc8eb3c33c2f?w=600&h=500&fit=crop",
      link: "#transport",
    },
    {
      title: "Livestock",
      description: "Specialized equipment for livestock handling and management operations.",
      image: "https://images.unsplash.com/photo-1551507014-1e1ae29e62b0?w=600&h=500&fit=crop",
      link: "#livestock",
    },
    {
      title: "Machinery",
      description: "General-purpose machinery and coupling systems for diverse agricultural applications.",
      image: "https://images.unsplash.com/photo-1581092162562-40038f60caf5?w=600&h=500&fit=crop",
      link: "#machinery",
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
    <section className="py-20 bg-gray-50" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-balance">Industries We Serve</h2>
          <p className="text-lg text-gray-600">ROCKINGER solutions for every agricultural application</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-700 hover:shadow-2xl hover:scale-[1.02] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: isVisible ? `${index * 100}ms` : "0ms" }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={industry.image || "/placeholder.svg"}
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />
              </div>

              {/* Content Container */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-jost-orange mb-3">{industry.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm mb-4">{industry.description}</p>
                <Link href={industry.link}>
                  <Button className="w-full bg-jost-orange hover:bg-jost-orange/90 text-white rounded-md transition-all duration-300 group-hover:bg-gray-900">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

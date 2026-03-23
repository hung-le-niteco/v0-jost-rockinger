"use client"

import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function IndustriesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  const industries = [
    {
      title: "Moving Vehicles",
      description:
        "JOST brings a wealth of expertise to commercial vehicle systems, offering cutting-edge solutions that comply with the highest industry benchmarks and standards. Our dedicated team is committed to precision at every stage.",
      image: "/highway-with-blue-commercial-trucks-transport-logi.jpg",
      link: "/industries/transport",
    },
    {
      title: "Farming",
      description:
        "Our agricultural solutions deliver exceptional performance and reliability for farming operations worldwide. From advanced trailer systems to precision hydraulics, we provide innovative equipment that enhances productivity.",
      image: "/red-tractor-in-green-field-agriculture-farming.jpg",
      link: "/industries/agriculture",
    },
    {
      title: "Machinery",
      description:
        "JOST's hydraulic systems represent the pinnacle of engineering excellence, delivering powerful and precise control for demanding applications. We continuously innovate to provide systems that exceed industry standards.",
      image: "/industrial-hydraulic-machinery-equipment-precision.jpg",
      link: "/industries/hydraulics",
    },
    {
      title: "Construction",
      description:
        "Our construction equipment solutions are engineered for durability and reliability in the most demanding environments. From heavy-duty coupling systems to specialized components, we deliver performance that stands the test of time.",
      image: "/construction-site-heavy-machinery-equipment-building.jpg",
      link: "/industries/construction",
    },
    {
      title: "Mining",
      description:
        "JOST provides robust and reliable systems designed for the extreme conditions of mining operations. Our specialized equipment ensures maximum uptime and safety in challenging environments where performance is critical.",
      image: "/mining-operations-heavy-duty-trucks-equipment.jpg",
      link: "/industries/mining",
    },
    {
      title: "Others",
      description:
        "Beyond our core industries, JOST serves diverse sectors with customized solutions tailored to unique requirements. Our engineering expertise and innovative approach enable us to meet specialized needs across multiple applications.",
      image: "/diverse-industrial-applications-specialized-equipment.jpg",
      link: "/industries/others",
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
          <h2 className="font-bold text-gray-900 mb-4 text-balance text-4xl">Industries We Serve</h2>
          <p className="text-gray-600 text-lg">Comprehensive solutions tailored to your industry needs</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-[100rem] mx-auto">
          {industries.map((industry, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-700 hover:shadow-2xl hover:scale-[1.02] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: isVisible ? `${index * 150}ms` : "0ms" }}
            >
              {/* Image Container */}
              <div className="relative h-[600px] overflow-hidden">
                <img
                  src={industry.image || "/placeholder.svg"}
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/80" />
              </div>

              {/* Content Container */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="font-bold text-4xl mb-20">{industry.title}</h3>
                <p className="text-white/90 leading-relaxed text-balance text-sm font-medium mb-36">
                  {industry.description}
                </p>
                <Link href={industry.link}>
                  <Button className="bg-jost-blue hover:bg-jost-blue/90 text-white rounded-md px-6 py-2 transition-all duration-300 group-hover:bg-jost-orange">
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

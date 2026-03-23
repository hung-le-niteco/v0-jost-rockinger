"use client"

import { Shield, Globe, Award, Truck } from "lucide-react"

const highlights = [
  {
    icon: Globe,
    title: "Global Presence",
    description: "Operating in over 60 countries with manufacturing facilities worldwide",
  },
  {
    icon: Shield,
    title: "Quality Assured",
    description: "ISO certified manufacturing with rigorous quality control standards",
  },
  {
    icon: Award,
    title: "Industry Leader",
    description: "70+ years of innovation in commercial vehicle components",
  },
  {
    icon: Truck,
    title: "OEM Partner",
    description: "Trusted supplier to major truck and trailer manufacturers globally",
  },
]

export default function JostBrandOverview() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Powering the World's Transport Industry
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            JOST is a leading global manufacturer and supplier of safety-critical systems for the commercial vehicle
            industry. Our products ensure safe and efficient operations for trucks, trailers, and containers worldwide.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div className="w-14 h-14 bg-jost-blue/10 rounded-xl flex items-center justify-center mb-4">
                <item.icon className="w-7 h-7 text-jost-blue" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import { Zap, Shield, Globe, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function MobilityFutureSection() {
  const features = [
    {
      icon: Zap,
      title: "Smart Systems",
      description: "IoT-enabled solutions for real-time monitoring and predictive maintenance",
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Industry-leading safety standards and certification compliance",
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Worldwide service and support in over 50 countries",
    },
    {
      icon: Award,
      title: "Quality Excellence",
      description: "100% commitment to precision engineering and innovation",
    },
  ]

  return (
    <section className="bg-gradient-to-br from-gray-50 to-white py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-balance md:text-4xl">
            Driving the Future of Mobility
          </h2>
          <p className="text-gray-600 max-w-4xl mx-auto text-base">
            Cutting-edge technology and sustainable solutions for tomorrow&apos;s transportation challenges
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-jost-blue rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* Featured Content Section */}
        <div className="grid lg:grid-cols-2 gap-8 items-center bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Left Column - Content */}
          <div className="p-8 lg:p-12">
            <h3 className="font-bold text-gray-900 mb-6 leading-tight text-3xl">
              Smart Systems for Commercial Vehicles
            </h3>
            <p className="text-gray-600 leading-relaxed text-base mb-12">
              Our intelligent systems combine advanced sensors, real-time data analytics, and predictive algorithms to
              optimize vehicle performance, reduce downtime, and enhance safety across your entire fleet.
            </p>
            <Link href="/technology">
              <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white hover:text-[#101A28] font-bold px-8 py-6 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                Explore Technology
              </Button>
            </Link>
          </div>

          {/* Right Column - Image */}
          <div className="relative h-[400px] lg:h-[500px]">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/AdobeStock_571133854_colorgraded-min-UcSCpqkzFLHJ43SfiuieGYmpvIjoJM.jpg"
              alt="Smart Systems Technology"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/30" />
          </div>
        </div>
      </div>
    </section>
  )
}

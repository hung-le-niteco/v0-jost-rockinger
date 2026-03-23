"use client"

import { Factory, Award, Compass, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function TransportBrandPromo() {
  const brands = [
    {
      name: "JOST",
      tagline: "World Leader in Vehicle Technology",
      description:
        "For over 65 years, JOST has been at the forefront of commercial vehicle innovation, delivering safety-critical systems trusted by leading fleet operators worldwide.",
      logo: "/images/jost-logo-white.png",
      bgColor: "bg-jost-blue",
      icon: Factory,
      image: "/blue-jost-truck-with-crane.jpg",
      stats: [
        { label: "Years of Innovation", value: "65+" },
        { label: "Global Presence", value: "50+" },
        { label: "Market Position", value: "#1" },
      ],
      link: "/brand/jost",
    },
    {
      name: "TRIDEC",
      tagline: "Precision Steering Solutions",
      description:
        "TRIDEC specializes in advanced steering systems for trailers and semi-trailers, providing unmatched maneuverability and safety for complex transport operations.",
      logo: "/images/tridec-logo-white.png",
      bgColor: "bg-jost-blue",
      icon: Compass,
      image: "/industrial-truck-equipment.jpg",
      stats: [
        { label: "Steering Systems", value: "200+" },
        { label: "OEM Partners", value: "40+" },
        { label: "Patents", value: "50+" },
      ],
      link: "/products",
    },
    {
      name: "ROCKINGER",
      tagline: "Premium Coupling Systems",
      description:
        "ROCKINGER combines traditional craftsmanship with modern engineering to deliver industry-leading fifth wheels, king pins, and coupling systems.",
      logo: "/images/rockinger-logo-white.png",
      bgColor: "bg-jost-blue",
      icon: Award,
      image: "/industrial-truck-parts-and-components.jpg",
      stats: [
        { label: "Product Variants", value: "500+" },
        { label: "Countries Served", value: "50+" },
        { label: "Quality Standard", value: "100%" },
      ],
      link: "/products",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Trusted Brands, Proven Performance</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our portfolio of industry-leading brands delivering excellence in commercial vehicle technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand) => (
            <div key={brand.name} className={`${brand.bgColor} rounded-2xl overflow-hidden relative group`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
              </div>

              <div className="relative z-10 p-6 md:p-8">
                {/* Brand Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <brand.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    {brand.logo ? (
                      <div
                        className={`relative h-5 ${brand.name === "JOST" ? "w-16" : brand.name === "TRIDEC" ? "w-20" : "w-28"}`}
                      >
                        <Image
                          src={brand.logo || "/placeholder.svg"}
                          alt={`${brand.name} Logo`}
                          fill
                          className="object-contain object-left"
                        />
                      </div>
                    ) : (
                      <h3 className="text-xl font-bold text-white">{brand.name}</h3>
                    )}
                    <p className="text-white/80 text-xs">{brand.tagline}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/90 text-sm leading-relaxed mb-4 line-clamp-3">{brand.description}</p>

                {/* Featured Image */}
                <div className="relative h-36 rounded-lg overflow-hidden mb-4">
                  <img
                    src={brand.image || "/placeholder.svg"}
                    alt={brand.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {brand.stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-lg font-bold text-white mb-0.5">{stat.value}</div>
                      <div className="text-white/70 text-[10px] leading-tight">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  asChild
                  className="w-full bg-white text-slate-900 hover:bg-white/90 font-semibold group-hover:scale-105 transition-transform text-sm"
                >
                  <a href={brand.link} className="flex items-center justify-center gap-2">
                    Explore {brand.name}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

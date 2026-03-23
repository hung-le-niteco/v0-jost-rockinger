"use client"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Wrench, Gauge } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ProductGridProps {
  category: string
}

export default function ProductGrid({ category }: ProductGridProps) {
  const subCategories = [
    {
      name: "Fifth Wheel Systems",
      description:
        "Heavy-duty fifth wheel couplings designed for the future. Whether heavy-duty or standard applications, long-haul or regional transport, we have a wide range of coupling systems to support the needs of your fleet.",
      detailedDescription:
        "Our fifth wheel couplings are engineered with advanced safety features, exceptional durability, and low-maintenance design. From automatic locking systems to manual variants, JOST coupling systems deliver reliable performance in the most demanding conditions.",
      tags: ["Heavy Duty", "Standard Duty", "Automatic Lock", "Low Maintenance"],
      image: "/jost-fifth-wheel-coupling-3d.png",
      href: "/products/jsk37u-fifth-wheel",
      keyMetrics: [
        { label: "Max Capacity", value: "15,000 kg", icon: Gauge },
        { label: "Safety Rating", value: "Premium", icon: Shield },
      ],
      products: [
        {
          id: 1,
          name: "JSK 37 C Fifth Wheel",
          description: "Heavy-duty fifth wheel coupling for long-haul applications with advanced locking mechanism",
          image: "/jost-fifth-wheel-coupling-3d.png",
          badge: "Best Seller",
          specs: ["37mm king pin", "12,000 kg capacity", "Automatic lock"],
          href: "/products/jsk37u-fifth-wheel",
        },
        {
          id: 6,
          name: "JSK 42 C-Z Fifth Wheel",
          description: "Premium fifth wheel with zero-maintenance design and superior coupling performance",
          image: "/premium-fifth-wheel-coupling.jpg",
          badge: "Premium",
          specs: ["42mm king pin", "15,000 kg capacity", "Zero maintenance"],
          href: null,
        },
      ],
    },
    {
      name: "King Pins",
      description:
        "High-strength king pins designed for maximum durability and safety in demanding conditions. Essential components for secure trailer coupling.",
      detailedDescription:
        "JOST king pins are manufactured from hardened steel with precision engineering to ensure optimal fit and long service life. Available in various diameters and configurations to meet different application requirements.",
      tags: ["Hardened Steel", "Corrosion Resistant", "Multiple Sizes", "High Strength"],
      image: "/king-pin-truck-component.jpg",
      href: null,
      keyMetrics: [
        { label: "Max Diameter", value: "50 mm", icon: Gauge },
        { label: "Material Grade", value: "Hardened", icon: Shield },
      ],
      products: [
        {
          id: 2,
          name: "King Pin KP 50",
          description: "High-strength king pin designed for maximum durability and safety in demanding conditions",
          image: "/king-pin-truck-component.jpg",
          badge: "New",
          specs: ["50mm diameter", "Hardened steel", "Corrosion resistant"],
          href: null,
        },
      ],
    },
    {
      name: "Turntables & Slewing Rings",
      description:
        "Precision-engineered turntables and slewing rings for smooth operation and extended service life in heavy-duty applications.",
      detailedDescription:
        "Our turntables feature high load capacity, low friction design, and minimal maintenance requirements. Ideal for trailers, cranes, and specialized vehicles requiring reliable rotational movement.",
      tags: ["High Load Capacity", "Low Friction", "Precision Engineering", "Long Service Life"],
      image: "/turntable-slewing-ring-industrial.jpg",
      href: null,
      keyMetrics: [
        { label: "Max Diameter", value: "3,500 mm", icon: Gauge },
        { label: "Maintenance", value: "Low", icon: Wrench },
      ],
      products: [
        {
          id: 3,
          name: "Turntable TT 3500",
          description: "Precision-engineered turntable for smooth operation and extended service life",
          image: "/turntable-slewing-ring-industrial.jpg",
          badge: null,
          specs: ["3500mm diameter", "High load capacity", "Low maintenance"],
          href: null,
        },
      ],
    },
    {
      name: "Landing Gear",
      description:
        "Solutions for every stage of trailer operations. Our suite of landing gear systems accommodates the full range of needs and operational priorities with unmatched reliability.",
      detailedDescription:
        "JOST landing gear provides stable support during loading, unloading, and parking operations. Available in manual and automatic variants, our landing gear systems feature high load-bearing capacity, corrosion-resistant materials, and easy maintenance access.",
      tags: ["Manual & Automatic", "High Capacity", "Weather Resistant", "Easy Operation"],
      image: "/landing-gear-truck-trailer.jpg",
      href: null,
      keyMetrics: [
        { label: "Max Capacity", value: "25 tons", icon: Gauge },
        { label: "Operation Type", value: "Manual", icon: Wrench },
      ],
      products: [
        {
          id: 4,
          name: "Landing Gear LG 25",
          description: "Robust landing gear system with easy operation and reliable performance",
          image: "/landing-gear-truck-trailer.jpg",
          badge: "Popular",
          specs: ["25 ton capacity", "Manual operation", "Weather resistant"],
          href: null,
        },
      ],
    },
    {
      name: "Hubodometers & Axle Caps",
      description:
        "Advanced hubodometers for accurate mileage tracking and fleet management. Essential tools for monitoring trailer usage and maintenance scheduling.",
      detailedDescription:
        "Our hubodometer systems provide reliable mileage data for fleet management and maintenance planning. Features include digital displays, tamper-proof design, and easy installation on various axle types.",
      tags: ["Digital Display", "Tamper-Proof", "Easy Installation", "Fleet Management"],
      image: "/hubodometer-axle-cap.jpg",
      href: null,
      keyMetrics: [
        { label: "Display Type", value: "Digital", icon: Gauge },
        { label: "Security", value: "Tamper-Proof", icon: Shield },
      ],
      products: [
        {
          id: 5,
          name: "Hubodometer HD Pro",
          description: "Advanced hubodometer for accurate mileage tracking and fleet management",
          image: "/hubodometer-axle-cap.jpg",
          badge: null,
          specs: ["Digital display", "Easy installation", "Tamper-proof"],
          href: null,
        },
      ],
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-jost-blue mb-6 leading-tight">Our Product Range</h2>
          <p className="text-jost-dark-gray text-lg md:text-xl leading-relaxed">
            Explore our comprehensive range of coupling system components. Each category represents decades of
            engineering excellence and innovation in commercial vehicle technology.
          </p>
        </div>

        <div className="space-y-16">
          {subCategories.map((subCategory, index) => {
            const isEven = index % 2 === 0

            return (
              <div key={index} className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                {/* Image Section */}
                <div
                  className={`relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg ${isEven ? "" : "lg:col-start-2 lg:row-start-1"}`}
                >
                  <Image
                    src={subCategory.image || "/placeholder.svg"}
                    alt={subCategory.name}
                    fill
                    className="object-contain p-8 scale-95 hover:scale-100 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-jost-blue/5 to-transparent pointer-events-none" />
                </div>

                {/* Content Section */}
                <div className={`space-y-6 self-start ${isEven ? "" : "lg:col-start-1 lg:row-start-1"}`}>
                  {/* Label */}
                  <div className="inline-block"></div>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl font-bold text-jost-blue leading-tight">{subCategory.name}</h3>

                  {/* Description */}
                  <p className="text-jost-dark-gray text-lg leading-relaxed">{subCategory.description}</p>

                  {/* Detailed Description */}
                  <p className="text-jost-dark-gray leading-relaxed">{subCategory.detailedDescription}</p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4 py-1">
                    {subCategory.keyMetrics.map((metric, metricIndex) => {
                      const IconComponent = metric.icon
                      return (
                        <div key={metricIndex} className="space-y-2">
                          <div className="flex items-center gap-2 text-jost-blue">
                            <IconComponent className="h-4 w-4" />
                            <span className="text-xs uppercase tracking-wider font-semibold text-jost-gray-2">
                              {metric.label}
                            </span>
                          </div>
                          <p className="text-xl md:text-2xl font-bold text-jost-blue">{metric.value}</p>
                        </div>
                      )
                    })}
                  </div>

                  {/* Tags */}

                  {/* Learn More Button */}
                  <div className="pt-2">
                    {subCategory.href ? (
                      <Link href={subCategory.href}>
                        <Button
                          size="lg"
                          className="bg-jost-blue hover:bg-jost-orange text-white transition-all duration-300 px-6 py-6"
                        >
                          Learn More
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </Link>
                    ) : (
                      <Button
                        size="lg"
                        className="bg-jost-blue hover:bg-jost-orange text-white transition-all duration-300 px-6 py-6"
                        disabled
                      >
                        Learn More
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 text-center space-y-6 py-12 border-t border-gray-200">
          <h3 className="text-2xl md:text-3xl font-bold text-jost-blue">Need Expert Guidance?</h3>
          <p className="text-jost-dark-gray text-lg max-w-2xl mx-auto">
            Our technical specialists are ready to help you choose the right products for your specific application
            requirements.
          </p>
          <Button
            size="lg"
            className="bg-jost-orange hover:bg-jost-blue text-white transition-all duration-300 px-8 py-6 text-lg"
          >
            Contact Our Experts
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}

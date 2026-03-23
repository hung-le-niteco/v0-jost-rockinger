"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    title: "Truck and Trailer",
    description:
      "Complete range of fifth wheel couplings, landing gear, kingpins, and trailer components designed for maximum safety and durability in heavy-duty transport applications.",
    image: "/images/truck-trailer-category.png",
    href: "/category/jost/truck-and-trailer",
    products: ["Fifth Wheel Couplings", "Landing Gear", "Kingpins", "Mounting Plates"],
  },
  {
    title: "Container Equipment",
    description:
      "Innovative container handling solutions including twist locks, bridge fittings, and interchangeable systems for efficient container transport and logistics operations.",
    image: "/images/container-equipment-category.png",
    href: "/category/jost/container-equipment",
    products: ["Twist Locks", "Bridge Fittings", "Container Chassis", "Interchangeable Systems"],
  },
  {
    title: "Axle Systems",
    description:
      "High-performance trailer axle systems engineered for reliability and longevity. Complete solutions including drum and disc brake configurations for all trailer types.",
    image: "/images/axle-systems-category-updated.png",
    href: "/category/jost/axle-systems",
    products: ["Drum Brake Axles", "Disc Brake Axles", "Suspension Systems", "Brake Components"],
  },
]

export default function JostBrandCategories() {
  return (
    <section id="categories" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Product Categories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Explore our comprehensive range of transport coupling systems and components
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{category.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed flex-1">{category.description}</p>

                {/* Product Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {category.products.map((product, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-jost-blue/10 text-jost-blue px-3 py-1 rounded-full font-medium"
                    >
                      {product}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  href={category.href}
                  className="inline-flex items-center justify-center gap-2 bg-jost-blue text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors group/btn"
                >
                  Explore {category.title}
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

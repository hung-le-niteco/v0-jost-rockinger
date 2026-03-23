"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useState, useEffect } from "react"

interface ProductCategoryGridProps {
  brand: string
  category: string
}

const toTitleCase = (str: string) => {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ")
}

const productCategories = [
  {
    title: "Mobile Computers",
    slug: "mobile-computers",
    description: "The largest and fastest growing portable-tech line with an intuitive interface.",
    image: "/industrial-truck-equipment.jpg",
    cta: "Explore Products",
  },
  {
    title: "Printers",
    slug: "printers",
    description: "You don't have time for printer failure. Printers should perform flawlessly, every time.",
    image: "/industrial-truck-parts-and-components.jpg",
    cta: "Explore Products",
  },
  {
    title: "Barcode Scanners",
    slug: "barcode-scanners",
    description: "Scan anything anywhere: what does Zebra's end-user worry about for barcode? It can't environment.",
    image: "/truck-driver-with-tablet-technology.jpg",
    cta: "Explore Products",
  },
  {
    title: "RFID Products",
    slug: "rfid-products",
    description:
      "The long needed potential of compliant and reliable RFID tracking and authentication gives decades of expertise, design thinking and software developed to achieve maximum RFID data clarity.",
    image: "/blue-jost-truck-with-crane.jpg",
    cta: "Explore Products",
  },
  {
    title: "Printing Supplies",
    slug: "printing-supplies",
    description:
      "Zebra barcode, RFID and card supplies have been carefully selected to reach high print quality, durability and real performance.",
    image: "/agricultural-bale-wrapper-machine.jpg",
    cta: "Explore Products",
  },
  {
    title: "Tablets",
    slug: "tablets",
    description:
      "Power your job performance and career aspirations to the highest level with rugged systems from Zebra.",
    image: "/family-with-agricultural-equipment.jpg",
    cta: "Explore Products",
  },
  {
    title: "Machine Vision and Fixed Industrial Scanning",
    slug: "machine-vision-fixed-industrial-scanning",
    description:
      "Zebra's acquisition of MotoX® Imaging expands our powerful vision footprint essential for support better trade recognition and guidance data.",
    image: "/farmers-with-bale-wrapper.jpg",
    cta: "Explore Products",
  },
  {
    title: "Interactive Kiosks",
    slug: "interactive-kiosks",
    description:
      "Intuitive, engaging and smart retail technology helps digital signage-needs from checking prices and stock times in an easy store help.",
    image: "/truck-driver-in-plaid-shirt.jpg",
    cta: "Explore Products",
  },
  {
    title: "Accessories",
    slug: "accessories",
    description:
      "Zebra has a full range of accessories and supplies that on-consistent and affordable accessories from chargers and communication cables to carrying cases and vehicle docks for optimal efficiency and convenience.",
    image: "/business-meeting-corporate-office.jpg",
    cta: "Explore Products",
  },
  {
    title: "Environmental Sensors",
    slug: "environmental-sensors",
    description: "Zebra's cutting-edge portfolio of environmental sensors interrogate major motor viability.",
    image: "/diverse-team-collaboration.png",
    cta: "Explore Products",
  },
  {
    title: "Location Technologies",
    slug: "location-technologies",
    description:
      "Automating visibility in smart location helps organizations better manage and optimize their critical goods, streamline operation and create more efficient operations.",
    image: "/industrial-truck-parts-and-components.jpg",
    cta: "Explore Products",
  },
]

const truckAndTrailerCategories = [
  {
    title: "Fifth Wheel Couplings",
    slug: "fifth-wheel-couplings",
    description:
      "Advanced fifth wheel couplings integrated with intelligent sensor systems and LubeTronic automatic lubrication technology. These smart coupling solutions monitor connection status, detect wear, and ensure optimal lubrication for extended service life and maximum safety. Real-time diagnostics help prevent failures and reduce maintenance costs.",
    image: "/images/fifth-wheel-coupling-product.png",
    cta: "Explore Products",
  },
  {
    title: "Fifth Wheel Couplings And Mounting Plates",
    slug: "fifth-wheel-couplings-mounting-plates",
    description:
      "Complete coupling solutions including high-performance fifth wheels and precision-engineered mounting plates. Our integrated systems ensure perfect alignment, optimal load distribution, and simplified installation. Available in various configurations to match different truck chassis and application requirements.",
    image: "/images/fifth-wheel-mounting-plates.png",
    cta: "Explore Products",
  },
  {
    title: "Dual-Height Fifth Wheel Systems",
    slug: "dual-height-fifth-wheel-systems",
    description:
      "Innovative dual-height fifth wheel systems offering flexibility for mixed fleet operations. Easily adjust coupling height to accommodate different trailer types without compromising safety or performance. Ideal for logistics operations requiring versatility and efficiency.",
    image: "/images/dual-height-fifth-wheel.png",
    cta: "Explore Products",
  },
  {
    title: "Sliders",
    slug: "sliders",
    description:
      "Heavy-duty sliding fifth wheel systems for optimal weight distribution and load management. Precision-engineered mechanisms ensure smooth operation and secure locking in multiple positions. Available in mechanical and air-operated variants for maximum operational flexibility.",
    image: "/images/sliders-fifth-wheel.png",
    cta: "Explore Products",
  },
  {
    title: "King Pins",
    slug: "king-pins",
    description:
      "Premium quality kingpins manufactured to the highest standards for maximum safety and durability. Precision-forged construction ensures optimal strength and fatigue resistance. Available in various sizes and specifications to meet international standards and regional requirements.",
    image: "/images/king-pins-product.png",
    cta: "Explore Products",
  },
  {
    title: "Ball Bearing Turntables And Slewing Rings",
    slug: "ball-bearing-turntables-slewing-rings",
    description:
      "High-capacity ball bearing turntables and slewing rings designed for demanding applications. Engineered for smooth rotation, exceptional load capacity, and long service life. Ideal for special vehicles, trailers, and construction equipment requiring reliable rotational movement.",
    image: "/images/ball-bearing-turntables.png",
    cta: "Explore Products",
  },
  {
    title: "Landing Gear Modul",
    slug: "landing-gear-modul",
    description:
      "Modular landing gear systems offering superior stability and ease of operation. Robust construction with high load capacity and maintenance-free design. Features include corrosion protection, ergonomic operation, and compatibility with various trailer types and configurations.",
    image: "/images/landing-gear-modul.png",
    cta: "Explore Products",
  },
  {
    title: "Hubodometers And Axle Caps",
    slug: "hubodometers-axle-caps",
    description:
      "Precision hubodometers for accurate mileage tracking and axle caps for optimal hub protection. Essential components for fleet management, maintenance scheduling, and regulatory compliance. Durable construction ensures reliable performance in all operating conditions.",
    image: "/images/hubodometers-axle-caps.png",
    cta: "Explore Products",
  },
  {
    title: "Discontinued Products",
    slug: "discontinued-products",
    description:
      "Access information and support for legacy JOST products. We continue to provide spare parts, technical documentation, and service support for discontinued items. Our commitment ensures your existing equipment remains operational and maintains safety standards.",
    image: "/images/discontinued-products.png",
    cta: "Explore Products",
  },
]

// Skeleton Card Component
function SkeletonCard() {
  return (
    <div className="bg-white rounded-lg overflow-hidden flex flex-col animate-pulse">
      {/* Skeleton Image */}
      <div className="relative aspect-square overflow-hidden bg-slate-200">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
      </div>
      {/* Skeleton Content */}
      <div className="flex-1 flex flex-col bg-slate-50 pb-6 pt-4 pl-8 pr-8">
        <div className="h-7 bg-slate-200 rounded w-3/4 mb-5">
          <div className="h-full bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />
        </div>
        <div className="space-y-2 mb-7">
          <div className="h-4 bg-slate-200 rounded w-full" />
          <div className="h-4 bg-slate-200 rounded w-full" />
          <div className="h-4 bg-slate-200 rounded w-5/6" />
          <div className="h-4 bg-slate-200 rounded w-2/3" />
        </div>
        <div className="h-10 bg-slate-200 rounded-full w-40" />
      </div>
    </div>
  )
}

export default function ProductCategoryGrid({ brand, category }: ProductCategoryGridProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [visibleCards, setVisibleCards] = useState<number[]>([])

  const categories =
    brand.toLowerCase() === "jost" && category.toLowerCase() === "truck and trailer"
      ? truckAndTrailerCategories
      : productCategories

  const brandSlug = brand.toLowerCase()
  const categorySlug = category.toLowerCase().replace(/\s+/g, "-")

  // Simulate loading and stagger card animations
  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false)
    }, 800)

    return () => clearTimeout(loadingTimer)
  }, [])

  // Stagger card fade-in animations
  useEffect(() => {
    if (!isLoading) {
      categories.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards((prev) => [...prev, index])
        }, index * 100)
      })
    }
  }, [isLoading, categories])

  return (
    <section className="py-16 bg-card pt-2.5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-14">
          {isLoading
            ? // Skeleton Loading State
              Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={`skeleton-${index}`} />)
            : // Loaded Cards with staggered fade-in
              categories.map((product, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg overflow-hidden transition-all duration-500 flex flex-col group ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden flex items-center justify-center p-6 bg-slate-50 px-0 py-0">
                <div className="relative w-[85%] h-[85%]">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 rounded-lg"
                  />
                </div>
              </div>

              {/* Product Content */}
              <div className="flex-1 flex flex-col bg-slate-50 pb-6 pt-0 pl-8 pr-8">
                <h3 className="font-bold text-slate-900 group-hover:text-jost-blue transition-colors mb-5 mt-0 text-2xl">
                  {toTitleCase(product.title)}
                </h3>
                <p className="text-gray-600 leading-relaxed flex-1 line-clamp-4 text-base mb-7 mr-1.5">
                  {product.description}
                </p>

                {/* CTA Button */}
                <Link
                  href={`/category/${brandSlug}/${categorySlug}/${product.slug}`}
                  className="inline-flex items-center gap-2 px-6 bg-jost-blue text-white font-semibold text-sm hover:bg-blue-700 transition-all group/btn self-start py-2 rounded-full"
                >
                  {product.cta}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

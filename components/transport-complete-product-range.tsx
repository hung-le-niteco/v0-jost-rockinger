"use client"

import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

const brands = [
  {
    name: "JOST",
    logo: "/images/jost-logo-blue.jpg",
    description:
      "Global leader in fifth wheel couplings, landing gear, and trailer components for commercial vehicles.",
    backgroundImage: "/images/jost-transport-fleet-sunset.png",
    categories: [
      {
        title: "Truck and Trailer",
        image: "/images/truck-trailer-category.png",
        description:
          "JOST's history began as a typical post-war success story. In the early 1950s, Neu-Isenburg is home to two real movers and shakers – Hans Breuer and Joseph Steingass.",
        slug: "truck-and-trailer",
      },
      {
        title: "Container equipment",
        image: "/images/container-equipment-category.png",
        description:
          "JOST has enjoyed continuous growth in the container equipment and interchangeable systems sector since 1990. Our decades of experience in the sector have helped us.",
        slug: "container-equipment",
      },
      {
        title: "Axle Systems",
        image: "/images/axle-systems-category-updated.png",
        description:
          "In January 2015, JOST acquired Mercedes-Benz TrailerAxleSystems, making JOST one of Europe's important manufacturers of trailer axles.",
        slug: "axle-systems",
      },
    ],
  },
  {
    name: "Tridec",
    logo: "/images/tridec-logo-blue.jpg",
    description:
      "Leading specialist in advanced steering systems for trailers, dollies, and special transport applications.",
    backgroundImage: "/industrial-truck-equipment.jpg",
    categories: [
      {
        title: "Mechanical Steering Systems",
        image: "/industrial-truck-parts-and-components.jpg",
        description:
          "TRIDEC mechanical steering systems provide precise maneuverability for trailers and semi-trailers. Engineered for reliability and low maintenance in demanding transport operations.",
        slug: "mechanical-steering-systems",
      },
      {
        title: "Hydraulic Steering Systems",
        image: "/truck-driver-with-tablet-technology.jpg",
        description:
          "Advanced hydraulic steering solutions for enhanced trailer control. Our systems deliver smooth, responsive steering for improved safety and driver comfort.",
        slug: "hydraulic-steering-systems",
      },
      {
        title: "Self-Steering Axles",
        image: "/blue-jost-truck-with-crane.jpg",
        description:
          "Innovative self-steering axle technology that reduces tire wear and improves vehicle stability. Ideal for long-haul transport and multi-axle trailer configurations.",
        slug: "self-steering-axles",
      },
    ],
  },
  {
    name: "Rockinger",
    logo: "/images/rockinger-logo-blue.png",
    description:
      "Premium towing hitches and coupling systems for commercial vehicles, trailers, and special applications.",
    backgroundImage: "/images/rockinger-background.png",
    categories: [
      {
        title: "Automatic Towing Hitches",
        image: "/images/commercial-vehicles.png",
        description:
          "ROCKINGER automatic towing hitches provide secure, efficient coupling for commercial transport. Designed for quick connection and release while maintaining the highest safety standards.",
        slug: "automatic-towing-hitches",
      },
      {
        title: "Ball & Jaw Couplings",
        image: "/images/agriculture-forestry.png",
        description:
          "Versatile coupling solutions for various trailer types and applications. Our ball and jaw couplings combine strength, reliability, and ease of use for diverse transport needs.",
        slug: "ball-jaw-couplings",
      },
      {
        title: "Drawbar Eyes",
        image: "/images/drawbars-product.png",
        description:
          "Precision-manufactured drawbar eyes engineered for optimal load distribution and safety. Suitable for a wide range of commercial and industrial towing applications.",
        slug: "drawbar-eyes",
      },
    ],
  },
]

export default function TransportCompleteProductRange() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % brands.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setIsAutoPlaying(false)
    setCurrentSlide((prev) => (prev + 1) % brands.length)
  }

  const prevSlide = () => {
    setIsAutoPlaying(false)
    setCurrentSlide((prev) => (prev - 1 + brands.length) % brands.length)
  }

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false)
    setCurrentSlide(index)
  }

  const currentBrand = brands[currentSlide]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="font-bold text-slate-900 mb-4 text-balance text-4xl">Complete Product Range</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed text-lg">
            Explore our comprehensive catalogue of transport coupling systems, engineered for safety and performance in
            demanding commercial vehicle operations.
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-10">
          {brands.map((brand, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-jost-blue text-white shadow-lg"
                  : "bg-gray-200 text-gray-600 hover:bg-gray-300"
              }`}
              aria-label={`Go to ${brand.name}`}
            >
              <span className="font-semibold">{brand.name}</span>
            </button>
          ))}
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="flex items-center gap-4">
            {/* Left Arrow - Outside carousel */}
            <button
              onClick={prevSlide}
              className="hidden md:flex w-12 h-12 bg-white hover:bg-jost-blue rounded-full shadow-lg items-center justify-center text-jost-blue hover:text-white transition-all hover:scale-110 flex-shrink-0 border border-gray-200"
              aria-label="Previous brand"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Carousel Card */}
            <div className="flex-1 bg-gradient-to-br from-jost-blue via-blue-600 to-blue-700 rounded-3xl overflow-hidden">
              <div className="flex flex-col lg:flex-row h-auto lg:h-[750px]">
                {/* Left Side - Brand Display */}
                <div className="lg:w-2/5 relative p-8 lg:p-12 flex flex-col justify-center items-center">
                  {currentBrand.backgroundImage && (
                    <>
                      <Image
                        src={currentBrand.backgroundImage || "/placeholder.svg"}
                        alt={`${currentBrand.name} background`}
                        fill
                        className="object-cover"
                      />
                      {/* Semi-transparent dark overlay for text readability */}
                      <div className="absolute inset-0 bg-black/50" />
                    </>
                  )}

                  {/* Decorative overlay shapes - only show when no background image */}
                  {!currentBrand.backgroundImage && (
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                      <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                      <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
                    </div>
                  )}

                  {/* Brand Logo - Overlaid effect */}
                  <div className="relative z-10 mb-6">
                    <div className="bg-white rounded-2xl p-6 shadow-xl transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                      <Image
                        src={currentBrand.logo || "/placeholder.svg"}
                        alt={currentBrand.name}
                        width={280}
                        height={80}
                        className="object-contain"
                      />
                    </div>
                    {/* Shadow overlay card */}
                  </div>

                  {/* Brand Description */}
                  <p className="text-white/90 text-center max-w-sm text-lg leading-relaxed relative z-10 my-2.5 font-medium">
                    {currentBrand.description}
                  </p>

                  {/* Explore Button */}
                  <Link
                    href={`/brand/${currentBrand.name.toLowerCase()}`}
                    className="mt-8 flex items-center gap-2 bg-white text-jost-blue rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg relative z-10 group py-2.5 text-base px-6"
                  >
                    Explore {currentBrand.name}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right Side - Product Categories */}
                <div className="lg:w-3/5 backdrop-blur-sm p-8 lg:p-10 bg-card lg:px-14 flex flex-col h-full lg:py-2.5">
                  <h3 className="font-bold text-slate-900 text-3xl mb-6 flex-shrink-0">Featured Categories</h3>
                  <div className="space-y-4 flex-1 pr-2">
                    {currentBrand.categories.map((category, index) => (
                      <div
                        key={index}
                        className="flex flex-col sm:flex-row rounded-xl bg-white border-2 border-gray-100 hover:border-jost-blue/50 hover:shadow-lg transition-all duration-300 group cursor-pointer overflow-hidden"
                      >
                        {/* Category Image - Full height on left */}
                        <div className="relative w-full sm:w-48 md:w-56 lg:w-64 h-56 sm:h-auto sm:min-h-[180px] flex-shrink-0">
                          <Image
                            src={category.image || "/placeholder.svg"}
                            alt={category.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        {/* Category Content - Right side */}
                        <div className="flex-1 flex flex-col justify-between p-5">
                          <div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-jost-blue transition-colors">
                              {category.title}
                            </h4>
                            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{category.description}</p>
                          </div>

                          <div className="mt-4 flex justify-end">
                            <Link
                              href={`/category/${currentBrand.name.toLowerCase()}/${category.slug}`}
                              className="inline-flex items-center gap-2 px-5 py-2.5 bg-jost-blue text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-sm group/btn"
                            >
                              Learn More
                              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Arrow - Outside carousel */}
            <button
              onClick={nextSlide}
              className="hidden md:flex w-12 h-12 bg-white hover:bg-jost-blue rounded-full shadow-lg items-center justify-center text-jost-blue hover:text-white transition-all hover:scale-110 flex-shrink-0 border border-gray-200"
              aria-label="Next brand"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex md:hidden justify-center gap-4 mt-6">
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white hover:bg-jost-blue rounded-full shadow-lg flex items-center justify-center text-jost-blue hover:text-white transition-all border border-gray-200"
              aria-label="Previous brand"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white hover:bg-jost-blue rounded-full shadow-lg flex items-center justify-center text-jost-blue hover:text-white transition-all border border-gray-200"
              aria-label="Next brand"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

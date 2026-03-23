"use client"

import type React from "react"

import { useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function FiveBrandsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  const minSwipeDistance = 50

  const brands = [
    {
      name: "JOST",
      badge: "FLAGSHIP BRAND",
      logo: "/images/jost-blue.jpg",
      title: "Heavy-Duty Fifth Wheel Couplings & King Pins",
      description:
        "For over 60 years, fifth wheel couplings from JOST have been a success story around the world. As the global market leader, JOST provides innovative coupling systems that ensure safety, reliability, and efficiency for commercial vehicles.",
      features: ["Market Leader in Fifth Wheels", "60+ Years Excellence"],
      image: "/female-truck-driver-safety-gear.jpg",
      link: "/brand/jost",
    },
    {
      name: "Quicke",
      badge: "PREMIUM BRAND",
      logo: "/images/quicke-orange.jpg",
      title: "Agricultural Front Loaders & Attachments",
      description:
        "Quicke delivers high-performance front loaders and attachments for modern agriculture. With innovative engineering and Swedish quality, Quicke provides farmers worldwide with reliable equipment that enhances productivity and efficiency.",
      features: ["Agricultural Leader", "Swedish Engineering"],
      image: "/agricultural-bale-wrapper-machine.jpg",
      link: "/brands/quicke",
    },
    {
      name: "Hyva",
      badge: "INNOVATION LEADER",
      logo: "/images/productbrand-hyva-red-black-250408.jpg",
      title: "Hydraulic Solutions for Commercial Vehicles",
      description:
        "Hyva is a leading supplier of components used in the commercial vehicle and environmental service industries. Our comprehensive range of hydraulic cylinders, tipping systems, and compaction equipment sets industry standards.",
      features: ["Hydraulic Expertise", "Global Leader"],
      image: "/industrial-hydraulic-machinery-equipment-precision.jpg",
      link: "/brands/hyva",
    },
    {
      name: "Rockinger",
      badge: "TRUSTED BRAND",
      logo: "/images/rockinger-orange.png",
      title: "Towing and Coupling Systems",
      description:
        "Rockinger combines German engineering precision with decades of experience in towing and coupling technology. Our products deliver exceptional reliability and performance for demanding commercial vehicle applications.",
      features: ["German Engineering", "Proven Reliability"],
      image: "/industrial-truck-equipment.jpg",
      link: "/brands/rockinger",
    },
    {
      name: "Tridec",
      badge: "SPECIALIZED SOLUTIONS",
      logo: "/images/productbrand-tridec-blue-3291x530px.png",
      title: "Axle and Suspension Systems",
      description:
        "Tridec specializes in advanced axle and suspension systems for trailers and commercial vehicles. Our innovative solutions provide superior ride quality, stability, and durability for the most demanding applications.",
      features: ["Suspension Leader", "Advanced Technology"],
      image: "/industrial-truck-parts-and-components.jpg",
      link: "/brands/tridec",
    },
  ]

  const handlePrevious = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setActiveIndex((prev) => (prev === 0 ? brands.length - 1 : prev - 1))
    setTimeout(() => setIsAnimating(false), 700)
  }

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setActiveIndex((prev) => (prev === brands.length - 1 ? 0 : prev + 1))
    setTimeout(() => setIsAnimating(false), 700)
  }

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance
    if (isLeftSwipe) {
      handleNext()
    } else if (isRightSwipe) {
      handlePrevious()
    }
  }

  const getPrevIndex = () => (activeIndex === 0 ? brands.length - 1 : activeIndex - 1)
  const getNextIndex = () => (activeIndex === brands.length - 1 ? 0 : activeIndex + 1)

  return (
    <section className="bg-white py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Header */}
      <div className="container mx-auto px-6 relative z-10 mb-16">
        <div className="text-center mb-3.5">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-balance md:text-4xl">Five Brands, One Vision</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base">
            Each brand in our portfolio tells a unique story of innovation, excellence, and dedication to the commercial
            vehicle industry
          </p>
        </div>
      </div>

      {/* Brand Carousel Container - Full Width */}
      <div className="relative w-full">
        {/* Navigation Arrows */}
        <button
          onClick={handlePrevious}
          disabled={isAnimating}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white hover:bg-gray-50 text-gray-700 transition-all duration-300 border-2 border-gray-300 shadow-lg hover:shadow-xl hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Previous brand"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          disabled={isAnimating}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white hover:bg-gray-50 text-gray-700 transition-all duration-300 border-2 border-gray-300 shadow-lg hover:shadow-xl hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Next brand"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div
          className="overflow-hidden w-full py-0"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="flex items-center justify-center gap-6 md:gap-8 lg:gap-12">
            {/* Left Peeking Card (Previous) */}
            {brands.map((brand, index) => {
              if (index !== getPrevIndex()) return null
              return (
                <div
                  key={`prev-${index}`}
                  className="flex-shrink-0 w-[100px] md:w-[150px] lg:w-[180px] opacity-50 scale-75 hover:opacity-70 hover:scale-80 cursor-pointer transition-all duration-700 ease-out"
                  onClick={() => {
                    if (!isAnimating) {
                      setIsAnimating(true)
                      setActiveIndex(index)
                      setTimeout(() => setIsAnimating(false), 700)
                    }
                  }}
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-xl transition-all duration-700 bg-white h-[350px] md:h-[400px]">
                    <img
                      src={brand.image || "/placeholder.svg"}
                      alt={brand.name}
                      className="w-full h-full object-cover transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                    <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end text-white">
                      <div className="text-center">
                        <h3 className="text-lg md:text-2xl font-bold">{brand.name}</h3>
                        <p className="text-xs md:text-sm text-white/80 mt-1">{brand.badge}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Active Center Card */}
            {brands.map((brand, index) => {
              if (index !== activeIndex) return null
              return (
                <div
                  key={`active-${index}`}
                  className="flex-shrink-0 w-[calc(100vw-600px)] md:w-[calc(100vw-700px)] lg:w-[calc(100vw-800px)] max-w-none opacity-100 scale-105 z-10 transition-all duration-700 ease-out animate-in zoom-in-50 fade-in"
                >
                  <div className="relative rounded-2xl overflow-hidden transition-all duration-700 bg-white h-[500px] md:h-[600px]">
                    <div className="grid md:grid-cols-2 h-full">
                      {/* Left Column - Text Content */}
                      <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center bg-gradient-to-br from-gray-50 to-white animate-slide-in-from-left duration-700">
                        <div className="space-y-4 animate-fade-in">
                          {/* Badge */}
                          <span className="inline-block px-4 py-2 bg-jost-blue text-white font-semibold text-xs uppercase tracking-wider rounded-md w-fit my-0 mb-12">
                            {brand.badge}
                          </span>

                          {/* Brand Logo */}
                          <div className="mb-4">
                            <img
                              src={brand.logo || "/placeholder.svg"}
                              alt={`${brand.name} logo`}
                              className={
                                brand.name === "Hyva"
                                  ? "h-8 w-auto object-contain"
                                  : brand.name === "Quicke" || brand.name === "Rockinger" || brand.name === "Tridec"
                                    ? "h-5 w-auto object-contain"
                                    : "h-12 w-auto object-contain md:h-6"
                              }
                            />
                          </div>

                          {/* Title */}
                          <h4 className="text-xl md:text-2xl font-bold leading-tight text-gray-900 mt-10">
                            {brand.title}
                          </h4>

                          {/* Description */}
                          <p className="text-gray-600 leading-relaxed text-sm md:text-sm mb-8">{brand.description}</p>

                          {/* Features */}
                          <div className="flex flex-wrap gap-2">
                            {brand.features.map((feature, idx) => (
                              <div
                                key={idx}
                                className="px-3 py-1.5 bg-gray-100 text-gray-700 font-medium rounded-md border border-gray-200 text-xs"
                              >
                                {feature}
                              </div>
                            ))}
                          </div>

                          {/* CTA Button */}
                          <div className="pt-2">
                            <Link href={brand.link}>
                              <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white hover:text-[#101A28] font-bold px-8 rounded-md transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl py-4 text-xs">
                                Explore
                                <ArrowRight className="ml-2 h-5 w-5" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Right Column - Image */}
                      <div className="relative h-full hidden md:block overflow-hidden">
                        <img
                          src={brand.image || "/placeholder.svg"}
                          alt={brand.name}
                          className="w-full h-full object-cover transition-transform duration-700 scale-105 animate-zoom-in"
                        />
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-gray-50/50" />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Right Peeking Card (Next) */}
            {brands.map((brand, index) => {
              if (index !== getNextIndex()) return null
              return (
                <div
                  key={`next-${index}`}
                  className="flex-shrink-0 w-[100px] md:w-[150px] lg:w-[180px] opacity-50 scale-75 hover:opacity-70 hover:scale-80 cursor-pointer transition-all duration-700 ease-out"
                  onClick={() => {
                    if (!isAnimating) {
                      setIsAnimating(true)
                      setActiveIndex(index)
                      setTimeout(() => setIsAnimating(false), 700)
                    }
                  }}
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-xl transition-all duration-700 bg-white h-[350px] md:h-[400px]">
                    <img
                      src={brand.image || "/placeholder.svg"}
                      alt={brand.name}
                      className="w-full h-full object-cover transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                    <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end text-white">
                      <div className="text-center">
                        <h3 className="text-lg md:text-2xl font-bold">{brand.name}</h3>
                        <p className="text-xs md:text-sm text-white/80 mt-1">{brand.badge}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Brand Navigation Dots */}
        <div className="mt-8 flex items-center justify-center gap-4 md:gap-6 flex-wrap px-6">
          {brands.map((brand, index) => (
            <button
              key={index}
              onClick={() => {
                if (!isAnimating && index !== activeIndex) {
                  setIsAnimating(true)
                  setActiveIndex(index)
                  setTimeout(() => setIsAnimating(false), 700)
                }
              }}
              disabled={isAnimating}
              className={`text-xs md:text-sm font-semibold uppercase tracking-wider transition-all duration-300 pb-1 disabled:cursor-wait ${
                index === activeIndex
                  ? "text-gray-900 border-b-2 border-jost-orange scale-110"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function RockingerFeaturedCategories() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const categories = [
    {
      name: "Three-point Linkage",
      description: "Our loaders are engineered for precision and durability to maximize load stability and lift efficiency.",
      image: "/3pl-orange.png",
    },
    {
      name: "Drawbars",
      description: "In 2004, JOST took over the long-established company Regensburger Zuggabel. The company, formerly known as Grau, has been developing and producing drawbars for nearly 80 years. These products are sold under the ROCKINGER brand today.",
      image: "/drawbar-green.png",
    },
    {
      name: "Agriculture and Forestry",
      description: "Complete range of coupling accessories including wear plates, bolts, and mounting kits. Everything needed for professional installation and maintenance",
      image: "/agri-forestry.webp",
    },
  ]

  const handlePrevious = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setActiveIndex((prev) => (prev === 0 ? categories.length - 1 : prev - 1))
    setTimeout(() => setIsAnimating(false), 700)
  }

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setActiveIndex((prev) => (prev === categories.length - 1 ? 0 : prev + 1))
    setTimeout(() => setIsAnimating(false), 700)
  }

  const getPrevIndex = () => (activeIndex === 0 ? categories.length - 1 : activeIndex - 1)
  const getNextIndex = () => (activeIndex === categories.length - 1 ? 0 : activeIndex + 1)

  return (
    <section className="bg-jost-light-bg py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Header */}
      <div className="container mx-auto px-6 relative z-10 mb-16">
        <div className="text-center mb-3.5">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-balance md:text-4xl">Featured Categories</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base">
            We provide solutions around the tractor for connected tractor performance
          </p>
        </div>
      </div>

      {/* Categories Carousel Container - Full Width */}
      <div className="relative w-full">
        {/* Navigation Arrows */}
        <button
          onClick={handlePrevious}
          disabled={isAnimating}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white hover:bg-gray-50 text-gray-700 transition-all duration-300 border-2 border-gray-300 shadow-lg hover:shadow-xl hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Previous category"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          disabled={isAnimating}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white hover:bg-gray-50 text-gray-700 transition-all duration-300 border-2 border-gray-300 shadow-lg hover:shadow-xl hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Next category"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="overflow-hidden w-full py-0">
          <div className="flex items-center justify-center gap-6 md:gap-8 lg:gap-12">
            {/* Left Peeking Card (Previous) */}
            {categories.map((category, index) => {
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
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                    <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end text-white">
                      <div className="text-center">
                        <h3 className="text-lg md:text-2xl font-bold">{category.name}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Active Center Card */}
            {categories.map((category, index) => {
              if (index !== activeIndex) return null
              return (
                <div
                  key={`active-${index}`}
                  className="flex-shrink-0 w-[calc(100vw-600px)] md:w-[calc(100vw-700px)] lg:w-[calc(100vw-800px)] max-w-none opacity-100 scale-100 z-10 transition-all duration-700 ease-out"
                >
                  <div className="relative rounded-2xl overflow-hidden transition-all duration-700 bg-white h-[500px] md:h-[600px]">
                    <div className="grid md:grid-cols-2 h-full">
                      {/* Left Column - Text Content */}
                      <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center bg-jost-gray-1">
                        <div className="space-y-6">
                          {/* Category Title */}
                          <h3 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900">
                            {category.name}
                          </h3>

                          {/* Description */}
                          <p className="text-gray-600 leading-relaxed text-base md:text-lg">{category.description}</p>

                          {/* CTA Button */}
                          <div className="pt-4">
                            <Button className={`${
                              index === 1 ? 'bg-jost-green-dark hover:bg-jost-green-dark/90' : 'bg-jost-orange hover:bg-jost-orange/90'
                            } text-white hover:text-white font-bold px-8 rounded-md transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl py-4 text-sm`}>
                              Explore Category
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Right Column - Image */}
                      <div className="relative h-full hidden md:block overflow-hidden">
                        <img
                          src={category.image || "/placeholder.svg"}
                          alt={category.name}
                          className="w-full h-full object-cover transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-transparent" />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Right Peeking Card (Next) */}
            {categories.map((category, index) => {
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
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                    <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end text-white">
                      <div className="text-center">
                        <h3 className="text-lg md:text-2xl font-bold">{category.name}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Category Navigation Dots */}
        <div className="mt-8 flex items-center justify-center gap-4 md:gap-6 flex-wrap px-6">
          {categories.map((category, index) => (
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
                  ? "text-gray-900 border-b-2 border-jost-green-dark scale-110"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

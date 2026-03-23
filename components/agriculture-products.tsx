"use client"

import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"

const brands = [
  {
    name: "Quicke",
    logo: "/images/quicke-orange.jpg",
    description: "World-leading manufacturer of front loaders and implements for agricultural machinery.",
    backgroundImage: "/images/quicke-background.png",
    categories: [
      {
        title: "Front Loaders",
        image: "/images/front-loaders.png",
        description:
          "The world is changing, and so is farming. Quicke drives this change by making the farmer behind the machine more efficient – through superior quality and smart details built into the products. For more than seven decades Quicke has been perfecting its flagship front loaders.",
      },
      {
        title: "Implements",
        image: "/images/implements.png",
        description:
          "Buckets, silage implements or pallet – all Quicke implements are characterized by strength, quality and durability. A team of experts tirelessly continues to work to complement the offer, perfecting details, both in terms of large and small implements, for all kinds of machines.",
      },
    ],
  },
  {
    name: "Rockinger",
    logo: "/images/rockinger-orange.jpg",
    description: "Industry leader in coupling systems for commercial vehicles and agricultural applications.",
    backgroundImage: "/images/rockinger-background.png",
    categories: [
      {
        title: "Commercial Vehicles",
        image: "/images/commercial-vehicles.png",
        description:
          "ROCKINGER's product range for road traffic comprises all products which are installed on tractors. Towing hitches connect a trailer and a tractor using a drawbar.",
      },
      {
        title: "Agriculture & Forestry",
        image: "/images/agriculture-forestry.png",
        description:
          "In 1973, ROCKINGER expanded its product range by adding towing hitches for agriculture and forestry to its production programme.",
      },
      {
        title: "Drawbars",
        image: "/images/drawbars-product.png",
        description:
          "Drawbars are the connection between the tractor and the steerable drawbar trailer. They are designed to be mounted on a pivot support and are subject to the highest safety requirements.",
      },
    ],
  },
]

export default function AgricultureProducts() {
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
            Explore our comprehensive catalogue of agricultural coupling systems, engineered for reliability and
            performance in demanding field conditions.
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-10">
          {brands.map((brand, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-jost-orange text-white shadow-lg"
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
              className="hidden md:flex w-12 h-12 bg-white hover:bg-jost-orange rounded-full shadow-lg items-center justify-center text-jost-orange hover:text-white transition-all hover:scale-110 flex-shrink-0 border border-gray-200"
              aria-label="Previous brand"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Carousel Card */}
            <div className="flex-1 bg-gradient-to-br from-jost-orange via-orange-500 to-orange-600 rounded-3xl overflow-hidden">
              <div className="flex flex-col lg:flex-row min-h-[500px]">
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
                  <button className="mt-8 flex items-center gap-2 bg-white text-jost-orange rounded-xl font-bold hover:bg-orange-50 transition-colors shadow-lg relative z-10 group py-2.5 text-base px-6">
                    Explore {currentBrand.name}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Right Side - Product Categories */}
                <div className="lg:w-3/5 backdrop-blur-sm p-8 lg:p-10 bg-card lg:px-14 lg:py-0">
                  <h3 className="font-bold text-slate-900 text-3xl mb-6">Featured Categories</h3>
                  <div className="space-y-4">
                    {currentBrand.categories.map((category, index) => (
                      <div
                        key={index}
                        className="flex flex-col sm:flex-row rounded-xl bg-white border-2 border-gray-100 hover:border-jost-orange/50 hover:shadow-lg transition-all duration-300 group cursor-pointer overflow-hidden"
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
                            <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-jost-orange transition-colors">
                              {category.title}
                            </h4>
                            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{category.description}</p>
                          </div>

                          {/* Learn More Button */}
                          <div className="mt-4 flex justify-end">
                            <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-jost-orange text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors text-sm group/btn">
                              Learn More
                              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </button>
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
              className="hidden md:flex w-12 h-12 bg-white hover:bg-jost-orange rounded-full shadow-lg items-center justify-center text-jost-orange hover:text-white transition-all hover:scale-110 flex-shrink-0 border border-gray-200"
              aria-label="Next brand"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex md:hidden justify-center gap-4 mt-6">
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white hover:bg-jost-orange rounded-full shadow-lg flex items-center justify-center text-jost-orange hover:text-white transition-all border border-gray-200"
              aria-label="Previous brand"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white hover:bg-jost-orange rounded-full shadow-lg flex items-center justify-center text-jost-orange hover:text-white transition-all border border-gray-200"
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

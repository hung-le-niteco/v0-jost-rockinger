"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: "jost-hero",
    title: "JOST",
    subtitle: "Once, Now, Forever",
    description: "Discover JOST",
    image: "/hero-jost-team.png", // Updated default hero image to the new team collaboration photo
    color: "white",
    textColor: "text-jost-blue",
    isHero: true,
    ctaText: "About Us",
    ctaLink: "/about",
  },
  {
    id: "transport",
    title: "TRANSPORT",
    subtitle: "On-Highway Solutions",
    description:
      "Leading the industry with innovative coupling systems, fifth wheels, and landing gear for commercial vehicles.",
    image: "/transport-driver-with-truck.jpg", // Updated to use new transport driver image
    color: "jost-blue",
    textColor: "white",
    ctaText: "Learn More",
    ctaLink: "/transport",
  },
  {
    id: "agriculture",
    title: "AGRICULTURE",
    subtitle: "Off-Highway Excellence",
    description:
      "Comprehensive agricultural equipment solutions including loaders, bale wrappers, and farming machinery.",
    image: "/agriculture-farmer-with-tractor.jpg", // Updated to use new farmer with tractor image
    color: "jost-orange",
    textColor: "white",
    ctaText: "Learn More",
    ctaLink: "/agriculture",
  },
  {
    id: "hydraulics",
    title: "HYDRAULICS",
    subtitle: "Power & Performance",
    description: "Advanced hydraulic systems and components for commercial vehicles and industrial applications.",
    image: "/hydraulics-worker-construction-site.jpg", // Updated to show construction worker with hard hat
    color: "jost-cyan",
    textColor: "black",
    ctaText: "Learn More",
    ctaLink: "/hydraulics",
  },
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const currentSlideData = slides[currentSlide]

  const getBadgeColorClass = (color: string) => {
    switch (color) {
      case "white":
        return "bg-white"
      case "jost-blue":
        return "bg-nav-transport"
      case "jost-orange":
        return "bg-jost-orange"
      case "jost-cyan":
        return "bg-nav-hydraulics"
      default:
        return "bg-jost-blue"
    }
  }
  const getBadgeTextColorClass = (color: string) => {
    switch (color) {
      case "white":
        return "text-white"
      case "text-jost-blue":
        return "text-jost-blue"
      case "black":
        return "text-black"
      default:
        return "text-white"
    }
  }

  // Helper function to get next slides for preview
  const getNextSlides = (currentIndex: number) => {
    const nextIndex = (currentIndex + 1) % slides.length
    const secondNextIndex = (currentIndex + 2) % slides.length
    const thirdNextIndex = (currentIndex + 3) % slides.length
    return [slides[nextIndex], slides[secondNextIndex], slides[thirdNextIndex]]
  }

  const nextSlides = getNextSlides(currentSlide)

  return (
    <section className="relative h-[calc(100vh-60px)] bg-jost-blue overflow-hidden">
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-r z-20 transition-all duration-700 ${
          currentSlideData.isHero
            ? "from-black/40 via-black/20 to-transparent"
            : "from-black/70 via-black/50 to-transparent"
        }`}
      />

      {/* Multi-layered Interactive Preview Panel */}
      <div className="hidden lg:flex absolute right-0 top-0 bottom-0 w-1/5 z-[25] h-full items-stretch justify-end bg-black/20 backdrop-blur-sm border-l border-white/10">
        {nextSlides.map((slide, index) => (
          <motion.div
            layout
            key={slide.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className={`relative h-full border-l border-white/20 cursor-pointer overflow-hidden group transition-all duration-500 ease-in-out ${
              index === 0 ? "flex-[3]" : "flex-[1] hover:flex-[1.2]"
            }`}
            onClick={() => goToSlide(slides.findIndex((s) => s.id === slide.id))}
          >
            {/* Background Image */}
            <img
              src={slide.image || "/placeholder.svg"}
              alt={`Preview of ${slide.title}`}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Dark Gradient Overlay */}
            <div
              className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${index === 0 ? "opacity-30" : "opacity-60 group-hover:opacity-40"}`}
            />

            {/* Content for First Preview (Expanded) */}
            {index === 0 && (
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-start gap-4"
                >
                  <div className="bg-jost-orange/90 text-white text-xs font-bold px-3 py-1 uppercase tracking-widest rounded-sm">
                    Next
                  </div>
                  <h3 className="text-white text-2xl font-bold uppercase leading-none">{slide.title}</h3>
                  <p className="text-white/80 text-sm line-clamp-2 max-w-xs">{slide.subtitle}</p>

                  {/* Interactive Next Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      nextSlide()
                    }}
                    className="mt-2 flex items-center gap-2 text-white font-bold text-sm uppercase tracking-wider group/btn"
                  >
                    <span className="w-8 h-8 rounded-full border border-white/50 flex items-center justify-center group-hover/btn:bg-white group-hover/btn:text-jost-blue transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                    Explore
                  </button>
                </motion.div>
              </div>
            )}

            {/* Content for Secondary Previews (Collapsed) */}
            {index > 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white text-lg font-bold uppercase rotate-180 mb-8 [writing-mode:vertical-rl] opacity-70 group-hover:opacity-100 transition-opacity">
                  {slide.title}
                </h3>
                <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white/50">
                  <span className="text-xs">{index + 1}</span>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="relative h-full flex items-center z-30">
        <div className="container mx-auto px-6">
          <div className={currentSlideData.isHero ? "max-w-5xl" : "max-w-4xl"}>
            <div className="mb-4"></div>
            <h1
              className={`font-bold text-white leading-tight mb-5 ${
                currentSlideData.isHero
                  ? "text-6xl md:text-7xl lg:text-8xl whitespace-nowrap"
                  : "text-5xl md:text-6xl lg:text-7xl"
              }`}
            >
              {currentSlideData.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-2xl mb-12">
              {currentSlideData.description}
            </p>
            <Button
              asChild
              size="lg"
              className={`${
                currentSlideData.id === "hydraulics"
                  ? "bg-yellow-400 text-black hover:bg-jost-orange/90 hover:text-[#101A28]"
                  : currentSlideData.id === "agriculture"
                    ? "bg-jost-orange text-white hover:bg-jost-orange/90 hover:text-[#101A28]"
                    : currentSlideData.id === "transport"
                      ? "bg-jost-blue text-white hover:bg-jost-orange/90 hover:text-[#101A28]"
                      : `${getBadgeColorClass(currentSlideData.color)} hover:bg-jost-orange/90 text-card bg-card ${getBadgeTextColorClass(currentSlideData.textColor)} hover:text-[#101A28]`
              } font-bold text-lg px-8 py-6 rounded-full transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer`}
            >
              <a
                href={currentSlideData.ctaLink}
                aria-label={`${currentSlideData.ctaText} - Navigate to ${currentSlideData.title.toLowerCase()} section`}
              >
                {currentSlideData.ctaText}
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Combined Navigation Arrows and Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-6 z-35">
        {/* Left Arrow */}
        <Button
          variant="ghost"
          size="icon"
          onClick={prevSlide}
          className="text-white hover:bg-jost-orange/80 w-10 h-10 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-8 h-8" />
        </Button>

        {/* Slide Indicators */}
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-jost-orange w-8" : "bg-white/50 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Right Arrow */}
        <Button
          variant="ghost"
          size="icon"
          onClick={nextSlide}
          className="text-white hover:bg-jost-orange/80 w-10 h-10 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-8 h-8" />
        </Button>
      </div>
    </section>
  )
}

"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Breadcrumb from "@/components/breadcrumb"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Download,
  CheckCircle2,
  Shield,
  Zap,
  Settings,
  Truck,
  Weight,
  Gauge,
  Mail,
  Phone,
  FileText,
  ChevronLeft,
  ChevronRight,
  Award,
  Clock,
  DollarSign,
  Wrench,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"

// Product data - in a real app, this would come from a database or API
const productData: Record<string, any> = {
  "JSK 26 D": {
    code: "JSK 26 D",
    name: "JSK 26 D",
    category: '2" Fifth wheel couplings',
    tagline: "Compact and robust pressed steel design for distribution traffic",
    description:
      'Compact 2" fifth wheel coupling for distribution traffic. Robust pressed steel design. Approved for forced steering semi-trailers. Lightweight 2" cast fifth wheel coupling. Especially suitable for long distance transport, tank or silo trailers. Single handed operation with latch security system.',
    heroImage: "/fifth-wheel-coupling-system-industrial-equipment.jpg",
    images: [
      "/fifth-wheel-coupling-system-industrial-equipment.jpg",
      "/fifth-wheel-coupling-industrial.jpg",
      "/premium-fifth-wheel-coupling.jpg",
      "/images/jsk36dv-technical-diagram.png",
      "/images/jsk36dv-product-render.png",
      "/images/jsk36dv-engineering-drawing.png",
    ],
    keySpecs: [
      { label: "Imposed Load", value: "8 t", icon: Weight },
      { label: "D-Value", value: "124 kN", icon: Gauge },
      { label: "Mounting Height", value: "120 mm", icon: Settings },
    ],
    highlights: [
      {
        title: "Robust Pressed Steel Design",
        description:
          "Engineered with high-strength pressed steel construction for exceptional durability and long service life in demanding distribution applications.",
        icon: Shield,
      },
      {
        title: "Single-Handed Operation",
        description:
          "Intuitive latch security system enables quick and easy coupling with single-handed operation, improving driver efficiency and safety.",
        icon: Zap,
      },
      {
        title: "Steering Axle Compatible",
        description:
          "Approved for use with forced steering semi-trailers, providing versatility for various vehicle configurations and applications.",
        icon: Truck,
      },
    ],
    technicalFeatures: [
      {
        title: "Pivot Bearing System",
        description: "Reliable pivot bearing design ensures smooth articulation and optimal load distribution",
        image: "/industrial-truck-equipment.jpg",
      },
      {
        title: "Latch Security System",
        description: "Advanced locking mechanism with visual and audible confirmation for secure coupling",
        image: "/fifth-wheel-coupling-industrial.jpg",
      },
      {
        title: "FlashTronic Ready",
        description: "Compatible with FlashTronic LED throat illumination for improved visibility during coupling",
        image: "/premium-fifth-wheel-coupling.jpg",
      },
    ],
    specifications: {
      "General Specifications": [
        { label: "Product Code", value: "JSK 26 D" },
        { label: "Category", value: '2" Fifth wheel couplings' },
        { label: "Imposed Load", value: "8 t" },
        { label: "D-Value", value: "124 kN" },
      ],
      "Technical Details": [
        { label: "Steering Axles", value: "Yes" },
        { label: "Pivot Bearing", value: "Pivot bearing" },
        { label: "Mounting Height", value: "120 mm" },
        { label: "Maintenance", value: "C, W" },
      ],
      "Optional Features": [
        { label: "Lube/Grease", value: "Yes" },
        { label: "FlashTronic", value: "Yes" },
        { label: "Sensors", value: "Yes" },
        { label: "SKS/KKS", value: "-" },
      ],
      Compliance: [{ label: "Approval", value: "E22 R55" }],
    },
    advantages: [
      "Lightweight design reduces vehicle weight and improves fuel efficiency",
      "Compact dimensions ideal for urban distribution and regional transport",
      "Low maintenance requirements minimize downtime and operating costs",
      "Compatible with standard SAE J133 mounting patterns",
      "Corrosion-resistant coating ensures long-term durability",
      "Easy installation with comprehensive documentation",
    ],
  },
  "JSK 34 H": {
    code: "JSK 34 H",
    name: "JSK 34 H",
    category: '2" Fifth wheel couplings',
    tagline: "Lightweight cast coupling for long-distance transport excellence",
    description:
      'Lightweight 2" cast fifth wheel coupling. Especially suitable for long distance transport, tank or silo trailers. Single handed operation with latch security system.',
    heroImage: "/fifth-wheel-coupling-industrial.jpg",
    images: [
      "/fifth-wheel-coupling-industrial.jpg",
      "/premium-fifth-wheel-coupling.jpg",
      "/fifth-wheel-coupling-system-industrial-equipment.jpg",
      "/images/jsk36dv-technical-diagram.png",
      "/images/jsk36dv-product-render.png",
      "/images/jsk36dv-engineering-drawing.png",
    ],
    keySpecs: [
      { label: "Imposed Load", value: "10 t", icon: Weight },
      { label: "D-Value", value: "130 kN", icon: Gauge },
      { label: "Mounting Height", value: "120 / 185 mm²", icon: Settings },
    ],
    highlights: [
      {
        title: "Lightweight Cast Construction",
        description:
          "Advanced cast steel design optimizes weight while maintaining exceptional strength, ideal for long-distance transport operations.",
        icon: Weight,
      },
      {
        title: "Dual Height Configuration",
        description:
          "Available in two mounting heights (120mm and 185mm) to accommodate different vehicle configurations and trailer types.",
        icon: Settings,
      },
      {
        title: "Long-Distance Optimized",
        description:
          "Specifically engineered for highway operations with tank and silo trailers, ensuring reliable performance over extended distances.",
        icon: Truck,
      },
    ],
    technicalFeatures: [
      {
        title: "Pivot Bearing System",
        description: "Precision-engineered pivot bearing for smooth operation and extended service life",
        image: "/industrial-truck-equipment.jpg",
      },
      {
        title: "Latch Security System",
        description: "Single-handed operation with secure locking mechanism for driver convenience",
        image: "/fifth-wheel-coupling-industrial.jpg",
      },
      {
        title: "Sensor Integration",
        description: "Compatible with advanced sensor systems for real-time monitoring and diagnostics",
        image: "/premium-fifth-wheel-coupling.jpg",
      },
    ],
    specifications: {
      "General Specifications": [
        { label: "Product Code", value: "JSK 34 H" },
        { label: "Category", value: '2" Fifth wheel couplings' },
        { label: "Imposed Load", value: "10 t" },
        { label: "D-Value", value: "130 kN" },
      ],
      "Technical Details": [
        { label: "Steering Axles", value: "Yes" },
        { label: "Pivot Bearing", value: "Pivot bearing" },
        { label: "Mounting Height", value: "120 / 185 mm²" },
        { label: "Maintenance", value: "C, W" },
      ],
      "Optional Features": [
        { label: "Lube/Grease", value: "Yes" },
        { label: "FlashTronic", value: "Yes" },
        { label: "Sensors", value: "Yes" },
        { label: "SKS/KKS", value: "-" },
      ],
      Compliance: [{ label: "Approval", value: "E22 R55" }],
    },
    advantages: [
      "Optimized weight-to-strength ratio improves payload capacity",
      "Dual mounting height options provide installation flexibility",
      "Ideal for tank and silo trailer applications",
      "Single-handed operation improves driver efficiency",
      "Compatible with FlashTronic and sensor systems",
      "Low maintenance design reduces total cost of ownership",
    ],
  },
  "JSK 36 DV": {
    code: "JSK 36 DV",
    name: "JSK 36 DV",
    category: '2" Fifth wheel couplings',
    tagline: "Lightweight versatile coupling with Fleetmaster Handle compatibility",
    description:
      'Available with Fleetmaster Handle. Especially light 2" fifth wheel cast coupling with slide bearing for long-distance transport. Very low mounting height. Suitable for all types of forced steering systems with large rubber cushioned pivot bearings, adjustable wear control, and replaceable wear ring for extended unit life.',
    heroImage:
      "https://www.jostinformationcentre.com/static/upload/picturegallery/49/50/A050_JSK36DV3_Sattelkupplung.jpg",
    images: [
      "/images/jsk36dv-technical-diagram.png",
      "/images/jsk36dv-product-render.png",
      "/images/jsk36dv-engineering-drawing.png",
    ],
    keySpecs: [
      { label: "Imposed Load", value: "20 t", icon: Weight },
      { label: "D-Value", value: "152 kN", icon: Gauge },
      { label: "Mounting Height", value: "155-205 mm", icon: Settings },
    ],
    highlights: [
      {
        title: "Lightweight Design",
        description:
          "Weight-optimized pressed steel construction reduces vehicle weight and improves fuel efficiency while maintaining exceptional strength and durability for long-distance transport operations.",
        icon: Weight,
      },
      {
        title: "Fleetmaster Handle Compatible",
        description:
          "Optional Fleetmaster Handle allows operators to access the spring clip more easily, improving driver convenience and safety during coupling operations.",
        icon: Zap,
      },
      {
        title: "Extended Service Life",
        description:
          "Large rubber cushioned pivot bearings with adjustable wear control and replaceable wear ring ensure extended unit life and reduced maintenance costs.",
        icon: Shield,
      },
    ],
    technicalFeatures: [
      {
        title: "Pivot Bearing System",
        description:
          "Large rubber cushioned pivot bearings provide smooth operation and exceptional durability for long-distance transport applications",
        image: "/industrial-truck-equipment.jpg",
      },
      {
        title: "Automatic Locking System",
        description:
          "Fully automatic handle locking catch with optional spring hook and chain for additional safety and secure coupling",
        image: "/fifth-wheel-coupling-industrial.jpg",
      },
      {
        title: "3-Sensor Technology",
        description:
          "Available with advanced 3-sensor technology for real-time monitoring and diagnostics, ensuring optimal performance and safety",
        image: "/premium-fifth-wheel-coupling.jpg",
      },
    ],
    specifications: {
      "General Specifications": [
        { label: "Product Code", value: "JSK 36 DV" },
        { label: "Category", value: '2" Fifth wheel couplings' },
        { label: "Imposed Load", value: "20,000 kg (20 t)" },
        { label: "D-Value", value: "152 kN" },
        { label: "Tilt Angle", value: "15°" },
        { label: "King Pin Size", value: "50mm x 90mm" },
      ],
      "Technical Details": [
        { label: "Steering Axles", value: "Yes - All forced steering systems" },
        { label: "Bearing Type", value: "Large rubber cushioned pivot bearings" },
        { label: "Mounting Height Options", value: "155mm, 172mm, 185mm, 205mm" },
        { label: "Wear Control", value: "Adjustable with replaceable wear ring" },
        { label: "Locking Mechanism", value: "Fully automatic handle locking catch" },
        { label: "Corrosion Protection", value: "E-coating" },
      ],
      "Available Variants": [
        { label: "JSK 36 DV 150", value: "H: 155mm, Weight: 120 kg" },
        { label: "JSK 36 DV 172", value: "H: 172mm, Weight: 125 kg" },
        { label: "JSK 36 DV 185", value: "H: 185mm, Weight: 128 kg" },
        { label: "JSK 36 DV 205", value: "H: 205mm, Weight: 130 kg" },
      ],
      "Optional Features": [
        { label: "Fleetmaster Handle", value: "Yes - Easy spring clip access" },
        { label: "3-Sensor Technology", value: "Yes - Real-time monitoring" },
        { label: "Spring Hook & Chain", value: "Yes - Additional safety" },
        { label: "Slider Compatibility", value: "JSL and EVM sliders" },
        { label: "Guide Bars", value: "Yes - King pin positioning" },
      ],
      Compliance: [
        { label: "Approval", value: "ECE 55-01" },
        { label: "CRN", value: "26277" },
        { label: "Warranty", value: "3 years or 500,000 km" },
      ],
    },
    advantages: [
      "Lightweight design reduces vehicle weight and improves payload capacity",
      "Very low mounting height options for various vehicle configurations",
      "Large rubber cushioned pivot bearings for smooth operation and extended life",
      "Adjustable wear control minimizes maintenance requirements",
      "Replaceable wear ring extends unit life and reduces total cost of ownership",
      "Fully automatic locking with visual and audible confirmation",
      "Optional Fleetmaster Handle improves driver convenience and safety",
      "Guide bars ensure correct king pin positioning during coupling",
      "Recessed lock jaw assists safe coupling operations",
      "Optimum corrosion protection with e-coating finish",
      "Compatible with JSL and EVM slider systems",
      "Available with advanced 3-sensor technology for monitoring",
      "ECE 55-01 approved for international compliance",
      "Comprehensive 3-year or 500,000 km warranty coverage",
      "Suitable for all forced steering system types",
      "Ideal for long-distance transport, tank, and silo trailer applications",
    ],
  },
  // Add more products as needed
}

export default function ProductDetailPage() {
  const params = useParams()
  const productCode = decodeURIComponent(params.productCode as string)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0)
  const [activeSpecTab, setActiveSpecTab] = useState("General Specifications")
  const [activePartsTab, setActivePartsTab] = useState("spare-parts")
  const [slidePosition, setSlidePosition] = useState(0) // Added state for slideshow position
  const [isSticky, setIsSticky] = useState(false)
  const [activeTab, setActiveTab] = useState("highlights")

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 600)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    setActiveTab(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 120
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  // Get product data or use default
  const product = productData[productCode] || {
    code: productCode,
    name: productCode,
    category: "Fifth wheel couplings",
    tagline: "Professional fifth wheel coupling solution",
    description: "High-quality fifth wheel coupling designed for reliable performance and long-term durability.",
    heroImage: "/fifth-wheel-coupling-system-industrial-equipment.jpg",
    images: [
      "/fifth-wheel-coupling-system-industrial-equipment.jpg",
      "/fifth-wheel-coupling-industrial.jpg",
      "/premium-fifth-wheel-coupling.jpg",
    ],
    keySpecs: [
      { label: "Imposed Load", value: "12 t", icon: Weight },
      { label: "D-Value", value: "140 kN", icon: Gauge },
      { label: "Mounting Height", value: "145 mm", icon: Settings },
    ],
    highlights: [
      {
        title: "Robust Construction",
        description: "High-strength steel construction ensures maximum durability and load-bearing capacity.",
        icon: Shield,
      },
      {
        title: "Easy Operation",
        description: "User-friendly design with intuitive locking mechanism for quick and secure coupling.",
        icon: Zap,
      },
      {
        title: "Versatile Application",
        description: "Suitable for a wide range of commercial vehicle applications and configurations.",
        icon: Truck,
      },
    ],
    technicalFeatures: [
      {
        title: "Advanced Bearing System",
        description: "Precision-engineered bearing system for smooth operation and extended service life",
        image: "/industrial-truck-equipment.jpg",
      },
      {
        title: "Secure Locking Mechanism",
        description: "Reliable locking system with visual and audible confirmation",
        image: "/fifth-wheel-coupling-industrial.jpg",
      },
      {
        title: "Sensor Compatible",
        description: "Ready for integration with modern sensor and monitoring systems",
        image: "/premium-fifth-wheel-coupling.jpg",
      },
    ],
    specifications: {
      "General Specifications": [
        { label: "Product Code", value: productCode },
        { label: "Category", value: "Fifth wheel couplings" },
        { label: "Imposed Load", value: "12 t" },
        { label: "D-Value", value: "140 kN" },
      ],
      "Technical Details": [
        { label: "Steering Axles", value: "Yes" },
        { label: "Bearing Type", value: "Slide bearing" },
        { label: "Mounting Height", value: "145 mm" },
        { label: "Maintenance", value: "C, W" },
      ],
      "Optional Features": [
        { label: "Lube/Grease", value: "Yes" },
        { label: "FlashTronic", value: "Yes" },
        { label: "Sensors", value: "Yes" },
        { label: "SKS/KKS", value: "Yes" },
      ],
      Compliance: [{ label: "Approval", value: "E22 R55" }],
    },
    advantages: [
      "High-strength construction for demanding applications",
      "Easy installation and maintenance",
      "Compatible with standard mounting patterns",
      "Corrosion-resistant coating",
      "Worldwide service and support",
      "Proven reliability in commercial operations",
    ],
  }

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setActiveFeatureIndex((prev) => (prev + 1) % product.technicalFeatures.length)
  //   }, 5000)
  //   return () => clearInterval(interval)
  // }, [product.technicalFeatures.length])

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  const nextSlide = () => {
    const maxPosition = Math.max(0, product.images.length - 3)
    setSlidePosition((prev) => Math.min(prev + 1, maxPosition))
  }

  const prevSlide = () => {
    setSlidePosition((prev) => Math.max(prev - 1, 0))
  }

  const canSlidePrev = slidePosition > 0
  const canSlideNext = slidePosition < product.images.length - 3

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[80vh] bg-gradient-to-br from-jost-blue via-jost-blue to-jost-dark-gray overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)",
            }}
          />
        </div>

        {/* Back Button */}
        <div className="absolute top-24 left-6 z-20">
          <Link href="/products/jsk37u-fifth-wheel"></Link>
        </div>

        <div className="container mx-auto px-6 h-full flex items-center relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            {/* Left: Product Info */}
            <div className="space-y-6 text-white">
              <div className="inline-block px-4 py-2 bg-jost-orange rounded text-sm font-bold uppercase tracking-wider">
                {product.category}
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-balance">{product.name}</h1>
              <p className="text-2xl text-white/90 leading-relaxed text-pretty">{product.tagline}</p>

              {/* Key Specs */}
              <div className="grid grid-cols-3 gap-6 pt-6">
                {product.keySpecs.map((spec: any, index: number) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center gap-2 text-white/70">
                      <spec.icon className="w-4 h-4" />
                      <span className="text-sm font-semibold">{spec.label}</span>
                    </div>
                    <div className="text-3xl font-bold">{spec.value}</div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-6">
                <Button size="lg" className="bg-jost-orange hover:bg-jost-orange/90 text-white font-bold px-8">
                  <Download className="w-5 h-5 mr-2" />
                  Download Catalog
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur font-bold px-8"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Request Quote
                </Button>
              </div>
            </div>

            <div className="relative h-[500px]">
              {/* Truck Image Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image
                    src="/images/design-mode/image(1).png"
                    alt={`${product.name} mounted on truck`}
                    fill
                    className="object-contain drop-shadow-2xl"
                    priority
                  />
                </div>
              </div>

              {/* Product Detail Callout */}
            </div>
          </div>
        </div>
      </section>

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Transport", href: "/transport" },
          { label: "Fifth Wheel Couplings", href: "/products/jsk37u-fifth-wheel" },
          { label: product.name, href: `/products/jsk37u-fifth-wheel/${encodeURIComponent(productCode)}` },
        ]}
      />

      <nav
        className={`sticky top-[60px] z-35 bg-white border-b border-gray-200 transition-all duration-300 ${
          isSticky ? "shadow-lg" : ""
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center overflow-x-auto gap-14">
            {[
              { id: "highlights", label: "Highlights" },
              { id: "video", label: "Product Video" },
              { id: "gallery", label: "Gallery" },
              { id: "specifications", label: "Specifications" },
              { id: "spare-parts", label: "Spare Parts" },
              { id: "advantages", label: "Advantages" },
              { id: "contact", label: "Contact" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`py-4 px-2 font-semibold text-sm whitespace-nowrap border-b-3 transition-colors ${
                  activeTab === tab.id
                    ? "border-jost-orange text-jost-orange"
                    : "border-transparent text-gray-600 hover:text-jost-blue"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Highlights Section */}
      <section id="highlights" className="py-20 bg-white scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">Engineered for Excellence</h2>
              <div className="h-1 w-24 bg-jost-orange mx-auto mb-6"></div>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">{product.description}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {product.highlights.map((highlight: any, index: number) => (
                <div
                  key={index}
                  className="bg-jost-light-blue rounded-xl p-8 space-y-4 hover:shadow-lg transition-shadow"
                >
                  <div className="w-16 h-16 bg-jost-orange/10 rounded-xl flex items-center justify-center">
                    <highlight.icon className="w-8 h-8 text-jost-orange" />
                  </div>
                  <h3 className="text-2xl font-bold text-jost-blue">{highlight.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="video" className="py-20 bg-jost-light-blue scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">See the JSK 36 DV in action </h2>
              <div className="h-1 w-24 bg-jost-orange mx-auto mb-6"></div>
            </div>

            <div className="bg-white rounded-xl shadow-xl overflow-hidden p-8">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  src="https://www.youtube.com/embed/KqzVy_NJi9s"
                  title="Product Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section id="gallery" className="py-20 bg-white scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">Product Gallery</h2>
              <div className="h-1 w-24 bg-jost-orange mx-auto"></div>
            </div>

            <div className="relative">
              <div className="relative h-[500px] rounded-xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-50 to-gray-100">
                <Image
                  src={product.images[activeImageIndex] || "/placeholder.svg"}
                  alt={`${product.name} view ${activeImageIndex + 1}`}
                  fill
                  className="object-contain p-8"
                />

                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
                >
                  <ChevronLeft className="w-6 h-6 text-jost-blue" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all"
                >
                  <ChevronRight className="w-6 h-6 text-jost-blue" />
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {activeImageIndex + 1} / {product.images.length}
                </div>
              </div>

              <div className="mt-8 relative">
                {/* Slideshow Container */}
                <div className="relative overflow-hidden">
                  <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${slidePosition * (100 / 3)}%)` }}
                  >
                    {product.images.slice(slidePosition, slidePosition + 3).map((img: string, index: number) => null)}
                  </div>
                </div>

                {/* Slideshow Navigation Arrows */}
                {product.images.length > 3 && (
                  <>
                    <button
                      onClick={prevSlide}
                      disabled={!canSlidePrev}
                      className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all z-10 ${
                        canSlidePrev
                          ? "bg-jost-blue hover:bg-jost-blue/90 text-white"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={nextSlide}
                      disabled={!canSlideNext}
                      className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all z-10 ${
                        canSlideNext
                          ? "bg-jost-blue hover:bg-jost-blue/90 text-white"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Slideshow Indicator Dots */}
                {product.images.length > 3 && (
                  <div className="flex justify-center gap-2 mt-4">
                    {Array.from({ length: Math.ceil(product.images.length - 2) }).map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setSlidePosition(index)}
                        className={`h-1.5 rounded-full transition-all ${
                          slidePosition === index ? "w-6 bg-jost-orange" : "w-1.5 bg-gray-300 hover:bg-gray-400"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section id="specifications" className="py-20 bg-jost-light-blue scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">Technical Specifications</h2>
              <div className="h-1 w-24 bg-jost-orange mx-auto mb-6"></div>
              <p className="text-lg text-gray-700">Detailed technical information and specifications</p>
            </div>

            <div className="bg-white rounded-xl shadow-xl overflow-hidden">
              {/* Spec Tabs */}
              <div className="flex border-b border-gray-200 overflow-x-auto">
                {Object.keys(product.specifications).map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveSpecTab(category)}
                    className={`flex-1 min-w-[200px] px-6 py-4 font-semibold text-sm transition-all ${
                      activeSpecTab === category
                        ? "bg-jost-light-blue text-jost-blue border-b-3 border-jost-orange"
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Spec Content */}
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  {product.specifications[activeSpecTab].map((spec: any, index: number) => (
                    <div key={index} className="flex justify-between items-center py-4 border-b border-gray-200">
                      <span className="font-semibold text-gray-700">{spec.label}</span>
                      <span className="text-jost-blue font-bold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spare Parts & Service Section */}
      <section id="spare-parts" className="py-20 bg-white scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">Spare Parts & Service</h2>
              <div className="h-1 w-24 bg-jost-orange mx-auto mb-6"></div>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Comprehensive spare parts catalog and repair kits for {product.name}. All components are engineered to
                OEM specifications for optimal performance and longevity.
              </p>
            </div>

            <div className="mb-12"></div>

            <div className="bg-white rounded-xl shadow-xl overflow-hidden">
              {/* Tab Navigation */}
              <div className="flex border-b-2 border-gray-200 bg-gray-50">
                <button
                  onClick={() => setActivePartsTab("spare-parts")}
                  className={`flex-1 px-8 py-5 font-bold text-base transition-all relative ${
                    activePartsTab === "spare-parts"
                      ? "bg-white text-jost-blue"
                      : "text-gray-600 hover:text-jost-blue hover:bg-gray-100"
                  }`}
                >
                  Spare Parts
                  {activePartsTab === "spare-parts" && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-jost-orange"></div>
                  )}
                </button>
                <button
                  onClick={() => setActivePartsTab("repair-kits")}
                  className={`flex-1 px-8 py-5 font-bold text-base transition-all relative ${
                    activePartsTab === "repair-kits"
                      ? "bg-white text-jost-blue"
                      : "text-gray-600 hover:text-jost-blue hover:bg-gray-100"
                  }`}
                >
                  Repair & Retrofit Kits
                  {activePartsTab === "repair-kits" && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-jost-orange"></div>
                  )}
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-8">
                {/* Spare Parts Tab */}
                {activePartsTab === "spare-parts" && (
                  <div className="space-y-6">
                    <div className="mb-8">
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 shadow-lg">
                        <div className="relative h-[400px] rounded-lg overflow-hidden">
                          <Image
                            src="/images/design-mode/image(2).png"
                            alt={`${product.name} Spare Parts Diagram`}
                            fill
                            className="object-contain"
                          />
                        </div>
                        <p className="text-center text-sm text-gray-600 mt-4">
                          Exploded view diagram showing all spare parts locations
                        </p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-3xl font-bold text-jost-blue mb-2">Individual Spare Parts</h3>
                      <p className="text-gray-700 text-lg">Complete catalog of replacement parts for {product.name}</p>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                      <table className="w-full">
                        <thead className="bg-jost-light-blue">
                          <tr>
                            <th className="px-6 py-4 text-left text-sm font-bold text-jost-blue">Item</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-jost-blue">Description</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-jost-blue">Remark</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-jost-blue">Order No.</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-jost-blue">per JSK</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {[
                            { item: "01", desc: "Socket head bolt", remark: "", orderNo: "SK 2121-07", qty: "3" },
                            { item: "02", desc: "Wearing ring", remark: "with D1", orderNo: "SK 2121-51", qty: "1" },
                            { item: "03", desc: "Spring hook", remark: "", orderNo: "SK 1436", qty: "1" },
                            { item: "04", desc: "Adjusting screw", remark: "", orderNo: "SK 2905-51", qty: "1" },
                            { item: "05", desc: "Latch", remark: "compl.", orderNo: "SKE031215200", qty: "1" },
                            { item: "06", desc: "Tension spring", remark: "", orderNo: "SK 847", qty: "1" },
                            { item: "07", desc: "Bolt", remark: "", orderNo: "SK 2106-67", qty: "1" },
                            {
                              item: "08",
                              desc: "Lock jaw",
                              remark: "with D1, 06, 07",
                              orderNo: "SK 2921-10",
                              qty: "1",
                            },
                            { item: "09", desc: "Double tension spring", remark: "", orderNo: "SK 3105-20", qty: "1" },
                            { item: "10", desc: "Locking bolt", remark: "", orderNo: "SK 2905-06", qty: "1" },
                            { item: "11", desc: "Lever", remark: "with 12 + 13", orderNo: "SK 2107-25", qty: "1" },
                            { item: "12", desc: "Bar bolt", remark: "compl.", orderNo: "SK 2921-02", qty: "1" },
                            {
                              item: "13",
                              desc: "Fastening screw for handle",
                              remark: "compl.",
                              orderNo: "SK 1513",
                              qty: "1",
                            },
                            {
                              item: "14",
                              desc: "Short handle",
                              remark: "compl. for type K",
                              orderNo: "SK 2905-111",
                              qty: "1",
                            },
                            {
                              item: "15",
                              desc: "Pedestal BH 150 (ISO)",
                              remark: "",
                              orderNo: "SKE501530001",
                              qty: "2",
                            },
                            {
                              item: "15",
                              desc: "Pedestal BH 172 (ISO)",
                              remark: "",
                              orderNo: "SKE501540001",
                              qty: "2",
                            },
                            {
                              item: "15",
                              desc: "Pedestal BH 185 (ISO)",
                              remark: "",
                              orderNo: "SKE501550001",
                              qty: "2",
                            },
                            { item: "15", desc: "Pedestal BH 205 (ISO)", remark: "", orderNo: "SK 2904-105", qty: "2" },
                            {
                              item: "15",
                              desc: "Pedestal BH 225 (ISO)",
                              remark: "",
                              orderNo: "SKE011880000",
                              qty: "2",
                            },
                            { item: "16", desc: "Rubber bushing", remark: "compl.", orderNo: "SK 2905-94", qty: "2" },
                            { item: "17", desc: "Pivot pin", remark: "with Plug", orderNo: "SK 2904-99", qty: "2" },
                            { item: "18", desc: "Hexagon bolts", remark: "compl.", orderNo: "SK 2921-038", qty: "2" },
                            {
                              item: "19",
                              desc: "Locking bolt",
                              remark: "compl. for type J",
                              orderNo: "SK 2905-106",
                              qty: "1",
                            },
                            {
                              item: "20",
                              desc: "Latch cord",
                              remark: "compl. for type J",
                              orderNo: "SK 3521-02",
                              qty: "1",
                            },
                            {
                              item: "21",
                              desc: "Hexagon bolt",
                              remark: "compl. for type J",
                              orderNo: "SK 2421-50",
                              qty: "1",
                            },
                            {
                              item: "22",
                              desc: "Long handle",
                              remark: "compl. for type J",
                              orderNo: "SK 3105-113",
                              qty: "1",
                            },
                          ].map((row, index) => (
                            <tr key={index} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 text-sm font-semibold text-jost-blue">{row.item}</td>
                              <td className="px-6 py-4 text-sm text-gray-700">{row.desc}</td>
                              <td className="px-6 py-4 text-sm text-gray-600">{row.remark}</td>
                              <td className="px-6 py-4 text-sm font-mono text-gray-700">{row.orderNo}</td>
                              <td className="px-6 py-4 text-sm text-center text-gray-700">{row.qty}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Repair Kits Tab */}
                {activePartsTab === "repair-kits" && (
                  <div className="space-y-6">
                    <div className="mb-8">
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 shadow-lg">
                        <div className="relative h-[300px] rounded-lg overflow-hidden">
                          <Image
                            src="/jsk36dv-repair-kits-components.png"
                            alt="Repair and Retrofit Kits Components"
                            fill
                            className="object-contain"
                          />
                        </div>
                        <p className="text-center text-sm text-gray-600 mt-4">
                          Individual components included in repair and retrofit kits
                        </p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-3xl font-bold text-jost-blue mb-2">Repair and Retrofit Kits</h3>
                      <p className="text-gray-700 text-lg">
                        Pre-assembled kits for common maintenance and repair operations
                      </p>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                      <table className="w-full">
                        <thead className="bg-jost-light-blue">
                          <tr>
                            <th className="px-6 py-4 text-left text-sm font-bold text-jost-blue">Pos</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-jost-blue">Description</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-jost-blue">Article No.</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {[
                            { pos: "01, 02, 06, 07, 08", desc: "Repair kit for lock", articleNo: "SK 3221-50" },
                            { pos: "01, 02", desc: "Repair kit for lock", articleNo: "SK 2121-51" },
                            { pos: "06, 07, 08", desc: "Repair kit for lock", articleNo: "SK 3221-52" },
                            {
                              pos: "01, 02, 03, 06, 07, 08, 13",
                              desc: "Repair kit for lock",
                              articleNo: "SK 3121-50",
                            },
                            { pos: "01, 02, 06, 07, 08, 13", desc: "Repair kit for lock", articleNo: "SK 3121-51" },
                            { pos: "16, 17, 18", desc: "Repair kit for bearing", articleNo: "SK 2921-051" },
                            { pos: "20, 21, 22", desc: "Handle extension compl.", articleNo: "SK 2921-031" },
                            { pos: "23", desc: "Lubrication adapter", articleNo: "SKE005740000" },
                            { pos: "02", desc: "Extraction tool for bearing", articleNo: "J 919/2" },
                          ].map((row, index) => (
                            <tr key={index} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 text-sm font-semibold text-jost-blue">{row.pos}</td>
                              <td className="px-6 py-4 text-sm text-gray-700">{row.desc}</td>
                              <td className="px-6 py-4 text-sm font-mono text-gray-700">{row.articleNo}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="bg-blue-50 border-l-4 border-jost-blue rounded-lg p-6 mt-6">
                      <div className="flex items-start gap-4">
                        <Shield className="w-6 h-6 text-jost-blue flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-bold text-jost-blue mb-2">Repair Kit Benefits</h4>
                          <ul className="space-y-2 text-gray-700">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-jost-orange flex-shrink-0 mt-0.5" />
                              <span>Pre-assembled kits save time and reduce installation errors</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-jost-orange flex-shrink-0 mt-0.5" />
                              <span>All components tested together for optimal compatibility</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-jost-orange flex-shrink-0 mt-0.5" />
                              <span>Cost-effective compared to ordering individual parts</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Additional Information */}
            <div className="bg-jost-light-blue rounded-xl p-8 mt-12">
              <div className="flex items-start gap-4">
                <FileText className="w-6 h-6 text-jost-blue flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-semibold text-jost-blue">Note:</span> Spare parts for sensoric systems, please
                    refer to our{" "}
                    <a href="#" className="text-jost-orange hover:underline font-semibold">
                      sensor coupling documentation
                    </a>
                    . All parts are available through authorized JOST distributors worldwide.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA for Parts Ordering */}
            <div className="mt-12 text-center">
              <div className="inline-flex flex-wrap gap-4 justify-center">
                <Button size="lg" className="bg-jost-orange hover:bg-jost-orange/90 text-white font-bold px-8">
                  <Mail className="w-5 h-5 mr-2" />
                  Order Parts
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-jost-blue text-jost-blue hover:bg-jost-light-blue font-bold px-8 bg-transparent"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Parts Catalog
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section
        id="advantages"
        className="py-20 bg-gradient-to-br from-jost-dark-gray via-jost-blue to-jost-dark-gray text-white relative overflow-hidden scroll-mt-32"
      >
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)",
            }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-4">Key Advantages</h2>
              <div className="h-1 w-24 bg-jost-orange mx-auto mb-6"></div>
              <p className="text-2xl text-white/90">Why choose {product.name}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 max-w-5xl mx-auto">
              {product.advantages.map((advantage: string, index: number) => {
                // Assign icons based on keywords in the advantage text
                let IconComponent = CheckCircle2
                let iconColor = "text-jost-orange"

                if (advantage.toLowerCase().includes("weight") || advantage.toLowerCase().includes("lightweight")) {
                  IconComponent = Weight
                  iconColor = "text-blue-400"
                } else if (advantage.toLowerCase().includes("cost") || advantage.toLowerCase().includes("efficiency")) {
                  IconComponent = DollarSign
                  iconColor = "text-green-400"
                } else if (
                  advantage.toLowerCase().includes("maintenance") ||
                  advantage.toLowerCase().includes("service")
                ) {
                  IconComponent = Wrench
                  iconColor = "text-purple-400"
                } else if (
                  advantage.toLowerCase().includes("durability") ||
                  advantage.toLowerCase().includes("protection")
                ) {
                  IconComponent = Shield
                  iconColor = "text-red-400"
                } else if (
                  advantage.toLowerCase().includes("performance") ||
                  advantage.toLowerCase().includes("operation")
                ) {
                  IconComponent = Zap
                  iconColor = "text-yellow-400"
                } else if (
                  advantage.toLowerCase().includes("compatible") ||
                  advantage.toLowerCase().includes("integration")
                ) {
                  IconComponent = Settings
                  iconColor = "text-cyan-400"
                } else if (
                  advantage.toLowerCase().includes("warranty") ||
                  advantage.toLowerCase().includes("quality")
                ) {
                  IconComponent = Award
                  iconColor = "text-amber-400"
                } else if (advantage.toLowerCase().includes("time") || advantage.toLowerCase().includes("quick")) {
                  IconComponent = Clock
                  iconColor = "text-indigo-400"
                } else if (
                  advantage.toLowerCase().includes("capacity") ||
                  advantage.toLowerCase().includes("payload")
                ) {
                  IconComponent = TrendingUp
                  iconColor = "text-emerald-400"
                }

                return (
                  <div key={index} className="flex items-start gap-4 group">
                    {/* Icon as bullet point */}
                    <div className="flex-shrink-0 mt-1">
                      <IconComponent className={`w-6 h-6 ${iconColor} group-hover:scale-110 transition-transform`} />
                    </div>

                    {/* Advantage text */}
                    <p className="text-white/90 leading-relaxed text-lg">{advantage}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-br from-jost-blue to-jost-dark-gray text-white scroll-mt-32"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold">Ready to Learn More?</h2>
            <p className="text-xl text-white/90">
              Contact our technical team for detailed specifications, pricing information, and expert consultation
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-jost-orange hover:bg-jost-orange/90 text-white font-bold px-8">
                <Phone className="w-5 h-5 mr-2" />
                Contact Sales
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur font-bold px-8"
              >
                <FileText className="w-5 h-5 mr-2" />
                Technical Documentation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur font-bold px-8"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Datasheet
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

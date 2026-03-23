"use client"

import { useState, useEffect, useMemo } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Breadcrumb from "@/components/breadcrumb"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Download,
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  Settings,
  Info,
  Truck,
  Weight,
  Gauge,
  Filter,
  SlidersHorizontal,
  Grid3x3,
  List,
  Award,
} from "lucide-react"
import Link from "next/link"

export default function JSK37UFifthWheelPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isSticky, setIsSticky] = useState(false)
  const [activeApplicationRange, setActiveApplicationRange] = useState("all")
  const [sortBy, setSortBy] = useState<"name" | "load" | "dvalue">("name")
  const [filterByRange, setFilterByRange] = useState<string[]>([])
  const [filterByFeatures, setFilterByFeatures] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<"table" | "cards">("cards")
  const [showFilters, setShowFilters] = useState(false)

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

  const keyFeatures = {
    "2inch": [
      {
        icon: Truck,
        title: "Standard Duty Performance",
        description: "Optimized for general commercial vehicle applications with reliable performance",
      },
      {
        icon: Settings,
        title: "Versatile Applications",
        description: "Suitable for regional distribution, light-haul transport, and diverse vehicle configurations",
      },
      {
        icon: CheckCircle2,
        title: "Cost-Effective Solution",
        description: "Excellent value proposition with proven reliability and low total cost of ownership",
      },
    ],
    "3.5inch": [
      {
        icon: Weight,
        title: "Extreme Load Capacity",
        description: "Up to 74 tonnes imposed load for the most demanding applications",
      },
      {
        icon: Gauge,
        title: "High D-Value",
        description: "D-values up to 400 kN for superior coupling force",
      },
      {
        icon: Truck,
        title: "Versatile Applications",
        description: "Suitable for construction, mining, and heavy industrial transport",
      },
    ],
    "dual-height": [
      {
        icon: Settings,
        title: "Adjustable Height",
        description: "Dual-height configuration for versatile trailer coupling options",
      },
      {
        icon: Truck,
        title: "Flexible Configuration",
        description: "Adapt to different trailer heights without compromising performance",
      },
      {
        icon: CheckCircle2,
        title: "Optimized Weight Distribution",
        description: "Improved load distribution across multiple trailer configurations",
      },
    ],
    sliders: [
      {
        icon: Settings,
        title: "Optimized Weight Distribution",
        description: "Sliding mechanism allows precise weight distribution adjustment",
      },
      {
        icon: Truck,
        title: "Enhanced Maneuverability",
        description: "Improved turning radius and vehicle handling characteristics",
      },
      {
        icon: Gauge,
        title: "Flexible Positioning",
        description: "Multiple locking positions for compliance with bridge laws and regulations",
      },
    ],
  }

  const applicationRanges = {
    "2inch": {
      title: '2" Fifth wheel couplings',
      description: "Standard duty fifth wheel couplings for general commercial vehicle applications",
      products: [
        {
          name: "JSK 26 D",
          code: "JSK 26 D",
          image: "/fifth-wheel-coupling-system-industrial-equipment.jpg",
          description:
            'Compact 2" fifth wheel coupling for distribution traffic. Robust pressed steel design. Approved for forced steering semi-trailers. Lightweight 2" cast fifth wheel coupling. Especially suitable for long distance transport, tank or silo trailers. Single handed operation with latch security system.',
          tags: ["fifth wheel coupling"],
          imposedLoad: "8 t",
          dValue: "124 kN",
          steeringAxles: "yes",
          pivotBearing: "Pivot bearing",
          mountingHeight: "120 mm",
          maintenance: "C, W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "-",
          approval: "E22 R55",
        },
        {
          name: "JSK 34 H",
          code: "JSK 34 H",
          image: "/fifth-wheel-coupling-industrial.jpg",
          description:
            'Lightweight 2" cast fifth wheel coupling. Especially suitable for long distance transport, tank or silo trailers. Single handed operation with latch security system.',
          tags: ["fifth wheel coupling", "lightweight"],
          imposedLoad: "10 t",
          dValue: "130 kN",
          steeringAxles: "yes",
          pivotBearing: "Pivot bearing",
          mountingHeight: "120 / 185 mm²",
          maintenance: "C, W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "-",
          approval: "E22 R55",
        },
        {
          name: "JSK 36 DV",
          code: "JSK 36 DV",
          image:
            "https://www.jostinformationcentre.com/static/upload/picturegallery/49/50/A050_JSK36DV3_Sattelkupplung.jpg",
          description:
            '2" fifth wheel coupling in weight optimised pressed steel design. Tappets for correct positioning of king pin during hitching. Available with Fleetmaster Handle. Especially light 2" fifth wheel cast coupling with slide bearing for long-distance transport. Very low mounting height. Flashtronic as standard (EV).',
          tags: ["fifth wheel coupling", "fleetmaster handle"],
          imposedLoad: "10 t",
          dValue: "124 kN",
          steeringAxles: "yes",
          pivotBearing: "Pivot bearing",
          mountingHeight: "150, 165, 185, 200, 220 mm",
          maintenance: "W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "-",
          approval: "E22 R55",
        },
        {
          name: "JSK 42 MK",
          code: "JSK 42 MK",
          image: "/fifth-wheel-coupling-system-industrial-equipment.jpg",
          description:
            'Especially light 2" fifth wheel cast coupling with slide bearing for long-distance transport. Very low mounting height. Flashtronic as standard (EV). Weight-optimised 2" fifth wheel cast coupling. Weight-optimised version for fitting to the frame or subframe. Protects the chassis dues to its longitudinal elasticity (lateral movement).',
          tags: ["fifth wheel coupling", "lightweight"],
          imposedLoad: "13 t",
          dValue: "144 kN",
          steeringAxles: "yes",
          pivotBearing: "Slide bearing",
          mountingHeight: "145 mm",
          maintenance: "C, W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "yes",
          approval: "E22 R55",
        },
        {
          name: "JSK 40 K",
          code: "JSK 40 K",
          image: "/fifth-wheel-coupling-industrial.jpg",
          description:
            'Light 2" fifth wheel cast coupling with slide bearing. Low-maintenance version with top plate liner and a LubeTronic 1Point for automatic lubrification of lock jaw.',
          tags: ["fifth wheel coupling", "fleetmaster handle"],
          imposedLoad: "12 t",
          dValue: "140 kN",
          steeringAxles: "yes",
          pivotBearing: "Slide bearing",
          mountingHeight: "145 mm",
          maintenance: "W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "yes",
          approval: "E22 R55",
        },
        {
          name: "JSK 42 K",
          code: "JSK 42 K",
          image: "/premium-fifth-wheel-coupling.jpg",
          description:
            'Robust and universal 2" cast fifth wheel coupling. Especially for use under poor road conditions. Also suitable for use in site traffic.',
          tags: ["fifth wheel coupling"],
          imposedLoad: "13 t",
          dValue: "144 kN",
          steeringAxles: "yes",
          pivotBearing: "Slide bearing",
          mountingHeight: "145 mm",
          maintenance: "C, W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "yes",
          approval: "E22 R55",
        },
        {
          name: "JSK 37 C",
          code: "JSK 37 C",
          image: "/fifth-wheel-coupling-system-industrial-equipment.jpg",
          description:
            'Robust 2" fifth wheel cast coupling with rubber mounting. Low maintenance with plastic top plate liner and a lubricating point for the lock.',
          tags: ["fifth wheel coupling", "poor road supported"],
          imposedLoad: "10 t",
          dValue: "124 kN",
          steeringAxles: "yes",
          pivotBearing: "Pivot bearing",
          mountingHeight: "150, 165, 185, 200, 220 mm",
          maintenance: "W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "-",
          approval: "E22 R55",
        },
        {
          name: "JSK 37 E",
          code: "JSK 37 E",
          image: "/fifth-wheel-coupling-industrial.jpg",
          description:
            'Especially robust heavy duty fifth wheel coupling. Especially for use on poor road conditions. Retrofittable from 2" or 3½" and vice versa.',
          tags: ["fifth wheel coupling", "low maintenance"],
          imposedLoad: "13 t",
          dValue: "144 kN",
          steeringAxles: "yes",
          pivotBearing: "Slide bearing",
          mountingHeight: "145 mm",
          maintenance: "C, W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "yes",
          approval: "E22 R55",
        },
      ],
    },
    "3.5inch": {
      title: '3½" Heavy duty – Fifth wheel couplings',
      description:
        "Heavy-duty fifth wheel couplings engineered for extreme load capacities and demanding applications. Designed for long-haul transport, construction, and heavy industrial operations.",
      products: [
        {
          name: "JSK 38 C",
          code: "JSK 38 C",
          image: "/fifth-wheel-coupling-system-industrial-equipment.jpg",
          description:
            'Especially robust heavy duty fifth wheel coupling. Especially for use on poor road conditions. Retrofittable from 2" or 3½" and vice versa.',
          tags: ['3½" heavy duty', "poor road supported"],
          kingpinSize: '2" / 3½"',
          kingPin: '2" / 3½"',
          imposedLoad: "28 / 36 t",
          dValue: "170 / 260 kN",
          steeringWedges: "yes",
          bearing: "Rubber bearing",
          mountingHeight: "160, 190, 250 mm",
          maintenance: "M, Z",
          lubeTronic1Point: "-",
          lubeTronic5Point: "-",
          flashTronic: "-",
          sensoric: "-",
          sksKks: "-",
          approval: "ECE-R55",
        },
        {
          name: "JSK 38 G",
          code: "JSK 38 G",
          image: "/fifth-wheel-coupling-industrial.jpg",
          description:
            'Especially robust heavy duty fifth wheel coupling. The cardan bearing allows the semi-trailer to be used off-road without distortion. Retrofittable from 2" or 3½" and vice versa.',
          tags: ['3½" heavy duty', "off-road supported"],
          kingpinSize: '2" / 3½"',
          kingPin: '2" / 3½"',
          imposedLoad: "28 / 36 t",
          dValue: "170 / 260 kN",
          steeringWedges: "yes",
          bearing: "Cardan bearing",
          mountingHeight: "290 mm",
          maintenance: "M, Z",
          lubeTronic1Point: "-",
          lubeTronic5Point: "yes",
          flashTronic: "-",
          sensoric: "-",
          sksKks: "-",
          approval: "ECE-R55",
        },
        {
          name: "JSK 50 E",
          code: "JSK 50 E",
          image: "/premium-fifth-wheel-coupling.jpg",
          description:
            'Heavy duty fifth wheel coupling made of cast steel. For highest loads. For 3½" king pins. Super heavy duty fifth wheel coupling with pivot bearing. Especially suitable for mining. For 3½" king pins KZ 5216.',
          tags: ['3½" heavy duty'],
          kingpinSize: '3½"',
          kingPin: '3½"',
          imposedLoad: "50 t",
          dValue: "300 kN",
          steeringWedges: "yes",
          bearing: "Pivot bearing",
          mountingHeight: "190 mm",
          maintenance: "M, Z",
          lubeTronic1Point: "-",
          lubeTronic5Point: "-",
          flashTronic: "-",
          sensoric: "-",
          sksKks: "-",
          approval: "ECE-R55",
        },
        {
          name: "JSK 52 D",
          code: "JSK 52 D",
          image: "/industrial-truck-equipment.jpg",
          description:
            'Super heavy duty fifth wheel coupling with pivot bearing. Especially suitable for mining. For 3½" king pins KZ 5216.',
          tags: ['3½" heavy duty', "mining"],
          kingpinSize: '3½"',
          kingPin: '3½"',
          imposedLoad: "74 t",
          dValue: "400 kN",
          steeringWedges: "yes",
          bearing: "Pivot bearing",
          mountingHeight: "196 mm",
          maintenance: "M",
          lubeTronic1Point: "-",
          lubeTronic5Point: "-",
          flashTronic: "-",
          sensoric: "-",
          sksKks: "-",
          approval: "ADR",
        },
      ],
    },
    "dual-height": {
      title: "Dual-height fifth wheel systems",
      description: "Adjustable height systems for versatile trailer coupling configurations",
      products: [
        {
          name: "JSK DH",
          code: "JSK DH",
          image: "/fifth-wheel-coupling-industrial.jpg",
          description:
            "The dual-height fifth wheel system allows both megatrailers and conventional semi-trailers to be used on lowdeck tractor units. Low weight. Suitable for all standard hole pattern types. Optimum protection against corrosion thanks to E-coating.",
          tags: ["dual-height fifth wheel"],
          imposedLoad: "12 t",
          dValue: "140 kN",
          steeringAxles: "yes",
          pivotBearing: "Pivot bearing",
          mountingHeight: "120 / 185 mm",
          maintenance: "C, W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "-",
          approval: "E22 R55",
        },
      ],
    },
    sliders: {
      title: "Sliders",
      description: "Sliding fifth wheel systems for optimized weight distribution and maneuverability",
      products: [
        {
          name: "JSK SL",
          code: "JSK SL/PO",
          image: "/fifth-wheel-coupling-system-industrial-equipment.jpg",
          description:
            "Low weight. Suitable for all standard hole pattern types. Optimum protection against corrosion thanks to E-coating. Heavy duty slider. Especially robust. 8 slide positions.",
          tags: ["e-coating", "slider", "low weight"],
          imposedLoad: "12 t",
          dValue: "135 kN",
          steeringAxles: "yes",
          pivotBearing: "Pivot bearing",
          mountingHeight: "Variable",
          maintenance: "C, W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "-",
          approval: "E22 R55",
        },
        {
          name: "EV HD",
          code: "EVHD",
          image: "/fifth-wheel-coupling-industrial.jpg",
          description: "Heavy duty slider. Especially robust. 8 slide positions.",
          tags: ["heavy duty slider"],
          imposedLoad: "15 t",
          dValue: "160 kN",
          steeringAxles: "yes",
          pivotBearing: "Slide bearing",
          mountingHeight: "Variable",
          maintenance: "W",
          lubeGrease: "yes",
          flashTronic: "yes",
          sensors: "yes",
          sksKks: "yes",
          approval: "E22 R55",
        },
      ],
    },
  }

  const allProducts = useMemo(() => {
    const products: any[] = []
    Object.entries(applicationRanges).forEach(([rangeId, range]) => {
      range.products.forEach((product: any) => {
        products.push({
          ...product,
          rangeId,
          rangeTitle: range.title,
        })
      })
    })
    return products
  }, [])

  const filteredAndSortedProducts = useMemo(() => {
    let products =
      activeApplicationRange === "all"
        ? allProducts
        : applicationRanges[activeApplicationRange as keyof typeof applicationRanges].products.map((p: any) => ({
            ...p,
            rangeId: activeApplicationRange,
            rangeTitle: applicationRanges[activeApplicationRange as keyof typeof applicationRanges].title,
          }))

    // Apply range filter
    if (filterByRange.length > 0 && activeApplicationRange === "all") {
      products = products.filter((p: any) => filterByRange.includes(p.rangeId))
    }

    // Apply feature filters
    if (filterByFeatures.length > 0) {
      products = products.filter((p: any) => {
        return filterByFeatures.every((feature) => {
          if (feature === "sensors" && p.sensors === "yes") return true
          if (feature === "flashtronic" && p.flashTronic === "yes") return true
          if (feature === "lubegrease" && p.lubeGrease === "yes") return true
          if (feature === "skskks" && p.sksKks === "yes") return true
          return false
        })
      })
    }

    // Sort products
    products.sort((a: any, b: any) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name)
      } else if (sortBy === "load") {
        const loadA = Number.parseFloat(a.imposedLoad)
        const loadB = Number.parseFloat(b.imposedLoad)
        return loadB - loadA
      } else if (sortBy === "dvalue") {
        const dvalueA = Number.parseFloat(a.dValue)
        const dvalueB = Number.parseFloat(b.dValue)
        return dvalueB - dvalueA
      }
      return 0
    })

    return products
  }, [activeApplicationRange, allProducts, filterByRange, filterByFeatures, sortBy])

  const currentRange =
    activeApplicationRange === "all"
      ? {
          title: "All Fifth Wheel Couplings",
          description: "Browse our complete range of fifth wheel coupling systems across all application categories",
        }
      : applicationRanges[activeApplicationRange as keyof typeof applicationRanges]
  const currentFeatures =
    activeApplicationRange === "all" ? [] : keyFeatures[activeApplicationRange as keyof typeof keyFeatures]

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gradient-to-br from-jost-blue via-jost-blue to-jost-dark-gray overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)",
            }}
          />
        </div>

        <div className="container mx-auto px-6 h-full flex items-center relative z-10">
          <div className="max-w-4xl space-y-6 text-white">
            <div className="inline-block px-4 py-2 bg-jost-orange rounded text-sm font-bold uppercase tracking-wider">
              Fifth Wheel Couplings
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-balance">Fifth Wheel Coupling Systems</h1>
            <p className="text-xl text-white/90 leading-relaxed text-pretty max-w-3xl">
              Comprehensive range of fifth wheel coupling systems for commercial vehicles. Industry-leading technology
              with proven reliability since 1956.
            </p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Transport", href: "/transport" },
          { label: "Fifth Wheel Couplings", href: "/products/jsk37u-fifth-wheel" },
        ]}
      />

      {/* Sticky Navigation */}
      <nav
        className={`sticky top-[60px] z-35 bg-white border-b border-gray-200 transition-all duration-300 ${
          isSticky ? "shadow-lg" : ""
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-8 overflow-x-auto">
            {[
              { id: "product-overview", label: "Product Overview" },
              { id: "products", label: "Product Range" },
              { id: "design", label: "Design & Components" },
              { id: "advantages", label: "Advantages" },
              { id: "specifications", label: "Technical Specifications" },
              { id: "accessories", label: "Accessories" },
              { id: "support", label: "Support" },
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

      {/* Range of Application Section */}

      {/* Product Overview Section */}
      <section id="product-overview" className="py-20 bg-gradient-to-br from-gray-50 to-white scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">About JOST Fifth Wheel Couplings</h2>
              <div className="h-1 w-24 bg-jost-orange mx-auto mb-6"></div>
              <p className="text-xl text-gray-700">60 years of innovation and excellence in coupling technology</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-jost-orange">
                  <h3 className="text-2xl font-bold text-jost-blue mb-4 flex items-center gap-3">
                    <Award className="w-8 h-8 text-jost-orange" />
                    Heritage & Innovation
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    JOST submitted the patent application for the first cast steel fifth wheel coupling almost 60 years
                    ago. Since then, JOST's fifth wheel couplings have been a success story around the world.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    All renowned vehicle manufacturers put their trust in JOST's expertise and performance. The
                    extensive product range and high quality are just as crucial for the customer's trust as the
                    company's innovative skill and reliable global supply of finished and spare parts.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-jost-blue">
                  <h3 className="text-2xl font-bold text-jost-blue mb-4 flex items-center gap-3">
                    <Settings className="w-8 h-8 text-jost-orange" />
                    Comprehensive Product Range
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    JOST provides fifth wheel couplings for any application. This includes weight-optimised pressed
                    metal and robust cast steel couplings for imposed loads between 6 and 74 tonnes.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Almost all variants are available with a large selection of pedestals in all common heights and with
                    all common hole patterns for plate and frame assembly. Depending on the model and height, it is
                    possible to reduce the weight by up to 100 kg.
                  </p>
                </div>
              </div>
            </div>

            {/* Key Features Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-orange/10 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-jost-orange" />
                </div>
                <h4 className="text-xl font-bold text-jost-blue mb-3">Secure Operation</h4>
                <p className="text-gray-700 leading-relaxed">
                  Different sensory variants that build on one another guarantee secure operation under all conditions,
                  ensuring maximum safety and reliability.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-jost-blue" />
                </div>
                <h4 className="text-xl font-bold text-jost-blue mb-3">LubeTronic Solutions</h4>
                <p className="text-gray-700 leading-relaxed">
                  Automatic lubrication solutions brought together in the LubeTronic product family save time and money
                  while ensuring optimal performance.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-orange/10 rounded-xl flex items-center justify-center mb-6">
                  <Weight className="w-8 h-8 text-jost-orange" />
                </div>
                <h4 className="text-xl font-bold text-jost-blue mb-3">Weight Optimization</h4>
                <p className="text-gray-700 leading-relaxed">
                  Advanced engineering allows weight reduction of up to 100 kg depending on model and height, improving
                  payload capacity and fuel efficiency.
                </p>
              </div>
            </div>

            {/* Technical Specifications Overview */}
            <div className="mt-16 bg-gradient-to-br from-jost-blue to-jost-dark-gray rounded-2xl p-12 text-white">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold mb-4">Technical Excellence</h3>
                <p className="text-xl text-white/90">
                  Engineered to meet the most demanding requirements across all applications
                </p>
              </div>

              <div className="grid md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-jost-orange mb-2">6-74t</div>
                  <div className="text-white/80 font-semibold">Imposed Load Range</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-jost-orange mb-2">100kg</div>
                  <div className="text-white/80 font-semibold">Weight Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-jost-orange mb-2">60+</div>
                  <div className="text-white/80 font-semibold">Years of Innovation</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-jost-orange mb-2">Global</div>
                  <div className="text-white/80 font-semibold">Parts Supply</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-20 bg-jost-light-blue scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">Product Application Ranges</h2>
              <div className="h-1 w-24 bg-jost-orange mb-6"></div>
              <p className="text-lg text-gray-700">
                Select an application range to view detailed product specifications and variants
              </p>
            </div>

            {/* Application Range Tabs */}
            <div className="bg-white rounded-t-lg shadow-lg overflow-hidden">
              <div className="flex flex-wrap border-b border-gray-200">
                <button
                  onClick={() => setActiveApplicationRange("all")}
                  className={`flex-1 min-w-[150px] px-6 py-4 font-semibold text-sm transition-all ${
                    activeApplicationRange === "all"
                      ? "bg-jost-light-blue text-jost-blue border-b-3 border-jost-orange"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  All Products
                </button>
                {[
                  { id: "2inch", label: '2" Fifth wheel couplings' },
                  { id: "3.5inch", label: '3½" Heavy duty – Fifth wheel couplings' },
                  { id: "dual-height", label: "Dual-height fifth wheel systems" },
                  { id: "sliders", label: "Sliders" },
                ].map((range) => (
                  <button
                    key={range.id}
                    onClick={() => setActiveApplicationRange(range.id)}
                    className={`flex-1 min-w-[200px] px-6 py-4 font-semibold text-sm transition-all ${
                      activeApplicationRange === range.id
                        ? "bg-jost-light-blue text-jost-blue border-b-3 border-jost-orange"
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>

              {/* Product Range Description */}
              <div className="bg-jost-light-blue p-6 border-b border-gray-200">
                <h3 className="text-2xl font-bold text-jost-blue mb-2">{currentRange.title}</h3>
                <p className="text-gray-700">{currentRange.description}</p>
              </div>

              <div className="bg-white p-6 border-b border-gray-200">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                        showFilters || filterByRange.length > 0 || filterByFeatures.length > 0
                          ? "bg-jost-orange text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <Filter className="w-4 h-4" />
                      Filters
                      {(filterByRange.length > 0 || filterByFeatures.length > 0) && (
                        <span className="bg-white text-jost-orange rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                          {filterByRange.length + filterByFeatures.length}
                        </span>
                      )}
                    </button>
                    <div className="text-sm text-gray-600">
                      <span className="font-semibold text-jost-blue">{filteredAndSortedProducts.length}</span> products
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Sort dropdown */}
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-gray-600" />
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-jost-orange"
                      >
                        <option value="name">Sort by Name</option>
                        <option value="load">Sort by Load Capacity</option>
                        <option value="dvalue">Sort by D-Value</option>
                      </select>
                    </div>

                    {/* View mode toggle */}
                    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                      <button
                        onClick={() => setViewMode("table")}
                        className={`p-2 rounded transition-all ${
                          viewMode === "table"
                            ? "bg-white text-jost-blue shadow-sm"
                            : "text-gray-600 hover:text-jost-blue"
                        }`}
                      >
                        <List className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setViewMode("cards")}
                        className={`p-2 rounded transition-all ${
                          viewMode === "cards"
                            ? "bg-white text-jost-blue shadow-sm"
                            : "text-gray-600 hover:text-jost-blue"
                        }`}
                      >
                        <Grid3x3 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Filter panel */}
                {showFilters && (
                  <div className="bg-gray-50 rounded-lg p-6 space-y-6">
                    {activeApplicationRange === "all" && (
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-3">Filter by Range</h4>
                        <div className="flex flex-wrap gap-3">
                          {[
                            { id: "2inch", label: '2" Couplings' },
                            { id: "3.5inch", label: '3½" Heavy Duty' },
                            { id: "dual-height", label: "Dual-Height" },
                            { id: "sliders", label: "Sliders" },
                          ].map((range) => (
                            <label key={range.id} className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={filterByRange.includes(range.id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilterByRange([...filterByRange, range.id])
                                  } else {
                                    setFilterByRange(filterByRange.filter((r) => r !== range.id))
                                  }
                                }}
                                className="w-4 h-4 text-jost-orange focus:ring-jost-orange rounded"
                              />
                              <span className="text-sm text-gray-700">{range.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h4 className="font-semibold text-gray-700 mb-3">Filter by Features</h4>
                      <div className="flex flex-wrap gap-3">
                        {[
                          { id: "sensors", label: "Sensors" },
                          { id: "flashtronic", label: "FlashTronic" },
                          { id: "lubegrease", label: "Lube/Grease" },
                          { id: "skskks", label: "SKS/KKS" },
                        ].map((feature) => (
                          <label key={feature.id} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={filterByFeatures.includes(feature.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFilterByFeatures([...filterByFeatures, feature.id])
                                } else {
                                  setFilterByFeatures(filterByFeatures.filter((f) => f !== feature.id))
                                }
                              }}
                              className="w-4 h-4 text-jost-orange focus:ring-jost-orange rounded"
                            />
                            <span className="text-sm text-gray-700">{feature.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {(filterByRange.length > 0 || filterByFeatures.length > 0) && (
                      <button
                        onClick={() => {
                          setFilterByRange([])
                          setFilterByFeatures([])
                        }}
                        className="text-sm text-jost-orange font-semibold hover:underline"
                      >
                        Clear all filters
                      </button>
                    )}
                  </div>
                )}
              </div>

              {activeApplicationRange !== "all" && currentFeatures.length > 0 && (
                <div className="bg-white p-8 border-b border-gray-200">
                  <h3 className="text-xl font-bold text-jost-blue mb-6">Key Features</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {currentFeatures.map((feature, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-jost-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <feature.icon className="w-6 h-6 text-jost-orange" />
                        </div>
                        <div>
                          <h4 className="font-bold text-jost-blue mb-1">{feature.title}</h4>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {viewMode === "table" ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-jost-blue text-white">
                        <th className="px-6 py-4 text-left font-semibold">
                          {activeApplicationRange === "3.5inch" ? "Fifth wheel couplings (Series)" : "Specifications"}
                        </th>
                        {filteredAndSortedProducts.map((model: any, index: number) => (
                          <th key={index} className="px-6 py-4 text-center font-semibold min-w-[200px]">
                            <div className="space-y-3">
                              <div className="relative h-24 mx-auto">
                                <Image
                                  src={model.image || "/placeholder.svg"}
                                  alt={model.name}
                                  fill
                                  className="object-contain"
                                />
                              </div>
                              <div className="text-lg font-bold">{model.name}</div>
                              {activeApplicationRange === "all" && (
                                <div className="text-xs font-normal text-white/80">{model.rangeTitle}</div>
                              )}
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {activeApplicationRange === "3.5inch" ? (
                        <>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Königszapfen</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600">
                                {model.kingpinSize}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">King pin</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600">
                                {model.kingPin}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Imposed load</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600 font-bold">
                                {model.imposedLoad}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">D-value</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600 font-bold">
                                {model.dValue}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">
                              Suitable for use with steering wedges
                            </td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center">
                                {model.steeringWedges === "yes" ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Bearing</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600">
                                {model.bearing}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Mounting height</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600 text-sm">
                                {model.mountingHeight}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Maintenance</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600">
                                {model.maintenance}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">LubeTronic 1Point</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-400">
                                {model.lubeTronic1Point}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">LubeTronic 5Point</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center">
                                {model.lubeTronic5Point === "yes" ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">FlashTronic</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-400">
                                {model.flashTronic}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Sensoric</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-400">
                                {model.sensoric}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Approval</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600 font-semibold">
                                {model.approval}
                              </td>
                            ))}
                          </tr>
                        </>
                      ) : (
                        <>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Imposed load</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600">
                                {model.imposedLoad}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">D-value</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600">
                                {model.dValue}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">
                              Suitable for use with steering axles
                            </td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center">
                                {model.steeringAxles === "yes" ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Pivot bearing</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600">
                                {model.pivotBearing}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Mounting height</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600 text-sm">
                                {model.mountingHeight}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Maintenance</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600">
                                {model.maintenance}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Lube/Grease (Schott)</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center">
                                {model.lubeGrease === "yes" ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">FlashTronic</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center">
                                {model.flashTronic === "yes" ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Sensors</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center">
                                {model.sensors === "yes" ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">SKS / KKS</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center">
                                {model.sksKks === "yes" ? (
                                  <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                            ))}
                          </tr>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-gray-700">Approval</td>
                            {filteredAndSortedProducts.map((model: any, index) => (
                              <td key={index} className="px-6 py-4 text-center text-gray-600">
                                {model.approval}
                              </td>
                            ))}
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 bg-gray-50">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredAndSortedProducts.map((product: any, index: number) => (
                      <div
                        key={index}
                        className="bg-white border-2 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-input flex flex-col"
                      >
                        {/* Product Image with New Badge */}
                        <div className="relative h-64">
                          <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            fill
                            className="object-contain p-4"
                          />
                          {/* Optional "New" badge for first 2 products */}
                          {index < 2 && (
                            <div className="absolute top-4 right-4 bg-jost-orange text-white px-3 py-1 rounded font-bold text-sm">
                              New
                            </div>
                          )}
                        </div>

                        {/* Card Content */}
                        <div className="p-6 space-y-4 flex flex-col flex-grow">
                          {/* Category Label */}
                          <div className="inline-block">
                            <span className="text-xs font-bold text-jost-orange uppercase tracking-wider">
                              {activeApplicationRange === "all"
                                ? product.rangeTitle
                                : currentRange.title.split("–")[0].trim()}
                            </span>
                          </div>

                          {/* Product Title - Using product code */}
                          <h3 className="text-2xl font-bold text-jost-blue leading-tight">
                            {product.code || product.name}
                          </h3>

                          {/* Product Description - Using description from spreadsheet */}
                          <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">
                            {product.description ||
                              "Reliable fifth wheel coupling designed for optimal performance and long-term durability"}
                          </p>

                          {/* Feature Tags - Using tags from spreadsheet */}
                          <div className="flex flex-wrap gap-2 pt-2 flex-grow">
                            {product.tags && product.tags.length > 0 ? (
                              product.tags.map((tag: string, tagIndex: number) => (
                                <span
                                  key={tagIndex}
                                  className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-xs font-semibold rounded h-fit"
                                >
                                  {tag}
                                </span>
                              ))
                            ) : (
                              <>
                                <span className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-xs font-semibold rounded h-fit">
                                  {product.imposedLoad} imposed load
                                </span>
                                <span className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-xs font-semibold rounded h-fit">
                                  {product.dValue} D-value
                                </span>
                              </>
                            )}
                          </div>

                          {/* View Details Button */}
                          <Link
                            href={`/products/jsk37u-fifth-wheel/${encodeURIComponent(product.code || product.name)}`}
                            className="mt-auto"
                          >
                            <Button className="w-full bg-jost-blue hover:bg-jost-blue/90 text-white font-semibold py-6 text-base transition-all duration-300 flex items-center justify-center gap-2 group">
                              View Details
                              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-start gap-3 bg-blue-50 border-l-4 border-jost-blue p-4 rounded">
              <Info className="w-5 h-5 text-jost-blue flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700">
                Additional mounting heights available on diverse mounting. All specifications subject to technical
                modifications. Contact our technical team for detailed specifications and custom configurations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="design" className="py-20 bg-white scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">Design and Components</h2>
              <div className="h-1 w-24 bg-jost-orange mb-6"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-jost-blue">Robust Construction</h3>
                <p className="text-gray-700 leading-relaxed">
                  JOST fifth wheel couplings feature high-strength steel casting construction, ensuring maximum
                  durability and load-bearing capacity. The unique locking mechanism provides secure coupling with
                  visual and audible confirmation.
                </p>
                <div className="space-y-4">
                  {[
                    "High-strength steel casting body",
                    "Precision-machined coupling plate",
                    "Integrated locking mechanism",
                    "Corrosion-resistant coating",
                    "Modular design for easy maintenance",
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-jost-orange flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/design-mode/v0_image.jpg"
                  alt="Fifth wheel coupling design"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-jost-light-blue rounded-lg p-8">
                <h3 className="text-xl font-bold text-jost-blue mb-4">Bearing Systems</h3>
                <p className="text-gray-700 mb-4">
                  Available in both pivot bearing and slide bearing configurations to suit different application
                  requirements and load conditions.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-jost-orange mt-1">•</span>
                    <span>Pivot bearing for standard applications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-jost-orange mt-1">•</span>
                    <span>Slide bearing for heavy-duty operations</span>
                  </li>
                </ul>
              </div>
              <div className="bg-jost-light-blue rounded-lg p-8">
                <h3 className="text-xl font-bold text-jost-blue mb-4">Mounting Options</h3>
                <p className="text-gray-700 mb-4">
                  Flexible mounting heights and configurations to accommodate various vehicle chassis designs and
                  operational requirements.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-jost-orange mt-1">•</span>
                    <span>Multiple height options (120-220mm)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-jost-orange mt-1">•</span>
                    <span>Standard SAE J133 mounting pattern</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="advantages" className="py-20 bg-jost-dark-gray text-white scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-bold mb-4">Further Advantages</h2>
              <div className="h-1 w-24 bg-jost-orange mb-6"></div>
              <p className="text-xl text-white/90">
                JOST fifth wheel couplings deliver exceptional value through innovative features and proven reliability
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Safety First",
                  description:
                    "Unique locking mechanism with visual and audible confirmation ensures secure coupling every time",
                  icon: Shield,
                },
                {
                  title: "Low Maintenance",
                  description:
                    "Designed for minimal maintenance requirements with optional automatic lubrication systems",
                  icon: Settings,
                },
                {
                  title: "Sensor Technology",
                  description:
                    "Advanced sensor systems provide real-time monitoring and early warning of potential issues",
                  icon: Zap,
                },
                {
                  title: "Proven Reliability",
                  description: "Over 50 years of innovation and millions of units in operation worldwide",
                  icon: CheckCircle2,
                },
                {
                  title: "Easy Installation",
                  description: "Standard mounting patterns and comprehensive documentation simplify installation",
                  icon: Settings,
                },
                {
                  title: "Global Support",
                  description: "Worldwide service network and readily available spare parts ensure minimal downtime",
                  icon: Shield,
                },
              ].map((advantage, index) => (
                <div key={index} className="space-y-4">
                  <div className="w-12 h-12 bg-jost-orange/20 rounded-lg flex items-center justify-center">
                    <advantage.icon className="w-6 h-6 text-jost-orange" />
                  </div>
                  <h3 className="text-xl font-bold">{advantage.title}</h3>
                  <p className="text-white/80 leading-relaxed">{advantage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="accessories" className="py-20 bg-jost-light-blue scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">Optional Accessories</h2>
              <div className="h-1 w-24 bg-jost-orange mb-6"></div>
              <p className="text-lg text-gray-700">
                Enhance your fifth wheel coupling with our comprehensive range of optional accessories and sensor
                solutions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "Air Release System",
                  description: "Pneumatic release mechanism for convenient operation from the cab",
                },
                {
                  name: "Retractable Handle",
                  description: "Space-saving handle design that retracts when not in use",
                },
                {
                  name: "Right Hand Release",
                  description: "Alternative release configuration for specific vehicle layouts",
                },
                {
                  name: "Drop Handle",
                  description: "Extended handle for easier access and operation",
                },
                {
                  name: "Low Lube Top Plate",
                  description: "Reduced maintenance requirements with advanced surface treatment",
                },
                {
                  name: "Auto Lube System",
                  description: "Automatic lubrication for extended service intervals",
                },
                {
                  name: "Steel Cushion Ring",
                  description: "Enhanced shock absorption for improved ride quality",
                },
                {
                  name: "SKS Sensor System",
                  description: "Advanced sensor coupling system with real-time monitoring",
                },
                {
                  name: "King Pin Finder",
                  description: "Automated kingpin location system for faster coupling",
                },
                {
                  name: "FlashTronic",
                  description: "LED throat illumination for improved visibility",
                },
                {
                  name: "LubeTronic 1Point",
                  description: "Single-point automatic lubrication system",
                },
                {
                  name: "LubeTronic 5Point",
                  description: "Multi-point automatic lubrication for comprehensive coverage",
                },
              ].map((accessory, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-bold text-jost-blue mb-3">{accessory.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{accessory.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section id="support" className="py-20 bg-white scroll-mt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-jost-blue mb-4">Technical Support & Downloads</h2>
              <div className="h-1 w-24 bg-jost-orange mb-6"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                {
                  title: "Product Catalog",
                  description: "Complete fifth wheel coupling specifications and ordering information",
                  fileSize: "2.4 MB PDF",
                },
                {
                  title: "Installation Guide",
                  description: "Step-by-step installation instructions and torque specifications",
                  fileSize: "1.8 MB PDF",
                },
                {
                  title: "Maintenance Manual",
                  description: "Recommended maintenance schedules and service procedures",
                  fileSize: "3.1 MB PDF",
                },
                {
                  title: "Technical Drawings",
                  description: "CAD drawings and dimensional specifications",
                  fileSize: "5.2 MB ZIP",
                },
                {
                  title: "Spare Parts List",
                  description: "Complete spare parts catalog with part numbers",
                  fileSize: "1.2 MB PDF",
                },
                {
                  title: "Safety Instructions",
                  description: "Operating safety guidelines and best practices",
                  fileSize: "800 KB PDF",
                },
              ].map((resource, index) => (
                <div
                  key={index}
                  className="bg-jost-light-blue rounded-lg p-6 hover:shadow-lg transition-shadow border-2 border-transparent hover:border-jost-orange"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-jost-blue mb-2">{resource.title}</h3>
                      <p className="text-gray-700 text-sm mb-3">{resource.description}</p>
                      <div className="text-xs text-gray-500">{resource.fileSize}</div>
                    </div>
                    <Download className="w-5 h-5 text-jost-orange flex-shrink-0 ml-4" />
                  </div>
                  <Button className="w-full bg-jost-blue hover:bg-jost-orange transition-colors text-sm">
                    Download
                  </Button>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-jost-blue to-jost-dark-gray rounded-xl p-10 text-center text-white">
              <h3 className="text-3xl font-bold mb-4">Need Technical Assistance?</h3>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Our expert team is available to help with product selection, installation support, and technical
                questions
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" className="bg-jost-orange hover:bg-jost-orange/90 text-white font-bold px-8">
                  Contact Support
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 font-bold px-8 backdrop-blur"
                >
                  Find a Dealer
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}

      <Footer />
    </main>
  )
}

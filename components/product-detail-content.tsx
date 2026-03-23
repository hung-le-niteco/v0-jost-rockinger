"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Filter,
  Grid,
  List,
  ChevronDown,
  ChevronUp,
  FileText,
  Settings,
  Cpu,
  Award,
  Wrench,
} from "lucide-react"

interface ProductDetailContentProps {
  brand: string
  category: string
  product: string
}

const productRangeTabs = [
  { id: "2-inch", label: '2" Fifth wheel couplings' },
  { id: "3-5-inch", label: '3½" Heavy duty – Fifth wheel couplings' },
  { id: "dual-height", label: "Dual-height fifth wheel systems" },
  { id: "sliders", label: "Sliders" },
]

// 2" Fifth wheel couplings specifications
const twoInchProducts = [
  {
    id: "jsk-26-d",
    name: "JSK 26 D",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      imposedLoad: "6 t",
      dValue: "50 kN",
      steeringWedges: "yes",
      bearing: "Pivot bearing",
      mountingHeight: "120 mm",
      maintenance: "M",
      lubeTronic1Point: "—",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "—",
      sksKks: "—",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-34-h",
    name: "JSK 34 H",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      imposedLoad: "16 t",
      dValue: "120 kN",
      steeringWedges: "yes",
      bearing: "Hybrid bearing",
      mountingHeight: "150 / 185 mm¹",
      maintenance: "Z, W",
      lubeTronic1Point: "yes",
      lubeTronic5Point: "yes",
      flashTronic: "—",
      sensoric: "yes",
      sksKks: "—",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-36-d",
    name: "JSK 36 D",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      imposedLoad: "20 t",
      dValue: "152 kN",
      steeringWedges: "yes",
      bearing: "Pivot bearing",
      mountingHeight: "150, 172, 185, 205, 225 mm",
      maintenance: "M",
      lubeTronic1Point: "—",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "yes",
      sksKks: "—",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-42-mk",
    name: "JSK 42 MK",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      imposedLoad: "15 t",
      dValue: "118 kN",
      steeringWedges: "yes",
      bearing: "Slide bearing",
      mountingHeight: "140 mm",
      maintenance: "Z, W",
      lubeTronic1Point: "yes",
      lubeTronic5Point: "—",
      flashTronic: "yes",
      sensoric: "yes",
      sksKks: "—",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-37-c",
    name: "JSK 37 C",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      imposedLoad: "18 t",
      dValue: "135 kN",
      steeringWedges: "yes",
      bearing: "Rubber bearing",
      mountingHeight: "160, 190 mm",
      maintenance: "M, Z",
      lubeTronic1Point: "yes",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "—",
      sksKks: "—",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-37-e",
    name: "JSK 37 E",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      imposedLoad: "20 t",
      dValue: "150 kN",
      steeringWedges: "yes",
      bearing: "Pivot bearing",
      mountingHeight: "150, 185, 205 mm",
      maintenance: "Z, W",
      lubeTronic1Point: "yes",
      lubeTronic5Point: "yes",
      flashTronic: "—",
      sensoric: "yes",
      sksKks: "yes",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-40-sk",
    name: "JSK 40 SK",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      imposedLoad: "12 t",
      dValue: "90 kN",
      steeringWedges: "yes",
      bearing: "Slide bearing",
      mountingHeight: "130, 150 mm",
      maintenance: "M",
      lubeTronic1Point: "—",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "—",
      sksKks: "—",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-42-n",
    name: "JSK 42 N",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      imposedLoad: "16 t",
      dValue: "125 kN",
      steeringWedges: "yes",
      bearing: "Hybrid bearing",
      mountingHeight: "145, 175, 195 mm",
      maintenance: "Z, W",
      lubeTronic1Point: "yes",
      lubeTronic5Point: "—",
      flashTronic: "yes",
      sensoric: "yes",
      sksKks: "yes",
      approval: "ECE-R55",
    },
  },
]

// 3½" Heavy duty Fifth wheel couplings specifications
const heavyDutyProducts = [
  {
    id: "jsk-38-c",
    name: "JSK 38 C",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      konigszapfen: '2" / 3½"',
      kingPin: '2" / 3½"',
      imposedLoad: "28 / 36 t",
      dValue: "170 / 260 kN",
      steeringWedges: "yes",
      bearing: "Rubber bearing",
      mountingHeight: "160, 190, 250 mm",
      maintenance: "M, Z",
      lubeTronic1Point: "—",
      lubeTronic5Point: "yes",
      flashTronic: "—",
      sensoric: "—",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-38-g",
    name: "JSK 38 G",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      konigszapfen: '2" / 3½"',
      kingPin: '2" / 3½"',
      imposedLoad: "28 / 36 t",
      dValue: "170 / 260 kN",
      steeringWedges: "yes",
      bearing: "Cardan bearing",
      mountingHeight: "290 mm",
      maintenance: "M, Z",
      lubeTronic1Point: "—",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "—",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-50-e",
    name: "JSK 50 E",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      konigszapfen: '3½"',
      kingPin: '3½"',
      imposedLoad: "50 t",
      dValue: "300 kN",
      steeringWedges: "yes",
      bearing: "Pivot bearing",
      mountingHeight: "190 mm",
      maintenance: "M, Z",
      lubeTronic1Point: "—",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "—",
      approval: "ECE-R55",
    },
  },
  {
    id: "jsk-52-d",
    name: "JSK 52 D",
    image: "/images/fifth-wheel-coupling-product.png",
    specs: {
      konigszapfen: '3½"',
      kingPin: '3½"',
      imposedLoad: "74 t",
      dValue: "400 kN",
      steeringWedges: "yes",
      bearing: "Pivot bearing",
      mountingHeight: "196 mm",
      maintenance: "M",
      lubeTronic1Point: "—",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "—",
      approval: "ADR",
    },
  },
]

// Dual-height fifth wheel systems specifications
const dualHeightProducts = [
  {
    id: "jsk-dh",
    name: "JSK DH",
    image: "/images/dual-height-fifth-wheel.png",
    specs: {
      kingPin: '2"',
      imposedLoad: "15 t",
      dValue: "110 kN",
      steeringWedges: "yes",
      bearing: "Pivot bearing",
      mountingHeight: "165 – 315 mm (DH150), 165 – 350 mm (DH200)",
      maintenance: "Z, W",
      lubeTronic1Point: "ja",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "—",
      approval: "ECE-R55",
    },
  },
]

// Sliders specifications
const slidersProducts = [
  {
    id: "jsk-sl-po",
    name: "JSK SL/PO",
    image: "/images/sliders-fifth-wheel.png",
    specs: {
      kingPin: '2"',
      imposedLoad: "20 t",
      dValue: "152 kN",
      steeringWedges: "yes",
      bearing: "Pivot bearing",
      mountingHeight: "173 / 175, 203 / 205, 263 / 260 mm",
      maintenance: "Z, W",
      lubeTronic1Point: "yes",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "yes",
      approval: "ECE-R55",
    },
  },
  {
    id: "evhd",
    name: "EVHD",
    image: "/images/sliders-fifth-wheel.png",
    specs: {
      kingPin: '2" / 3½"',
      imposedLoad: "20 / 36 t",
      dValue: "152 / 360 kN",
      steeringWedges: "yes",
      bearing: "Pivot bearing",
      mountingHeight: "173 / 175, 203 / 205, 263 / 260 mm",
      maintenance: "Z, W",
      lubeTronic1Point: "yes",
      lubeTronic5Point: "—",
      flashTronic: "—",
      sensoric: "yes",
      approval: "ECE-R55",
    },
  },
]

// Spec row labels for different product types
const twoInchSpecLabels = [
  { key: "imposedLoad", label: "Imposed load" },
  { key: "dValue", label: "D-value" },
  { key: "steeringWedges", label: "Suitable for use with steering wedges" },
  { key: "bearing", label: "Bearing" },
  { key: "mountingHeight", label: "Mounting height" },
  { key: "maintenance", label: "Maintenance" },
  { key: "lubeTronic1Point", label: "LubeTronic 1Point" },
  { key: "lubeTronic5Point", label: "LubeTronic 5Point" },
  { key: "flashTronic", label: "FlashTronic" },
  { key: "sensoric", label: "Sensoric" },
  { key: "sksKks", label: "SKS / KKS" },
  { key: "approval", label: "Approval" },
]

const heavyDutySpecLabels = [
  { key: "konigszapfen", label: "Königszapfen" },
  { key: "kingPin", label: "King pin" },
  { key: "imposedLoad", label: "Imposed load" },
  { key: "dValue", label: "D-value" },
  { key: "steeringWedges", label: "Suitable for use with steering wedges" },
  { key: "bearing", label: "Bearing" },
  { key: "mountingHeight", label: "Mounting height" },
  { key: "maintenance", label: "Maintenance" },
  { key: "lubeTronic1Point", label: "LubeTronic 1Point" },
  { key: "lubeTronic5Point", label: "LubeTronic 5Point" },
  { key: "flashTronic", label: "FlashTronic" },
  { key: "sensoric", label: "Sensoric" },
  { key: "approval", label: "Approval" },
]

const dualHeightSpecLabels = [
  { key: "kingPin", label: "King pin" },
  { key: "imposedLoad", label: "Imposed load" },
  { key: "dValue", label: "D-value" },
  { key: "steeringWedges", label: "Suitable for use with steering wedges" },
  { key: "bearing", label: "Bearing" },
  { key: "mountingHeight", label: "Mounting height" },
  { key: "maintenance", label: "Maintenance" },
  { key: "lubeTronic1Point", label: "LubeTronic 1Point" },
  { key: "lubeTronic5Point", label: "LubeTronic 5Point" },
  { key: "flashTronic", label: "FlashTronic" },
  { key: "sensoric", label: "Sensoric" },
  { key: "approval", label: "Approval" },
]

const slidersSpecLabels = [
  { key: "kingPin", label: "King pin" },
  { key: "imposedLoad", label: "Imposed load" },
  { key: "dValue", label: "D-value" },
  { key: "steeringWedges", label: "Suitable for use with steering wedges" },
  { key: "bearing", label: "Bearing" },
  { key: "mountingHeight", label: "Mounting height" },
  { key: "maintenance", label: "Maintenance" },
  { key: "lubeTronic1Point", label: "LubeTronic 1Point" },
  { key: "lubeTronic5Point", label: "LubeTronic 5Point" },
  { key: "flashTronic", label: "FlashTronic" },
  { key: "sensoric", label: "Sensoric" },
  { key: "approval", label: "Approval" },
]

// Generic products for other categories
const genericProducts = [
  {
    id: "product-1",
    name: "Standard Model",
    series: "Standard Series",
    description: "Reliable standard model for general applications with proven performance.",
    image: "/industrial-truck-equipment.jpg",
    features: ["Standard specifications", "Proven reliability", "Cost-effective"],
  },
  {
    id: "product-2",
    name: "Professional Model",
    series: "Professional Series",
    description: "Enhanced model with additional features for professional use.",
    image: "/industrial-truck-parts-and-components.jpg",
    features: ["Enhanced features", "Professional grade", "Extended warranty"],
  },
  {
    id: "product-3",
    name: "Heavy-Duty Model",
    series: "Heavy-Duty Series",
    description: "Robust construction for demanding applications and heavy loads.",
    image: "/blue-jost-truck-with-crane.jpg",
    features: ["Heavy-duty construction", "High load capacity", "Durable materials"],
  },
]

// Accessories tab content
const accessoryCategories = [
  {
    id: "mounting-plates",
    name: "Mounting Plates",
    description: "Standard and custom mounting plates for all vehicle configurations.",
    image: "/images/mounting-plates.png",
  },
  {
    id: "lock-components",
    name: "Lock Components",
    description: "Replacement locks, springs, and safety mechanisms.",
    image: "/images/lock-components.png",
  },
  {
    id: "wear-parts",
    name: "Wear Parts",
    description: "Rubbing plates, bushings, and other serviceable wear items.",
    image: "/images/wear-parts.png",
  },
  {
    id: "lubrication",
    name: "Lubrication",
    description: "LubeTronic systems, grease cartridges, and lubrication accessories.",
    image: "/images/lubrication.png",
  },
  {
    id: "test-unit",
    name: "Test Unit",
    description: "Specialized test units for product verification.",
    image: "/images/test-unit.png",
  },
]

export default function ProductDetailContent({ brand, category, product }: ProductDetailContentProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [currentPage, setCurrentPage] = useState(0)
  const [activeTab, setActiveTab] = useState("2-inch")
  const [activeAccessoryTab, setActiveAccessoryTab] = useState("test-unit") // Changed default to 'test-unit'
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    techSpec: true,
    design: false,
    sensors: false,
    advantages: false,
    abbreviations: false,
    accessories: false,
  })
  const tableScrollRef = useRef<HTMLDivElement>(null)

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const scrollTable = (direction: "left" | "right") => {
    if (tableScrollRef.current) {
      const scrollAmount = 200
      tableScrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  // Determine which products to show based on the product category
  const isJostFifthWheel =
    brand.toLowerCase() === "jost" &&
    (product.toLowerCase().includes("fifth-wheel") || product.toLowerCase().includes("fifth wheel"))

  const products = genericProducts
  const productsPerPage = 6
  const totalPages = Math.ceil(products.length / productsPerPage)
  const displayedProducts = products.slice(currentPage * productsPerPage, (currentPage + 1) * productsPerPage)

  // Get current tab data
  const getCurrentTabData = () => {
    switch (activeTab) {
      case "2-inch":
        return { products: twoInchProducts, labels: twoInchSpecLabels, title: '2" Fifth wheel couplings' }
      case "3-5-inch":
        return {
          products: heavyDutyProducts,
          labels: heavyDutySpecLabels,
          title: '3½" Heavy duty – Fifth wheel couplings',
        }
      case "dual-height":
        return { products: dualHeightProducts, labels: dualHeightSpecLabels, title: "Dual-height fifth wheel systems" }
      case "sliders":
        return { products: slidersProducts, labels: slidersSpecLabels, title: "Sliders" }
      default:
        return { products: twoInchProducts, labels: twoInchSpecLabels, title: '2" Fifth wheel couplings' }
    }
  }

  const tabData = getCurrentTabData()

  if (isJostFifthWheel) {
    return (
      <section className="py-12 bg-white pt-0">
        <div className="container mx-auto px-6">
          {/* Overview Section */}
          <div className="mb-8">
            <p className="text-gray-700 text-lg leading-relaxed">
              JOST fifth wheel couplings represent over 65 years of engineering excellence. Our comprehensive range
              offers solutions for every application, from standard transport to heavy-duty special operations. Each
              product is designed for maximum safety, reliability, and service life.
            </p>
          </div>

          {/* Product Range Tabs */}
          <div className="mb-8">
            <div className="flex flex-wrap justify-center border-b border-gray-200 gap-12">
              {productRangeTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 text-sm font-medium transition-colors relative ${
                    activeTab === tab.id
                      ? "text-jost-blue border-b-2 border-jost-blue -mb-px bg-gray-50"
                      : "text-gray-600 hover:text-jost-blue hover:bg-gray-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content - Product Title */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-700">{tabData.title}</h2>
          </div>

          {tabData.products.length > 4 && (
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                Showing {tabData.products.length} variants • Scroll horizontally to view all
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => scrollTable("left")}
                  className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={() => scrollTable("right")}
                  className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          )}

          <div className="relative">
            <div
              ref={tableScrollRef}
              className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
              style={{ scrollbarWidth: "thin" }}
            >
              <table
                className="w-full"
                style={{ minWidth: tabData.products.length > 4 ? `${tabData.products.length * 180 + 256}px` : "800px" }}
              >
                {/* Product Images and Names Header */}
                <thead>
                  <tr>
                    <th className="text-left py-4 pr-4 font-semibold text-slate-900 w-64 min-w-[256px] sticky left-0 bg-white z-10 align-bottom">
                      Fifth wheel couplings (Series)
                    </th>
                    {tabData.products.map((prod) => (
                      <th key={prod.id} className="px-4 py-4 text-center align-bottom min-w-[160px]">
                        <div className="flex flex-col items-center gap-2">
                          <div className="relative w-32 h-24">
                            <Image
                              src={prod.image || "/placeholder.svg"}
                              alt={prod.name}
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="font-semibold text-slate-900">{prod.name}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Specifications Body */}
                <tbody>
                  {tabData.labels.map((spec, idx) => (
                    <tr key={spec.key} className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td
                        className={`py-3 pr-4 font-medium text-slate-800 text-sm sticky left-0 z-10 ${idx % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
                      >
                        {spec.label}
                      </td>
                      {tabData.products.map((prod) => (
                        <td key={prod.id} className="px-4 py-3 text-center text-sm text-jost-blue min-w-[160px]">
                          {(prod.specs as Record<string, string>)[spec.key] || "—"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {tabData.products.length > 4 && (
              <>
                <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none" />
              </>
            )}
          </div>

          {/* Footnote for 2-inch tab */}
          {activeTab === "2-inch" && (
            <p className="mt-4 text-sm text-gray-500 italic">
              ¹ additional mounting heights available as chassis mounting
            </p>
          )}

          <div className="mt-16 border-t border-gray-200">
            <button
              onClick={() => toggleSection("techSpec")}
              className="w-full flex items-center justify-between py-6 text-left group"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-jost-blue" />
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-jost-blue transition-colors">
                  Technical Specification
                </h3>
              </div>
              {expandedSections.techSpec ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            {expandedSections.techSpec && (
              <div className="pb-8 space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  The ECE directives comprise a catalogue of internationally agreed, consistent technical rules for
                  motor vehicles and add-on parts for motor vehicles. The ECE mark is to be attached to every vehicle or
                  add-on part in motor vehicles for which an ECE approval has been issued. The mark consists of a circle
                  with the capital letter &quot;E&quot; and the ID number of the country issuing the approval.
                  Accordingly, &quot;E1&quot; stands for Germany.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Fifth wheel couplings and mounting plates are considered add-on parts for tractors used to connect
                  tractors and trailers, making them vehicle connection parts that are subject to type approval.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  For JOST fifth wheel couplings and mounting plates, mainly ECE Directive R55 (Mechanical coupling
                  components of combinations of vehicles) is of relevance. Another important directive for our system
                  solution is ECE Directive R10 (Electromagnetic compatibility).
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The manufacturer&apos;s specifications, the JOST mounting and operating instructions and the
                  applicable national regulations need to be observed when mounting, operating, replacing or
                  retrofitting fifth wheel couplings. In Germany, §§ 19, 20, 21 and 27 of the StVZO (German Road Traffic
                  Licensing Regulation) apply.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200">
            <button
              onClick={() => toggleSection("design")}
              className="w-full flex items-center justify-between py-6 text-left group"
            >
              <div className="flex items-center gap-3">
                <Settings className="w-6 h-6 text-jost-blue" />
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-jost-blue transition-colors">
                  Design and Components
                </h3>
              </div>
              {expandedSections.design ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            {expandedSections.design && (
              <div className="pb-8 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Locking Mechanism - Open Position */}
                  <div className="rounded-lg p-6 bg-slate-100">
                    <div className="relative h-48 mb-4 bg-white rounded-lg overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GEn9vMZsmqHUExbH4R5L7KMsBB3fmI.png"
                        alt="Locking mechanism in open position"
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Locking Mechanism - Open Position</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      The coupling plate with the locking jaw in the open position, ready to receive the kingpin. The
                      red/orange indicator clearly shows the release lever status, allowing for visual confirmation
                      before coupling operations.
                    </p>
                  </div>

                  {/* Locking Mechanism - Closed Position */}
                  <div className="rounded-lg p-6 bg-slate-100">
                    <div className="relative h-48 mb-4 bg-white rounded-lg overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-awCMNujEGHMNqkqUHfFzhHIbNr6tA8.png"
                        alt="Locking mechanism in closed position"
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Locking Mechanism - Closed Position</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      The locking jaw securely engaged around the kingpin. The patented JOST locking mechanism ensures
                      automatic and reliable locking upon coupling, with the indicator showing the fully secured state.
                    </p>
                  </div>

                  {/* Kingpin Connection Detail */}
                  <div className="rounded-lg p-6 bg-slate-100">
                    <div className="relative h-48 mb-4 bg-white rounded-lg overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wlgdcOwa7yK1RwctdKW5CX7SS1LRcr.png"
                        alt="Kingpin and locking wedges detail"
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Kingpin & Locking Wedges</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Cross-section view showing the kingpin (blue) securely held by the locking wedges (red). This
                      design distributes loads evenly and prevents any play or movement during operation, ensuring
                      maximum safety and stability.
                    </p>
                  </div>

                  {/* Release Mechanism */}
                  <div className="rounded-lg p-6 bg-slate-100">
                    <div className="relative h-48 mb-4 bg-white rounded-lg overflow-hidden">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LadnaHDQdaGj8akhRcFIPTAEuOLFzR.png"
                        alt="Release mechanism with handle"
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Release Mechanism</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      The manual release system (highlighted in red) provides safe and controlled uncoupling. The
                      ergonomic handle design allows for easy operation while the spring-loaded mechanism ensures
                      positive locking engagement after release.
                    </p>
                  </div>
                </div>

                {/* Additional text descriptions */}
              </div>
            )}
          </div>

          <div className="border-t border-gray-200">
            <button
              onClick={() => toggleSection("sensors")}
              className="w-full flex items-center justify-between py-6 text-left group"
            >
              <div className="flex items-center gap-3">
                <Cpu className="w-6 h-6 text-jost-blue" />
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-jost-blue transition-colors">
                  Always Safely Coupled: Sensor Solutions
                </h3>
              </div>
              {expandedSections.sensors ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            {expandedSections.sensors && (
              <div className="pb-8 space-y-8">
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    A modern vehicle fleet places complex demands on operators and drivers. It is thus essential to make
                    it as safe as possible to operate the vehicle, to keep down the standing time and to avoid
                    accidents. JOST has therefore developed various systems that build on each other to automate or
                    support manual procedures; they thereby not only increase safety, but also efficiency.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    All systems support the driver in the coupling process and/or in checking the fifth wheel coupling
                    locking mechanism. This may be handled via an LED display on the coupling itself, driver assistance
                    systems with remote display and/or remote operation in the driver&apos;s cab, or KKS, which
                    automates the entire coupling process. Naturally, our sensor solutions can be combined with
                    LubeTronic.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 items-center">
                  <div className="flex flex-col items-center">
                    <div className="relative w-48 h-64 mb-4">
                      <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OjJfetN4UyemKSXSNpuzyajgFTLV4H.png" alt="JOST Remote Control Panel" fill className="object-contain" />
                    </div>
                    <h4 className="font-semibold text-slate-900 text-center">Remote Control Panel</h4>
                    <p className="text-gray-600 text-sm text-center mt-1">
                      Full coupling control from driver&apos;s cab
                    </p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="relative w-48 h-64 mb-4">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dlGwmFP1EiVoZ8jvCG3isRPXbw6itZ.png"
                        alt="JOST In-Cab Display Monitor"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <h4 className="font-semibold text-slate-900 text-center">In-Cab Display</h4>
                    <p className="text-gray-600 text-sm text-center mt-1">Real-time coupling status monitoring</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="relative w-full h-64 mb-4">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-txKdhaKOKOAc7fhZn1Oq1G4U4J5wLr.png"
                        alt="JOST Fifth Wheel Coupling with Integrated Sensors"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <h4 className="font-semibold text-slate-900 text-center">Integrated Sensor System</h4>
                    <p className="text-gray-600 text-sm text-center mt-1">Built-in sensors for automated monitoring</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-jost-blue">
                    <h4 className="font-semibold text-slate-900 mb-3">Sensoric</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Electronic coupling status monitoring with cabin display integration. The system provides instant
                      visual feedback on lock engagement status via LED indicators directly on the coupling, preventing
                      accidental uncoupling incidents and ensuring driver confidence.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-jost-blue">
                    <h4 className="font-semibold text-slate-900 mb-3">FlashTronic</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Advanced driver assistance system with remote display in the driver&apos;s cab. Clear visual
                      confirmation of coupling status allows the driver to verify safe coupling without leaving the cab,
                      reducing time and increasing operational efficiency.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-jost-blue">
                    <h4 className="font-semibold text-slate-900 mb-3">SKS / KKS</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      The ultimate solution: KKS automates the entire coupling process. Combined with remote operation
                      capabilities, drivers can couple and uncouple trailers entirely from the cab. Enables fleet
                      management integration for monitoring coupling events remotely.
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 flex items-center justify-between">
                  <p className="text-gray-700">
                    <span className="font-medium">More information</span> on the sensor solutions in the Systems chapter
                    in this catalogue.
                  </p>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-jost-blue text-white font-medium text-sm rounded-full hover:bg-blue-700 transition-colors"
                  >
                    View Systems
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200">
            <button
              onClick={() => toggleSection("advantages")}
              className="w-full flex items-center justify-between py-6 text-left group"
            >
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-jost-blue" />
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-jost-blue transition-colors">
                  Further Advantages
                </h3>
              </div>
              {expandedSections.advantages ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            {expandedSections.advantages && (
              <div className="pb-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-jost-blue mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Extended Service Life</h4>
                      <p className="text-gray-700 text-sm">
                        High-quality materials and precision manufacturing ensure maximum durability and minimal wear.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-jost-blue mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Reduced Maintenance</h4>
                      <p className="text-gray-700 text-sm">
                        LubeTronic automatic lubrication systems significantly reduce manual maintenance requirements.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-jost-blue mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Weight Optimization</h4>
                      <p className="text-gray-700 text-sm">
                        Lightweight construction without compromising on strength maximizes payload capacity.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-jost-blue mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Global Availability</h4>
                      <p className="text-gray-700 text-sm">
                        Worldwide service network ensures spare parts availability and technical support wherever you
                        operate.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-jost-blue mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Safety Certified</h4>
                      <p className="text-gray-700 text-sm">
                        All products meet or exceed ECE-R55 and relevant national safety standards.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-jost-blue mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Easy Installation</h4>
                      <p className="text-gray-700 text-sm">
                        Standardized mounting patterns and comprehensive installation guides simplify fitment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200">
            <button
              onClick={() => toggleSection("accessories")}
              className="w-full flex items-center justify-between py-6 text-left group"
            >
              <div className="flex items-center gap-3">
                <Wrench className="w-6 h-6 text-jost-blue" />
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-jost-blue transition-colors">
                  Accessories
                </h3>
              </div>
              {expandedSections.accessories ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            {expandedSections.accessories && (
              <div className="pb-8 space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Genuine JOST spare parts and accessories ensure optimal performance and maintain warranty coverage.
                  All parts are manufactured to the same exacting standards as original equipment.
                </p>

                {/* Accessory Tabs */}
                <div className="border-b border-gray-200">
                  <div className="flex flex-wrap gap-0">
                    <button
                      onClick={() => setActiveAccessoryTab("test-unit")}
                      className={`px-6 py-3 text-sm font-medium transition-colors relative ${
                        activeAccessoryTab === "test-unit"
                          ? "text-jost-blue border-b-2 border-jost-blue -mb-px bg-gray-50"
                          : "text-gray-600 hover:text-jost-blue hover:bg-gray-50"
                      }`}
                    >
                      Fifth wheel test unit
                    </button>
                    <button
                      onClick={() => setActiveAccessoryTab("lubricator")}
                      className={`px-6 py-3 text-sm font-medium transition-colors relative ${
                        activeAccessoryTab === "lubricator"
                          ? "text-jost-blue border-b-2 border-jost-blue -mb-px bg-gray-50"
                          : "text-gray-600 hover:text-jost-blue hover:bg-gray-50"
                      }`}
                    >
                      Automatic lubricator
                    </button>
                    <button
                      onClick={() => setActiveAccessoryTab("wear-gauges")}
                      className={`px-6 py-3 text-sm font-medium transition-colors relative ${
                        activeAccessoryTab === "wear-gauges"
                          ? "text-jost-blue border-b-2 border-jost-blue -mb-px bg-gray-50"
                          : "text-gray-600 hover:text-jost-blue hover:bg-gray-50"
                      }`}
                    >
                      Wear limit gauges 2" and 3 ½"
                    </button>
                  </div>
                </div>

                {/* Tab Content */}
                <div className="mt-6">
                  {/* Fifth wheel test unit */}
                  {activeAccessoryTab === "test-unit" && (
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xl font-semibold text-gray-700 mb-4">Fifth wheel test unit</h4>
                        <p className="text-gray-600 mb-2">Compatible with all 2" and 3,5" king pins.</p>
                        <p className="text-gray-800 font-medium">Order No.: SKE008630000</p>
                      </div>

                      {/* Product Images */}
                      <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div className="relative h-72 bg-gray-50 rounded-lg overflow-hidden">
                          <Image
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-aimYyxzIubKBMrTvQcdZ6EAZnwSJxb.png"
                            alt="Fifth wheel test unit - Product view and technical dimensions"
                            fill
                            className="object-contain p-4"
                          />
                        </div>
                        <div className="space-y-4">
                          <div>
                            <h5 className="text-jost-blue font-semibold mb-2">Application</h5>
                            <p className="text-gray-700 text-sm leading-relaxed">
                              The JOST fifth wheel test unit is an important aid for you: The locking mechanism of JOST
                              fifth wheel couplings can be examined and, if necessary, readjusted quickly, easily and
                              accurately. The fifth wheel test unit is suitable for all 2" fifth wheel couplings as well
                              as for 3 ½" fifth wheel couplings when using a king pin adapter. (Order No.: KZ Adapter)*
                            </p>
                          </div>
                          <div>
                            <h5 className="text-jost-blue font-semibold mb-2">Your advantage</h5>
                            <ul className="text-gray-700 text-sm space-y-1">
                              <li className="flex items-start gap-2">
                                <span className="text-jost-blue mt-1">•</span>
                                <span>
                                  Adjustment is straightforward and time-saving with no need to dismantle the fifth
                                  wheel coupling or trailer
                                </span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-jost-blue mt-1">•</span>
                                <span>Compact and robust</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-jost-blue mt-1">•</span>
                                <span>
                                  Simplifies the adjustment of king pin sensors on sensor fifth wheel couplings
                                </span>
                              </li>
                            </ul>
                          </div>
                          <p className="text-gray-500 text-xs italic">
                            * The king pin adapter has no ECE approval and is not suitable for use on public roads.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Automatic lubricator */}
                  {activeAccessoryTab === "lubricator" && (
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xl font-semibold text-gray-700 mb-4">Automatic lubricator</h4>
                        <p className="text-gray-700 leading-relaxed">
                          All users of low-maintenance JOST couplings can save time and money by fitting an automatic
                          lubricator because it will grease the fifth wheel lock jaw for up to six months.
                        </p>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                        <p className="text-gray-700">
                          Due to the unavoidable dirt and corrosion that affect the top plate and king pin in every use,
                          we recommend the following:
                        </p>
                        <ul className="text-gray-700 space-y-1">
                          <li className="flex items-start gap-2">
                            <span className="text-jost-blue">•</span>
                            <span>Clean at regular intervals</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-jost-blue">•</span>
                            <span>Apply a thin film of grease to the coupling plate</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-jost-blue">•</span>
                            <span className="text-jost-blue">Grease the fifth wheel coupling pin and lock jaw</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-jost-blue">•</span>
                            <span className="text-jost-blue">Use an automatic lubricator</span>
                          </li>
                        </ul>
                      </div>

                      <p className="text-gray-700">
                        This servicing work must be completed at least every 50,000 km or every six months, in tough
                        operating conditions every 25,000 km. The automatic lubricator supplies the lock jaw with the
                        required grease through the connection at the edge of the fifth wheel coupling plate. Please
                        also see the mounting and operating instructions for the automatic lubricator.
                      </p>

                      <div className="mt-4">
                        <p className="text-gray-800 font-medium mb-4">Order No.: SK 3108-012</p>
                        <div className="relative h-80 bg-white border border-gray-200 rounded-lg overflow-hidden">
                          <Image
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FEZ6JSbwfjn8AihmUlKymxmlZvaMQP.png"
                            alt="Automatic lubricator technical diagram"
                            fill
                            className="object-contain p-4"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Wear limit gauges */}
                  {activeAccessoryTab === "wear-gauges" && (
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xl font-semibold text-gray-700 mb-4">Wear limit gauges 2" and 3 ½"</h4>
                        <p className="text-gray-700 leading-relaxed">
                          The JOST wear limit gauge may be a valuable tool for you. The lock on JOST fifth wheel
                          couplings is adjusted at the factory to provide initial horizontal play of approx. 0.3 mm in
                          the direction of travel with a new king pin.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <p className="text-gray-700">
                          This longitudinal play may increase to 2 mm as a result of wear on the lock jaw or wearing
                          ring. JOST fifth wheel couplings offer stageless adjustment to compensate for wear in the
                          coupling lock. Only when this adjustment distance has been exhausted the fifth wheel coupling
                          has to be repaired. The JOST wear limit gauge makes it possible to determine whether the lock
                          on a 2" or 3½" JOST fifth wheel coupling or a 2" or 3½" king pin has reached or exceeded the
                          permitted wearing limit while the coupling is disconnected and closed.
                        </p>

                        <div className="bg-gray-50 rounded-lg p-6">
                          <h5 className="text-jost-blue font-semibold mb-3">Your advantage</h5>
                          <ul className="text-gray-700 space-y-1">
                            <li className="flex items-start gap-2">
                              <span className="text-jost-blue">•</span>
                              <span>
                                A wear gauge for everything – for the fifth wheel coupling locking mechanism as well as
                                for the king pin
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-jost-blue">•</span>
                              <span>Simplifies the wear and tear examination and saves time</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-jost-blue">•</span>
                              <span>Light and easy to handle</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-jost-blue">•</span>
                              <span>Calibratable gauge</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Product variants grid */}
                      <div className="grid md:grid-cols-2 gap-8 mt-6">
                        {/* J 1027 for 2" */}
                        <div className="border border-gray-200 rounded-lg p-6">
                          <h5 className="text-lg font-semibold text-gray-800 mb-4">Item: J 1027 for 2"</h5>
                          <div className="relative bg-gray-50 rounded-lg overflow-hidden mb-4">
                            <div className="relative w-full" style={{ paddingBottom: "120%" }}>
                              <Image
                                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pD64PfFkWdAh9h1Si34so0tl6gy39H.png"
                                alt="Wear limit gauge J 1027 for 2 inch"
                                fill
                                className="object-contain p-4"
                                sizes="(max-width: 768px) 100vw, 50vw"
                              />
                            </div>
                          </div>
                          <div className="text-sm text-gray-700 space-y-1">
                            <p>
                              <span className="font-medium">New:</span> c = 73.0 mm, d = 50.8 mm
                            </p>
                            <p>
                              <span className="font-medium">Min:</span> c = 71.0 mm, d = 49.0 mm
                            </p>
                            <p className="text-gray-500 text-xs mt-2">
                              For JOST fifth wheel couplings 50 (max. play 2 mm) and king pins 50 (49/71 mm)
                            </p>
                          </div>
                        </div>

                        {/* J 1044 for 3½" */}
                        <div className="border border-gray-200 rounded-lg p-6">
                          <h5 className="text-lg font-semibold text-gray-800 mb-4">Item: J 1044 for 3 ½"</h5>
                          <div className="relative bg-gray-50 rounded-lg overflow-hidden mb-4">
                            <div className="relative w-full" style={{ paddingBottom: "120%" }}>
                              <Image
                                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HGfomIEwi5ajHEce5BILNBgJ0KVn90.png"
                                alt="Wear limit gauge J 1044 for 3.5 inch"
                                fill
                                className="object-contain p-4"
                                sizes="(max-width: 768px) 100vw, 50vw"
                              />
                            </div>
                          </div>
                          <div className="text-sm text-gray-700 space-y-1">
                            <p>
                              <span className="font-medium">New:</span> c = 114.0 mm, d = 89 mm
                            </p>
                            <p>
                              <span className="font-medium">Min:</span> c = 112.0 mm, d = 86 mm
                            </p>
                            <p className="text-gray-500 text-xs mt-2">
                              For JOST fifth wheel couplings 90 (max. play 2 mm) and king pins 90 (86/112 mm)
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Related Resources Section */}
          <div className="mt-8 pt-12 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Related Resources</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-slate-900 mb-2">Technical Documentation</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Download technical specifications, installation guides, and maintenance manuals.
                </p>
                <Link
                  href="#"
                  className="text-jost-blue font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
                >
                  View Documents <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-slate-900 mb-2">Spare Parts Catalog</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Find genuine JOST spare parts and accessories for your products.
                </p>
                <Link
                  href="#"
                  className="text-jost-blue font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Browse Parts <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-slate-900 mb-2">Support & Service</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Contact our technical support team for assistance with your products.
                </p>
                <Link
                  href="#"
                  className="text-jost-blue font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Get Support <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Generic product view for other categories
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6">
        {/* Header with filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Product Range</h2>
            <p className="text-gray-600">Explore our comprehensive selection of products</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-jost-blue text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-jost-blue text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div
          className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
        >
          {displayedProducts.map((prod) => (
            <div
              key={prod.id}
              className={`bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow ${viewMode === "list" ? "flex" : ""}`}
            >
              <div className={`relative ${viewMode === "list" ? "w-48 h-48" : "h-48"}`}>
                <Image src={prod.image || "/placeholder.svg"} alt={prod.name} fill className="object-cover" />
              </div>
              <div className="p-6 flex-1">
                <span className="text-sm text-jost-blue font-medium">{prod.series}</span>
                <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2">{prod.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{prod.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {prod.features.map((feature, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
                <Link href="#" className="inline-flex items-center gap-2 text-jost-blue font-medium hover:underline">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage(idx)}
                className={`w-10 h-10 rounded-lg ${currentPage === idx ? "bg-jost-blue text-white" : "border border-gray-300 hover:bg-gray-50"}`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
              disabled={currentPage === totalPages - 1}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Related Resources Section */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Related Resources</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-semibold text-slate-900 mb-2">Technical Documentation</h4>
              <p className="text-sm text-gray-600 mb-4">
                Download technical specifications, installation guides, and maintenance manuals.
              </p>
              <Link
                href="#"
                className="text-jost-blue font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
              >
                View Documents <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-semibold text-slate-900 mb-2">Spare Parts</h4>
              <p className="text-sm text-gray-600 mb-4">
                Find genuine JOST spare parts and accessories for your products.
              </p>
              <Link
                href="#"
                className="text-jost-blue font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
              >
                Browse Parts <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-semibold text-slate-900 mb-2">Support & Service</h4>
              <p className="text-sm text-gray-600 mb-4">
                Contact our technical support team for assistance with your products.
              </p>
              <Link
                href="#"
                className="text-jost-blue font-semibold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
              >
                Get Support <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useState } from "react"
import { FileText, Book, Wrench, Info, BookOpen, ChevronDown, ChevronUp } from "lucide-react"

interface ProductCategoryReferenceDocumentsProps {
  brand?: string
  category?: string
}

// Language flags data
const languageFlags = [
  { code: "DE", flag: "🇩🇪", name: "German" },
  { code: "EN", flag: "🇬🇧", name: "English" },
  { code: "FR", flag: "🇫🇷", name: "French" },
  { code: "ES", flag: "🇪🇸", name: "Spanish" },
  { code: "IT", flag: "🇮🇹", name: "Italian" },
  { code: "PT", flag: "🇵🇹", name: "Portuguese" },
  { code: "NL", flag: "🇳🇱", name: "Dutch" },
  { code: "PL", flag: "🇵🇱", name: "Polish" },
  { code: "RU", flag: "🇷🇺", name: "Russian" },
  { code: "CN", flag: "🇨🇳", name: "Chinese" },
]

// Document types/tabs
const documentTypes = [
  { id: "productflyer", label: "Productflyer", icon: FileText },
  { id: "mounting", label: "Mounting and Operating Instructions", icon: Book },
  { id: "repair", label: "Repair Manuals", icon: Wrench },
  { id: "technical", label: "Technical Information", icon: Info },
  { id: "catalogue", label: "Product Catalogue", icon: BookOpen },
]

// Document data organized by type and category
const documentsData = {
  productflyer: {
    "JOST World Portfolio": [
      {
        name: "JOST Innovation",
        description: "Smart Systems for Trucks and Trailers",
        date: "08/2022",
        languages: ["DE", "EN"],
      },
    ],
    "Customer-specific Information": [
      {
        name: "Handbook Truck seller DAF",
        description: "",
        date: "11/2025",
        languages: ["DE", "EN", "FR", "IT", "ES"],
      },
      { name: "Handbook Truck seller IVECO", description: "", date: "08/2025", languages: ["DE", "EN", "FR", "ES"] },
      {
        name: "Handbook Truck seller MAN",
        description: "",
        date: "09/2025",
        languages: ["DE", "EN", "FR", "ES", "NL"],
      },
      {
        name: "Handbook Truck seller Mercedes-Benz",
        description: "",
        date: "09/2025",
        languages: ["DE", "EN", "FR", "IT", "ES", "NL"],
      },
      { name: "Handbook Truck seller Renault", description: "", date: "10/2025", languages: ["DE", "EN", "FR"] },
      { name: "Handbook Truck seller SCANIA", description: "", date: "07/2025", languages: ["DE", "EN"] },
      { name: "Handbook Truck seller Volvo", description: "", date: "09/2025", languages: ["DE", "EN"] },
      { name: "Sensor fifth wheel coupling for MAN", description: "", date: "07/2024", languages: ["DE", "EN"] },
    ],
    "Branch-specific Information": [
      { name: "Systems and solutions", description: "for special transport", date: "03/2025", languages: ["DE", "EN"] },
    ],
    "Systems for Truck and Trailer": [
      { name: "KKS", description: "", date: "08/2025", languages: ["DE", "EN", "FR", "IT", "ES"] },
      { name: "KKS Cool", description: "", date: "05/2025", languages: ["DE", "EN", "FR", "IT", "ES"] },
      { name: "JSK80 KKS", description: "", date: "05/2025", languages: ["DE", "EN", "FR", "IT", "ES"] },
    ],
    Truck: [
      {
        name: "FlashTronic",
        description: "Safe locking check with sensor",
        date: "01/2009",
        languages: ["DE", "EN", "FR", "IT", "ES"],
      },
      {
        name: "JOST High-performance-lubricant Bio",
        description: "",
        date: "05/2025",
        languages: ["DE", "EN", "FR", "ES"],
      },
      { name: "JSK 34", description: "Super lightweight, safe and reliable", date: "11/2025", languages: ["DE", "EN"] },
      { name: "JSK 36 D Air Release", description: "", date: "11/2025", languages: ["DE", "EN"] },
      {
        name: "JSK 36DV",
        description: "Light-weight, versatile, proven",
        date: "02/2017",
        languages: ["DE", "EN", "NL"],
      },
      { name: "JSK 52", description: "Heavy Duty fifth wheel coupling", date: "07/2013", languages: ["DE"] },
      {
        name: "JSK DH",
        description: "The simplest dual height fifth wheel system on the market",
        date: "11/2025",
        languages: ["DE", "EN"],
      },
      { name: "JSK SL", description: "The new slider", date: "04/2008", languages: ["DE", "EN"] },
      {
        name: "King Pin Finder",
        description: "Coupling safely – visibly great.",
        date: "05/2025",
        languages: ["DE", "EN", "FR", "IT", "ES"],
      },
      {
        name: "LubeTronic 1Point",
        description: "Always lubricated safely",
        date: "08/2025",
        languages: ["DE", "EN", "FR", "IT", "ES"],
      },
      {
        name: "LubeTronic 5Point",
        description: "The central lubrication system for fifth wheel couplings",
        date: "05/2025",
        languages: ["DE", "EN", "FR", "IT", "ES"],
      },
      {
        name: "Original spare parts",
        description: "Better safe than sorry!",
        date: "09/2025",
        languages: ["DE", "EN", "FR", "ES", "NL"],
      },
      { name: "ProTech Slider", description: "Less weight and more robust", date: "11/2015", languages: ["DE", "EN"] },
      {
        name: "Repairkits",
        description: "Original spare parts",
        date: "05/2025",
        languages: ["DE", "EN", "FR", "IT", "ES"],
      },
      {
        name: "SKS",
        description: "Sensor-Coupling-System with remote display",
        date: "05/2025",
        languages: ["DE", "EN", "FR"],
      },
      {
        name: "Safety and convenience",
        description: "Sensoric + LubeTronic",
        date: "09/2016",
        languages: ["DE", "EN", "FR", "IT", "ES"],
      },
      {
        name: "Sensor coupling",
        description: "Safe solution with remote display",
        date: "01/2021",
        languages: ["DE", "EN", "FR"],
      },
      { name: "Service Servicenotes JSK 34", description: "", date: "08/2021", languages: ["DE", "EN", "FR"] },
      { name: "Service notes JSK", description: "", date: "10/2023", languages: ["DE", "EN"] },
      {
        name: "Tools and aids",
        description: "for JOST, ROCKINGER and TRIDEC products",
        date: "04/2025",
        languages: ["DE", "EN", "FR", "ES", "NL"],
      },
      { name: "Wear Limit Gauges", description: "", date: "10/2025", languages: ["DE", "EN", "FR"] },
    ],
    Trailer: [
      { name: "Drop legs", description: "", date: "01/2023", languages: ["DE", "EN"] },
      { name: "KLK", description: "ball bearing turntable", date: "02/2019", languages: ["DE", "EN"] },
      { name: "KLK DR", description: "Double-row Ball Bearing Turntables", date: "11/2019", languages: ["DE", "EN"] },
      { name: "KZ1012-08", description: "Spare parts kit for dealers", date: "11/2025", languages: ["DE", "EN", "FR"] },
      {
        name: "MODUL B",
        description: "Order System for Dealers with Comparison List",
        date: "11/2025",
        languages: ["DE", "EN"],
      },
      {
        name: "MODUL CA",
        description: "The new generation of aluminium landing gears",
        date: "11/2025",
        languages: ["DE", "EN", "FR"],
      },
      { name: "MODUL CS", description: "Stabilizer leg", date: "09/2016", languages: ["FR", "ES"] },
      { name: "MODUL CS", description: "Stabilising leg", date: "10/2025", languages: ["DE", "EN"] },
      {
        name: "Modul E-Drive",
        description: "The electric landing gear for increased comfort and safety at the touch of a button",
        date: "05/2025",
        languages: ["DE", "EN", "FR", "IT", "ES"],
      },
      {
        name: "OPTIMA",
        description: "Weight-optimised landing gear for long-distance transport",
        date: "05/2025",
        languages: ["DE"],
      },
      { name: "OPTIMA - L500", description: "Cross-reference list", date: "07/2019", languages: ["DE", "EN", "FR"] },
      {
        name: "Telescopic landing gears",
        description: "Our experience, your benefit! Proven millions of times over.",
        date: "04/2025",
        languages: ["DE", "EN", "FR", "IT", "ES"],
      },
      {
        name: "Tools and aids",
        description: "for JOST, ROCKINGER and TRIDEC products",
        date: "04/2025",
        languages: ["DE", "EN", "FR", "ES", "NL"],
      },
    ],
  },
  mounting: {
    "Fifth Wheel Couplings": [
      {
        name: "JSK 37 Series",
        description: "Mounting and Operating Instructions",
        date: "06/2025",
        languages: ["DE", "EN", "FR", "ES", "IT"],
      },
      { name: "JSK 42 Series", description: "Installation Guide", date: "05/2025", languages: ["DE", "EN", "FR"] },
      {
        name: "Automatic Lubricator SK 3108",
        description: "Operating Instructions",
        date: "03/2025",
        languages: ["DE", "EN", "FR", "IT", "ES", "PL"],
      },
    ],
    "Landing Gear": [
      {
        name: "MODUL Series",
        description: "Mounting Instructions",
        date: "04/2025",
        languages: ["DE", "EN", "FR", "ES"],
      },
      {
        name: "Modul E-Drive",
        description: "Installation and Operating Manual",
        date: "02/2025",
        languages: ["DE", "EN", "FR", "IT"],
      },
    ],
    Turntables: [
      { name: "KLK Series", description: "Mounting and Maintenance Guide", date: "01/2025", languages: ["DE", "EN"] },
    ],
  },
  repair: {
    "Fifth Wheel Couplings": [
      {
        name: "JSK Repair Kit Installation",
        description: "Step-by-step repair guide",
        date: "08/2025",
        languages: ["DE", "EN", "FR"],
      },
      { name: "Lock Jaw Replacement", description: "Repair Manual", date: "06/2025", languages: ["DE", "EN"] },
      {
        name: "Wear Parts Replacement",
        description: "Service Manual",
        date: "05/2025",
        languages: ["DE", "EN", "FR", "ES"],
      },
    ],
    "Landing Gear": [
      { name: "Gearbox Service", description: "Repair Instructions", date: "04/2025", languages: ["DE", "EN"] },
      { name: "Leg Tube Replacement", description: "Service Manual", date: "03/2025", languages: ["DE", "EN", "FR"] },
    ],
  },
  technical: {
    "Fifth Wheel Couplings": [
      {
        name: "D-Value Calculation",
        description: "Technical Information Sheet",
        date: "09/2025",
        languages: ["DE", "EN", "FR", "ES", "IT"],
      },
      {
        name: "Load Capacity Charts",
        description: "Technical Specifications",
        date: "08/2025",
        languages: ["DE", "EN"],
      },
      {
        name: "Coupling Height Adjustment",
        description: "Technical Guide",
        date: "07/2025",
        languages: ["DE", "EN", "FR"],
      },
    ],
    "Landing Gear": [
      {
        name: "Load Ratings",
        description: "Technical Data Sheet",
        date: "06/2025",
        languages: ["DE", "EN", "FR", "ES"],
      },
      {
        name: "Gear Ratio Specifications",
        description: "Technical Information",
        date: "05/2025",
        languages: ["DE", "EN"],
      },
    ],
    General: [
      {
        name: "ECE-R55 Compliance",
        description: "Regulatory Information",
        date: "04/2025",
        languages: ["DE", "EN", "FR", "ES", "IT", "PL"],
      },
      { name: "Material Specifications", description: "Technical Data", date: "03/2025", languages: ["DE", "EN"] },
    ],
  },
  catalogue: {
    "Complete Catalogues": [
      {
        name: "JOST Truck & Trailer",
        description: "Complete Product Catalogue 2025",
        date: "01/2025",
        languages: ["DE", "EN", "FR", "ES", "IT", "PL", "RU", "CN"],
      },
      {
        name: "Fifth Wheel Couplings",
        description: "Product Range Overview",
        date: "11/2024",
        languages: ["DE", "EN", "FR", "ES"],
      },
      {
        name: "Landing Gear Systems",
        description: "Product Catalogue",
        date: "10/2024",
        languages: ["DE", "EN", "FR"],
      },
      {
        name: "Turntables and Slewing Rings",
        description: "Product Overview",
        date: "09/2024",
        languages: ["DE", "EN"],
      },
    ],
    "Spare Parts": [
      {
        name: "Original Spare Parts",
        description: "Parts Catalogue",
        date: "08/2024",
        languages: ["DE", "EN", "FR", "ES", "IT"],
      },
      { name: "Wear Parts Overview", description: "Replacement Parts Guide", date: "07/2024", languages: ["DE", "EN"] },
    ],
  },
}

// Language flag component
function LanguageFlag({ code }: { code: string }) {
  const lang = languageFlags.find((l) => l.code === code)
  if (!lang) return null

  return (
    <span
      className="inline-flex items-center justify-center w-7 h-5 text-[10px] font-bold bg-gray-100 border border-gray-300 rounded text-gray-700 hover:bg-jost-blue hover:text-white hover:border-jost-blue transition-colors cursor-pointer"
      title={lang.name}
    >
      {code}
    </span>
  )
}

// Document row component
function DocumentRow({ doc }: { doc: { name: string; description: string; date: string; languages: string[] } }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 px-4 border-b border-gray-100 hover:bg-gray-50 transition-colors group">
      <div className="flex-1 mb-2 sm:mb-0">
        <span className="text-jost-blue font-medium hover:underline cursor-pointer">{doc.name}</span>
        {doc.description && <span className="text-gray-600 ml-2">{doc.description}</span>}
        <span className="text-gray-400 ml-2 text-sm">{doc.date}</span>
      </div>
      <div className="flex flex-wrap gap-1">
        {doc.languages.map((lang) => (
          <LanguageFlag key={lang} code={lang} />
        ))}
      </div>
    </div>
  )
}

// Category section component
function CategorySection({
  title,
  documents,
  isExpanded,
  onToggle,
}: {
  title: string
  documents: { name: string; description: string; date: string; languages: string[] }[]
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <div className="mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-3 px-4 bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-lg text-left"
      >
        <h4 className="text-lg font-semibold text-slate-800">{title}</h4>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">{documents.length} documents</span>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </div>
      </button>
      {isExpanded && (
        <div className="bg-white border border-t-0 border-gray-200 rounded-b-lg">
          {documents.map((doc, idx) => (
            <DocumentRow key={`${doc.name}-${idx}`} doc={doc} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProductCategoryReferenceDocuments({
  brand,
  category,
}: ProductCategoryReferenceDocumentsProps = {}) {
  const [activeTab, setActiveTab] = useState("productflyer")
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({})

  const toggleCategory = (categoryName: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryName]: !prev[categoryName],
    }))
  }

  const currentDocuments = documentsData[activeTab as keyof typeof documentsData] || {}

  const isCategoryExpanded = (categoryName: string) => {
    return expandedCategories[categoryName] === true
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 text-balance">Reference Documents</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto text-pretty leading-relaxed">
            Access comprehensive documentation including product flyers, mounting instructions, repair manuals,
            technical specifications, and product catalogues.
          </p>
        </div>

        {/* Document Type Tabs */}
        <div className="mb-8 border-b border-gray-200">
          <div className="flex flex-wrap gap-12 items-center justify-center">
            {documentTypes.map((type) => {
              const Icon = type.icon
              const isActive = activeTab === type.id
              return (
                <button
                  key={type.id}
                  onClick={() => setActiveTab(type.id)}
                  className={`flex items-center px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap gap-2 ${
                    isActive
                      ? "border-jost-blue text-jost-blue bg-blue-50"
                      : "border-transparent text-gray-600 hover:text-jost-blue hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{type.label}</span>
                  <span className="sm:hidden">{type.label.split(" ")[0]}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Documents List */}
        <div className="max-w-5xl mx-auto">
          {Object.keys(currentDocuments).length > 0 ? (
            Object.entries(currentDocuments).map(([categoryName, docs]) => (
              <CategorySection
                key={categoryName}
                title={categoryName}
                documents={docs}
                isExpanded={isCategoryExpanded(categoryName)}
                onToggle={() => toggleCategory(categoryName)}
              />
            ))
          ) : (
            <div className="text-center py-12 text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No documents available in this category.</p>
            </div>
          )}
        </div>

        {/* Download All Button */}
        <div className="text-center mt-8">
          <button className="inline-flex items-center gap-2 bg-jost-blue text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
            <FileText className="w-5 h-5" />
            Download All Documents
          </button>
        </div>
      </div>
    </section>
  )
}

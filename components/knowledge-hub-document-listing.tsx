"use client"

import { useState, useMemo } from "react"
import { Search, Filter, ChevronDown, ChevronUp, FileText, Calendar, X, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Document {
  id: string
  title: string
  description: string
  date: string
  brand: string
  category: string
  group: string
  languages: { code: string; flag: string; name: string }[]
}

interface Props {
  category: string
  title: string
  description: string
  initialDocumentType?: string
}

const allDocuments: Document[] = [
  // JOST - Truck & Trailer
  {
    id: "jost-innovation-2022",
    title: "JOST Innovation",
    description: "Smart Systems for Trucks and Trailers",
    date: "08/2022",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "JOST World Portfolio",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
  {
    id: "handbook-daf",
    title: "Handbook Truck seller DAF",
    description: "Complete guide for DAF truck configurations",
    date: "11/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Customer-specific Information",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
      { code: "fr", flag: "🇫🇷", name: "French" },
      { code: "it", flag: "🇮🇹", name: "Italian" },
    ],
  },
  {
    id: "handbook-iveco",
    title: "Handbook Truck seller IVECO",
    description: "Complete guide for IVECO truck configurations",
    date: "08/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Customer-specific Information",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
      { code: "fr", flag: "🇫🇷", name: "French" },
    ],
  },
  {
    id: "handbook-man",
    title: "Handbook Truck seller MAN",
    description: "Complete guide for MAN truck configurations",
    date: "09/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Customer-specific Information",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
      { code: "fr", flag: "🇫🇷", name: "French" },
      { code: "es", flag: "🇪🇸", name: "Spanish" },
      { code: "pl", flag: "🇵🇱", name: "Polish" },
    ],
  },
  {
    id: "handbook-mercedes",
    title: "Handbook Truck seller Mercedes-Benz",
    description: "Complete guide for Mercedes-Benz truck configurations",
    date: "09/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Customer-specific Information",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
      { code: "fr", flag: "🇫🇷", name: "French" },
      { code: "it", flag: "🇮🇹", name: "Italian" },
    ],
  },
  {
    id: "kks-system",
    title: "KKS",
    description: "King pin coupling system overview",
    date: "08/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Systems for Truck and Trailer",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
  {
    id: "kks-cool",
    title: "KKS Cool",
    description: "Cooling system for temperature-controlled transport",
    date: "05/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Systems for Truck and Trailer",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
  {
    id: "flashtronic",
    title: "FlashTronic",
    description: "Safe locking check with sensor",
    date: "01/2009",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Truck",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
      { code: "fr", flag: "🇫🇷", name: "French" },
      { code: "it", flag: "🇮🇹", name: "Italian" },
    ],
  },
  {
    id: "jsk-34",
    title: "JSK 34",
    description: "Super lightweight, safe and reliable",
    date: "11/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Truck",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
  {
    id: "jsk-36d",
    title: "JSK 36 D Air Release",
    description: "Fifth wheel coupling with air release mechanism",
    date: "11/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Truck",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
  {
    id: "jsk-52",
    title: "JSK 52",
    description: "Heavy Duty fifth wheel coupling",
    date: "07/2013",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Truck",
    languages: [{ code: "en", flag: "🇬🇧", name: "English" }],
  },
  {
    id: "wear-limit-gauges",
    title: "Wear Limit Gauges",
    description: "Tools for measuring fifth wheel coupling wear",
    date: "10/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Truck",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
      { code: "pl", flag: "🇵🇱", name: "Polish" },
    ],
  },
  {
    id: "drop-legs",
    title: "Drop legs",
    description: "Landing gear systems for trailers",
    date: "01/2023",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Trailer",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
  {
    id: "klk-turntable",
    title: "KLK ball bearing turntable",
    description: "Ball bearing turntables for trailers",
    date: "02/2019",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Trailer",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
  {
    id: "modul-e-drive",
    title: "Modul E-Drive",
    description: "The electric landing gear for increased comfort and safety",
    date: "05/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Trailer",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
      { code: "fr", flag: "🇫🇷", name: "French" },
    ],
  },
  {
    id: "optima-landing-gear",
    title: "OPTIMA",
    description: "Weight-optimised landing gear for long-distance transport",
    date: "05/2025",
    brand: "JOST",
    category: "Truck & Trailer",
    group: "Trailer",
    languages: [{ code: "en", flag: "🇬🇧", name: "English" }],
  },
  // JOST - Container Systems
  {
    id: "container-twist-locks",
    title: "Container Twist Locks",
    description: "Secure container fastening solutions",
    date: "03/2025",
    brand: "JOST",
    category: "Container Systems",
    group: "Container Equipment",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
  {
    id: "container-chassis",
    title: "Container Chassis Systems",
    description: "Complete chassis solutions for container transport",
    date: "06/2024",
    brand: "JOST",
    category: "Container Systems",
    group: "Container Equipment",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
      { code: "fr", flag: "🇫🇷", name: "French" },
    ],
  },
  // ROCKINGER
  {
    id: "rockinger-tow-bar",
    title: "ROCKINGER Tow Bar Couplings",
    description: "Premium tow bar coupling systems",
    date: "04/2025",
    brand: "ROCKINGER",
    category: "Truck & Trailer",
    group: "Couplings",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
  {
    id: "rockinger-drawbar",
    title: "ROCKINGER Drawbar Eyes",
    description: "High-quality drawbar eye components",
    date: "02/2025",
    brand: "ROCKINGER",
    category: "Truck & Trailer",
    group: "Couplings",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
      { code: "fr", flag: "🇫🇷", name: "French" },
    ],
  },
  // TRIDEC
  {
    id: "tridec-steering",
    title: "TRIDEC Steering Systems",
    description: "Advanced trailer steering solutions",
    date: "01/2025",
    brand: "TRIDEC",
    category: "Axle Systems",
    group: "Steering",
    languages: [
      { code: "en", flag: "🇬🇧", name: "English" },
      { code: "de", flag: "🇩🇪", name: "German" },
    ],
  },
]

const brands = ["JOST", "ROCKINGER", "TRIDEC", "Edbro", "Quicke"]
const categories = ["Truck & Trailer", "Container Systems", "Axle Systems"]
const groups = [
  "JOST World Portfolio",
  "Customer-specific Information",
  "Systems for Truck and Trailer",
  "Truck",
  "Trailer",
  "Container Equipment",
  "Couplings",
  "Steering",
]
const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "pl", name: "Polish", flag: "🇵🇱" },
]

type SortOption = "date-desc" | "date-asc" | "title-asc" | "title-desc"

const documentTypes = [
  { id: "product-flyers", label: "Product Flyers" },
  { id: "installation-guides", label: "Installation Guides" },
  { id: "repair-manuals", label: "Repair Manuals" },
  { id: "technical-specs", label: "Technical Specifications" },
  { id: "product-catalogs", label: "Product Catalogs" },
  { id: "faqs", label: "FAQs & Support" },
  { id: "configuration-assembly", label: "Configuration & Assembly" },
  { id: "operation-maintenance", label: "Operation & Maintenance" },
  { id: "spare-parts-repair", label: "Spare Parts & Repair" },
]

export default function KnowledgeHubDocumentListing({ category, title, description, initialDocumentType }: Props) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedGroups, setSelectedGroups] = useState<string[]>([])
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [selectedDocumentTypes, setSelectedDocumentTypes] = useState<string[]>(
    initialDocumentType ? [initialDocumentType] : [],
  )
  const [sortBy, setSortBy] = useState<SortOption>("date-desc")
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const [expandedFilters, setExpandedFilters] = useState({
    documentType: true,
    brand: true,
    category: true,
    group: true,
    language: true,
  })

  const toggleFilter = (filter: keyof typeof expandedFilters) => {
    setExpandedFilters((prev) => ({ ...prev, [filter]: !prev[filter] }))
  }

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]))
  }

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]))
  }

  const toggleGroup = (group: string) => {
    setSelectedGroups((prev) => (prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]))
  }

  const toggleLanguage = (lang: string) => {
    setSelectedLanguages((prev) => (prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]))
  }

  const toggleDocumentType = (typeId: string) => {
    setSelectedDocumentTypes((prev) => (prev.includes(typeId) ? prev.filter((t) => t !== typeId) : [...prev, typeId]))
  }

  const clearDocumentTypeFilters = () => {
    setSelectedDocumentTypes([])
  }

  const clearAllFilters = () => {
    setSelectedBrands([])
    setSelectedCategories([])
    setSelectedGroups([])
    setSelectedLanguages([])
    setSelectedDocumentTypes([])
    setSearchQuery("")
    // router.push(`/knowledge-hub/all-documents`, { scroll: false }) // Removed, handled by state changes
  }

  const filteredDocuments = useMemo(() => {
    let docs = [...allDocuments]

    if (selectedDocumentTypes.length > 0) {
      const typeKeywords: Record<string, string[]> = {
        "product-flyers": ["flyer", "overview", "brochure", "portfolio"],
        "installation-guides": ["handbook", "mounting", "installation", "guide"],
        "repair-manuals": ["repair", "maintenance", "service"],
        "technical-specs": ["specification", "technical", "data sheet"],
        "product-catalogs": ["catalog", "catalogue", "range"],
        faqs: ["faq", "support", "question"],
        "configuration-assembly": ["configuration", "assembly", "setup"],
        "operation-maintenance": ["operation", "maintenance", "operating"],
        "spare-parts-repair": ["spare parts", "repair kit", "replacement"],
      }

      // Combine keywords from all selected document types
      const allKeywords = selectedDocumentTypes.flatMap((type) => typeKeywords[type] || [])

      if (allKeywords.length > 0) {
        docs = docs.filter((doc) =>
          allKeywords.some(
            (keyword) =>
              doc.title.toLowerCase().includes(keyword) ||
              doc.description.toLowerCase().includes(keyword) ||
              doc.group.toLowerCase().includes(keyword),
          ),
        )
      }
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      docs = docs.filter(
        (doc) =>
          doc.title.toLowerCase().includes(query) ||
          doc.description.toLowerCase().includes(query) ||
          doc.group.toLowerCase().includes(query),
      )
    }

    if (selectedBrands.length > 0) {
      docs = docs.filter((doc) => selectedBrands.includes(doc.brand))
    }

    if (selectedCategories.length > 0) {
      docs = docs.filter((doc) => selectedCategories.includes(doc.category))
    }

    if (selectedGroups.length > 0) {
      docs = docs.filter((doc) => selectedGroups.includes(doc.group))
    }

    if (selectedLanguages.length > 0) {
      docs = docs.filter((doc) => doc.languages.some((lang) => selectedLanguages.includes(lang.code)))
    }

    docs.sort((a, b) => {
      switch (sortBy) {
        case "date-desc":
          return (
            new Date(b.date.split("/").reverse().join("-")).getTime() -
            new Date(a.date.split("/").reverse().join("-")).getTime()
          )
        case "date-asc":
          return (
            new Date(a.date.split("/").reverse().join("-")).getTime() -
            new Date(b.date.split("/").reverse().join("-")).getTime()
          )
        case "title-asc":
          return a.title.localeCompare(b.title)
        case "title-desc":
          return b.title.localeCompare(a.title)
        default:
          return 0
      }
    })

    return docs
  }, [
    searchQuery,
    selectedBrands,
    selectedCategories,
    selectedGroups,
    selectedLanguages,
    selectedDocumentTypes,
    sortBy,
  ])

  const activeFilterCount =
    selectedBrands.length +
    selectedCategories.length +
    selectedGroups.length +
    selectedLanguages.length +
    selectedDocumentTypes.length

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <button
          onClick={() => toggleFilter("documentType")}
          className="flex items-center justify-between w-full text-left font-semibold text-slate-900 mb-3"
        >
          <span className="flex items-center gap-2">
            Document Type
            {selectedDocumentTypes.length > 0 && (
              <span className="text-xs bg-jost-blue text-white px-2 py-0.5 rounded-full">
                {selectedDocumentTypes.length}
              </span>
            )}
          </span>
          {expandedFilters.documentType ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedFilters.documentType && (
          <div className="space-y-2">
            {documentTypes.map((type) => (
              <label key={type.id} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedDocumentTypes.includes(type.id)}
                  onChange={() => toggleDocumentType(type.id)}
                  className="w-4 h-4 rounded border-gray-300 text-jost-blue focus:ring-jost-blue"
                />
                <span className="text-sm text-gray-700 group-hover:text-jost-blue">{type.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="border-b border-gray-200 pb-4">
        <button
          onClick={() => toggleFilter("brand")}
          className="flex items-center justify-between w-full text-left font-semibold text-slate-900 mb-3"
        >
          <span>Brand</span>
          {expandedFilters.brand ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedFilters.brand && (
          <div className="space-y-2">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="w-4 h-4 rounded border-gray-300 text-jost-blue focus:ring-jost-blue"
                />
                <span className="text-sm text-gray-700 group-hover:text-jost-blue">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="border-b border-gray-200 pb-4">
        <button
          onClick={() => toggleFilter("category")}
          className="flex items-center justify-between w-full text-left font-semibold text-slate-900 mb-3"
        >
          <span>Category</span>
          {expandedFilters.category ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedFilters.category && (
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                  className="w-4 h-4 rounded border-gray-300 text-jost-blue focus:ring-jost-blue"
                />
                <span className="text-sm text-gray-700 group-hover:text-jost-blue">{cat}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="border-b border-gray-200 pb-4">
        <button
          onClick={() => toggleFilter("group")}
          className="flex items-center justify-between w-full text-left font-semibold text-slate-900 mb-3"
        >
          <span>Document Group</span>
          {expandedFilters.group ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedFilters.group && (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {groups.map((group) => (
              <label key={group} className="flex items-center gap-2 cursor-pointer group/item">
                <input
                  type="checkbox"
                  checked={selectedGroups.includes(group)}
                  onChange={() => toggleGroup(group)}
                  className="w-4 h-4 rounded border-gray-300 text-jost-blue focus:ring-jost-blue"
                />
                <span className="text-sm text-gray-700 group-hover/item:text-jost-blue">{group}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="pb-4">
        <button
          onClick={() => toggleFilter("language")}
          className="flex items-center justify-between w-full text-left font-semibold text-slate-900 mb-3"
        >
          <span>Language</span>
          {expandedFilters.language ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedFilters.language && (
          <div className="space-y-2">
            {languages.map((lang) => (
              <label key={lang.code} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedLanguages.includes(lang.code)}
                  onChange={() => toggleLanguage(lang.code)}
                  className="w-4 h-4 rounded border-gray-300 text-jost-blue focus:ring-jost-blue"
                />
                <span className="text-sm text-gray-700 group-hover:text-jost-blue">
                  {lang.flag} {lang.name}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={clearAllFilters}
          className="w-full py-2 px-4 text-sm font-medium text-jost-blue border border-jost-blue rounded-lg hover:bg-jost-blue hover:text-white transition-colors"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-gray-200 border-b-0 bg-slate-50">
        <div className="container mx-auto px-6 py-16 pt-24 pb-2.5">
          <Link href="/knowledge-hub" className="inline-flex items-center gap-2 text-jost-blue hover:underline mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Knowledge Hub
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">All Documents</h1>
          <p className="text-gray-600">{description}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-lg text-slate-900">Filters</h2>
                {activeFilterCount > 0 && (
                  <button onClick={clearAllFilters} className="text-sm text-jost-blue hover:underline">
                    Clear all
                  </button>
                )}
              </div>
              <FilterSidebar />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Search and Sort Bar */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search documents..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-jost-blue/20 focus:border-jost-blue"
                  />
                </div>
                <div className="flex items-center gap-4">
                  {/* Mobile Filter Button */}
                  <button
                    onClick={() => setMobileFiltersOpen(true)}
                    className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <Filter className="w-4 h-4" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="bg-jost-blue text-white text-xs px-2 py-0.5 rounded-full">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>
                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-jost-blue/20 focus:border-jost-blue bg-white"
                  >
                    <option value="date-desc">Newest First</option>
                    <option value="date-asc">Oldest First</option>
                    <option value="title-asc">Title A-Z</option>
                    <option value="title-desc">Title Z-A</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Filters Tags */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedDocumentTypes.map((typeId) => {
                  const typeLabel = documentTypes.find((t) => t.id === typeId)?.label
                  return (
                    <span
                      key={typeId}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-jost-blue/10 text-jost-blue rounded-full text-sm"
                    >
                      {typeLabel}
                      <button
                        onClick={() => toggleDocumentType(typeId)}
                        className="hover:bg-jost-blue/20 rounded-full p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )
                })}
                {selectedBrands.map((brand) => (
                  <span
                    key={brand}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-jost-blue/10 text-jost-blue rounded-full text-sm"
                  >
                    {brand}
                    <button onClick={() => toggleBrand(brand)} className="hover:bg-jost-blue/20 rounded-full p-0.5">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
                {selectedCategories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-jost-blue/10 text-jost-blue rounded-full text-sm"
                  >
                    {cat}
                    <button onClick={() => toggleCategory(cat)} className="hover:bg-jost-blue/20 rounded-full p-0.5">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
                {selectedGroups.map((group) => (
                  <span
                    key={group}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-jost-blue/10 text-jost-blue rounded-full text-sm"
                  >
                    {group}
                    <button onClick={() => toggleGroup(group)} className="hover:bg-jost-blue/20 rounded-full p-0.5">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
                {selectedLanguages.map((langCode) => {
                  const lang = languages.find((l) => l.code === langCode)
                  return (
                    <span
                      key={langCode}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-jost-blue/10 text-jost-blue rounded-full text-sm"
                    >
                      {lang?.flag} {lang?.name}
                      <button
                        onClick={() => toggleLanguage(langCode)}
                        className="hover:bg-jost-blue/20 rounded-full p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )
                })}
              </div>
            )}

            {/* Results Count */}
            <div className="mb-4 text-sm text-gray-600">
              Showing {filteredDocuments.length} document{filteredDocuments.length !== 1 ? "s" : ""}
            </div>

            {/* Document List */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {filteredDocuments.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {filteredDocuments.map((doc, idx) => (
                    <div
                      key={doc.id}
                      className={`p-4 hover:bg-blue-50/50 transition-colors ${idx % 2 === 1 ? "bg-gray-50/50" : ""}`}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3">
                            <FileText className="w-5 h-5 text-jost-blue flex-shrink-0 mt-0.5" />
                            <div>
                              <h3 className="font-semibold text-jost-blue hover:underline cursor-pointer">
                                {doc.title}
                              </h3>
                              <p className="text-sm text-gray-600 mt-0.5">{doc.description}</p>
                              <div className="flex flex-wrap items-center gap-2 mt-2">
                                <span className="inline-flex items-center gap-1 text-xs text-jost-orange">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {doc.date}
                                </span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                                  {doc.brand}
                                </span>
                                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                                  {doc.group}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 pl-8 lg:pl-0">
                          {doc.languages.map((lang) => (
                            <button
                              key={lang.code}
                              title={`Download in ${lang.name}`}
                              className="w-8 h-6 flex items-center justify-center text-sm hover:bg-gray-100 rounded transition-colors"
                            >
                              {lang.flag}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">No documents found</h3>
                  <p className="text-gray-600 mb-4">Try adjusting your filters or search query</p>
                  <button onClick={clearAllFilters} className="text-jost-blue hover:underline">
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-lg text-slate-900">Filters</h2>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar />
            <div className="mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full bg-jost-blue text-white py-3 rounded-xl font-semibold hover:bg-jost-blue/90 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Breadcrumb } from "@/components/breadcrumb"
import {
  MapPin,
  Search,
  ChevronDown,
  ArrowRight,
  Calendar,
  Users,
  Building2,
  Globe,
  FileText,
  Download,
  X,
  Clock,
  CalendarDays,
} from "lucide-react"

// Event data with categories
const eventsData = [
  {
    id: 1,
    title: "Annual General Meeting 2025",
    location: "Frankfurt, Germany",
    date: "2025-03-15",
    time: "10:00AM",
    duration: "1 day",
    category: "Financial Events",
    type: "AGM",
    attendees: 8,
    country: "Germany",
    isPast: false,
    description: "Join us for our Annual General Meeting where we discuss company performance and future strategy.",
  },
  {
    id: 2,
    title: "Q1 2025 Earnings Call",
    location: "Virtual Event",
    date: "2025-04-28",
    time: "14:00PM",
    duration: "2 hours",
    category: "Financial Events",
    type: "Earnings",
    attendees: 12,
    country: "Virtual",
    isPast: false,
    description: "Quarterly earnings presentation and analyst Q&A session.",
  },
  {
    id: 3,
    title: "Investor Day 2025",
    location: "Munich, Germany",
    date: "2025-05-20",
    time: "09:00AM",
    duration: "1 day",
    category: "Investor Events",
    type: "Investor Day",
    attendees: 15,
    country: "Germany",
    isPast: false,
    description: "Deep dive into our business segments and strategic initiatives.",
  },
  {
    id: 4,
    title: "Capital Markets Day",
    location: "London, UK",
    date: "2025-06-12",
    time: "09:30AM",
    duration: "1 day",
    category: "Investor Events",
    type: "Capital Markets",
    attendees: 10,
    country: "United Kingdom",
    isPast: false,
    description: "Comprehensive review of financial strategy and market positioning.",
  },
  {
    id: 5,
    title: "Q2 2025 Earnings Call",
    location: "Virtual Event",
    date: "2025-07-25",
    time: "14:00PM",
    duration: "2 hours",
    category: "Financial Events",
    type: "Earnings",
    attendees: 11,
    country: "Virtual",
    isPast: false,
    description: "Second quarter financial results and outlook presentation.",
  },
  {
    id: 6,
    title: "Institutional Investor Roadshow",
    location: "New York, USA",
    date: "2025-09-08",
    time: "08:00AM",
    duration: "3 days",
    category: "Investor Events",
    type: "Roadshow",
    attendees: 6,
    country: "United States",
    isPast: false,
    description: "Meeting with institutional investors across major financial centers.",
  },
  {
    id: 7,
    title: "Q3 2025 Earnings Call",
    location: "Virtual Event",
    date: "2025-10-30",
    time: "14:00PM",
    duration: "2 hours",
    category: "Financial Events",
    type: "Earnings",
    attendees: 12,
    country: "Virtual",
    isPast: false,
    description: "Third quarter financial results and business update.",
  },
  {
    id: 8,
    title: "Annual General Meeting 2024",
    location: "Frankfurt, Germany",
    date: "2024-03-20",
    time: "10:00AM",
    duration: "1 day",
    category: "Financial Events",
    type: "AGM",
    attendees: 9,
    country: "Germany",
    isPast: true,
    description: "2024 Annual General Meeting - completed.",
  },
  {
    id: 9,
    title: "Investor Day 2024",
    location: "Munich, Germany",
    date: "2024-05-15",
    time: "09:00AM",
    duration: "1 day",
    category: "Investor Events",
    type: "Investor Day",
    attendees: 14,
    country: "Germany",
    isPast: true,
    description: "2024 Investor Day event - completed.",
  },
  {
    id: 10,
    title: "Q4 2024 Earnings Call",
    location: "Virtual Event",
    date: "2024-11-28",
    time: "14:00PM",
    duration: "2 hours",
    category: "Financial Events",
    type: "Earnings",
    attendees: 10,
    country: "Virtual",
    isPast: true,
    description: "Fourth quarter 2024 financial results - completed.",
  },
  {
    id: 11,
    title: "ESG Investor Briefing",
    location: "Paris, France",
    date: "2024-09-10",
    time: "11:00AM",
    duration: "4 hours",
    category: "Investor Events",
    type: "Briefing",
    attendees: 7,
    country: "France",
    isPast: true,
    description: "Sustainability and ESG strategy presentation - completed.",
  },
  {
    id: 12,
    title: "Debt Investor Meeting",
    location: "Zurich, Switzerland",
    date: "2024-07-22",
    time: "10:00AM",
    duration: "1 day",
    category: "Investor Events",
    type: "Debt Meeting",
    attendees: 5,
    country: "Switzerland",
    isPast: true,
    description: "Meeting with debt investors and bondholders - completed.",
  },
]

const publicationsData = [
  {
    id: 1,
    title: "Annual Report 2024",
    date: "2025-03-28",
    type: "Annual Report",
    financialResult: "Revenue: €1.2B (+8.5% YoY)",
    description: "Comprehensive annual financial report including audited statements and business review.",
    fileSize: "4.2 MB",
    downloads: 1250,
  },
  {
    id: 2,
    title: "Q4 2024 Quarterly Report",
    date: "2025-02-15",
    type: "Quarterly Report",
    financialResult: "EBIT: €98M (+12% QoQ)",
    description: "Fourth quarter financial results and operational highlights.",
    fileSize: "2.1 MB",
    downloads: 890,
  },
  {
    id: 3,
    title: "Q3 2024 Quarterly Report",
    date: "2024-11-12",
    type: "Quarterly Report",
    financialResult: "Net Income: €72M (+6% YoY)",
    description: "Third quarter interim report with segment performance analysis.",
    fileSize: "1.8 MB",
    downloads: 720,
  },
  {
    id: 4,
    title: "Investor Presentation - Capital Markets Day",
    date: "2024-10-20",
    type: "Presentation",
    financialResult: "5-Year Growth Strategy",
    description: "Strategic vision and growth initiatives presented at Capital Markets Day.",
    fileSize: "8.5 MB",
    downloads: 1580,
  },
  {
    id: 5,
    title: "Q2 2024 Quarterly Report",
    date: "2024-08-08",
    type: "Quarterly Report",
    financialResult: "Free Cash Flow: €145M",
    description: "Second quarter results with cash flow analysis and outlook.",
    fileSize: "1.9 MB",
    downloads: 650,
  },
  {
    id: 6,
    title: "ESG Report 2024",
    date: "2024-06-30",
    type: "ESG Report",
    financialResult: "Carbon Neutral by 2035",
    description: "Environmental, Social, and Governance performance and sustainability targets.",
    fileSize: "6.3 MB",
    downloads: 420,
  },
  {
    id: 7,
    title: "Q1 2024 Quarterly Report",
    date: "2024-05-10",
    type: "Quarterly Report",
    financialResult: "Order Intake: €380M",
    description: "First quarter financial results and market development.",
    fileSize: "1.7 MB",
    downloads: 580,
  },
  {
    id: 8,
    title: "Annual Report 2023",
    date: "2024-03-25",
    type: "Annual Report",
    financialResult: "Revenue: €1.1B (+5.2% YoY)",
    description: "Full year 2023 audited financial statements and directors report.",
    fileSize: "4.0 MB",
    downloads: 2100,
  },
  {
    id: 9,
    title: "Investor Factsheet Q4 2024",
    date: "2025-01-15",
    type: "Factsheet",
    financialResult: "Market Cap: €850M",
    description: "Key company facts, figures, and investment highlights.",
    fileSize: "0.8 MB",
    downloads: 340,
  },
]

// Helper functions
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return {
    day: date.getDate().toString().padStart(2, "0"),
    month: date.toLocaleString("en-US", { month: "short" }).toUpperCase(),
    monthAbbr: date.toLocaleString("en-US", { month: "short" }).toUpperCase().split("").join(" "),
    fullDate: date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
  }
}

const getEventTypeIcon = (type: string) => {
  switch (type) {
    case "AGM":
      return null
    case "Earnings":
      return null
    case "Investor Day":
      return null
    case "Capital Markets":
      return null
    case "Roadshow":
      return null
    case "Briefing":
      return null
    default:
      return null
  }
}

export default function EventsPublicationsPage() {
  const [activeTab, setActiveTab] = useState<"events" | "publications">("events")
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("date-asc")
  const [countryFilter, setCountryFilter] = useState("all")
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)
  const [pubCategory, setPubCategory] = useState("all")
  const [pubSearchQuery, setPubSearchQuery] = useState("")
  const [pubSortBy, setPubSortBy] = useState("date-desc")
  const [selectedEvent, setSelectedEvent] = useState<(typeof eventsData)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Get unique countries
  const countries = useMemo(() => {
    const countrySet = new Set(eventsData.map((e) => e.country))
    return Array.from(countrySet).sort()
  }, [])

  // Filter and sort events
  const filteredEvents = useMemo(() => {
    let filtered = eventsData

    // Category filter
    if (activeCategory === "financial") {
      filtered = filtered.filter((e) => e.category === "Financial Events" && !e.isPast)
    } else if (activeCategory === "investor") {
      filtered = filtered.filter((e) => e.category === "Investor Events" && !e.isPast)
    } else if (activeCategory === "past") {
      filtered = filtered.filter((e) => e.isPast)
    } else {
      filtered = filtered.filter((e) => !e.isPast)
    }

    // Country filter
    if (countryFilter !== "all") {
      filtered = filtered.filter((e) => e.country === countryFilter)
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (e) =>
          e.title.toLowerCase().includes(query) ||
          e.location.toLowerCase().includes(query) ||
          e.type.toLowerCase().includes(query),
      )
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === "date-asc") {
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      } else if (sortBy === "date-desc") {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else if (sortBy === "popularity") {
        return b.attendees - a.attendees
      }
      return 0
    })

    return filtered
  }, [activeCategory, countryFilter, searchQuery, sortBy])

  // Category counts
  const categoryCounts = useMemo(() => {
    return {
      all: eventsData.filter((e) => !e.isPast).length,
      financial: eventsData.filter((e) => e.category === "Financial Events" && !e.isPast).length,
      investor: eventsData.filter((e) => e.category === "Investor Events" && !e.isPast).length,
      past: eventsData.filter((e) => e.isPast).length,
    }
  }, [])

  const filteredPublications = useMemo(() => {
    let filtered = publicationsData

    // Category filter
    if (pubCategory !== "all") {
      filtered = filtered.filter((p) => p.type === pubCategory)
    }

    // Search filter
    if (pubSearchQuery) {
      const query = pubSearchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.type.toLowerCase().includes(query) ||
          p.financialResult.toLowerCase().includes(query),
      )
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      if (pubSortBy === "date-desc") {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else if (pubSortBy === "date-asc") {
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      } else if (pubSortBy === "popularity") {
        return b.downloads - a.downloads
      }
      return 0
    })

    return filtered
  }, [pubCategory, pubSearchQuery, pubSortBy])

  const pubCategoryCounts = useMemo(() => {
    return {
      all: publicationsData.length,
      "Annual Report": publicationsData.filter((p) => p.type === "Annual Report").length,
      "Quarterly Report": publicationsData.filter((p) => p.type === "Quarterly Report").length,
      Presentation: publicationsData.filter((p) => p.type === "Presentation").length,
      "ESG Report": publicationsData.filter((p) => p.type === "ESG Report").length,
      Factsheet: publicationsData.filter((p) => p.type === "Factsheet").length,
    }
  }, [])

  const openEventModal = (event: (typeof eventsData)[0]) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const closeEventModal = () => {
    setIsModalOpen(false)
    setSelectedEvent(null)
  }

  const generateCalendarUrl = (event: (typeof eventsData)[0]) => {
    const startDate = new Date(event.date)
    const endDate = new Date(event.date)

    // Parse duration to set end time
    if (event.duration.includes("day")) {
      const days = Number.parseInt(event.duration) || 1
      endDate.setDate(endDate.getDate() + days)
    } else if (event.duration.includes("hour")) {
      const hours = Number.parseInt(event.duration) || 2
      endDate.setHours(endDate.getHours() + hours)
    }

    const formatDateForCalendar = (date: Date) => {
      return (
        date
          .toISOString()
          .replace(/-|:|\.\d+/g, "")
          .slice(0, 15) + "Z"
      )
    }

    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: event.title,
      dates: `${formatDateForCalendar(startDate)}/${formatDateForCalendar(endDate)}`,
      details: event.description,
      location: event.location,
    })

    return `https://calendar.google.com/calendar/render?${params.toString()}`
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/corporate-event-conference.jpg"
            alt="JOST Investor Events"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/50" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-jost-orange/20 text-jost-orange px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Calendar className="w-4 h-4" />
              Investor Relations
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 lg:text-5xl">Events & Publications</h1>
            <p className="text-gray-300 leading-relaxed text-lg">
              Stay informed about upcoming investor events, earnings calls, and access our comprehensive library of
              financial publications and reports.
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="container mx-auto px-6 py-3">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Investors", href: "/investors" },
              { label: "Events & Publications", href: "/investors/events-publications" },
            ]}
          />
        </div>
      </div>

      {/* Main Content */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-6">
          {/* Page Title and Tab Switcher */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <h2 className="font-bold text-gray-900 mb-4 md:mb-0 text-4xl">
              {activeTab === "events" ? "Events" : "Publications"}
            </h2>
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab("events")}
                className={`px-6 py-3 font-medium transition-colors relative text-base ${
                  activeTab === "events" ? "text-green-700" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Events
                {activeTab === "events" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-700" />}
              </button>
              <button
                onClick={() => setActiveTab("publications")}
                className={`px-6 py-3 font-medium transition-colors relative text-base ${
                  activeTab === "publications" ? "text-green-700" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Publications
                {activeTab === "publications" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-700" />
                )}
              </button>
            </div>
          </div>

          {activeTab === "events" && (
            <>
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { key: "all", label: "Upcoming Events", count: categoryCounts.all },
                  { key: "financial", label: "Financial Events", count: categoryCounts.financial },
                  { key: "investor", label: "Investor Events", count: categoryCounts.investor },
                  { key: "past", label: "Past Events", count: categoryCounts.past },
                ].map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setActiveCategory(cat.key)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      activeCategory === cat.key
                        ? "bg-jost-blue text-white"
                        : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    {cat.label} ({cat.count})
                  </button>
                ))}
              </div>

              {/* Filters Row */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  {activeCategory === "all"
                    ? "Upcoming Events"
                    : activeCategory === "financial"
                      ? "Financial Events"
                      : activeCategory === "investor"
                        ? "Investor Events"
                        : "Past Events"}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search events..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-jost-blue/20 focus:border-jost-blue w-48"
                    />
                  </div>

                  {/* Country Filter */}
                  <div className="relative">
                    <button
                      onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition-colors"
                    >
                      <Globe className="w-4 h-4" />
                      <span>{countryFilter === "all" ? "All Countries" : countryFilter}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    {showCountryDropdown && (
                      <div className="absolute top-full mt-1 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[180px]">
                        <button
                          onClick={() => {
                            setCountryFilter("all")
                            setShowCountryDropdown(false)
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                            countryFilter === "all" ? "text-jost-blue font-medium" : "text-gray-600"
                          }`}
                        >
                          All Countries
                        </button>
                        {countries.map((country) => (
                          <button
                            key={country}
                            onClick={() => {
                              setCountryFilter(country)
                              setShowCountryDropdown(false)
                            }}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                              countryFilter === country ? "text-jost-blue font-medium" : "text-gray-600"
                            }`}
                          >
                            {country}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-jost-blue/20"
                  >
                    <option value="date-asc">Date (Earliest)</option>
                    <option value="date-desc">Date (Latest)</option>
                    <option value="popularity">Popularity</option>
                  </select>
                </div>
              </div>

              {/* Events Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => {
                  const dateInfo = formatDate(event.date)
                  return (
                    <div
                      key={event.id}
                      className={`${event.isPast ? "bg-gray-200" : "bg-white"} rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300`}
                    >
                      <div className="flex gap-4">
                        {/* Date Block */}
                        <div className="flex-shrink-0 text-center">
                          <div className="text-4xl font-bold text-gray-900">{dateInfo.day}</div>
                          <div className="text-sm text-gray-500 tracking-widest">{dateInfo.monthAbbr}</div>
                        </div>

                        {/* Event Details */}
                        <div className="flex-1 min-w-0">
                          {/* Event Type Badge */}
                          {getEventTypeIcon(event.type)}

                          <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{event.title}</h4>

                          <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                            <span className="truncate">{event.location}</span>
                          </div>

                          {/* Time, Date, Duration */}
                          <div className="flex flex-wrap items-center gap-3 text-sm mb-4 text-green-700 font-semibold">
                            <span>{event.time}</span>
                            <span>{dateInfo.fullDate}</span>
                            <span>{event.duration}</span>
                          </div>

                          {/* Attendee Indicators */}

                          {/* View Details Link */}
                          <div className="flex justify-end border-t py-2 mt-5">
                            <button
                              onClick={() => openEventModal(event)}
                              className="inline-flex items-center gap-1 text-sm hover:text-green-700 transition-colors text-jost-blue font-medium"
                            >
                              View details
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {filteredEvents.length === 0 && (
                <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
                  <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
                  <p className="text-gray-500">Try adjusting your filters or search criteria.</p>
                </div>
              )}

              {/* See All Events Link */}
              {filteredEvents.length > 0 && (
                <div className="text-center mt-8">
                  <button className="inline-flex items-center gap-2 text-gray-600 hover:text-green-700 transition-colors">
                    See all events
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}

          {activeTab === "publications" && (
            <>
              {/* Publication Category Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { key: "all", label: "All Publications", count: pubCategoryCounts.all },
                  { key: "Annual Report", label: "Annual Reports", count: pubCategoryCounts["Annual Report"] },
                  { key: "Quarterly Report", label: "Quarterly Reports", count: pubCategoryCounts["Quarterly Report"] },
                  { key: "Presentation", label: "Presentations", count: pubCategoryCounts["Presentation"] },
                  { key: "ESG Report", label: "ESG Reports", count: pubCategoryCounts["ESG Report"] },
                  { key: "Factsheet", label: "Factsheets", count: pubCategoryCounts["Factsheet"] },
                ].map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setPubCategory(cat.key)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      pubCategory === cat.key
                        ? "bg-jost-blue text-white"
                        : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    {cat.label} ({cat.count})
                  </button>
                ))}
              </div>

              {/* Filters Row */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  {pubCategory === "all" ? "All Publications" : pubCategory + "s"}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search publications..."
                      value={pubSearchQuery}
                      onChange={(e) => setPubSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-jost-blue/20 focus:border-jost-blue w-48"
                    />
                  </div>

                  {/* Sort */}
                  <select
                    value={pubSortBy}
                    onChange={(e) => setPubSortBy(e.target.value)}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-jost-blue/20"
                  >
                    <option value="date-desc">Date (Latest)</option>
                    <option value="date-asc">Date (Earliest)</option>
                    <option value="popularity">Most Downloaded</option>
                  </select>
                </div>
              </div>

              {/* Publications Grid - Mirrors Events card layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPublications.map((pub) => {
                  const dateInfo = formatDate(pub.date)
                  return (
                    <div
                      key={pub.id}
                      className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex gap-4">
                        {/* Date Block */}
                        <div className="flex-shrink-0 text-center">
                          <div className="text-4xl font-bold text-gray-900">{dateInfo.day}</div>
                          <div className="text-sm text-gray-500 tracking-widest">{dateInfo.monthAbbr}</div>
                        </div>

                        {/* Publication Details */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{pub.title}</h4>

                          <div className="flex items-center gap-1 text-gray-500 text-sm mb-0">
                            <FileText className="w-3.5 h-3.5 flex-shrink-0" />
                            <span className="truncate">Financial Report</span>
                          </div>

                          {/* Financial Result */}
                          <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                            
                          </div>

                          {/* File Info */}
                          <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                            <span className="text-jost-green font-medium">PDF • {pub.fileSize}</span>
                            
                          </div>

                          {/* View Details Link */}
                          <div className="flex justify-end border-t py-2 mt-2">
                            <Link
                              href="#"
                              className="inline-flex items-center gap-1 text-sm hover:text-green-700 transition-colors text-jost-blue font-medium"
                            >
                              <Download className="w-4 h-4" />
                              Download
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {filteredPublications.length === 0 && (
                <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
                  <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No publications found</h3>
                  <p className="text-gray-500">Try adjusting your filters or search criteria.</p>
                </div>
              )}

              {/* See All Publications Link */}
              {filteredPublications.length > 0 && (
                <div className="text-center mt-8">
                  <button className="inline-flex items-center gap-2 text-gray-600 hover:text-green-700 transition-colors">
                    See all publications
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Event Detail Modal */}
      {isModalOpen && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={closeEventModal}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          {/* Modal Content */}
          <div
            className="relative bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-jost-blue text-white p-6 rounded-t-xl">
              <button
                onClick={closeEventModal}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-start gap-4">
                {/* Date Block */}
                <div className="flex-shrink-0 bg-white/10 rounded-lg p-3 text-center">
                  <div className="text-3xl font-bold">{formatDate(selectedEvent.date).day}</div>
                  <div className="text-sm tracking-wider opacity-90">{formatDate(selectedEvent.date).month}</div>
                </div>

                <div className="flex-1">
                  <span className="inline-block px-2 py-1 bg-white/20 rounded text-xs font-medium mb-2">
                    {selectedEvent.category}
                  </span>
                  <h2 className="text-xl font-bold">{selectedEvent.title}</h2>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Event Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="font-medium text-gray-900">{selectedEvent.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Time</p>
                    <p className="font-medium text-gray-900">{selectedEvent.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                    <CalendarDays className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="font-medium text-gray-900">{formatDate(selectedEvent.date).fullDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Duration</p>
                    <p className="font-medium text-gray-900">{selectedEvent.duration}</p>
                  </div>
                </div>
              </div>

              {/* Event Type Badge */}
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-jost-blue flex items-center justify-center text-white">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Event Type</p>
                  <p className="font-medium text-gray-900">{selectedEvent.type}</p>
                </div>
              </div>

              {/* Event Description */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">About this event</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{selectedEvent.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                <a
                  href={generateCalendarUrl(selectedEvent)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-jost-green text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  <Calendar className="w-5 h-5" />
                  Add to Calendar
                </a>
                
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact IR Section */}
      <section className="bg-jost-blue py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Questions about JOST?</h2>
            <p className="text-blue-100 mb-8">
              Our Investor Relations team is here to help. Contact us for more information about our company,
              financials, or upcoming events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/investors"
                className="inline-flex items-center justify-center gap-2 bg-white text-jost-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Investor Relations
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-jost-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Contact IR Team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

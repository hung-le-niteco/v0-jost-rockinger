"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  Calendar,
  MapPin,
  ChevronDown,
  ArrowRight,
  Briefcase,
  Truck,
  Tractor,
  Droplets,
  ArrowLeft,
  Download,
  User,
  Linkedin,
  Facebook,
  Mail,
  X,
  Clock,
  CalendarDays,
  Users,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import Footer from "@/components/footer"

const allEvents = [
  {
    id: 1,
    title: "Annual General Meeting 2026",
    location: "Neu-Isenburg, Germany",
    country: "Germany",
    date: "2026-01-15",
    time: "10:00 AM",
    duration: "1 day",
    category: "Financial Events",
    attendees: 5,
    featured: true,
  },
  {
    id: 2,
    title: "IAA Transportation 2026",
    location: "Hannover, Germany",
    country: "Germany",
    date: "2026-02-10",
    time: "09:00 AM",
    duration: "5 days",
    category: "Trade Fair Events",
    attendees: 8,
    featured: true,
  },
  {
    id: 3,
    title: "Transport Innovation Summit",
    location: "Munich, Germany",
    country: "Germany",
    date: "2026-02-20",
    time: "08:30 AM",
    duration: "2 days",
    category: "Business Lines Events",
    businessLine: "Transport",
    attendees: 6,
    featured: false,
  },
  {
    id: 4,
    title: "Agritechnica 2026",
    location: "Hannover, Germany",
    country: "Germany",
    date: "2026-03-05",
    time: "09:00 AM",
    duration: "6 days",
    category: "Trade Fair Events",
    attendees: 9,
    featured: false,
  },
  {
    id: 5,
    title: "Capital Markets Day 2026",
    location: "Frankfurt, Germany",
    country: "Germany",
    date: "2026-03-15",
    time: "10:00 AM",
    duration: "1 day",
    category: "Financial Events",
    attendees: 5,
    featured: false,
  },
  {
    id: 6,
    title: "Agricultural Equipment Expo",
    location: "Paris, France",
    country: "France",
    date: "2026-04-08",
    time: "09:00 AM",
    duration: "3 days",
    category: "Business Lines Events",
    businessLine: "Agriculture",
    attendees: 7,
    featured: false,
  },
  {
    id: 7,
    title: "Hydraulics Technology Forum",
    location: "Stuttgart, Germany",
    country: "Germany",
    date: "2026-04-22",
    time: "10:00 AM",
    duration: "2 days",
    category: "Business Lines Events",
    businessLine: "Hydraulics",
    attendees: 5,
    featured: false,
  },
  {
    id: 8,
    title: "JOST Investor Day",
    location: "Neu-Isenburg, Germany",
    country: "Germany",
    date: "2026-05-10",
    time: "09:00 AM",
    duration: "1 day",
    category: "Financial Events",
    attendees: 6,
    featured: false,
  },
  {
    id: 9,
    title: "Commercial Vehicle Show",
    location: "Birmingham, UK",
    country: "United Kingdom",
    date: "2026-05-18",
    time: "09:00 AM",
    duration: "4 days",
    category: "Trade Fair Events",
    attendees: 7,
    featured: false,
  },
  {
    id: 10,
    title: "Transport Logistics Paris",
    location: "Paris, France",
    country: "France",
    date: "2026-06-02",
    time: "08:00 AM",
    duration: "3 days",
    category: "Business Lines Events",
    businessLine: "Transport",
    attendees: 6,
    featured: false,
  },
  {
    id: 11,
    title: "North America Trucking Expo",
    location: "Chicago, USA",
    country: "USA",
    date: "2026-06-15",
    time: "09:00 AM",
    duration: "4 days",
    category: "Trade Fair Events",
    attendees: 8,
    featured: false,
  },
  {
    id: 12,
    title: "Asia Pacific Agriculture Summit",
    location: "Shanghai, China",
    country: "China",
    date: "2026-07-08",
    time: "10:00 AM",
    duration: "3 days",
    category: "Business Lines Events",
    businessLine: "Agriculture",
    attendees: 7,
    featured: false,
  },
]

const categories = ["All Events", "Financial Events", "Business Lines Events", "Trade Fair Events"]
const businessLines = ["All Business Lines", "Transport", "Agriculture", "Hydraulics"]

function EventsCalendarPage() {
  const [activeTab, setActiveTab] = useState<"news" | "events">("events")
  const [selectedCategory, setSelectedCategory] = useState("All Events")
  const [selectedBusinessLine, setSelectedBusinessLine] = useState("All Business Lines")
  const [selectedCountry, setSelectedCountry] = useState("All Countries")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("date-asc")
  const [showCountryDropdown, setShowCountryDropdown] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<(typeof allEvents)[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const countries = useMemo(() => {
    const countrySet = new Set(allEvents.map((event) => event.country))
    return ["All Countries", ...Array.from(countrySet).sort()]
  }, [])

  const filteredEvents = useMemo(() => {
    let events = [...allEvents]

    if (selectedCategory !== "All Events") {
      events = events.filter((event) => event.category === selectedCategory)
    }

    if (selectedCategory === "Business Lines Events" && selectedBusinessLine !== "All Business Lines") {
      events = events.filter((event) => event.businessLine === selectedBusinessLine)
    }

    if (selectedCountry !== "All Countries") {
      events = events.filter((event) => event.country === selectedCountry)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      events = events.filter(
        (event) => event.title.toLowerCase().includes(query) || event.location.toLowerCase().includes(query),
      )
    }

    events.sort((a, b) => {
      if (sortBy === "date-asc") {
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      } else if (sortBy === "date-desc") {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else if (sortBy === "popularity") {
        return b.attendees - a.attendees
      }
      return 0
    })

    return events
  }, [selectedCategory, selectedBusinessLine, selectedCountry, searchQuery, sortBy])

  const getCategoryCount = (category: string) => {
    if (category === "All Events") return allEvents.length
    return allEvents.filter((event) => event.category === category).length
  }

  const getBusinessLineCount = (businessLine: string) => {
    const businessLineEvents = allEvents.filter((event) => event.category === "Business Lines Events")
    if (businessLine === "All Business Lines") return businessLineEvents.length
    return businessLineEvents.filter((event) => event.businessLine === businessLine).length
  }

  const getCountryCount = (country: string) => {
    if (country === "All Countries") return allEvents.length
    return allEvents.filter((event) => event.country === country).length
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return {
      day: date.getDate().toString().padStart(2, "0"),
      month: date.toLocaleString("en-US", { month: "short" }).toUpperCase(),
      full: date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
    }
  }

  const getBusinessLineIcon = (businessLine?: string) => {
    switch (businessLine) {
      case "Transport":
        return <Truck className="w-4 h-4" />
      case "Agriculture":
        return <Tractor className="w-4 h-4" />
      case "Hydraulics":
        return <Droplets className="w-4 h-4" />
      default:
        return <Briefcase className="w-4 h-4" />
    }
  }

  const getBusinessLineStyle = (businessLine?: string) => {
    switch (businessLine) {
      case "Transport":
        return {
          bg: "bg-jost-blue",
          hoverBg: "hover:bg-jost-blue/90",
          ring: "ring-blue-200",
          text: "Transport - Commercial vehicle solutions",
        }
      case "Agriculture":
        return {
          bg: "bg-jost-orange",
          hoverBg: "hover:bg-jost-orange/90",
          ring: "ring-orange-200",
          text: "Agriculture - Farming equipment systems",
        }
      case "Hydraulics":
        return {
          bg: "bg-yellow-500",
          hoverBg: "hover:bg-yellow-600",
          ring: "ring-yellow-200",
          text: "Hydraulics - Fluid power solutions",
        }
      default:
        return {
          bg: "bg-gray-500",
          hoverBg: "hover:bg-gray-600",
          ring: "ring-gray-200",
          text: "Business Event",
        }
    }
  }

  const openEventModal = (event: (typeof allEvents)[0]) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const closeEventModal = () => {
    setIsModalOpen(false)
    setSelectedEvent(null)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-[60px] bg-gray-50">
        {/* Hero Banner */}
        <section className="relative h-[40vh] min-h-[320px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-jost-blue via-jost-blue/95 to-jost-blue/80" />
          <div className="absolute inset-0 bg-[url('/corporate-event-conference.jpg')] bg-cover bg-center opacity-20" />
          <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">Events Calendar</h1>
              <p className="text-xl text-white/90">
                Stay updated with JOST's upcoming events, trade fairs, and investor meetings
              </p>
            </div>
          </div>
        </section>

        {/* Breadcrumb */}
        <div className="bg-gray-100 border-b border-gray-200">
          <div className="container mx-auto px-6 py-3">
            <nav className="flex items-center gap-2 text-sm">
              <Link href="/" className="text-gray-500 hover:text-jost-blue transition-colors">
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <Link href="/news-media" className="text-gray-500 hover:text-jost-blue transition-colors">
                News & Media
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-jost-blue font-medium">Events Calendar</span>
            </nav>
          </div>
        </div>

        {/* News/Events Tab Switcher */}

        {/* Main Content */}
        <section className="py-12">
          <div className="container mx-auto px-6">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>

              {/* Filters Row */}
              <div className="flex flex-wrap items-center gap-4">
                {/* Search */}
                <div className="relative"></div>

                {/* Country Filter */}
                <div className="relative">
                  <button
                    onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white hover:bg-gray-50"
                  >
                    <span className="text-gray-600">Country:</span>
                    <span className="font-medium">{selectedCountry}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>
                  {showCountryDropdown && (
                    <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[200px]">
                      {countries.map((country) => (
                        <button
                          key={country}
                          onClick={() => {
                            setSelectedCountry(country)
                            setShowCountryDropdown(false)
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${
                            selectedCountry === country ? "bg-green-50 text-green-700" : "text-gray-700"
                          }`}
                        >
                          <span>{country}</span>
                          <span className="text-gray-400 text-xs">({getCountryCount(country)})</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="date-asc">Date (Earliest)</option>
                  <option value="date-desc">Date (Latest)</option>
                  <option value="popularity">Popularity</option>
                </select>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category)
                    setSelectedBusinessLine("All Business Lines")
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-green-700 text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                  }`}
                >
                  {category} ({getCategoryCount(category)})
                </button>
              ))}
            </div>

            {selectedCategory === "Business Lines Events" && (
              <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-gray-500 font-medium">Business Line:</span>
                  {businessLines.map((line) => {
                    const getButtonColor = () => {
                      if (selectedBusinessLine !== line) {
                        return "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                      }
                      switch (line) {
                        case "All Business Lines":
                          return "bg-jost-gray text-white"
                        case "Transport":
                          return "bg-jost-blue text-white"
                        case "Agriculture":
                          return "bg-jost-orange text-white"
                        case "Hydraulics":
                          return "bg-yellow-500 text-white"
                        default:
                          return "bg-jost-orange text-white"
                      }
                    }
                    return (
                      <button
                        key={line}
                        onClick={() => setSelectedBusinessLine(line)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${getButtonColor()}`}
                      >
                        {line === "Transport" && <Truck className="w-4 h-4" />}
                        {line === "Agriculture" && <Tractor className="w-4 h-4" />}
                        {line === "Hydraulics" && <Droplets className="w-4 h-4" />}
                        {line}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Events Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => {
                const dateInfo = formatDate(event.date)
                const businessLineStyle = event.businessLine ? getBusinessLineStyle(event.businessLine) : null
                return (
                  <div
                    key={event.id}
                    className="group bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex gap-4">
                      {/* Date Block */}
                      <div className="flex-shrink-0 text-center">
                        <div className="text-4xl font-bold text-gray-900">{dateInfo.day}</div>
                        <div className="text-sm text-gray-500 tracking-wider">{dateInfo.month}</div>
                      </div>

                      {/* Event Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{event.title}</h3>
                        <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                          <MapPin className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{event.location}</span>
                        </div>

                        {/* Time, Date, Duration */}
                        <div className="flex flex-wrap items-center gap-3 text-sm text-jost-green font-semibold">
                          <span>{event.time}</span>
                          <span>{dateInfo.full}</span>
                          <span>{event.duration}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t mt-9 pt-3.5">
                      {/* Business Line Badge */}
                      {event.businessLine && businessLineStyle ? (
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white ${businessLineStyle.bg}`}
                        >
                          {getBusinessLineIcon(event.businessLine)}
                          {event.businessLine}
                        </span>
                      ) : (
                        <div></div>
                      )}

                      {/* View Details Link */}
                      <button
                        onClick={() => openEventModal(event)}
                        className="text-sm text-gray-600 hover:text-green-700 flex items-center gap-1 transition-colors"
                      >
                        View details
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* No Results */}
            {filteredEvents.length === 0 && (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
                <p className="text-gray-600">Try adjusting your filters or search query.</p>
              </div>
            )}

            {/* See All Events Link */}
            {filteredEvents.length > 0 && (
              <div className="text-center mt-8">
                <button className="text-gray-600 hover:text-green-700 flex items-center gap-1 mx-auto transition-colors">
                  See all events
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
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
                      <p className="font-medium text-gray-900">{formatDate(selectedEvent.date).full}</p>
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

                {/* Business Line Badge */}
                {selectedEvent.businessLine && (
                  <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <div
                      className={`w-10 h-10 rounded-full ${getBusinessLineStyle(selectedEvent.businessLine).bg} flex items-center justify-center text-white`}
                    >
                      {getBusinessLineIcon(selectedEvent.businessLine)}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Business Line</p>
                      <p className="font-medium text-gray-900">{selectedEvent.businessLine}</p>
                    </div>
                  </div>
                )}

                {/* Event Description */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">About this event</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Join JOST at {selectedEvent.title}. This{" "}
                    {selectedEvent.category.toLowerCase().replace(" events", "")} event will take place in{" "}
                    {selectedEvent.location} and will run for {selectedEvent.duration}. Connect with industry leaders,
                    explore innovative solutions, and discover the latest developments in the commercial vehicle and
                    agricultural equipment sector.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-jost-green text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
                    <Calendar className="w-5 h-5" />
                    Add to Calendar
                  </button>
                  
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

// Sample article data for news articles
const articles: Record<string, any> = {
  "alex-tan-interview": {
    id: 1,
    title: "Social Media Interview Alex Tan, CEO Region APAC",
    category: "Leadership",
    date: "November 20, 2025",
    author: "JOST Communications Team",
    image: "/business-meeting-corporate-office.jpg",
    content: [
      {
        type: "paragraph",
        text: "In an exclusive interview, Alex Tan, CEO of JOST's Asia-Pacific region, shares his insights on the company's strategic direction and the future of the hydraulics and coupling systems industry in the region.",
      },
      {
        type: "heading",
        text: "Leading Innovation in APAC",
      },
      {
        type: "paragraph",
        text: "With over 20 years of experience in the commercial vehicle industry, Alex Tan has been instrumental in driving JOST's growth across the Asia-Pacific markets. Under his leadership, the region has seen significant expansion in both market share and technological capabilities.",
      },
      {
        type: "image",
        src: "/diverse-team-collaboration.png",
        caption: "JOST APAC leadership team collaborating on regional strategy",
      },
      {
        type: "paragraph",
        text: '"Our focus has always been on understanding the unique needs of our customers in the APAC region," says Tan. "The commercial vehicle market here is incredibly diverse, with varying requirements across different countries. We\'ve invested heavily in local R&D and manufacturing to ensure we can deliver solutions that truly meet these needs."',
      },
      {
        type: "heading",
        text: "Digital Transformation and Smart Solutions",
      },
      {
        type: "paragraph",
        text: "One of the key initiatives under Tan's leadership has been the integration of digital technologies into JOST's product portfolio. From IoT-enabled coupling systems to predictive maintenance solutions, the company is at the forefront of the industry's digital transformation.",
      },
      {
        type: "video",
        thumbnail: "/truck-driver-with-tablet-technology.jpg",
        caption: "Watch: JOST's digital fleet management solutions in action",
      },
      {
        type: "paragraph",
        text: "The company has also strengthened its partnerships with local manufacturers and fleet operators, creating a robust ecosystem that supports innovation and drives industry standards forward.",
      },
      {
        type: "heading",
        text: "Sustainability and Future Outlook",
      },
      {
        type: "paragraph",
        text: "Looking ahead, Tan emphasizes JOST's commitment to sustainability and environmental responsibility. The company is actively working on lightweight materials, energy-efficient manufacturing processes, and products that help reduce the carbon footprint of commercial vehicle operations.",
      },
      {
        type: "paragraph",
        text: '"The future of our industry is not just about performance and reliability," Tan concludes. "It\'s about creating solutions that are sustainable, intelligent, and truly valuable to our customers and the communities we serve."',
      },
    ],
    relatedArticles: [
      {
        title: "JOST Strengthens Position in Asian Markets",
        slug: "jost-asian-markets",
        image: "/blue-jost-truck-with-crane.jpg",
        date: "November 18, 2025",
      },
      {
        title: "New Manufacturing Facility Opens in Germany",
        slug: "new-facility-germany",
        image: "/jost-manufacturing-facility-advanced-production-te.jpg",
        date: "November 15, 2025",
      },
    ],
  },
  "truck-racing-championship": {
    id: 2,
    title:
      "Excitement right up to the Finish Line: JOST at the Season Finale of the European Truck Racing Championship 2025",
    category: "Events",
    date: "November 18, 2025",
    author: "JOST Sports Marketing Team",
    image: "/blue-jost-truck-with-crane.jpg",
    content: [
      {
        type: "paragraph",
        text: "The 2025 European Truck Racing Championship concluded with an spectacular finale, and JOST was there celebrating another successful season as a key technology partner in professional truck racing.",
      },
      {
        type: "heading",
        text: "A Season of Success",
      },
      {
        type: "paragraph",
        text: "Throughout the 2025 season, JOST's cutting-edge coupling technology has been an integral part of the racing trucks, demonstrating exceptional reliability and performance under the most demanding conditions.",
      },
      {
        type: "image",
        src: "/blue-jost-truck-with-crane.jpg",
        caption: "JOST-equipped racing truck at the championship finale",
      },
      {
        type: "paragraph",
        text: "The partnership between JOST and the racing teams showcases the company's commitment to pushing the boundaries of technology and performance. The extreme conditions of truck racing provide valuable insights that feed back into product development for commercial applications.",
      },
      {
        type: "heading",
        text: "Technology Meets Motorsport",
      },
      {
        type: "paragraph",
        text: "JOST's involvement in truck racing goes beyond sponsorship. The company's engineers work closely with racing teams to optimize coupling systems for maximum performance, reliability, and safety - innovations that ultimately benefit everyday commercial vehicle operators.",
      },
    ],
    relatedArticles: [
      {
        title: "JOST and Hyva at NUFAM 2025",
        slug: "nufam-2025",
        image: "/industrial-truck-equipment.jpg",
        date: "November 15, 2025",
      },
      {
        title: "JOST Receives Industry Innovation Award",
        slug: "innovation-award",
        image: "/industrial-truck-equipment.jpg",
        date: "November 12, 2025",
      },
    ],
  },
  "nufam-2025": {
    id: 3,
    title: "JOST and Hyva at NUFAM 2025: Smart Systems and Sustainable Solutions",
    category: "Trade Shows",
    date: "November 15, 2025",
    author: "JOST Trade Show Team",
    image: "/industrial-truck-equipment.jpg",
    content: [
      {
        type: "paragraph",
        text: "JOST and Hyva showcased their latest innovations at NUFAM 2025, Europe's leading commercial vehicle trade fair, presenting a comprehensive range of smart hydraulic systems and sustainable technologies.",
      },
      {
        type: "heading",
        text: "Innovation on Display",
      },
      {
        type: "paragraph",
        text: "The exhibition featured JOST's newest generation of intelligent coupling systems, fifth wheels, and landing gear, alongside Hyva's advanced hydraulic solutions for tipping and lifting applications.",
      },
      {
        type: "image",
        src: "/industrial-truck-parts-and-components.jpg",
        caption: "JOST's latest coupling technology on display at NUFAM 2025",
      },
      {
        type: "paragraph",
        text: "Visitors to the JOST and Hyva booth experienced firsthand how digital connectivity and smart sensors are transforming traditional truck components into intelligent systems that enhance safety, efficiency, and operational visibility.",
      },
      {
        type: "heading",
        text: "Sustainable Solutions for the Future",
      },
      {
        type: "paragraph",
        text: "A major focus of the presentation was sustainability. Both companies demonstrated their commitment to environmental responsibility through lightweight designs, energy-efficient manufacturing, and products that help reduce fuel consumption and emissions.",
      },
      {
        type: "paragraph",
        text: "The trade fair provided an excellent platform for engaging with customers, partners, and industry experts, strengthening JOST's position as a leading innovator in the commercial vehicle sector.",
      },
    ],
    relatedArticles: [
      {
        title: "Sustainability Report 2024 Published",
        slug: "sustainability-report-2024",
        image: "/sustainable-technology-green-innovation-renewable-.jpg",
        date: "November 18, 2025",
      },
      {
        title: "New Manufacturing Facility Opens in Germany",
        slug: "new-facility-germany",
        image: "/jost-manufacturing-facility-advanced-production-te.jpg",
        date: "November 12, 2025",
      },
    ],
  },
}

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  if (params.slug === "events-calendar") {
    return <EventsCalendarPage />
  }

  const article = articles[params.slug]

  if (!article) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-[60px]">
          <div className="container mx-auto px-6 py-16 text-center">
            <h1 className="text-3xl font-bold text-jost-blue mb-4">Article Not Found</h1>
            <p className="text-gray-600 mb-8">The article you're looking for doesn't exist.</p>
            <Link href="/news-media">
              <Button className="bg-jost-blue hover:bg-jost-blue/90">Back to News</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-[60px]">
        {/* Breadcrumb Navigation */}
        <section className="bg-gray-100 py-4">
          <div className="container mx-auto px-6">
            <nav className="flex items-center gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-jost-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/news-media" className="hover:text-jost-blue transition-colors">
                News & Media
              </Link>
              <span>/</span>
              <span className="text-jost-blue font-medium">{article.category}</span>
            </nav>
          </div>
        </section>

        {/* Back to News Button */}
        <section className="bg-white py-4 border-b border-gray-200">
          <div className="container mx-auto px-6">
            <Link
              href="/news-media"
              className="inline-flex items-center gap-2 text-jost-blue hover:text-jost-orange transition-colors font-semibold"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to News
            </Link>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-12 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid lg:grid-cols-[1fr_320px] gap-12">
              {/* Main Content Column */}
              <div className="max-w-4xl">
                {/* Category Badge */}
                <div className="inline-block px-4 py-2 bg-jost-orange/10 text-jost-orange rounded-full text-sm font-bold mb-6">
                  {article.category}
                </div>

                {/* Article Title */}
                <h1 className="text-4xl md:text-5xl font-bold text-jost-blue mb-6 leading-tight">{article.title}</h1>

                {/* Article Meta */}
                <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 pb-8 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="ml-auto flex items-center gap-4">
                    <button className="flex items-center gap-2 text-jost-blue hover:text-jost-orange transition-colors">
                      <Download className="h-4 w-4" />
                      <span className="text-sm font-semibold">Download PDF</span>
                    </button>
                  </div>
                </div>

                {/* Article Content Blocks */}
                <div className="prose prose-lg max-w-none">
                  {article.content.map((block: any, index: number) => {
                    switch (block.type) {
                      case "paragraph":
                        return (
                          <p key={index} className="text-gray-700 mb-6 leading-relaxed text-lg">
                            {block.text}
                          </p>
                        )
                      case "heading":
                        return (
                          <h2 key={index} className="text-2xl font-bold text-jost-blue mt-10 mb-4">
                            {block.text}
                          </h2>
                        )
                      case "image":
                        return (
                          <figure key={index} className="my-8">
                            <img
                              src={block.src || "/placeholder.svg"}
                              alt={block.caption}
                              className="w-full rounded-lg shadow-lg"
                            />
                            {block.caption && (
                              <figcaption className="text-sm text-gray-500 mt-3 text-center italic">
                                {block.caption}
                              </figcaption>
                            )}
                          </figure>
                        )
                      case "video":
                        return (
                          <figure key={index} className="my-8">
                            <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-video flex items-center justify-center group cursor-pointer">
                              <img
                                src={block.thumbnail || "/placeholder.svg"}
                                alt={block.caption}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                  <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-jost-blue border-b-8 border-b-transparent ml-1"></div>
                                </div>
                              </div>
                            </div>
                            {block.caption && (
                              <figcaption className="text-sm text-gray-500 mt-3 text-center italic">
                                {block.caption}
                              </figcaption>
                            )}
                          </figure>
                        )
                      default:
                        return null
                    }
                  })}
                </div>
              </div>

              {/* Sticky Sidebar */}
              <aside className="hidden lg:block">
                <div className="sticky top-24 space-y-8">
                  {/* Social Share Block */}
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-lg font-bold text-jost-blue mb-4">Share</h3>
                    <div className="flex items-center gap-3">
                      <button
                        className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-200 transition-colors text-jost-blue hover:text-[#0A66C2]"
                        aria-label="Share on LinkedIn"
                      >
                        <Linkedin className="h-5 w-5" />
                      </button>
                      <button
                        className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-200 transition-colors text-jost-blue hover:text-[#000000]"
                        aria-label="Share on X"
                      >
                        <X className="h-5 w-5" />
                      </button>
                      <button
                        className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-200 transition-colors text-jost-blue hover:text-[#1877F2]"
                        aria-label="Share on Facebook"
                      >
                        <Facebook className="h-5 w-5" />
                      </button>
                      <button
                        className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-200 transition-colors text-jost-blue hover:text-gray-700"
                        aria-label="Share via Email"
                      >
                        <Mail className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Related News Block */}
                  {article.relatedArticles && article.relatedArticles.length > 0 && (
                    <div>
                      <h3 className="text-lg font-bold text-jost-blue mb-6">Related News</h3>
                      <div className="space-y-6">
                        {article.relatedArticles.map((related: any, index: number) => (
                          <div key={index} className="space-y-2">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                              {article.category}
                            </p>
                            <Link
                              href={`/news-media/${related.slug}`}
                              className="block text-base font-semibold text-jost-blue hover:text-jost-orange transition-colors leading-tight"
                            >
                              {related.title}
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}

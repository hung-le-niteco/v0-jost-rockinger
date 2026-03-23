"use client"

import { useState } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Calendar, Download, Mail, Phone, Camera, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"

const featuredNews = [
  {
    id: 1,
    title: "Social Media Interview Alex Tan, CEO Region APAC",
    description: "Insights from Alex Tan on HYVA's role in innovation and the hydraulics industry.",
    image: "/blue-jost-truck-with-crane.jpg",
    date: "November 20, 2025",
    category: "Transports",
    slug: "alex-tan-interview", // Added slug for routing
  },
  {
    id: 2,
    title:
      "Excitement right up to the Finish Line: JOST at the Season Finale of the European Truck Racing Championship 2025",
    description:
      "JOST celebrates another successful season supporting professional truck racing with cutting-edge coupling technology.",
    image: "/industrial-truck-equipment.jpg",
    date: "November 18, 2025",
    category: "Events",
    slug: "truck-racing-championship", // Added slug for routing
  },
  {
    id: 3,
    title: "JOST and Hyva at NUFAM 2025: Smart Systems and Sustainable Solutions",
    description:
      "Showcasing innovative hydraulic systems and sustainable technologies at Europe's leading commercial vehicle trade fair.",
    image: "/business-meeting-corporate-office.jpg",
    date: "November 15, 2025",
    category: "Trade Shows",
    slug: "nufam-2025", // Added slug for routing
  },
]

const latestNews = [
  {
    id: 1,
    title: "JOST Strengthens Position in Asian Markets",
    excerpt:
      "Strategic partnerships and new manufacturing facilities position JOST for continued growth in the Asia-Pacific region.",
    image: "/blue-jost-truck-with-crane.jpg",
    date: "November 20, 2025",
    category: "Corporate News",
    slug: "jost-asian-markets", // Added slug for routing
  },
  {
    id: 2,
    title: "Sustainability Report 2024 Published",
    excerpt:
      "JOST demonstrates significant progress toward environmental targets with reduced emissions and increased renewable energy usage.",
    image: "/sustainable-technology-green-innovation-renewable-.jpg",
    date: "November 18, 2025",
    category: "Sustainability",
    slug: "sustainability-report-2024", // Added slug for routing
  },
  {
    id: 3,
    title: "JOST Receives Industry Innovation Award",
    excerpt:
      "Company honored for breakthrough developments in intelligent coupling systems and digital fleet management solutions.",
    image: "/industrial-truck-equipment.jpg",
    date: "November 15, 2025",
    category: "Awards",
    slug: "innovation-award", // Added slug for routing
  },
  {
    id: 4,
    title: "New Manufacturing Facility Opens in Germany",
    excerpt: "State-of-the-art production plant enhances capacity and incorporates advanced automation technologies.",
    image: "/jost-manufacturing-facility-advanced-production-te.jpg",
    date: "November 12, 2025",
    category: "Corporate News",
    slug: "new-facility-germany", // Added slug for routing
  },
]

const categorizedNews = [
  {
    category: "Transport",
    description: "Innovative solutions for commercial vehicles and transportation industry worldwide.",
    articles: [
      {
        id: "t1",
        title: "Revolutionary Fifth Wheel Technology Transforms Fleet Efficiency",
        date: "November 25, 2025",
        image: "/blue-jost-truck-with-crane.jpg",
        slug: "fifth-wheel-technology",
      },
      {
        id: "t2",
        title: "Global Fleet Management: Smart Coupling Systems Lead the Way",
        date: "November 22, 2025",
        image: "/industrial-truck-equipment.jpg",
        slug: "fleet-management-systems",
      },
      {
        id: "t3",
        title: "JOST Partners with Leading Truck Manufacturers for Innovation",
        date: "November 20, 2025",
        image: "/truck-driver-in-plaid-shirt.jpg",
        slug: "manufacturer-partnerships",
      },
      {
        id: "t4",
        title: "New Safety Standards for Commercial Vehicle Coupling",
        date: "November 18, 2025",
        image: "/industrial-truck-parts-and-components.jpg",
        slug: "safety-standards",
      },
    ],
  },
  {
    category: "Agriculture",
    description: "Advanced agricultural technology solutions powering modern farming operations.",
    articles: [
      {
        id: "a1",
        title: "Smart Farming Technology: JOST's Impact on Agricultural Efficiency",
        date: "November 24, 2025",
        image: "/agricultural-bale-wrapper-machine.jpg",
        slug: "smart-farming-tech",
      },
      {
        id: "a2",
        title: "Precision Agriculture: Next Generation Equipment Solutions",
        date: "November 21, 2025",
        image: "/family-with-agricultural-equipment.jpg",
        slug: "precision-agriculture",
      },
      {
        id: "a3",
        title: "Sustainable Farming Practices with Advanced Technology",
        date: "November 19, 2025",
        image: "/farmers-with-bale-wrapper.jpg",
        slug: "sustainable-farming",
      },
      {
        id: "a4",
        title: "Agricultural Innovation: Meeting the Challenges of Modern Farming",
        date: "November 17, 2025",
        image: "/agricultural-bale-wrapper-machine.jpg",
        slug: "agricultural-innovation",
      },
    ],
  },
  {
    category: "Hydraulics",
    description: "Cutting-edge hydraulic systems delivering power and precision for diverse applications.",
    articles: [
      {
        id: "h1",
        title: "HYVA Hydraulic Systems: Powering the Future of Construction",
        date: "November 23, 2025",
        image: "/industrial-truck-equipment.jpg",
        slug: "hyva-construction",
      },
      {
        id: "h2",
        title: "Advanced Tipper Technology Revolutionizes Material Handling",
        date: "November 20, 2025",
        image: "/blue-jost-truck-with-crane.jpg",
        slug: "tipper-technology",
      },
      {
        id: "h3",
        title: "Hydraulic Innovation: Efficiency Meets Reliability",
        date: "November 18, 2025",
        image: "/industrial-truck-parts-and-components.jpg",
        slug: "hydraulic-innovation",
      },
      {
        id: "h4",
        title: "HYVA's Global Expansion in Hydraulics Market",
        date: "November 16, 2025",
        image: "/jost-manufacturing-facility-advanced-production-te.jpg",
        slug: "hyva-expansion",
      },
    ],
  },
]

export default function NewsMediaPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentSlide, setCurrentSlide] = useState(0)
  const [activeVideoTab, setActiveVideoTab] = useState("Corporate")
  const [categoryScrollPositions, setCategoryScrollPositions] = useState<{ [key: string]: number }>({
    Transport: 0,
    Agriculture: 0,
    Hydraulics: 0,
  })

  const categories = [
    "All",
    "Corporate News",
    "Product Launch",
    "Financial News",
    "Sustainability",
    "Awards",
    "Leadership",
    "Events",
    "Trade Shows",
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredNews.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredNews.length) % featuredNews.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const scrollCategory = (category: string, direction: "left" | "right") => {
    setCategoryScrollPositions((prev) => {
      const currentPos = prev[category] || 0
      const maxScroll = 2 // Maximum number of articles to scroll (4 articles - 2 visible = 2)
      let newPos = currentPos

      if (direction === "right" && currentPos < maxScroll) {
        newPos = currentPos + 1
      } else if (direction === "left" && currentPos > 0) {
        newPos = currentPos - 1
      }

      return { ...prev, [category]: newPos }
    })
  }

  // Filtered news based on selected category
  const filteredLatestNews =
    selectedCategory === "All" ? latestNews : latestNews.filter((news) => news.category === selectedCategory)

  // Determine the number of articles to display per row
  const articlesPerRow = 4 // For medium and larger screens
  const visibleArticles = filteredLatestNews.slice(0, articlesPerRow)

  return (
    <>
      <Header />
      <main className="min-h-screen pt-[60px]">
        <section className="relative h-[500px] bg-jost-blue overflow-hidden">
          {/* Background Images */}
          <div className="absolute inset-0">
            {featuredNews.map((news, index) => (
              <div
                key={news.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <img src={news.image || "/placeholder.svg"} alt={news.title} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent z-20" />

          {/* Content Overlay */}
          <div className="relative h-full flex items-center z-30">
            <div className="container mx-auto px-6">
              <div className="max-w-3xl">
                {/* Date */}
                <div className="flex items-center gap-2 text-white/80 mb-6">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">{featuredNews[currentSlide].date}</span>
                </div>

                {/* Title - Reduced font sizes */}
                <h1 className="text-3xl font-bold text-white leading-tight mb-4 md:text-4xl">
                  {featuredNews[currentSlide].title}
                </h1>

                {/* Description - Reduced font size and margin */}
                <p className="text-base text-white/90 leading-relaxed max-w-2xl md:text-lg mb-8">
                  {featuredNews[currentSlide].description}
                </p>

                {/* CTA Button */}
                <Link href={`/news-media/${featuredNews[currentSlide].slug}`}>
                  <Button
                    size="lg"
                    className="bg-white hover:bg-jost-orange text-jost-blue hover:text-[#101A28] font-bold transition-all duration-300 hover:scale-105 shadow-lg text-sm py-5 px-6 rounded-4xl"
                  >
                    Read Full Story →
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Combined Navigation Arrows and Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-35">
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
              {featuredNews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-jost-orange w-8" : "bg-white/50 hover:bg-white/70 w-2"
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

        {/* Breadcrumb Navigation */}
        <section className="bg-gray-100 py-4">
          <div className="container mx-auto px-6">
            <nav className="flex items-center gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-jost-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-jost-blue font-medium">News & Media</span>
            </nav>
          </div>
        </section>

        {/* Directly To Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="font-bold text-center mb-4 text-black text-4xl">Directly to</h2>
            <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto text-lg">
              Here you can find contacts and media information. Our media center provides media kits, photos and videos
              for download, reports and publications.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Media Contacts Card */}
              <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-200">
                <div className="h-48 bg-gradient-to-br from-jost-blue to-jost-cyan flex items-center justify-center">
                  <Phone className="h-16 w-16 text-white" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-jost-blue mb-3">Media contacts</h3>
                  <p className="text-gray-600 mb-4">
                    Contacts for media requests and links to international media portals.
                  </p>
                  <Link
                    href="#media-contacts"
                    className="font-semibold hover:underline inline-flex items-center text-jost-blue"
                  >
                    View contacts →
                  </Link>
                </div>
              </div>

              {/* Media Information Card */}
              <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-200">
                <div className="h-48 bg-gradient-to-br from-jost-blue to-jost-cyan flex items-center justify-center">
                  <Mail className="h-16 w-16 text-white" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-jost-blue mb-3">Media information</h3>
                  <p className="text-gray-600 mb-4">Press releases and media information provided by JOST.</p>
                  <Link
                    href="#media-information"
                    className="font-semibold hover:underline inline-flex items-center text-jost-blue"
                  >
                    View information →
                  </Link>
                </div>
              </div>

              {/* Mediacenter Card */}
              <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-200">
                <div className="h-48 bg-gradient-to-br from-jost-blue to-jost-cyan flex items-center justify-center">
                  <Camera className="h-16 w-16 text-white" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-jost-blue mb-3">Mediacenter</h3>
                  <p className="text-gray-600 mb-4">
                    Media kits, images and videos for download, reports and publications.
                  </p>
                  <Link
                    href="#mediacenter"
                    className="font-semibold hover:underline inline-flex items-center text-jost-blue"
                  >
                    Visit mediacenter →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Stories Section with full background images and overlays */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-foreground">Featured Stories</h2>

            {/* Category Filter */}
            <div className="mb-8 flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-jost-blue text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Featured Stories Grid - Full Background Images with Overlays */}
            <div className="grid md:grid-cols-2 gap-6">
              {visibleArticles.map((news) => (
                <Link
                  key={news.id}
                  href={`/news-media/${news.slug}`}
                  className="group relative h-[400px] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={news.image || "/placeholder.svg"}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Gradient Overlay for better text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  {/* Content Overlay */}
                  <div className="relative h-full flex flex-col justify-between p-6 md:p-8">
                    {/* Category Badge - Top Left */}
                    <div className="self-start">
                      <span className="inline-block bg-jost-blue text-white text-xs font-bold px-4 py-2 rounded-md">
                        {news.category}
                      </span>
                    </div>

                    {/* Bottom Content */}
                    <div className="space-y-4">
                      {/* Title */}
                      <h3 className="text-2xl font-bold text-white leading-tight transition-colors md:text-2xl">
                        {news.title}
                      </h3>

                      <p className="text-white/90 text-sm leading-relaxed line-clamp-2">{news.excerpt}</p>

                      {/* View Details Button */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-white/80 text-sm">
                          <Calendar className="h-4 w-4" />
                          <span>{news.date}</span>
                        </div>

                        <div className="flex items-center gap-2 text-white font-semibold group-hover:text-jost-orange transition-colors">
                          <div className="w-10 h-10 rounded-full bg-jost-orange flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                            <svg
                              className="w-5 h-5 text-white group-hover:text-jost-orange"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/press-releases">
                <Button className="bg-jost-blue hover:bg-jost-blue/90 text-white px-8 hover:text-white text-base">
                  View All News
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Categorized News by Topic */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 space-y-16">
            {categorizedNews.map((categoryGroup) => {
              const scrollPos = categoryScrollPositions[categoryGroup.category] || 0
              const featuredArticle = categoryGroup.articles[0]
              const otherArticles = categoryGroup.articles.slice(1 + scrollPos, 5 + scrollPos)

              return (
                <div key={categoryGroup.category} className="space-y-6">
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h2 className="text-4xl font-bold mb-2 text-foreground">{categoryGroup.category}</h2>
                      <p className="text-gray-600 text-lg">{categoryGroup.description}</p>
                    </div>
                    <Link
                      href={`/news-media?category=${categoryGroup.category}`}
                      className="inline-flex items-center gap-2 text-jost-blue border border-jost-blue px-6 py-2 rounded-lg hover:bg-jost-blue hover:text-white transition-all font-semibold"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  {/* Articles Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Featured Article - Large with Overlay (Left Side) */}
                    <Link
                      href={`/news-media/${featuredArticle.slug}`}
                      className="group lg:col-span-4 relative h-[500px] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                    >
                      {/* Background Image */}
                      <div className="absolute inset-0">
                        <img
                          src={featuredArticle.image || "/placeholder.svg"}
                          alt={featuredArticle.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                      {/* Content Overlay */}
                      <div className="relative h-full flex flex-col justify-end p-8">
                        <h3 className="font-bold text-white leading-tight transition-colors text-2xl mb-8">
                          {featuredArticle.title}
                        </h3>
                        <div className="flex items-center gap-2 text-white/80">
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm">{featuredArticle.date}</span>
                        </div>
                      </div>

                      {/* View Details Circle Button */}
                      <div className="absolute bottom-8 right-8">
                        <div className="w-12 h-12 rounded-full bg-jost-orange flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                          <ArrowRight className="w-6 h-6 text-white group-hover:text-jost-orange" />
                        </div>
                      </div>
                    </Link>

                    {/* Regular Articles (Right Side) - Image Top, Content Bottom */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
                      {otherArticles.map((article) => (
                        <Link
                          key={article.id}
                          href={`/news-media/${article.slug}`}
                          className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-[420px] flex flex-col"
                        >
                          {/* Image Section - Top 2/3 */}
                          <div className="relative h-2/3 overflow-hidden">
                            <img
                              src={article.image || "/placeholder.svg"}
                              alt={article.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>

                          {/* Content Section - Bottom 1/3 */}
                          <div className="p-4 flex flex-col justify-between flex-1">
                            <h4 className="font-bold leading-tight mb-2 group-hover:text-jost-orange transition-colors text-black text-base">
                              {article.title}
                            </h4>
                            <div className="flex items-center gap-2 text-gray-500 text-xs mt-auto">
                              <Calendar className="h-3 w-3" />
                              <span>{article.date}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Navigation Arrows */}
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => scrollCategory(categoryGroup.category, "left")}
                      disabled={scrollPos === 0}
                      className="hover:bg-jost-blue hover:text-white transition-colors disabled:opacity-30"
                      aria-label="Previous articles"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => scrollCategory(categoryGroup.category, "right")}
                      disabled={scrollPos >= 2}
                      className="hover:bg-jost-blue hover:text-white transition-colors disabled:opacity-30"
                      aria-label="Next articles"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Video Gallery Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-8">
              <h2 className="font-bold mb-4 text-4xl text-foreground">JOST Videos</h2>
              <p className="text-gray-600 max-w-3xl mx-auto mb-8 text-lg">
                Discover our diverse portfolio through engaging videos. Get to know our products, innovations, and
                company culture better.
              </p>

              {/* Tab Navigation */}
              <div className="flex justify-center space-x-4 mb-8">
                {["Corporate", "Transport", "Agriculture", "Hydraulics"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveVideoTab(tab)}
                    className={`text-lg font-semibold py-2 px-4 rounded-lg transition-colors ${
                      activeVideoTab === tab ? "bg-jost-blue text-white" : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {activeVideoTab === "Corporate" && (
            <div>
              <div className="mb-8 grid md:grid-cols-2 gap-6 container mx-auto px-6">
                {/* Video 1 - Half Width */}
                <div className="group relative h-[500px] overflow-hidden shadow-xl hover:shadow-2xl transition-all rounded-lg">
                  <div className="absolute inset-0">
                    <img
                      src="/business-meeting-corporate-office.jpg"
                      alt="JOST Company Overview"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Dark gradient overlay for text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

                  {/* Content Overlay */}
                  <div className="relative h-full flex items-center z-10">
                    <div className="px-11">
                      {/* Category Badge */}
                      <div className="inline-block bg-jost-orange text-white text-xs font-bold px-4 py-2 rounded mb-6 uppercase tracking-wider">
                        Corporate
                      </div>

                      {/* Title */}
                      <h3 className="text-3xl font-bold text-white leading-tight mb-4">
                        Perspective. Security. Ambition.
                      </h3>

                      {/* Description */}
                      <p className="text-white/90 leading-relaxed mb-8 max-w-xl text-sm">
                        Become part of the JOST World and experience community, dynamism and challenge at one of our
                        German or international locations
                      </p>

                      {/* CTAs */}
                      <div className="flex items-center gap-4 flex-wrap">
                        <button className="flex items-center gap-3 text-white hover:text-jost-orange transition-colors group">
                          <div className="bg-white/20 hover:bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-all backdrop-blur-sm h-11 w-11">
                            <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                            </svg>
                          </div>
                          <span className="font-semibold text-sm">Watch Our Story</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video 2 - Half Width */}
                <div className="group relative h-[500px] overflow-hidden shadow-xl hover:shadow-2xl transition-all rounded-lg">
                  <div className="absolute inset-0">
                    <img
                      src="/diverse-team-collaboration.png"
                      alt="Working at JOST"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

                  <div className="relative h-full flex items-center z-10">
                    <div className="px-11">
                      <div className="inline-block bg-jost-orange text-white text-xs font-bold px-4 py-2 rounded mb-6 uppercase tracking-wider">
                        Corporate
                      </div>

                      <h3 className="font-bold text-white leading-tight mb-4 text-3xl">Working at JOST</h3>

                      <p className="text-white/90 leading-relaxed mb-8 max-w-xl text-sm">
                        Meet our team and discover career opportunities in a global, innovative environment where talent
                        meets technology
                      </p>

                      <div className="flex items-center gap-4 flex-wrap">
                        <button className="flex items-center gap-3 text-white hover:text-jost-orange transition-colors group">
                          <div className="bg-white/20 hover:bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-all backdrop-blur-sm h-11 w-11">
                            <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                            </svg>
                          </div>
                          <span className="font-semibold text-sm">Watch Video</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video 3 - Full Width */}
              </div>

              <div className="text-center container mx-auto px-6">
                <Button className="bg-jost-blue hover:bg-jost-orange text-white px-10 py-3 font-semibold transition-all shadow-lg hover:shadow-xl text-base">
                  View All Videos
                </Button>
              </div>
            </div>
          )}

          {activeVideoTab === "Transport" && (
            <div>
              <div className="grid md:grid-cols-3 gap-8 mb-8 container mx-auto px-6">
                <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-200">
                  <div className="relative h-48 bg-gradient-to-br from-jost-blue to-jost-cyan overflow-hidden">
                    <img
                      src="/blue-jost-truck-with-crane.jpg"
                      alt="Fifth Wheel Coupling"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-jost-orange group-hover:scale-110 transition-all">
                        <svg
                          className="w-8 h-8 text-jost-blue group-hover:text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-jost-blue text-white text-xs font-bold px-3 py-1 rounded-full">
                      BL Transport
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-jost-blue mb-2">JSK 37 Fifth Wheel Innovation</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Experience the next generation of fifth wheel coupling systems with advanced safety features.
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>4:15 min</span>
                      <span>Oct 2025</span>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-200">
                  <div className="relative h-48 bg-gradient-to-br from-jost-blue to-jost-cyan overflow-hidden">
                    <img
                      src="/industrial-truck-parts-and-components.jpg"
                      alt="Landing Gears"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-jost-orange group-hover:scale-110 transition-all">
                        <svg
                          className="w-8 h-8 text-jost-blue group-hover:text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-jost-blue text-white text-xs font-bold px-3 py-1 rounded-full">
                      BL Transport
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-jost-blue mb-2">Landing Gear Systems</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Reliable and robust landing gear solutions for semi-trailers and commercial vehicles.
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>3:40 min</span>
                      <span>Sep 2025</span>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-200">
                  <div className="relative h-48 bg-gradient-to-br from-jost-blue to-jost-cyan overflow-hidden">
                    <img
                      src="/truck-driver-with-tablet-technology.jpg"
                      alt="Digital Fleet"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-jost-orange group-hover:scale-110 transition-all">
                        <svg
                          className="w-8 h-8 text-jost-blue group-hover:text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-jost-blue text-white text-xs font-bold px-3 py-1 rounded-full">
                      BL Transport
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-jost-blue mb-2">Digital Fleet Management</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Intelligent telematics and IoT solutions for optimized fleet performance and safety.
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>4:30 min</span>
                      <span>Aug 2025</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center container mx-auto px-6">
                <Button className="bg-jost-blue hover:bg-jost-orange text-white px-10 py-3 text-base font-semibold transition-all shadow-lg hover:shadow-xl">
                  View All Transport Videos
                </Button>
              </div>
            </div>
          )}

          {activeVideoTab === "Agriculture" && (
            <div>
              <div className="grid md:grid-cols-3 gap-8 mb-8 container mx-auto px-6">
                <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-200">
                  <div className="relative h-48 bg-gradient-to-br from-jost-green to-green-600 overflow-hidden">
                    <img
                      src="/agricultural-bale-wrapper-machine.jpg"
                      alt="Agriculture Solutions"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-jost-orange group-hover:scale-110 transition-all">
                        <svg
                          className="w-8 h-8 text-jost-blue group-hover:text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-jost-green text-white text-xs font-bold px-3 py-1 rounded-full">
                      BL Agriculture
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-jost-blue mb-2">Bale Wrapper Technology</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Innovative bale wrapping solutions for modern farming and hay preservation.
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>5:02 min</span>
                      <span>Sep 2025</span>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-200">
                  <div className="relative h-48 bg-gradient-to-br from-jost-green to-green-600 overflow-hidden">
                    <img
                      src="/family-with-agricultural-equipment.jpg"
                      alt="Farm Equipment"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-jost-orange group-hover:scale-110 transition-all">
                        <svg
                          className="w-8 h-8 text-jost-blue group-hover:text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-jost-green text-white text-xs font-bold px-3 py-1 rounded-full">
                      BL Agriculture
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-jost-blue mb-2">Farm Equipment Excellence</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Complete portfolio of agricultural equipment for efficient farm operations.
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>4:20 min</span>
                      <span>Aug 2025</span>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-200">
                  <div className="relative h-48 bg-gradient-to-br from-jost-green to-green-600 overflow-hidden">
                    <img
                      src="/farmers-with-bale-wrapper.jpg"
                      alt="Precision Farming"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-jost-orange group-hover:scale-110 transition-all">
                        <svg
                          className="w-8 h-8 text-jost-blue group-hover:text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-jost-green text-white text-xs font-bold px-3 py-1 rounded-full">
                      BL Agriculture
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-jost-blue mb-2">Precision Agriculture Technology</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Smart farming solutions with advanced technology for increased productivity.
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>3:35 min</span>
                      <span>Jul 2025</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center container mx-auto px-6">
                <Button className="bg-jost-blue hover:bg-jost-orange text-white px-10 py-3 text-base font-semibold transition-all shadow-lg hover:shadow-xl">
                  View All Agriculture Videos
                </Button>
              </div>
            </div>
          )}

          {activeVideoTab === "Hydraulics" && (
            <div>
              <div className="grid md:grid-cols-3 gap-8 mb-8 container mx-auto px-6">
                <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-200">
                  <div className="relative h-48 bg-gradient-to-br from-jost-cyan to-blue-500 overflow-hidden">
                    <img
                      src="/industrial-truck-equipment.jpg"
                      alt="Hydraulic Systems"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-jost-orange group-hover:scale-110 transition-all">
                        <svg
                          className="w-8 h-8 text-jost-blue group-hover:text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-jost-cyan text-white text-xs font-bold px-3 py-1 rounded-full">
                      BL Hydraulics
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-jost-blue mb-2">HYVA Tipping Systems</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Advanced hydraulic solutions for tipping systems and refuse collection vehicles.
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>3:48 min</span>
                      <span>Aug 2025</span>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-200">
                  <div className="relative h-48 bg-gradient-to-br from-jost-cyan to-blue-500 overflow-hidden">
                    <img
                      src="/truck-driver-in-plaid-shirt.jpg"
                      alt="Hydraulic Cylinders"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-jost-orange group-hover:scale-110 transition-all">
                        <svg
                          className="w-8 h-8 text-jost-blue group-hover:text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-jost-cyan text-white text-xs font-bold px-3 py-1 rounded-full">
                      BL Hydraulics
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-jost-blue mb-2">Hydraulic Cylinder Technology</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      High-performance cylinders for demanding applications and heavy-duty operations.
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>4:10 min</span>
                      <span>Jul 2025</span>
                    </div>
                  </div>
                </div>

                <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-200">
                  <div className="relative h-48 bg-gradient-to-br from-jost-cyan to-blue-500 overflow-hidden">
                    <img
                      src="/jost-manufacturing-facility-advanced-production-te.jpg"
                      alt="Specialty Vehicles"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-jost-orange group-hover:scale-110 transition-all">
                        <svg
                          className="w-8 h-8 text-jost-blue group-hover:text-white ml-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-jost-cyan text-white text-xs font-bold px-3 py-1 rounded-full">
                      BL Hydraulics
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-jost-blue mb-2">Specialty Vehicle Solutions</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Custom hydraulic systems for specialty vehicles and unique application requirements.
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>3:25 min</span>
                      <span>Jun 2025</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center container mx-auto px-6">
                <Button className="bg-jost-blue hover:bg-jost-orange text-white px-10 py-3 text-base font-semibold transition-all shadow-lg hover:shadow-xl">
                  View All Hydraulics Videos
                </Button>
              </div>
            </div>
          )}
        </section>

        {/* Media Resources Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <h2 className="font-bold mb-12 text-center text-foreground text-4xl">Media Resources</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-jost-blue transition-colors">
                <Download className="h-8 w-8 text-jost-blue mb-4" />
                <h3 className="text-lg font-bold text-jost-blue mb-2">Media Kit</h3>
                <p className="text-gray-600 text-sm mb-4">Logos, images, and brand guidelines</p>
                <Link href="#" className="text-jost-orange text-sm font-semibold hover:underline">
                  Download →
                </Link>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-jost-blue transition-colors">
                <Calendar className="h-8 w-8 text-jost-blue mb-4" />
                <h3 className="text-lg font-bold text-jost-blue mb-2">Events Calendar</h3>
                <p className="text-gray-600 text-sm mb-4">Upcoming events and conferences</p>
                <Link href="#" className="text-jost-orange text-sm font-semibold hover:underline">
                  View calendar →
                </Link>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-jost-blue transition-colors">
                <Mail className="h-8 w-8 text-jost-blue mb-4" />
                <h3 className="text-lg font-bold text-jost-blue mb-2">Press Releases</h3>
                <p className="text-gray-600 text-sm mb-4">Official company announcements</p>
                <Link href="#" className="text-jost-orange text-sm font-semibold hover:underline">
                  Read more →
                </Link>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:border-jost-blue transition-colors">
                <Phone className="h-8 w-8 text-jost-blue mb-4" />
                <h3 className="text-lg font-bold text-jost-blue mb-2">Media Contact</h3>
                <p className="text-gray-600 text-sm mb-4">Get in touch with our team</p>
                <Link href="#" className="text-jost-orange text-sm font-semibold hover:underline">
                  Contact us →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Media Contact Details Section */}
        <section className="py-16 bg-jost-blue text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Press and Media Inquiries</h2>
              <p className="text-lg mb-8 text-white/90">
                For press inquiries, interview requests, or additional information, please contact our media relations
                team.
              </p>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <h3 className="font-bold mb-3">Media Relations</h3>
                  <p className="text-white/80 mb-2">Email: press@jost.com</p>
                  <p className="text-white/80">Phone: +49 6102 295-0</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <h3 className="font-bold mb-3">Investor Relations</h3>
                  <p className="text-white/80 mb-2">Email: ir@jost.com</p>
                  <p className="text-white/80">Phone: +49 6102 295-379</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

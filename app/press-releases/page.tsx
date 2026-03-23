"use client"

import { useState } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Calendar, ChevronRight } from "lucide-react"

const pressReleases = [
  {
    id: 1,
    title: "ROCKINGER Celebrates 150 Years of Innovation and Excellence in Towing Hitch Technology",
    excerpt:
      "ROCKINGER, a renowned name in towing hitch technology, is celebrating its 150th anniversary. Since its founding in 1875, ROCKINGER has stood for pioneering innovation, exceptional quality, and customer-driven solutions.",
    category: "Corporate News",
    date: "March 15, 2025",
    image: "/business-meeting-corporate-office.jpg",
    slug: "rockinger-150-years",
    featured: true,
  },
  {
    id: 2,
    title: "Hyva Member of JOST World Presents Innovative Showcase at BAUMA 2025",
    excerpt:
      "Hyva, a leading global provider of innovative solutions for the commercial vehicle industry and member of JOST World, is showcasing its latest hydraulic systems and sustainable technologies at BAUMA 2025.",
    category: "Trade Shows",
    date: "March 10, 2025",
    image: "/industrial-truck-parts-and-components.jpg",
    slug: "hyva-bauma-2025",
    featured: true,
  },
  {
    id: 3,
    title: "Quicke Launches the New UniGrip L/XL: Twice the Bales, Half the Time",
    excerpt:
      "Quicke, the leading brand in agricultural equipment and part of JOST World, introduces the revolutionary UniGrip L/XL bale wrapper, designed to dramatically improve productivity in agricultural operations.",
    category: "Product Launch",
    date: "February 28, 2025",
    image: "/agricultural-bale-wrapper-machine.jpg",
    slug: "quicke-unigrip-launch",
    featured: true,
  },
  {
    id: 4,
    title: "United for Growth: JOST Acquires Hyva, A Global Leader in Hydraulic Solutions",
    excerpt:
      "JOST World announces the strategic acquisition of Hyva, strengthening its position as a global leader in hydraulic solutions for the commercial vehicle industry and expanding its comprehensive product portfolio.",
    category: "Corporate News",
    date: "February 20, 2025",
    image: "/blue-jost-truck-with-crane.jpg",
    slug: "jost-acquires-hyva",
    featured: true,
  },
  {
    id: 5,
    title: "JOST Joins AeroAlliance: Strategic Partnership to Promote Aerodynamic Solutions",
    excerpt:
      "JOST becomes a founding member of AeroAlliance, a strategic partnership dedicated to advancing aerodynamic technologies for commercial trailers to reduce fuel consumption and emissions.",
    category: "Partnerships",
    date: "February 10, 2025",
    image: "/truck-driver-with-tablet-technology.jpg",
    slug: "jost-aeroalliance-partnership",
  },
  {
    id: 6,
    title: "JOST and FERNRIDE: Synergies for the Future of Logistics Through Development Partnership",
    excerpt:
      "JOST and FERNRIDE announce a groundbreaking development partnership to create autonomous driving solutions for commercial vehicles, revolutionizing the future of logistics and transportation.",
    category: "Innovation",
    date: "January 25, 2025",
    image: "/truck-driver-in-plaid-shirt.jpg",
    slug: "jost-fernride-partnership",
  },
  {
    id: 7,
    title: "On the Road with Tomorrow's Technology: JOST Presents Smart Coupling Systems",
    excerpt:
      "JOST introduces its next-generation smart coupling systems featuring IoT integration, predictive maintenance capabilities, and enhanced safety features for modern commercial vehicles.",
    category: "Technology",
    date: "January 15, 2025",
    image: "/industrial-truck-equipment.jpg",
    slug: "smart-coupling-systems",
  },
  {
    id: 8,
    title: "Automechanika 2024: JOST Presents Innovative Products for Commercial Vehicle Industry",
    excerpt:
      "At Automechanika 2024, JOST showcased its comprehensive portfolio of innovative solutions, including advanced coupling systems, landing gear, and fifth wheels for the commercial vehicle sector.",
    category: "Trade Shows",
    date: "December 18, 2024",
    image: "/jost-manufacturing-facility-advanced-production-te.jpg",
    slug: "automechanika-2024",
  },
]

const categorizedPressReleases = [
  {
    category: "Transport",
    description: "Latest announcements on commercial vehicle innovations and transportation industry developments.",
    releases: [
      {
        id: "tr1",
        title: "On the Road with Tomorrow's Technology: JOST Presents Smart Coupling Systems",
        date: "January 15, 2025",
        image: "/industrial-truck-equipment.jpg",
        slug: "smart-coupling-systems",
        excerpt:
          "JOST introduces next-generation smart coupling systems with IoT integration and predictive maintenance.",
      },
      {
        id: "tr2",
        title: "JOST Joins AeroAlliance: Strategic Partnership to Promote Aerodynamic Solutions",
        date: "February 10, 2025",
        image: "/truck-driver-with-tablet-technology.jpg",
        slug: "jost-aeroalliance-partnership",
        excerpt: "Strategic partnership advancing aerodynamic technologies for commercial trailers.",
      },
      {
        id: "tr3",
        title: "JOST and FERNRIDE: Synergies for the Future of Logistics",
        date: "January 25, 2025",
        image: "/truck-driver-in-plaid-shirt.jpg",
        slug: "jost-fernride-partnership",
        excerpt: "Development partnership for autonomous driving solutions revolutionizing logistics.",
      },
      {
        id: "tr4",
        title: "Automechanika 2024: JOST Presents Innovative Products",
        date: "December 18, 2024",
        image: "/jost-manufacturing-facility-advanced-production-te.jpg",
        slug: "automechanika-2024",
        excerpt: "JOST showcases comprehensive portfolio of innovative commercial vehicle solutions.",
      },
    ],
  },
  {
    category: "Agriculture",
    description: "Agricultural equipment innovations and product launches transforming modern farming.",
    releases: [
      {
        id: "ag1",
        title: "Quicke Launches the New UniGrip L/XL: Twice the Bales, Half the Time",
        date: "February 28, 2025",
        image: "/agricultural-bale-wrapper-machine.jpg",
        slug: "quicke-unigrip-launch",
        excerpt: "Revolutionary bale wrapper designed to dramatically improve agricultural productivity.",
      },
      {
        id: "ag2",
        title: "Quicke Celebrates Record Year with 25% Growth in Agricultural Market",
        date: "December 10, 2024",
        image: "/family-with-agricultural-equipment.jpg",
        slug: "quicke-growth-2024",
        excerpt: "Strong performance driven by innovative product launches and market expansion.",
      },
      {
        id: "ag3",
        title: "Next Generation Quicke Front Loaders: Power Meets Precision",
        date: "November 28, 2024",
        image: "/farmers-with-bale-wrapper.jpg",
        slug: "quicke-front-loaders",
        excerpt: "Advanced front loader technology enhancing efficiency in agricultural operations.",
      },
      {
        id: "ag4",
        title: "Sustainable Farming Solutions: Quicke's Commitment to Green Technology",
        date: "November 15, 2024",
        image: "/agricultural-bale-wrapper-machine.jpg",
        slug: "quicke-sustainability",
        excerpt: "Eco-friendly innovations supporting sustainable agricultural practices.",
      },
    ],
  },
  {
    category: "Hydraulics",
    description: "Hydraulic systems breakthroughs and Hyva's leadership in the global market.",
    releases: [
      {
        id: "hy1",
        title: "Hyva Member of JOST World Presents Innovative Showcase at BAUMA 2025",
        date: "March 10, 2025",
        image: "/industrial-truck-parts-and-components.jpg",
        slug: "hyva-bauma-2025",
        excerpt: "Latest hydraulic systems and sustainable technologies showcased at BAUMA 2025.",
      },
      {
        id: "hy2",
        title: "United for Growth: JOST Acquires Hyva, A Global Leader in Hydraulic Solutions",
        date: "February 20, 2025",
        image: "/blue-jost-truck-with-crane.jpg",
        slug: "jost-acquires-hyva",
        excerpt: "Strategic acquisition strengthening position as global leader in hydraulic solutions.",
      },
      {
        id: "hy3",
        title: "Hyva Expands Production Capacity with New European Facility",
        date: "December 5, 2024",
        image: "/industrial-truck-equipment.jpg",
        slug: "hyva-new-facility",
        excerpt: "State-of-the-art manufacturing plant enhancing hydraulic systems production.",
      },
      {
        id: "hy4",
        title: "Advanced Tipper Solutions: Hyva's Innovation in Material Handling",
        date: "November 20, 2024",
        image: "/jost-manufacturing-facility-advanced-production-te.jpg",
        slug: "hyva-tipper-solutions",
        excerpt: "Revolutionary tipper technology improving efficiency in construction and logistics.",
      },
    ],
  },
  {
    category: "Sustainability",
    description: "Environmental initiatives and sustainable practices driving JOST's commitment to a greener future.",
    releases: [
      {
        id: "su1",
        title: "JOST Achieves Carbon Neutrality Milestone Across European Operations",
        date: "March 5, 2025",
        image: "/images/adobestock-63817902-colorgraded-min.jpg",
        slug: "jost-carbon-neutral-2025",
        excerpt:
          "Comprehensive sustainability strategy achieves net-zero carbon emissions across all European facilities.",
      },
      {
        id: "su2",
        title: "Green Manufacturing: JOST Invests in Renewable Energy Infrastructure",
        date: "February 15, 2025",
        image: "/jost-manufacturing-facility-advanced-production-te.jpg",
        slug: "jost-renewable-energy",
        excerpt: "Major investment in solar and wind energy to power manufacturing facilities sustainably.",
      },
      {
        id: "su3",
        title: "Circular Economy Initiative: JOST Launches Product Recycling Program",
        date: "January 20, 2025",
        image: "/industrial-truck-parts-and-components.jpg",
        slug: "jost-recycling-program",
        excerpt: "Innovative program enabling customers to return end-of-life products for recycling and reuse.",
      },
      {
        id: "su4",
        title: "JOST Publishes 2024 Sustainability Report: Progress Toward Climate Goals",
        date: "December 28, 2024",
        image: "/business-meeting-corporate-office.jpg",
        slug: "jost-sustainability-report-2024",
        excerpt: "Annual report highlights significant achievements in reducing environmental impact and emissions.",
      },
    ],
  },
]

export default function PressReleasesPage() {
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = [
    "All",
    "Corporate News",
    "Product Launch",
    "Trade Shows",
    "Partnerships",
    "Innovation",
    "Technology",
    "Transport",
    "Agriculture",
    "Hydraulics",
    "Sustainability",
  ]

  const featuredReleases = pressReleases.filter((pr) => pr.featured)

  const sortedReleases = pressReleases
    .filter((pr) => !pr.featured)
    .filter((pr) => selectedCategory === "All" || pr.category === selectedCategory)
    .sort((a, b) => {
      const dateA = new Date(a.date).getTime()
      const dateB = new Date(b.date).getTime()
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB
    })

  return (
    <>
      <Header />
      <main className="min-h-screen pt-[60px]">
        {/* Breadcrumb */}
        <section className="bg-gray-100 py-4">
          <div className="container mx-auto px-6">
            <nav className="flex items-center gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-jost-blue transition-colors">
                Home
              </Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/news-media" className="hover:text-jost-blue transition-colors">
                News & Media
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-jost-blue font-medium">Press Releases</span>
            </nav>
          </div>
        </section>

        {/* Page Header */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-6">
            <h1 className="text-4xl font-bold text-jost-blue mb-4">Press Releases</h1>
            <p className="text-gray-600 text-lg max-w-3xl">
              Stay informed about JOST&apos;s latest news, product launches, partnerships, and achievements. Access our
              comprehensive archive of press releases and corporate announcements.
            </p>
          </div>
        </section>

        {/* Featured Press Releases - 2x2 Grid */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-foreground">Featured Press Releases</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredReleases.map((release) => (
                <Link
                  key={release.id}
                  href={`/news-media/${release.slug}`}
                  className="group relative h-[400px] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 block"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={release.image || "/placeholder.svg"}
                      alt={release.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Gradient Overlay for better text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  {/* Content Overlay */}
                  <div className="relative h-full flex flex-col justify-between p-6 md:p-8">
                    {/* Category Badge - Top Left */}
                    <div className="self-start">
                      <span className="inline-block bg-jost-orange text-white text-xs font-bold px-4 py-2 rounded-md">
                        {release.category}
                      </span>
                    </div>

                    {/* Bottom Content */}
                    <div className="space-y-4">
                      {/* Title */}
                      <h3 className="text-2xl font-bold text-white leading-tight transition-colors md:text-2xl">
                        {release.title}
                      </h3>

                      <p className="text-white/90 text-sm leading-relaxed line-clamp-2">{release.excerpt}</p>

                      {/* Date and Arrow Button */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-white/80 text-sm">
                          <Calendar className="h-4 w-4" />
                          <span>{release.date}</span>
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
          </div>
        </section>

        {/* All Press Releases */}

        {/* Categorized Press Releases by Topic */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-6 space-y-16">
            {categorizedPressReleases.map((categoryGroup) => (
              <div key={categoryGroup.category} className="space-y-6">
                {/* Category Header */}
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h2 className="text-4xl font-bold mb-2 text-foreground">{categoryGroup.category}</h2>
                    <p className="text-gray-600 text-lg">{categoryGroup.description}</p>
                  </div>
                  <Link
                    href={`/press-releases?category=${categoryGroup.category}`}
                    className="inline-flex items-center gap-2 text-jost-blue border border-jost-blue px-6 py-2 rounded-lg hover:bg-jost-blue hover:text-white transition-all font-semibold"
                  >
                    View All
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>

                {/* Press Releases Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Featured Release - Large with Overlay (Left Side) */}
                  <Link
                    href={`/news-media/${categoryGroup.releases[0].slug}`}
                    className="group lg:col-span-4 relative h-[500px] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      <img
                        src={categoryGroup.releases[0].image || "/placeholder.svg"}
                        alt={categoryGroup.releases[0].title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                    {/* Content Overlay */}
                    <div className="relative h-full flex flex-col justify-end p-8">
                      <h3 className="font-bold text-white leading-tight mb-8 text-xl">{categoryGroup.releases[0].title}</h3>
                      <div className="flex items-center gap-2 text-white/80">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{categoryGroup.releases[0].date}</span>
                      </div>
                    </div>

                    {/* View Details Circle Button */}
                    <div className="absolute bottom-8 right-8">
                      <div className="w-12 h-12 rounded-full bg-jost-orange flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                        <ChevronRight className="w-6 h-6 text-white group-hover:text-jost-orange" />
                      </div>
                    </div>
                  </Link>

                  {/* Regular Releases (Right Side) - Image Top, Content Bottom */}
                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
                    {categoryGroup.releases.slice(1).map((release) => (
                      <Link
                        key={release.id}
                        href={`/news-media/${release.slug}`}
                        className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-[420px] flex flex-col"
                      >
                        {/* Image Section - Top 2/3 */}
                        <div className="relative h-2/3 overflow-hidden">
                          <img
                            src={release.image || "/placeholder.svg"}
                            alt={release.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        {/* Content Section - Bottom 1/3 */}
                        <div className="p-4 flex flex-col justify-between flex-1">
                          <h4 className="font-bold leading-tight mb-2 group-hover:text-jost-orange transition-colors text-black text-base">
                            {release.title}
                          </h4>
                          <div className="flex items-center gap-2 text-gray-500 text-xs mt-auto">
                            <Calendar className="h-3 w-3" />
                            <span>{release.date}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

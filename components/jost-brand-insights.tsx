"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, FileText, Newspaper } from "lucide-react"

const insights = [
  {
    id: 1,
    type: "news",
    title: "JOST Expands Manufacturing Capacity in Asia Pacific Region",
    summary:
      "JOST World announces significant investment in new production facilities to meet growing demand for commercial vehicle components across the Asia Pacific market.",
    date: "December 15, 2025",
    image: "/business-meeting-corporate-office.jpg",
    href: "/news/jost-expands-apac",
  },
  {
    id: 2,
    type: "press",
    title: "New Generation Fifth Wheel Couplings Launch",
    summary:
      "JOST introduces the latest innovation in fifth wheel coupling technology, featuring enhanced safety mechanisms and reduced maintenance requirements.",
    date: "November 28, 2025",
    image: "/images/fifth-wheel-coupling-hero.png",
    href: "/news/new-fifth-wheel-couplings",
  },
  {
    id: 3,
    type: "publication",
    title: "Sustainability Report 2025: Our Commitment to Green Logistics",
    summary:
      "Read our comprehensive sustainability report detailing JOST's initiatives in reducing carbon footprint and promoting eco-friendly manufacturing practices.",
    date: "October 10, 2025",
    image: "/diverse-team-collaboration.png",
    href: "/publications/sustainability-report-2025",
  },
  {
    id: 4,
    type: "news",
    title: "JOST Partners with Leading OEMs for Electric Vehicle Solutions",
    summary:
      "Strategic partnerships established with major electric truck manufacturers to develop specialized coupling and trailer solutions for the EV market.",
    date: "September 22, 2025",
    image: "/images/jost-container-logistics.png",
    href: "/news/ev-partnerships",
  },
]

const typeConfig = {
  news: {
    icon: Newspaper,
    label: "News",
    color: "bg-blue-100 text-blue-700",
  },
  press: {
    icon: FileText,
    label: "Press Release",
    color: "bg-green-100 text-green-700",
  },
  publication: {
    icon: FileText,
    label: "Publication",
    color: "bg-purple-100 text-purple-700",
  },
}

export default function JostBrandInsights() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-0">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Explore Additional Insights</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Stay informed with the latest news, press releases, and publications from JOST World.
          </p>
        </div>

        {/* Featured Article */}
        <div className="mb-10">
          <Link
            href={insights[0].href}
            className="group block bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
          >
            
          </Link>
        </div>

        {/* Article Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insights.slice(1).map((article) => {
            const TypeIcon = typeConfig[article.type as keyof typeof typeConfig].icon
            return (
              <Link
                key={article.id}
                href={article.href}
                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-jost-blue/30 transition-all"
              >
                <div className="relative h-[180px]">
                  <Image
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${typeConfig[article.type as keyof typeof typeConfig].color}`}
                    >
                      <TypeIcon className="w-4 h-4" />
                      {typeConfig[article.type as keyof typeof typeConfig].label}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    {article.date}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-jost-blue transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">{article.summary}</p>
                  <span className="inline-flex items-center gap-2 text-jost-blue font-medium text-sm group-hover:gap-3 transition-all">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        {/* View All Link */}
        <div className="text-center mt-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 bg-gray-100 text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors group"
          >
            View All Articles
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}

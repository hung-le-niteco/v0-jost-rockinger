"use client"

import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight, Calendar } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function CoreBrandsNewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const newsArticles = [
    {
      id: 1,
      image: "/blue-jost-truck-with-crane.jpg",
      date: "July 12, 2025",
      title:
        "Excitement right up to the Finish Line: JOST at the Season Finale of the European Truck Racing Championship",
      description:
        "Motorsport fever in France and Spain: With the races in Le Mans (September 20–21) and Jarama (October 4–5), the FIA European Truck Racing Championship reaches its exciting conclusion.",
      link: "#",
    },
    {
      id: 2,
      image: "/industrial-truck-equipment.jpg",
      date: "July 12, 2025",
      title: "JOST and Hyva at NUFAM 2025: Smart Systems and Sustainable Solutions",
      description:
        "From 25 to 28 September 2025, JOST World will present its latest innovations at NUFAM in Karlsruhe. Together with Hyva, which has been part of the JOST Group since 2022, we are showcasing cutting-edge technology.",
      link: "#",
    },
    {
      id: 3,
      image: "/truck-driver-with-tablet-technology.jpg",
      date: "July 12, 2025",
      title: "ROCKINGER Celebrates 150 Years of Innovation",
      description:
        "ROCKINGER, a global leader in towing hitch technology, is celebrating its 150th anniversary. Since its founding in 1875, the brand has stood for quality and innovation.",
      link: "#",
    },
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % newsArticles.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + newsArticles.length) % newsArticles.length)
  }

  const getVisibleArticles = () => {
    const articles = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % newsArticles.length
      articles.push(newsArticles[index])
    }
    return articles
  }

  return (
    <section className="py-20 relative overflow-hidden bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Left Side: Title and Navigation */}
          <div className="flex flex-col gap-6 lg:w-80 flex-shrink-0">
            <h2 className="font-bold text-foreground leading-tight text-4xl">Latest news from our core brand</h2>

            {/* Navigation Arrows - Left Aligned */}
            <div className="flex items-center gap-3">
              <Button
                onClick={prevSlide}
                variant="outline"
                size="icon"
                className="rounded-full w-12 h-12 bg-white hover:bg-gray-100 border-gray-300 hover:text-[#101A28]"
                aria-label="Previous news article"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                onClick={nextSlide}
                variant="outline"
                size="icon"
                className="rounded-full w-12 h-12 bg-white hover:bg-gray-100 border-gray-300 hover:text-[#101A28]"
                aria-label="Next news article"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Right Side: News Cards */}
          <div className="flex-1 min-w-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {getVisibleArticles().map((article, index) => (
                <article
                  key={`${article.id}-${index}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full border border-gray-200"
                >
                  {/* Image Section */}
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex flex-col flex-grow bg-white">
                    {/* Date Badge */}
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg w-fit py-2 px-3 mb-4">
                      <Calendar className="text-gray-700 h-4 w-4" aria-hidden="true" />
                      <time className="font-medium text-gray-900 text-sm" dateTime={article.date}>
                        {article.date}
                      </time>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-3">{article.title}</h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
                      {article.description}
                    </p>

                    {/* Read More Link */}
                    <a
                      href={article.link}
                      className="inline-flex items-center gap-2 text-jost-orange font-semibold hover:text-jost-orange/80 transition-colors group"
                      aria-label={`Read more about ${article.title}`}
                    >
                      <span>Read More</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

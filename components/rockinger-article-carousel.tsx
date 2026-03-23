"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const articles = [
  {
    id: 1,
    title: "ROCKINGER Celebrates 150 Years of Innovation",
    date: "2025",
    image: "https://images.unsplash.com/photo-1488521787991-ed7fe863a62f?w=500&h=300&fit=crop",
    excerpt: "ROCKINGER, a global leader in towing hitch technology, celebrates its 150th anniversary with a rich legacy of quality and innovation.",
  },
  {
    id: 2,
    title: "Advanced Coupling Systems for Modern Agriculture",
    date: "2025",
    image: "https://images.unsplash.com/photo-1574518611645-c61a65d2c0de?w=500&h=300&fit=crop",
    excerpt: "Discover how our state-of-the-art coupling systems are transforming agricultural equipment efficiency and safety.",
  },
  {
    id: 3,
    title: "Sustainable Solutions for Farming",
    date: "2025",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=300&fit=crop",
    excerpt: "Our commitment to sustainability reflects in every product we design for the agricultural industry.",
  },
]

export default function RockingerArticleCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % articles.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + articles.length) % articles.length)
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Recent Articles</h2>
          <p className="text-lg text-gray-600">Stay updated with the latest news and innovations</p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article, index) => {
              const isCenter = index === currentIndex
              const isBefore = index === (currentIndex - 1 + articles.length) % articles.length
              const isAfter = index === (currentIndex + 1) % articles.length

              const shouldShow = isCenter || isBefore || isAfter

              if (!shouldShow) return null

              return (
                <div
                  key={article.id}
                  className={`transition-all duration-500 ${
                    isCenter ? "scale-100 opacity-100 md:col-span-1" : "hidden md:block opacity-60 scale-95"
                  }`}
                >
                  <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200">
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3 text-gray-500 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2 mb-4">{article.excerpt}</p>
                      <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white w-full rounded-md">
                        Read More
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-12">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="border-jost-orange text-jost-orange hover:bg-jost-orange hover:text-white w-12 h-12 transition-colors"
              aria-label="Previous article"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <div className="flex gap-2 items-center">
              {articles.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-jost-orange w-8" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to article ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="border-jost-orange text-jost-orange hover:bg-jost-orange hover:text-white w-12 h-12 transition-colors"
              aria-label="Next article"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

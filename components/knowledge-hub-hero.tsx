"use client"

import { Search } from "lucide-react"
import { useState } from "react"

export default function KnowledgeHubHero() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white pt-16 pb-3 bg-slate-50">
      <div className="container mx-auto px-6 py-1.5">
        <div className="max-w-3xl mx-auto text-center pt-6">
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 py-4">Knowledge Hub</h1>
          <p className="text-gray-600 mb-8 leading-relaxed py-3 pt-0 text-lg pb-4">
            A central place for technical specifications, installation guides, maintenance documentation, and product
            catalogs. Find the information you need to maximize the performance of your equipment.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search documents, manuals, or specifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-4 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-jost-blue/20 focus:border-jost-blue transition-all text-gray-700 placeholder:text-gray-400 w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

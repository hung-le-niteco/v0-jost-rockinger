"use client"

import { TrendingUp } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function StockPriceSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="max-w-lg">
            <h2 className="font-bold text-foreground mb-6 text-4xl">Stock Price</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed text-base">
              The shares of JOST Werke SE (ISIN: DE000JST4000) have been listed on the regulated market (Prime Standard)
              of the Frankfurt Stock Exchange since July 2017. As of March 2018, the shares are also included in the
              German SDAX index.
            </p>
            <Link
              href="/investors"
              className="inline-block bg-jost-orange hover:bg-jost-orange/90 text-white hover:text-[#101A28] font-semibold px-8 py-3 rounded-md transition-colors"
            >
              Learn More
            </Link>
          </div>

          {/* Right Column - Stock Widget */}
          <div className="bg-white border border-border rounded-lg p-6 shadow-sm">
            {/* Stock Header */}
            <div className="mb-3">
              <h3 className="text-base font-semibold text-foreground mb-0.5">JOST Werke SE (Xetra)</h3>
              <p className="text-xs text-muted-foreground">13.10.2025 22:35 CEST</p>
            </div>

            {/* Price and Change - More compact inline layout */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="font-bold text-foreground text-2xl">EUR 51.60</span>
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground mb-0.5">Change from</div>
                <div className="text-base font-semibold text-green-600">+1.4 %</div>
                <div className="text-xs text-muted-foreground">previous day</div>
                <div className="text-xs font-medium text-green-600 mt-0.5">+EUR 0.70</div>
              </div>
            </div>

            {/* Stock Chart - 12-month historical data */}
            <div className="relative h-52 bg-white rounded overflow-hidden">
              <Image
                src="/jost-stock-chart.png"
                alt="JOST stock price chart - 12 month historical data"
                fill
                className="object-cover border-transparent"
              />

              {/* JOST Logo Overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-jost-blue/80 text-white px-6 py-2 rounded font-bold text-lg tracking-wider shadow-md">
                JOST
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

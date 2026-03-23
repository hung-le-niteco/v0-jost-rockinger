import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function FinancialIndicatorsPage() {
  return (
    <main className="min-h-screen pt-[60px]">
      <section className="bg-jost-cyan text-white py-12">
        <div className="container mx-auto px-6">
          <nav className="flex items-center gap-2 text-sm mb-6 opacity-90">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/investors" className="hover:underline">
              Investors
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/investors/why-invest" className="hover:underline">
              Why Invest
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span>Financial Indicators</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold">Financial Indicators</h1>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold mb-6 text-jost-blue">Key Performance Metrics</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Track JOST's financial performance through our key indicators including revenue growth, profitability
            margins, return on capital, and cash generation.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Content coming soon. This page will provide detailed financial metrics, historical trends, and
            forward-looking indicators.
          </p>
        </div>
      </section>
    </main>
  )
}

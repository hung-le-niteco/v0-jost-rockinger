"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Breadcrumb } from "@/components/breadcrumb"
import {
  Newspaper,
  Building2,
  AlertTriangle,
  Users,
  Vote,
  Calendar,
  ChevronDown,
  ChevronUp,
  Download,
} from "lucide-react"

// Tab configuration
const tabs = [
  { id: "corporate", label: "Corporate news", icon: Building2 },
  { id: "adhoc", label: "Ad hoc announcements", icon: AlertTriangle },
  { id: "managers", label: "Managers' transactions", icon: Users },
  { id: "voting", label: "Voting rights notifications", icon: Vote },
]

// Years for filtering
const years = ["2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017"]

// Sample news data organized by category and year
const newsData = {
  corporate: {
    "2025": [
      { date: "15.12.2025", title: "JOST Werke SE announces Q3 2025 results exceeding expectations", type: "PDF" },
      { date: "10.11.2025", title: "JOST expands production capacity in Asia-Pacific region", type: "PDF" },
      { date: "05.10.2025", title: "Annual General Meeting 2025 resolutions", type: "PDF" },
    ],
    "2024": [
      { date: "12.12.2024", title: "JOST Werke SE publishes Annual Report 2024", type: "PDF" },
      { date: "08.11.2024", title: "Q3 2024 Quarterly Statement", type: "PDF" },
      { date: "15.08.2024", title: "JOST acquires strategic partnership in South America", type: "PDF" },
      { date: "10.05.2024", title: "Annual General Meeting 2024 - Invitation", type: "PDF" },
      { date: "22.03.2024", title: "Preliminary results for fiscal year 2023", type: "PDF" },
    ],
    "2023": [
      { date: "14.12.2023", title: "JOST Werke SE announces record revenue for 2023", type: "PDF" },
      { date: "09.11.2023", title: "Q3 2023 Quarterly Statement", type: "PDF" },
      { date: "17.08.2023", title: "Half-Year Financial Report 2023", type: "PDF" },
      { date: "11.05.2023", title: "Annual General Meeting 2023 resolutions", type: "PDF" },
    ],
    "2022": [
      { date: "13.12.2022", title: "JOST Werke SE publishes Annual Report 2022", type: "PDF" },
      { date: "10.11.2022", title: "Q3 2022 Quarterly Statement", type: "PDF" },
      { date: "18.08.2022", title: "Half-Year Financial Report 2022", type: "PDF" },
    ],
    "2021": [
      { date: "15.12.2021", title: "JOST celebrates strong recovery in 2021", type: "PDF" },
      { date: "11.11.2021", title: "Q3 2021 Quarterly Statement", type: "PDF" },
    ],
    "2020": [{ date: "10.12.2020", title: "JOST navigates pandemic challenges successfully", type: "PDF" }],
    "2019": [{ date: "12.12.2019", title: "JOST achieves record growth in 2019", type: "PDF" }],
    "2018": [{ date: "14.12.2018", title: "JOST Werke SE reports strong performance", type: "PDF" }],
    "2017": [{ date: "20.07.2017", title: "JOST Werke SE successfully completes IPO", type: "PDF" }],
  },
  adhoc: {
    "2025": [
      { date: "15.12.2025", title: "Ad hoc: JOST Werke SE adjusts full-year guidance upward", type: "PDF" },
      { date: "01.10.2025", title: "Ad hoc: Change in Executive Board", type: "PDF" },
    ],
    "2024": [
      { date: "08.11.2024", title: "Ad hoc: JOST Werke SE confirms guidance for fiscal year 2024", type: "PDF" },
      { date: "15.03.2024", title: "Ad hoc: Preliminary figures for fiscal year 2023", type: "PDF" },
    ],
    "2023": [
      { date: "09.11.2023", title: "Ad hoc: JOST raises guidance for fiscal year 2023", type: "PDF" },
      { date: "14.03.2023", title: "Ad hoc: Preliminary figures for fiscal year 2022", type: "PDF" },
    ],
    "2022": [
      {
        date: "10.11.2022",
        title: "Ad hoc: JOST confirms full-year outlook despite supply chain challenges",
        type: "PDF",
      },
    ],
    "2021": [{ date: "11.11.2021", title: "Ad hoc: JOST raises guidance for fiscal year 2021", type: "PDF" }],
    "2020": [{ date: "23.03.2020", title: "Ad hoc: Impact of COVID-19 pandemic on business operations", type: "PDF" }],
    "2019": [],
    "2018": [],
    "2017": [],
  },
  managers: {
    "2025": [
      {
        date: "20.11.2025",
        title: "Notification of transaction by person discharging managerial responsibilities",
        type: "PDF",
      },
      { date: "15.09.2025", title: "Directors' Dealings: Purchase of shares by Executive Board member", type: "PDF" },
    ],
    "2024": [
      { date: "22.11.2024", title: "Directors' Dealings: Sale of shares by Supervisory Board member", type: "PDF" },
      {
        date: "18.06.2024",
        title: "Notification of transaction by person discharging managerial responsibilities",
        type: "PDF",
      },
    ],
    "2023": [{ date: "24.11.2023", title: "Directors' Dealings: Purchase of shares by CEO", type: "PDF" }],
    "2022": [
      {
        date: "21.11.2022",
        title: "Notification of transaction by person discharging managerial responsibilities",
        type: "PDF",
      },
    ],
    "2021": [{ date: "19.11.2021", title: "Directors' Dealings: Purchase of shares by Executive Board", type: "PDF" }],
    "2020": [],
    "2019": [],
    "2018": [],
    "2017": [],
  },
  voting: {
    "2025": [
      { date: "10.12.2025", title: "Voting rights notification pursuant to Sec. 33 para. 1 WpHG", type: "PDF" },
      { date: "05.08.2025", title: "Voting rights notification: Threshold crossed", type: "PDF" },
    ],
    "2024": [
      { date: "12.12.2024", title: "Voting rights notification pursuant to Sec. 33 para. 1 WpHG", type: "PDF" },
      { date: "08.07.2024", title: "Voting rights notification: Change in voting rights", type: "PDF" },
    ],
    "2023": [{ date: "14.12.2023", title: "Voting rights notification pursuant to Sec. 33 para. 1 WpHG", type: "PDF" }],
    "2022": [{ date: "13.12.2022", title: "Voting rights notification: Threshold crossed", type: "PDF" }],
    "2021": [{ date: "15.12.2021", title: "Voting rights notification pursuant to Sec. 33 para. 1 WpHG", type: "PDF" }],
    "2020": [],
    "2019": [],
    "2018": [],
    "2017": [],
  },
}

export default function FinancialNewsPage() {
  const [activeTab, setActiveTab] = useState("corporate")
  const [expandedYears, setExpandedYears] = useState<string[]>(["2025", "2024"])

  const toggleYear = (year: string) => {
    setExpandedYears((prev) => (prev.includes(year) ? prev.filter((y) => y !== year) : [...prev, year]))
  }

  const currentNewsData = newsData[activeTab as keyof typeof newsData] || {}

  return (
    <main className="min-h-screen bg-white font-sans">
      <Header />
      <div className="pt-[60px]">
        {/* Hero Banner */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img
              src="/financial-charts-graphs-analytics-data-dashboard-b.jpg"
              alt="Financial News"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl">
              <div className="inline-block mb-6 px-4 py-2 border border-blue-400/30 rounded-full bg-blue-900/30 backdrop-blur-sm">
                <span className="text-blue-400 font-bold tracking-widest text-xs uppercase flex items-center gap-2">
                  <Newspaper className="w-4 h-4" />
                  Investor Relations
                </span>
              </div>
              <h1 className="font-bold text-white leading-tight mb-6 text-5xl">Financial News</h1>
              <p className="text-white/90 leading-relaxed mb-8 max-w-2xl text-lg">
                Stay informed with the latest corporate announcements, ad hoc disclosures, managers' transactions, and
                voting rights notifications from JOST Werke SE.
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
                { label: "Financial News", href: "/investors/financial-news" },
              ]}
              variant="light"
            />
          </div>
        </div>

        {/* Tab Navigation */}
        <section className="bg-white border-b border-gray-200 sticky top-[60px] z-20">
          <div className="container mx-auto px-6">
            <div className="flex justify-center overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-4 font-semibold text-sm whitespace-nowrap border-b-2 transition-all gap-2 px-16 ${
                      activeTab === tab.id
                        ? "border-jost-orange text-jost-orange"
                        : "border-transparent text-gray-600 hover:text-jost-blue hover:border-gray-300"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              {/* Tab Description */}
              <div className="mb-8 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
                {activeTab === "corporate" && (
                  <p className="text-gray-600">
                    Corporate news includes press releases, quarterly reports, annual reports, and other significant
                    company announcements.
                  </p>
                )}
                {activeTab === "adhoc" && (
                  <p className="text-gray-600">
                    Ad hoc announcements are mandatory disclosures of inside information pursuant to Article 17 of the
                    EU Market Abuse Regulation (MAR).
                  </p>
                )}
                {activeTab === "managers" && (
                  <p className="text-gray-600">
                    Notifications of transactions by persons discharging managerial responsibilities and persons closely
                    associated with them pursuant to Article 19 MAR.
                  </p>
                )}
                {activeTab === "voting" && (
                  <p className="text-gray-600">
                    Notifications regarding changes in voting rights pursuant to Sections 33 et seq. of the German
                    Securities Trading Act (WpHG).
                  </p>
                )}
              </div>

              {/* News Items by Year */}
              <div className="space-y-4">
                {years.map((year) => {
                  const yearNews = currentNewsData[year as keyof typeof currentNewsData] || []
                  const isExpanded = expandedYears.includes(year)
                  const hasNews = yearNews.length > 0

                  return (
                    <div key={year} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                      {/* Year Header */}
                      <button
                        onClick={() => toggleYear(year)}
                        className="w-full flex items-center justify-between px-6 py-4 bg-jost-blue text-white font-bold text-lg hover:bg-jost-blue/90 transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <Calendar className="w-5 h-5" />
                          {year}
                          <span className="text-sm font-normal opacity-80">
                            ({yearNews.length} {yearNews.length === 1 ? "item" : "items"})
                          </span>
                        </span>
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>

                      {/* News Items */}
                      {isExpanded && (
                        <div className="divide-y divide-gray-100">
                          {hasNews ? (
                            yearNews.map((news, index) => (
                              <div
                                key={index}
                                className="flex items-start justify-between px-6 py-4 hover:bg-gray-50 transition-colors gap-4"
                              >
                                <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-2">
                                    <span className="text-sm text-gray-500 font-medium">{news.date}</span>
                                    
                                  </div>
                                  <h3 className="text-gray-800 font-medium hover:text-jost-blue transition-colors cursor-pointer">
                                    {news.title}
                                  </h3>
                                </div>
                                <button className="flex-shrink-0 p-2 text-jost-blue hover:text-jost-orange hover:bg-jost-orange/10 rounded-lg transition-all">
                                  
                                </button>
                              </div>
                            ))
                          ) : (
                            <div className="px-6 py-8 text-center text-gray-500">
                              No {tabs.find((t) => t.id === activeTab)?.label.toLowerCase()} available for {year}.
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}

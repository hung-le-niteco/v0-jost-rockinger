"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Breadcrumb } from "@/components/breadcrumb"
import { TrendingUp, Calendar, PieChart, Users, FileText, ChevronRight, Info, LineChart } from "lucide-react"
import Link from "next/link"

// Basic stock information
const stockInfo = {
  issuer: "JOST Werke SE",
  issuedShares: "14,900,000",
  shareCapital: "€14,900,000",
  isin: "DE000JST4000",
  wkn: "JST400",
  tradingSymbol: "JST",
  tickerBloomberg: "JST GY",
  exchange: "Frankfurt Stock Exchange, XETRA",
  marketSegment: "Regulated Market (Prime Standard)",
  shareType: "Ordinary bearer shares",
  firstTradingDay: "20 July 2017",
  issuePrice: "€27.00",
  indexAffiliation: "PRIME ALL, CDAX, SDAX",
  accountingStandard: "IFRS",
  fiscalYearEnd: "31 December",
  industry: "Automotive, commercial vehicle supplier",
  designatedSponsors: "ODDO BHF, Baader Bank",
}

// Analyst recommendations
const analysts = [
  { date: "7 March 2025", firm: "Berenberg", analyst: "Yasmin Steilen", rating: "Buy", target: "€62.00" },
  { date: "14 April 2025", firm: "Deutsche Bank", analyst: "Nicolai Kempf", rating: "Buy", target: "€60.00" },
  { date: "23 April 2025", firm: "Hauck & Aufhäuser", analyst: "Jorge González", rating: "Buy", target: "€75.00" },
  { date: "26 March 2025", firm: "ODDO BHF", analyst: "Klaus Ringel", rating: "Neutral", target: "€55.00" },
  { date: "12 December 2024", firm: "Stifel", analyst: "Alexander Wahl", rating: "Hold", target: "€52.00" },
  { date: "14 April 2025", firm: "M.M. Warburg", analyst: "Fabio Hölscher", rating: "Buy", target: "€75.00" },
  { date: "16 May 2024", firm: "Quirin Privatbank", analyst: "Daniel Kukalj", rating: "Hold", target: "€52.00" },
]

// Shareholder structure data
const shareholderData = [
  { name: "Free Float", percentage: 80, color: "bg-jost-blue" },
  { name: "Management & Board", percentage: 12, color: "bg-jost-orange" },
  { name: "Treasury Shares", percentage: 8, color: "bg-gray-400" },
]

// Consensus estimates
const consensusEstimates = [
  {
    category: "Sales (in m EUR)",
    data: [
      {
        label: "- Number of estimates",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "4",
        fy_2025e: "5",
        fy_2026e: "5",
        fy_2027e: "5",
      },
      {
        label: "- Highest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "385.0",
        fy_2025e: "1,539.9",
        fy_2026e: "1,783.5",
        fy_2027e: "1,914.8",
      },
      {
        label: "- Consensus",
        q3_2024a: "246.3",
        fy_2024a: "1,069.4",
        q3_2025e: "379.3",
        fy_2025e: "1,521.5",
        fy_2026e: "1,680.3",
        fy_2027e: "1,751.2",
        isConsensus: true,
      },
      {
        label: "- Median",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "378.5",
        fy_2025e: "1,526.9",
        fy_2026e: "1,668.1",
        fy_2027e: "1,709.9",
      },
      {
        label: "- Lowest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "375.2",
        fy_2025e: "1,499.2",
        fy_2026e: "1,569.9",
        fy_2027e: "1,640.3",
      },
    ],
  },
  {
    category: "Adj. EBITDA (in m EUR)",
    data: [
      {
        label: "- Number of estimates",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "3",
        fy_2025e: "5",
        fy_2026e: "4",
        fy_2027e: "4",
      },
      {
        label: "- Highest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "54.4",
        fy_2025e: "217.1",
        fy_2026e: "227.2",
        fy_2027e: "257.5",
      },
      {
        label: "- Consensus",
        q3_2024a: "35.3",
        fy_2024a: "148.1",
        q3_2025e: "48.7",
        fy_2025e: "183.0",
        fy_2026e: "215.8",
        fy_2027e: "232.6",
        isConsensus: true,
      },
      {
        label: "- Median",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "46.2",
        fy_2025e: "185.7",
        fy_2026e: "218.7",
        fy_2027e: "230.0",
      },
      {
        label: "- Lowest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "45.6",
        fy_2025e: "155.1",
        fy_2026e: "198.5",
        fy_2027e: "212.8",
      },
    ],
  },
  {
    category: "Adj. EBITDA margin (in %)",
    data: [
      {
        label: "- Number of estimates",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "3",
        fy_2025e: "5",
        fy_2026e: "4",
        fy_2027e: "4",
      },
      {
        label: "- Highest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "14.4",
        fy_2025e: "14.2",
        fy_2026e: "13.8",
        fy_2027e: "13.7",
      },
      {
        label: "- Consensus",
        q3_2024a: "14.3",
        fy_2024a: "13.9",
        q3_2025e: "12.9",
        fy_2025e: "12.0",
        fy_2026e: "13.0",
        fy_2027e: "13.4",
        isConsensus: true,
      },
      {
        label: "- Median",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "12.3",
        fy_2025e: "12.1",
        fy_2026e: "13.0",
        fy_2027e: "13.6",
      },
      {
        label: "- Lowest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "12.0",
        fy_2025e: "10.3",
        fy_2026e: "12.0",
        fy_2027e: "12.7",
      },
    ],
  },
  {
    category: "Adj. EBIT (in m EUR)",
    data: [
      {
        label: "- Number of estimates",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "4",
        fy_2025e: "5",
        fy_2026e: "5",
        fy_2027e: "5",
      },
      {
        label: "- Highest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "34.9",
        fy_2025e: "141.9",
        fy_2026e: "181.3",
        fy_2027e: "205.5",
      },
      {
        label: "- Consensus",
        q3_2024a: "26.5",
        fy_2024a: "113.0",
        q3_2025e: "34.7",
        fy_2025e: "140.5",
        fy_2026e: "167.0",
        fy_2027e: "182.2",
        isConsensus: true,
      },
      {
        label: "- Median",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "34.7",
        fy_2025e: "140.8",
        fy_2026e: "169.1",
        fy_2027e: "180.6",
      },
      {
        label: "- Lowest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "34.4",
        fy_2025e: "138.8",
        fy_2026e: "148.0",
        fy_2027e: "161.3",
      },
    ],
  },
  {
    category: "Adj. EBIT margin (in %)",
    data: [
      {
        label: "- Number of estimates",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "4",
        fy_2025e: "5",
        fy_2026e: "5",
        fy_2027e: "5",
      },
      {
        label: "- Highest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "9.2",
        fy_2025e: "9.3",
        fy_2026e: "10.2",
        fy_2027e: "10.7",
      },
      {
        label: "- Consensus",
        q3_2024a: "10.8",
        fy_2024a: "10.6",
        q3_2025e: "9.1",
        fy_2025e: "9.2",
        fy_2026e: "9.9",
        fy_2027e: "10.4",
        isConsensus: true,
      },
      {
        label: "- Median",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "9.2",
        fy_2025e: "9.2",
        fy_2026e: "10.0",
        fy_2027e: "10.5",
      },
      {
        label: "- Lowest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "9.0",
        fy_2025e: "9.2",
        fy_2026e: "9.4",
        fy_2027e: "9.8",
      },
    ],
  },
  {
    category: "Reported Net Income (in m EUR)",
    data: [
      {
        label: "- Number of estimates",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "4",
        fy_2025e: "5",
        fy_2026e: "5",
        fy_2027e: "5",
      },
      {
        label: "- Highest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "8.6",
        fy_2025e: "38.5",
        fy_2026e: "83.9",
        fy_2027e: "99.2",
      },
      {
        label: "- Consensus",
        q3_2024a: "8.2",
        fy_2024a: "52.6",
        q3_2025e: "7.9",
        fy_2025e: "34.0",
        fy_2026e: "74.2",
        fy_2027e: "89.1",
        isConsensus: true,
      },
      {
        label: "- Median",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "8.1",
        fy_2025e: "34.2",
        fy_2026e: "75.8",
        fy_2027e: "86.7",
      },
      {
        label: "- Lowest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "6.9",
        fy_2025e: "28.7",
        fy_2026e: "66.2",
        fy_2027e: "76.7",
      },
    ],
  },
  {
    category: "EPS (in EUR)",
    data: [
      {
        label: "- Number of estimates",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "4",
        fy_2025e: "5",
        fy_2026e: "5",
        fy_2027e: "5",
      },
      {
        label: "- Highest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "0.58",
        fy_2025e: "2.59",
        fy_2026e: "5.63",
        fy_2027e: "6.66",
      },
      {
        label: "- Consensus",
        q3_2024a: "0.55",
        fy_2024a: "3.53",
        q3_2025e: "0.53",
        fy_2025e: "2.29",
        fy_2026e: "4.98",
        fy_2027e: "5.98",
        isConsensus: true,
      },
      {
        label: "- Median",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "0.55",
        fy_2025e: "2.30",
        fy_2026e: "5.09",
        fy_2027e: "5.82",
      },
      {
        label: "- Lowest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "0.47",
        fy_2025e: "1.93",
        fy_2026e: "4.44",
        fy_2027e: "5.15",
      },
    ],
  },
  {
    category: "Adj. EPS (in EUR)",
    data: [
      {
        label: "- Number of estimates",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "4",
        fy_2025e: "5",
        fy_2026e: "5",
        fy_2027e: "5",
      },
      {
        label: "- Highest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "1.71",
        fy_2025e: "7.06",
        fy_2026e: "8.27",
        fy_2027e: "9.60",
      },
      {
        label: "- Consensus",
        q3_2024a: "0.98",
        fy_2024a: "5.20",
        q3_2025e: "1.60",
        fy_2025e: "6.80",
        fy_2026e: "7.71",
        fy_2027e: "8.56",
        isConsensus: true,
      },
      {
        label: "- Median",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "1.60",
        fy_2025e: "6.95",
        fy_2026e: "7.71",
        fy_2027e: "8.44",
      },
      {
        label: "- Lowest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "1.52",
        fy_2025e: "6.41",
        fy_2026e: "7.24",
        fy_2027e: "7.93",
      },
    ],
  },
  {
    category: "DPS (in EUR)",
    data: [
      {
        label: "- Number of estimates",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "-",
        fy_2025e: "5",
        fy_2026e: "5",
        fy_2027e: "5",
      },
      {
        label: "- Highest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "-",
        fy_2025e: "1.75",
        fy_2026e: "2.21",
        fy_2027e: "2.83",
      },
      {
        label: "- Consensus",
        q3_2024a: "-",
        fy_2024a: "1.50",
        q3_2025e: "-",
        fy_2025e: "1.27",
        fy_2026e: "1.97",
        fy_2027e: "2.32",
        isConsensus: true,
      },
      {
        label: "- Median",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "-",
        fy_2025e: "1.10",
        fy_2026e: "1.85",
        fy_2027e: "2.30",
      },
      {
        label: "- Lowest",
        q3_2024a: "",
        fy_2024a: "",
        q3_2025e: "-",
        fy_2025e: "0.98",
        fy_2026e: "1.80",
        fy_2027e: "1.90",
      },
    ],
  },
]

// Tab navigation
const tabs = [
  { id: "shareChart", label: "Share Chart", icon: LineChart },
  { id: "basic", label: "Basic Information", icon: FileText },
  { id: "structure", label: "Shareholder Structure", icon: PieChart },
  { id: "analysts", label: "Analysts", icon: Users },
  { id: "chart", label: "Consensus", icon: TrendingUp },
]

// Stock price data for the table
const stockPriceData = [
  {
    exchange: "Xetra",
    date: "15.12.2025",
    time: "17:05",
    lastPrice: 53.3,
    changeAbs: -0.8,
    changePercent: -1.5,
    high: 54.5,
    low: 53.3,
  },
  {
    exchange: "Frankfurt",
    date: "15.12.2025",
    time: "14:04",
    lastPrice: 53.9,
    changeAbs: -0.6,
    changePercent: -1.1,
    high: 53.9,
    low: 53.9,
  },
]

export default function OurStockPage() {
  const [activeTab, setActiveTab] = useState("shareChart")
  const [selectedExchange, setSelectedExchange] = useState("Xetra")
  const [selectedIndices, setSelectedIndices] = useState("Please choose")
  const [selectedChartType, setSelectedChartType] = useState("Line")
  const [selectedAverage, setSelectedAverage] = useState("Off")
  const [selectedVolume, setSelectedVolume] = useState("On")
  const [selectedHistoricalFormat, setSelectedHistoricalFormat] = useState("Excel")
  const [selectedPeriod, setSelectedPeriod] = useState("All")
  const [showNews, setShowNews] = useState(true)
  const [showAdHoc, setShowAdHoc] = useState(false)
  const [showCorporate, setShowCorporate] = useState(false)
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")

  const getRatingColor = (rating: string) => {
    switch (rating.toLowerCase()) {
      case "buy":
        return "bg-green-100 text-green-800 border-green-200"
      case "neutral":
      case "hold":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "sell":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <main className="min-h-screen bg-white font-sans">
      <Header />
      <div className="pt-[60px]">
        {/* Hero Banner */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img
              src="/financial-charts-graphs-analytics-data-dashboard-b.jpg"
              alt="JOST Stock Information"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl">
              <div className="inline-block mb-6 px-4 py-2 border border-blue-400/30 rounded-full bg-blue-900/30 backdrop-blur-sm">
                <span className="text-blue-400 font-bold tracking-widest text-xs uppercase">Investor Relations</span>
              </div>
              <h1 className="font-bold text-white leading-tight mb-6 text-5xl">Our Stock</h1>
              <p className="text-white/90 leading-relaxed mb-8 max-w-2xl text-lg">
                JOST Werke SE is listed on the regulated market (Prime Standard) of the Frankfurt Stock Exchange.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/20">
                <div>
                  <div className="text-sm text-white/70 uppercase tracking-wider mb-1">Symbol</div>
                  <div className="text-2xl font-bold text-white">JST</div>
                </div>
                <div>
                  <div className="text-sm text-white/70 uppercase tracking-wider mb-1">ISIN</div>
                  <div className="text-2xl font-bold text-white">DE000JST4000</div>
                </div>
                <div>
                  <div className="text-sm text-white/70 uppercase tracking-wider mb-1">Exchange</div>
                  <div className="text-2xl font-bold text-white">Frankfurt</div>
                </div>
                <div>
                  <div className="text-sm text-white/70 uppercase tracking-wider mb-1">Index</div>
                  <div className="text-2xl font-bold text-white">SDAX</div>
                </div>
              </div>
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
                { label: "Our Stock", href: "/investors/our-stock" },
              ]}
              variant="light"
            />
          </div>
        </div>

        {/* Tab Navigation */}
        <section className="bg-white border-b border-gray-200 sticky top-[60px] z-20">
          <div className="container mx-auto px-6">
            <div className="flex overflow-x-auto scrollbar-hide gap-20">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-4 font-semibold text-sm whitespace-nowrap border-b-2 transition-all gap-4 px-14 ${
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

        {/* Content Sections */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            {/* Share Chart Tab Content */}
            {activeTab === "shareChart" && (
              <div className="max-w-7xl mx-auto">
                <div className="bg-white rounded-lg shadow-sm overflow-hidden p-4 md:p-6">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-3ucM9LheeW5bnGjtDaRNiu12EFKtmC.png"
                    alt="JOST Werke SE Stock Chart - Showing stock price, key metrics, historical chart from 2018-2025, and trading data"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            )}

            {/* Consensus Tab */}
            {activeTab === "chart" && (
              <div className="max-w-7xl mx-auto">
                {/* Disclaimer Header */}
                <div className="mb-8 text-sm text-gray-600 leading-relaxed">
                  <p className="mb-4">
                    JOST Werke SE is covered by various financial analysts, who provide their own research analyses and
                    earnings estimates in respect of the company. On this page we provide you with the analyst estimates
                    compiled by Vara Research GmbH. JOST Werke is neither involved in the collection of the information
                    nor in the compilation of the estimates.
                  </p>
                  <p>
                    JOST Werke merely reproduces the consensus data compiled by Vara Research GmbH as a non-binding
                    information for visitors of its website. This does not imply that the company endorses, concurs with
                    or adopts such information, conclusions or recommendations. The estimates are based solely on
                    analyses by independent financial analysts. JOST Werke SE assumes no liability for the accuracy of
                    such estimates and undertakes no obligation to update or revise such estimates, even if they differ
                    from our own forecasts or expectations.
                  </p>
                </div>

                {/* Consensus Table */}
                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      {/* Table Header */}
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="px-4 py-3 text-left font-normal text-gray-600 w-48"></th>
                          <th className="px-4 py-3 text-center font-semibold text-gray-700">Q3 2024 A</th>
                          <th className="px-4 py-3 text-center font-semibold text-gray-700">FY 2024 A</th>
                          <th className="px-4 py-3 text-center font-semibold text-gray-700">Q3 2025 E</th>
                          <th className="px-4 py-3 text-center font-semibold text-gray-700">FY 2025 E</th>
                          <th className="px-4 py-3 text-center font-semibold text-gray-700">FY 2026 E</th>
                          <th className="px-4 py-3 text-center font-semibold text-gray-700">FY 2027 E</th>
                        </tr>
                      </thead>
                      <tbody>
                        {consensusEstimates.map((section, sectionIndex) => (
                          <>
                            {/* Category Header */}
                            <tr key={`header-${sectionIndex}`} className="bg-jost-blue">
                              <td colSpan={7} className="px-4 py-2 text-white font-semibold text-sm">
                                {section.category}
                              </td>
                            </tr>
                            {/* Data Rows */}
                            {section.data.map((row, rowIndex) => (
                              <tr
                                key={`row-${sectionIndex}-${rowIndex}`}
                                className={`border-b border-gray-100 ${row.isConsensus ? "bg-gray-50" : ""}`}
                              >
                                <td className={`px-4 py-2.5 text-gray-700 ${row.isConsensus ? "font-semibold" : ""}`}>
                                  {row.label}
                                </td>
                                <td
                                  className={`px-4 py-2.5 text-center ${row.isConsensus ? "font-semibold text-jost-blue" : "text-gray-600"}`}
                                >
                                  {row.q3_2024a}
                                </td>
                                <td
                                  className={`px-4 py-2.5 text-center ${row.isConsensus ? "font-semibold text-jost-blue" : "text-gray-600"}`}
                                >
                                  {row.fy_2024a}
                                </td>
                                <td
                                  className={`px-4 py-2.5 text-center ${row.isConsensus ? "font-semibold text-jost-blue" : "text-gray-600"}`}
                                >
                                  {row.q3_2025e}
                                </td>
                                <td
                                  className={`px-4 py-2.5 text-center ${row.isConsensus ? "font-semibold text-jost-blue" : "text-gray-600"}`}
                                >
                                  {row.fy_2025e}
                                </td>
                                <td
                                  className={`px-4 py-2.5 text-center ${row.isConsensus ? "font-semibold text-jost-blue" : "text-gray-600"}`}
                                >
                                  {row.fy_2026e}
                                </td>
                                <td
                                  className={`px-4 py-2.5 text-center ${row.isConsensus ? "font-semibold text-jost-blue" : "text-gray-600"}`}
                                >
                                  {row.fy_2027e}
                                </td>
                              </tr>
                            ))}
                          </>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-6 text-sm text-gray-500 italic">Updated on: October 20th, 2025</div>
              </div>
            )}

            {/* Basic Information Tab */}
            {activeTab === "basic" && (
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-jost-blue mb-4">Basic Information</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Key share data and listing information for JOST Werke SE.
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <table className="w-full">
                    <tbody>
                      {Object.entries(stockInfo).map(([key, value], index) => {
                        const label = key
                          .replace(/([A-Z])/g, " $1")
                          .replace(/^./, (str) => str.toUpperCase())
                          .trim()
                        return (
                          <tr key={key} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                            <td className="px-6 py-4 font-semibold text-gray-700 w-1/3">{label}</td>
                            <td className="px-6 py-4 text-gray-900">{value}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="flex items-start gap-4">
                    <Info className="w-6 h-6 text-jost-blue flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-700 leading-relaxed">
                        The registered share capital of JOST Werke SE amounts to €14,900,000. It is divided into the
                        same number of no-par bearer shares with a nominal value of €1.00.
                      </p>
                      <p className="text-gray-700 leading-relaxed mt-3">
                        According to the definition of Deutsche Börse, the free float of JOST Werke SE amounted to 80%
                        as of December 31, 2024.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Shareholder Structure Tab */}
            {activeTab === "structure" && (
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-jost-blue mb-4">Shareholder Structure</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Overview of JOST Werke SE ownership distribution as of April 10, 2025.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Pie Chart Visualization */}
                  <div className="bg-white rounded-xl shadow-lg p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Ownership Distribution</h3>
                    <div className="relative w-64 h-64 mx-auto">
                      {/* Simple pie chart representation */}
                      <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#003366"
                          strokeWidth="20"
                          strokeDasharray="201.06 251.33"
                          strokeDashoffset="0"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#f57c00"
                          strokeWidth="20"
                          strokeDasharray="30.16 251.33"
                          strokeDashoffset="-201.06"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#9ca3af"
                          strokeWidth="20"
                          strokeDasharray="20.11 251.33"
                          strokeDashoffset="-231.22"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-jost-blue">80%</div>
                          <div className="text-sm text-gray-500">Free Float</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Legend and Details */}
                  <div className="bg-white rounded-xl shadow-lg p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Breakdown</h3>
                    <div className="space-y-6">
                      {shareholderData.map((item, index) => (
                        <div key={index}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded ${item.color}`}></div>
                              <span className="font-medium text-gray-700">{item.name}</span>
                            </div>
                            <span className="font-bold text-gray-900">{item.percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${item.color}`}
                              style={{ width: `${item.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-200">
                      <Link
                        href="/investors/voting-rights"
                        className="inline-flex items-center gap-2 text-jost-blue font-semibold hover:text-jost-orange transition-colors"
                      >
                        View all voting rights notifications
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Analysts Tab */}
            {activeTab === "analysts" && (
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-jost-blue mb-4">Analyst Coverage</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    JOST Werke SE is covered by various financial analysts who provide research analyses and earnings
                    estimates.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {analysts.map((analyst, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="text-sm text-gray-500">{analyst.date}</div>
                          <div className="font-bold text-gray-900 text-lg mt-1">{analyst.firm}</div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-bold border ${getRatingColor(analyst.rating)}`}
                        >
                          {analyst.rating}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mb-4">{analyst.analyst}</div>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-sm text-gray-500">Target Price</span>
                        <span className="text-2xl font-bold text-jost-blue">{analyst.target}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-gray-100 rounded-xl">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <strong>Disclaimer:</strong> JOST Werke SE is neither involved in the collection of the information
                    nor in the compilation of the estimates. The estimates are based solely on analyses by independent
                    financial analysts. JOST Werke SE assumes no liability for the accuracy of such estimates.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-jost-blue to-blue-900 text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
              <p className="text-white/90 mb-8 text-lg">
                Subscribe to our investor alerts and receive the latest news, reports, and announcements directly to
                your inbox.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/investors/events-publications"
                  className="px-8 py-3 bg-jost-orange hover:bg-jost-orange/90 text-white font-bold rounded-lg transition-colors flex items-center gap-2"
                >
                  View Financial Calendar
                  <Calendar className="w-5 h-5" />
                </Link>
                <Link
                  href="mailto:ir@jost-world.com"
                  className="px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-jost-blue font-bold rounded-lg transition-colors"
                >
                  Contact IR Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}

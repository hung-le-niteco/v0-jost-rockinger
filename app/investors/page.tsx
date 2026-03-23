"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Breadcrumb from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { FileText, Calendar, Download, BarChart3, Newspaper, PieChart, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function InvestorsPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Header />
      <div className="pt-[60px]">
        {/* Hero Banner - Following About Us structure */}
        <section className="relative h-[90vh] min-h-[700px] flex items-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img
              src="/business-meeting-corporate-office.jpg"
              alt="Investor Relations"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl">
              <div className="inline-block mb-6 px-4 py-2 border border-blue-400/30 rounded-full bg-blue-900/30 backdrop-blur-sm">
                <span className="text-blue-400 font-bold tracking-widest text-xs uppercase">Investor Relations</span>
              </div>
              <h1 className="font-bold text-white leading-tight mb-6 text-5xl">
                Building Value <br />
                <span className="text-blue-400">Together</span>
              </h1>
              <p className="text-white/90 leading-relaxed mb-8 max-w-2xl text-lg">
                Transparent communication and sustainable growth for our shareholders and stakeholders worldwide.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  href="#financial-reports"
                  className="bg-jost-orange hover:bg-jost-orange/90 text-white font-bold rounded transition-all duration-300 flex items-center gap-2 text-sm px-6 py-3"
                >
                  Financial Reports <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#contact-ir"
                  className="px-8 border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold rounded transition-all duration-300 text-sm py-2.5"
                >
                  Contact IR Team
                </Link>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/20">
                {[
                  { value: "€3.8B", label: "Annual Revenue" },
                  { value: "15.2%", label: "EBITDA Margin" },
                  { value: "€2.1B", label: "Market Cap" },
                  { value: "AAA", label: "Credit Rating" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="font-bold text-blue-400 mb-1 text-3xl">{stat.value}</div>
                    <div className="text-white/70 uppercase tracking-wider text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Breadcrumb />

        {/* Company Overview - Following About Us two-column structure */}
        <section id="overview" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="font-bold tracking-widest text-sm uppercase block mb-4 text-jost-blue">
                  Investment Highlights
                </span>
                <h2 className="font-bold text-jost-blue leading-tight mb-6 text-4xl">
                  A Strong Partner in Global Logistics
                </h2>
                <div className="h-1 w-24 bg-jost-orange mb-8"></div>
                <div className="space-y-6 text-gray-700 leading-relaxed text-base">
                  <p>
                    JOST Werke AG is a leading global producer and supplier of safety-critical systems for the
                    commercial vehicle industry. Listed on the Frankfurt Stock Exchange since 2017, we deliver
                    consistent value to our shareholders through operational excellence and strategic growth.
                  </p>
                  <p>
                    Our diversified portfolio spans On-Highway transport and Off-Highway applications in agriculture and
                    construction. With the integration of Hyva in 2025, we've doubled our size and expanded into
                    hydraulic lifting solutions, truck-mounted cranes, and waste handling equipment.
                  </p>
                  <p>
                    We maintain strong financial performance with disciplined capital allocation, sustainable dividend
                    policies, and a commitment to transparency that makes us a trusted investment partner.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <img
                      src="/financial-charts-graphs-analytics-data-dashboard-b.jpg"
                      alt="Financial Performance"
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                    <img
                      src="/truck-driver-with-tablet-technology.jpg"
                      alt="Technology"
                      className="w-full h-48 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                  <div className="space-y-4 pt-12">
                    <img
                      src="/blue-jost-truck-with-crane.jpg"
                      alt="Products"
                      className="w-full h-48 object-cover rounded-lg shadow-lg"
                    />
                    <img
                      src="/diverse-team-collaboration.png"
                      alt="Team"
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Investment Highlights - Following About Us philosophy section */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
                Why Invest in JOST
              </span>
              <h2 className="font-bold text-jost-blue mb-6 text-4xl">Compelling Investment Proposition</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                Our strategic positioning, operational excellence, and commitment to innovation make JOST an attractive
                investment in the commercial vehicle sector.
              </p>
            </div>

            <div className="max-w-5xl mx-auto mb-12">
              <div className="relative bg-white rounded-xl shadow-2xl overflow-hidden">
                {/* Responsive 16:9 aspect ratio container */}
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/W7MjTmD3s8M"
                    title="JOST Introduction Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link href="/investors/why-invest" scroll={true}>
                <Button className="bg-jost-blue hover:bg-jost-blue/90 text-white font-bold px-8 py-3 rounded transition-all duration-300 flex items-center gap-2 mx-auto">
                  View Detail
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Stock Information - Following About Us global presence section */}
        <section id="stock-info" className="py-24 bg-gradient-to-br from-jost-blue to-blue-900 text-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-blue-300 font-bold tracking-widest text-sm uppercase block mb-4">
                  Stock Information
                </span>
                <h2 className="font-bold mb-6 text-4xl">Real-Time Market Data</h2>
                <div className="space-y-6 text-white/90 leading-relaxed text-base">
                  <p>
                    JOST shares trade on the Frankfurt Stock Exchange under the symbol JST. Our stock is included in the
                    SDAX index and is widely followed by institutional and retail investors.
                  </p>
                  <p>
                    We maintain an active investor relations program with regular earnings calls, investor conferences,
                    and roadshows to ensure transparent communication with the investment community.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-10 border border-white/20">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="text-left">
                        <div className="text-sm text-white/70 uppercase tracking-wider mb-2">Stock Symbol</div>
                        <div className="text-lg font-bold">JST</div>
                      </div>
                      <div className="text-left">
                        <div className="text-sm text-white/70 uppercase tracking-wider mb-2">Exchange</div>
                        <div className="text-lg font-bold">Frankfurt</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-10 border border-white/20">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="text-left">
                        <div className="text-sm text-white/70 uppercase tracking-wider mb-2">Current Price</div>
                        <div className="text-lg font-bold">€45.80</div>
                      </div>
                      <div className="text-left">
                        <div className="text-sm text-white/70 uppercase tracking-wider mb-2">Market Cap</div>
                        <div className="text-lg font-bold">€2.1B</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white font-bold px-8 py-3 rounded transition-all">
                    View Real-Time Quote
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/financial-charts-graphs-analytics-data-dashboard-b.jpg"
                  alt="Stock Performance"
                  className="h-auto rounded-lg shadow-2xl w-9/12 ml-24"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Financial Reports & Publications */}
        <section id="financial-reports" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
                Investor Resources
              </span>
              <h2 className="text-4xl font-bold text-jost-blue mb-6">Financial Reports & Publications</h2>
              <p className="text-gray-600 text-base">
                Access our comprehensive financial information, annual reports, and key investor documents
              </p>
            </div>

            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                {/* Financial Reports Card */}
                <div className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className="aspect-video overflow-hidden">
                    <div className="relative h-full">
                      <img
                        src="/business-documents-reports-factsheet-corporate-pap.jpg"
                        alt="Financial Reports"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    </div>
                  </div>
                  <div className="bg-jost-blue text-white p-10 min-h-[180px] flex flex-col justify-between">
                    <div>
                      <FileText className="w-10 h-10 mb-4 opacity-90" />
                      <h3 className="text-xl font-bold mb-3 text-balance">Annual Reports</h3>
                      <p className="text-white/90 leading-relaxed text-pretty text-sm">
                        Comprehensive annual reports with detailed financial statements and business review.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold mt-5 group-hover:gap-3 transition-all">
                      <span>View Reports</span>
                      <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Financial Key Indicators Card */}
                <div className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className="aspect-video overflow-hidden">
                    <div className="relative h-full">
                      <img
                        src="/financial-charts-graphs-analytics-data-dashboard-b.jpg"
                        alt="Key Indicators"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    </div>
                  </div>
                  <div className="bg-jost-orange text-white p-10 min-h-[180px] flex flex-col justify-between">
                    <div>
                      <PieChart className="w-10 h-10 mb-4 opacity-90" />
                      <h3 className="text-xl font-bold mb-3 text-balance">Key Indicators</h3>
                      <p className="text-white/90 leading-relaxed text-pretty text-sm">
                        Detailed financial metrics, KPIs, and performance indicators driving our success.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold mt-5 group-hover:gap-3 transition-all">
                      <span>View Indicators</span>
                      <BarChart3 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Factsheet Card */}
                <div className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className="aspect-video overflow-hidden">
                    <div className="relative h-full">
                      <img
                        src="/truck-driver-with-tablet-technology.jpg"
                        alt="Factsheet"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    </div>
                  </div>
                  <div className="bg-jost-blue text-white p-10 min-h-[180px] flex flex-col justify-between">
                    <div>
                      <FileText className="w-10 h-10 mb-4 opacity-90" />
                      <h3 className="text-xl font-bold mb-3 text-balance">Factsheet</h3>
                      <p className="text-white/90 leading-relaxed text-pretty text-sm">
                        Comprehensive factsheet with key company information, financials, and market data.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold mt-5 group-hover:gap-3 transition-all">
                      <span>Download PDF</span>
                      <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Events & News */}
        <section id="events" className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
                Stay Informed
              </span>
              <h2 className="text-4xl font-bold text-jost-blue mb-6">Upcoming Events & Latest News</h2>
              <p className="text-gray-600 text-base">
                Get the latest updates on earnings calls, investor conferences, and company announcements
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Events Card */}
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <Calendar className="w-12 h-12 text-jost-orange mb-6" />
                <h3 className="text-2xl font-bold text-jost-blue mb-6">Upcoming Events</h3>
                <div className="space-y-6">
                  {[
                    { date: "March 15, 2025", event: "Q4 2024 Earnings Call", type: "Earnings" },
                    { date: "April 22, 2025", event: "Annual General Meeting", type: "AGM" },
                    { date: "May 8, 2025", event: "Deutsche Bank Conference", type: "Conference" },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 pb-6 border-b border-gray-100 last:border-0">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-lg bg-jost-light-blue flex flex-col items-center justify-center">
                          <div className="text-xs text-gray-600 font-semibold uppercase">
                            {item.date.split(" ")[0].slice(0, 3)}
                          </div>
                          <div className="text-xl font-bold text-jost-blue">
                            {item.date.split(" ")[1].replace(",", "")}
                          </div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs uppercase tracking-wider text-jost-orange font-bold mb-1">
                          {item.type}
                        </div>
                        <div className="font-semibold text-gray-900">{item.event}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-6 bg-jost-blue hover:bg-jost-blue/90 text-white font-bold">
                  View All Events
                </Button>
              </div>

              {/* Latest News Card */}
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <Newspaper className="w-12 h-12 text-jost-orange mb-6" />
                <h3 className="text-2xl font-bold text-jost-blue mb-6">Latest News</h3>
                <div className="space-y-6">
                  {[
                    {
                      date: "Feb 28, 2025",
                      title: "JOST Reports Record Q4 Results",
                      category: "Earnings",
                    },
                    {
                      date: "Feb 15, 2025",
                      title: "Hyva Integration Progressing Ahead of Schedule",
                      category: "M&A",
                    },
                    {
                      date: "Jan 30, 2025",
                      title: "New Product Launch in Agricultural Segment",
                      category: "Products",
                    },
                  ].map((item, i) => (
                    <div key={i} className="pb-6 border-b border-gray-100 last:border-0">
                      <div className="text-xs text-gray-500 mb-2">{item.date}</div>
                      <div className="text-xs uppercase tracking-wider text-jost-orange font-bold mb-2">
                        {item.category}
                      </div>
                      <div className="font-semibold text-gray-900 hover:text-jost-blue transition-colors cursor-pointer">
                        {item.title}
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-6 bg-jost-orange hover:bg-jost-orange/90 text-white font-bold">
                  Read All News
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Corporate Governance */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <img
                  src="/diverse-team-collaboration.png"
                  alt="Corporate Governance"
                  className="w-full h-auto rounded-lg shadow-xl"
                />
              </div>
              <div>
                <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
                  Corporate Governance
                </span>
                <h2 className="font-bold text-jost-blue mb-6 text-4xl">Commitment to Excellence</h2>
                <div className="space-y-6 text-gray-700 leading-relaxed text-base">
                  <p>
                    JOST is committed to the highest standards of corporate governance, transparency, and compliance. We
                    adhere to the German Corporate Governance Code and maintain robust oversight structures.
                  </p>
                  <p>
                    Our Executive and Supervisory Boards work together to ensure strategic direction, risk management,
                    and value creation for all stakeholders while maintaining ethical business practices.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/executive-board"
                    className="px-6 py-3 bg-jost-blue hover:bg-jost-blue/90 text-white font-bold rounded transition-all text-sm"
                  >
                    Executive Board
                  </Link>
                  <Link
                    href="/supervisory-board"
                    className="px-6 py-3 border-2 border-jost-blue text-jost-blue hover:bg-jost-blue hover:text-white font-bold rounded transition-all text-sm"
                  >
                    Supervisory Board
                  </Link>
                  <Link
                    href="/compliance"
                    className="px-6 py-3 border-2 border-jost-blue text-jost-blue hover:bg-jost-blue hover:text-white font-bold rounded transition-all text-sm"
                  >
                    Compliance
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact IR - CTA Section */}
        <section id="contact-ir" className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              {/* Header */}
              <div className="text-center mb-16">
                <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
                  Get in Touch
                </span>
                <h2 className="font-bold text-jost-blue mb-6 text-4xl">Connect with Investor Relations</h2>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  Our dedicated IR team is here to answer your questions and provide the information you need.
                </p>
              </div>

              {/* Main Content Grid */}
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                {/* Left - Image */}
                <div className="relative">
                  <div className="relative mx-auto lg:mx-0 max-w-md">
                    {/* Decorative background element */}
                    <div className="absolute -top-4 -left-4 w-full h-full bg-jost-blue/10 rounded-2xl"></div>
                    <div className="absolute -bottom-4 -right-4 w-full h-full bg-jost-orange/10 rounded-2xl"></div>
                    {/* Main image */}
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src="/images/image.png"
                        alt="Romy Acosta - Head of Investor Relations"
                        className="w-full h-auto object-cover min-h-[400px] md:min-h-[480px]"
                      />
                    </div>
                  </div>
                </div>

                {/* Right - Contact Details */}
                <div className="text-center lg:text-left">
                  <h3 className="text-3xl font-bold text-jost-blue mb-2">Romy Acosta</h3>
                  <p className="text-gray-600 text-lg mb-8">Head of Investor Relations</p>

                  {/* Contact Info Cards */}
                  <div className="space-y-2.5 mb-5">
                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group py-2.5">
                      <div className="w-12 h-12 bg-jost-blue/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-jost-blue font-bold">T</span>
                      </div>
                      <a
                        href="tel:+496102295379"
                        className="text-gray-700 group-hover:text-jost-blue transition-colors font-medium"
                      >
                        + 49 6102 295-379
                      </a>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group py-2.5">
                      <div className="w-12 h-12 bg-jost-blue/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-jost-blue font-bold">F</span>
                      </div>
                      <span className="text-gray-700 font-medium">+ 49 6102 295-661</span>
                    </div>

                    <div className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group py-2.5 gap-4">
                      <div className="w-12 h-12 bg-jost-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-jost-orange font-bold">@</span>
                      </div>
                      <a
                        href="mailto:romy.acosta@jost-world.com"
                        className="text-gray-700 group-hover:text-jost-orange transition-colors font-medium"
                      >
                        romy.acosta@jost-world.com
                      </a>
                    </div>
                  </div>

                  {/* Major Holdings Section */}
                  <div className="p-6 border-2 border-dashed border-gray-200 rounded-xl mb-10 py-3.5">
                    <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-2">
                      Notifications of Major Holdings
                    </p>
                    <a
                      href="mailto:ir@jost-world.com"
                      className="text-xl font-bold text-jost-blue hover:text-jost-orange transition-colors"
                    >
                      ir@jost-world.com
                    </a>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                    <Button
                      asChild
                      className="bg-jost-blue hover:bg-jost-blue/90 text-white font-bold rounded-lg transition-all flex items-center gap-2 px-6 py-3 text-base"
                    >
                      <a href="mailto:romy.acosta@jost-world.com">
                        Contact IR Team <ArrowRight className="w-5 h-5" />
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="px-6 py-3 border-2 border-jost-blue text-jost-blue hover:bg-jost-blue hover:text-white font-bold rounded-lg transition-all text-base bg-transparent"
                    >
                      <a href="#financial-reports">Download Reports</a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}

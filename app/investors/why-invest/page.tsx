import Link from "next/link"
import Image from "next/image"
import { Target, Globe, Award, Users, Zap, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function WhyInvestPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-[60px]">
        {/* Hero Banner with Background Image */}
        <section className="relative h-[500px] md:h-[600px] overflow-hidden">
          <Image src="/images/image.png" alt="JOST Transportation Innovation" fill className="object-cover" />
          <div className="absolute inset-0 bg-jost-blue/75" />

          {/* Text Content Overlay */}
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-4xl text-white leading-tight">
                Why Invest in JOST
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl max-w-3xl leading-relaxed text-white/95">
                JOST will continue to deliver sustainable growth and innovation in commercial vehicle technology,
                expanding in areas where we have competitive strengths, and providing a compelling investment case for
                our shareholders, now and into the future.
              </p>
            </div>
          </div>
        </section>

        {/* Breadcrumb Navigation */}
        <section className="bg-gray-100 border-b border-gray-200">
          <div className="container mx-auto px-6 py-4">
            <nav className="flex items-center gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-jost-blue hover:underline">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/investors" className="hover:text-jost-blue hover:underline">
                Investors
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-jost-blue font-medium">Why Invest in JOST</span>
            </nav>
          </div>
        </section>

        {/* Three Feature Cards */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Strategy Card */}
              <Link
                href="/investors/why-invest/strategy"
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 h-[400px]"
              >
                <Image
                  src="/jost-engineer-working-on-advanced-coupling-technol.jpg"
                  alt="JOST Engineering Strategy"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jost-blue/85 via-jost-blue/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-3xl font-bold mb-4">Our Strategy</h3>
                  <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white">
                    Learn more about strategy
                  </Button>
                </div>
              </Link>

              {/* Financial Performance Card */}
              <Link
                href="/investors/why-invest/financial-indicators"
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 h-[400px]"
              >
                <Image
                  src="/modern-city-skyline-business-district-financial-gr.jpg"
                  alt="JOST Financial Growth"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jost-blue/85 via-jost-blue/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-3xl font-bold mb-4">Strong Performance</h3>
                  <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white">
                    Financial Indicators 2024
                  </Button>
                </div>
              </Link>

              {/* Sustainability Card */}
              <Link
                href="/sustainability"
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 h-[400px]"
              >
                <Image
                  src="/sustainable-technology-green-innovation-renewable-.jpg"
                  alt="JOST Sustainability"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jost-blue/85 via-jost-blue/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-3xl font-bold mb-4">Sustainability Leadership</h3>
                  <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white">
                    Sustainability Strategy 2024
                  </Button>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* You Can Be Sure of JOST */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-6 text-center text-jost-blue">You Can Be Sure of JOST</h2>
            <p className="text-center text-gray-600 mb-12 text-xl max-w-3xl mx-auto">
              Growing value through a diversified portfolio
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Transport Systems */}
              <div className="group bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-jost-blue hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-4">
                  <Image
                    src="/truck-coupling-system.jpg"
                    alt="Transport Systems"
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-jost-blue">Transport Systems</h3>
                <p className="text-gray-600 leading-relaxed">
                  Fifth wheels, landing gears, and kingpins for commercial vehicles. Global market leader in truck and
                  trailer components.
                </p>
              </div>

              {/* Agriculture */}
              <div className="group bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-jost-blue hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-4">
                  <Image
                    src="/agricultural-equipment-tractor-technology.jpg"
                    alt="Agriculture Equipment"
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-jost-blue">Agriculture</h3>
                <p className="text-gray-600 leading-relaxed">
                  Bale wrappers, trailers, and hitching systems for agricultural machinery. Innovation-driven solutions
                  for modern farming.
                </p>
              </div>

              {/* Hydraulics */}
              <div className="group bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-jost-blue hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-4">
                  <Image
                    src="/hydraulic-systems-industrial-technology.jpg"
                    alt="Hydraulics"
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-jost-blue">Hydraulics</h3>
                <p className="text-gray-600 leading-relaxed">
                  Hydraulic cylinders and systems for commercial vehicles. Precision-engineered solutions for demanding
                  applications.
                </p>
              </div>

              {/* Digital Solutions */}
              <div className="group bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-jost-blue hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-jost-blue" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-jost-blue">Digital Solutions</h3>
                <p className="text-gray-600 leading-relaxed">
                  Connected vehicle systems, telematics, and IoT solutions. Driving the digital transformation of
                  commercial transport.
                </p>
              </div>

              {/* Aftermarket */}
              <div className="group bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-jost-blue hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-4">
                  <Target className="w-8 h-8 text-jost-blue" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-jost-blue">Aftermarket Services</h3>
                <p className="text-gray-600 leading-relaxed">
                  Spare parts, maintenance, and service solutions. Ensuring customer success throughout product
                  lifecycle.
                </p>
              </div>

              {/* Manufacturing Excellence */}
              <div className="group bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-jost-blue hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-4">
                  <Image
                    src="/jost-manufacturing-facility-advanced-production-te.jpg"
                    alt="Manufacturing"
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-jost-blue">Manufacturing</h3>
                <p className="text-gray-600 leading-relaxed">
                  Global production network with 40+ facilities. Lean manufacturing and quality excellence across all
                  locations.
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link
                href="/investors/results-and-reporting"
                className="text-jost-blue hover:text-jost-orange font-semibold inline-flex items-center gap-2"
              >
                How to model JOST <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Strategic Strengths */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center text-jost-blue">Our Strategic Strengths</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-jost-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Market Leadership</h3>
                <p className="text-gray-600 leading-relaxed">
                  #1 position in fifth wheels and landing gears globally, with over 25% market share in key segments
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-orange/10 rounded-full flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-jost-orange" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Innovation Focus</h3>
                <p className="text-gray-600 leading-relaxed">
                  5% of revenue invested in R&D, delivering cutting-edge solutions and digital transformation
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-green/10 rounded-full flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8 text-jost-green" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Global Presence</h3>
                <p className="text-gray-600 leading-relaxed">
                  Operations in over 50 countries with 40+ manufacturing and distribution facilities worldwide
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-cyan/10 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-jost-cyan" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Customer Focus</h3>
                <p className="text-gray-600 leading-relaxed">
                  Long-term partnerships with all major OEMs and fleet operators, delivering exceptional service
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Financial Performance */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center text-jost-blue">Robust Financial Performance</h2>
            <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="text-5xl font-bold text-jost-blue mb-2">€1.2B</div>
                <div className="text-gray-600 font-medium">Revenue 2023</div>
                <div className="text-jost-green text-sm mt-1">+12% YoY</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-jost-blue mb-2">15.2%</div>
                <div className="text-gray-600 font-medium">EBIT Margin</div>
                <div className="text-jost-green text-sm mt-1">+180 bps</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-jost-blue mb-2">22%</div>
                <div className="text-gray-600 font-medium">ROCE</div>
                <div className="text-jost-green text-sm mt-1">Industry leading</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-jost-blue mb-2">€3.50</div>
                <div className="text-gray-600 font-medium">Dividend per share</div>
                <div className="text-jost-green text-sm mt-1">40% payout ratio</div>
              </div>
            </div>
          </div>
        </section>

        {/* Sustainability Commitment */}
        <section className="py-20 bg-jost-blue text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">Our Sustainability Commitment</h2>
              <p className="text-xl mb-8 opacity-95">
                JOST is committed to reducing our environmental impact while driving innovation in sustainable transport
                solutions
              </p>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-5xl font-bold mb-2">-30%</div>
                  <div className="text-lg">CO₂ emissions by 2030</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">100%</div>
                  <div className="text-lg">Renewable energy by 2035</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2">Net Zero</div>
                  <div className="text-lg">Target by 2050</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Value-Led Capital Allocation */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-4 text-center text-jost-blue">
              Value-Led Approach to Capital Allocation
            </h2>
            <p className="text-center text-gray-600 mb-12 text-lg">
              Balanced framework delivering sustainable growth and shareholder returns
            </p>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-jost-blue">
                  <div className="text-4xl font-bold text-jost-blue mb-3">40-45%</div>
                  <h3 className="text-xl font-bold mb-3 text-jost-blue">Growth Investment</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Organic growth initiatives</li>
                    <li>• Strategic acquisitions</li>
                    <li>• R&D and innovation</li>
                    <li>• Digital transformation</li>
                  </ul>
                </div>

                <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-jost-blue">
                  <div className="text-4xl font-bold text-jost-blue mb-3">30-40%</div>
                  <h3 className="text-xl font-bold mb-3 text-jost-blue">Shareholder Returns</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Progressive dividend policy</li>
                    <li>• Share buyback programs</li>
                    <li>• Sustainable payout ratio</li>
                    <li>• Value creation focus</li>
                  </ul>
                </div>

                <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-jost-blue">
                  <div className="text-4xl font-bold text-jost-blue mb-3">20-35%</div>
                  <h3 className="text-xl font-bold mb-3 text-jost-blue">Balance Sheet</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Maintain investment grade</li>
                    <li>• Financial flexibility</li>
                    <li>• Debt reduction priorities</li>
                    <li>• Strong liquidity position</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dividend Information */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12 text-center text-jost-blue">Attractive Dividend Returns</h2>

            <div className="max-w-4xl mx-auto bg-gray-50 p-12 rounded-lg">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-jost-blue">Dividend Policy</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    JOST maintains a progressive dividend policy, aiming for a payout ratio of 40-50% of adjusted net
                    income, balancing attractive returns with growth investment needs.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl font-bold text-jost-blue">€3.50</div>
                      <div className="text-gray-600">Dividend per share 2023</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-3xl font-bold text-jost-blue">5.2%</div>
                      <div className="text-gray-600">Dividend yield</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-6 text-jost-blue">Dividend Resources</h3>
                  <div className="space-y-4">
                    <Link
                      href="/investors/dividend-timetable"
                      className="block p-4 bg-white rounded-lg hover:shadow-md transition-shadow border border-gray-200"
                    >
                      <div className="font-semibold text-jost-blue mb-1">Dividend Timetable</div>
                      <div className="text-sm text-gray-600">Key dates for dividend payments</div>
                    </Link>
                    <Link
                      href="/investors/dividend-announcements"
                      className="block p-4 bg-white rounded-lg hover:shadow-md transition-shadow border border-gray-200"
                    >
                      <div className="font-semibold text-jost-blue mb-1">Dividend Announcements</div>
                      <div className="text-sm text-gray-600">Latest dividend declarations</div>
                    </Link>
                    <Link
                      href="/investors/dividend-calculator"
                      className="block p-4 bg-white rounded-lg hover:shadow-md transition-shadow border border-gray-200"
                    >
                      <div className="font-semibold text-jost-blue mb-1">Dividend Calculator</div>
                      <div className="text-sm text-gray-600">Estimate your dividend returns</div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 bg-gray-50 border-t border-gray-200">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-4 text-jost-blue">Questions About Investing in JOST?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Our Investor Relations team is here to help you understand our investment case
            </p>
            <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white text-lg px-8 py-6">
              Contact Investor Relations
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

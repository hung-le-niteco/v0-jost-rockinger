import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Target, TrendingUp, Globe, Award, Lightbulb, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function StrategyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-[60px]">
        {/* Hero Banner with Background Image */}
        <section className="relative h-[400px] md:h-[500px] overflow-hidden">
          <Image
            src="/jost-engineer-working-on-advanced-coupling-technol.jpg"
            alt="JOST Strategy"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-jost-blue/80" />

          {/* Text Content Overlay */}
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 max-w-3xl text-white leading-tight">
                Our Strategy
              </h1>
              <p className="text-xl md:text-2xl max-w-2xl text-white/95">
                JOST's strategy is to deliver sustainable growth and innovation in commercial vehicle technology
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
              <Link href="/investors/why-invest" className="hover:text-jost-blue hover:underline">
                Why Invest
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-jost-blue font-medium">Strategy</span>
            </nav>
          </div>
        </section>

        {/* Strategy Overview */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 max-w-5xl">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              As we navigate the transformation of the commercial vehicle industry through the next decade, we will
              leverage our engineering excellence, global footprint, and deep customer relationships to be the partner
              that OEMs and fleet operators choose. We are positioning JOST to become the investment case and partner of
              choice through the industry's electrification and digitalization transition.
            </p>

            <div className="mt-12 bg-gradient-to-br from-jost-blue via-jost-blue to-jost-blue/90 rounded-2xl p-8 md:p-10 text-white relative overflow-hidden group">
              {/* Decorative Background Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 group-hover:scale-110 transition-transform duration-700" />

              <div className="relative z-10">
                {/* Section Title with Highlight */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-jost-orange rounded-xl flex items-center justify-center shadow-lg">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold">Our Mission & Ambition</h3>
                </div>

                <div className="space-y-6">
                  {/* Mission Text */}
                  <div className="flex items-start gap-4">
                    
                    <div>
                      
                      <p className="text-white/90 leading-relaxed text-xl">
                        JOST's purpose is to connect people and goods safely and efficiently, by delivering innovative
                        solutions that make transportation more reliable, sustainable, and productive.
                      </p>
                    </div>
                  </div>

                  {/* Ambition Text */}
                  
                </div>

                {/* Highlighted Key Statement */}
                <div className="mt-8 pt-6 border-t border-white/20">
                  <p className="text-white/95 text-center text-lg font-medium italic">
                    "Connecting the world's commercial vehicles — safely, efficiently, and sustainably."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Quote */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto grid md:grid-cols-[300px_1fr] gap-8 items-center">
              <div className="relative h-[300px] rounded-lg overflow-hidden">
                <Image
                  src="/images/joachim-duerr-mit-rapport-bg.webp"
                  alt="Joachim Dürr, CEO"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <blockquote className="text-2xl md:text-3xl text-gray-800 leading-relaxed mb-6 italic">
                  "We are growing profitability and market share, while positioning JOST to lead through the
                  electrification transition. We are investing in digital solutions and sustainable technologies to
                  ensure JOST remains the partner of choice for commercial vehicle manufacturers worldwide."
                </blockquote>
                <p className="text-gray-600 font-medium">Joachim Dürr, Chief Executive Officer</p>
              </div>
            </div>
          </div>
        </section>

        {/* Strategic Pillars */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-jost-blue">
              We will deliver sustainable growth through:
            </h2>
            <p className="text-center text-gray-600 mb-12 text-lg max-w-3xl mx-auto">
              Our strategy focuses on three key pillars that leverage our competitive strengths and position us for
              long-term success
            </p>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Pillar 1: Market Leadership */}
              <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <Image
                    src="/commercial-truck-fifth-wheel-coupling-system.jpg"
                    alt="Market Leadership"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-4 text-jost-blue">Strengthening Market Leadership</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    We are reinforcing our #1 global position in fifth wheels and landing gears by expanding in
                    high-growth markets and deepening relationships with major OEMs. We aim to grow market share by 2-3%
                    annually through 2030, driven by superior product quality and service excellence.
                  </p>
                  <Link
                    href="/investors/why-invest/financial-indicators"
                    className="text-jost-blue hover:text-jost-orange font-semibold inline-flex items-center gap-2"
                  >
                    View financial performance <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Pillar 2: Innovation & Digital */}
              <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48 bg-gradient-to-br from-jost-cyan to-jost-blue flex items-center justify-center">
                  <Lightbulb className="w-20 h-20 text-white" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-4 text-jost-blue">Accelerating Innovation & Digitalization</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    We are investing 5% of revenue in R&D to develop next-generation products including electric vehicle
                    systems, connected solutions, and telematics platforms. Our digital transformation aims to deliver
                    predictive maintenance and fleet optimization solutions that create new revenue streams.
                  </p>
                  <Link
                    href="/sustainability"
                    className="text-jost-blue hover:text-jost-orange font-semibold inline-flex items-center gap-2"
                  >
                    Learn about innovation <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Pillar 3: Operational Excellence */}
              <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <Image
                    src="/jost-manufacturing-facility-advanced-production-te.jpg"
                    alt="Operational Excellence"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-4 text-jost-blue">Driving Operational Excellence</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    We are optimizing our global manufacturing footprint and implementing lean principles across all
                    facilities to achieve best-in-class cost structures. We target 100+ basis points of EBIT margin
                    improvement annually through operational efficiency and economies of scale.
                  </p>
                  <Link
                    href="/about-us"
                    className="text-jost-blue hover:text-jost-orange font-semibold inline-flex items-center gap-2"
                  >
                    Our global operations <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Strategic Priorities */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-jost-blue">
              Our Strategic Priorities
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-jost-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Customer-Centric Innovation</h3>
                <p className="text-gray-600 leading-relaxed">
                  Developing solutions that address real customer pain points in safety, efficiency, and total cost of
                  ownership
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-jost-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Profitable Growth</h3>
                <p className="text-gray-600 leading-relaxed">
                  Targeting 5-7% organic revenue growth with EBIT margins of 15%+ through disciplined execution
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8 text-jost-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Geographic Expansion</h3>
                <p className="text-gray-600 leading-relaxed">
                  Accelerating growth in Asia-Pacific and emerging markets while strengthening our European and North
                  American presence
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-jost-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Quality Leadership</h3>
                <p className="text-gray-600 leading-relaxed">
                  Maintaining zero-defect quality standards and industry-leading warranty performance across all product
                  lines
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-6">
                  <Lightbulb className="w-8 h-8 text-jost-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Sustainability Focus</h3>
                <p className="text-gray-600 leading-relaxed">
                  Achieving net-zero emissions by 2050 while developing products that help customers reduce their carbon
                  footprint
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-jost-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-jost-blue">Talent Development</h3>
                <p className="text-gray-600 leading-relaxed">
                  Building a diverse, engaged workforce with the skills needed for digital transformation and innovation
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Strategic Targets */}
        <section className="py-20 bg-jost-blue text-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Strategic Targets Through 2030</h2>
            <p className="text-center text-xl mb-12 opacity-90 max-w-3xl mx-auto">
              Ambitious yet achievable targets that will deliver sustained value for our shareholders
            </p>

            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold mb-3">5-7%</div>
                <div className="text-lg opacity-90">Annual Revenue Growth</div>
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold mb-3">15%+</div>
                <div className="text-lg opacity-90">EBIT Margin Target</div>
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold mb-3">25%+</div>
                <div className="text-lg opacity-90">Return on Capital</div>
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold mb-3">40%</div>
                <div className="text-lg opacity-90">Dividend Payout Ratio</div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white text-lg px-8 py-6">
                <Link href="/investors/why-invest/financial-indicators">View Financial Indicators</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Related Content */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-8 text-center text-jost-blue">You may also be interested in</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Link
                href="/investors/why-invest/financial-indicators"
                className="group border-2 border-gray-200 rounded-lg p-6 hover:border-jost-blue hover:shadow-lg transition-all"
              >
                <h3 className="text-xl font-bold mb-2 text-jost-blue group-hover:text-jost-orange">
                  Financial Indicators
                </h3>
                <p className="text-gray-600 mb-4">Review our financial performance and key metrics</p>
                <span className="text-jost-blue group-hover:text-jost-orange font-semibold inline-flex items-center gap-2">
                  Read more <ChevronRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                href="/sustainability"
                className="group border-2 border-gray-200 rounded-lg p-6 hover:border-jost-blue hover:shadow-lg transition-all"
              >
                <h3 className="text-xl font-bold mb-2 text-jost-blue group-hover:text-jost-orange">Sustainability</h3>
                <p className="text-gray-600 mb-4">Learn about our sustainability commitments and progress</p>
                <span className="text-jost-blue group-hover:text-jost-orange font-semibold inline-flex items-center gap-2">
                  Read more <ChevronRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                href="/investors/why-invest"
                className="group border-2 border-gray-200 rounded-lg p-6 hover:border-jost-blue hover:shadow-lg transition-all"
              >
                <h3 className="text-xl font-bold mb-2 text-jost-blue group-hover:text-jost-orange">
                  Why Invest in JOST
                </h3>
                <p className="text-gray-600 mb-4">Discover the investment case for JOST</p>
                <span className="text-jost-blue group-hover:text-jost-orange font-semibold inline-flex items-center gap-2">
                  Read more <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

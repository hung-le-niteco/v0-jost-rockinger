"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Breadcrumb from "@/components/breadcrumb"
import { ArrowRight, Leaf, Globe, Users, TrendingUp, Award, Shield } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

export default function AboutUsPage() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  const [visibleMilestones, setVisibleMilestones] = useState<number[]>([])
  const timelineRef = useRef<HTMLDivElement>(null)
  const milestoneRefs = useRef<(HTMLDivElement | null)[]>([])

  const milestones = [
    {
      year: "1952",
      title: "Foundation of JOST-Werke",
      description:
        "Heinrich Jost founded JOST-Werke in Neu-Isenburg near Frankfurt, Germany. The company began manufacturing tarpaulin fasteners and trailer couplings, establishing the foundation for what would become a global leader in commercial vehicle components.",
    },
    {
      year: "1956",
      title: "Ball Bearing Turntable Innovation",
      description:
        "JOST developed and patented the revolutionary ball bearing turntable for fifth wheel coupling technology, setting a new industry standard for safety and reliability in semi-trailer connections.",
    },
    {
      year: "1960s",
      title: "Product Portfolio Expansion",
      description:
        "Rapid expansion of product range to include landing gears, king pins, and container locking systems. JOST established itself as a comprehensive systems supplier for the commercial vehicle industry.",
    },
    {
      year: "1970s",
      title: "European Market Leadership",
      description:
        "Establishment of production facilities across Western Europe. JOST became the market leader in fifth wheel couplings and landing gear systems in Europe, with expansion into Scandinavia and Southern Europe.",
    },
    {
      year: "1980s",
      title: "Global Expansion Begins",
      description:
        "Entry into North American markets with production facilities in the USA. JOST began serving major truck manufacturers and fleets worldwide, establishing a truly international presence.",
    },
    {
      year: "1990",
      title: "Acquisition of ROCKINGER",
      description:
        "Strategic acquisition of ROCKINGER, the renowned German manufacturer of agricultural machinery and truck equipment, significantly expanding JOST's product portfolio and market presence.",
    },
    {
      year: "1998",
      title: "Asian Market Entry",
      description:
        "Establishment of production facilities in China to serve the rapidly growing Asian commercial vehicle market. This marked the beginning of JOST's strong presence in the Asia-Pacific region.",
    },
    {
      year: "2000s",
      title: "Consolidation and Growth",
      description:
        "Acquisition of complementary brands including TRIDEC (2007) and expansion into South American markets. JOST strengthened its position as the world's leading manufacturer of vehicle couplings.",
    },
    {
      year: "2017",
      title: "IPO on Frankfurt Stock Exchange",
      description:
        "JOST Werke AG successfully listed on the Frankfurt Stock Exchange (Prime Standard), marking a new chapter in the company's growth story and providing capital for further expansion.",
    },
    {
      year: "2019",
      title: "Quicke Acquisition",
      description:
        "Acquisition of Quicke, the Swedish manufacturer of front loaders for agricultural tractors, expanding JOST's presence in the agricultural equipment sector.",
    },
    {
      year: "2022",
      title: "70th Anniversary",
      description:
        "JOST celebrated 70 years of innovation and excellence, employing over 6,000 people worldwide across 50+ locations on six continents.",
    },
    {
      year: "2025",
      title: "Hyva Integration",
      description:
        "Landmark acquisition of Hyva, a global leader in hydraulic lifting and loading solutions. This strategic move doubled JOST's size and expanded capabilities into truck-mounted cranes, tipping systems, and waste collection equipment.",
    },
  ]

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    milestoneRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleMilestones((prev) => {
                  if (!prev.includes(index)) {
                    return [...prev, index]
                  }
                  return prev
                })
              }
            })
          },
          { threshold: 0.3, rootMargin: "0px 0px -100px 0px" },
        )
        observer.observe(ref)
        observers.push(observer)
      }
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  return (
    <main className="min-h-screen bg-white font-sans">
      <Header />

      <div className="pt-[60px]">
        <section className="relative h-[90vh] min-h-[700px] flex items-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <img
              src="/blue-jost-truck-with-crane.jpg"
              alt="JOST Global Operations"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl">
              <div className="inline-block mb-6 px-4 py-2 border border-blue-400/30 rounded-full bg-blue-900/30 backdrop-blur-sm">
                <span className="text-blue-400 font-bold tracking-widest text-xs uppercase">Since 1952</span>
              </div>
              <h1 className="font-bold text-white leading-tight mb-6 text-5xl">
                World Leader in <br />
                <span className="text-blue-400">Safety-Critical Systems</span>
              </h1>
              <p className="text-white/90 leading-relaxed mb-8 max-w-2xl text-lg">
                Connecting commercial vehicles worldwide with innovative coupling technology, reliable components, and
                uncompromising quality.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  href="#company-overview"
                  className="bg-jost-orange hover:bg-jost-orange/90 text-white font-bold rounded transition-all duration-300 flex items-center gap-2 text-sm px-4 py-2"
                >
                  Discover Our Story <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="#global-presence"
                  className="px-8 border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold rounded transition-all duration-300 text-sm py-2.5"
                >
                  Global Presence
                </Link>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/20">
                {[
                  { value: "7,500+", label: "Employees" },
                  { value: "35+", label: "Countries" },
                  { value: "6", label: "Continents" },
                  { value: "70+", label: "Years" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="font-bold text-blue-400 mb-1 text-3xl">{stat.value}</div>
                    <div className="text-white/70 uppercase tracking-wider text-base">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Breadcrumb />

        <section id="company-overview" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="font-bold tracking-widest text-sm uppercase block mb-4 text-jost-blue">
                  Company Overview
                </span>
                <h2 className="font-bold text-jost-blue leading-tight mb-6 text-4xl">
                  The Hidden Champion of Commercial Vehicles
                </h2>
                <div className="h-1 w-24 bg-jost-orange mb-8"></div>
                <div className="space-y-6 text-gray-700 leading-relaxed text-base">
                  <p>
                    JOST is a world-leading producer and supplier of safety-critical systems for the commercial vehicle
                    industry. Under the umbrella brand of JOST, our comprehensive range of products is categorized into
                    systems for On-Highway transport and Off-Highway applications in agriculture and construction.
                  </p>
                  <p>
                    From fifth wheel couplings and landing gears to ball bearing turntables, king pins, and container
                    locks, our components form the backbone of global logistics. We manufacture the essential
                    connections that keep the world moving.
                  </p>
                  <p>
                    Since 2025, Hyva complements our portfolio with globally recognized transport solutions, including
                    front-end tipping cylinders, truck-mounted cranes, and waste handling solutions used across highway
                    transport, agriculture, construction, mining, and environmental services.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <img
                      src="/industrial-truck-equipment.jpg"
                      alt="JOST Equipment"
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                    <img
                      src="/industrial-truck-parts-and-components.jpg"
                      alt="Components"
                      className="w-full h-48 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                  <div className="space-y-4 pt-12">
                    <img
                      src="/blue-jost-truck-with-crane.jpg"
                      alt="JOST Truck"
                      className="w-full h-48 object-cover rounded-lg shadow-lg"
                    />
                    <img
                      src="/business-meeting-corporate-office.jpg"
                      alt="Team"
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="philosophy" className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
                Our Philosophy
              </span>
              <h2 className="font-bold text-jost-blue mb-6 text-4xl">Built on Excellence, Driven by Responsibility</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                Since 1952, our success has been built on flexibility, technical know-how, entrepreneurial action, and a
                close relationship with our employees. These principles guide everything we do.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: Shield,
                  title: "Quality & Reliability",
                  desc: "We deliver defect-free, reasonably priced products and services worldwide. Our customers demand excellence, and we meet that standard every single day.",
                },
                {
                  icon: Award,
                  title: "Innovation & Excellence",
                  desc: "Recognized for our commitment to innovation and excellence, we continuously strive to improve and lead the industry.",
                },
                {
                  icon: Leaf,
                  title: "Environmental Responsibility",
                  desc: "We give special attention to the protection and preservation of the environment, reducing waste and emissions while saving resources.",
                },
                {
                  icon: Users,
                  title: "Customer Focus",
                  desc: "We respond with commitment and flexibility to customer requirements, meeting the exacting demands of end users and vehicle manufacturers.",
                },
                {
                  icon: TrendingUp,
                  title: "Growth & Development",
                  desc: "We maintain our position as world market leader through growth, innovation, and continuous upgrading of skills and personal development.",
                },
                {
                  icon: Globe,
                  title: "Legal & Ethical Standards",
                  desc: "Our activities harmonize with legal and ethical standards. We take economic, social, and ecological responsibility seriously.",
                },
              ].map((item, i) => (
                <div key={i} className="p-8 bg-gray-50 rounded-lg hover:bg-blue-50 transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-full bg-jost-orange/10 flex items-center justify-center text-jost-orange mb-6 group-hover:bg-jost-orange group-hover:text-white transition-all">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-jost-blue mb-3">{item.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="global-presence" className="py-24 bg-gradient-to-br from-jost-blue to-blue-900 text-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-blue-300 font-bold tracking-widest text-sm uppercase block mb-4">
                  Global Presence
                </span>
                <h2 className="font-bold mb-6 text-4xl">Operations Across Six Continents</h2>
                <div className="space-y-6 text-white/90 leading-relaxed text-base">
                  <p>
                    JOST currently employs over 7,500 staff worldwide and maintains sales and production sites in more
                    than 35 countries. Our global footprint ensures we can serve customers locally while thinking
                    globally.
                  </p>
                  <p>
                    From our headquarters in Germany to manufacturing facilities across Europe, North America, South
                    America, Asia, Africa, and Australia, we are positioned to support the commercial vehicle industry
                    wherever it operates.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 py-6">
                    <div className="font-bold text-blue-300 mb-2 text-3xl">35+</div>
                    <div className="text-white/80 uppercase tracking-wider text-xs">Countries with Operations</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                    <div className="font-bold text-blue-300 mb-2 text-3xl">7,500+</div>
                    <div className="text-white/80 uppercase tracking-wider text-xs">Employees Worldwide</div>
                  </div>
                </div>
                <div className="mt-8">
                  <Link
                    href="/locations"
                    className="inline-block border-2 border-white px-8 py-3 hover:bg-white hover:text-jost-blue transition-all font-bold uppercase tracking-wider text-xs"
                  >
                    View All Locations
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/diverse-team-collaboration.png"
                  alt="Global Team"
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* History Section with Interactive Timeline */}
        <section id="history" className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
                Our History
              </span>
              <h2 className="text-4xl font-bold text-jost-blue mb-6 md:text-4xl">Seven Decades of Innovation</h2>
              <p className="text-gray-600 text-base">
                From a small workshop in Neu-Isenburg to a global industry leader, explore the key milestones that
                shaped JOST&apos;s journey
              </p>
            </div>

            {/* Timeline */}
            <div className="relative max-w-5xl mx-auto">
              {/* Vertical Line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-jost-blue/20 transform -translate-x-1/2" />

              {/* Timeline Items */}
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    ref={(el) => (milestoneRefs.current[index] = el)}
                    className={`relative transition-all duration-700 ease-out ${
                      visibleMilestones.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                  >
                    <div
                      className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                    >
                      {/* Year Badge */}
                      <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                        <div className="inline-block">
                          <span className="font-bold text-jost-blue text-4xl">{milestone.year}</span>
                        </div>
                      </div>

                      {/* Timeline Dot */}
                      <div className="relative flex-shrink-0 z-10">
                        <div className="w-5 h-5 rounded-full bg-jost-orange ring-8 ring-white shadow-lg animate-pulse" />
                      </div>

                      {/* Content Card */}
                      <div className={`flex-1 ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1">
                          <h4 className="font-bold text-jost-blue mb-2 text-lg">{milestone.title}</h4>
                          <p className="text-gray-600 leading-relaxed text-sm">{milestone.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <img
                  src="/business-meeting-corporate-office.jpg"
                  alt="Leadership Team"
                  className="w-full h-auto rounded-lg shadow-xl"
                />
              </div>
              <div>
                <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
                  Leadership
                </span>
                <h2 className="font-bold text-jost-blue mb-6 text-4xl">Guided by Experience, Driven by Vision</h2>
                <div className="space-y-6 text-gray-700 leading-relaxed text-base">
                  <p>
                    Our Executive and Supervisory Boards bring decades of industry expertise, strategic vision, and
                    unwavering commitment to excellence. Together, they guide JOST through an ever-changing global
                    landscape.
                  </p>
                  <p>
                    With deep roots in the commercial vehicle industry and a forward-thinking approach to innovation and
                    sustainability, our leadership team ensures JOST continues to set the standard for quality and
                    reliability worldwide.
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
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-r from-jost-blue to-blue-900 text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-bold mb-6 text-4xl">Join Us in Shaping the Future of Transport</h2>
              <p className="mb-6 text-lg font-normal">
                Whether you're a potential partner, supplier, or future team member, we invite you to be part of our
                journey. Together, we can build the next generation of commercial vehicle solutions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/careers"
                  className="bg-jost-orange hover:bg-jost-orange/90 text-white font-bold rounded transition-all flex items-center gap-2 px-6 py-2.5 text-base"
                >
                  Explore Careers <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/suppliers-corner"
                  className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-jost-blue font-bold rounded transition-all text-base"
                >
                  Become a Supplier
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-jost-blue font-bold rounded transition-all text-base"
                >
                  Contact Us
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

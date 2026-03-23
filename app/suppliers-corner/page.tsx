import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import {
  FileText,
  Shield,
  Award,
  Users,
  Handshake,
  ArrowRight,
  Download,
  Search,
  ClipboardCheck,
  FolderCheck,
  CheckCircle,
  DollarSign,
  Monitor,
  GraduationCap,
  Package,
  BarChart3,
  Star,
} from "lucide-react"
import Link from "next/link"

// Helper function for gradient colors
const getGradientColor = (index: number): string => {
  const colors = [
    "#f87171", // red-400
    "#fb923c", // orange-400
    "#facc15", // yellow-400
    "#a3e635", // lime-400
    "#22c55e", // green-500
    "#2dd4bf", // teal-400
    "#a78bfa", // purple-400
    "#60a5fa", // blue-400
    "#94a3b8", // slate-400
    "#06b6d4", // cyan-500
  ]
  return colors[index] || colors[colors.length - 1]
}

export const metadata: Metadata = {
  title: "Suppliers' Corner - JOST",
  description: "Essential resources and information for JOST suppliers - from registration to collaboration",
}

export default function SuppliersCornerPage() {
  const supplierSteps = [
    {
      number: 1,
      title: "Initial Inquiry",
      description: "Submit your interest through our supplier registration form with company details and capabilities.",
      ringColor: "border-red-400",
      bgColor: "bg-red-400",
      textColor: "text-red-500",
      icon: Search,
      image: "/truck-driver-with-tablet-technology.jpg",
    },
    {
      number: 2,
      title: "Pre-Qualification",
      description: "Complete preliminary assessment of your business profile, capacity, and compliance status.",
      ringColor: "border-orange-400",
      bgColor: "bg-orange-400",
      textColor: "text-orange-500",
      icon: ClipboardCheck,
      image: "/business-meeting-corporate-office.jpg",
    },
    {
      number: 3,
      title: "Documentation Review",
      description: "Submit required certifications, quality documents, and business credentials for evaluation.",
      ringColor: "border-yellow-400",
      bgColor: "bg-yellow-400",
      textColor: "text-yellow-600",
      icon: FolderCheck,
      image: "/industrial-truck-parts-and-components.jpg",
    },
    {
      number: 4,
      title: "Quality Audit",
      description: "On-site or remote audit of your facilities, processes, and quality management systems.",
      ringColor: "border-lime-400",
      bgColor: "bg-lime-400",
      textColor: "text-lime-600",
      icon: CheckCircle,
      image: "/industrial-truck-equipment.jpg",
    },
    {
      number: 5,
      title: "Commercial Negotiation",
      description: "Finalize pricing, terms, and contractual agreements with our procurement team.",
      ringColor: "border-green-500",
      bgColor: "bg-green-500",
      textColor: "text-green-600",
      icon: DollarSign,
      image: "/diverse-team-collaboration.png",
    },
    {
      number: 6,
      title: "System Onboarding",
      description: "Get access to supplier portal, ERP integration, and digital collaboration tools.",
      ringColor: "border-teal-400",
      bgColor: "bg-teal-400",
      textColor: "text-teal-600",
      icon: Monitor,
      image: "/truck-driver-in-plaid-shirt.jpg",
    },
    {
      number: 7,
      title: "Training & Induction",
      description: "Complete orientation on JOST standards, processes, and communication protocols.",
      ringColor: "border-purple-400",
      bgColor: "bg-purple-400",
      textColor: "text-purple-600",
      icon: GraduationCap,
      image: "/family-with-agricultural-equipment.jpg",
    },
    {
      number: 8,
      title: "Trial Orders",
      description: "Process initial orders to validate quality, delivery, and operational alignment.",
      ringColor: "border-blue-400",
      bgColor: "bg-blue-400",
      textColor: "text-blue-600",
      icon: Package,
      image: "/blue-jost-truck-with-crane.jpg",
    },
    {
      number: 9,
      title: "Performance Review",
      description: "Regular assessment of quality metrics, delivery performance, and service levels.",
      ringColor: "border-slate-400",
      bgColor: "bg-slate-400",
      textColor: "text-slate-600",
      icon: BarChart3,
      image: "/farmers-with-bale-wrapper.jpg",
    },
    {
      number: 10,
      title: "Strategic Partnership",
      description: "Evolve into a preferred supplier with long-term collaboration and growth opportunities.",
      ringColor: "border-cyan-500",
      bgColor: "bg-cyan-500",
      textColor: "text-cyan-600",
      icon: Star,
      image: "/agricultural-bale-wrapper-machine.jpg",
    },
  ]

  const resources = [
    {
      title: "General Terms and Conditions of Purchase",
      description: "Review our standard purchasing terms, conditions, and contractual guidelines for all suppliers.",
      href: "#terms",
      downloadUrl: "/documents/general-terms-conditions.pdf",
    },
    {
      title: "QA Requirement",
      description: "Access our quality assurance requirements and standards for supplier compliance.",
      href: "#qa-requirements",
      downloadUrl: "/documents/qa-requirements.pdf",
    },
    {
      title: "Guidelines for the Supplier-Evaluation",
      description: "Understand our supplier evaluation criteria, scoring methodology, and assessment process.",
      href: "#evaluation",
      downloadUrl: "/documents/supplier-evaluation-guidelines.pdf",
    },
    {
      title: "Supplier Code of Conduct",
      description: "Review our ethical standards, business principles, and supplier conduct expectations.",
      href: "#conduct",
      downloadUrl: "/documents/supplier-code-of-conduct.pdf",
    },
    {
      title: "Logistics Policy & Types of Packaging",
      description: "Access our logistics requirements, shipping guidelines, and approved packaging specifications.",
      href: "#logistics",
      downloadUrl: "/documents/logistics-policy-packaging.pdf",
    },
    {
      title: "JOST Web-Label",
      description: "Access our web-label system for product identification and traceability requirements.",
      href: "#web-label",
      downloadUrl: "/documents/jost-web-label-guide.pdf",
    },
  ]

  return (
    <>
      <Header />
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[550px] flex items-center overflow-hidden bg-slate-900 pt-16">
        <div className="absolute inset-0 z-0">
          <img
            src="/industrial-truck-parts-and-components.jpg"
            alt="JOST Supplier Partnership"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-block mb-4 px-4 py-2 border border-orange-400/30 rounded-full bg-orange-900/30 backdrop-blur-sm">
              <span className="text-orange-400 font-bold tracking-widest text-xs uppercase">Supplier Resources</span>
            </div>
            <h1 className="font-bold text-white leading-tight mb-4 text-4xl md:text-5xl lg:text-6xl">
              Partner with <br />
              <span className="text-blue-400">A Global Leader</span>
            </h1>
            <p className="text-white/90 leading-relaxed mb-6 max-w-2xl text-base md:text-lg">
              Essential resources and guidance for JOST suppliers — from initial registration through ongoing
              collaboration. Join our global network of trusted partners.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                href="#registration"
                className="bg-jost-orange hover:bg-jost-orange/90 text-white font-bold rounded transition-all duration-300 flex items-center gap-2 text-sm px-4 py-2"
              >
                Start Registration <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="#portal"
                className="px-8 border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold rounded transition-all duration-300 text-sm py-2.5"
              >
                Supplier Portal
              </Link>
            </div>

            {/* Stats Bar */}
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 -mt-32 relative z-20 mb-8">
            {/* Supplier Portal Card */}
            <div className="group relative h-[320px] rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:scale-105">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src="/truck-driver-with-tablet-technology.jpg"
                  alt="Supplier Portal"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="font-bold text-white mb-3 drop-shadow-lg text-xl">Supplier Portal</h3>
                <p className="text-white/95 mb-5 leading-relaxed text-sm">
                  Access our online supplier management system for orders, invoices, and documentation.
                </p>
                <Link
                  href="#portal"
                  className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg text-sm"
                >
                  Access Portal
                </Link>
              </div>
            </div>

            {/* Quality Standards Card */}
            <div className="group relative h-[320px] rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:scale-105">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src="/industrial-truck-parts-and-components.jpg"
                  alt="Quality Standards"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="font-bold text-white mb-3 drop-shadow-lg text-xl">Quality Standards</h3>
                <p className="text-white/95 mb-5 leading-relaxed text-sm">
                  Review our quality requirements, certifications, and testing procedures for suppliers.
                </p>
                <Link
                  href="#quality"
                  className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg text-sm"
                >
                  View Standards
                </Link>
              </div>
            </div>

            {/* Code of Conduct Card */}
            <div className="group relative h-[320px] rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:scale-105">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src="/business-meeting-corporate-office.jpg"
                  alt="Code of Conduct"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="font-bold text-white mb-3 drop-shadow-lg text-xl">Code of Conduct</h3>
                <p className="text-white/95 mb-5 leading-relaxed text-sm">
                  Learn about our ethical business principles and supplier conduct expectations.
                </p>
                <Link
                  href="#conduct"
                  className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg text-sm"
                >
                  Read Guidelines
                </Link>
              </div>
            </div>

            {/* Logistics Policy Card */}
          </div>
        </div>
      </section>

      {/* Supplier Journey Steps */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
              Supplier Journey
            </span>
            <h2 className="text-4xl font-bold text-jost-blue mb-6 md:text-4xl">Your Path to Partnering with JOST</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Follow these essential steps to become a valued JOST supplier and build a lasting partnership.
            </p>
          </div>

          <div className="w-full max-w-[1800px] mx-auto">
            {/* Desktop Layout - Image Display */}
            <div className="hidden lg:block">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-PWITxN1GLBflGTnGz8M409OqwMy2rm.png"
                alt="Supplier Journey Process Diagram"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>

            {/* Mobile/Tablet Layout - Vertical flow */}
            <div className="lg:hidden">
              <div className="flex flex-col items-center gap-8">
                {supplierSteps.map((step, index) => {
                  const Icon = step.icon
                  return (
                    <div key={index} className="flex flex-col items-center relative">
                      {/* Vertical Connector Line (except first) */}
                      {index > 0 && <div className={`absolute -top-6 w-1 h-6 ${supplierSteps[index - 1].bgColor}`} />}

                      <div
                        className={`relative w-20 h-20 rounded-full border-4 ${step.ringColor} bg-white flex items-center justify-center shadow-lg z-10`}
                      >
                        <div className={`w-12 h-12 rounded-full ${step.bgColor} flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      <h3 className={`mt-3 font-bold text-center ${step.textColor} text-base`}>
                        {step.number}. {step.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-2 text-gray-600 text-sm text-center leading-relaxed max-w-xs">
                        {step.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
              Supplier Resources
            </span>
            <h2 className="text-4xl font-bold text-jost-blue mb-6 md:text-4xl">Essential Documents & Tools</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Access important resources, guidelines, and tools to support your partnership with JOST.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 hover:border-jost-orange/50 h-full flex flex-col"
              >
                <div className="flex items-start gap-4 flex-1 flex-col">
                  <div className="flex items-start gap-4 w-full">
                    <FileText className="w-6 h-6 text-jost-orange flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-jost-blue mb-2 group-hover:text-jost-orange transition-colors duration-300">
                        {resource.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{resource.description}</p>
                    </div>
                  </div>
                  {/* Download Button */}
                  <div className="mt-auto pt-4 pl-10">
                    <a
                      href={resource.downloadUrl}
                      download
                      className="inline-flex items-center gap-2 bg-jost-blue hover:bg-jost-orange text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 shadow-md"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 items-start gap-24">
              <div className="justify-self-start">
                <span className="text-jost-orange font-bold tracking-widest text-sm uppercase block mb-4">
                  Our Commitment
                </span>
                <h2 className="text-4xl font-bold text-jost-blue mb-6">Building Success Together</h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  At JOST, we believe in long-term partnerships built on mutual trust, transparency, and shared values.
                  Our suppliers are essential to our success, and we're committed to providing the support, tools, and
                  collaboration needed for mutual growth.
                </p>
                <p className="text-gray-700 leading-relaxed mb-8">
                  We continuously work to improve our processes, maintain open communication, and create opportunities
                  for innovation. Together, we can deliver exceptional quality and value to customers worldwide.
                </p>
                <Link
                  href="/about-us"
                  className="inline-block bg-jost-orange text-white px-8 py-4 rounded-full font-bold hover:bg-jost-orange/90 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  Learn More About JOST
                </Link>
              </div>

              <div className="space-y-5 justify-self-end">
                {/* Quality Commitment Card - Premium Feature */}
                <div className="group relative bg-gradient-to-br from-jost-blue to-blue-700 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] overflow-hidden">
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-1/2 -translate-x-1/2 group-hover:scale-125 transition-transform duration-700" />
                  </div>

                  <div className="relative flex items-center gap-5">
                    <div className="flex-shrink-0 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 z-10">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">Quality Commitment</h3>
                      <p className="text-white/80 text-sm leading-relaxed">
                        ISO certified processes ensuring the highest standards
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-black">100%</span>
                      <p className="text-white/70 text-xs uppercase tracking-wider">Compliance</p>
                    </div>
                  </div>
                </div>

                {/* Two-column cards */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Global Network Card */}
                  <div className="group bg-white rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-jost-orange/50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-jost-orange/10 to-transparent rounded-bl-full group-hover:scale-150 transition-transform duration-500" />
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-jost-orange/20 to-orange-100 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <Users className="w-6 h-6 text-jost-orange" />
                      </div>
                      <span className="text-2xl font-black text-jost-blue block">500+</span>
                      <p className="text-gray-600 text-sm">Global Suppliers</p>
                    </div>
                  </div>

                  {/* Partnership Card */}
                  <div className="group bg-white rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-jost-blue relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-jost-blue/10 to-transparent rounded-bl-full group-hover:scale-150 transition-transform duration-500" />
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-jost-blue/20 to-blue-100 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                        <Handshake className="w-6 h-6 text-jost-blue" />
                      </div>
                      <span className="text-2xl font-black text-jost-blue block">25+</span>
                      <p className="text-gray-600 text-sm">Years Partnership</p>
                    </div>
                  </div>
                </div>

                {/* ISO Certified Card */}
                <div className="group bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-amber-200/50 hover:border-jost-orange relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-jost-orange/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
                  <div className="relative flex items-center gap-4">
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-jost-orange to-amber-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                      <Award className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-jost-blue text-lg">ISO Certified</h3>
                      <p className="text-gray-600 text-sm">ISO 9001, ISO 14001, IATF 16949 compliant</p>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-jost-blue via-jost-blue/90 to-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 md:text-4xl">Ready to Become a JOST Supplier?</h2>
            <p className="text-white/90 leading-relaxed mb-10 text-lg">
              Join our global network of trusted suppliers and help us deliver excellence to customers worldwide. Start
              your registration today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#registration"
                className="bg-jost-orange text-white px-10 py-4 rounded-full font-bold hover:bg-jost-orange/90 transition-all hover:scale-105 shadow-xl"
              >
                Register Now
              </Link>
              <Link
                href="#contact"
                className="bg-white text-jost-blue px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
              >
                Contact Procurement
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <Footer />
    </>
  )
}

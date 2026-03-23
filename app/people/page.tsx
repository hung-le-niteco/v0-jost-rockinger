"use client"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ArrowRight } from "lucide-react"

export default function PeoplePage() {
  return (
    <>
      <style jsx>{`
        @keyframes gentle-zoom {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }

        .animate-hero-zoom {
          animation: gentle-zoom 20s ease-in-out infinite;
        }
      `}</style>

      <Header />
      <main className="min-h-screen pt-0">
        {/* Hero Banner with People Image */}
        <section className="relative h-[750px] overflow-hidden">
          <img
            src="/images/adobe-20express-20-20file.jpg"
            alt="JOST Team"
            className="w-full h-full object-cover animate-hero-zoom"
          />

          {/* Centered Content Box at Bottom */}
          <div className="absolute bottom-0 left-0 right-0 z-20 pb-12">
            <div className="container mx-auto px-6">
              <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl p-8 md:p-12">
                <h1 className="text-4xl md:text-5xl font-bold text-jost-blue mb-4 text-center text-balance">
                  Shape the Future with JOST
                </h1>
                <p className="text-lg md:text-xl text-gray-700 mb-6 text-center leading-relaxed">
                  Join our global team of innovators and help drive the commercial vehicle industry forward
                </p>

                {/* CTA Button */}
                <div className="flex justify-center">
                  <a
                    href="/careers"
                    className="inline-flex items-center gap-3 bg-jost-orange text-white px-10 py-4 rounded-lg text-lg font-semibold hover:bg-jost-orange/90 hover:text-[#101A28] transition-all hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Explore Career Opportunities
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Info Sections */}
        <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-jost-blue mb-12">Why Choose JOST?</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-jost-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Global Opportunities</h3>
                <p className="text-gray-600">
                  Work with international teams across our global network and develop your career on a worldwide stage
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-orange/10 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-jost-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation Culture</h3>
                <p className="text-gray-600">
                  Be part of a team that's driving innovation in commercial vehicle technology and shaping industry
                  standards
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-jost-blue/10 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-jost-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Continuous Learning</h3>
                <p className="text-gray-600">
                  Access comprehensive training programs and development opportunities to advance your skills and career
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

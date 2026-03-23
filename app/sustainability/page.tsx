import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Sustainability - JOST",
  description: "JOST's commitment to sustainability and corporate responsibility",
}

export default function SustainabilityPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-16">
        <section className="py-24 bg-gradient-to-br from-green-50 to-slate-100">
          <div className="container mx-auto px-6">
            <h1 className="text-5xl font-bold text-jost-blue mb-6">Sustainability</h1>
            <p className="text-xl text-gray-700 max-w-3xl">
              At JOST, we are committed to sustainable business practices that create long-term value for our
              stakeholders while protecting the environment and supporting communities.
            </p>
          </div>
        </section>

        <section className="py-16 container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-jost-blue mb-4">Our Sustainability Strategy</h2>
              <p className="text-gray-700 mb-6">
                JOST's sustainability strategy focuses on reducing environmental impact, promoting social
                responsibility, and ensuring strong governance across all operations.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-jost-blue mb-4">Environmental Policy</h2>
              <p className="text-gray-700 mb-6">
                We are dedicated to minimizing our carbon footprint, optimizing resource efficiency, and developing
                innovative solutions that contribute to a more sustainable future.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-slate-50">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-jost-blue mb-8">ESG Reporting</h2>
            <p className="text-gray-700 max-w-3xl mb-8">
              Access our latest Environmental, Social, and Governance (ESG) reports to learn more about our
              sustainability initiatives and performance.
            </p>
            <a
              href="#esg-reports"
              className="inline-block bg-jost-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-jost-orange/90 transition-colors"
            >
              View ESG Reports
            </a>
          </div>
        </section>

        <section className="py-16 container mx-auto px-6">
          <h2 className="text-3xl font-bold text-jost-blue mb-8">Key Focus Areas</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-jost-blue mb-3">Climate Action</h3>
              <p className="text-gray-700">
                Reducing greenhouse gas emissions and developing energy-efficient solutions for the transportation
                industry.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-jost-blue mb-3">Responsible Supply Chain</h3>
              <p className="text-gray-700">
                Ensuring ethical practices and sustainability standards throughout our global supply chain network.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-jost-blue mb-3">Social Responsibility</h3>
              <p className="text-gray-700">
                Supporting our employees, communities, and stakeholders through ethical business practices and social
                initiatives.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

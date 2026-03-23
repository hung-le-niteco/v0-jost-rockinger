"use client"

import Image from "next/image"
import { CheckCircle } from "lucide-react"

const solutions = [
  {
    title: "Heavy-Duty Transport",
    description:
      "Engineered for the most demanding long-haul and heavy-duty transport applications. Our fifth wheel couplings and landing gear systems are designed to withstand extreme loads and harsh operating conditions.",
    image: "/images/jost-transport-fleet-sunset.png",
    features: [
      "High D-value ratings for maximum load capacity",
      "Corrosion-resistant materials and coatings",
      "Easy maintenance and long service life",
      "ECE-R55 certified for international compliance",
    ],
  },
  {
    title: "Intermodal & Container Logistics",
    description:
      "Seamless container handling solutions for efficient multimodal transport operations. From ports to rail yards to distribution centers, JOST equipment keeps goods moving safely and efficiently.",
    image: "/images/jost-container-logistics.png",
    features: [
      "Quick-release twist locks for fast turnaround",
      "Universal compatibility with ISO containers",
      "Robust design for port and terminal operations",
      "Integrated safety indicators and locking systems",
    ],
  },
]

export default function JostBrandSolutions() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Solutions for Every Application</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            From heavy-duty transport to container logistics, JOST delivers reliable solutions
          </p>
        </div>

        {/* Solutions */}
        <div className="space-y-16">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-8 lg:gap-12 items-center`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={solution.image || "/placeholder.svg"}
                    alt={solution.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">{solution.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed text-lg">{solution.description}</p>

                {/* Features */}
                <ul className="space-y-3">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-jost-blue mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

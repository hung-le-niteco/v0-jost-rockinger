import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function TransportHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 opacity-20">
        <Image src="/hero-transport-banner.jpg" alt="JOST Transport Solutions" fill className="object-cover" priority />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20 text-center">
        <div className="inline-block px-4 py-2 rounded-full mb-11 bg-jost-blue">
          <span className="font-semibold uppercase tracking-wider text-xs text-jost-cyan">
            JOST Transport Solutions
          </span>
        </div>

        <h1 className="text-5xl font-bold text-white text-balance md:text-5xl mb-11">
          Commercial Vehicle Systems
          <br />
          <span className="text-white">& Solutions</span>
        </h1>

        <p className="text-gray-300 mb-10 max-w-3xl mx-auto text-pretty leading-relaxed text-lg">
          Innovation is in our DNA. JOST is a world leader in safety-critical systems for commercial vehicles, known for
          powerful performance and reliable build. Our fleet solutions are unrivalled.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="hover:bg-jost-orange/90 text-white px-8 py-6 text-base bg-jost-blue">
            Explore Solutions
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="font-bold mb-2 text-5xl text-jost-cyan">65+</div>
            <div className="text-gray-300">Years of Expertise</div>
          </div>
          <div className="text-center">
            <div className="font-bold mb-2 text-5xl text-jost-cyan">50+</div>
            <div className="text-gray-300">Countries Worldwide</div>
          </div>
          <div className="text-center">
            <div className="font-bold mb-2 text-5xl text-jost-cyan">#1</div>
            <div className="text-gray-300">Market Leader</div>
          </div>
        </div>
      </div>
    </section>
  )
}

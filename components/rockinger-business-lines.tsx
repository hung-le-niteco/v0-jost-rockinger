import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function RockingerBusinessLines() {
  return (
    <section style={{ backgroundColor: "#005247" }} className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-white font-bold tracking-widest text-sm uppercase block mb-4 opacity-80">
              Part of a Global Leader
            </span>
            <h2 className="font-bold text-white leading-tight mb-6 text-4xl">
              Explore Other Business Lines
            </h2>
            <div className="h-1 w-24 mb-8" style={{ backgroundColor: "#ee722a" }}></div>
            
            <div className="space-y-6 text-white/90 leading-relaxed text-base mb-8">
              <p>
                ROCKINGER is a leading sub-brand of JOST WORLD, one of the world's most influential suppliers of safety-critical systems for the commercial vehicle industry.
              </p>
              <p>
                Beyond agricultural coupling systems, JOST WORLD offers comprehensive solutions across multiple business lines:
              </p>
              <div className="space-y-3 mt-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: "#ee722a" }}></div>
                  <div>
                    <strong className="text-white">Transport:</strong>
                    <span className="text-white/80"> Fifth wheel couplings, landing gears, and cargo securing systems for commercial vehicles</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: "#ee722a" }}></div>
                  <div>
                    <strong className="text-white">Hydraulics:</strong>
                    <span className="text-white/80"> Advanced hydraulic lifting and loading solutions including truck-mounted cranes and tipping systems</span>
                  </div>
                </div>
              </div>
            </div>

            <Button style={{ backgroundColor: "#ee722a" }} className="text-white font-bold text-base px-8 py-3 rounded-md transition-all duration-300 hover:scale-105 hover:opacity-90">
              Explore JOST WORLD
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="/3-business-lines.avif"
              alt="JOST WORLD Business Lines"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

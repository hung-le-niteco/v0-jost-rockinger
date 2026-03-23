import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function HydraulicsHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900">
      <div className="absolute inset-0 opacity-30">
        <Image
          src="/hero-hydraulics-banner.jpg"
          alt="Hydraulics equipment background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,191,0,0.4) 0px, transparent 1px, transparent 40px, rgba(255,191,0,0.4) 41px), repeating-linear-gradient(90deg, rgba(255,191,0,0.4) 0px, transparent 1px, transparent 40px, rgba(255,191,0,0.4) 41px)",
            backgroundSize: "41px 41px",
            animation: "gridPulse 8s ease-in-out infinite",
          }}
        />
      </div>

      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,191,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,191,0,0.3) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-nav-hydraulics/20 backdrop-blur-sm rounded-full border border-nav-hydraulics/30 mb-11">
          <span className="text-nav-hydraulics font-bold uppercase tracking-wider text-xs">
            JOST Hydraulics Division
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance leading-tight lg:text-5xl">
          Precision Hydraulic
          <br />
          <span className="text-white">Engineering Solutions</span>
        </h1>

        <p className="text-xl text-gray-200 mb-12 max-w-4xl mx-auto text-pretty leading-relaxed md:text-lg">
          Leading the industry with innovative hydraulic systems for commercial vehicles, heavy equipment, and
          industrial applications. Engineered for maximum power, precision control, and unmatched reliability.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <Button
            size="lg"
            className="bg-nav-hydraulics hover:bg-nav-hydraulics/90 text-slate-900 font-bold px-10 py-7 shadow-2xl shadow-nav-hydraulics/20 text-sm"
          >
            Explore Solutions
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
            <div className="text-4xl md:text-5xl font-bold text-nav-hydraulics mb-2">350+</div>
            <div className="text-gray-300 font-medium">Bar Pressure</div>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
            <div className="text-4xl md:text-5xl font-bold text-nav-hydraulics mb-2">99.9%</div>
            <div className="text-gray-300 font-medium">Efficiency</div>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
            <div className="text-4xl md:text-5xl font-bold text-nav-hydraulics mb-2">50+</div>
            <div className="text-gray-300 font-medium">Years Experience</div>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
            <div className="text-4xl md:text-5xl font-bold text-nav-hydraulics mb-2">24/7</div>
            <div className="text-gray-300 font-medium">Support</div>
          </div>
        </div>
      </div>
    </section>
  )
}

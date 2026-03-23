import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function AgricultureHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 opacity-20">
        <Image
          src="/hero-agriculture-banner.jpg"
          alt="Agricultural equipment background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20 text-center">
        <div className="inline-block px-4 py-2 bg-jost-orange/20 rounded-full mb-11">
          <span className="text-jost-orange font-semibold uppercase tracking-wider text-xs">ROCKINGER Agriculture</span>
        </div>

        <h1 className="text-5xl font-bold text-white text-balance md:text-5xl mb-11">
          Premium Agricultural
          <br />
          <span className="text-white text-white my-0 py-0">Coupling Systems</span>
        </h1>

        <p className="text-gray-300 mb-10 max-w-3xl mx-auto text-pretty leading-relaxed text-lg">
          Trusted by farmers worldwide. ROCKINGER offers innovative towing hitches, drawbars, and coupling solutions
          designed for the demands of modern agriculture.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-jost-orange hover:bg-jost-orange/90 text-white px-8 py-6 text-base">
            View Product Catalogue
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="font-bold text-jost-orange mb-2 text-5xl">50+</div>
            <div className="text-gray-300">Years of Innovation</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-jost-orange mb-2 text-5xl">500+</div>
            <div className="text-gray-300">Product Variants</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-jost-orange mb-2 text-5xl">100%</div>
            <div className="text-gray-300">Quality Tested</div>
          </div>
        </div>
      </div>
    </section>
  )
}

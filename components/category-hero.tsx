"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"
import Image from "next/image"

interface CategoryHeroProps {
  title: string
  description: string
  category: string
}

export default function CategoryHero({ title, description, category }: CategoryHeroProps) {
  return (
    <section className="relative bg-jost-blue text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)",
          }}
        />
      </div>

      <div className="container mx-auto px-6 py-20 md:py-32 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-1.5 bg-jost-orange rounded-full text-sm font-semibold uppercase tracking-wide">
                Transport Solutions
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">{title}</h1>
              <p className="text-xl text-white/90 leading-relaxed text-pretty">{description}</p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-jost-orange hover:bg-jost-orange/90 text-white font-semibold">
                View Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                <Download className="mr-2 h-5 w-5" />
                Download Catalog
              </Button>
            </div>
          </div>

          {/* Right: Product Image */}
          <div className="relative h-[400px] md:h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-jost-orange/20 to-transparent rounded-2xl" />
            <Image
              src="/images/design-mode/v0_image(1).jpg"
              alt={`${title} product showcase`}
              fill
              className="object-contain drop-shadow-2xl bg-sidebar-primary"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

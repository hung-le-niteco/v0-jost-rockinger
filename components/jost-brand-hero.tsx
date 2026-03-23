"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function JostBrandHero() {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/jost-transport-fleet-sunset.png"
          alt="JOST Transport Fleet"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-jost-blue/90 via-jost-blue/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            {/* Logo */}
            <div className="bg-white rounded-lg p-2.5 inline-block mb-6 shadow-lg">
              <Image
                src="/images/jost-logo-blue.jpg"
                alt="JOST Logo"
                width={120}
                height={40}
                className="object-contain"
              />
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance leading-tight lg:text-5xl">
              Engineering Excellence in Transport Coupling Systems
            </h1>

            {/* Description */}
            <p className="text-white/90 mb-8 leading-relaxed max-w-xl text-lg">
              Global leader in fifth wheel couplings, landing gear, and trailer components. Trusted by the world's
              leading transport companies for over 70 years.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="#categories"
                className="inline-flex items-center gap-2 bg-white text-jost-blue rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg group py-2.5 px-4 text-sm"
              >
                Explore Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-6 rounded-xl font-bold hover:bg-white/10 transition-colors py-2.5 text-sm"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

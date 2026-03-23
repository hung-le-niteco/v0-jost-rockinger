"use client"

import Link from "next/link"
import { ArrowRight, Phone, Mail } from "lucide-react"

export default function JostBrandCTA() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Left - CTA */}
            <div className="lg:w-2/3 p-8 lg:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Ready to Elevate Your Fleet Operations?
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl">
                Connect with our team of experts to find the right JOST solutions for your transport needs. From product
                selection to technical support, we're here to help.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-jost-blue text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors group"
                >
                  Get in Touch
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/transport"
                  className="inline-flex items-center gap-2 bg-gray-100 text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                >
                  Back to Transport
                </Link>
              </div>
            </div>

            {/* Right - Contact Info */}
            <div className="lg:w-1/3 bg-jost-blue p-8 lg:p-12 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-white mb-6">Contact Us</h3>

              <div className="space-y-4">
                <a
                  href="tel:+6531234567"
                  className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>+65 3123 4567</span>
                </a>
                <a
                  href="mailto:info@jost-world.com"
                  className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>info@jost-world.com</span>
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-white/70 text-sm">
                  Available Monday - Friday
                  <br />
                  9:00 AM - 6:00 PM (SGT)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

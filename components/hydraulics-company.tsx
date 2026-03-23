import Image from "next/image"
import { Award, Globe, Users, TrendingUp } from 'lucide-react'

export default function HydraulicsCompany() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <div className="inline-block px-4 py-2 bg-nav-hydraulics/10 rounded-full mb-6">
              <span className="text-nav-hydraulics font-bold text-sm uppercase tracking-wider">
                About JOST Hydraulics
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-balance">
              A Legacy of Hydraulic Innovation
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Since joining the JOST Group, our hydraulics division has been at the forefront 
              of developing safety-relevant hydraulic systems for the commercial vehicle industry. 
              Building on decades of engineering excellence, we continue to innovate and deliver 
              solutions that meet the evolving demands of modern transportation and heavy equipment.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              As part of JOST, a leading global supplier of systems for commercial vehicles, 
              our hydraulics solutions benefit from extensive research, rigorous testing, 
              and a commitment to quality that has made us the trusted choice of manufacturers worldwide.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-nav-hydraulics/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-nav-hydraulics" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 mb-1">Industry Leader</div>
                  <div className="text-sm text-gray-600">Recognized excellence in hydraulic engineering</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-nav-hydraulics/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe className="w-6 h-6 text-nav-hydraulics" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 mb-1">Global Reach</div>
                  <div className="text-sm text-gray-600">Serving customers in over 50 countries</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-nav-hydraulics/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-nav-hydraulics" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 mb-1">Expert Team</div>
                  <div className="text-sm text-gray-600">Dedicated hydraulics specialists</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-nav-hydraulics/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-nav-hydraulics" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 mb-1">Innovation</div>
                  <div className="text-sm text-gray-600">Continuous product development</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right image */}
          <div className="relative">
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/industrial-truck-parts-and-components.jpg"
                alt="JOST hydraulics manufacturing facility"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-nav-hydraulics text-slate-900 p-8 rounded-xl shadow-2xl max-w-xs">
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="font-semibold text-lg">Years of Excellence in Hydraulic Engineering</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

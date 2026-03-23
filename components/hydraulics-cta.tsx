import { Button } from "@/components/ui/button"
import { FileText, Microscope, Phone } from 'lucide-react'

export default function HydraulicsCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-slate-700/90 via-slate-600/85 to-slate-700/90 bg-chart-5">
      <div className="container mx-auto px-6">
        <div className="text-center text-white mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Get Started with JOST Hydraulics
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto text-pretty leading-relaxed">
            Discover the perfect hydraulic solution for your application with our expert resources.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all group">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
              <Microscope className="w-8 h-8 text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Technical Library</h3>
            <p className="text-white/90 mb-6 text-sm leading-relaxed">
              Access detailed specifications, CAD drawings, and performance data.
            </p>
            <Button variant="secondary" className="w-full bg-white text-slate-900 hover:bg-gray-100">
              Browse Library
            </Button>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all group">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Product Catalogue</h3>
            <p className="text-white/90 mb-6 text-sm leading-relaxed">
              Download our comprehensive hydraulic systems catalogue.
            </p>
            <Button variant="secondary" className="w-full bg-white text-slate-900 hover:bg-gray-100">
              Download PDF
            </Button>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all group">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-slate-700" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Engineering Support</h3>
            <p className="text-white/90 mb-6 text-sm leading-relaxed">
              Connect with our hydraulics engineers for custom solutions.
            </p>
            <Button variant="secondary" className="w-full bg-white text-slate-900 hover:bg-gray-100">
              Contact Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Button } from "@/components/ui/button"
import { FileText, Calculator, Phone } from 'lucide-react'

export default function AgricultureCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-slate-700/90 via-slate-600/85 to-slate-700/90 bg-jost-dark-gray">
      <div className="container mx-auto px-6">
        <div className="text-center text-white mb-12">
          <h2 className="font-bold mb-4 text-balance text-4xl">
            Ready to Find Your Perfect Match?
          </h2>
          <p className="text-white/90 max-w-3xl mx-auto text-pretty leading-relaxed text-lg">
            Use our product finder tool or download our comprehensive catalogue to explore all options.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all group">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
              <Calculator className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Product Finder</h3>
            <p className="text-white/90 mb-6 text-sm leading-relaxed">
              Answer a few questions to find the perfect coupling system for your tractor.
            </p>
            <Button variant="secondary" className="w-full bg-white hover:bg-gray-100 text-black">
              Start Finder
            </Button>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all group">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Download Catalogue</h3>
            <p className="text-white/90 mb-6 text-sm leading-relaxed">
              Get the complete ROCKINGER agriculture product catalogue PDF.
            </p>
            <Button variant="secondary" className="w-full bg-white hover:bg-gray-100 text-black">
              Download PDF
            </Button>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg text-center hover:bg-white/20 transition-all group">
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Contact Expert</h3>
            <p className="text-white/90 mb-6 text-sm leading-relaxed">
              Speak with our agricultural specialists for personalized advice.
            </p>
            <Button variant="secondary" className="w-full bg-white hover:bg-gray-100 text-black">
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

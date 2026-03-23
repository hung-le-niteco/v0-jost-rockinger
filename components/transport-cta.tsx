import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function TransportCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-slate-700/90 via-slate-600/85 to-slate-700/90 bg-jost-dark-gray">
      <div className="container mx-auto px-6">
        <div className="text-center text-white mb-12">
          <h2 className="font-bold mb-4 text-balance text-4xl">Ready to Find Your Perfect Match?</h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-pretty text-lg">
            Explore our complete range of commercial vehicle solutions and discover how JOST can enhance your fleet
            operations
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-jost-orange hover:bg-jost-orange/90 text-white px-8 py-6 text-base">
            Browse All Products
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white hover:bg-gray-100 text-slate-900 border-white px-8 py-6 text-base"
          >
            Contact Sales Team
          </Button>
        </div>
      </div>
    </section>
  )
}

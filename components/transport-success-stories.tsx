import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TransportSuccessStories() {
  return (
    <section className="py-20 bg-gray-50" id="case-studies">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6 md:text-4xl">Success Stories</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Discover how leading fleet operators and manufacturers trust JOST transport solutions for their critical
            operations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Case Study 1 */}
          <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="aspect-video relative overflow-hidden">
              <img src="/truck-driver-in-plaid-shirt.jpg" alt="Case Study" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-foreground mb-3">
                European Logistics Leader Reduces Downtime by 40%
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A major European logistics company implemented JOST fifth wheel systems across their 3,000+ trailer
                fleet, resulting in significant maintenance cost savings and improved operational efficiency.
              </p>
              <Button
                asChild
                variant="link"
                className="text-jost-blue hover:text-jost-blue/80 p-0 h-auto font-semibold"
              >
                <a href="#case-study-1" className="flex items-center gap-2">
                  Read Full Story <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Case Study 2 */}
          <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="aspect-video relative overflow-hidden">
              <img
                src="/industrial-truck-parts-and-components.jpg"
                alt="Case Study"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Leading Trailer Manufacturer Chooses JOST as Exclusive Supplier
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A top-tier trailer manufacturer selected JOST as their exclusive coupling and landing gear supplier,
                citing superior quality, reliability, and comprehensive technical support.
              </p>
              <Button
                asChild
                variant="link"
                className="text-jost-blue hover:text-jost-blue/80 p-0 h-auto font-semibold"
              >
                <a href="#case-study-2" className="flex items-center gap-2">
                  Read Full Story <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Truck, TrendingUp, Award, Globe, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AgricultureSuccessStories() {
  return (
    <section className="py-20 bg-gray-50" id="case-studies">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6 md:text-4xl">Success Stories</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Discover how leading agricultural operations and equipment manufacturers trust JOST solutions for their
            critical farming applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Case Study 1 */}
          <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="aspect-video relative overflow-hidden">
              <img
                src="/farmers-with-bale-wrapper.jpg"
                alt="Agricultural Success Story"
                className="w-full h-full object-cover"
              />
              
              <div className="absolute bottom-4 left-4 right-4">
                
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-foreground mb-3 text-xl">Large-Scale Farm Increases Efficiency by 35%</h3>
              <p className="text-muted-foreground leading-relaxed mb-11 text-base">
                A major agricultural enterprise implemented Quicke front loaders and ROCKINGER coupling systems across
                their fleet, resulting in significant time savings and improved operational efficiency during peak
                harvest seasons.
              </p>
              
              <Button
                asChild
                variant="link"
                className="hover:text-jost-orange/80 p-0 h-auto font-semibold text-jost-blue"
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
                src="/family-with-agricultural-equipment.jpg"
                alt="Agricultural Partnership"
                className="w-full h-full object-cover"
              />
              
              <div className="absolute bottom-4 left-4 right-4">
                
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-foreground mb-3 text-xl">
                Leading Tractor Manufacturer Selects ROCKINGER as Preferred Supplier
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A top-tier agricultural equipment manufacturer selected ROCKINGER as their preferred coupling and
                drawbar supplier, citing superior quality, durability in demanding field conditions, and comprehensive
                technical support.
              </p>
              
              <Button
                asChild
                variant="link"
                className="hover:text-jost-orange/80 p-0 h-auto font-semibold text-jost-blue"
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

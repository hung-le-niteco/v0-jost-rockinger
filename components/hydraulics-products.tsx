import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Gauge, Droplet, Settings } from 'lucide-react'

const productCategories = [
  {
    title: "Hydraulic Cylinders",
    description: "High-performance cylinders with precision engineering for lifting and tilting applications.",
    icon: Gauge,
    image: "/industrial-truck-equipment.jpg",
    products: ["Single-acting Cylinders", "Double-acting Cylinders", "Telescopic Cylinders"]
  },
  {
    title: "Hydraulic Pumps",
    description: "Reliable pump systems delivering consistent pressure and flow for demanding operations.",
    icon: Droplet,
    image: "/industrial-truck-parts-and-components.jpg",
    products: ["Gear Pumps", "Piston Pumps", "Variable Displacement"]
  },
  {
    title: "Control Valves",
    description: "Precision control valves for accurate flow and pressure management in hydraulic systems.",
    icon: Settings,
    image: "/blue-jost-truck-with-crane.jpg",
    products: ["Directional Valves", "Pressure Relief", "Flow Control"]
  },
  {
    title: "Hydraulic Motors",
    description: "Powerful hydraulic motors for rotary motion in heavy-duty applications.",
    icon: Gauge,
    image: "/industrial-truck-equipment.jpg",
    products: ["Gear Motors", "Vane Motors", "Radial Piston Motors"]
  },
  {
    title: "Power Units",
    description: "Complete hydraulic power packages with integrated pumps, motors, and reservoirs.",
    icon: Droplet,
    image: "/industrial-truck-parts-and-components.jpg",
    products: ["Compact Units", "Standard Units", "Custom Solutions"]
  },
  {
    title: "Filtration Systems",
    description: "Advanced filtration to protect your hydraulic components and extend system life.",
    icon: Settings,
    image: "/blue-jost-truck-with-crane.jpg",
    products: ["Return Line Filters", "Pressure Filters", "Offline Filtration"]
  }
]

export default function HydraulicsProducts() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 text-balance">
            Comprehensive Hydraulic Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            From pumps and cylinders to complete power units, we provide everything 
            you need for efficient hydraulic systems.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories.map((category, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-2 hover:border-nav-hydraulics overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <category.icon className="w-10 h-10 text-nav-hydraulics" />
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{category.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{category.description}</p>
                
                <div className="space-y-2 mb-6">
                  <div className="text-sm font-semibold text-slate-700">Product Lines:</div>
                  <ul className="space-y-1">
                    {category.products.map((product, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-nav-hydraulics" />
                        {product}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button className="text-nav-hydraulics font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  View Products
                  <ArrowRight className="w-4 h-4" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Gauge, Zap, Shield, Clock, TrendingUp, Wrench } from 'lucide-react'

const benefits = [
  {
    icon: Gauge,
    title: "High Performance",
    description: "Maximum pressure ratings and flow rates for demanding industrial applications."
  },
  {
    icon: Zap,
    title: "Energy Efficient",
    description: "Optimized designs reduce energy consumption while maintaining peak performance."
  },
  {
    icon: Shield,
    title: "Built to Last",
    description: "Robust construction with premium materials for extended service life."
  },
  {
    icon: Clock,
    title: "Rapid Response",
    description: "Quick delivery times and comprehensive stock availability worldwide."
  },
  {
    icon: TrendingUp,
    title: "Scalable Systems",
    description: "Flexible solutions that grow with your operational requirements."
  },
  {
    icon: Wrench,
    title: "Easy Maintenance",
    description: "Simplified service procedures and readily available spare parts."
  }
]

export default function HydraulicsBenefits() {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 to-yellow-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 text-balance">
            The JOST Hydraulics Advantage
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            Precision engineering and innovative solutions that power industries worldwide.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-nav-hydraulics group"
            >
              <div className="w-16 h-16 bg-nav-hydraulics/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-nav-hydraulics/20 transition-colors">
                <benefit.icon className="w-8 h-8 text-nav-hydraulics" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

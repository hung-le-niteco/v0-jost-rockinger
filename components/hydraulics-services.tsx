import { Wrench, Headphones, GraduationCap, Package } from 'lucide-react'

const services = [
  {
    icon: Wrench,
    title: "Installation & Commissioning",
    description: "Expert installation services ensuring optimal system performance from day one. Our technicians provide complete setup, testing, and commissioning.",
    features: ["On-site Installation", "System Testing", "Performance Verification"]
  },
  {
    icon: Headphones,
    title: "24/7 Technical Support",
    description: "Round-the-clock support from our hydraulics specialists. Get immediate assistance for troubleshooting, maintenance guidance, and emergency support.",
    features: ["Emergency Hotline", "Remote Diagnostics", "Expert Consultation"]
  },
  {
    icon: GraduationCap,
    title: "Training & Education",
    description: "Comprehensive training programs for your team covering operation, maintenance, and troubleshooting of hydraulic systems.",
    features: ["Operator Training", "Maintenance Courses", "Safety Certification"]
  },
  {
    icon: Package,
    title: "Spare Parts & Maintenance",
    description: "Extensive inventory of genuine spare parts with fast delivery worldwide. Preventive maintenance programs to maximize system uptime.",
    features: ["Genuine Parts", "Express Delivery", "Maintenance Plans"]
  }
]

export default function HydraulicsServices() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-nav-hydraulics/10 rounded-full mb-6">
            <span className="text-nav-hydraulics font-bold text-sm uppercase tracking-wider">
              Our Services
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 text-balance">
            Complete Hydraulic System Support
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty leading-relaxed">
            From initial consultation to ongoing maintenance, we provide comprehensive 
            services to keep your hydraulic systems operating at peak performance.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-br from-amber-50 to-yellow-50 p-8 rounded-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-nav-hydraulics group"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-nav-hydraulics rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-slate-900" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-nav-hydraulics" />
                        <span className="text-sm font-medium text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

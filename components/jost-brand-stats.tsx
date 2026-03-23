"use client"

const stats = [
  { value: "70+", label: "Years of Experience" },
  { value: "60+", label: "Countries Served" },
  { value: "5000+", label: "Employees Worldwide" },
  { value: "15M+", label: "Products Delivered Annually" },
]

export default function JostBrandStats() {
  return (
    <section className="py-16 bg-jost-blue">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">JOST by the Numbers</h2>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            A global leader trusted by the world's top transport companies
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-white/80 text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

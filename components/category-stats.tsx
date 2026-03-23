export default function CategoryStats() {
  const stats = [
    {
      value: "50+",
      label: "Years of Innovation",
      description: "Leading the industry in coupling technology",
    },
    {
      value: "2M+",
      label: "Units Delivered",
      description: "Trusted by fleet operators worldwide",
    },
    {
      value: "99.8%",
      label: "Reliability Rate",
      description: "Proven performance in demanding conditions",
    },
    {
      value: "24/7",
      label: "Technical Support",
      description: "Expert assistance whenever you need it",
    },
  ]

  return (
    <section className="py-16 bg-jost-light-blue">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-jost-blue">{stat.value}</div>
              <div className="text-lg font-semibold text-jost-dark-gray">{stat.label}</div>
              <div className="text-sm text-jost-gray-2">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

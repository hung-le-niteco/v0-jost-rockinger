export default function RockingerCarousel() {
  const usps = [
    { number: "150+", label: "Years of Innovation" },
    { number: "35+", label: "Countries" },
    { number: "100%", label: "Quality Tested" },
  ]

  return (
    <section className="relative w-screen h-screen bg-gray-900 overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0">
        <img src="/agri-hero.jpg" alt="Agricultural equipment systems" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content - Centered */}
      <div className="relative w-full h-full flex flex-col items-center justify-center z-20 px-6">
        <div className="text-center">
          {/* Title */}
          <h1 className="mb-12 leading-tight">
            <span style={{ fontFamily: "Work Sans", fontWeight: 600 }} className="text-white text-5xl md:text-6xl block">
              Premium Agricultural
            </span>
            <span
              style={{ fontFamily: "Statement Regular", fontWeight: 400 }}
              className="text-jost-orange uppercase tracking-wider text-6xl md:text-7xl block mt-4"
            >
              FRONT AND REAR
            </span>
            <span
              style={{ fontFamily: "Statement Regular", fontWeight: 400 }}
              className="text-jost-orange uppercase tracking-wider text-5xl md:text-6xl block"
            >
              SYSTEMS
            </span>
          </h1>

          {/* Subtitle */}
          <p style={{ fontFamily: "Calibri", fontSize: "24px" }} className="text-white max-w-3xl mx-auto mb-20 leading-relaxed">
            Trusted by farmers worldwide. Our product portfolio offers the perfect connection of front and rear tractor systems.
          </p>

          {/* USP Stats */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32">
            {usps.map((usp, index) => (
              <div key={index} className="text-center">
                <div className="text-jost-orange text-5xl md:text-6xl font-bold mb-3">{usp.number}</div>
                <div style={{ fontFamily: "Calibri" }} className="text-white text-lg md:text-xl font-medium">
                  {usp.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

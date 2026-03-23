export default function RockingerGoldStandard() {
  return (
    <section className="bg-white py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight text-balance">
              The Gold Standard for reliability
            </h2>

            <div className="space-y-5 text-gray-700">
              <p className="text-base md:text-lg leading-relaxed">
                For over 150 years, ROCKINGER has been the gold standard in agricutural coupling technology. Explore our complete range of innovative solutions.
              </p>

              <p className="text-base md:text-lg leading-relaxed">
                In modern farming, the connection between the tractor and the trailer is a critical safety point. ROCKINGER is considered the "gold standard" for reliability, often winning "Best Brand" awards in the industry for their durability and ease of use.
              </p>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative h-96 md:h-full min-h-[400px] md:min-h-[500px] rounded-xl overflow-hidden shadow-xl">
            <img
              src="/rockinger-gold-standard.jpg"
              alt="ROCKINGER coupling systems"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

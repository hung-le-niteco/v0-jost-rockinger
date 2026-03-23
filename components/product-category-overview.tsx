interface ProductCategoryOverviewProps {
  brand: string
  category: string
}

export default function ProductCategoryOverview({ brand, category }: ProductCategoryOverviewProps) {
  const getTruckAndTrailerContent = () => ({
    title: "Complete Solutions for Truck and Trailer Applications",
    description:
      "JOST's history began as a typical post-war success story. In the early 1950s, Neu-Isenburg is home to two real movers and shakers – Hans Breuer and Joseph Steingass. Inspired by the semi-trailer trucks they had seen the American troops use in Frankfurt, they began developing fifth wheel couplings made of cast steel. They filed a patent for their invention in 1955 and received general type approval in 1960.",
  })

  const getDefaultContent = () => ({
    title: "Enhance Performance with Enterprise Mobile Computers, Printers, Scanners, Tablets, Kiosks and More",
    description: `More is expected of you every day and as a result, you expect more from your technology — more efficiency, more accuracy, more durability. That's why ${brand} engineers its portfolio of award-winning ${category.toLowerCase()} products for your day-to-day tasks. Your work conditions. Your pressures. Discover how our products enable companies, people and society to move ahead together — enabling you to get your work done faster, smarter and better.`,
  })

  const content =
    brand.toLowerCase() === "jost" && category.toLowerCase() === "truck and trailer"
      ? getTruckAndTrailerContent()
      : getDefaultContent()

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6 text-balance">{content.title}</h2>
          <p className="text-gray-700 text-lg leading-relaxed text-pretty">{content.description}</p>
        </div>
      </div>
    </section>
  )
}

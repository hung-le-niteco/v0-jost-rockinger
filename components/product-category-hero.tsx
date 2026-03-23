import Image from "next/image"

interface ProductCategoryHeroProps {
  brand: string
  category: string
}

export default function ProductCategoryHero({ brand, category }: ProductCategoryHeroProps) {
  const isTruckAndTrailer = brand.toLowerCase() === "jost" && category.toLowerCase() === "truck and trailer"

  const heroContent = isTruckAndTrailer
    ? {
        title: "Safety-Critical Systems for Commercial Vehicles",
        subtitle: "Industry-leading fifth wheels, kingpins, and coupling systems",
        backgroundImage: "/images/jost-transport-fleet-sunset.png",
      }
    : {
        title: "Helping Frontline Operations Perform Better Every Day",
        subtitle: "",
        backgroundImage: "/images/adobestock-637107149-colorgraded-min.jpg",
      }

  return (
    <section className="relative h-[400px] md:h-[500px] bg-slate-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src={heroContent.backgroundImage || "/placeholder.svg"}
          alt={`${brand} ${category}`}
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 h-full flex items-center">
        <div className="max-w-2xl bg-black/75 backdrop-blur-sm rounded-2xl p-8 md:p-10 lg:p-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-0 text-balance leading-tight">
            {heroContent.title}
          </h1>
          {heroContent.subtitle && (
            <p className="text-xl md:text-2xl text-gray-200 mt-4 text-pretty">{heroContent.subtitle}</p>
          )}
        </div>
      </div>
    </section>
  )
}

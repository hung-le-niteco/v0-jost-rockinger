import Image from "next/image"

interface ProductDetailHeroProps {
  brand: string
  category: string
  product: string
  hideBackgroundImage?: boolean
  productImage?: string
  backgroundImage?: string
}

export default function ProductDetailHero({
  brand,
  category,
  product,
  hideBackgroundImage = false,
  productImage,
  backgroundImage,
}: ProductDetailHeroProps) {
  const defaultBackgroundImage = "/images/image.png"

  return (
    <section className={`relative h-[300px] md:h-[350px] overflow-visible ${productImage ? "mb-24 md:mb-32" : ""}`}>
      {/* Background - conditionally show image or solid color */}
      <div className="absolute inset-0 overflow-hidden">
        {hideBackgroundImage ? (
          <div className="absolute inset-0 bg-jost-blue" />
        ) : (
          <>
            <Image
              src={backgroundImage || defaultBackgroundImage}
              alt={`${brand} ${product}`}
              fill
              className="object-cover"
              priority
            />
            {/* Subtle overlay for text readability */}
            <div className="absolute inset-0 bg-black/40" />
          </>
        )}
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Text Box - adjusted styling when no background image */}
            <div
              className={`rounded-xl px-8 py-6 max-w-xl ${hideBackgroundImage ? "bg-white/10 backdrop-blur-sm" : "bg-black/70 backdrop-blur-sm"}`}
            >
              <p className="text-white/80 text-sm font-medium mb-2">
                {brand} {category}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-white italic">{product}</h1>
            </div>
          </div>
        </div>
      </div>

      {productImage && (
        <div className="hidden md:block absolute right-8 lg:right-16 xl:right-24 bottom-0 translate-y-1/4 z-20">
          <div className="relative w-[220px] h-[220px] lg:w-[280px] lg:h-[280px] xl:w-[320px] xl:h-[320px]">
            {/* Background circle for visual appeal */}
            <div className="absolute inset-0 bg-white rounded-full shadow-xl" />
            <div className="absolute inset-2 rounded-full overflow-hidden bg-gray-50">
              <Image
                src={productImage || "/placeholder.svg"}
                alt={`${product} product image`}
                fill
                className="object-contain p-2"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

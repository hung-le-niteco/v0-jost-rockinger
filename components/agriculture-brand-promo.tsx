import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Tractor } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AgricultureBrandPromo() {
  const brands = [
    {
      name: "ROCKINGER",
      logo: "/images/rockinger-logo-black.png",
      tagline: "Trusted Since 1952",
      icon: Award,
      description:
        "For over 70 years, ROCKINGER has been the gold standard in agricultural coupling technology. Explore our complete range of innovative solutions.",
      image: "/agricultural-bale-wrapper-machine.jpg",
      imageAlt: "ROCKINGER Agricultural Equipment",
      featured: "Agricultural Coupling Systems",
      stats: [
        { value: "70+", label: "Years" },
        { value: "500+", label: "Products" },
        { value: "50+", label: "Countries" },
      ],
      link: "/brands/rockinger",
      bgColor: "bg-jost-orange",
    },
    {
      name: "QUICKE",
      logo: "/images/quicke-logo-black.png",
      tagline: "Innovation in Motion",
      icon: Tractor,
      description:
        "QUICKE is a world-leading brand in front loader systems for agricultural tractors. Discover cutting-edge loader technology built for performance.",
      image: "/family-with-agricultural-equipment.jpg",
      imageAlt: "QUICKE Front Loader Equipment",
      featured: "Front Loader Systems",
      stats: [
        { value: "80+", label: "Years" },
        { value: "300+", label: "Products" },
        { value: "40+", label: "Countries" },
      ],
      link: "/brands/quicke",
      bgColor: "bg-slate-800",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Trusted Brands</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the industry-leading brands that power agricultural operations worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {brands.map((brand) => (
            <div key={brand.name} className={`${brand.bgColor} rounded-2xl overflow-hidden relative group`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-48 h-48 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
              </div>

              <div className="relative z-10 p-8 bg-jost-orange">
                {/* Brand Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-black/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <brand.icon className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    {brand.logo ? (
                      <div className="relative h-6 w-36">
                        <Image
                          src={brand.logo || "/placeholder.svg"}
                          alt={`${brand.name} Logo`}
                          fill
                          className="object-contain object-left"
                        />
                      </div>
                    ) : (
                      <h3 className="text-2xl font-bold text-black">{brand.name}</h3>
                    )}
                    <p className="text-black/80 text-sm">{brand.tagline}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-black/90 mb-6 leading-relaxed">{brand.description}</p>

                {/* Image */}
                <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                  <Image
                    src={brand.image || "/placeholder.svg"}
                    alt={brand.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2">
                      <p className="text-slate-900 font-semibold text-sm">Featured: {brand.featured}</p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 text-center mb-6">
                  {brand.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-2xl font-bold text-black">{stat.value}</p>
                      <p className="text-black/70 text-xs">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Link href={brand.link} className="block">
                  <Button
                    size="lg"
                    className="w-full bg-white text-slate-900 hover:bg-gray-100 font-semibold py-5 group/btn"
                  >
                    Explore {brand.name}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

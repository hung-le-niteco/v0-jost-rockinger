import { Button } from "@/components/ui/button"
import { FileText } from "lucide-react"
import Image from "next/image"

const brands = [
  {
    name: "Quicke",
    logo: "/images/quicke-logo-black.png",
    logoWidth: "w-24",
    description:
      "Access technical specifications, installation guides, and maintenance documentation for Quicke front loaders and attachments.",
    docLink: "/products/agriculture/quicke/documents",
  },
  {
    name: "Rockinger",
    logo: "/images/rockinger-logo-black.png",
    logoWidth: "w-32",
    description: "Find comprehensive documentation for Rockinger agricultural hitches, couplings, and drawbar systems.",
    docLink: "/products/agriculture/rockinger/documents",
  },
]

export default function AgricultureHelpSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h3 className="font-bold text-foreground mb-3 text-3xl">Need Additional Documentation?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Access technical specifications, installation guides, and maintenance documentation for our agricultural
            brands.
          </p>
        </div>

        {/* Brand Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="bg-jost-orange/5 rounded-lg border border-jost-orange/20 p-6 text-center flex flex-col items-center hover:shadow-md transition-shadow"
            >
              {/* Brand Logo */}
              <div className={`relative h-10 ${brand.logoWidth} mb-4`}>
                <Image
                  src={brand.logo || "/placeholder.svg"}
                  alt={`${brand.name} Logo`}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{brand.description}</p>

              {/* Document Link Button */}
              <Button asChild className="bg-jost-orange hover:bg-jost-orange/90 text-white font-semibold">
                <a href={brand.docLink}>
                  <FileText className="w-4 h-4 mr-2" />
                  View Documents
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

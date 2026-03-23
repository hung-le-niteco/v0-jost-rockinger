import { Button } from "@/components/ui/button"
import { FileText } from "lucide-react"
import Image from "next/image"

const brands = [
  {
    name: "JOST",
    logo: "/images/jost-logo-blue.jpg",
    logoWidth: "w-20",
    description:
      "Access technical specifications, installation guides, and maintenance documentation for JOST fifth wheels, landing gear, and coupling systems.",
    docLink: "/knowledge-hub",
  },
  {
    name: "TRIDEC",
    logo: "/images/tridec-logo-blue.jpg",
    logoWidth: "w-24",
    description:
      "Find comprehensive documentation for TRIDEC steering systems, self-steering axles, and hydraulic technology.",
    docLink: "/knowledge-hub",
  },
  {
    name: "ROCKINGER",
    logo: "/images/rockinger-logo-blue.png",
    logoWidth: "w-32",
    description:
      "Access detailed specifications and guides for ROCKINGER towing hitches, couplings, and drawbar systems.",
    docLink: "/knowledge-hub",
  },
]

export default function TransportHelpSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <h3 className="font-bold text-foreground mb-3 text-3xl">Need Additional Documentation?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Access technical specifications, installation guides, and maintenance documentation for our transport
            brands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="bg-jost-blue/5 rounded-lg border border-jost-blue/20 p-6 text-center flex flex-col items-center hover:shadow-md transition-shadow"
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

              <Button asChild className="bg-jost-blue hover:bg-jost-blue/90 text-white font-semibold">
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

import Image from "next/image"
import { ArrowRight, Calendar } from "lucide-react"

interface ProductCategoryThoughtLeadershipProps {
  brand?: string
  category?: string
}

const defaultArticles = [
  {
    tag: "TRANSFORM CUSTOMER EXPERIENCE",
    title: "Transform the Customer Experience with the Ultimo in Self-Service",
    date: "3 MIN READ",
    image: "/business-meeting-corporate-office.jpg",
    link: "#",
  },
  {
    tag: "IS CAMERA SCANNING REALLY ENOUGH?",
    title: "Is Camera Scanning Negatively Affecting Your Business?",
    date: "5 MIN READ",
    image: "/diverse-team-collaboration.png",
    link: "#",
  },
  {
    tag: "MADE TO FIGHT",
    title: "Automating & Optimizing Warehouse Logistics Processes",
    date: "4 MIN READ",
    image: "/truck-driver-with-tablet-technology.jpg",
    link: "#",
  },
  {
    tag: "APPS LEAD THE WAY",
    title: "Boost Order Throughput & Customer Experience with Scanning Solutions",
    date: "3 MIN READ",
    image: "/industrial-truck-equipment.jpg",
    link: "#",
  },
  {
    tag: "MADE TO FIGHT",
    title: "5G, Wi-Fi 6/6E and CBRs",
    date: "4 MIN READ",
    image: "/agricultural-bale-wrapper-machine.jpg",
    link: "#",
  },
]

const truckAndTrailerArticles = [
  {
    tag: "SAFETY INNOVATION",
    title: "The Evolution of Fifth Wheel Technology: Enhanced Safety Through Engineering",
    date: "5 MIN READ",
    image: "/blue-jost-truck-with-crane.jpg",
    link: "#",
  },
  {
    tag: "INDUSTRY INSIGHTS",
    title: "Optimizing Fleet Efficiency with Advanced Coupling Systems",
    date: "4 MIN READ",
    image: "/industrial-truck-equipment.jpg",
    link: "#",
  },
  {
    tag: "TECHNICAL EXCELLENCE",
    title: "Understanding Load Distribution and Weight Management in Heavy-Duty Applications",
    date: "6 MIN READ",
    image: "/truck-driver-with-tablet-technology.jpg",
    link: "#",
  },
  {
    tag: "MAINTENANCE BEST PRACTICES",
    title: "Extending Service Life: Preventive Maintenance for Coupling Systems",
    date: "4 MIN READ",
    image: "/industrial-truck-parts-and-components.jpg",
    link: "#",
  },
  {
    tag: "REGULATORY COMPLIANCE",
    title: "Meeting International Standards: JOST's Commitment to Safety Certification",
    date: "5 MIN READ",
    image: "/business-meeting-corporate-office.jpg",
    link: "#",
  },
]

export default function ProductCategoryThoughtLeadership({
  brand,
  category,
}: ProductCategoryThoughtLeadershipProps = {}) {
  const articles =
    brand?.toLowerCase() === "jost" && category?.toLowerCase() === "truck and trailer"
      ? truckAndTrailerArticles
      : defaultArticles

  const sectionTitle =
    brand?.toLowerCase() === "jost" && category?.toLowerCase() === "truck and trailer"
      ? "JOST Thought Leadership"
      : "Products Thought Leadership"

  const sectionDescription =
    brand?.toLowerCase() === "jost" && category?.toLowerCase() === "truck and trailer"
      ? "Expert insights on commercial vehicle safety, coupling technology innovations, and best practices for fleet management and maintenance."
      : "Explore insights, innovations, and best practices from industry experts to help you maximize the value of your technology investments."

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 text-balance">{sectionTitle}</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto text-pretty leading-relaxed">{sectionDescription}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* First Featured Article - Takes 2 columns on larger screens */}
          <div className="lg:col-span-2 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group cursor-pointer">
            <div className="grid md:grid-cols-2 h-full">
              <div className="relative h-64 md:h-auto">
                <Image
                  src={articles[0].image || "/placeholder.svg"}
                  alt={articles[0].title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <p className="text-jost-blue text-xs font-bold uppercase tracking-wide mb-3">{articles[0].tag}</p>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-jost-blue transition-colors">
                    {articles[0].title}
                  </h3>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{articles[0].date}</span>
                  </div>
                  <button className="inline-flex items-center gap-2 text-jost-blue font-semibold text-sm hover:gap-3 transition-all">
                    More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Second Featured Article */}
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group cursor-pointer">
            <div className="relative h-48">
              <Image
                src={articles[1].image || "/placeholder.svg"}
                alt={articles[1].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <p className="text-jost-blue text-xs font-bold uppercase tracking-wide mb-2">{articles[1].tag}</p>
              <h3 className="text-lg font-bold text-slate-900 mb-4 leading-snug group-hover:text-jost-blue transition-colors line-clamp-2">
                {articles[1].title}
              </h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{articles[1].date}</span>
                </div>
                <button className="inline-flex items-center gap-2 text-jost-blue font-semibold text-sm hover:gap-3 transition-all">
                  More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Remaining Articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.slice(2).map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              <div className="relative h-48">
                <Image
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-jost-blue text-xs font-bold uppercase tracking-wide mb-2">{article.tag}</p>
                <h3 className="text-lg font-bold text-slate-900 mb-4 leading-snug group-hover:text-jost-blue transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                  <button className="inline-flex items-center gap-2 text-jost-blue font-semibold text-sm hover:gap-3 transition-all">
                    More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

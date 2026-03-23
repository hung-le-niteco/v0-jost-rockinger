"use client"

import { FileText, Wrench, BookOpen, Cog, ClipboardList, HelpCircle, Settings, Package } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    id: "product-flyers",
    title: "Product Flyers",
    description: "Overview brochures and product highlights for quick reference and specification comparison.",
    icon: FileText,
    color: "bg-jost-orange",
    href: "/knowledge-hub/all-documents?type=product-flyers",
  },
  {
    id: "installation-guides",
    title: "Installation Guides",
    description: "Step-by-step mounting and operating instructions for proper equipment installation.",
    icon: Wrench,
    color: "bg-jost-orange",
    href: "/knowledge-hub/all-documents?type=installation-guides",
  },
  {
    id: "repair-manuals",
    title: "Repair Manuals",
    description: "Detailed maintenance procedures, troubleshooting guides, and repair instructions.",
    icon: Cog,
    color: "bg-jost-orange",
    href: "/knowledge-hub/all-documents?type=repair-manuals",
  },
  {
    id: "technical-specs",
    title: "Technical Specifications",
    description: "Detailed technical data sheets, dimensional drawings, and performance specifications.",
    icon: ClipboardList,
    color: "bg-jost-orange",
    href: "/knowledge-hub/all-documents?type=technical-specs",
  },
  {
    id: "product-catalogs",
    title: "Product Catalogs",
    description: "Comprehensive product catalogs with complete range overview and ordering information.",
    icon: BookOpen,
    color: "bg-jost-orange",
    href: "/knowledge-hub/all-documents?type=product-catalogs",
  },
  {
    id: "faqs",
    title: "FAQs & Support",
    description: "Frequently asked questions, troubleshooting tips, and customer support resources.",
    icon: HelpCircle,
    color: "bg-jost-orange",
    href: "/knowledge-hub/all-documents?type=faqs",
  },
  {
    id: "configuration-assembly",
    title: "Configuration & Assembly",
    description: "Configuration guides, assembly instructions, and setup procedures for equipment integration.",
    icon: Settings,
    color: "bg-jost-orange",
    href: "/knowledge-hub/all-documents?type=configuration-assembly",
  },
  {
    id: "operation-maintenance",
    title: "Operation & Maintenance",
    description: "Operating instructions, maintenance schedules, and service guidelines for optimal performance.",
    icon: Wrench,
    color: "bg-jost-orange",
    href: "/knowledge-hub/all-documents?type=operation-maintenance",
  },
  {
    id: "spare-parts-repair",
    title: "Spare Parts & Repair",
    description: "Spare parts catalogs, repair kits information, and replacement component documentation.",
    icon: Package,
    color: "bg-jost-orange",
    href: "/knowledge-hub/all-documents?type=spare-parts-repair",
  },
]

export default function KnowledgeHubCategories() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.id}
                href={category.href}
                className="group rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border py-12 bg-gray-100 border-slate-200 px-6"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-jost-blue rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 mb-2">{category.title}</h3>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed pt-0.5">{category.description}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

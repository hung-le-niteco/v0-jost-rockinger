import type { Metadata } from "next"
import KnowledgeHubDocumentListing from "@/components/knowledge-hub-document-listing"
import Header from "@/components/header"
import Footer from "@/components/footer"

interface Props {
  params: Promise<{ category: string }>
  searchParams: Promise<{ type?: string }>
}

const categoryMeta: Record<string, { title: string; description: string }> = {
  "product-flyers": {
    title: "Product Flyers",
    description: "Overview brochures and product highlights for quick reference and specification comparison.",
  },
  "installation-guides": {
    title: "Installation Guides",
    description: "Step-by-step mounting and operating instructions for proper equipment installation.",
  },
  "repair-manuals": {
    title: "Repair Manuals",
    description: "Detailed maintenance procedures, troubleshooting guides, and repair instructions.",
  },
  "technical-specs": {
    title: "Technical Specifications",
    description: "Detailed technical data sheets, dimensional drawings, and performance specifications.",
  },
  "product-catalogs": {
    title: "Product Catalogs",
    description: "Comprehensive product catalogs with complete range overview and ordering information.",
  },
  faqs: {
    title: "FAQs & Support",
    description: "Frequently asked questions, troubleshooting tips, and customer support resources.",
  },
  "configuration-assembly": {
    title: "Configuration & Assembly",
    description: "Configuration guides, assembly instructions, and setup procedures for equipment integration.",
  },
  "operation-maintenance": {
    title: "Operation & Maintenance",
    description: "Operating instructions, maintenance schedules, and service guidelines for optimal performance.",
  },
  "spare-parts-repair": {
    title: "Spare Parts & Repair",
    description: "Spare parts catalogs, repair kits information, and replacement component documentation.",
  },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const meta = categoryMeta[category] || { title: "Documents", description: "Browse documents" }
  return {
    title: `${meta.title} | Knowledge Hub | JOST`,
    description: meta.description,
  }
}

export default async function KnowledgeHubCategoryPage({ params, searchParams }: Props) {
  const { category } = await params
  const { type } = await searchParams
  const meta = categoryMeta[category] || { title: "Documents", description: "Browse documents" }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1">
        <KnowledgeHubDocumentListing
          category={category}
          title={meta.title}
          description={meta.description}
          initialDocumentType={type}
        />
      </main>
      <Footer />
    </div>
  )
}

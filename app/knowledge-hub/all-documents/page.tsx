import type { Metadata } from "next"
import KnowledgeHubDocumentListing from "@/components/knowledge-hub-document-listing"
import Header from "@/components/header"
import Footer from "@/components/footer"

interface Props {
  searchParams: Promise<{ type?: string }>
}

export const metadata: Metadata = {
  title: "All Documents | Knowledge Hub | JOST",
  description: "Browse and download all available documents across all categories",
}

export default async function AllDocumentsPage({ searchParams }: Props) {
  const { type } = await searchParams

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1">
        <KnowledgeHubDocumentListing
          category="all-documents"
          title="All Documents"
          description="Browse and download all available documents across all categories"
          initialDocumentType={type}
        />
      </main>
      <Footer />
    </div>
  )
}

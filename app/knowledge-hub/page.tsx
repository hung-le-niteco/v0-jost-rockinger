import KnowledgeHubHero from "@/components/knowledge-hub-hero"
import KnowledgeHubCategories from "@/components/knowledge-hub-categories"
import KnowledgeHubDocuments from "@/components/knowledge-hub-documents"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata = {
  title: "Knowledge Hub | JOST World",
  description:
    "Access technical specifications, installation guides, maintenance documentation, and product catalogs for all JOST, TRIDEC, and ROCKINGER products.",
}

export default function KnowledgeHubPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <KnowledgeHubHero />
        <KnowledgeHubCategories />
        <KnowledgeHubDocuments />
      </main>
      <Footer />
    </div>
  )
}

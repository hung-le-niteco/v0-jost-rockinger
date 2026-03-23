import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductCategoryHero from "@/components/product-category-hero"
import ProductCategoryOverview from "@/components/product-category-overview"
import ProductCategoryGrid from "@/components/product-category-grid"
import ProductCategoryThoughtLeadership from "@/components/product-category-thought-leadership"
import ProductCategoryReferenceDocuments from "@/components/product-category-reference-documents"
import Breadcrumb from "@/components/breadcrumb"

type PageProps = {
  params: Promise<{
    brand: string
    category: string
  }>
}

export default async function ProductCategoryPage({ params }: PageProps) {
  const { brand, category } = await params

  // Format brand and category names for display
  const brandName = brand.charAt(0).toUpperCase() + brand.slice(1)
  const categoryTitle = category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-[60px]">
        <ProductCategoryHero brand={brandName} category={categoryTitle} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Transport", href: "/transport" },
            { label: brandName, href: "#" },
            { label: categoryTitle, href: `#` },
          ]}
        />
        <ProductCategoryOverview brand={brandName} category={categoryTitle} />
        <ProductCategoryGrid brand={brandName} category={categoryTitle} />
        <ProductCategoryReferenceDocuments brand={brandName} category={categoryTitle} />
        <ProductCategoryThoughtLeadership brand={brandName} category={categoryTitle} />
        <Footer />
      </div>
    </main>
  )
}

import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductDetailHero from "@/components/product-detail-hero"
import ProductDetailContent from "@/components/product-detail-content"
import Breadcrumb from "@/components/breadcrumb"

type PageProps = {
  params: Promise<{
    brand: string
    category: string
    product: string
  }>
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { brand, category, product } = await params

  // Format names for display
  const brandName = brand.charAt(0).toUpperCase() + brand.slice(1)
  const categoryTitle = category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
  const productTitle = product
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  const hideHeroBackground = false

  const heroProductImage = product === "fifth-wheel-couplings" ? "/images/fifth-wheel-coupling-hero.png" : undefined

  const heroBackgroundImage =
    product === "fifth-wheel-couplings" ? "/images/fifth-wheel-couplings-hero-bg.png" : undefined

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-[60px]">
        <ProductDetailHero
          brand={brandName}
          category={categoryTitle}
          product={productTitle}
          hideBackgroundImage={hideHeroBackground}
          productImage={heroProductImage}
          backgroundImage={heroBackgroundImage}
        />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Transport", href: "/transport" },
            { label: brandName, href: `/category/${brand}/${category}` },
            { label: categoryTitle, href: `/category/${brand}/${category}` },
            { label: productTitle, href: "#" },
          ]}
        />
        <ProductDetailContent brand={brandName} category={categoryTitle} product={productTitle} />
        <Footer />
      </div>
    </main>
  )
}

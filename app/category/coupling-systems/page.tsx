import Header from "@/components/header"
import CategoryHero from "@/components/category-hero"
import CategoryStats from "@/components/category-stats"
import ProductGrid from "@/components/product-grid"
import TestimonialsSection from "@/components/testimonials-section"
import BrandSection from "@/components/brand-section"
import Footer from "@/components/footer"
import Breadcrumb from "@/components/breadcrumb"

export default function CouplingSystems() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-[60px]">
        <CategoryHero
          title="Coupling Systems"
          description="Industry-leading fifth wheel systems, king pins, turntables, and landing gear designed for maximum safety, durability, and performance in commercial vehicle applications."
          category="coupling-systems"
        />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Transport", href: "/transport" },
            { label: "Coupling Systems", href: "/category/coupling-systems" },
          ]}
        />
        <CategoryStats />
        <ProductGrid category="coupling-systems" />
        <TestimonialsSection />
        <BrandSection />
        <Footer />
      </div>
    </main>
  )
}

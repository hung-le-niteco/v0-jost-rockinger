import Header from "@/components/header"
import Footer from "@/components/footer"
import AgricultureHero from "@/components/agriculture-hero"
import AgricultureProducts from "@/components/agriculture-products"
import AgricultureBenefits from "@/components/agriculture-benefits"
import AgricultureCTA from "@/components/agriculture-cta"
import AgricultureSuccessStories from "@/components/agriculture-success-stories"
import AgricultureBrandPromo from "@/components/agriculture-brand-promo"
import AgricultureHelpSection from "@/components/agriculture-help-section"

export default function AgriculturePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-[60px]">
        <AgricultureHero />
        <AgricultureProducts />
        <AgricultureSuccessStories />
        <AgricultureBrandPromo />
        <AgricultureBenefits />
        <AgricultureHelpSection />
        <AgricultureCTA />
        <Footer />
      </div>
    </main>
  )
}

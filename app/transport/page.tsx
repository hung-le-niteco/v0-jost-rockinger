import Header from "@/components/header"
import Footer from "@/components/footer"
import TransportHero from "@/components/transport-hero"
import TransportProducts from "@/components/transport-products"
import TransportCompleteProductRange from "@/components/transport-complete-product-range"
import TransportSuccessStories from "@/components/transport-success-stories"
import TransportBrandPromo from "@/components/transport-brand-promo"
import TransportBenefits from "@/components/transport-benefits"
import TransportHelpSection from "@/components/transport-help-section"
import TransportCTA from "@/components/transport-cta"

export default function TransportPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-[60px]">
        <TransportHero />
        <TransportProducts />
        <TransportCompleteProductRange />
        <TransportSuccessStories />
        <TransportBrandPromo />
        <TransportBenefits />
        <TransportHelpSection />
        <TransportCTA />
        <Footer />
      </div>
    </main>
  )
}

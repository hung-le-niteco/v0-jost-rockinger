import Header from "@/components/header"
import Footer from "@/components/footer"
import HydraulicsHero from "@/components/hydraulics-hero"
import HydraulicsProducts from "@/components/hydraulics-products"
import HydraulicsCompany from "@/components/hydraulics-company"
import HydraulicsProductFinder from "@/components/hydraulics-product-finder"
import HydraulicsServices from "@/components/hydraulics-services"
import HydraulicsBenefits from "@/components/hydraulics-benefits"
import HydraulicsCTA from "@/components/hydraulics-cta"

export default function HydraulicsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-[60px]">
        <HydraulicsHero />
        <HydraulicsCompany />
        <HydraulicsProductFinder />
        <HydraulicsProducts />
        <HydraulicsServices />
        <HydraulicsBenefits />
        <HydraulicsCTA />
        <Footer />
      </div>
    </main>
  )
}

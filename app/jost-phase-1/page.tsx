import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import MarketLeadershipSection from "@/components/market-leadership-section"
import IndustriesSection from "@/components/industries-section"
import FiveBrandsSection from "@/components/five-brands-section"
import ContentGrid from "@/components/content-grid"
import NewsSection from "@/components/news-section"
import CareerTrustSection from "@/components/career-trust-section"
import StockPriceSection from "@/components/stock-price-section"
import BrandSection from "@/components/brand-section"
import Footer from "@/components/footer"
import MobilityFutureSection from "@/components/mobility-future-section"
import CoreBrandsNewsSection from "@/components/core-brands-news-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-[60px]">
        <HeroSection />
        <MarketLeadershipSection />
        <IndustriesSection />
        <FiveBrandsSection />
        <ContentGrid />
        <MobilityFutureSection />
        <NewsSection />
        <CareerTrustSection />
        <CoreBrandsNewsSection />
        <StockPriceSection />
        <BrandSection />
        <Footer />
      </div>
    </main>
  )
}

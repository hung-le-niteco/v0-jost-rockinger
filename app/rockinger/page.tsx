import RockingerHeader from "@/components/rockinger-header"
import RockingerCarousel from "@/components/rockinger-carousel"
import RockingerFeaturedCategories from "@/components/rockinger-featured-categories"
import RockingerGoldStandard from "@/components/rockinger-gold-standard"
import CoreBrandsNewsSection from "@/components/core-brands-news-section"
import RockingerBusinessLines from "@/components/rockinger-business-lines"
import RockingerFooter from "@/components/rockinger-footer"

export const metadata = {
  title: "ROCKINGER Agriculture - Premium Coupling Systems & Equipment",
  description:
    "ROCKINGER Agriculture - Leading supplier of coupling systems, hitch equipment, and agricultural machinery. Quality and innovation since 1875.",
  keywords: "agriculture, coupling systems, hitch systems, farming equipment, ROCKINGER",
}

export default function RockingerPage() {
  return (
    <main className="min-h-screen">
      <RockingerHeader />
      <div>
        <RockingerCarousel />
        <RockingerGoldStandard />
        <RockingerFeaturedCategories />
        <CoreBrandsNewsSection />
        <RockingerBusinessLines />
        <RockingerFooter />
      </div>
    </main>
  )
}

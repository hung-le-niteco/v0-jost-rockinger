import Header from "@/components/header"
import Footer from "@/components/footer"
import JostBrandHero from "@/components/jost-brand-hero"
import JostBrandOverview from "@/components/jost-brand-overview"
import JostBrandCategories from "@/components/jost-brand-categories"
import JostBrandSolutions from "@/components/jost-brand-solutions"
import JostBrandStats from "@/components/jost-brand-stats"
import JostBrandInsights from "@/components/jost-brand-insights"
import JostBrandCTA from "@/components/jost-brand-cta"
import Breadcrumb from "@/components/breadcrumb"

export default function JostBrandPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-[60px]">
        <JostBrandHero />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Transport", href: "/transport" },
            { label: "JOST", href: "/brand/jost" },
          ]}
        />
        <JostBrandOverview />
        <JostBrandCategories />
        <JostBrandSolutions />
        <JostBrandStats />
        <JostBrandInsights />
        <JostBrandCTA />
        <Footer />
      </div>
    </main>
  )
}

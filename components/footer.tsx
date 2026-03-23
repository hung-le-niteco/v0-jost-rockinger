import { ExternalLink, Facebook, Linkedin } from "lucide-react"
import Image from "next/image"

export { Footer }
export default function Footer() {
  return (
    <footer className="bg-jost-blue text-white">
      <div className="bg-jost-orange h-2" />

      <div className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-12 mb-12">
            <div>
              <div className="bg-white rounded-md p-3 inline-block px-0 py-0">
                <Image
                  src="/images/jost-umbrellabrand.png"
                  alt="JOST logo"
                  width={120}
                  height={48}
                  className="w-auto h-10 py-1.5 px-3"
                />
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-sidebar-ring font-bold">Products</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/" className="hover:text-jost-orange transition-colors text-card font-semibold text-base">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-jost-orange transition-colors text-card font-semibold text-base">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    e-Catalogue
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    PDF-Downloads
                  </a>
                </li>
                <li>
                  <a
                    href="/transport"
                    className="text-card font-semibold text-base hover:text-jost-orange transition-colors"
                  >
                    JOST
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    ROCKINGER
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    TRIDEC
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Quicke
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-card font-semibold text-base hover:text-jost-orange transition-colors flex items-center gap-1"
                  >
                    Hyva
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sidebar-ring font-bold">Corporate</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/about-us"
                    className="text-card font-semibold text-base hover:text-jost-orange transition-colors"
                  >
                    Our company
                  </a>
                </li>
                <li>
                  <a
                    href="/investors"
                    className="text-card font-semibold text-base hover:text-jost-orange transition-colors"
                  >
                    Investor Relations
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Our brands
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Mediacenter
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-card font-semibold text-base hover:text-jost-orange transition-colors flex items-center gap-1"
                  >
                    Career
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sidebar-ring font-bold">Career</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-card font-semibold text-base hover:text-jost-orange transition-colors flex items-center gap-1"
                  >
                    Apply
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-card font-semibold text-base hover:text-jost-orange transition-colors flex items-center gap-1"
                  >
                    Insights
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-card font-semibold text-base hover:text-jost-orange transition-colors flex items-center gap-1"
                  >
                    Dates
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-card font-semibold text-base hover:text-jost-orange transition-colors flex items-center gap-1"
                  >
                    Contact
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sidebar-ring font-bold">Informations</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Packing Material
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Electrocoating
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Dealers & Parts Centres
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    JOST Truck Stop Training
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Imprint
                  </a>
                </li>
                <li>
                  <a href="#" className="text-card font-semibold text-base hover:text-jost-orange transition-colors">
                    Privacy Statement
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">©2025 JOST Company. All rights reserved.</p>

            <div className="flex items-center gap-4">
              <a href="#" className="text-white/60 hover:text-jost-orange transition-colors" aria-label="X (Twitter)">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    className=""
                    d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                  />
                </svg>
              </a>
              <a href="#" className="text-white/60 hover:text-jost-orange transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-jost-orange transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { ExternalLink, Facebook, Linkedin } from "lucide-react"
import Image from "next/image"

export default function RockingerFooter() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="bg-jost-orange h-1" />

      <div className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-xl font-bold text-jost-orange mb-4">ROCKINGER</h3>
              <p className="text-gray-400 text-sm">
                Leading the industry with innovative coupling systems and agricultural solutions since 1875.
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-jost-orange font-bold">Products</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    Coupling Systems
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    Hitch Systems
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    Bale Wrappers
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    Equipment
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-jost-orange font-bold">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    Our History
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-jost-orange font-bold">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors">
                    News
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2025 ROCKINGER Agriculture. All rights reserved.</p>

            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors" aria-label="X (Twitter)">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-jost-orange transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

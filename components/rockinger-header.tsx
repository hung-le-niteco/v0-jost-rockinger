"use client"

import { Menu, MapPin, Search, Globe, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"

export default function RockingerHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { label: "Products", href: "/rockinger/products", hasSubmenu: true },
    { label: "About Us", href: "/rockinger/about" },
    { label: "News", href: "/rockinger/news" },
    { label: "Contact", href: "/rockinger/contact" },
    { label: "Career", href: "/rockinger/career" },
  ]

  const productSubmenu = {
    pdfDownloads: [
      "Product Flyer",
      "Mounting and Operating Instructions",
      "Repair Manuals",
      "Technical info",
      "Product Catalogue",
    ],
    hitchesAndMore: [
      "Calculation",
      "Towing Hitch",
      "Drawbar",
      "Piton Fix",
      "Ball Hitch",
      "Ladder",
      "Hitch Support",
      "Calotte and towing eyes",
      "Accessories",
      "Spare parts (for discontinued models)",
    ],
    threePointLinkage: [
      "Top Links and Lift Rods",
      "Lower Link Arms",
      "Lower Link Arm Stabilisers",
      "Quick Coupler Hooks",
      "Rear Hitches and Drawbars",
      "Front Linkages",
      "Replaceable Ball End Coupling",
      "Accessories and spare parts",
      "LHLink – Pivoting Front Linkage",
    ],
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-jost-orange z-50">
        <div className="mx-auto">
          <div className="flex items-stretch justify-between h-16 px-6">
            {/* Left Side: Logo + Navigation */}
            <div className="flex items-stretch gap-0">
              {/* Logo */}
              <div className="flex items-center pr-4 border-r border-white/20">
                <a href="/" className="flex items-center gap-2">
                  <img src="/rockinger-logo-white.webp" alt="ROCKINGER" className="h-8 w-auto" />
                  <span className="text-white text-xl font-normal">Agriculture</span>
                </a>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-stretch">
                {navItems.map((item) => (
                  <div key={item.label} className="relative group">
                    <button
                      style={{
                        fontFamily: "Calibri",
                        fontSize: "20px",
                        fontWeight: 600,
                      }}
                      className="text-white px-6 h-full flex items-center gap-2 hover:bg-jost-green-dark transition-colors duration-300 group-hover:bg-jost-green-dark cursor-pointer"
                    >
                      {item.label}
                      {item.hasSubmenu && <ChevronDown className="w-5 h-5" />}
                    </button>

                    {/* Products Dropdown Menu */}
                    {item.hasSubmenu && (
                      <div className="absolute left-0 top-full hidden group-hover:grid grid-cols-3 gap-6 bg-white shadow-lg p-8 min-w-max">
                        {/* Column 1 - PDF Downloads */}
                        <div>
                          <h3 className="text-jost-orange font-bold text-lg mb-4">PDF-Downloads</h3>
                          <ul className="space-y-2">
                            {productSubmenu.pdfDownloads.map((item) => (
                              <li key={item}>
                                <a href="#" className="text-gray-700 hover:text-jost-orange transition-colors">
                                  {item}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Column 2 - Hitches and more */}
                        <div>
                          <h3 className="text-jost-orange font-bold text-lg mb-4">Hitches and more</h3>
                          <ul className="space-y-2">
                            {productSubmenu.hitchesAndMore.map((item) => (
                              <li key={item}>
                                <a href="#" className="text-gray-700 hover:text-jost-orange transition-colors">
                                  {item}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Column 3 - Three-point Linkage */}
                        <div>
                          <h3 className="text-jost-orange font-bold text-lg mb-4">Three-point linkage and more</h3>
                          <ul className="space-y-2">
                            {productSubmenu.threePointLinkage.map((item) => (
                              <li key={item}>
                                <a href="#" className="text-gray-700 hover:text-jost-orange transition-colors">
                                  {item}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            {/* Right Side: Icons */}
            <div className="flex items-center gap-4">
              <button aria-label="Find location" className="text-white hover:text-white/80 transition-colors hidden md:block p-1">
                <MapPin className="w-5 h-5" />
              </button>
              <button aria-label="Search" className="text-white hover:text-white/80 transition-colors hidden md:block p-1">
                <Search className="w-5 h-5" />
              </button>
              <button aria-label="Language" className="text-white hover:text-white/80 transition-colors hidden md:block p-1">
                <Globe className="w-5 h-5" />
              </button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-white hover:bg-jost-orange/80"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-white/20 bg-jost-orange/95">
              <nav className="flex flex-col divide-y divide-white/20">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-white font-medium px-6 py-4 hover:bg-white/10 transition-colors uppercase tracking-wide text-sm"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  )
}

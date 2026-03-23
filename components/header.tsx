"use client"

import { Menu, MapPin, Search, Globe, X, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"

type MenuItem = string | { title: string; items: string[] }
type HoveredTab = "jost-world" | "transport" | "agriculture" | "hydraulics" | "corporate" | null

const corporateMenuData: Record<string, MenuItem[]> = {
  "About Us": ["Executive Board", "Global Locations"],
  People: [],
  Investors: [
    {
      title: "Why invest",
      items: ["Strategy", "Financial Indicators", "Factsheets"],
    },
    {
      title: "Our Stock",
      items: ["Share price", "Basic information", "Shareholder structure"],
    },
    {
      title: "Financial News",
      items: ["Corporate news", "Ad hoc announcements", "Managers' transactions", "Voting rights notifications"],
    },
    {
      title: "Events & Publications",
      items: ["Financial Reports", "Annual General Meeting"],
    },
    {
      title: "Corporate Governance",
      items: [
        "Corporate Governance statement",
        "Declaration of compliance",
        "Remuneration",
        "Articles of association",
        "Rules of Procedure",
      ],
    },
  ],
  "Suppliers' Corner": [
    "General Terms & Conditions of Purchase",
    "Code of Conduct",
    "Supplier Evaluation Guideline",
    "Q&A Requirements",
    "Logistic Type of Policy",
    "JOST Web Label",
    "Supplier Portal",
  ],
  Sustainability: [
    "Sustainability Strategy",
    "Environmental Policy",
    "Social Responsibility",
    "Ethics & Compliance",
    "Supply Chain",
    "ESG Reports",
  ],
  "News & Media": ["Press Releases", "Publications", "Events Calendar"],
}

const menuMappings = buildMenuMappings()

function createSlug(text: string): string {
  return (
    "#" +
    text
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
  )
}

function buildMenuMappings(): Record<string, "corporate" | "transport" | "agriculture" | "hydraulics"> {
  const mappings: Record<string, "corporate" | "transport" | "agriculture" | "hydraulics"> = {}

  // Build hash mappings from corporateMenuData
  Object.keys(corporateMenuData).forEach((section) => {
    mappings[createSlug(section)] = "corporate"

    corporateMenuData[section].forEach((item) => {
      if (typeof item === "string") {
        mappings[createSlug(item)] = "corporate"
      } else {
        mappings[createSlug(item.title)] = "corporate"
        item.items.forEach((subItem) => {
          mappings[createSlug(subItem)] = "corporate"
        })
      }
    })
  })

  // Corporate pages
  mappings["/"] = "corporate"
  mappings["/about-us"] = "corporate"
  mappings["/people"] = "corporate"
  mappings["/investors"] = "corporate"
  mappings["/suppliers-corner"] = "corporate"
  mappings["/sustainability"] = "corporate"
  mappings["/news-media"] = "corporate"
  mappings["/executive-board"] = "corporate"
  mappings["/corporate"] = "corporate"

  // Transport pages
  mappings["/transport"] = "transport"
  mappings["/category"] = "transport"
  mappings["/products"] = "products"

  // Agriculture pages
  mappings["/agriculture"] = "agriculture"

  // Hydraulics pages
  mappings["/hydraulics"] = "hydraulics"

  return mappings
}

export { Header }
export default function Header() {
  const [isCorporateMenuOpen, setIsCorporateMenuOpen] = useState(false)
  const [hoveredSection, setHoveredSection] = useState<string>("About Us")
  const [temporaryActiveMenu, setTemporaryActiveMenu] = useState<
    "corporate" | "transport" | "agriculture" | "hydraulics" | "corporate-sub" | null
  >(null)
  const [hoveredTab, setHoveredTab] = useState<HoveredTab>(null)
  const [currentHash, setCurrentHash] = useState("")
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    setCurrentHash(window.location.hash)

    const handleHashChange = () => {
      setCurrentHash(window.location.hash)
    }

    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  const getActiveMenu = (): "corporate" | "transport" | "agriculture" | "hydraulics" | "corporate-sub" => {
    if (pathname === "/hydraulics") {
      return "hydraulics"
    }
    if (pathname === "/transport") {
      return "transport"
    }
    if (pathname === "/agriculture") {
      return "agriculture"
    }
    if (pathname.startsWith("/category/") || pathname.startsWith("/products/")) {
      return "transport"
    }

    // These pages should show CORPORATE tab as active instead of JOST WORLD
    if (
      pathname.startsWith("/investors") ||
      pathname.startsWith("/about-us") ||
      pathname.startsWith("/sustainability") ||
      pathname.startsWith("/suppliers-corner") ||
      pathname.startsWith("/news-media") ||
      pathname.startsWith("/executive-board") ||
      pathname.startsWith("/people")
    ) {
      return "corporate-sub"
    }

    if (currentHash && menuMappings[currentHash]) {
      return menuMappings[currentHash]
    }

    for (const path in menuMappings) {
      if (path.startsWith("/") && pathname.startsWith(path)) {
        return menuMappings[path]
      }
    }

    return "corporate"
  }

  const activeMenu = getActiveMenu()
  const displayActiveMenu = temporaryActiveMenu || activeMenu

  const getSeparatorColor = (): string => {
    // Priority: hovered tab > active menu
    if (hoveredTab === "jost-world") return "bg-black"
    if (hoveredTab === "transport") return "bg-jost-blue"
    if (hoveredTab === "agriculture") return "bg-jost-orange"
    if (hoveredTab === "hydraulics") return "bg-yellow-500"
    if (hoveredTab === "corporate" || isCorporateMenuOpen) return "bg-jost-gray"

    // Fall back to active menu colors
    if (displayActiveMenu === "corporate") return "bg-black"
    if (displayActiveMenu === "corporate-sub") return "bg-jost-gray"
    if (displayActiveMenu === "transport") return "bg-nav-transport"
    if (displayActiveMenu === "agriculture") return "bg-jost-orange"
    if (displayActiveMenu === "hydraulics") return "bg-yellow-500"

    return "bg-black"
  }

  const closeCorporateMenu = () => {
    setIsCorporateMenuOpen(false)
    setTemporaryActiveMenu(null)
  }

  const handleCorporateMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout)
      setHoverTimeout(null)
    }
    setTemporaryActiveMenu("corporate")
    setIsCorporateMenuOpen(true)
    setHoveredSection("About Us")
  }

  const handleCorporateMouseLeave = () => {
    const timeout = setTimeout(() => {
      setIsCorporateMenuOpen(false)
      setTemporaryActiveMenu(null)
    }, 200)
    setHoverTimeout(timeout)
  }

  const handleDropdownMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout)
      setHoverTimeout(null)
    }
  }

  const handleDropdownMouseLeave = () => {
    const timeout = setTimeout(() => {
      setIsCorporateMenuOpen(false)
      setTemporaryActiveMenu(null)
    }, 200)
    setHoverTimeout(timeout)
  }

  const handleSectionHover = (section: string) => {
    setHoveredSection(section)
  }

  const getItemTitle = (item: MenuItem): string => {
    return typeof item === "string" ? item : item.title
  }

  const hasSubItems = (item: MenuItem): boolean => {
    return typeof item !== "string" && "items" in item
  }

  const getSubItems = (item: MenuItem): string[] => {
    return typeof item !== "string" && "items" in item ? item.items : []
  }

  const getSectionUrl = (section: string): string => {
    switch (section) {
      case "Investors":
        return "/investors"
      case "Sustainability":
        return "https://v0-jostcms-sustainability.vercel.app/sustainability"
      case "About Us":
        return "/about-us"
      case "People":
        return "/people"
      case "Suppliers' Corner":
        return "/suppliers-corner"
      case "News & Media":
        return "/news-media"
      default:
        return createSlug(section)
    }
  }

  const getItemUrl = (item: MenuItem, section: string): string => {
    const title = getItemTitle(item)
    if (section === "Investors") {
      switch (title) {
        case "Why invest":
          return "/investors/why-invest"
        case "Events & Publications":
          return "/investors/events-publications"
        case "Our Stock":
          return "/investors/our-stock"
        case "Financial News":
          return "/investors/financial-news"
        case "Corporate Governance":
          return "/investors/corporate-governance"
        default:
          return "#"
      }
    }
    switch (title) {
      case "Executive Board":
        return "/executive-board"
      case "Global Locations":
        return "https://v0-jostcms-contact.vercel.app/global-location"
      case "Press Releases":
        return "/press-releases"
      case "Publications":
        return "/news-media#publications"
      case "Events Calendar":
        return "/news-media/events-calendar"
      case "General Terms & Conditions of Purchase":
        return "/suppliers-corner/general-terms-conditions-of-purchase"
      case "Code of Conduct":
        return "/suppliers-corner/code-of-conduct"
      case "Supplier Evaluation Guideline":
        return "/suppliers-corner/supplier-evaluation-guideline"
      case "Q&A Requirements":
        return "/suppliers-corner/qa-requirements"
      case "Logistic Type of Policy":
        return "/suppliers-corner/logistic-type-of-policy"
      case "JOST Web Label":
        return "/suppliers-corner/jost-web-label"
      default:
        return createSlug(title)
    }
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-popover z-50 transition-all duration-300">
        <div className="mx-auto">
          <div className="flex items-center mb-2">
            {/* Logo */}
            <div className="flex w-[212px] items-center bg-white px-8 rounded">
              <a href="/">
                <Image
                  src="/images/jost-umbrellabrand.jpg"
                  alt="JOST Logo"
                  width={120}
                  height={48}
                  className="w-auto h-8"
                  priority
                />
              </a>
            </div>

            <nav className="hidden md:flex items-center justify-center gap-0">
              <a
                href="/"
                onMouseEnter={() => setHoveredTab("jost-world")}
                onMouseLeave={() => setHoveredTab(null)}
                className={`uppercase tracking-wide transition-all relative px-16 border-r-0 py-3 text-lg font-semibold ${
                  activeMenu === "corporate"
                    ? "bg-black text-white shadow-inner"
                    : "bg-white text-black hover:bg-black hover:text-white"
                }`}
              >
                JOST WORLD
              </a>
              <a
                href="/transport"
                onMouseEnter={() => setHoveredTab("transport")}
                onMouseLeave={() => setHoveredTab(null)}
                className={`uppercase tracking-wide transition-all mx-0 my-0 relative px-16 py-3 text-lg font-semibold ${
                  activeMenu === "transport"
                    ? "bg-jost-blue text-white shadow-inner"
                    : "bg-card text-black hover:bg-jost-blue hover:text-white"
                }`}
              >
                TRANSPORT
              </a>
              <a
                href="/agriculture"
                onMouseEnter={() => setHoveredTab("agriculture")}
                onMouseLeave={() => setHoveredTab(null)}
                className={`uppercase tracking-wide transition-all relative px-16 py-3 text-lg font-semibold ${
                  activeMenu === "agriculture"
                    ? "bg-jost-orange text-white shadow-inner"
                    : "bg-card text-black hover:bg-jost-orange hover:text-white"
                }`}
              >
                AGRICULTURE
              </a>
              <a
                href="/hydraulics"
                onMouseEnter={() => setHoveredTab("hydraulics")}
                onMouseLeave={() => setHoveredTab(null)}
                className={`uppercase tracking-wide transition-all relative px-16 py-3 text-lg font-semibold ${
                  activeMenu === "hydraulics"
                    ? "bg-yellow-500 text-[#101A28] shadow-inner"
                    : "bg-card text-black hover:bg-yellow-500 hover:text-[#101A28]"
                }`}
                aria-label="Navigate to Hydraulics section"
              >
                HYDRAULICS
              </a>
              <a
                href="/corporate"
                onMouseEnter={() => {
                  setHoveredTab("corporate")
                  handleCorporateMouseEnter()
                }}
                onMouseLeave={() => {
                  setHoveredTab(null)
                  handleCorporateMouseLeave()
                }}
                aria-expanded={isCorporateMenuOpen}
                aria-controls="corporate-menu"
                className={`uppercase tracking-wide transition-all relative px-16 py-3 text-lg font-semibold ${
                  activeMenu === "corporate-sub" || isCorporateMenuOpen
                    ? "bg-jost-gray text-white shadow-inner"
                    : "bg-white text-black hover:bg-jost-gray hover:text-white"
                }`}
              >
                CORPORATE
              </a>
            </nav>

            <div className="flex flex-1 items-center justify-end ml-auto px-6 gap-0 bg-popover py-1.5">
              <button aria-label="Find location" className="text-white hover:text-jost-orange transition-colors p-2">
                <MapPin className="w-6 h-6 text-foreground" />
              </button>
              <Link
                href="https://v0-jost-search.vercel.app/search"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Search"
                className="text-white hover:text-jost-orange transition-colors p-2"
              >
                <Search className="w-6 h-6 text-foreground" />
              </Link>
              <button aria-label="Language" className="text-white hover:text-jost-orange transition-colors p-2">
                <Globe className="w-6 h-6 text-foreground" />
              </button>
            </div>

            {/* Hamburger Menu */}
            <Button variant="ghost" size="icon" className="md:hidden text-white">
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
        {displayActiveMenu && (
          <div
            className={`absolute bottom-0 left-0 right-0 h-2 transition-colors duration-300 ${getSeparatorColor()}`}
          />
        )}
      </header>

      {/* Corporate Menu Dropdown */}
      {isCorporateMenuOpen && (
        <>
          {/* Backdrop overlay */}
          <div className="fixed inset-0 bg-black/60 z-40" onClick={closeCorporateMenu} aria-hidden="true" />

          <div
            id="corporate-menu"
            onMouseEnter={handleDropdownMouseEnter}
            onMouseLeave={handleDropdownMouseLeave}
            className="fixed top-[52px] left-0 right-0 bg-white shadow-2xl z-40 animate-in slide-in-from-top duration-300 border-t border-gray-200"
            role="navigation"
            aria-label="Corporate navigation"
          >
            <div className="container mx-auto px-6 py-8">
              <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-12">
                {/* Left Column - All First Level Links */}
                <div className="border-r border-gray-200 pr-8">
                  <h2 className="text-2xl font-bold text-jost-blue mb-6 border-b-2 border-jost-orange pb-2 inline-block">
                    <a
                      href="/corporate"
                      onClick={closeCorporateMenu}
                      className="hover:text-jost-orange transition-colors"
                    >
                      Corporate
                    </a>
                  </h2>
                  <nav className="space-y-1">
                    {Object.keys(corporateMenuData).map((section) => {
                      const hasSub = corporateMenuData[section].length > 0
                      const sectionUrl = getSectionUrl(section)
                      const isExternal = sectionUrl.startsWith("http")
                      return (
                        <Link
                          key={section}
                          href={sectionUrl}
                          onMouseEnter={() => handleSectionHover(section)}
                          onClick={closeCorporateMenu}
                          {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
                          className={`w-full flex items-center justify-between px-4 py-3 text-left text-base font-medium transition-all duration-200 rounded ${
                            hoveredSection === section ? "bg-jost-blue text-white" : "text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          {section}
                          {hasSub && (
                            <ChevronRight
                              className={`w-5 h-5 transition-transform duration-200 ${
                                hoveredSection === section ? "translate-x-1" : ""
                              }`}
                            />
                          )}
                        </Link>
                      )
                    })}
                  </nav>
                </div>

                {/* Right Column - Second Level Links (updates on hover) */}
                <div className="min-h-[300px]">
                  {hoveredSection && corporateMenuData[hoveredSection]?.length > 0 && (
                    <div className="animate-in fade-in duration-200">
                      <h3 className="text-xl font-bold text-jost-blue mb-6 border-b-2 border-jost-orange pb-2 inline-block">
                        <Link
                          href={getSectionUrl(hoveredSection)}
                          onClick={closeCorporateMenu}
                          {...(getSectionUrl(hoveredSection).startsWith("http") && {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          })}
                          className="hover:text-jost-orange transition-colors"
                        >
                          {hoveredSection}
                        </Link>
                      </h3>
                      <div
                        className={
                          hoveredSection === "Investors"
                            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1"
                            : "flex flex-col space-y-1"
                        }
                      >
                        {corporateMenuData[hoveredSection].map((item, index) => {
                          const title = getItemTitle(item)
                          const hasChildren = hasSubItems(item)
                          const subItems = getSubItems(item)
                          const itemUrl = getItemUrl(item, hoveredSection)
                          const isItemExternal = itemUrl.startsWith("http")

                          return (
                            <div key={index}>
                              {/* Second level item */}
                              <Link
                                href={itemUrl}
                                onClick={closeCorporateMenu}
                                {...(isItemExternal && { target: "_blank", rel: "noopener noreferrer" })}
                                className="block px-3 py-3 text-base font-semibold text-gray-800 hover:text-jost-orange hover:bg-gray-50 rounded transition-all duration-200"
                              >
                                {title}
                              </Link>
                              {/* Third level items if any */}
                              {hasChildren && subItems.length > 0 && (
                                <div className="ml-3 mt-1 space-y-1 border-l-2 border-gray-200 pl-3">
                                  {subItems.map((subItem, subIndex) => (
                                    <Link
                                      key={subIndex}
                                      href={createSlug(subItem)}
                                      onClick={closeCorporateMenu}
                                      className="block py-1.5 text-sm text-gray-600 hover:text-jost-orange transition-colors"
                                    >
                                      {subItem}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                  {/* Empty state when section has no items */}
                  {hoveredSection && corporateMenuData[hoveredSection]?.length === 0 && (
                    <div className="flex items-center justify-center h-full text-gray-400">
                      <p>Visit the {hoveredSection} page for more information</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Close button */}
              <button
                onClick={closeCorporateMenu}
                className="absolute top-6 right-6 text-gray-600 hover:text-jost-orange transition-colors p-2"
                aria-label="Close corporate menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        </>
      )}
    </>
  )
}

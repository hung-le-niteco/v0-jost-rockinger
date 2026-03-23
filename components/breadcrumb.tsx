"use client"

import { ChevronRight, Home } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useMemo } from "react"

interface BreadcrumbItem {
  label: string
  href: string
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[]
  variant?: "light" | "dark"
}

const navigationHierarchy: Record<string, { label: string; parent?: string; href: string }> = {
  "/": { label: "Home", href: "/" },
  "/about-us": { label: "About Us", href: "/about-us" },
  "/investors": { label: "Investors", href: "/investors" },
  "/investors/events-publications": {
    label: "Events & Publications",
    parent: "/investors",
    href: "/investors/events-publications",
  },
  "/investors/financial-news": {
    label: "Financial News",
    parent: "/investors",
    href: "/investors/financial-news",
  },
  "/transport": { label: "Transport", href: "/transport" },
  "/category/coupling-systems": { label: "Coupling Systems", parent: "/transport", href: "/category/coupling-systems" },
  "/products/jsk37u-fifth-wheel": {
    label: "Fifth Wheel Systems",
    parent: "/category/coupling-systems",
    href: "/products/jsk37u-fifth-wheel",
  },
}

export { Breadcrumb }
export default function Breadcrumb({ items, variant = "light" }: BreadcrumbProps = {}) {
  const pathname = usePathname()

  const breadcrumbs = useMemo(() => {
    // If custom items are provided, use them
    if (items && items.length > 0) {
      return items.map((item, index) => ({
        ...item,
        isLast: index === items.length - 1,
      }))
    }

    // Don't show breadcrumbs on homepage
    if (pathname === "/") return []

    const crumbs: Array<{ label: string; href: string; isLast?: boolean }> = []

    // Check if we have a direct mapping for this path
    if (navigationHierarchy[pathname]) {
      // Build the trail by following parent references
      let currentPath: string | undefined = pathname
      const trail: Array<{ label: string; href: string }> = []

      while (currentPath) {
        const node = navigationHierarchy[currentPath]
        if (node) {
          trail.unshift({ label: node.label, href: node.href })
          currentPath = node.parent
        } else {
          break
        }
      }

      // Add home at the beginning
      crumbs.push({ label: "Home", href: "/" })
      // Add the rest of the trail
      trail.forEach((item, index) => {
        if (item.href !== "/") {
          crumbs.push({
            ...item,
            isLast: index === trail.length - 1,
          })
        }
      })
    } else if (pathname.startsWith("/products/jsk37u-fifth-wheel/")) {
      const productCode = pathname.split("/").pop()
      const decodedProductCode = productCode ? decodeURIComponent(productCode) : ""

      crumbs.push(
        { label: "Home", href: "/" },
        { label: "Transport", href: "/transport" },
        { label: "Coupling Systems", href: "/category/coupling-systems" },
        { label: "Fifth Wheel Systems", href: "/products/jsk37u-fifth-wheel" },
        { label: decodedProductCode, href: pathname, isLast: true },
      )
    } else {
      const segments = pathname.split("/").filter(Boolean)
      crumbs.push({ label: "Home", href: "/" })

      let currentPath = ""
      segments.forEach((segment, index) => {
        currentPath += `/${segment}`

        // Format segment label
        const label = segment
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ")

        crumbs.push({
          label,
          href: currentPath,
          isLast: index === segments.length - 1,
        })
      })
    }

    return crumbs
  }, [pathname, items])

  // Don't render if no breadcrumbs
  if (breadcrumbs.length === 0) return null

  if (items) {
    return (
      null
    )
  }

  return (
    <nav aria-label="Breadcrumb" className="bg-white border-b border-gray-200 py-3 shadow-sm">
      <div className="container mx-auto px-6">
        <ol className="flex items-center gap-2 text-sm">
          {breadcrumbs.map((crumb, index) => (
            <li key={crumb.href} className="flex items-center gap-2">
              {index > 0 && <ChevronRight className="w-4 h-4 text-gray-400" />}
              {index === 0 && <Home className="w-4 h-4 text-jost-blue" />}
              {crumb.isLast ? (
                <span className="text-gray-600 font-medium">{crumb.label}</span>
              ) : (
                <Link
                  href={crumb.href}
                  className="text-jost-blue hover:text-jost-orange transition-colors font-medium hover:underline"
                >
                  {crumb.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Download, FileText, ChevronDown, ChevronRight } from "lucide-react"
import Image from "next/image"

type Language = {
  code: string
  flag: string
  name: string
}

type Document = {
  id: string
  name: string
  description: string
  date: string
  languages: Language[]
  type: string
}

type DocumentGroup = {
  name: string
  documents: Document[]
}

type CategoryDocuments = {
  category: string
  groups: DocumentGroup[]
}

type BrandDocuments = {
  brand: string
  logo: string
  productCategories: {
    name: string
    documentsByType: {
      type: string
      groups: DocumentGroup[]
    }[]
  }[]
}

const documentTypes = [
  { id: "productflyer", label: "Product Flyer" },
  { id: "mounting", label: "Mounting and Operating Instructions" },
  { id: "repair", label: "Repair Manuals" },
  { id: "technical", label: "Technical Information" },
  { id: "catalog", label: "Product catalogue" },
]

const languages: Language[] = [
  { code: "en", flag: "🇬🇧", name: "English" },
  { code: "de", flag: "🇩🇪", name: "German" },
  { code: "fr", flag: "🇫🇷", name: "French" },
  { code: "es", flag: "🇪🇸", name: "Spanish" },
  { code: "it", flag: "🇮🇹", name: "Italian" },
  { code: "pl", flag: "🇵🇱", name: "Polish" },
  { code: "nl", flag: "🇳🇱", name: "Dutch" },
  { code: "pt", flag: "🇵🇹", name: "Portuguese" },
]

const brandDocuments: BrandDocuments[] = [
  {
    brand: "JOST",
    logo: "/images/jost-logo-blue.jpg",
    productCategories: [
      {
        name: "Truck & Trailer",
        documentsByType: [
          {
            type: "productflyer",
            groups: [
              {
                name: "JOST World Portfolio",
                documents: [
                  {
                    id: "jost-innovation",
                    name: "JOST Innovation",
                    description: "Smart Systems for Trucks and Trailers",
                    date: "08/2022",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
              {
                name: "Customer-specific Information",
                documents: [
                  {
                    id: "handbook-daf",
                    name: "Handbook Truck seller DAF",
                    description: "",
                    date: "11/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "it", flag: "🇮🇹", name: "Italian" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "handbook-iveco",
                    name: "Handbook Truck seller IVECO",
                    description: "",
                    date: "08/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "handbook-man",
                    name: "Handbook Truck seller MAN",
                    description: "",
                    date: "09/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "nl", flag: "🇳🇱", name: "Dutch" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "handbook-mercedes",
                    name: "Handbook Truck seller Mercedes-Benz",
                    description: "",
                    date: "09/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "handbook-renault",
                    name: "Handbook Truck seller Renault",
                    description: "",
                    date: "10/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "handbook-scania",
                    name: "Handbook Truck seller SCANIA",
                    description: "",
                    date: "07/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "handbook-volvo",
                    name: "Handbook Truck seller Volvo",
                    description: "",
                    date: "09/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "sensor-man",
                    name: "Sensor fifth wheel coupling for MAN",
                    description: "",
                    date: "07/2024",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
              {
                name: "Branch-specific Information",
                documents: [
                  {
                    id: "special-transport",
                    name: "Systems and solutions",
                    description: "for special transport",
                    date: "03/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
              {
                name: "Systems for Truck and Trailer",
                documents: [
                  {
                    id: "kks",
                    name: "KKS",
                    description: "",
                    date: "08/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "kks-cool",
                    name: "KKS Cool",
                    description: "",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "jsk80-kks",
                    name: "JSK80 KKS",
                    description: "",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
              {
                name: "Truck",
                documents: [
                  {
                    id: "flashtronic",
                    name: "FlashTronic",
                    description: "Safe locking check with sensor",
                    date: "01/2009",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "lubricant-bio",
                    name: "JOST High-performance-lubricant Bio",
                    description: "",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "jsk34",
                    name: "JSK 34",
                    description: "Super lightweight, safe and reliable",
                    date: "11/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "jsk36d",
                    name: "JSK 36 D Air Release",
                    description: "",
                    date: "11/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "jsk36dv",
                    name: "JSK 36DV",
                    description: "Light-weight, versatile, proven",
                    date: "02/2017",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "jsk52",
                    name: "JSK 52",
                    description: "Heavy Duty fifth wheel coupling",
                    date: "07/2013",
                    languages: [{ code: "en", flag: "🇬🇧", name: "English" }],
                    type: "productflyer",
                  },
                  {
                    id: "jskdh",
                    name: "JSK DH",
                    description: "The simplest dual height fifth wheel system on the market",
                    date: "11/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "jsksl",
                    name: "JSK SL",
                    description: "The new slider",
                    date: "04/2008",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "kingpinfinder",
                    name: "King Pin Finder",
                    description: "Coupling safely – visibly great.",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "lubetronic1point",
                    name: "LubeTronic 1Point",
                    description: "Always lubricated safely",
                    date: "03/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "lubetronic5point",
                    name: "LubeTronic 5Point",
                    description: "The central lubrication system for fifth wheel couplings",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "spareparts",
                    name: "Original spare parts",
                    description: "Better safe than sorry!",
                    date: "09/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "nl", flag: "🇳🇱", name: "Dutch" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "protechslider",
                    name: "ProTech Slider",
                    description: "Less weight and more robust",
                    date: "11/2015",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "repairkits",
                    name: "Repairkits",
                    description: "Original spare parts",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "sks",
                    name: "SKS",
                    description: "Sensor-Coupling-System with remote display",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "wearlimitgauges",
                    name: "Wear Limit Gauges",
                    description: "",
                    date: "10/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "pt", flag: "🇵🇹", name: "Portuguese" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
              {
                name: "Trailer",
                documents: [
                  {
                    id: "droplegs",
                    name: "Drop legs",
                    description: "",
                    date: "01/2023",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "klk",
                    name: "KLK",
                    description: "ball bearing turntable",
                    date: "02/2019",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "klkdr",
                    name: "KLK DR",
                    description: "Double-row Ball Bearing Turntables",
                    date: "11/2019",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "kz1012",
                    name: "KZ1012-08",
                    description: "Spare parts kit for dealers",
                    date: "11/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "modulb",
                    name: "MODUL B",
                    description: "Order System for Dealers with Comparison List",
                    date: "11/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "modulca",
                    name: "MODUL CA",
                    description: "The new generation of aluminium landing gears",
                    date: "11/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "modulcs",
                    name: "MODUL CS",
                    description: "Stabilizer leg",
                    date: "09/2016",
                    languages: [
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "moduledrive",
                    name: "Modul E-Drive",
                    description: "The electric landing gear for increased comfort and safety at the touch of a button",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "optima",
                    name: "OPTIMA",
                    description: "Weight-optimised landing gear for long-distance transport",
                    date: "05/2025",
                    languages: [{ code: "en", flag: "🇬🇧", name: "English" }],
                    type: "productflyer",
                  },
                  {
                    id: "optimal500",
                    name: "OPTIMA - L500",
                    description: "Cross-reference list",
                    date: "07/2019",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "telescopic",
                    name: "Telescopic landing gears",
                    description: "Our experience, your benefit! Proven millions of times over.",
                    date: "04/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "productflyer",
                  },
                  {
                    id: "toolsaids",
                    name: "Tools and aids",
                    description: "for JOST, ROCKINGER and TRIDEC products",
                    date: "04/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                      { code: "nl", flag: "🇳🇱", name: "Dutch" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
            ],
          },
          {
            type: "mounting",
            groups: [
              {
                name: "Fifth Wheel Couplings",
                documents: [
                  {
                    id: "jsk-mounting-guide",
                    name: "JSK Series Mounting Guide",
                    description: "Complete installation instructions",
                    date: "01/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                    ],
                    type: "mounting",
                  },
                ],
              },
              {
                name: "Landing Gear",
                documents: [
                  {
                    id: "modul-mounting",
                    name: "MODUL Series Installation",
                    description: "Step-by-step mounting instructions",
                    date: "03/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "mounting",
                  },
                ],
              },
            ],
          },
          {
            type: "repair",
            groups: [
              {
                name: "Fifth Wheel Couplings",
                documents: [
                  {
                    id: "jsk-repair",
                    name: "JSK Repair Manual",
                    description: "Maintenance and repair procedures",
                    date: "02/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "repair",
                  },
                ],
              },
            ],
          },
          {
            type: "technical",
            groups: [
              {
                name: "Specifications",
                documents: [
                  {
                    id: "tech-specs",
                    name: "Technical Specifications Overview",
                    description: "Complete technical data",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                    ],
                    type: "technical",
                  },
                ],
              },
            ],
          },
          {
            type: "catalog",
            groups: [
              {
                name: "Product Catalogs",
                documents: [
                  {
                    id: "main-catalog",
                    name: "JOST Main Catalog 2025",
                    description: "Complete product range",
                    date: "01/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                      { code: "fr", flag: "🇫🇷", name: "French" },
                      { code: "es", flag: "🇪🇸", name: "Spanish" },
                    ],
                    type: "catalog",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "Container Systems",
        documentsByType: [
          {
            type: "productflyer",
            groups: [
              {
                name: "Container Handling",
                documents: [
                  {
                    id: "container-twist",
                    name: "Twist Locks",
                    description: "Container securing systems",
                    date: "04/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "Axle Systems",
        documentsByType: [
          {
            type: "productflyer",
            groups: [
              {
                name: "Steering Systems",
                documents: [
                  {
                    id: "axle-steering",
                    name: "Self-Steering Axle Systems",
                    description: "Complete product range",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    brand: "ROCKINGER",
    logo: "/images/rockinger-logo-blue.png",
    productCategories: [
      {
        name: "Towing Equipment",
        documentsByType: [
          {
            type: "productflyer",
            groups: [
              {
                name: "Automatic Hitches",
                documents: [
                  {
                    id: "rok-50",
                    name: "ROK 50 Series",
                    description: "Automatic towing hitches",
                    date: "04/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    brand: "TRIDEC",
    logo: "/images/tridec-logo-blue.jpg",
    productCategories: [
      {
        name: "Steering Systems",
        documentsByType: [
          {
            type: "productflyer",
            groups: [
              {
                name: "Hydraulic Steering",
                documents: [
                  {
                    id: "tridec-hydraulic",
                    name: "Hydraulic Steering Systems",
                    description: "Complete product range",
                    date: "05/2025",
                    languages: [
                      { code: "en", flag: "🇬🇧", name: "English" },
                      { code: "de", flag: "🇩🇪", name: "German" },
                    ],
                    type: "productflyer",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]

export default function KnowledgeHubDocuments() {
  const [activeBrand, setActiveBrand] = useState<string>("JOST")
  const [activeCategory, setActiveCategory] = useState<string>("")
  const [activeDocType, setActiveDocType] = useState<string>("productflyer")
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({})

  const currentBrand = brandDocuments.find((b) => b.brand === activeBrand)
  const availableCategories = currentBrand?.productCategories.map((cat) => cat.name) || []

  useEffect(() => {
    if (currentBrand && currentBrand.productCategories.length > 0) {
      setActiveCategory(currentBrand.productCategories[0].name)
    }
  }, [activeBrand, currentBrand])

  // Get current category's documents by type
  const currentCategoryData = currentBrand?.productCategories.find((cat) => cat.name === activeCategory)
  const currentDocTypeData = currentCategoryData?.documentsByType.find((dt) => dt.type === activeDocType)
  const documentGroups = currentDocTypeData?.groups || []

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupName]: prev[groupName] === undefined ? false : !prev[groupName],
    }))
  }

  const isGroupExpanded = (groupName: string) => {
    return expandedGroups[groupName] !== false
  }

  return (
    <section className="py-16 bg-slate-50" id="documents">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Browse Documents by Brand</h2>
            <p className="text-gray-600">Select a brand to view available documentation</p>
          </div>

          {/* Brand Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            {brandDocuments.map((brand) => (
              <button
                key={brand.brand}
                onClick={() => setActiveBrand(brand.brand)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl border-2 transition-all ${
                  activeBrand === brand.brand
                    ? "border-jost-blue bg-jost-blue/5 shadow-md"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="relative w-20 h-8">
                  <Image src={brand.logo || "/placeholder.svg"} alt={brand.brand} fill className="object-contain" />
                </div>
              </button>
            ))}
          </div>

          {/* Product Category Tabs */}
          {availableCategories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {availableCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-sm rounded-lg border transition-all ${
                    activeCategory === category
                      ? "border-jost-blue bg-jost-blue text-white font-medium"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* Documents Container */}
          {currentBrand && (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <div className="border-b border-gray-200">
                <div className="flex flex-wrap">
                  {documentTypes.map((type, idx) => (
                    <button
                      key={type.id}
                      onClick={() => setActiveDocType(type.id)}
                      className={`px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                        activeDocType === type.id
                          ? "text-jost-blue border-jost-blue bg-white"
                          : "text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {documentGroups.length > 0 ? (
                  documentGroups.map((group, groupIdx) => (
                    <div key={group.name} className={groupIdx > 0 ? "mt-4" : ""}>
                      {/* Group Header - enhanced with distinct background and left border accent */}
                      <button
                        onClick={() => toggleGroup(group.name)}
                        className="w-full flex items-center gap-3 px-6 py-4 bg-slate-100 border-l-4 border-l-jost-blue hover:bg-slate-200 transition-colors text-left"
                      >
                        {isGroupExpanded(group.name) ? (
                          <ChevronDown className="w-5 h-5 text-jost-blue flex-shrink-0" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-jost-blue flex-shrink-0" />
                        )}
                        <h3 className="text-lg font-bold text-slate-900">{group.name}</h3>
                        <span className="text-sm text-gray-500 ml-auto bg-white px-2 py-0.5 rounded-full">
                          {group.documents.length} document{group.documents.length !== 1 ? "s" : ""}
                        </span>
                      </button>

                      {/* Documents List - with alternating row colors for readability */}
                      {isGroupExpanded(group.name) && (
                        <div className="bg-white border-l-4 border-l-gray-200">
                          {group.documents.map((doc, docIdx) => (
                            <div
                              key={doc.id}
                              className={`flex flex-col sm:flex-row sm:items-center justify-between px-6 py-3 hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0 ${
                                docIdx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                              }`}
                            >
                              {/* Document Info */}
                              <div className="flex items-start gap-2 mb-2 sm:mb-0 flex-1">
                                <div className="flex flex-wrap items-baseline gap-x-2">
                                  <span className="font-medium text-jost-blue hover:underline cursor-pointer">
                                    {doc.name}
                                  </span>
                                  {doc.description && <span className="text-gray-600 text-sm">{doc.description}</span>}
                                  <span className="text-jost-orange text-sm font-medium">{doc.date}</span>
                                </div>
                              </div>

                              {/* Language Flags */}
                              <div className="flex items-center gap-1.5 flex-wrap flex-shrink-0">
                                {doc.languages.map((lang) => (
                                  <button
                                    key={lang.code}
                                    title={`Download in ${lang.name}`}
                                    className="w-8 h-5 flex items-center justify-center bg-gray-100 border border-gray-200 rounded hover:border-jost-blue hover:bg-jost-blue/10 transition-colors text-sm shadow-sm"
                                  >
                                    {lang.flag}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-12 text-center text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No documents available for this category and type.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Download All Button */}
          <div className="flex justify-center mt-8">
            <button className="flex items-center gap-2 px-6 py-3 bg-jost-blue text-white rounded-xl font-semibold hover:bg-jost-blue/90 transition-colors">
              <Download className="w-5 h-5" />
              Download All {activeBrand} Documents
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

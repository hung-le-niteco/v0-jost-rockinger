"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Users, Briefcase, Building2 } from "lucide-react"

type BoardMember = {
  name: string
  role: string
  since: string
  image: string
  bio: {
    label: string
    value: string
  }[]
}

const executiveBoardMembers: BoardMember[] = [
  {
    name: "Joachim Dürr",
    role: "Chairman of the Executive Board",
    since: "October 2019",
    image: "/images/joachim-duerr-mit-rapport-bg.webp",
    bio: [
      { label: "Current Position", value: "Chairman of the Executive Board of JOST Werke SE" },
      {
        label: "Since January 2019",
        value:
          "Member of the Executive Board of JOST Werke AG, responsible for Sales, Strategy and Business Development, Research and Development, Human Resources, Marketing, Communications",
      },
      {
        label: "2017 – 2018",
        value: "Executive Vice President Sales & Aftersales at Rheinmetall MAN Military Vehicles, Munich and Vienna",
      },
      {
        label: "2002 – 2016",
        value:
          "Executive functions at MAN Group, among others Director Purchasing, Chairman of the Management Board of NEOMAN BUS GmbH, CEO at MAN Iberia and Head of Indian Operations in Pune, India",
      },
      { label: "1994 – 2002", value: "Various leading positions at General Motors in Rüsselsheim, Turin and Michigan" },
      {
        label: "Studies",
        value:
          "Engineering and Business Administration at the University of Stuttgart, Germany; Chartered Financial Analyst (CFA)",
      },
      { label: "Date of birth", value: "September 17, 1964" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Oliver Gantzert",
    role: "Chief Financial Officer (CFO)",
    since: "September 2023",
    image: "/images/oliver-gantzert-mit-rapport-bg.webp",
    bio: [
      {
        label: "Current Position",
        value:
          "CFO of JOST Werke SE, responsible for Finance, IT, Internal Revision, Investor Relations, ESG, Legal & Compliance",
      },
      {
        label: "2020 – 2023",
        value:
          "Group CFO at KAMAX Gruppe in Homberg (Ohm), Germany, responsible for Finance & Controlling, IT & Digitalisation, Legal & Compliance, Internal Audit, Risk Management & ESG",
      },
      {
        label: "2017 – 2020",
        value:
          "CFO Region Europe at Musashi Seimitsu Industry Co. Ltd. (Japan), responsible for Finance & Controlling, IT, Legal & Compliance & J-SOX, Purchasing",
      },
      {
        label: "2007 – 2017",
        value:
          "Various positions at Wirtschaftsprüfungs- und Beratungsgesellschaft PricewaterhouseCoopers (PwC), lastly Director within the service line Advisory",
      },
      { label: "2004 – 2007", value: "Development Manager at Royal BAM Group nv" },
      {
        label: "Studies",
        value:
          "Industrial Engineering at the Technische Universität Berlin, Germany; Chartered Financial Analyst (CFA)",
      },
      { label: "Date of birth", value: "April 18, 1979" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Dirk Hanenberg",
    role: "Chief Operating Officer (COO)",
    since: "November 2022",
    image: "/images/dirk-hanenberg-mit-rapport-bg.webp",
    bio: [
      {
        label: "Current Position",
        value:
          "Member of the Executive Board of JOST Werke SE, responsible for Quality, Logistics, Purchasing, Production and Industrial Engineering",
      },
      { label: "2021 – 2022", value: "Freelance Consultant" },
      {
        label: "2015 – 2020",
        value:
          "ZF Friedrichshafen AG, Truck Division, Friedrichshafen, Senior Vice President Production for the division's worldwide production plants",
      },
      {
        label: "2007 – 2015",
        value:
          "ZF Friedrichshafen AG, Passenger Car Division, Saarbrücken, Vice President Production for the passenger car transmission plant",
      },
      {
        label: "2003 – 2007",
        value:
          "ZF Friedrichshafen AG, Passenger Car Division, St.-Truiden, Belgium, Management of a passenger car transmission plant",
      },
      {
        label: "1997 – 2003",
        value:
          "ZF Friedrichshafen AG, Commercial Vehicle Division, Friedrichshafen, leading functions in the area of production of transmissions",
      },
      {
        label: "1991 – 1997",
        value:
          "ZF Friedrichshafen AG, Commercial Vehicle Division, Friedrichshafen, Quality engineer and various performance functions in the area of supplier quality and audit system",
      },
      { label: "Studies", value: "General mechanical engineering at Münster/Steinfurt University of Applied Sciences" },
      { label: "Date of birth", value: "March 28, 1966" },
      { label: "Nationality", value: "German" },
    ],
  },
]

const supervisoryBoardMembers: BoardMember[] = [
  {
    name: "Dr. Stefan Sommer",
    role: "Chairman of the Supervisory Board",
    since: "May 2021",
    image: "/images/01-sommer-250507.webp",
    bio: [
      { label: "Current Position", value: "Chairman of the Supervisory Board of JOST Werke SE" },
      { label: "Professional Background", value: "Extensive experience in automotive and industrial sectors" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Jürgen Schaubel",
    role: "Deputy Chairman of the Supervisory Board",
    since: "July 2017",
    image: "/images/02-schaubel-250507.webp",
    bio: [
      { label: "Current Position", value: "Deputy Chairman of the Supervisory Board of JOST Werke SE" },
      { label: "Professional Background", value: "International business and corporate governance experience" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Natalie Hayday",
    role: "Member of the Supervisory Board",
    since: "July 2017",
    image: "/images/03-hayday-250507.webp",
    bio: [
      { label: "Current Position", value: "Member of the Supervisory Board of JOST Werke SE" },
      { label: "Professional Background", value: "International business and governance experience" },
      { label: "Nationality", value: "British" },
    ],
  },
  {
    name: "Helmut Ernst",
    role: "Member of the Supervisory Board",
    since: "July 2017",
    image: "/images/04-ernst-250507.webp",
    bio: [
      { label: "Current Position", value: "Member of the Supervisory Board of JOST Werke SE" },
      { label: "Professional Background", value: "Expertise in finance and strategic development" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Diana Rauhut",
    role: "Member of the Supervisory Board",
    since: "May 2021",
    image: "/images/05-rauhut-250507.webp",
    bio: [
      { label: "Current Position", value: "Member of the Supervisory Board of JOST Werke SE" },
      { label: "Professional Background", value: "Business leadership and corporate strategy experience" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Karsten Kühl",
    role: "Member of the Supervisory Board",
    since: "July 2019",
    image: "/images/06-kuehl-250507.webp",
    bio: [
      { label: "Current Position", value: "Member of the Supervisory Board of JOST Werke SE" },
      { label: "Professional Background", value: "Academic and business expertise in organizational development" },
      { label: "Nationality", value: "German" },
    ],
  },
]

const generalManagementMembers: BoardMember[] = [
  {
    name: "Joachim Dürr",
    role: "CEO",
    since: "October 2019",
    image: "/images/joachim-duerr-mit-rapport-bg.webp",
    bio: [
      { label: "Current Position", value: "Chairman of the Executive Board of JOST Werke SE" },
      { label: "Responsibility", value: "Overall corporate strategy and business development" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Oliver Gantzert",
    role: "CFO",
    since: "September 2023",
    image: "/images/oliver-gantzert-mit-rapport-bg.webp",
    bio: [
      { label: "Current Position", value: "Chief Financial Officer of JOST Werke SE" },
      { label: "Responsibility", value: "Finance, IT, Internal Revision, Investor Relations, ESG, Legal & Compliance" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Dirk Hanenberg",
    role: "COO",
    since: "November 2022",
    image: "/images/dirk-hanenberg-mit-rapport-bg.webp",
    bio: [
      { label: "Current Position", value: "Chief Operating Officer of JOST Werke SE" },
      { label: "Responsibility", value: "Quality, Logistics, Purchasing, Production and Industrial Engineering" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "David Pritchard",
    role: "President Americas",
    since: "January 2020",
    image: "/david-pritchard-business-executive-male.jpg",
    bio: [
      { label: "Current Position", value: "President Americas Region at JOST Werke SE" },
      { label: "Responsibility", value: "Business operations across North and South America" },
      { label: "Nationality", value: "American" },
    ],
  },
  {
    name: "Frank Uhlmann",
    role: "President EMEA",
    since: "March 2018",
    image: "/frank-uhlmann-business-executive-male-glasses.jpg",
    bio: [
      { label: "Current Position", value: "President EMEA Region at JOST Werke SE" },
      { label: "Responsibility", value: "Business operations across Europe, Middle East and Africa" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Alex Tan",
    role: "President APAC",
    since: "June 2019",
    image: "/alex-tan-asian-business-executive-male.jpg",
    bio: [
      { label: "Current Position", value: "President APAC Region at JOST Werke SE" },
      { label: "Responsibility", value: "Business operations across Asia Pacific region" },
      { label: "Nationality", value: "Singaporean" },
    ],
  },
  {
    name: "Yenny Fredriksson",
    role: "President Business Line Agriculture",
    since: "April 2021",
    image: "/yenny-fredriksson-business-executive-female-curly-.jpg",
    bio: [
      { label: "Current Position", value: "President Business Line Agriculture at JOST Werke SE" },
      { label: "Responsibility", value: "Global agriculture business operations and strategy" },
      { label: "Nationality", value: "Swedish" },
    ],
  },
  {
    name: "Joachim Dürr",
    role: "President Business Line Transport",
    since: "October 2019",
    image: "/images/joachim-duerr-mit-rapport-bg.webp",
    bio: [
      { label: "Current Position", value: "President Business Line Transport at JOST Werke SE" },
      { label: "Responsibility", value: "Global transport business operations and strategy" },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Alex Tan",
    role: "President Business Line Hydraulics",
    since: "June 2019",
    image: "/alex-tan-asian-business-executive-male-suit.jpg",
    bio: [
      { label: "Current Position", value: "President Business Line Hydraulics at JOST Werke SE" },
      { label: "Responsibility", value: "Global hydraulics business operations and strategy" },
      { label: "Nationality", value: "Singaporean" },
    ],
  },
]

export default function ExecutiveBoardPage() {
  const [activeTab, setActiveTab] = useState("executive")

  const currentMembers =
    activeTab === "executive"
      ? executiveBoardMembers
      : activeTab === "general"
        ? generalManagementMembers
        : supervisoryBoardMembers

  const getCardBackgroundColor = (member: BoardMember) => {
    const cSuiteRoles = ["CEO", "CFO", "COO"]
    if (cSuiteRoles.includes(member.role)) {
      return "bg-jost-blue"
    }
    const regionalRoles = ["President Americas", "President EMEA", "President APAC"]
    if (regionalRoles.includes(member.role)) {
      return "bg-jost-cyan"
    }
    if (member.role === "President Business Line Agriculture") {
      return "bg-jost-orange"
    }
    if (member.role === "President Business Line Transport") {
      return "bg-jost-blue"
    }
    if (member.role === "President Business Line Hydraulics") {
      return "bg-yellow-500"
    }
    return "bg-white"
  }

  // Helper function to get text color for regional president cards
  const getCardTextColor = (member: BoardMember) => {
    const cSuiteRoles = ["CEO", "CFO", "COO"]
    const regionalRoles = ["President Americas", "President EMEA", "President APAC"]
    if (
      cSuiteRoles.includes(member.role) ||
      regionalRoles.includes(member.role) ||
      member.role === "President Business Line Agriculture" ||
      member.role === "President Business Line Transport" ||
      member.role === "President Business Line Hydraulics"
    ) {
      return "text-white"
    }
    return "text-gray-900"
  }

  const getCardSubTextColor = (member: BoardMember) => {
    const cSuiteRoles = ["CEO", "CFO", "COO"]
    const regionalRoles = ["President Americas", "President EMEA", "President APAC"]
    if (
      cSuiteRoles.includes(member.role) ||
      regionalRoles.includes(member.role) ||
      member.role === "President Business Line Agriculture" ||
      member.role === "President Business Line Transport" ||
      member.role === "President Business Line Hydraulics"
    ) {
      return "text-white/80"
    }
    return "text-gray-600"
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-[60px]">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-slate-700 to-slate-500 text-white py-20">
          <div className="container mx-auto px-6">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Leadership</h1>
            <p className="text-xl md:text-2xl text-slate-200 max-w-3xl">
              Meet the experienced leaders driving JOST's strategic vision and operational excellence
            </p>
          </div>
        </section>

        {/* Tab Navigation */}
        <section className="bg-white border-b sticky top-[60px] z-30 shadow-sm">
          <div className="container mx-auto px-6">
            <div className="flex gap-0">
              <button
                onClick={() => setActiveTab("executive")}
                className={`flex items-center gap-2 px-8 py-4 text-lg font-semibold transition-all border-b-4 ${
                  activeTab === "executive"
                    ? "text-jost-blue border-jost-blue bg-blue-50"
                    : "text-gray-600 border-transparent hover:bg-gray-50"
                }`}
              >
                <Briefcase className="w-5 h-5" />
                Executive Board
              </button>
              <button
                onClick={() => setActiveTab("general")}
                className={`flex items-center gap-2 px-8 py-4 text-lg font-semibold transition-all border-b-4 ${
                  activeTab === "general"
                    ? "text-jost-blue border-jost-blue bg-blue-50"
                    : "text-gray-600 border-transparent hover:bg-gray-50"
                }`}
              >
                <Building2 className="w-5 h-5" />
                General Management Board
              </button>
              <button
                onClick={() => setActiveTab("supervisory")}
                className={`flex items-center gap-2 px-8 py-4 text-lg font-semibold transition-all border-b-4 ${
                  activeTab === "supervisory"
                    ? "text-jost-blue border-jost-blue bg-blue-50"
                    : "text-gray-600 border-transparent hover:bg-gray-50"
                }`}
              >
                <Users className="w-5 h-5" />
                Supervisory Board
              </button>
            </div>
          </div>
        </section>

        {/* Board Members Grid */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {currentMembers.map((member, index) => (
                <a
                  href={`/executive-board/${member.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  key={index}
                  className={`group block ${getCardBackgroundColor(member)} rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1`}
                >
                  <div className="flex flex-col items-center p-6 min-h-[400px]">
                    {/* Text Section - Top */}
                    <div className="text-center mb-6 flex-shrink-0">
                      <h2 className={`text-2xl font-bold mb-2 ${getCardTextColor(member)}`}>{member.name}</h2>
                      <p className={`font-medium ${getCardSubTextColor(member)}`}>{member.role}</p>
                    </div>

                    {/* Image Section - Bottom, centered and smaller */}
                    <div className="w-4/5 aspect-[3/4] overflow-hidden relative rounded-lg mt-auto">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-jost-blue/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-jost-blue text-white py-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to Learn More About JOST Leadership?</h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Explore our corporate governance structure and strategic direction
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="/about-us"
                className="bg-white text-jost-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                About Us
              </a>
              <a
                href="/investors"
                className="bg-jost-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Investor Relations
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}

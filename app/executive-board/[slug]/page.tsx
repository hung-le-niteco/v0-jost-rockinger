"use client"

import { useParams, useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ArrowLeft } from "lucide-react"

type BoardMember = {
  name: string
  role: string
  since: string
  image: string
  bio: {
    label: string
    value: string
  }[]
  quote?: string
}

const allMembers: BoardMember[] = [
  {
    name: "Joachim Dürr",
    role: "Chairman of the Executive Board",
    since: "October 2019",
    image: "/images/joachim-duerr-mit-rapport-bg.webp",
    quote:
      "At JOST, we are committed to pioneering innovative solutions that drive the future of transportation and logistics.",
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
          "Engineering and Business Administration at the University of Stuttgart, Mechanical Engineering (M. Sc.) at Portland State University, USA",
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
    quote:
      "Financial excellence and strategic foresight are the cornerstones of sustainable growth and value creation.",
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
    quote:
      "Operational excellence is achieved through continuous improvement, innovation, and a commitment to quality at every level.",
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
  {
    name: "Dr. Stefan Sommer",
    role: "Chairman of the Supervisory Board",
    since: "May 2021",
    image: "/images/01-sommer-250507.webp",
    quote:
      "Strong governance and strategic oversight are essential to ensuring long-term success and stakeholder value.",
    bio: [
      { label: "Current Position", value: "Chairman of the Supervisory Board of JOST Werke SE" },
      {
        label: "Professional Background",
        value:
          "Extensive experience in automotive and industrial sectors with a focus on strategic leadership and corporate governance. Proven track record in guiding global organizations through transformation and growth.",
      },
      {
        label: "Expertise",
        value: "Corporate strategy, M&A, operational excellence, and stakeholder management",
      },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Jürgen Schaubel",
    role: "Deputy Chairman of the Supervisory Board",
    since: "July 2017",
    image: "/images/02-schaubel-250507.webp",
    quote: "Collaboration and transparency in governance drive sustainable value creation for all stakeholders.",
    bio: [
      { label: "Current Position", value: "Deputy Chairman of the Supervisory Board of JOST Werke SE" },
      {
        label: "Professional Background",
        value:
          "International business and corporate governance experience across multiple industries. Strong focus on building resilient organizations and fostering innovation.",
      },
      {
        label: "Expertise",
        value: "International business development, corporate governance, and strategic planning",
      },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Natalie Hayday",
    role: "Member of the Supervisory Board",
    since: "July 2017",
    image: "/images/03-hayday-250507.webp",
    quote:
      "Diversity in leadership perspectives drives innovation and resilience in today's global business environment.",
    bio: [
      { label: "Current Position", value: "Member of the Supervisory Board of JOST Werke SE" },
      {
        label: "Professional Background",
        value:
          "International business and governance experience with expertise in strategic planning and risk management. Dedicated to advancing corporate responsibility and sustainable business practices.",
      },
      {
        label: "Expertise",
        value: "Risk management, ESG strategies, and international market development",
      },
      { label: "Nationality", value: "British" },
    ],
  },
  {
    name: "Helmut Ernst",
    role: "Member of the Supervisory Board",
    since: "July 2017",
    image: "/images/04-ernst-250507.webp",
    quote: "Strategic financial oversight ensures that companies remain agile and competitive in dynamic markets.",
    bio: [
      { label: "Current Position", value: "Member of the Supervisory Board of JOST Werke SE" },
      {
        label: "Professional Background",
        value:
          "Expertise in finance and strategic development with a proven track record in corporate governance. Deep understanding of capital markets and financial risk management.",
      },
      {
        label: "Expertise",
        value: "Financial strategy, capital allocation, and corporate finance",
      },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Diana Rauhut",
    role: "Member of the Supervisory Board",
    since: "May 2021",
    image: "/images/05-rauhut-250507.webp",
    quote: "Empowering organizations through strategic clarity and operational excellence creates lasting impact.",
    bio: [
      { label: "Current Position", value: "Member of the Supervisory Board of JOST Werke SE" },
      {
        label: "Professional Background",
        value:
          "Business leadership and corporate strategy experience with focus on digital transformation and innovation. Committed to advancing diversity and inclusion in leadership.",
      },
      {
        label: "Expertise",
        value: "Digital transformation, organizational development, and strategic HR",
      },
      { label: "Nationality", value: "German" },
    ],
  },
  {
    name: "Karsten Kühl",
    role: "Member of the Supervisory Board",
    since: "July 2019",
    image: "/images/06-kuehl-250507.webp",
    quote:
      "Understanding organizational dynamics and human behavior is fundamental to effective governance and leadership.",
    bio: [
      { label: "Current Position", value: "Member of the Supervisory Board of JOST Werke SE" },
      {
        label: "Professional Background",
        value:
          "Academic and business expertise in organizational development with a focus on change management and corporate culture. Combines theoretical insights with practical business applications.",
      },
      {
        label: "Expertise",
        value: "Organizational sociology, change management, and corporate culture development",
      },
      { label: "Nationality", value: "German" },
    ],
  },
]

export default function ExecutiveMemberPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string

  // Find the member by slug
  const member = allMembers.find((m) => m.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === slug)

  if (!member) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="pt-[60px] py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Member Not Found</h1>
          <button
            onClick={() => router.push("/executive-board")}
            className="text-jost-blue hover:underline flex items-center gap-2 mx-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Leadership
          </button>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <div className="pt-[60px]">
        {/* Back Navigation */}
        <section className="bg-gray-50 border-b">
          <div className="container mx-auto px-6 py-4">
            <button
              onClick={() => router.push("/executive-board")}
              className="text-jost-blue hover:text-jost-orange flex items-center gap-2 font-semibold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Leadership page
            </button>
          </div>
        </section>

        {/* Hero Section with Image and Name */}
        <section className="bg-white text-gray-900">
          <div className="container mx-auto px-6 py-16">
            <div className="grid md:grid-cols-[300px_1fr] lg:grid-cols-[400px_1fr] gap-12 items-start">
              {/* Profile Image */}
              <div className="mx-auto md:mx-0">
                <div className="aspect-[3/4] w-full max-w-[400px] overflow-hidden rounded-lg shadow-2xl">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Name and Title */}
              <div className="text-center md:text-left py-8">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">{member.name}</h1>
                <p className="text-2xl md:text-3xl font-semibold mb-4 text-jost-blue">{member.role}</p>
                <p className="text-xl text-gray-600 mb-28">Member since {member.since}</p>

                {member.quote && (
                  <blockquote className="text-xl md:text-2xl font-light text-gray-700 italic mt-8 border-l-4 border-jost-orange pl-6 py-2">
                    &ldquo;{member.quote}&rdquo;
                  </blockquote>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Biography Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Biography</h2>

            <div className="space-y-8">
              {member.bio.map((item, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                  <h3 className="text-xl font-bold text-jost-blue mb-3">{item.label}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Resources Section */}

        {/* Related Leadership Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Other Leadership Members</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {allMembers
                .filter((m) => m.name !== member.name)
                .slice(0, 3)
                .map((relatedMember, index) => (
                  <a
                    key={index}
                    href={`/executive-board/${relatedMember.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="group block bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <div className="aspect-[3/4] overflow-hidden relative">
                      <img
                        src={relatedMember.image || "/placeholder.svg"}
                        alt={relatedMember.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-xl font-bold mb-1">{relatedMember.name}</h3>
                        <p className="font-medium text-sm text-sidebar-primary-foreground">{relatedMember.role}</p>
                      </div>
                    </div>
                  </a>
                ))}
            </div>

            <div className="text-center mt-12">
              <button
                onClick={() => router.push("/executive-board")}
                className="bg-jost-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
              >
                View All Leadership Members
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}

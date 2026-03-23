import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import Image from "next/image"

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "JOST coupling systems have significantly improved our fleet reliability. The quality and durability are unmatched in the industry.",
      author: "Michael Schmidt",
      role: "Fleet Manager",
      company: "TransEurope Logistics",
      rating: 5,
      image: "/professional-man-portrait.png",
    },
    {
      quote:
        "We've been using JOST fifth wheels for over 15 years. Their technical support and product innovation keep us coming back.",
      author: "Sarah Johnson",
      role: "Operations Director",
      company: "Global Freight Solutions",
      rating: 5,
      image: "/professional-woman-portrait.png",
    },
    {
      quote:
        "The performance and safety features of JOST products give us peace of mind. Highly recommended for any commercial vehicle operation.",
      author: "Hans Mueller",
      role: "Technical Director",
      company: "Deutsche Transport GmbH",
      rating: 5,
      image: "/professional-man-portrait-business.png",
    },
  ]

  return (
    <section className="py-20 text-white bg-primary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Trusted by Industry Leaders</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto text-pretty">
            See what our customers say about JOST coupling systems and transport solutions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white/5 border-white/10 backdrop-blur">
              <CardContent className="p-8 space-y-6">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-jost-orange text-jost-orange" />
                  ))}
                </div>
                <p className="text-lg text-white/90 leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.author}
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-white">{testimonial.author}</div>
                    <div className="text-sm text-white/70">{testimonial.role}</div>
                    <div className="text-sm text-jost-orange">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

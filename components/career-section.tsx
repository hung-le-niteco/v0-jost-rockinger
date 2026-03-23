import { Button } from "@/components/ui/button"

export default function CareerSection() {
  return (
    <section className="bg-jost-gray-1 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-jost-gray-2 text-3xl font-light tracking-wider mb-6">CAREERS</h2>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-jost-blue text-2xl font-bold mb-4 text-balance">Perspective. Security. Ambition.</h3>
            <p className="text-jost-gray-2 mb-4 leading-relaxed text-pretty">
              Become part of the JOST World and experience community, dynamism, and challenge at one of our German or
              international locations. Whether you're a trainee or an executive, our diverse job opportunities in
              production, engineering, and administration offer you the chance to take new paths in your personal career
              journey.
            </p>
            <p className="text-jost-gray-2 mb-6 leading-relaxed text-pretty">
              We are continuously looking for employees for our locations, as well as trained field service personnel to
              join our team and help drive innovation in the commercial vehicle industry.
            </p>
            <Button className="bg-jost-orange hover:bg-jost-orange/90 text-white px-8">Apply Now</Button>
          </div>

          <div className="mt-8 text-right">
            <p className="text-jost-gray-2 text-sm italic text-pretty">
              Join our team and benefit economically, professionally, and personally from an international corporation
              with a family character.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

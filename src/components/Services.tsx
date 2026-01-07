import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    title: "Ghostwriting & Content",
    desc: "High-impact thought leadership content."
  },
  {
    title: "Video Strategy & Editing",
    desc: "Authority-building video presence."
  },
  {
    title: "PR & Media Placement",
    desc: "Get featured where it matters."
  }
]

export default function Services() {
  return (
    <section className="bg-[#050b14] text-white py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Card
              key={i}
              className="bg-[#0b1a2b] border-cyan-500/20 hover:border-cyan-400 transition"
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">
                  {s.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {s.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

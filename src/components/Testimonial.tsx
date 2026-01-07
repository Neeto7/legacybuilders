import Image from "next/image"

const people = [
  {
    name: "John D.",
    role: "Tech CEO",
    image: "/john.png",
  },
  {
    name: "Maria K.",
    role: "Best-selling Author",
    image: "/maria.png",
  },
  {
    name: "Alex C.",
    role: "Global Speaker",
    image: "/alex.png",
  },
]


export default function Testimonials() {
  return (
    <section className="bg-[#050b14] text-white py-20">
      <div className="container mx-auto px-6 text-center">
        
        <h2 className="text-3xl font-bold mb-12">
          Trusted by Leaders
        </h2>

        <div className="flex justify-center gap-10 flex-wrap">
          {people.map((p, i) => (
            <div key={i} className="flex flex-col items-center group">
              
              {/* Avatar */}
              <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden border border-cyan-400/30 group-hover:border-cyan-400 transition">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="font-semibold">{p.name}</p>
              <span className="text-sm text-gray-400">
                {p.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

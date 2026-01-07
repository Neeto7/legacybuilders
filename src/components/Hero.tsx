import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center text-white overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero.png')" }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r 
        from-[#050b14]/90 
        via-[#050b14]/40 
        to-[#050b14]/90"
      />

      {/* Optional extra dark vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Build Your <span className="text-cyan-400">Authority</span>
          </h1>

          <p className="mt-4 text-gray-300 max-w-lg">
            Become the voice that matters. We help leaders craft influence,
            credibility, and legacy.
          </p>

          <Button className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
            Start Your Legacy
          </Button>
        </div>

      </div>
    </section>
  )
}

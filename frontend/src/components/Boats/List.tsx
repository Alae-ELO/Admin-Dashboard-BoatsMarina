import { Link } from "react-router-dom"
import { mockBoats } from "../data/mockBoats"
import { Badge } from "../components/ui/Badge"
import { ArrowRight } from "lucide-react"
import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function BoatList() {
  const container = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from(".boat-item", {
      y: 60,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".boat-grid",
        start: "top 85%",
      }
    })
  }, { scope: container })

  return (
    <div ref={container} className="py-24 px-12 max-w-7xl mx-auto">
      <header className="mb-24 text-center">
        <span className="text-accent uppercase text-[10px] tracking-[0.3em] font-bold mb-4 block underline underline-offset-8 decoration-accent/30">The Fleet</span>
        <h1 className="text-6xl font-heading-public mb-8">Select Your Vessel</h1>
        <p className="max-w-xl mx-auto text-primary/60 text-lg leading-relaxed font-light italic">
          "Each vessel in our roster is selected for its unique soul, precision engineering, and the promise of an unforgettable voyage."
        </p>
      </header>

      <div className="boat-grid grid grid-cols-1 md:grid-cols-2 gap-16">
        {mockBoats.map((boat, index) => (
          <Link 
            key={boat.id} 
            to={`/boats/${boat.id}`}
            className={`boat-item group flex flex-col ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
          >
            <div className="aspect-[16/10] overflow-hidden mb-8 relative border border-primary/5 shadow-xl">
              {boat.imageUrl && (
                <img 
                  src={boat.imageUrl} 
                  alt={boat.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                />
              )}
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
              <Badge variant="accent" className="absolute top-6 right-6 px-4 py-1.5 backdrop-blur-md">
                Vessel {boat.id}
              </Badge>
            </div>
            
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-4xl font-heading-public mb-3 group-hover:text-accent transition-colors">{boat.name}</h2>
                <div className="flex gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-primary/40">
                  <span>Cap. {boat.capacity} Guests</span>
                  <span>{boat.dimensions || "N/A"}</span>
                  <span className="text-primary font-black">From ${boat.price}/hr</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-secondary transition-all duration-500">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

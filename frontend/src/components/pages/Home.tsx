import { Button } from "../ui/Button"
import { ArrowRight, Anchor } from "lucide-react"
import { Link } from "react-router-dom"
import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Home() {
  const container = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // Hero Parallax
    gsap.to(".hero-left-img", {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    })

    gsap.to(".hero-right-img", {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    })

    // Text Entrances
    gsap.from(".hero-title span", {
      y: 100,
      autoAlpha: 0,
      duration: 1.5,
      stagger: 0.2,
      ease: "power4.out",
      delay: 0.5
    })

    // Featured Vessels Reveal
    gsap.from(".vessel-card", {
      y: 100,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".featured-section",
        start: "top 80%",
      }
    })
  }, { scope: container })

  return (
    <div ref={container} className="flex flex-col overflow-hidden">
      {/* Hero Section */}
      <section className="hero-section h-[90vh] flex overflow-hidden border-b border-primary/5">
        <div className="w-1/3 bg-primary overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1593351415075-3bac9f45c877?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMG9yJTIwbW90b3Jib2F0fGVufDB8fHx8MTc4NDczMzYwOHww&ixlib=rb-4.1.0&q=85" 
            alt="Yacht on deep blue ocean" 
            className="hero-left-img absolute inset-0 w-full h-[120%] object-cover opacity-60"
          />
        </div>
        
        <div className="w-1/3 flex flex-col items-center justify-center p-20 text-center relative z-10 bg-secondary">
          <Anchor className="w-12 h-12 text-accent mb-8" />
          <h1 className="hero-title text-7xl font-heading-public leading-none tracking-tighter uppercase mb-6 flex flex-col overflow-hidden">
            <span className="block">Oceanic</span>
            <span className="block">Tailored</span>
            <span className="block">Escapes</span>
          </h1>
          <p className="text-primary/60 text-sm tracking-widest uppercase mb-12 max-w-xs">
            Curating the finest maritime journeys since 2026.
          </p>
          <Link to="/boats">
            <Button variant="accent" size="lg" className="group">
              Explore Fleet <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="w-1/3 bg-primary overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1534619039567-4db91b8d7e31?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMG9yJTIwbW90b3Jib2F0fGVufDB8fHx8MTc4NDczMzYwOHww&ixlib=rb-4.1.0&q=85" 
            alt="Close up of water ripples" 
            className="hero-right-img absolute inset-0 w-full h-[120%] object-cover opacity-60 bottom-0"
          />
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured-section py-32 px-12 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-20 border-b border-primary/10 pb-10">
          <div>
            <span className="text-accent uppercase text-[10px] tracking-[0.3em] font-bold mb-4 block">Our Heritage</span>
            <h2 className="text-5xl font-heading-public">Vessels of Distinction</h2>
          </div>
          <Link to="/boats" className="text-sm font-bold uppercase tracking-widest border-b-2 border-accent pb-1 hover:text-accent transition-colors">
            View All Vessels
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="vessel-card group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden mb-8 relative rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1584772126711-017fae29eadd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMG9yJTIwbW90b3Jib2F0fGVufDB8fHx8MTc4NDczMzYwOHww&ixlib=rb-4.1.0&q=85" 
                alt="Luxury Catamaran" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            <h3 className="text-3xl font-heading-public mb-2">The Catamaran Collection</h3>
            <p className="text-primary/60 text-sm italic">Unrivaled stability for group explorations.</p>
          </div>
          
          <div className="vessel-card mt-24 group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden mb-8 relative rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1559385301-0187cb6eff46?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMG9yJTIwbW90b3Jib2F0fGVufDB8fHx8MTc4NDczMzYwOHww&ixlib=rb-4.1.0&q=85" 
                alt="Sport Cruiser" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            <h3 className="text-3xl font-heading-public mb-2">The Sport Fleet</h3>
            <p className="text-primary/60 text-sm italic">High-performance engineering at sea.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

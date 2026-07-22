import { Link, Outlet } from 'react-router-dom'
import { Anchor } from 'lucide-react'
import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

export const PublicLayout = () => {
  const headerRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.from(headerRef.current, {
      yPercent: -100,
      autoAlpha: 0,
      duration: 1,
      ease: "power3.out"
    })
  })

  return (
    <div className="min-h-screen flex flex-col bg-secondary text-primary font-body-public selection:bg-accent selection:text-secondary">
      <header ref={headerRef} className="py-8 px-12 flex justify-between items-center border-b border-primary/10 bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2 group">
          <Anchor className="w-8 h-8 text-accent group-hover:rotate-12 transition-transform" />
          <span className="font-heading-public text-2xl tracking-tighter uppercase">Oceanic Escapes</span>
        </Link>
        <nav className="flex items-center gap-8 uppercase text-sm tracking-widest font-medium">
          <Link to="/" className="hover:text-accent transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-accent hover:after:w-full after:transition-all">Home</Link>
          <Link to="/boats" className="hover:text-accent transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-accent hover:after:w-full after:transition-all">Our Fleet</Link>
          <Link to="/contact" className="hover:text-accent transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-accent hover:after:w-full after:transition-all">Contact</Link>
          <Link to="/login" className="px-6 py-2 bg-primary text-secondary hover:bg-accent hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-primary/10">Staff Login</Link>
        </nav>
      </header>
      
      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="py-24 px-12 bg-primary text-secondary mt-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-secondary/10 pb-20 relative z-10">
          <div className="md:col-span-2">
            <h3 className="font-heading-public text-4xl mb-8 tracking-tighter uppercase">Oceanic Escapes</h3>
            <p className="text-secondary/60 text-sm leading-loose max-w-sm font-medium italic">
              "Crafting curated maritime experiences for the discerning traveler. From sunset sails to tailored ocean expeditions, we define luxury on the deep blue."
            </p>
          </div>
          <div>
            <h4 className="uppercase text-[10px] tracking-[0.3em] font-black mb-10 text-accent underline decoration-accent/30 underline-offset-8">Exploration</h4>
            <ul className="space-y-5 text-sm font-bold uppercase tracking-widest opacity-80">
              <li><Link to="/" className="hover:text-accent transition-colors">Home Archive</Link></li>
              <li><Link to="/boats" className="hover:text-accent transition-colors">The Fleet</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Direct Inquiries</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="uppercase text-[10px] tracking-[0.3em] font-black mb-10 text-accent underline decoration-accent/30 underline-offset-8">Station Coordinates</h4>
            <p className="text-sm text-secondary/60 leading-loose font-bold uppercase tracking-widest">
              123 Maritime Boulevard<br />
              Coastal District, CA 90210<br />
              Digital: hello@oceanicescapes.com
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 text-[10px] uppercase tracking-[0.3em] font-black text-secondary/20 flex flex-col md:flex-row justify-between items-center gap-8">
          <span>&copy; 2026 Oceanic Escapes Marina. Operational Prestige.</span>
          <div className="flex gap-12">
            <span className="hover:text-secondary transition-colors cursor-pointer">Privacy Protocol</span>
            <span className="hover:text-secondary transition-colors cursor-pointer">Service Mandates</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

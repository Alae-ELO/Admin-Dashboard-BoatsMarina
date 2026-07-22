import { Button } from "../ui/Button"
import { Anchor } from "lucide-react"

export default function Contact() {
  return (
    <div className="py-24 px-12 max-w-7xl mx-auto">
      <header className="mb-24 text-center border-b-4 border-primary pb-10">
        <h1 className="text-8xl font-heading-public tracking-tighter uppercase mb-4">The Maritime Gazette</h1>
        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.4em] text-primary/60">
          <span>Est. 2026</span>
          <span>Inquiries & Correspondence</span>
          <span>Harbor District</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Column 1: Form */}
        <div className="lg:border-r lg:border-primary/10 lg:pr-16">
          <h2 className="text-3xl font-heading-public mb-8 underline decoration-accent decoration-2 underline-offset-8">Direct Inquiry</h2>
          <form className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold opacity-40 tracking-widest">Full Name</label>
              <input type="text" className="w-full bg-transparent border-b border-primary/20 outline-none pb-2 text-sm focus:border-accent transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold opacity-40 tracking-widest">Email Address</label>
              <input type="email" className="w-full bg-transparent border-b border-primary/20 outline-none pb-2 text-sm focus:border-accent transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold opacity-40 tracking-widest">Subject</label>
              <select className="w-full bg-transparent border-b border-primary/20 outline-none pb-2 text-sm focus:border-accent transition-colors appearance-none">
                <option>Charter Inquiries</option>
                <option>Corporate Events</option>
                <option>Career Opportunities</option>
                <option>Guest Reviews</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold opacity-40 tracking-widest">Your Message</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-primary/20 outline-none pb-2 text-sm focus:border-accent transition-colors" />
            </div>
            <Button variant="primary" className="w-full">Submit Correspondence</Button>
          </form>
        </div>

        {/* Column 2: Info & Map */}
        <div className="lg:border-r lg:border-primary/10 lg:pr-16 text-center lg:text-left">
          <h2 className="text-3xl font-heading-public mb-8">Station Coordinates</h2>
          <div className="mb-12">
            <p className="text-sm font-bold uppercase tracking-widest mb-2">Physical Location</p>
            <p className="text-lg font-heading-public italic">123 Maritime Blvd, Pier 9<br />Coastal City, Marina District</p>
          </div>
          <div className="mb-12">
            <p className="text-sm font-bold uppercase tracking-widest mb-2">Digital Frequency</p>
            <p className="text-lg font-heading-public italic">hello@oceanicescapes.com<br />+1 (555) OCEAN-LX</p>
          </div>
          <div className="flex justify-center lg:justify-start">
            <Anchor className="w-24 h-24 text-accent/20 animate-pulse" />
          </div>
        </div>

        {/* Column 3: Reviews */}
        <div className="bg-secondary/50 p-8 border-l-4 border-accent">
          <h2 className="text-3xl font-heading-public mb-8">Guest Chronicles</h2>
          <div className="space-y-12">
            {[
              { author: "J. Sterling", quote: "An unparalleled voyage. The attention to detail on the catamaran was breathtaking." },
              { author: "E. Montgomery", quote: "Professional, punctual, and absolutely luxurious. The sport cruiser is a marvel." }
            ].map((review, i) => (
              <div key={i} className="relative">
                <span className="text-6xl absolute -top-8 -left-4 text-accent/10 font-heading-public">"</span>
                <p className="text-sm italic leading-relaxed mb-4 relative z-10">{review.quote}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">— {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

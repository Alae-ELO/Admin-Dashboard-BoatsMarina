import { useParams, Link } from "react-router-dom"
import { useMemo, useRef } from "react"
import { mockBoats } from "../data/mockBoats"
import { Button } from "../components/ui/Button"
import { Badge } from "../components/ui/Badge"
import { Anchor, Calendar, Users, Ruler, Ship, ArrowLeft, Mail, Phone, User, Compass, Wind, Map as MapIcon, Shield } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const bookingSchema = z.object({
  fullName: z.string().min(3, "Full name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  startDate: z.string().min(1, "Check-in date is required"),
  endDate: z.string().min(1, "Check-out date is required"),
  peopleCount: z.string().transform((v) => parseInt(v, 10)),
})

type BookingFormValues = z.infer<typeof bookingSchema>

export default function BoatDetail() {
  const { id } = useParams()
  const boat = mockBoats.find(b => b.id === Number(id))
  const container = useRef<HTMLDivElement>(null)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      peopleCount: 1,
    }
  })

  const watchDates = watch(["startDate", "endDate"])
  
  const totalPrice = useMemo(() => {
    if (!watchDates[0] || !watchDates[1] || !boat) return 0
    const start = new Date(watchDates[0])
    const end = new Date(watchDates[1])
    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60))
    return diffHours * boat.price
  }, [watchDates, boat])

  useGSAP(() => {
    // Hero Entrance
    gsap.from(".hero-content > *", {
      y: 40,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out"
    })

    // Pinned Presentation Logic
    const sections = gsap.utils.toArray(".info-section")
    
    ScrollTrigger.create({
      trigger: ".presentation-area",
      start: "top top",
      end: "bottom bottom",
      pin: ".vessel-sticky-visual",
      pinSpacing: false,
    })

    // Reveal Ledger Rows
    gsap.from(".ledger-row", {
      x: -30,
      autoAlpha: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".ledger-container",
        start: "top 80%",
      }
    })
  }, { scope: container })

  if (!boat) return <div className="p-20 text-center">Vessel not found.</div>

  const onSubmit = (data: BookingFormValues) => {
    console.log("Booking Request:", { ...data, boatId: boat.id, totalPrice })
    alert("Booking request initialized! Our harbor master will reach out to confirm your voyage.")
  }

  return (
    <div ref={container} className="flex flex-col bg-secondary overflow-x-hidden">
      {/* Cinematic Hero */}
      <section className="h-[95vh] relative overflow-hidden bg-primary flex items-center justify-center">
        {boat.imageUrl && (
          <img 
            src={boat.imageUrl} 
            alt={boat.name} 
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-transparent to-primary/90" />
        
        <div className="hero-content relative z-10 text-center text-secondary px-6 max-w-5xl">
          <Link to="/boats" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] font-bold mb-12 hover:text-accent transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Access Fleet Archive
          </Link>
          <div className="flex flex-col items-center">
            <Badge variant="accent" className="mb-8 px-6 py-2 text-xs backdrop-blur-sm border-white/20">Premier Class — Vessel {boat.id}</Badge>
            <h1 className="text-9xl font-heading-public tracking-tighter uppercase mb-8 leading-[0.85]">{boat.name}</h1>
            <p className="text-2xl italic font-light opacity-80 max-w-2xl mx-auto leading-relaxed">
              "{boat.description}"
            </p>
          </div>
          <div className="mt-20 flex gap-12 justify-center border-t border-white/10 pt-12">
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Vessel Rate</span>
              <span className="text-3xl font-heading-public tracking-tight">${boat.price}<span className="text-sm opacity-40">/hr</span></span>
            </div>
            <div className="w-[1px] bg-white/10" />
            <div className="flex flex-col items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Full Capacity</span>
              <span className="text-3xl font-heading-public tracking-tight">{boat.capacity}<span className="text-sm opacity-40"> Guests</span></span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <Compass className="w-8 h-8" />
        </div>
      </section>

      {/* Redesigned Presentation Area */}
      <section className="presentation-area flex flex-col lg:flex-row min-h-screen relative">
        {/* Sticky Visual (Left) */}
        <div className="vessel-sticky-visual lg:w-1/2 h-screen bg-primary relative overflow-hidden lg:sticky lg:top-0">
          <img 
            src={boat.imageUrl || ""} 
            className="w-full h-full object-cover opacity-80 scale-110" 
            alt="Vessel Detail View" 
          />
          <div className="absolute inset-0 bg-primary/20 shadow-inner" />
          <div className="absolute bottom-12 left-12">
            <div className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl max-w-sm">
              <h3 className="text-secondary font-heading-public text-xl mb-3">Onboard Excellence</h3>
              <p className="text-secondary/60 text-xs leading-relaxed italic">
                From the hand-stitched leather upholstery to the cutting-edge navigation array, every millimeter of the {boat.name} is engineered for prestige.
              </p>
            </div>
          </div>
        </div>

        {/* Scrolling Intel (Right) */}
        <div className="lg:w-1/2 bg-white">
          {/* Section 1: Specs */}
          <div className="info-section p-12 lg:p-24 border-b border-primary/5">
            <span className="text-accent uppercase text-[10px] tracking-[0.4em] font-black mb-6 block">Technical Intel</span>
            <h2 className="text-5xl font-heading-public mb-16 tracking-tight">The Capability Ledger</h2>
            
            <div className="ledger-container space-y-0">
              {[
                { label: "Vessel Class", value: boat.id > 2 ? "High-Speed Cruiser" : "Luxury Charter", icon: Ship, proof: "Ocean-Grade Certified" },
                { label: "Dimensions", value: boat.dimensions || "Class Secret", icon: Ruler, proof: "Port Precision" },
                { label: "Wind Stability", value: "Master Rating", icon: Wind, proof: "All-Weather Hull" },
                { label: "Navigational Gear", value: "Garmin Array", icon: MapIcon, proof: "Digital Command" },
                { label: "Safety Protocols", value: "Tier 1 Verified", icon: Shield, proof: "Coastal Guard Standard" }
              ].map((spec, i) => (
                <div key={i} className="ledger-row flex items-center justify-between py-10 border-b border-primary/5 group hover:bg-secondary/30 transition-all px-6 -mx-6 rounded-2xl">
                  <div className="flex items-center gap-8">
                    <div className="p-3 bg-primary/5 rounded-xl group-hover:bg-primary group-hover:text-secondary transition-colors">
                      <spec.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-primary/30 font-black mb-1">{spec.label}</p>
                      <p className="text-2xl font-heading-public tracking-tight">{spec.value}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-accent uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    {spec.proof}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Onboard Experience */}
          <div className="info-section p-12 lg:p-24 bg-secondary/20">
            <span className="text-accent uppercase text-[10px] tracking-[0.4em] font-black mb-6 block">The Voyage</span>
            <h2 className="text-5xl font-heading-public mb-12 tracking-tight">Onboard Amenities</h2>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-widest">Master Suite</h4>
                <p className="text-xs text-primary/60 leading-loose font-medium italic">Spacious quarters with panoramic ocean views and private climate control.</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-widest">Sky Deck</h4>
                <p className="text-xs text-primary/60 leading-loose font-medium italic">Unobstructed sunbathing area with integrated sound system and ambient lighting.</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-widest">Full Galley</h4>
                <p className="text-xs text-primary/60 leading-loose font-medium italic">Equipped for professional meal preparation by our optional onboard chef.</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-widest">Swim Platform</h4>
                <p className="text-xs text-primary/60 leading-loose font-medium italic">Hydraulic platform for easy access to the clear blue waters of the marina.</p>
              </div>
            </div>
          </div>

          {/* Section 3: Booking Form */}
          <div className="info-section p-12 lg:p-24 bg-white">
            <span className="text-accent uppercase text-[10px] tracking-[0.4em] font-black mb-6 block">Secure Passage</span>
            <h2 className="text-5xl font-heading-public mb-16 tracking-tight">Initiate Reservation</h2>
            
            <form className="space-y-12" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-8">
                <p className="text-[10px] uppercase tracking-[0.3em] font-black text-primary/20">Personnel Registry</p>
                <div className="space-y-8">
                  <div className="relative border-b-2 border-primary/10 focus-within:border-accent transition-colors pb-3 flex items-center gap-4 group">
                    <User className="w-5 h-5 text-primary/20 group-focus-within:text-accent transition-colors" />
                    <input {...register("fullName")} placeholder="Full Registry Name" className="bg-transparent w-full outline-none text-base font-medium placeholder:text-primary/20" />
                  </div>
                  {errors.fullName && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest ml-9">{errors.fullName.message}</p>}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-2">
                      <div className="relative border-b-2 border-primary/10 focus-within:border-accent transition-colors pb-3 flex items-center gap-4 group">
                        <Phone className="w-5 h-5 text-primary/20 group-focus-within:text-accent transition-colors" />
                        <input {...register("phone")} placeholder="Phone Connection" className="bg-transparent w-full outline-none text-base font-medium placeholder:text-primary/20" />
                      </div>
                      {errors.phone && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest ml-9">{errors.phone.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <div className="relative border-b-2 border-primary/10 focus-within:border-accent transition-colors pb-3 flex items-center gap-4 group">
                        <Mail className="w-5 h-5 text-primary/20 group-focus-within:text-accent transition-colors" />
                        <input {...register("email")} placeholder="Digital Frequency (Email)" className="bg-transparent w-full outline-none text-base font-medium placeholder:text-primary/20" />
                      </div>
                      {errors.email && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest ml-9">{errors.email.message}</p>}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-10 pt-8 border-t border-primary/5">
                <p className="text-[10px] uppercase tracking-[0.3em] font-black text-primary/20">Voyage Schedule</p>
                <div className="grid grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-primary/40">Departure</label>
                    <div className="relative border-b-2 border-primary/10 focus-within:border-accent transition-colors pb-3">
                      <input type="datetime-local" {...register("startDate")} className="bg-transparent w-full outline-none text-sm font-bold uppercase" />
                      <Calendar className="absolute right-0 top-0 w-4 h-4 text-primary/20 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest font-black text-primary/40">Return</label>
                    <div className="relative border-b-2 border-primary/10 focus-within:border-accent transition-colors pb-3">
                      <input type="datetime-local" {...register("endDate")} className="bg-transparent w-full outline-none text-sm font-bold uppercase" />
                      <Calendar className="absolute right-0 top-0 w-4 h-4 text-primary/20 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-black text-primary/40">Guest Manifest</label>
                  <select {...register("peopleCount")} className="w-full bg-transparent border-b-2 border-primary/10 focus-within:border-accent outline-none pb-4 text-lg font-bold appearance-none">
                    {[...Array(boat.capacity)].map((_, i) => (
                      <option key={i+1} value={i+1}>{i+1} Guests Assigned</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-16 flex flex-col items-center gap-10">
                <div className="flex justify-between w-full border-b border-primary/5 pb-8">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-widest font-black text-primary/30">Charter Estimation</span>
                    <span className="text-sm font-bold italic text-primary/60">Based on hourly rate of ${boat.price}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-6xl font-heading-public text-accent tracking-tighter">${totalPrice.toLocaleString()}</span>
                  </div>
                </div>
                <Button type="submit" variant="accent" size="lg" className="w-full h-20 text-lg shadow-2xl shadow-accent/20 rounded-2xl">
                  Confirm Passage Request
                </Button>
                <p className="text-[10px] text-primary/30 text-center px-12 leading-relaxed uppercase tracking-widest font-bold">
                  * All voyages are subject to maritime clearance and crew availability. Final confirmation will be issued via the Harbor Master.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

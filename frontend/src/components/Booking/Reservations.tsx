import { useState } from "react"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../ui/Table"
import { Badge } from "../ui/Badge"
import { Button } from "../ui/Button"
import { Search, Filter, MoreVertical, Eye, ChevronDown, ChevronUp, Phone, Mail, Clock } from "lucide-react"

export default function Reservations() {
  const [expandedRow, setExpandedRow] = useState<string | null>(null)

  const reservations = [
    { 
      id: "RES-1042", 
      guest: { name: "Elena Gilbert", phone: "+1 (555) 012-3456", email: "elena@mysticfalls.com", method: "WhatsApp" },
      vessel: "Oceanis 46.1", 
      date: "Jul 24, 2026", 
      duration: "4 hrs", 
      status: "CONFIRMED", 
      total: "$1,800" 
    },
    { 
      id: "RES-1043", 
      guest: { name: "Stefan Salvatore", phone: "+1 (555) 987-6543", email: "stefan@mysticfalls.com", method: "Email" },
      vessel: "Lagoon 450 F", 
      date: "Jul 25, 2026", 
      duration: "8 hrs", 
      status: "PENDING", 
      total: "$5,200" 
    },
    { 
      id: "RES-1044", 
      guest: { name: "Damon Salvatore", phone: "+1 (555) 444-2222", email: "damon@mysticfalls.com", method: "Phone" },
      vessel: "Sunseeker Predator", 
      date: "Jul 25, 2026", 
      duration: "3 hrs", 
      status: "NEW", 
      total: "$2,400" 
    },
  ]

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id)
  }

  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-heading-admin font-bold tracking-tight">Reservations Ledger</h1>
          <p className="text-primary/40 text-sm">Monitor and manage all active and upcoming maritime charters.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="flex gap-2">
            <Filter className="w-4 h-4" /> Filter
          </Button>
          <Button variant="accent" size="sm">New Reservation</Button>
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-primary/5 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-primary/5 flex justify-between items-center bg-secondary/5">
          <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-lg border border-primary/10 w-80">
            <Search className="w-4 h-4 text-primary/30" />
            <input type="text" placeholder="Find by ID or Guest Name..." className="bg-transparent outline-none text-xs w-full" />
          </div>
          <div className="flex gap-4">
            <Badge variant="outline" className="cursor-pointer hover:bg-primary/5 transition-colors">All (42)</Badge>
            <Badge variant="warning" className="cursor-pointer">Pending (12)</Badge>
            <Badge variant="success" className="cursor-pointer">Confirmed (24)</Badge>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10"></TableHead>
              <TableHead>Booking ID</TableHead>
              <TableHead>Guest</TableHead>
              <TableHead>Vessel</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reservations.map((res) => (
              <>
                <TableRow key={res.id} className={`group ${expandedRow === res.id ? 'bg-accent/5' : ''}`}>
                  <TableCell>
                    <button onClick={() => toggleRow(res.id)} className="p-1 hover:bg-primary/5 rounded">
                      {expandedRow === res.id ? <ChevronUp className="w-4 h-4 text-accent" /> : <ChevronDown className="w-4 h-4 text-primary/20" />}
                    </button>
                  </TableCell>
                  <TableCell className="font-bold text-accent">{res.id}</TableCell>
                  <TableCell className="font-bold">{res.guest.name}</TableCell>
                  <TableCell className="font-medium text-primary/60 italic">{res.vessel}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-primary/20" />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold">{res.date}</span>
                        <span className="text-[9px] text-primary/40 uppercase tracking-widest font-black">{res.duration}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        res.status === 'CONFIRMED' ? 'success' : 
                        res.status === 'PENDING' ? 'warning' : 
                        res.status === 'NEW' ? 'default' : 'error'
                      }
                      className="px-3"
                    >
                      {res.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-black">{res.total}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-secondary rounded-lg text-primary/40 hover:text-primary transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
                
                {expandedRow === res.id && (
                  <TableRow className="bg-accent/5 border-none">
                    <td colSpan={8} className="p-0">
                      <div className="px-20 py-8 grid grid-cols-3 gap-12 animate-in fade-in slide-in-from-top-4 duration-500">
                        <div className="space-y-4">
                          <p className="text-[10px] uppercase font-black tracking-[0.2em] text-accent">Contact Details</p>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm">
                              <Phone className="w-4 h-4 text-primary/20" />
                              <span>{res.guest.phone}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                              <Mail className="w-4 h-4 text-primary/20" />
                              <span className="underline decoration-primary/10">{res.guest.email}</span>
                            </div>
                            <Badge variant="outline" className="mt-2">Prefers: {res.guest.method}</Badge>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <p className="text-[10px] uppercase font-black tracking-[0.2em] text-accent">Voyage Specs</p>
                          <div className="space-y-2">
                            <p className="text-sm">Vessel: <span className="font-bold">{res.vessel}</span></p>
                            <p className="text-sm">People: <span className="font-bold">6 Guests</span></p>
                            <p className="text-sm">Total: <span className="font-bold text-accent">{res.total}</span></p>
                          </div>
                        </div>
                        <div className="flex flex-col justify-end gap-3">
                          <Button variant="primary" size="sm">Manage Status</Button>
                          <Button variant="outline" size="sm">Modify Voyage</Button>
                        </div>
                      </div>
                    </td>
                  </TableRow>
                )}
              </>
            ))}
          </TableBody>
        </Table>
        
        <div className="p-6 border-t border-primary/5 flex justify-between items-center text-[10px] text-primary/40 font-black uppercase tracking-widest bg-secondary/5">
          <span>Showing {reservations.length} of 42 records</span>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 bg-white border border-primary/5 rounded-lg hover:bg-accent hover:text-white transition-all disabled:opacity-30">Prev</button>
            <button className="px-4 py-1.5 bg-white border border-primary/5 rounded-lg hover:bg-accent hover:text-white transition-all">Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { Link, Outlet, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Ship, 
  Calendar, 
  Users, 
  LogOut, 
  Bell, 
  Search,
  Anchor
} from 'lucide-react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const SidebarItem = ({ to, icon: Icon, children }: { to: string, icon: any, children: React.ReactNode }) => {
  const location = useLocation()
  const isActive = location.pathname === to

  return (
    <Link 
      to={to} 
      className={cn(
        "flex items-center gap-3 px-6 py-4 transition-colors relative group",
        isActive ? "bg-white/5 text-accent font-semibold" : "text-secondary/60 hover:bg-white/5 hover:text-secondary"
      )}
    >
      <Icon className={cn("w-5 h-5 transition-colors", isActive ? "text-accent" : "text-secondary/40 group-hover:text-secondary/60")} />
      <span className="font-body-admin text-sm tracking-wide">{children}</span>
      {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />}
    </Link>
  )
}

export const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-secondary/30 font-body-admin text-primary">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-secondary flex flex-col fixed inset-y-0 z-50 shadow-2xl">
        <div className="p-8 flex items-center gap-3 border-b border-secondary/10">
          <Anchor className="w-8 h-8 text-accent" />
          <div className="flex flex-col">
            <span className="font-heading-admin text-lg font-bold leading-none tracking-tight">MARINA</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary/40">Command Center</span>
          </div>
        </div>
        
        <nav className="mt-8 flex-grow">
          <SidebarItem to="/admin" icon={LayoutDashboard}>Command Center</SidebarItem>
          <SidebarItem to="/admin/fleet" icon={Ship}>Fleet Inventory</SidebarItem>
          <SidebarItem to="/admin/reservations" icon={Calendar}>Reservations</SidebarItem>
          <SidebarItem to="/admin/clients" icon={Users}>Guest Roster</SidebarItem>
        </nav>

        <div className="p-6 border-t border-secondary/10">
          <Link to="/" className="flex items-center gap-3 px-6 py-4 text-secondary/40 hover:text-secondary transition-colors group">
            <LogOut className="w-5 h-5 group-hover:text-accent transition-colors" />
            <span className="text-sm font-medium">Log Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-grow pl-64 flex flex-col">
        {/* Topbar */}
        <header className="h-20 bg-white border-b border-primary/5 flex items-center justify-between px-10 sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-4 bg-secondary/50 px-5 py-2.5 rounded-xl w-96 border border-primary/5 focus-within:border-accent/30 transition-colors">
            <Search className="w-4 h-4 text-primary/30" />
            <input 
              type="text" 
              placeholder="Search across fleet, guests, or logs..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-primary/20"
            />
          </div>
          
          <div className="flex items-center gap-8">
            <button className="relative p-2.5 hover:bg-secondary/50 rounded-xl transition-colors group">
              <Bell className="w-5 h-5 text-primary/40 group-hover:text-primary transition-colors" />
              <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-accent rounded-full border-2 border-white animate-pulse" />
            </button>
            <div className="h-8 w-[1px] bg-primary/10" />
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-sm font-bold tracking-tight">Capitán Rivera</span>
                <span className="text-[10px] uppercase tracking-widest text-primary/40 font-semibold">Administrator</span>
              </div>
              <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center text-accent font-bold text-sm shadow-lg transform rotate-3 hover:rotate-0 transition-transform cursor-pointer">
                CR
              </div>
            </div>
          </div>
        </header>

        <main className="p-10 flex-grow max-w-7xl">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

import { Button } from "../ui/Button"
import { Anchor, Lock, Mail, Loader2, AlertCircle } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

// Mock Authorized Personnel
const MOCK_STAFF = {
  email: "capitan@oceanicescapes.com",
  password: "marina-prestige",
  name: "Capitán Rivera",
  role: "CAPITAN"
}

export default function StaffLogin() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({ email: "", password: "" })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    // Simulate Network Latency
    await new Promise(resolve => setTimeout(resolve, 1500))

    if (formData.email === MOCK_STAFF.email && formData.password === MOCK_STAFF.password) {
      // Mock Success: Store credentials and establish session
      localStorage.setItem('harbor_session', JSON.stringify({
        token: 'mock-jwt-token-marina-2026',
        user: { name: MOCK_STAFF.name, role: MOCK_STAFF.role }
      }))
      navigate('/admin')
    } else {
      setError("Invalid credentials. Access denied by Harbor Security.")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary font-body-admin relative overflow-hidden selection:bg-accent selection:text-secondary">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full -mr-96 -mt-96 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full -ml-72 -mb-72 animate-pulse [animation-delay:2s]" />

      <div className="w-full max-w-md relative z-10 px-8">
        <div className="text-center mb-12">
          <Link to="/" className="inline-flex items-center gap-3 mb-8 group">
            <Anchor className="w-10 h-10 text-accent group-hover:rotate-12 transition-transform" />
            <span className="font-heading-public text-3xl tracking-tighter uppercase text-primary">Oceanic Escapes</span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-primary">Harbor Staff Portal</h1>
          <p className="text-primary/40 text-[10px] uppercase tracking-[0.3em] mt-3 font-black">Authorized Operational Personnel Only</p>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-primary/5 relative overflow-hidden">
          {isLoading && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-4 animate-in fade-in duration-300">
              <Loader2 className="w-10 h-10 text-accent animate-spin" />
              <p className="text-[10px] uppercase tracking-[0.2em] font-black text-primary/40">Synchronizing Connection...</p>
            </div>
          )}

          <form className="space-y-10" onSubmit={handleLogin}>
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 animate-in slide-in-from-top-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <p className="text-xs font-bold text-red-600 tracking-tight">{error}</p>
              </div>
            )}

            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest font-black text-primary/30 ml-1">Staff Email Frequency</label>
              <div className="relative border-b-2 border-primary/5 focus-within:border-accent transition-colors pb-3 group">
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="capitan@oceanicescapes.com"
                  className="bg-transparent w-full outline-none text-sm font-bold placeholder:text-primary/10"
                  required
                />
                <Mail className="absolute right-0 top-0 w-4 h-4 text-primary/20 group-focus-within:text-accent transition-colors" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-end ml-1">
                <label className="text-[10px] uppercase tracking-widest font-black text-primary/30">Harbor Access Key</label>
                <button type="button" className="text-[10px] uppercase tracking-widest font-black text-accent hover:underline decoration-2">Forgot Key?</button>
              </div>
              <div className="relative border-b-2 border-primary/5 focus-within:border-accent transition-colors pb-3 group">
                <input 
                  type="password" 
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="bg-transparent w-full outline-none text-sm font-bold placeholder:text-primary/10 tracking-[0.3em]"
                  required
                />
                <Lock className="absolute right-0 top-0 w-4 h-4 text-primary/20 group-focus-within:text-accent transition-colors" />
              </div>
            </div>

            <div className="pt-6">
              <Button type="submit" variant="primary" size="lg" className="w-full h-16 rounded-2xl shadow-xl shadow-primary/10 active:scale-95 transition-all">
                Establish Operational Bridge
              </Button>
            </div>
          </form>
        </div>

        <div className="text-center mt-12 space-y-4">
          <p className="text-[9px] uppercase tracking-[0.4em] font-black text-primary/20">
            &copy; 2026 Marina Command & Signal Division
          </p>
          <div className="p-4 bg-secondary/50 rounded-xl inline-block border border-primary/5">
            <p className="text-[8px] uppercase tracking-widest text-primary/40 font-bold mb-1">Mock Credentials</p>
            <p className="text-[10px] text-primary/60 font-mono">capitan@oceanicescapes.com / marina-prestige</p>
          </div>
        </div>
      </div>
    </div>
  )
}

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "../../lib/utils"

interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  side?: 'left' | 'right'
}

export function Drawer({ isOpen, onClose, title, children, side = 'right' }: DrawerProps) {
  const sideClasses = {
    left: "left-0",
    right: "right-0",
  }

  const transformClasses = {
    left: isOpen ? "translate-x-0" : "-translate-x-full",
    right: isOpen ? "translate-x-0" : "translate-x-full",
  }

  return (
    <>
      {/* Scrim */}
      <div 
        className={cn(
          "fixed inset-0 bg-primary/40 backdrop-blur-[2px] z-[60] transition-opacity duration-500",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      
      {/* Panel */}
      <div 
        className={cn(
          "fixed top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-500 ease-out p-10 flex flex-col",
          sideClasses[side],
          transformClasses[side]
        )}
      >
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-primary/5">
          {title && <h2 className="font-heading-admin text-xl font-bold tracking-tight">{title}</h2>}
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-secondary rounded-full transition-colors group"
          >
            <X className="w-5 h-5 text-primary/40 group-hover:text-primary" />
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto">
          {children}
        </div>
      </div>
    </>
  )
}

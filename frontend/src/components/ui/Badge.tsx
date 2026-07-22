import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'outline'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: "bg-primary/10 text-primary border-primary/20",
    success: "bg-success/10 text-success border-success/20",
    warning: "bg-accent/10 text-accent border-accent/20",
    error: "bg-red-500/10 text-red-600 border-red-500/20",
    outline: "bg-transparent text-primary/60 border-primary/10",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest border rounded-full transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

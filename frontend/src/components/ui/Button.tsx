import * as React from "react"
import { cn } from "../../lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-secondary hover:bg-primary/90",
      secondary: "bg-secondary text-primary hover:bg-secondary/80",
      accent: "bg-accent text-secondary hover:bg-accent/90 shadow-lg shadow-accent/20",
      outline: "border-2 border-primary/20 bg-transparent hover:bg-primary hover:text-secondary",
      ghost: "bg-transparent hover:bg-primary/5 text-primary/60 hover:text-primary",
    }
    
    const sizes = {
      sm: "px-3 py-1.5 text-xs tracking-wider",
      md: "px-6 py-2.5 text-sm tracking-widest",
      lg: "px-8 py-3.5 text-base tracking-[0.15em]",
    }

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium uppercase transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)

Button.displayName = "Button"

export { Button }

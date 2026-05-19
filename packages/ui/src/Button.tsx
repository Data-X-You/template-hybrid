import type { ButtonHTMLAttributes } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost"
}

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 disabled:pointer-events-none disabled:opacity-50"
  const variants = {
    primary: "bg-sage text-ivory hover:bg-sage/90 focus:ring-sage",
    secondary: "border border-gold text-gold hover:bg-gold/10 focus:ring-gold",
    ghost: "text-ink hover:bg-ink/10 focus:ring-ink",
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

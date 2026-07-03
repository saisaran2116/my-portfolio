import { cn } from "@/lib/utils"
import { ReactNode } from "react"

export function TypographyDisplay({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <h1 className={cn("type-display", className)}>
      {children}
    </h1>
  )
}

export function TypographyH1({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <h1 className={cn("type-h1", className)}>
      {children}
    </h1>
  )
}

export function TypographyH2({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <h2 className={cn("type-h2", className)}>
      {children}
    </h2>
  )
}

export function TypographyP({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <p className={cn("type-body", className)}>
      {children}
    </p>
  )
}

export function TypographyCaption({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <span className={cn("type-caption", className)}>
      {children}
    </span>
  )
}

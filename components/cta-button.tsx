"use client"

import { ArrowRight } from "lucide-react"

interface CTAButtonProps {
  children: React.ReactNode
  onClick?: () => void
}

export function CTAButton({ children, onClick }: CTAButtonProps) {
  return (
    <button
      onClick={onClick}
      className="block w-full bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-dark)] text-[var(--bg)] font-extrabold text-sm tracking-wide border-0 rounded-[14px] py-4 px-5 text-center relative overflow-hidden cursor-pointer transition-transform active:scale-[0.97] animate-glow"
    >
      <span className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/[0.18] to-transparent animate-shimmer" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
        <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={3} />
      </span>
    </button>
  )
}

"use client"

import { useEffect, useRef } from "react"

interface Dot {
  x: number
  y: number
  r: number
  speed: number
  opacity: number
  pulse: number
  pulseSpeed: number
}

interface Blob {
  x: number
  y: number
  r: number
  opacity: number
}

export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let W = window.innerWidth
    let H = window.innerHeight
    const EMERALD = "16,185,129"

    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }

    window.addEventListener("resize", resize)
    resize()

    // Create floating glow dots
    const dots: Dot[] = []
    for (let i = 0; i < 18; i++) {
      dots.push({
        x: Math.random() * 1000,
        y: Math.random() * 2000,
        r: 1.5 + Math.random() * 2.5,
        speed: 0.15 + Math.random() * 0.25,
        opacity: 0.08 + Math.random() * 0.14,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.008 + Math.random() * 0.012,
      })
    }

    // Large soft glow blobs
    const blobs: Blob[] = [
      { x: 0.15, y: 0.2, r: 180, opacity: 0.04 },
      { x: 0.85, y: 0.55, r: 140, opacity: 0.03 },
      { x: 0.5, y: 0.8, r: 160, opacity: 0.035 },
    ]

    let animationId: number

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      // Draw blobs
      blobs.forEach((b) => {
        const grd = ctx.createRadialGradient(
          b.x * W,
          b.y * H,
          0,
          b.x * W,
          b.y * H,
          b.r
        )
        grd.addColorStop(0, `rgba(${EMERALD},${b.opacity})`)
        grd.addColorStop(1, `rgba(${EMERALD},0)`)
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(b.x * W, b.y * H, b.r, 0, Math.PI * 2)
        ctx.fill()
      })

      // Draw dots
      dots.forEach((d) => {
        d.pulse += d.pulseSpeed
        const alpha = d.opacity * (0.6 + 0.4 * Math.sin(d.pulse))
        ctx.beginPath()
        ctx.arc(d.x % W, d.y % H, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${EMERALD},${alpha})`
        ctx.fill()

        // Subtle glow around dot
        const grd = ctx.createRadialGradient(
          d.x % W,
          d.y % H,
          0,
          d.x % W,
          d.y % H,
          d.r * 5
        )
        grd.addColorStop(0, `rgba(${EMERALD},${alpha * 0.3})`)
        grd.addColorStop(1, `rgba(${EMERALD},0)`)
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(d.x % W, d.y % H, d.r * 5, 0, Math.PI * 2)
        ctx.fill()

        // Float upward slowly
        d.y -= d.speed
        if (d.y < -20) d.y = H + 20
      })

      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      width={430}
      height={932}
    />
  )
}

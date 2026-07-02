"use client"

import { useState, useEffect } from "react"

export function LiveActivity() {
  const [countdown, setCountdown] = useState("23:47")
  const [liveCount] = useState("36,236")

  useEffect(() => {
    let time = 23 * 60 + 47

    const interval = setInterval(() => {
      time--
      if (time <= 0) time = 23 * 60 + 47
      const m = Math.floor(time / 60)
      const s = time % 60
      setCountdown(`${m}:${s < 10 ? "0" : ""}${s}`)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-[var(--card)] border border-[var(--surface-border)] rounded-[14px] px-4 py-3.5 my-6 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)] animate-pulse-dot" />
        <span className="text-xs text-[var(--text-muted)]">
          <strong className="text-[var(--emerald)] font-bold">{liveCount}</strong>{" "}
          earning right now
        </span>
      </div>
      <div className="text-[11px] text-[var(--text-muted)] opacity-70">
        Bonus ends in{" "}
        <span className="text-[var(--emerald)] font-bold tabular-nums">
          {countdown}
        </span>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect, useCallback } from "react"

interface Notification {
  id: number
  name: string
  city: string
  method: string
  amount: number
  visible: boolean
}

const names = [
  "Sarah", "Mike", "Tyler", "Emma", "Alex", "Jordan", "Chris", "Mia",
  "Jake", "Olivia", "Liam", "Ava", "Noah", "Sophia", "Ethan",
]
const cities = [
  "Miami, FL", "Austin, TX", "Denver, CO", "Phoenix, AZ", "Charlotte, NC",
  "Seattle, WA", "Nashville, TN", "Portland, OR", "Atlanta, GA", "San Diego, CA",
  "Chicago, IL", "Dallas, TX", "Tampa, FL", "Las Vegas, NV", "Columbus, OH",
  "Brooklyn, NY", "Houston, TX", "Raleigh, NC", "Minneapolis, MN", "Orlando, FL",
]
const methods = ["CashApp", "PayPal", "Zelle", "ACH", "Revolut"]
const amounts = [47, 59, 72, 87, 94, 112, 124, 138, 142, 167, 189, 203, 247, 278, 312]

export function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const createNotification = useCallback(() => {
    const id = Date.now()
    const newNotif: Notification = {
      id,
      name: names[Math.floor(Math.random() * names.length)],
      city: cities[Math.floor(Math.random() * cities.length)],
      method: methods[Math.floor(Math.random() * methods.length)],
      amount: amounts[Math.floor(Math.random() * amounts.length)],
      visible: false,
    }

    setNotifications((prev) => [...prev, newNotif])

    // Show notification after a brief delay
    setTimeout(() => {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, visible: true } : n))
      )
    }, 50)

    // Hide notification after 3.5s
    setTimeout(() => {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, visible: false } : n))
      )
    }, 3500)

    // Remove notification after animation
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id))
    }, 3900)
  }, [])

  useEffect(() => {
    // First notification after 2s
    const firstTimeout = setTimeout(createNotification, 2000)

    // Subsequent notifications every 6-8s
    const interval = setInterval(() => {
      createNotification()
    }, 6000 + Math.random() * 2000)

    return () => {
      clearTimeout(firstTimeout)
      clearInterval(interval)
    }
  }, [createNotification])

  return (
    <div className="fixed bottom-5 right-3 z-50 flex flex-col gap-2 pointer-events-none">
      {notifications.map((notif) => (
        <div
          key={notif.id}
          className={`bg-[rgba(18,18,22,0.95)] backdrop-blur-sm border border-[rgba(74,222,128,0.25)] rounded-xl py-2.5 px-3 w-[200px] shadow-[0_6px_20px_rgba(0,0,0,0.4)] flex gap-2 items-start transition-all duration-350 ${
            notif.visible ? "animate-slide-in" : "animate-slide-out"
          }`}
        >
          <div className="w-[22px] h-[22px] rounded-full bg-[var(--emerald)] text-[var(--bg)] flex items-center justify-center text-[9px] font-bold shrink-0">
            $
          </div>
          <div className="text-[10px] leading-tight text-[var(--text-muted)]">
            <strong className="text-[var(--text)]">{notif.name}</strong> from{" "}
            {notif.city}
            <br />
            cashed out{" "}
            <span className="text-[var(--emerald)] font-extrabold">
              ${notif.amount}
            </span>{" "}
            via {notif.method}
          </div>
        </div>
      ))}
    </div>
  )
}

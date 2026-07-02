import { Check } from "lucide-react"

const payouts = [
  { method: "Cash App", amount: "$124", person: "Sarah", location: "Miami, FL", time: "11 min ago" },
  { method: "PayPal", amount: "$87", person: "Mike", location: "Austin, TX", time: "27 min ago" },
  { method: "Zelle", amount: "$203", person: "Tyler", location: "Denver, CO", time: "4 min ago" },
  { method: "Cash App", amount: "$109", person: "Emma", location: "Phoenix, AZ", time: "19 min ago" },
  { method: "ACH", amount: "$312", person: "Alex", location: "Charlotte, NC", time: "8 min ago" },
  { method: "Revolut", amount: "$142", person: "Jordan", location: "Seattle, WA", time: "33 min ago" },
]

export function PayoutProofs() {
  return (
    <div className="bg-[var(--card)] border border-[var(--surface-border)] rounded-2xl p-4 my-6">
      <h2 className="text-[15px] font-extrabold text-[var(--text)] text-center mb-3.5">
        Real Payouts This Hour
      </h2>
      <div className="grid grid-cols-2 gap-2.5">
        {payouts.map((payout, index) => (
          <div
            key={index}
            className="bg-[var(--card-inner)] border border-[var(--card-inner-border)] rounded-xl p-2.5"
          >
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[10px] font-medium text-[var(--text-muted)]">
                {payout.method}
              </span>
              <div className="flex items-center gap-0.5">
                <Check className="w-2.5 h-2.5 text-[var(--emerald)]" />
                <span className="text-[8px] font-bold text-[var(--emerald)]">
                  Paid
                </span>
              </div>
            </div>
            <div className="text-xl font-black text-[var(--emerald)] leading-none mb-1">
              {payout.amount}
            </div>
            <div className="text-[9px] text-[var(--text-muted)] opacity-70 leading-tight">
              {payout.person} · {payout.location} · {payout.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

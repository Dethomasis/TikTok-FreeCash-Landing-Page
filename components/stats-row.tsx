const stats = [
  { value: "$200–$500+", label: "Weekly Earnings" },
  { value: "500K+", label: "Members" },
  { value: "4.7★", label: "App Store" },
]

export function StatsRow() {
  return (
    <div className="flex justify-center pb-5">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`flex-1 text-center py-2.5 px-1.5 border border-[var(--surface-border)] bg-[var(--card)] ${
            index === 0
              ? "rounded-l-[10px]"
              : index === stats.length - 1
              ? "rounded-r-[10px]"
              : ""
          }`}
        >
          <span className="block text-[var(--emerald)] font-extrabold text-sm tabular-nums">
            {stat.value}
          </span>
          <span className="block text-[9px] text-[var(--text-muted)] uppercase tracking-wide mt-0.5">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  )
}

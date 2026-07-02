const steps = [
  {
    number: 1,
    title: "Create your account & select 21+",
    description:
      "Game rewards are only unlocked for 21+ members. Select it when signing up.",
  },
  {
    number: 2,
    title: "Complete 2 offers to activate gaming",
    description:
      "A quick game or survey. Activates game earnings and all high-paying offers.",
  },
  {
    number: 3,
    title: "Cash out instantly",
    description:
      "Play games anytime. Withdraw via CashApp, PayPal, Zelle, Revolut — no fees.",
  },
]

export function StepsSection() {
  return (
    <div className="bg-[var(--card)] border border-[var(--surface-border)] rounded-2xl overflow-hidden my-5">
      {steps.map((step, index) => (
        <div
          key={step.number}
          className={`flex gap-3 p-3.5 px-4 ${
            index !== steps.length - 1
              ? "border-b border-[var(--surface-border)]"
              : ""
          }`}
        >
          <div className="w-6 h-6 rounded-full bg-[var(--emerald)] flex items-center justify-center text-[11px] font-extrabold text-[var(--bg)] shrink-0 mt-0.5">
            {step.number}
          </div>
          <div>
            <b className="block text-[13px] text-[var(--text)] mb-0.5 font-bold">
              {step.title}
            </b>
            <div className="text-[11px] text-[var(--text-muted)] leading-snug">
              {step.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

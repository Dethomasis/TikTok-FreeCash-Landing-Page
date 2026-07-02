const testimonials = [
  {
    name: "Sarah T.",
    location: "Miami, FL",
    initial: "S",
    quote:
      "Got my $10 bonus instantly and cashed out $124 same day playing games. This actually works.",
  },
  {
    name: "Mike R.",
    location: "Austin, TX",
    initial: "M",
    quote:
      "Already made $428 this week. Best gaming side hustle I've ever found.",
  },
  {
    name: "Tyler K.",
    location: "Denver, CO",
    initial: "T",
    quote: "CashApp hit in under 2 minutes. Insane.",
  },
]

export function Testimonials() {
  return (
    <div className="my-6">
      <h2 className="text-[15px] font-extrabold text-[var(--text)] text-center mb-3">
        Real people, real money
      </h2>
      <div className="flex gap-2.5 overflow-x-auto hide-scrollbar -mx-5 px-5 pb-2.5 snap-x snap-mandatory">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-[var(--card)] border border-[var(--surface-border)] rounded-[14px] p-3.5 min-w-[240px] max-w-[260px] shrink-0 snap-start"
          >
            <div className="flex gap-2.5 items-center mb-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--emerald)] to-[#34d399] flex items-center justify-center text-[var(--bg)] font-black text-[15px] shrink-0">
                {testimonial.initial}
              </div>
              <div>
                <div className="text-xs font-bold text-[var(--text)]">
                  {testimonial.name}
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">
                  {testimonial.location}
                </div>
              </div>
            </div>
            <p className="text-xs text-[rgba(240,242,245,0.7)] leading-snug">
              {`"${testimonial.quote}"`}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

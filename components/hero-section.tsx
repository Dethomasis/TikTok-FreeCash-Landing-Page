import Image from "next/image"

export function HeroSection() {
  return (
    <section className="flex flex-col items-center text-center pt-9 pb-6 animate-float-up">
      {/* App Icon */}
      <div className="flex items-center justify-center mb-4">
        <div className="w-16 h-16 rounded-[16px] overflow-hidden shadow-[0_0_24px_rgba(74,222,128,0.3)] border border-white/[0.07]">
          <Image
            src="/freecash-logo.webp"
            alt="Freecash"
            width={64}
            height={64}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Badge */}
      <div className="inline-flex items-center gap-1.5 bg-[var(--emerald-glow-soft)] border border-[rgba(74,222,128,0.18)] rounded-full px-3 py-1.5 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)] animate-pulse-dot" />
        <span className="text-[10px] font-bold text-[var(--emerald)] uppercase tracking-wider">
          $10 Sign-Up Bonus
        </span>
      </div>

      {/* Title */}
      <h1 className="text-[32px] font-black leading-[1.1] tracking-[-1.2px] mb-2.5">
        <span className="text-[var(--text)]">Get Paid To</span>
        <br />
        <span className="bg-gradient-to-br from-[var(--emerald)] to-[#86efac] bg-clip-text text-transparent">
          Game & Cash Out
        </span>
      </h1>

      {/* Subtitle */}
      <p className="text-[13px] text-[var(--text-muted)] leading-relaxed max-w-[310px]">
        Create your account, grab your{" "}
        <strong className="text-[var(--text)] font-semibold">
          $10 instant bonus
        </strong>
        , play games and start cashing out today.
      </p>
    </section>
  )
}

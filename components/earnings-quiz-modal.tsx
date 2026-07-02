"use client"

import { useState } from "react"
import { X } from "lucide-react"

interface EarningsQuizModalProps {
  isOpen: boolean
  onClose: () => void
}

interface QuizOption {
  emoji: string
  label: string
}

interface QuizStep {
  icon: string
  question: string
  options: QuizOption[]
  cta: string
}

const QUIZ_STEPS: QuizStep[] = [
  {
    icon: "🎂",
    question: "Are you 21 years or older?",
    options: [
      { emoji: "✅", label: "Yes, I'm 21+" },
      { emoji: "🙅", label: "No, I'm under 21" },
    ],
    cta: "Next →",
  },
  {
    icon: "📱",
    question: "What phone do you use?",
    options: [
      { emoji: "🍎", label: "iPhone" },
      { emoji: "🤖", label: "Android" },
      { emoji: "📱", label: "Other" },
    ],
    cta: "Next →",
  },
  {
    icon: "⏱️",
    question: "How much time can you spend per day?",
    options: [
      { emoji: "⏱️", label: "Less than 1 hour" },
      { emoji: "⏰", label: "1 to 3 hours" },
      { emoji: "🔥", label: "More than 3 hours" },
    ],
    cta: "Next →",
  },
  {
    icon: "✨",
    question: "Are you serious about earning money from your phone?",
    options: [
      { emoji: "💪", label: "Yes, I'm ready to start" },
      { emoji: "🤔", label: "I'm just exploring" },
    ],
    cta: "See my estimate →",
  },
]

export function EarningsQuizModal({ isOpen, onClose }: EarningsQuizModalProps) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array(QUIZ_STEPS.length).fill(null),
  )
  const [showResult, setShowResult] = useState(false)

  const handleRedirect = () => {
    const finalUrl =
      "https://swiftvisitlog.com/cf/r/6a42f9b5c1d0850012133eeb?ad_id={{ad.id}}&adset_id={{adset.id}}&campaign_id={{campaign.id}}&ad_name={{ad.name}}&adset_name={{adset.name}}&campaign_name={{campaign.name}}&source={{site_source_name}}&placement={{placement}}&click_id={{click.id}}&em={{email}}"
    window.location.href = finalUrl
  }

  const resetAndClose = () => {
    onClose()
    // Reset after the modal is hidden so the transition isn't visible
    setTimeout(() => {
      setStep(0)
      setAnswers(Array(QUIZ_STEPS.length).fill(null))
      setShowResult(false)
    }, 200)
  }

  const handleSelect = (optionIndex: number) => {
    setAnswers((prev) => {
      const next = [...prev]
      next[step] = optionIndex
      return next
    })
  }

  const handleNext = () => {
    if (step < QUIZ_STEPS.length - 1) {
      setStep(step + 1)
    } else {
      setShowResult(true)
    }
  }

  const handleBack = () => {
    if (step > 0) setStep(step - 1)
  }

  if (!isOpen) return null

  const current = QUIZ_STEPS[step]
  const selected = answers[step]
  const progress = ((step + 1) / QUIZ_STEPS.length) * 100

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-xl z-[300] flex items-center justify-center p-4">
      <div className="bg-[var(--card)] border border-[rgba(74,222,128,0.2)] rounded-[20px] w-full max-w-[360px] max-h-[92dvh] overflow-y-auto hide-scrollbar relative animate-float-up">
        {showResult ? (
          <ResultScreen onClaim={handleRedirect} onClose={resetAndClose} />
        ) : (
          <div className="p-5">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[1.5px] mb-1">
                  Earnings Quiz
                </div>
                <h2 className="text-2xl font-black text-[var(--text)] leading-none tracking-[-0.5px]">
                  Step {step + 1} of {QUIZ_STEPS.length}
                </h2>
              </div>
              <button
                onClick={resetAndClose}
                aria-label="Close quiz"
                className="w-9 h-9 shrink-0 rounded-full bg-[var(--surface)] flex items-center justify-center text-[var(--text-muted)] transition-colors active:bg-[var(--surface-border)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 w-full rounded-full bg-[var(--surface)] overflow-hidden mb-5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--emerald-dark)] to-[var(--emerald)] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Subtitle */}
            <p className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-[1px] text-center leading-relaxed mb-5 text-balance">
              Answer the below questions to see what you can earn today
            </p>

            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div
                className="w-[88px] h-[88px] rounded-full bg-[var(--emerald)] flex items-center justify-center text-4xl"
                style={{ boxShadow: "0 0 40px var(--emerald-glow-strong)" }}
              >
                <span aria-hidden="true">{current.icon}</span>
              </div>
            </div>

            {/* Question */}
            <h3 className="text-[26px] font-black text-[var(--text)] text-center leading-tight tracking-[-0.5px] mb-5 text-balance">
              {current.question}
            </h3>

            {/* Options */}
            <div className="flex flex-col gap-3 mb-5">
              {current.options.map((option, i) => {
                const isSelected = selected === i
                return (
                  <button
                    key={option.label}
                    onClick={() => handleSelect(i)}
                    className={`flex items-center gap-3 w-full rounded-[14px] py-4 px-4 border text-left transition-all active:scale-[0.98] ${
                      isSelected
                        ? "bg-[var(--emerald-glow-soft)] border-[var(--emerald)]"
                        : "bg-[var(--card-inner)] border-[var(--card-inner-border)]"
                    }`}
                  >
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {option.emoji}
                    </span>
                    <span className="flex-1 text-[17px] font-bold text-[var(--text)]">
                      {option.label}
                    </span>
                    <span
                      className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors ${
                        isSelected
                          ? "border-[var(--emerald)] bg-[var(--emerald)]"
                          : "border-[var(--text-muted)]"
                      }`}
                    >
                      {isSelected && <span className="w-2 h-2 rounded-full bg-[var(--bg)]" />}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Next / See estimate */}
            <button
              onClick={handleNext}
              disabled={selected === null}
              className={`block w-full font-extrabold text-[16px] rounded-[14px] py-4 text-center transition-all active:scale-[0.98] ${
                selected === null
                  ? "bg-[var(--emerald-dark)]/40 text-[var(--text-muted)] cursor-not-allowed"
                  : "bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-dark)] text-[var(--bg)]"
              }`}
            >
              {current.cta}
            </button>

            {/* Back / Skip */}
            {step > 0 && (
              <div className="flex items-center justify-center gap-6 mt-4">
                <button
                  onClick={handleBack}
                  className="text-sm font-bold text-[var(--text-muted)] transition-colors active:text-[var(--text)]"
                >
                  Back
                </button>
                <button
                  onClick={handleRedirect}
                  className="text-sm font-bold text-[var(--text)] underline underline-offset-4"
                >
                  Skip quiz & start now
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ResultScreen({ onClaim, onClose }: { onClaim: () => void; onClose: () => void }) {
  return (
    <div className="p-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="inline-flex items-center gap-1.5 border border-[var(--emerald)] rounded-full px-3.5 py-1.5">
          <span className="text-[var(--emerald)] text-xs font-bold">✓</span>
          <span className="text-[11px] font-bold text-[var(--emerald)] uppercase tracking-[1px]">
            Estimate Ready
          </span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close quiz"
          className="w-9 h-9 shrink-0 rounded-full bg-[var(--surface)] flex items-center justify-center text-[var(--text-muted)] transition-colors active:bg-[var(--surface-border)]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Title */}
      <h2 className="text-[34px] font-black text-[var(--text)] leading-[1.05] tracking-[-0.8px] mb-5 text-balance">
        Here's what you can earn
      </h2>

      {/* Estimate card */}
      <div className="bg-[var(--card-inner)] border border-[var(--card-inner-border)] rounded-2xl py-5 px-4 text-center mb-4">
        <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-[1.5px] mb-1.5">
          Your Estimate
        </div>
        <div className="text-[44px] font-black text-[var(--emerald)] leading-none tracking-[-1px] mb-1.5">
          $113–$400
        </div>
        <div className="text-base text-[var(--text-muted)]">daily</div>
      </div>

      {/* Boosted earnings card */}
      <div className="border border-[var(--emerald)] rounded-2xl py-5 px-4 mb-5 bg-[var(--emerald-glow-soft)]">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="text-[15px] font-black text-[var(--emerald)] uppercase tracking-[0.5px] leading-tight text-pretty max-w-[62%]">
            You're eligible for boosted earnings
          </div>
          <span className="shrink-0 bg-[var(--emerald)] text-[var(--bg)] text-[13px] font-black uppercase tracking-wide rounded-full px-3.5 py-1.5">
            Daily
          </span>
        </div>
        <div className="flex items-center gap-2.5 mb-4">
          <span className="inline-flex items-center gap-1.5 bg-[var(--card-inner)] border border-[var(--card-inner-border)] rounded-full px-2.5 py-1.5 text-[11px] font-bold text-[var(--emerald)] uppercase tracking-wide shrink-0">
            <span aria-hidden="true">⚡</span> Limited Time
          </span>
          <span className="text-[30px] font-black text-[var(--emerald)] leading-none tracking-[-1px] whitespace-nowrap">
            $249–$960
          </span>
        </div>
        <p className="text-[14px] text-[var(--text-muted)] leading-relaxed">
          <span className="font-bold text-[var(--text)]">How to participate:</span> If you wish to
          participate, simply spend $10 on an app of your choice, make $100 back.
        </p>
      </div>

      {/* CTA */}
      <div className="text-center text-[12px] font-bold text-[var(--emerald)] uppercase tracking-[1.5px] mb-3">
        Start now — Limited spots
      </div>
      <button
        onClick={onClaim}
        className="block w-full bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-dark)] text-[var(--bg)] font-extrabold text-[17px] rounded-[14px] py-4 text-center transition-transform active:scale-[0.98] animate-glow"
      >
        Claim my spot →
      </button>
      <p className="text-center text-[13px] text-[var(--text-muted)] mt-3.5">
        No credit card · Instant welcome bonus
      </p>
    </div>
  )
}

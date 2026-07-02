"use client"

import { useState } from "react"
import { BackgroundCanvas } from "@/components/background-canvas"
import { HeroSection } from "@/components/hero-section"
import { StatsRow } from "@/components/stats-row"
import { CTAButton } from "@/components/cta-button"
import { StepsSection } from "@/components/steps-section"
import { PayoutProofs } from "@/components/payout-proofs"
import { Testimonials } from "@/components/testimonials"
import { LiveActivity } from "@/components/live-activity"
import { Notifications } from "@/components/notifications"
import { EarningsQuizModal } from "@/components/earnings-quiz-modal"

export default function FreecashLanding() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleCTAClick = () => {
    setIsModalOpen(true)
  }

  return (
    <>
      <BackgroundCanvas />
      
      <div className="max-w-[390px] mx-auto px-5 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] relative z-10">
        <HeroSection />
        <StatsRow />
        
        <CTAButton onClick={handleCTAClick}>
          SEE WHAT YOU CAN EARN TODAY
        </CTAButton>
        
        <StepsSection />
        <PayoutProofs />
        <Testimonials />
        <LiveActivity />
        
        <div className="pt-2 pb-10">
          <CTAButton onClick={handleCTAClick}>
            GET $10 FREE + CASH OUT TODAY
          </CTAButton>
        </div>
      </div>
      
      <Notifications />
      <EarningsQuizModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}

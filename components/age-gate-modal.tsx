"use client"

interface AgeGateModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AgeGateModal({ isOpen, onClose }: AgeGateModalProps) {
  const handleRedirect = () => {
    const finalUrl =
      "https://swiftvisitlog.com/cf/r/6a42f9b5c1d0850012133eeb?ad_id={{ad.id}}&adset_id={{adset.id}}&campaign_id={{campaign.id}}&ad_name={{ad.name}}&adset_name={{adset.name}}&campaign_name={{campaign.name}}&source={{site_source_name}}&placement={{placement}}&click_id={{click.id}}&em={{email}}"
    window.location.href = finalUrl
  }

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/85 backdrop-blur-xl z-[300] flex items-center justify-center p-5"
      onClick={handleOverlayClick}
    >
      <div className="bg-[var(--card)] border border-[rgba(74,222,128,0.2)] rounded-[20px] py-7 px-5 w-full max-w-[340px] text-center">
        <div className="text-[9px] font-bold text-[var(--emerald)] uppercase tracking-[1.5px] mb-3.5">
          Before you go
        </div>
        <div className="text-[22px] font-black text-[var(--text)] leading-tight tracking-[-0.4px] mb-2.5">
          Select <span className="text-[var(--emerald)]">21+</span> when you sign up
        </div>
        <div className="text-xs text-[var(--text-muted)] leading-relaxed mb-5">
          Then start your first offer to unlock the exclusive gaming features and all high-paying offers on Freecash.
        </div>
        <button
          onClick={handleRedirect}
          className="block w-full bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-dark)] text-[var(--bg)] font-extrabold text-[15px] border-0 rounded-xl py-4 cursor-pointer transition-transform active:scale-[0.97]"
        >
          {"Got it → Start Earning $10 Instantly"}
        </button>
      </div>
    </div>
  )
}

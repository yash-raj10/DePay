import React from "react"

interface SendMoneyButtonProps {
  onClick: () => void
  className?: string
}

export const SendMoneyButton: React.FC<SendMoneyButtonProps> = ({
  onClick,
  className = ""
}) => {
  return (
    <button
      onClick={onClick}
      className={`plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-2 plasmo-px-4 plasmo-py-2 plasmo-bg-gradient-to-r plasmo-from-purple-600 plasmo-to-blue-600 plasmo-text-white plasmo-rounded-full plasmo-font-semibold plasmo-text-sm plasmo-shadow-lg hover:plasmo-shadow-xl plasmo-transition-all plasmo-duration-200 hover:plasmo-scale-105 plasmo-cursor-pointer plasmo-border-0 plasmo-outline-none ${className}`}>
      <span>Send Money</span>
      <span>💸</span>
    </button>
  )
}

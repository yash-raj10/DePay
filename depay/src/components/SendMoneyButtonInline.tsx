import type { FC } from "react"

interface SendMoneyButtonInlineProps {
  onClick: () => void
}

export const SendMoneyButtonInline: FC<SendMoneyButtonInlineProps> = ({
  onClick
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "8px 16px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        border: "none",
        borderRadius: "20px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(102, 126, 234, 0.3)",
        transition: "all 0.2s ease",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)"
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.4)"
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)"
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(102, 126, 234, 0.3)"
      }}>
      Send Money 💸
    </button>
  )
}

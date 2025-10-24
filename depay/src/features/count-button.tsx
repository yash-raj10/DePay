import { useState } from "react"

export const CountButton = () => {
  const [count, setCount] = useState(0)

  return (
    <button
      onClick={() => setCount((count) => count + 1)}
      style={{
        padding: "8px 16px",
        background: "#667eea",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "600"
      }}>
      Count: {count}
    </button>
  )
}

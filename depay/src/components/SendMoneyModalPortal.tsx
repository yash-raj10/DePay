import React from "react"

interface SendMoneyModalPortalProps {
  username: string
  onClose: () => void
}

const styles = {
  backdrop: {
    position: "fixed" as const,
    inset: "0",
    zIndex: 2147483647,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    backdropFilter: "blur(4px)",
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
  },
  modal: {
    backgroundColor: "white",
    borderRadius: "16px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    width: "100%",
    maxWidth: "448px",
    margin: "0 16px",
    overflow: "hidden",
    boxSizing: "border-box" as const
  },
  header: {
    background:
      "linear-gradient(to right, rgb(147, 51, 234), rgb(37, 99, 235))",
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  title: {
    fontSize: "20px",
    fontWeight: "700",
    color: "white",
    margin: "0"
  },
  closeButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    color: "white",
    borderRadius: "50%",
    width: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    border: "0",
    fontSize: "24px",
    fontWeight: "700"
  },
  content: { padding: "24px" },
  field: { marginBottom: "24px" },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "rgb(55, 65, 81)",
    marginBottom: "8px"
  },
  recipientBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: "rgb(243, 244, 246)",
    borderRadius: "8px",
    padding: "12px 16px"
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    paddingLeft: "32px",
    border: "2px solid rgb(229, 231, 235)",
    borderRadius: "8px",
    fontSize: "18px",
    fontWeight: "600",
    outline: "none",
    backgroundColor: "white",
    color: "rgb(17, 24, 39)",
    boxSizing: "border-box" as const
  },
  textarea: {
    width: "100%",
    padding: "12px 16px",
    border: "2px solid rgb(229, 231, 235)",
    borderRadius: "8px",
    outline: "none",
    resize: "none" as const,
    fontFamily: "inherit",
    fontSize: "14px",
    backgroundColor: "white",
    color: "rgb(17, 24, 39)",
    boxSizing: "border-box" as const
  },
  buttonRow: { display: "flex", gap: "12px" },
  cancelButton: {
    flex: "1",
    padding: "12px 16px",
    backgroundColor: "rgb(229, 231, 235)",
    color: "rgb(31, 41, 55)",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    border: "0",
    fontSize: "14px"
  },
  sendButton: {
    flex: "1",
    padding: "12px 16px",
    background:
      "linear-gradient(to right, rgb(147, 51, 234), rgb(37, 99, 235))",
    color: "white",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    border: "0",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    fontSize: "14px"
  }
}

export const SendMoneyModalPortal: React.FC<SendMoneyModalPortalProps> = ({
  username,
  onClose
}) => {
  return (
    <div
      style={styles.backdrop}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ ...styles.modal }}>
        <style>{`
          #depay-modal * {
            box-sizing: border-box;
          }
        `}</style>
        <div id="depay-modal">
          <div style={styles.header}>
            <h2 style={styles.title}>Send Money 💸</h2>
            <button
              onClick={onClose}
              style={styles.closeButton}
              aria-label="Close">
              ×
            </button>
          </div>

          <div style={styles.content}>
            <div style={styles.field}>
              <label style={styles.label}>Recipient</label>
              <div style={styles.recipientBox}>
                <span style={{ fontSize: "24px" }}>👤</span>
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: "600",
                    color: "rgb(17, 24, 39)"
                  }}>
                  @{username}
                </span>
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Amount</label>
              <div style={{ position: "relative" }}>
                <span
                  style={{
                    position: "absolute",
                    left: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "rgb(107, 114, 128)",
                    fontSize: "18px",
                    pointerEvents: "none" as const
                  }}>
                  $
                </span>
                <input type="number" placeholder="0.00" style={styles.input} />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Message (Optional)</label>
              <textarea
                placeholder="Add a message..."
                rows={3}
                style={styles.textarea}
              />
            </div>

            <div style={styles.buttonRow}>
              <button onClick={onClose} style={styles.cancelButton}>
                Cancel
              </button>
              <button style={styles.sendButton}>Send 💸</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

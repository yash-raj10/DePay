import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
  all_frames: false
}

window.addEventListener("message", (event) => {
  if (event.source !== window) return

  if (event.data.type === "PHANTOM_CONNECTED" && event.data.address) {
    chrome.runtime.sendMessage({
      type: "WALLET_CONNECTED",
      wallet: event.data.address
    })
  }

  if (event.data.type === "PHANTOM_DISCONNECTED") {
    chrome.runtime.sendMessage({ type: "WALLET_DISCONNECTED" })
  }
})

export {}

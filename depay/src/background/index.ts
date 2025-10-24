chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "WALLET_CONNECTED" && msg.wallet) {
    chrome.storage.local.set({ phantom_wallet_address: msg.wallet })
    sendResponse({ success: true })
    return true
  }

  if (msg.type === "WALLET_DISCONNECTED") {
    chrome.storage.local.remove(["phantom_wallet_address"])
    sendResponse({ success: true })
    return true
  }
})

export {}

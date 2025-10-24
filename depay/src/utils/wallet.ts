// Get wallet address
export const getWalletAddress = (): Promise<string | null> => {
  return new Promise((resolve) => {
    chrome.storage.local.get("phantom_wallet_address", (res) => {
      resolve(res.phantom_wallet_address || null)
    })
  })
}

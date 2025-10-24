import { useEffect, useState } from "react"

import "~style.css"

function IndexPopup() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null)

  useEffect(() => {
    // Load saved wallet address
    chrome.storage.local.get(["phantom_wallet_address"], (result) => {
      if (result.phantom_wallet_address) {
        setWalletAddress(result.phantom_wallet_address)
      }
    })

    // Listen for storage changes
    chrome.storage.onChanged.addListener((changes) => {
      if (changes.phantom_wallet_address) {
        setWalletAddress(changes.phantom_wallet_address.newValue || null)
      }
    })
  }, [])

  const openWalletPage = () => {
    // Open the local development server
    chrome.tabs.create({
      url: "http://localhost:8000/"
    })
  }

  const disconnectWallet = () => {
    chrome.storage.local.remove(["phantom_wallet_address"])
    setWalletAddress(null)
  }

  const shortenAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`
  }

  return (
    <div className="plasmo-w-80 plasmo-p-6 plasmo-bg-gradient-to-br plasmo-from-purple-50 plasmo-to-blue-50">
      <div className="plasmo-text-center plasmo-mb-6">
        <h1 className="plasmo-text-2xl plasmo-font-bold plasmo-text-transparent plasmo-bg-clip-text plasmo-bg-gradient-to-r plasmo-from-purple-600 plasmo-to-blue-600 plasmo-mb-2">
          DePay 💸
        </h1>
        <p className="plasmo-text-sm plasmo-text-gray-600">
          Decentralized Payments
        </p>
      </div>

      {!walletAddress ? (
        <div className="plasmo-space-y-4">
          <div className="plasmo-bg-white plasmo-rounded-xl plasmo-p-4 plasmo-shadow-sm">
            <p className="plasmo-text-sm plasmo-text-gray-700 plasmo-mb-3 plasmo-text-center">
              Connect your Phantom wallet to start sending money
            </p>
          </div>

          <button
            onClick={openWalletPage}
            className="plasmo-w-full plasmo-flex plasmo-items-center plasmo-justify-center plasmo-gap-3 plasmo-px-6 plasmo-py-3 plasmo-bg-gradient-to-r plasmo-from-purple-600 plasmo-to-blue-600 plasmo-text-white plasmo-rounded-xl plasmo-font-semibold plasmo-shadow-lg hover:plasmo-shadow-xl plasmo-transition-all hover:plasmo-scale-105">
            <svg
              className="plasmo-w-6 plasmo-h-6"
              viewBox="0 0 128 128"
              fill="none">
              <path
                d="M95.5 27.5L102.5 34.5L95.5 41.5L88.5 34.5L95.5 27.5Z"
                fill="white"
              />
              <path d="M64 0L38 26L64 52L90 26L64 0Z" fill="white" />
              <path
                d="M32.5 86.5L39.5 93.5L32.5 100.5L25.5 93.5L32.5 86.5Z"
                fill="white"
              />
              <path d="M64 76L38 102L64 128L90 102L64 76Z" fill="white" />
            </svg>
            Connect Phantom Wallet
          </button>

          <a
            href="https://phantom.app/learn/developers"
            target="_blank"
            className="plasmo-block plasmo-text-center plasmo-text-xs plasmo-text-purple-600 hover:plasmo-text-purple-700 plasmo-underline">
            Learn about Phantom →
          </a>
        </div>
      ) : (
        <div className="plasmo-space-y-4">
          <div className="plasmo-bg-white plasmo-rounded-xl plasmo-p-4 plasmo-shadow-sm">
            <p className="plasmo-text-xs plasmo-text-gray-500 plasmo-mb-2">
              Connected Wallet
            </p>
            <div className="plasmo-flex plasmo-items-center plasmo-gap-2">
              <div className="plasmo-w-8 plasmo-h-8 plasmo-rounded-full plasmo-bg-gradient-to-r plasmo-from-purple-600 plasmo-to-blue-600 plasmo-flex plasmo-items-center plasmo-justify-center">
                <span className="plasmo-text-white plasmo-text-sm plasmo-font-bold">
                  {walletAddress.charAt(0)}
                </span>
              </div>
              <div className="plasmo-flex-1">
                <p className="plasmo-font-mono plasmo-text-sm plasmo-font-semibold plasmo-text-gray-800">
                  {shortenAddress(walletAddress)}
                </p>
                <p className="plasmo-text-xs plasmo-text-gray-500">Solana</p>
              </div>
            </div>
          </div>

          <div className="plasmo-bg-white plasmo-rounded-xl plasmo-p-4 plasmo-shadow-sm">
            <p className="plasmo-text-xs plasmo-text-gray-600 plasmo-mb-2">
              ✅ Wallet connected successfully
            </p>
            <p className="plasmo-text-xs plasmo-text-gray-500">
              Visit Twitter or Instagram profiles to send money
            </p>
          </div>

          <button
            onClick={disconnectWallet}
            className="plasmo-w-full plasmo-px-6 plasmo-py-3 plasmo-bg-gray-200 hover:plasmo-bg-gray-300 plasmo-text-gray-800 plasmo-rounded-xl plasmo-font-semibold plasmo-transition-all">
            Disconnect Wallet
          </button>
        </div>
      )}
    </div>
  )
}

export default IndexPopup

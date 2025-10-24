import cssText from "data-text:~style.css"
import type { PlasmoCSConfig, PlasmoGetInlineAnchor } from "plasmo"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

import { SendMoneyButton } from "~components/SendMoneyButton"
import { SendMoneyModalPortal } from "~components/SendMoneyModalPortal"

export const config: PlasmoCSConfig = {
  matches: ["https://x.com/*", "https://twitter.com/*"],
  all_frames: false
}

export const getStyle = (): HTMLStyleElement => {
  const baseFontSize = 16
  let updatedCssText = cssText.replaceAll(":root", ":host(plasmo-csui)")
  const remRegex = /([\d.]+)rem/g
  updatedCssText = updatedCssText.replace(remRegex, (match, remValue) => {
    return `${parseFloat(remValue) * baseFontSize}px`
  })

  const styleElement = document.createElement("style")
  styleElement.textContent = updatedCssText
  return styleElement
}

const getUsernameFromURL = (): string | null => {
  const pathname = window.location.pathname
  const match = pathname.match(/^\/([^\/]+)\/?$/)
  const excludedPaths = [
    "home",
    "explore",
    "notifications",
    "messages",
    "bookmarks",
    "lists",
    "communities",
    "verified",
    "i",
    "settings",
    "compose"
  ]

  return match && match[1] && !excludedPaths.includes(match[1].toLowerCase())
    ? match[1]
    : null
}

export const getInlineAnchor: PlasmoGetInlineAnchor = async () => {
  if (!getUsernameFromURL()) return null

  return new Promise<Element>((resolve) => {
    const checkForElement = () => {
      const followButton = document.querySelector(
        '[data-testid="placementTracking"]'
      )
      if (followButton?.parentElement) {
        resolve(followButton.parentElement as Element)
        return
      }

      const userActions = document.querySelector('[data-testid="userActions"]')
      if (userActions) {
        resolve(userActions as Element)
        return
      }

      setTimeout(checkForElement, 100)
    }

    checkForElement()
    setTimeout(() => resolve(document.body as Element), 5000)
  })
}

export const getShadowHostId = () => "twitter-send-money-button"

const TwitterSendMoneyOverlay = () => {
  const [showModal, setShowModal] = useState(false)
  const [username, setUsername] = useState("")

  useEffect(() => {
    const checkProfilePage = () => {
      const extractedUsername = getUsernameFromURL()
      setUsername(extractedUsername || "")
    }

    checkProfilePage()

    const observer = new MutationObserver(checkProfilePage)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  if (!username) return null

  return (
    <>
      <div className="plasmo-inline-flex plasmo-mr-2">
        <SendMoneyButton onClick={() => setShowModal(true)} />
      </div>
      {showModal &&
        createPortal(
          <SendMoneyModalPortal
            username={username}
            onClose={() => setShowModal(false)}
          />,
          document.body
        )}
    </>
  )
}

export default TwitterSendMoneyOverlay

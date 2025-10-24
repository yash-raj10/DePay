import cssText from "data-text:~style.css"
import type { PlasmoCSConfig, PlasmoGetInlineAnchor } from "plasmo"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

import { SendMoneyButtonInline } from "~components/SendMoneyButtonInline"
import { SendMoneyModalPortal } from "~components/SendMoneyModalPortal"

export const config: PlasmoCSConfig = {
  matches: ["https://www.instagram.com/*"],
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
    "explore",
    "reels",
    "direct",
    "accounts",
    "stories",
    "p"
  ]

  return match && match[1] && !excludedPaths.includes(match[1].toLowerCase())
    ? match[1]
    : null
}

const InstagramSendMoneyOverlay = () => {
  const [showModal, setShowModal] = useState(false)
  const [username, setUsername] = useState("")
  const [buttonContainer, setButtonContainer] = useState<HTMLElement | null>(
    null
  )

  useEffect(() => {
    const checkProfilePage = () => {
      const extractedUsername = getUsernameFromURL()
      setUsername(extractedUsername || "")

      if (extractedUsername) {
        // Find the button container in Instagram's profile header
        const findButtonContainer = () => {
          // Look for the Follow/Following/Message buttons container
          const buttons = document.querySelectorAll("section header button")
          if (buttons.length > 0 && buttons[0].parentElement?.parentElement) {
            return buttons[0].parentElement.parentElement
          }

          // Alternative: look for the actions section
          const headerSection = document.querySelector("section header")
          if (headerSection) {
            const actionContainer = headerSection.querySelector(
              'div[class*="x1iyjqo2"]'
            )
            if (actionContainer) return actionContainer as HTMLElement
          }

          return null
        }

        const container = findButtonContainer()
        if (container && !container.querySelector("#depay-instagram-button")) {
          const buttonWrapper = document.createElement("div")
          buttonWrapper.id = "depay-instagram-button"
          buttonWrapper.style.display = "inline-flex"
          buttonWrapper.style.marginLeft = "8px"
          container.appendChild(buttonWrapper)
          setButtonContainer(buttonWrapper)
        }
      }
    }

    checkProfilePage()

    const observer = new MutationObserver(checkProfilePage)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      const existingButton = document.querySelector("#depay-instagram-button")
      if (existingButton) existingButton.remove()
    }
  }, [])

  if (!username || !buttonContainer) return null

  return createPortal(
    <>
      <SendMoneyButtonInline onClick={() => setShowModal(true)} />
      {showModal &&
        createPortal(
          <SendMoneyModalPortal
            username={username}
            onClose={() => setShowModal(false)}
          />,
          document.body
        )}
    </>,
    buttonContainer
  )
}

export default InstagramSendMoneyOverlay

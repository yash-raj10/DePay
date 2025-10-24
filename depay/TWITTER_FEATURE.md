# Twitter Send Money Feature 💸

A Plasmo content script that injects a "Send Money 💸" button into Twitter profile pages, enabling quick access to send payments directly from the Twitter UI.

## 🎯 Features

- ✅ **Smart Detection**: Automatically appears on Twitter profile pages (`https://x.com/<username>`)
- ✅ **Dynamic Injection**: Uses MutationObserver to handle Twitter's SPA navigation and dynamically loaded content
- ✅ **Beautiful Modal**: Polished overlay with gradient styling and smooth animations
- ✅ **Reusable Components**: Modular React components ready for extension to other platforms
- ✅ **TailwindCSS Styling**: All components use Plasmo-prefixed Tailwind classes for isolation

## 📁 Project Structure

```
src/
├── components/
│   ├── SendMoneyButton.tsx    # Reusable button component
│   └── SendMoneyModal.tsx      # Reusable modal overlay component
└── contents/
    └── twitter-send-money.tsx  # Twitter-specific content script
```

## 🚀 How It Works

### 1. **SendMoneyButton Component**

A reusable button component with:

- Gradient purple-to-blue background
- Hover effects and smooth transitions
- Money emoji (💸) for visual appeal
- Fully customizable via props

### 2. **SendMoneyModal Component**

A feature-rich modal overlay with:

- Username display with avatar icon
- Amount input field
- Optional message textarea
- Cancel and Send action buttons
- Click-outside-to-close functionality
- Smooth fade-in animation

### 3. **Twitter Content Script**

Intelligent injection logic that:

- Detects Twitter profile pages via URL pattern matching
- Finds the username display element in the Twitter UI
- Injects the Send Money button next to the username
- Sets up MutationObserver to handle:
  - Initial page load
  - SPA navigation (Twitter route changes)
  - Dynamic content updates
- Prevents duplicate button injection

## 🛠️ Technical Details

### URL Matching

- Matches: `https://x.com/*` and `https://twitter.com/*`
- Filters out non-profile paths (home, explore, notifications, etc.)
- Extracts username from URL: `/username` → `username`

### DOM Injection Strategy

1. Look for Twitter's `[data-testid="UserName"]` element
2. Create a container div with `data-depay-button` attribute
3. Append button next to username display
4. Render React component using `createRoot`

### Dynamic Content Handling

- **MutationObserver #1**: Watches entire document for structural changes
- **MutationObserver #2**: Detects URL changes for SPA navigation
- **Debouncing**: 500ms delay prevents excessive re-renders
- **Navigation Delay**: 1s timeout allows Twitter to render new pages

### Shadow DOM Styling

The content script includes a custom `getStyle()` function that:

- Replaces `:root` with `:host(plasmo-csui)` for Shadow DOM compatibility
- Converts all `rem` units to `px` values for consistent sizing
- Ensures Tailwind styles work correctly in isolation

## 🎨 Styling

All components use Plasmo-prefixed Tailwind classes for CSS isolation:

- `plasmo-flex`, `plasmo-items-center`, `plasmo-justify-center`
- `plasmo-bg-gradient-to-r`, `plasmo-from-purple-600`, `plasmo-to-blue-600`
- `plasmo-rounded-full`, `plasmo-shadow-lg`, `plasmo-transition-all`

## 🧪 Testing

### Build the Extension

```bash
pnpm run build
```

### Load in Chrome

1. Go to `chrome://extensions`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select `build/chrome-mv3-prod` directory

### Test on Twitter

1. Navigate to any Twitter profile (e.g., `https://x.com/elonmusk`)
2. Look for the "Send Money 💸" button next to the username
3. Click to open the modal
4. Test the form inputs and close button

## 🔮 Future Extensibility

The modular component design makes it easy to extend to other platforms:

### Adding Instagram Support

```tsx
// contents/instagram-send-money.tsx
import { SendMoneyButton } from "~components/SendMoneyButton"
import { SendMoneyModal } from "~components/SendMoneyModal"

export const config: PlasmoCSConfig = {
  matches: ["https://www.instagram.com/*"]
}

// Implement Instagram-specific DOM injection logic
```

### Adding LinkedIn Support

```tsx
// contents/linkedin-send-money.tsx
import { SendMoneyButton } from "~components/SendMoneyButton"
import { SendMoneyModal } from "~components/SendMoneyModal"

export const config: PlasmoCSConfig = {
  matches: ["https://www.linkedin.com/*"]
}

// Implement LinkedIn-specific DOM injection logic
```

## 📝 Component API

### SendMoneyButton

```tsx
interface SendMoneyButtonProps {
  onClick: () => void // Handler for button clicks
  className?: string // Additional CSS classes
}
```

### SendMoneyModal

```tsx
interface SendMoneyModalProps {
  username: string // Username to display
  onClose: () => void // Handler for closing modal
}
```

## 🐛 Known Limitations

- Button placement may vary based on Twitter UI updates
- Requires re-injection on SPA navigation (handled automatically)
- Modal inputs are placeholders (connect to payment backend to make functional)

## 🎯 Next Steps

1. **Backend Integration**: Connect modal to actual payment processing
2. **Wallet Connection**: Integrate Web3 wallet for crypto payments
3. **Transaction History**: Add UI to view past transactions
4. **Multi-Platform**: Extend to Instagram, LinkedIn, TikTok, etc.
5. **Settings**: Add user preferences for button appearance and behavior

## 📄 License

Part of the DePay extension project.

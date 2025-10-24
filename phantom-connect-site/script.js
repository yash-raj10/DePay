// Get DOM elements
const connectBtn = document.getElementById("connectBtn");
const disconnectBtn = document.getElementById("disconnectBtn");
const disconnectedView = document.getElementById("disconnected-view");
const connectedView = document.getElementById("connected-view");
const walletAddressEl = document.getElementById("walletAddress");
const statusBox = document.getElementById("status");

// Check if wallet is already connected on page load
window.addEventListener("load", () => {
  const savedAddress = localStorage.getItem("phantom_wallet_address");
  if (savedAddress) {
    showConnectedState(savedAddress);
  }
});

// Connect button click handler
connectBtn.addEventListener("click", async () => {
  try {
    // Disable button and show loading state
    connectBtn.disabled = true;
    connectBtn.innerHTML = '<div class="spinner"></div> Connecting...';

    // Check if Phantom wallet is installed
    if (!window.solana || !window.solana.isPhantom) {
      showError("Phantom wallet not found! Please install Phantom.");

      // Redirect to download page after 2 seconds
      setTimeout(() => {
        window.open("https://phantom.app/download", "_blank");
      }, 2000);

      // Reset button
      resetConnectButton();
      return;
    }

    // Connect to Phantom
    const response = await window.solana.connect();
    const publicKey = response.publicKey.toString();

    // Store in localStorage
    localStorage.setItem("phantom_wallet_address", publicKey);

    // Send message to extension
    window.postMessage(
      {
        type: "PHANTOM_CONNECTED",
        address: publicKey,
      },
      "*"
    );

    // Show success
    showConnectedState(publicKey);
    showSuccess("Wallet connected successfully!");
  } catch (error) {
    console.error("Connection error:", error);
    showError(error.message || "Failed to connect wallet");
    resetConnectButton();
  }
});

// Disconnect button click handler
disconnectBtn.addEventListener("click", async () => {
  try {
    // Disconnect from Phantom
    if (window.solana) {
      await window.solana.disconnect();
    }

    // Clear localStorage
    localStorage.removeItem("phantom_wallet_address");

    // Send message to extension
    window.postMessage(
      {
        type: "PHANTOM_DISCONNECTED",
      },
      "*"
    );

    // Show disconnected state
    showDisconnectedState();
    showSuccess("Wallet disconnected");
  } catch (error) {
    console.error("Disconnect error:", error);
    showError("Failed to disconnect wallet");
  }
});

// Helper functions
function showConnectedState(address) {
  disconnectedView.classList.add("hidden");
  connectedView.classList.remove("hidden");
  walletAddressEl.textContent = address;
}

function showDisconnectedState() {
  connectedView.classList.add("hidden");
  disconnectedView.classList.remove("hidden");
  resetConnectButton();
}

function resetConnectButton() {
  connectBtn.disabled = false;
  connectBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 128 128" fill="none">
            <path d="M95.5 27.5L102.5 34.5L95.5 41.5L88.5 34.5L95.5 27.5Z" fill="white"/>
            <path d="M64 0L38 26L64 52L90 26L64 0Z" fill="white"/>
            <path d="M32.5 86.5L39.5 93.5L32.5 100.5L25.5 93.5L32.5 86.5Z" fill="white"/>
            <path d="M64 76L38 102L64 128L90 102L64 76Z" fill="white"/>
        </svg>
        Connect Phantom Wallet
    `;
}

function showError(message) {
  statusBox.textContent = message;
  statusBox.className = "status-box error";
  statusBox.classList.remove("hidden");

  // Hide after 5 seconds
  setTimeout(() => {
    statusBox.classList.add("hidden");
  }, 5000);
}

function showSuccess(message) {
  statusBox.textContent = message;
  statusBox.className = "status-box success";
  statusBox.classList.remove("hidden");

  // Hide after 3 seconds
  setTimeout(() => {
    statusBox.classList.add("hidden");
  }, 3000);
}

// Listen for messages from the extension
window.addEventListener("message", (event) => {
  // Only accept messages from same origin
  if (event.source !== window) return;

  if (event.data.type === "EXTENSION_READY") {
    console.log("Extension is ready to receive messages");
  }
});

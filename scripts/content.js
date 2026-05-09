// scripts/content.js

console.log("🚀 FocusFlow Content Script Injected!");

const currentHost = window.location.hostname;

// --- ROUTER ---
if (currentHost.includes("youtube.com")) {
  console.log("FocusFlow: YouTube detected. Starting YouTube Adapter...");
  initYouTubeAdapter();
} else if (currentHost.includes("instagram.com")) {
  console.log("FocusFlow: Instagram detected. (Adapter coming soon)");
}

// --- YOUTUBE ADAPTER ---
function initYouTubeAdapter() {
  console.log("FocusFlow: Scanning for videos...");

  // For our very first test, we will run a simple scan every 2 seconds.
  // (We will upgrade this to a high-performance MutationObserver later!)
  setInterval(() => {
    // YouTube stores video titles in a specific tag with the ID 'video-title'
    const videoTitles = document.querySelectorAll(
      "yt-formatted-string#video-title, span#video-title",
    );

    videoTitles.forEach((titleNode) => {
      const titleText = titleNode.textContent.trim();

      // If we found text and haven't scanned this specific element yet
      if (titleText && !titleNode.dataset.focusFlowScanned) {
        // Let's just log it to the console to prove we can read it!
        console.log("🎬 Found Video:", titleText);

        // Mark this element as scanned so we don't log the same video 100 times
        titleNode.dataset.focusFlowScanned = "true";
      }
    });
  }, 2000);
}

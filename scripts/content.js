// scripts/content.js
console.log("🚀 FocusFlow: Observer Active");

const currentHost = window.location.hostname;

// --- ROUTER ---
if (currentHost.includes("youtube.com")) {
  initYouTubeObserver();
}

// --- YOUTUBE ADAPTER ---
function initYouTubeObserver() {
  // 1. The function that actually processes the video elements
  const processVideos = () => {
    // Targeted selectors for YouTube's dynamic video titles
    const videoTitles = document.querySelectorAll(
      "yt-formatted-string#video-title, span#video-title",
    );

    videoTitles.forEach((titleNode) => {
      if (!titleNode.dataset.focusFlowScanned) {
        const titleText = titleNode.textContent.trim();

        // Mark it so we don't process it twice
        titleNode.dataset.focusFlowScanned = "true";

        // LOGIC: For now, just logging.
        // Later, this will connect to the Filter Engine.
        console.log("🔍 Observed Video:", titleText);
      }
    });
  };

  // 2. Setup the MutationObserver
  // This is the "FAANG-level" way to watch for new content in SPAs
  const observer = new MutationObserver((mutations) => {
    // We only trigger the scanner if new nodes are added to the DOM
    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        processVideos();
        break;
      }
    }
  });

  // 3. Start observing the body of the page for changes
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  // Initial run for the videos already on the page
  processVideos();
}

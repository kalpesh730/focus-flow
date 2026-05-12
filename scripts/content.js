// scripts/content.js
console.log(
  "%c🚀 FOCUSFLOW IS RUNNING",
  "color: yellow; background: black; font-size: 20px;",
);

function hideDistractions() {
  chrome.storage.local.get(["focusKeywords"], (result) => {
    const rawKeywords = result.focusKeywords || "";
    const keywords = rawKeywords
      .toLowerCase()
      .split(",")
      .map((k) => k.trim())
      .filter((k) => k != "");

    console.log("🎯 Keywords found in storage:", keywords);

    // Simple selector: targets the main video link text
    const titles = document.querySelectorAll("#video-title");

    titles.forEach((title) => {
      const text = title.textContent.toLowerCase();
      // Find the closest "card" container to hide the whole thing
      const container =
        title.closest("ytd-rich-item-renderer") ||
        title.closest("ytd-video-renderer");

      if (container && keywords.length > 0) {
        const isMatch = keywords.some((word) => text.includes(word));

        if (!isMatch) {
          // Total Vanish Mode
          container.style.display = "none";
          console.log("🚫 Hidden Distraction:", text);
        } else {
          // Keep relevant content visible
          container.style.display = "block";
          console.log("✅ Keeping Relevant:", text);
        }
      }
    });
  });
}

// Run every 2 seconds (Simple way)
setInterval(hideDistractions, 2000);

document.addEventListener("DOMContentLoaded", () => {
  const keywordInput = document.getElementById("keywords");
  const saveBtn = document.getElementById("saveBtn");
  const statusMsg = document.getElementById("status");

  // 1. Load existing keywords when the popup opens
  chrome.storage.local.get(["focusKeywords"], (result) => {
    if (result.focusKeywords) {
      keywordInput.value = result.focusKeywords;
    }
  });

  // 2. Save keywords when the button is clicked
  saveBtn.addEventListener("click", () => {
    const keywords = keywordInput.value;

    chrome.storage.local.set({ focusKeywords: keywords }, () => {
      // Show a quick success message
      statusMsg.style.display = "block";
      setTimeout(() => {
        statusMsg.style.display = "none";
      }, 2000);
    });
  });
});

// popup/popup.js
document.addEventListener("DOMContentLoaded", () => {
  const inputField = document.getElementById("keywords"); // Make sure your HTML input has id="keywords"
  const saveBtn = document.getElementById("saveBtn"); // Make sure your HTML button has id="saveBtn"

  // 1. Load existing keywords when popup opens
  chrome.storage.local.get(["focusKeywords"], (result) => {
    if (result.focusKeywords) {
      inputField.value = result.focusKeywords;
    }
  });

  // 2. Save keywords when button is clicked
  saveBtn.addEventListener("click", () => {
    const keywords = inputField.value;
    chrome.storage.local.set({ focusKeywords: keywords }, () => {
      console.log("💾 Saved to vault:", keywords);
      saveBtn.textContent = "Saved!";
      setTimeout(() => {
        saveBtn.textContent = "Save Preferences";
      }, 2000);
    });
  });
});

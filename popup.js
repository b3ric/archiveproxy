document.getElementById("archiveBtn").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = tab.url;
    const archiveUrl = "https://archive.today/" + encodeURIComponent(url);
    chrome.tabs.create({ url: archiveUrl });
  });
  
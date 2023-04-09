document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('apiKey');
  const wpmInput = document.getElementById('wpm');
  const saveBtn = document.getElementById('saveBtn');
  const saveStatus = document.getElementById('saveStatus');

  chrome.storage.local.get(['openaiApiKey', 'baseWPM'], (result) => {
    if (result.openaiApiKey) apiKeyInput.value = result.openaiApiKey;
    if (result.baseWPM) wpmInput.value = result.baseWPM;
  });

  saveBtn.addEventListener('click', () => {
    chrome.storage.local.set({
      openaiApiKey: apiKeyInput.value.trim(),
      baseWPM: parseInt(wpmInput.value, 10) || 250
    }, () => {
      saveStatus.style.display = 'block';
      setTimeout(() => saveStatus.style.display = 'none', 2000);
    });
  });
});

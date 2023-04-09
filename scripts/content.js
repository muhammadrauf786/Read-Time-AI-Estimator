let wpm = 250;
let wordCount = 0;

function countWords() {
  const text = document.body.innerText;
  const matches = text.match(/\b\w+\b/g);
  return matches ? matches.length : 0;
}

function getSampleText() {
  const paragraphs = document.querySelectorAll('p, article');
  let sample = "";
  for (let p of paragraphs) {
    if (p.innerText.length > 50) {
      sample += p.innerText + " ";
      if (sample.length > 1500) break;
    }
  }
  return sample || document.body.innerText.substring(0, 1500);
}

function injectProgressBar(timeText) {
  if (document.getElementById('ai-read-progress-container')) return;

  const container = document.createElement('div');
  container.id = 'ai-read-progress-container';
  container.style.position = 'fixed';
  container.style.top = '0';
  container.style.left = '0';
  container.style.width = '100%';
  container.style.height = '4px';
  container.style.backgroundColor = 'transparent';
  container.style.zIndex = '2147483647';
  
  const bar = document.createElement('div');
  bar.id = 'ai-read-progress-bar';
  bar.style.height = '100%';
  bar.style.width = '0%';
  bar.style.backgroundColor = '#4caf50';
  bar.style.transition = 'width 0.1s ease';
  
  const tooltip = document.createElement('div');
  tooltip.id = 'ai-read-tooltip';
  tooltip.style.position = 'fixed';
  tooltip.style.top = '10px';
  tooltip.style.right = '10px';
  tooltip.style.backgroundColor = '#333';
  tooltip.style.color = '#fff';
  tooltip.style.padding = '5px 10px';
  tooltip.style.borderRadius = '15px';
  tooltip.style.fontSize = '12px';
  tooltip.style.fontFamily = 'sans-serif';
  tooltip.style.opacity = '0.8';
  tooltip.style.zIndex = '2147483647';
  tooltip.innerText = timeText;

  container.appendChild(bar);
  document.body.appendChild(container);
  document.body.appendChild(tooltip);

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.body.scrollHeight;
        const winHeight = window.innerHeight;
        const scrollPercent = scrollTop / (docHeight - winHeight);
        bar.style.width = `${Math.min(100, Math.max(0, scrollPercent * 100))}%`;
        ticking = false;
      });
      ticking = true;
    }
  });
}

function init() {
  wordCount = countWords();
  if (wordCount < 300) return;

  chrome.storage.local.get(['baseWPM'], (res) => {
    wpm = res.baseWPM || 250;
    
    const sample = getSampleText();
    chrome.runtime.sendMessage({ action: 'analyzeComplexity', sample }, (response) => {
      const multiplier = (response && response.multiplier) ? response.multiplier : 1.0;
      const adjustedWPM = wpm / multiplier; 
      const minutes = Math.ceil(wordCount / adjustedWPM);
      
      const speedDesc = multiplier > 1.2 ? "(Complex Text)" : multiplier < 0.8 ? "(Simple Text)" : "";
      injectProgressBar(`~${minutes} min read ${speedDesc}`);
    });
  });
}

window.addEventListener('load', () => {
  setTimeout(init, 1000);
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeComplexity') {
    chrome.storage.local.get(['openaiApiKey'], async (result) => {
      const apiKey = result.openaiApiKey;
      if (!apiKey) {
        sendResponse({ multiplier: 1.0 });
        return;
      }

      try {
        const prompt = `Analyze this text sample for reading complexity. 
Return ONLY a decimal number between 0.5 (very simple, fast to read) and 2.0 (very dense academic/technical, slow to read).
For average blogs, return 1.0.

Text Sample:
${request.sample}`;

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.1
          })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const numStr = data.choices[0].message.content.trim();
        let multiplier = parseFloat(numStr);
        if (isNaN(multiplier)) multiplier = 1.0;
        if (multiplier < 0.5) multiplier = 0.5;
        if (multiplier > 2.0) multiplier = 2.0;
        
        sendResponse({ multiplier });
      } catch (err) {
        sendResponse({ multiplier: 1.0 });
      }
    });

    return true; 
  }
});

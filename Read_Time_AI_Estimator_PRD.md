# Product Requirements Document (PRD)

**Project Title:** Read-Time AI Estimator
**Category:** Chrome Extensions - AI Productivity
**Target Audience:** Readers, Researchers.

## 1. Executive Summary & Objective
Medium.com has a "5 min read" indicator, but most of the web doesn't. The "Read-Time AI Estimator" dynamically calculates the read time of any article based on the user's specific reading speed (WPM) and the complexity of the text. It injects a sleek progress bar at the top of the viewport that fills as the user scrolls.

## 2. Core Features & Capabilities
- **Complexity Analysis:** A 12th-grade academic paper takes longer to read than a 5th-grade blog post, even if word counts are equal. The LLM samples the text and assigns a "Complexity Multiplier".
- **Dynamic WPM:** The user can configure their base Words Per Minute in the extension options.
- **Scroll Progress:** A Vanilla JS script calculates `window.scrollY` vs `document.body.scrollHeight` to update a fixed CSS progress bar.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, JavaScript (ES6+).
- **Paradigm:** Chrome Extension V3.
- **Dependencies:** None (Pure Vanilla JS, Chrome Extension API).

### 3.1 Required Directory Structure
```text
Read_Time_AI_Estimator/
├── Read_Time_AI_Estimator_PRD.md
├── README.md
├── manifest.json
├── background.js
├── popup.html
├── popup.js
├── .gitignore
├── LICENSE
├── assets/
│   └── icon.png
└── scripts/
    └── content.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "UX Enhancement" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Read-Time Estimator extension`.
  - **Commit 2:** Message: `Add LLM text complexity analysis for adjusted WPM`.
  - **Commit 3:** Message: `Build fixed CSS scroll progress bar`.

## 5. Security & Edge Cases
- **Dynamic Loading:** Infinite scroll sites (like Twitter) change their `scrollHeight` constantly. The scroll progress bar must dynamically recalculate the maximum height on a throttled `scroll` event listener to remain accurate.

# Read-Time AI Estimator

A UX Enhancement Chrome Extension that calculates the exact reading time of any article based on your personal reading speed and the AI-analyzed complexity of the text.

## Features
- **Dynamic WPM:** Set your base Words Per Minute in the extension options.
- **Complexity Analysis:** Uses the LLM to sample the article and assign a complexity multiplier. Dense academic papers will correctly show a longer read time than a simple blog post of the same word count.
- **Scroll Progress:** Injects a sleek, non-intrusive progress bar at the top of the viewport that tracks how far you've scrolled.

## Setup & Installation
1. Clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" in the top right.
4. Click "Load unpacked" and select this project directory.
5. Enter your OpenAI API Key and base WPM in the extension popup.

## Usage
- Go to any long-form article or blog post.
- A green progress bar will appear at the top of the screen.
- A small badge will tell you the estimated read time, adjusted for text complexity!

> **White-Hat Educational Disclaimer:** This extension is for educational and productivity purposes only. All code is ethical and complies with GitHub's TOS.

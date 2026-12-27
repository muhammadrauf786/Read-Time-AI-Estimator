# Read Time AI Estimator: Reading Time Calculator, Honest Limits

A Manifest V3 Chrome extension sketch: a badge estimates article minutes from your typed reading speed and a model judged complexity multiplier, with a green scroll progress bar. The idea is friendly. The measurement is not finished yet.

Write-up with honest limits: https://muhammadrauf.com/read-time-ai-estimator-reading-time-calculator/

## Honest scope first

This is an educational sketch, not an exact reading promise. Read this before trusting the badge or storing a key.

- Word count is the whole page body: navigation, sidebar, comments, related cards, and footer count as reading. Images, charts, and collapsed text count as nothing.
- The word pattern is basic Latin word characters, so hyphenated words split, numbers count, and Urdu, Arabic, Chinese, or Japanese text is undercounted.
- Complexity sample is the opening paragraphs up to about fifteen hundred characters. When an article element wraps paragraphs, opening text enters twice. Middle and ending are never sampled.
- Every page over three hundred counted words sends its sample to a chat model automatically when a key is stored. No per site choice, preview, exclusion list, cache, timeout, or spending cap. Reloads pay again.
- No key, provider error, or nonsense reply silently becomes multiplier one. The badge does not say difficulty was skipped.
- Page text is untrusted prompt input. A hostile paragraph can steer the multiplier, which is clamped between a half and two.
- Progress bar measures the full document, not the article. Remaining minutes never update. Estimate runs once after load, dynamic and infinite scroll pages go stale.
- Badge sits fixed at maximum stacking order with no close control.
- Personal speed is one typed WPM number, never calibrated. Popup limits are not enforced in code, absurd or negative values can be stored.
- Key is stored in plain local storage and filled back into the popup. Saving empty still says Saved. No validation, test, or delete control.
- All urls host access, plus active tab and scripting permissions the code never uses. Hardcoded older model, dummy icon file, no tests.

## What is genuinely good

- Difficulty and personal speed are the right inputs for an estimate.
- Multiplier is clamped, nonsense replies fall back safely, short pages are left alone.
- Scroll updates are throttled with animation frames, badge injects once.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Read-Time-AI-Estimator.git
cd Read-Time-AI-Estimator
# Open the extensions page in Chrome, enable Developer mode,
# choose Load unpacked, select this folder, then set key and speed in the popup.
```

## Configuration

The popup stores your model provider key and base WPM in local extension storage. Use a restricted key with a spending cap. Never commit a real key, and do not browse internal, medical, legal, or client pages with a key stored until per site choice, preview, and cache exist.

## Testing

No tests exist in this repository. News template, paywall, internal page, non Latin text, hostile sample, dynamic page, and missing key cases are unverified by automation.

No browser, extension, dependency, or model was run in the 27 December 2026 check. This README is based on a static trace of the committed source.

## Build order

1. Extract the article body and count only that.
2. Sample opening, middle, and closing once each, no nested duplication.
3. Local readability signal, honest range instead of exact minute.
4. Per site consent, sample preview, cache by content hash, spending cap.
5. Label skipped difficulty, article progress, remaining minutes, dynamic recount.
6. Speed calibration test, validated WPM, key handling like a secret, close control, real icon, tests.

## Disclaimer

Opening page text leaves your browser automatically on long pages when a key is stored. Do not use this sketch on sensitive pages until consent, preview, and exclusion controls are in place.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Measurement honesty and consent come before wider automation.

## License

MIT, see [LICENSE](LICENSE).

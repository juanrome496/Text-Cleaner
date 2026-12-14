# Text-Cleaner

A lightweight, privacy-first Progressive Web App (PWA) designed to strip all formatting from any pasted text (from Word, Google Docs, web pages, or emails) and convert it into clean, safe plain text.

---

## Key Features

* **Instant Plain-Text Stripping:** Extracts only `text/plain` content from the clipboard on paste, discarding styles, fonts, colors, hidden links, and HTML tags.
* **Removal of Invisible & Control Characters:** Strips zero-width characters (`\u200B`), Byte Order Marks (*BOM* `\uFEFF`), Unicode bidirectional (*BiDi*) control characters, and unwanted ASCII control characters.
* **Configurable Normalization:**
  * Converts special whitespace characters (such as non-breaking spaces `\u00A0`) into standard spaces.
  * Optional collapsing of consecutive spaces or tabs within each line.
  * Optional reduction of multiple consecutive blank lines into a single blank line.
* **Installable as a PWA (iOS & Desktop):** Works offline once loaded and can be added to the iPhone Home Screen from Safari.

---

## Security & Privacy

* **100% Client-Side Processing:** All text transformation runs locally in the user's browser using vanilla JavaScript. No text is ever sent, stored, or logged on external servers.
* **No HTML Execution:** Text is handled strictly as plain strings inside `<textarea>` elements, preventing HTML or script injection (XSS).
* **Strict Content Security Policy (CSP):** Enforces a restrictive `Content-Security-Policy` (`default-src 'self'`, `connect-src 'none'`, `object-src 'none'`, `frame-ancestors 'none'`) along with `Referrer-Policy: no-referrer`.
* **Zero External Dependencies:** No third-party libraries or trackers.

---

## Project Structure

```text
Text-Cleaner/
├── index.html           # Main UI, PWA metadata, and CSP directives
├── styles.css           # Adaptive styling (light/dark mode)
├── cleaner.js           # Pure text cleaning and sanitization logic
├── app.js               # Clipboard handling, events, and UI state
├── manifest.webmanifest # PWA installation manifest
├── sw.js                # Service Worker for offline support
├── register-sw.js       # Safe Service Worker registration
└── README.md            # Project documentation
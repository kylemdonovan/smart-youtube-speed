# ⏩ YouTube Speed Controller

A browser extension that automatically adjusts YouTube playback speed.  
Music videos can be optionally kept at normal speed while other videos play at your preferred speed.  

---

## 🚀 Features

- Detects if the current YouTube video is a music video  
- Automatically sets playback speed based on user preferences  
- Monitors YouTube’s dynamic content so speed changes persist  
- Settings can be updated from the extension popup  

---

## 🧩 Usage

1. Install the extension in your browser (as a temporary or packaged extension) - available here: 
https://addons.mozilla.org/en-US/developers/addon/smart-youtube-speed  
2. Open YouTube and play a video  
3. Set your preferred video speed and whether music videos should stay at 1x  
4. The extension will automatically adjust playback speed as you watch  

---

## Local Firefox development

Clone `https://github.com/kylemdonovan/smart-youtube-speed.git`. Open
`about:debugging#/runtime/this-firefox` in Firefox, select **Load Temporary
Add-on**, then choose `ytfirefoxextension/manifest.json`.

Run `node --test tests/content_script.test.cjs` from the repository root.
The tests cover settings updates, simulated page mutations, and manifest
icon paths. Temporary installation and real YouTube playback are browser
smoke checks.

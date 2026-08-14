# Hermes Element Inspector - Usage Guide

## How to Use

### Option 1: VS Code Live Server (Recommended)
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. In the browser preview, press F12 → Console
4. Paste the contents of `hermes-inspector-inject.js`
5. Click the 🔍 button that appears (top-right)
6. Press **P** to start picking elements
7. Click any element, describe change, click "Send to Hermes Chat"
8. **Ctrl+V** in this chat to paste the message

### Option 2: Direct File Open
1. In VS Code, open `hermes-element-inspector.html`
2. Right-click → "Open in Default Browser"
3. Use the demo page to test the inspector
4. Then apply to your actual site

### Option 3: Hermes Desktop Plugin
1. Open Hermes desktop app
2. Press **Ctrl+K** → "Reload desktop plugins"
3. The "Element Inspector" pane appears on the right
4. Use it to inspect elements from your browser

## Keyboard Shortcuts
- **P** — Toggle picking mode
- **I** — Toggle inspector panel
- **Escape** — Exit picking / close panel
- **Enter** — Send change request

## What Gets Sent to Chat
When you send an element request, it formats like:
```
I selected: h1 [.hero h1]

Content: "See the space before it exists."

Change: Make text larger
```

## Files Created
- `hermes-element-inspector.html` — Standalone demo page
- `hermes-inspector-inject.js` — Console injector script
- `~/.hermes/desktop-plugins/element-inspector/plugin.js` — Desktop plugin

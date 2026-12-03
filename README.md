# Ctrl+N/P Navigation Extension

A simple Chrome extension that lets you use **Ctrl+N** and **Ctrl+P** to navigate lists, dropdowns, and select elements—just like macOS.

## How it works

- **Ctrl+N** → Navigate down (like Arrow Down)
- **Ctrl+P** → Navigate up (like Arrow Up)

Works with:
- Native HTML `<select>` dropdowns
- Search results
- Any list that responds to arrow key navigation

## Installation

1. Clone or download this repo
2. Open `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked" and select this folder
5. Done! The extension is now active on all websites

## How it works under the hood

The extension simply:
1. Listens for Ctrl+N and Ctrl+P key presses globally
2. Converts them to ArrowDown/ArrowUp events
3. Dispatches these events to the focused element
4. The page's native components handle navigation naturally

This keeps it simple, non-intrusive, and compatible with any web component that supports arrow key navigation.

## Privacy

- No data collection
- No external requests
- Works entirely locally in your browser
- No permissions needed beyond running scripts on pages you visit

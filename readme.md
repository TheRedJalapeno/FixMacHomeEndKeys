# Home/End Key Fix for Mac - Firefox Extension

A Firefox extension that makes the Home and End keys work like they do on Windows/Linux when editing text on macOS.

On Windows and Linux, Home and End jump the the beginning or end of the line, while MacOS uses Home and End like duplicate Page Up and Page Down keys. 

This extension fixes the MacOS issue to make the keys work as they should. 

## What it does

- **Home key**: Moves cursor to the beginning of the current line (defined by linebreak)
- **End key**: Moves cursor to the end of the current line (defined by linebreak)

This works in all text inputs, textareas, and content-editable fields across all websites.

## Files

- `manifest.json` - Extension configuration
- `content.js` - Main script that intercepts Home/End key presses
- `icon_48.png` - Extension icon (48x48)
- `icon_96.png` - Extension icon (96x96)
- `icon_256.png` - Extension icon (256x256)
- `logo.png` - Extension logo (256x256)

## Author

- Designed by ZingLab.com 
- Coded mostly by Claude
- Logo is a screengrab from a Logitech Master Keys keyboard, processed in Photopea.com  

## Compatibility

- Firefox 109+ (Manifest V3)
- macOS (designed for Mac keyboard behavior, but won't break on other OSes)

## License

MIT License - Feel free to use and modify as needed.
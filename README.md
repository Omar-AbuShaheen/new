# Simple Chat App

A lightweight, browser-based chat application built with vanilla HTML, CSS, and JavaScript.

## Features

- Clean and modern UI with gradient design
- Real-time message display
- Persistent message history using localStorage
- Username customization
- Responsive design for mobile and desktop
- Message timestamps
- Smooth animations
- No backend required

## Getting Started

### Prerequisites

All you need is a modern web browser (Chrome, Firefox, Safari, Edge, etc.)

### Installation

1. Clone this repository or download the files
2. Open `index.html` in your web browser

That's it! No dependencies or build steps required.

### Usage

1. **Set Your Username**: Enter your name in the input field at the top of the chat
2. **Type a Message**: Use the text input at the bottom to type your message
3. **Send**: Click the "Send" button or press Enter to send your message
4. **View History**: Your messages are saved in your browser's localStorage and will persist across sessions

## Files Structure

```
.
├── index.html      # Main HTML structure
├── styles.css      # Styling and animations
├── script.js       # Chat functionality
└── README.md       # This file
```

## Technical Details

- **Storage**: Messages are stored in the browser's localStorage
- **No Server**: This is a client-side only application
- **Single User**: Currently designed for single-user message logging
- **Security**: Basic XSS protection through HTML escaping

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- CSS3
- localStorage API

## Customization

You can easily customize:
- **Colors**: Edit the gradient colors in `styles.css`
- **Max Message Length**: Change `maxlength` attribute in `index.html`
- **Max Username Length**: Change `maxlength` attribute for username input
- **Font**: Update the `font-family` in `styles.css`

## Future Enhancements

Possible improvements for the future:
- Multi-user support with WebSocket or Firebase
- Message editing and deletion
- File sharing
- Emoji picker
- Dark mode toggle
- Message search

## License

Free to use and modify for any purpose.

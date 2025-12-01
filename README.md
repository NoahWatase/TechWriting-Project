# Interactive Portfolio

A custom themed interactive online portfolio page with smooth animations and transitions.

## Features

- **Introduction Page**: Animated landing page with name and "Click to begin"
- **Resume Section**: Full resume displayed on the main page
- **About Me Tab**: Personal information and contact details
- **Project Portfolio Tab**: Interactive project showcase with detailed modals

## Running the Server

### Option 1: Python Server (Recommended)

1. Make sure Python is installed on your system
2. Double-click `start-server.bat` or run:
   ```bash
   python server.py
   ```
3. The server will start at `http://localhost:8000` and automatically open in your browser

### Option 2: Node.js Server

1. Make sure Node.js is installed
2. Run:
   ```bash
   npm start
   ```
   Or for development with no caching:
   ```bash
   npm run dev
   ```
3. The server will start at `http://localhost:8000`

### Option 3: Simple Python One-Liner

If you have Python installed, you can also run:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## File Structure

```
TechWritingAI/
├── index.html      # Main HTML file
├── styles.css      # Styling and animations
├── script.js       # JavaScript functionality
├── server.py       # Python server script
├── start-server.bat # Windows batch file to start server
└── package.json    # Node.js configuration (optional)
```

## Customization

- Edit `index.html` to update your name, resume content, and about me section
- Modify the `projects` array in `script.js` to add/remove projects
- Adjust colors in `styles.css` by changing the CSS variables in the `:root` section

## Stopping the Server

Press `Ctrl+C` in the terminal/command prompt to stop the server.


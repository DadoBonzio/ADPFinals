# Society Entrance Exam (Joke) — PWA

This is a small Vue 3 single-page exam app packaged as a Progressive Web App (PWA). It's intentionally light-weight and runs entirely as static files.

Features:
- Vue 3 (CDN) single-file-like app split into `index.html`, `index.css`, and `index.js`
- Installable via web manifest
- Offline-capable via a simple service worker that caches assets
- LocalStorage persistence so in-progress answers survive reloads

How to run locally

You need a static file server. From PowerShell (Windows) you can run one of these commands inside the project folder:

```powershell
# if Python 3 is installed
python -m http.server 8000

# if Node is installed (serve package)
npx serve -l 8000
```

Then open http://localhost:8000 in a browser that supports service workers (Chrome, Edge, Firefox). You can add the site to home screen or "install" it from the browser UI.

Notes
- The service worker uses a simple cache-first strategy for same-origin GET requests. It's minimal and meant for demo use.
- This project is a joke exam UI — edit `index.js` to change questions or behavior.

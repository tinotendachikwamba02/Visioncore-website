# VisionCore Technologies

VisionCore is a static website built with HTML, CSS, vanilla JavaScript, and local assets. It has no Node application server or database.

## Run locally

From this folder, run:

```sh
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Stop the server with Ctrl+C.

The careers form uses FormSubmit as its external form delivery service. Contact links and newsletter requests use the visitor's email app.

## Performance assets

Pages load the checked-in `.min.css` and `.min.js` delivery files; local stylesheets remain synchronous, and local scripts are deferred. Keep these minified copies in sync whenever their corresponding source files change. Page photos and logos use WebP delivery assets, while PNG app icons and the ICO fallback are retained for platform compatibility.

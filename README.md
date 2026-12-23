# Pi Roam plugins by edikabe

[Open the catalog](https://edikabe.github.io/pi-roam-plugins/) · [Vite Dev Server](https://github.com/edikabe/pi-roam-vite) · [Bambu Lab](https://github.com/edikabe/pi-roam-bambulab) · [LM Studio](https://github.com/edikabe/pi-roam-lmstudio) · [Pangolin](https://github.com/edikabe/pi-roam-pangolin)

A small, independent English and French catalog. No build step, analytics, external font requests or GitHub API calls. Copying a source gives you a `git:github.com/…` reference to paste in Pi Roam → Plugins → Add plugin. Review the plugin code and requirements before installing.

## Run and publish

Run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder, then open http://127.0.0.1:8000. GitHub Pages serves the root of `main` on push.

To add a public plugin, duplicate an `article` in `index.html`, give it a cover in `assets/` and a tint in `style.css`, and set the repository link. `catalog.js` derives the installation source from that link. Put English copy in the element and French copy in `data-fr`. Check both languages, narrow screens and the clipboard fallback before publishing.

Space Grotesk is hosted locally under the [SIL Open Font License](assets/OFL.txt). Pi Roam and product names belong to their respective owners. This is a community project.

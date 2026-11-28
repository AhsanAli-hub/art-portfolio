# Ahsan Ali — Digital Art Portfolio

A lightweight, responsive portfolio for GitHub Pages. Artwork is loaded from `artworks.json`; the example gallery includes three original SVG placeholders in `assets/`.

## Add an artwork

1. Add your image to `assets/`. Use a descriptive, lowercase filename, for example `quiet-garden.jpg`. For best results, use a high-resolution image and optimize it for the web before adding it. SVG, PNG, and JPEG images are supported.
2. Add an object to the array in `artworks.json`:

   ```json
   {
     "title": "Quiet Garden",
     "category": "Illustration",
     "tools": "XP-Pen drawing tablet, Clip Studio Paint",
     "process": "Describe how the idea developed, the key steps in your workflow, and any details you'd like visitors to notice.",
     "image": "assets/quiet-garden.jpg",
     "alt": "A short description of the artwork for visitors using screen readers."
   }
   ```

3. Keep the category as `Sketching`, `Illustration`, or `Cartooning` so the artwork appears under the matching filter. `All` includes every entry. Separate multiple tools with commas.
4. Make sure the image path exists and the JSON remains valid (including commas between objects). The artwork's image and details will appear in the gallery and its lightbox automatically.

## Preview locally

Because the gallery loads `artworks.json` with `fetch`, preview the site using a local web server rather than opening `index.html` directly. For example, with Python installed:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Push the site files and `assets/` folder to your GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site (commonly `main`) and the repository root (`/`) as the folder, then save.
5. Once GitHub Pages finishes deploying, open the published URL shown in the Pages settings.

The site uses relative asset and data paths, so it works when hosted from either a repository subpath or a custom domain. No build step is required.

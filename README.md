# Portfolio site

A static site with no build step. It shows diagrams (SVG/PNG/JPG), PDFs in an inline page viewer, and rotatable 3D models.

## Files

| File | What it is |
| --- | --- |
| `projects.js` | Your name, intro, contact and the list of projects. **The only file you need to edit.** |
| `assets/` | Your diagrams, PDFs and 3D models. |
| `index.html`, `styles.css`, `site.js` | The page itself. |

## Add a project

1. Copy your files into `assets/`.
2. In `projects.js`, copy one of the `{ ... }` project blocks and change the text.
3. List the files under `media`, with `type` set to `"image"`, `"pdf"` or `"model"`.

The first media item is shown by default; the others appear as tabs.

## Preview on your computer

Open a terminal in this folder and run `python3 -m http.server`, then visit http://localhost:8000.
(Opening `index.html` directly works for diagrams, but browsers block the PDF and 3D viewers on `file://` pages.)

## 3D models: converting CAD files

The viewer needs **GLB** (or glTF). Keep files under about 10 MB so they load quickly.

- **STL / OBJ:** open in Blender (free) → File → Export → glTF 2.0, format "glTF Binary (.glb)".
- **STEP / IGES:** open in FreeCAD (free) → export as glTF, or export to STL/OBJ and then use Blender as above.
- **SolidWorks:** File → Save As → `.glb` is available in recent versions; otherwise save as STL.
- **Fusion 360:** export as OBJ or STL, then Blender.

Remove internal parts and fasteners first if the model is heavy, and check you have the right to share it.

## Before publishing real work

Check that drawings and reports don't contain anything confidential from a past employer or client. Redact part numbers, customer names and pricing where needed.

## Hosting on GitHub Pages (free)

1. Create a public repository, for example `portfolio`.
2. Upload everything in this folder (keep the same structure).
3. Repository → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. The site appears at `https://<your-username>.github.io/portfolio/` within a few minutes.

Netlify or Cloudflare Pages also work: drag this folder onto their deploy page.

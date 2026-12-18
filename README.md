# yogesh

Personal site: <https://yogeshsn.com.np>. Built with [Hugo](https://gohugo.io) and the [PaperMod](https://github.com/adityatelange/hugo-PaperMod) theme (a few small compatibility patches are applied inside `themes/PaperMod`).

## Where things live
| What | Where |
|---|---|
| Site settings, menu, home-page intro | `hugo.toml` |
| Blog posts | `content/blog/` |
| Notes (study notes, tutorials, resources) | `content/notes/` |
| About page text (CV) | `data/cv.yaml` (edit this one) |
| Android apps (name and what each does; no download links for now) | `data/apps.yaml` (logos in `static/img/apps/`) |
| Profile photo | `assets/ys.webp` |
| Images used inside posts | next to the post (`content/posts/<name>/index.md` + image) or `static/img/` |
| Colours, fonts, spacing | `assets/css/extended/custom.css` (colours are at the top) |
| Tools (games, timers, calculators, Nepali tools) | `content/tools/` (pages) and `assets/js/tools/` (code). **Add one:** `python3 scripts/new-tool.py "Name"`, see `docs/ADDING-A-TOOL.md` |
| Hydropower design tools (settling basin, gravel trap, intake, culvert, spillway, headpond, reservoir, head loss) | pages in `content/tools/`, code in `assets/js/tools/hydrolib.js` (calculations) + `hydroui.js` (cards); see `docs/HYDRO-TOOLS.md` |
| Land converter, flow duration curve, hydrology formulas, citation maker, flashcards | pages in `content/tools/`, code in `assets/js/tools/` (`*lib.js` logic + page script); see `docs/MORE-TOOLS.md` |
| Learn page: lessons, chapters and guided courses | lessons are `content/learn/*.md`; calculators in `assets/js/tools/designlearn.js` (hydropower design) and `hydrolearn.js`; chapters in `data/learn_chapters.yaml`; courses in `data/paths.yaml`; page layout `layouts/learn/list.html` |
| Tool categories | `data/tool_groups.yaml` |
| Favicons and share image | `static/` |

## Run locally
    hugo server -D

## Deploy
Push to `main`. GitHub Actions (`.github/workflows/hugo.yaml`) builds and publishes the site.
In the repo: Settings → Pages → Source must be **GitHub Actions**.

## Checks before publishing
- `hugo --minify` builds with no errors, and no page has a broken internal link.
- Titles stay under about 65 characters and descriptions under about 160.
- Each page has one `h1` (the page title). In notes, start headings at `##`.
- Text size (A− / A+) works on every page at phone width; keep grid columns as `minmax(min(Npx, 100%), 1fr)` so they never overflow.
- Nothing from the private `Dont upload these` folder goes into the repository.

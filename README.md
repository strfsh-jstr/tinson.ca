# tinson.ca

Personal site, built by [Jekyll](https://jekyllrb.com/) on GitHub Pages: on every push, GitHub turns the files below into plain HTML pages.

## What's where

| Path | What it is |
|---|---|
| `_projects/<id>.md` | **One file per project.** Details at the top (between the `---` lines), the write-up below in Markdown. |
| `_papers/<id>.md` | A project's paper in full, in Markdown, with the same file name as the project. Shown on the project's page in place of its write-up. Optional. |
| `_data/themes.yml` | Themes and topics: the map, and the tags projects use. |
| `_data/experience.yml` | Education and roles. |
| `_data/link_previews.yml` | Screenshots that pop out from links to a given address. |
| `index.html` | The homepage: map, introduction, contact links, experience, featured projects. |
| `projects.html` | All projects, filterable by topic (`projects.html?topic=Safety`). |
| `_layouts/default.html` | The frame of every page: head, header and footer. |
| `_includes/` | Reusable pieces: a project entry, an experience entry, pop-outs, the newest-first ordering. |
| `styles.css` | All styling. |
| `js/site-data.js` | Written at build time from `_data/` and `_projects/`, for the map and link previews. Don't edit. |
| `js/site.js` | Pop-outs, link previews, the Edinburgh clock, header and contact link. |
| `js/projects.js` | The topic filter on `projects.html`. |
| `js/map.js` | The interest map. Its tuning settings are in `MAP_SETTINGS` at the top. |
| `js/gallery.js` | Opens a photo project's pictures full screen. |
| `media/site/` | Logo, portrait and CV (`tinson-chen-cv.pdf`, the Experience section's download link). |
| `media/papers/` | PDFs of papers, named after their project's file. |
| `media/figures/` | Charts and tables from projects. |
| `media/images/` | Pop-out images: paintings, stills, the CAPTCHA. |
| `media/previews/` | Link-preview screenshots. |
| `media/originals/` | Full-size source images. Not published. |
| `_config.yml`, `Gemfile` | Jekyll settings, and the versions GitHub Pages uses. |
| `tools/` | The map overlap check and the new-project template. Not published. |

## Editing

- **A project:** add or edit a file in `_projects/`. The file name is its id (`projects.html#project-<id>`).
  - Front matter fields: `title`, `shortTitle` (for the map), `when` (a year, or `2024-04`), `ongoing: true`, `context`, `featured: true` (on the homepage), `topics` (tags, from `_data/themes.yml`), `links`, `image`, `popouts`, `gallery`, `mood`.
  - **A photo project:** `gallery` lays out its pictures on its page, below the write-up, in rows on a 6-column grid wider than the reading column (see `_projects/rapscallion.md`, and the template for the fields). Pictures span 2, 3 or 4 columns, can be cropped (`crop: 4x5`, `focus`), stacked, or be cutouts that overlap their neighbour, and open whole, full screen, when clicked (`js/gallery.js`, listed under `scripts`). Web copies about 1400px on the long side (cutouts as transparent `.webp`); full-size files go in `media/originals/`. `mood: darkroom` sets that one page dark, whatever the site's theme; `mood: ephemera` lays the pictures out as loose bits of paper, tilted and shadowed (see `_projects/ephemera.md`).
  - In the write-up, `[words](https://…)` is a link, and `{% include pop.html key="name" text="words" %}` opens the pop-out under `popouts: name:`.
  - A project with no write-up appears only on the map.
- **A topic or theme:** edit `_data/themes.yml`. Topic order sets the map's layout (notes at the top of the file).
- **An image:** keep the full-size file in `media/originals/`, put a web copy (about 720px wide, or 480px for portrait images) in `media/images/` or `media/figures/`, and point to it from the project or topic.
- **A paper:** put the PDF in `media/papers/<project id>.pdf` and add it to the project's `links`. For a hover preview, add a first-page image to `media/previews/` and an entry to `_data/link_previews.yml`.
  - To show the full text on the project's page, add `_papers/<project id>.md`: `date` (when it was written), `context` (the course or setting), and `revised` once you change the web version, then the paper in Markdown. The page's byline is built from these. Use `##` for sections, `###` and `####` below them, `[^1]` for footnotes, and end the reference list with `{: .refs}`.

## Tools

- `tools/project-template.md`: every field a project can have, with notes. Copy it into `_projects/` to start a new project.
- `tools/project-template-blank.md`: the same fields with no notes, for when you know what they mean.
- `python tools/check-map.py`: checks the map for labels overlapping and threads crossing, in every state (closed, each theme open, everything open), and prints a report. Run it after adding a project or topic, or changing topic order or `MAP_SETTINGS`. Needs Chrome or Edge; `--keep` keeps the temporary build to look at.

## Previewing before you push

Needs Ruby (installed with RubyInstaller) and, once, `bundle install` in this folder. Then:

```
bundle exec jekyll serve
```

and open <http://localhost:4000>. The page rebuilds when you save a file.

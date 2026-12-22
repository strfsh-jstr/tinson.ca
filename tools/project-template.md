---
# NEW PROJECT TEMPLATE
# Copy this file into _projects/ and rename it: the file name (lower case, hyphens) becomes the project's id
# and its page address, e.g. _projects/my-project.md -> /projects/my-project/
# Fill in what you need and delete what you don't. Lines starting with # are notes; you can delete them too.

title: The Project's Full Title
# a shorter name for the map, if the title is long (more than about 30 characters)
shortTitle: Short Title

# a year, or year and month for a finer order: 2025-03 shows as "March 2025". For a span of years use an en dash,
# 2021–2026 (a hyphen would read as a month); it's ordered by its last year
when: 2025
# true if it's still going: listed first, dated "2025 – ongoing"
ongoing: false
# where or what it was for
context: Course or Organisation, Institution
# true to show it on the homepage (the homepage shows only featured projects)
featured: false

# tags, from the topics in _data/themes.yml, spelled exactly the same (Title Case).
# The project hangs off these topics on the map. After adding one, run: python tools/check-map.py
topics:
- First Topic
- Second Topic

# links under the write-up. For a paper, put the PDF in media/papers/<id>.pdf
links:
- label: Read the paper (PDF) ↗
  href: media/papers/my-project.pdf
- label: Code ↗
  href: https://github.com/...

# an image that pops out from the title (on the map too). Web copies go in media/images/ or media/figures/
image:
  src: media/figures/my-project-chart.png
  alt: A description for people who can't see it
  caption: The line shown under it.
  # optional: display width in pixels (default 240; wide images shrink to fit the margin)
  width: 560
  # optional: a white background and border, for charts and tables
  framed: true

# pop-outs opened from the write-up below: {% include pop.html key="chart" text="these words" %}
popouts:
  chart:
    image:
      src: media/figures/my-project-detail.png
      alt: A description for people who can't see it
      caption: The line shown under it.
  quotation:
    quote: The quoted text, without quotation marks.
    caption: Where it's from
  passage:
    excerpt: A passage shown as typed text, like a log or a transcript.
    caption: Where it's from

# for a photo project: its pictures on its page, below the write-up, in rows on a 6-column grid. Each row is a list
# (starting "- - "). A picture has src, w and h (the web copy's pixel size) and alt, and optionally:
#   cols    how many of the 6 columns it spans (usually 2, 3 or 4)
#   align   start, center or end: where it sits in a row taller than it
#   crop    the shape to show it at (4x5: 4 wide, 5 tall), and focus, the point kept in view (across, down)
#   cutout  true for a picture on a transparent ground (.webp or .png): it casts a shadow, and with
#           width (a share of its columns) and shift (sideways, a share of its own width) it can overlap its neighbour,
#           and tilt (an angle, e.g. -6deg: minus leans it left) sets it at a slant
# An entry with cols and a stack: list puts pictures one above another in those columns.
# Clicking opens the whole picture with js/gallery.js, so add it to scripts. With a gallery, the image above isn't
# repeated at the top of the page
scripts:
- /js/gallery.js
gallery:
- - src: media/images/my-project/first.jpg
    w: 1280
    h: 1600
    cols: 4
    alt: A description for people who can't see it
  - cols: 2
    stack:
    - src: media/images/my-project/second.jpg
      w: 1066
      h: 1600
      crop: 4x5
      focus: 50% 40%
      alt: A description for people who can't see it
    - src: media/images/my-project/cutout.webp
      w: 900
      h: 1200
      cutout: true
      width: 80%
      alt: A description for people who can't see it

# the page's mood, one of:
#   darkroom   set dark, after hours, whatever the site's theme
#   ephemera   a gallery's pictures lie like loose bits of paper: each tilted a little, with a soft shadow. A picture
#              can set its own tilt (an angle)
mood: darkroom
---
The write-up: a paragraph or two, in Markdown. It appears in the project lists and on the project's own page,
and its first paragraph is the page's description in search results.

[Words like these](https://example.com) are a link. {% include pop.html key="chart" text="Words like these" %}
open the pop-out called chart above.

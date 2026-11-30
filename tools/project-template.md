---
# NEW PROJECT TEMPLATE
# Copy this file into _projects/ and rename it: the file name (lower case, hyphens) becomes the project's id
# and its page address, e.g. _projects/my-project.md -> /projects/my-project/
# Fill in what you need and delete what you don't. Lines starting with # are notes; you can delete them too.

title: The Project's Full Title
# a shorter name for the map, if the title is long (more than about 30 characters)
shortTitle: Short Title

# a year, or year and month for a finer order: 2025-03 shows as "March 2025"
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
---
The write-up: a paragraph or two, in Markdown. It appears in the project lists and on the project's own page,
and its first paragraph is the page's description in search results.

[Words like these](https://example.com) are a link. {% include pop.html key="chart" text="Words like these" %}
open the pop-out called chart above.

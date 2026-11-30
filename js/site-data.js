---
# Written by Jekyll at build time: the content the map and the link previews need, as one object.
# Edit _data/ and _projects/, not this file.
---
const SITE = {
  themes: {{ site.data.themes | jsonify }},
  projects: [
{%- for p in site.projects %}
    {%- assign text = p.content | strip_html | strip %}
    { "id": {{ p.slug | jsonify }}, "title": {{ p.title | jsonify }}, "shortTitle": {{ p.shortTitle | jsonify }}, "topics": {{ p.topics | jsonify }}, "image": {{ p.image | jsonify }}, "url": {{ p.url | relative_url | jsonify }}, "summary": {% if text != "" %}true{% else %}false{% endif %} }{% unless forloop.last %},{% endunless %}
{%- endfor %}
  ],
  linkPreviews: {{ site.data.link_previews | jsonify }}
};

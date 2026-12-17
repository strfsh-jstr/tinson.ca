/* ============================================================================
   PROJECTS FILTER (projects.html)
   Jekyll writes every project into the page. This filters them by topic:
   projects.html?topic=<topic> shows only the projects tagged with it. Clicking a
   tag filters in place, without reloading; the address still changes, so a
   filtered list can be shared and the back button steps through filters.
   Clicking the highlighted tag clears the filter. The label above the list
   (<div id="plist-status">) reads ALL PROJECTS, or TAGGED and the topic as a tag
   while filtered (the word in a <span>, so styles.css can ink it); clicking that tag clears the filter too. The label is always
   there, so the list doesn't move when filtering.
   Uses setPopout() from site.js.
   ========================================================================== */
{
  const feed = document.getElementById("plist");

  if (feed && feed.dataset.show === "all") {
    const rows = [...feed.querySelectorAll(".row[data-topics]")];
    const topicsOf = (row) => (row.dataset.topics ? row.dataset.topics.split("|") : []);
    const status = document.getElementById("plist-status"), statusNormally = status ? status.innerHTML : "";
    const titleNormally = document.title;
    const topicHref = (topic) => "/projects.html?topic=" + encodeURIComponent(topic);

    const applyFilter = () => {
      const topic = new URLSearchParams(location.search).get("topic");
      let shown = 0;
      rows.forEach((row) => {
        const match = !topic || topicsOf(row).includes(topic);
        row.hidden = !match;
        if (match) shown++;
      });
      /* the active tag is filled in, and leads back to everything */
      feed.querySelectorAll(".tags a").forEach((tag) => {
        const active = tag.textContent === topic;
        tag.classList.toggle("on", active);
        tag.href = active ? "/projects.html" : topicHref(tag.textContent);
        if (active) { tag.setAttribute("aria-current", "true"); tag.setAttribute("aria-label", `${tag.textContent}: show all projects`); }
        else { tag.removeAttribute("aria-current"); tag.removeAttribute("aria-label"); }
      });
      if (status) {
        status.innerHTML = topic
          ? `<span>${shown ? "Tagged" : "Nothing tagged"}</span>` +
            `<ul class="tags"><li><a class="on" href="/projects.html" aria-current="true" aria-label="${escapeHtml(topic)}: show all projects">${escapeHtml(topic)}</a></li></ul>`
          : statusNormally;
      }
      document.title = topic ? `${topic} · ${titleNormally}` : titleNormally;
    };
    applyFilter();

    /* refilter, keeping the project whose tag was clicked exactly where it was on screen */
    const refilter = (clicked) => {
      document.querySelectorAll(".pop.on").forEach((p) => setPopout(p.id.slice("pop-".length), false));
      const row = clicked && clicked.closest("#plist .row"), before = row && row.getBoundingClientRect().top;
      applyFilter();
      if (row && !row.hidden) scrollBy(0, row.getBoundingClientRect().top - before);
    };
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = new URL(link.href, location.href);
      if (url.pathname !== location.pathname || url.hash) return; // only links to this page's list
      e.preventDefault();
      if (url.search !== location.search) history.pushState(null, "", url);
      refilter(link);
    });
    addEventListener("popstate", () => refilter(null));
  }
}

/* ============================================================================
   MAP METRICS: runs inside a copy of the homepage, for tools/check-map.py.
   Opens part of the map (given in the page address after #, as JSON:
   {"open": "closed" | "all" | "<theme name>"}), lets it settle, and counts what
   overlaps. Reports back to the runner page with postMessage.

   What it counts (the first four are visible problems; the rest are notes):
     labelOnLabel      two labels overlap
     labelOnShape      a label covers another node's shape
     crossings         two threads cross
     nodeOnThread      a node sits on a thread that isn't its own
     throughLabel      a thread passes behind another node's label (hidden by
                       the label's backing, so not visible)
     throughOwnLabel   a thread passes behind its own node's label (likewise)
   ========================================================================== */
(() => {
  const SETTLE_STEPS = 800; // physics steps to run after opening, before measuring
  let map = null;
  window.mapTestHook = (internals) => { map = internals; };
  const errors = [];
  addEventListener("error", (e) => errors.push(e.message));

  const box = (o) => { const b = map.labelBox(o); return { x0: b.x0 - 1, x1: b.x1 + 1, y0: b.y0 + 1, y1: b.y1 }; };
  const shapeBox = (o) => ({ x0: o.x - 13, x1: o.x + 13, y0: o.y - 14, y1: o.y + 13 });
  const overlap = (A, B) => Math.min(A.x1, B.x1) > Math.max(A.x0, B.x0) && Math.min(A.y1, B.y1) > Math.max(A.y0, B.y0);
  const cross = (a, b, c, d) => {
    const side = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
  };
  const passesThrough = (p, q, b) => {
    for (let i = 1; i < 60; i++) {
      const x = p.x + (q.x - p.x) * i / 60, y = p.y + (q.y - p.y) * i / 60;
      if (x > b.x0 && x < b.x1 && y > b.y0 && y < b.y1) return true;
    }
    return false;
  };
  const distance = (o, p, q) => {
    const ex = q.x - p.x, ey = q.y - p.y, t = Math.max(0, Math.min(1, ((o.x - p.x) * ex + (o.y - p.y) * ey) / (ex * ex + ey * ey || 1)));
    return Math.hypot(o.x - p.x - t * ex, o.y - p.y - t * ey);
  };

  const measure = () => {
    const shownNode = (o) => !document.querySelector(`[data-id="${o.id}"]`).classList.contains("hid");
    const N = map.nodes.filter(shownNode);
    const T = map.threads.filter((t, i) => !document.getElementById("thread-" + i).classList.contains("hid"));
    const r = { labelOnLabel: [], labelOnShape: [], crossings: [], nodeOnThread: [], throughLabel: [], throughOwnLabel: [] };
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
      if (overlap(box(N[i]), box(N[j]))) r.labelOnLabel.push(`"${N[i].name}" and "${N[j].name}"`);
    }
    for (const a of N) for (const b of N) if (a !== b && overlap(box(a), shapeBox(b))) r.labelOnShape.push(`"${a.name}" label on "${b.name}"`);
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
      const a = T[i], b = T[j];
      if (a.from === b.from || a.from === b.to || a.to === b.from || a.to === b.to) continue;
      if (cross(a.from, a.to, b.from, b.to)) r.crossings.push(`${a.from.name}–${a.to.name} crosses ${b.from.name}–${b.to.name}`);
    }
    for (const t of T) for (const o of N) {
      if (o !== t.from && o !== t.to && distance(o, t.from, t.to) < 14) r.nodeOnThread.push(`"${o.name}" on ${t.from.name}–${t.to.name}`);
      if (passesThrough(t.from, t.to, box(o))) (o === t.from || o === t.to ? r.throughOwnLabel : r.throughLabel).push(`${t.from.name}–${t.to.name} behind "${o.name}"`);
    }
    return r;
  };

  addEventListener("load", () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => {
    try {
      if (!map) throw new Error("the map didn't load (js/map.js no longer calls window.mapTestHook?)");
      const open = JSON.parse(decodeURIComponent(location.hash.slice(1) || "{}")).open || "closed";
      const opens = (o) => map.opensOnto(o).length > 0;
      if (open === "all") map.nodes.filter(opens).forEach((o) => map.activate(o));
      else if (open !== "closed") {
        const theme = map.nodes.find((o) => o.kind === "theme" && o.name === open);
        if (!theme) throw new Error(`no theme called "${open}"`);
        map.activate(theme);
        theme.children.filter(opens).forEach((t) => map.activate(t));
      }
      map.activate(map.nodes[0]); map.activate(map.nodes[0]); // clear the selection highlight
      map.nodes.forEach((o) => (o.labelWidth = 0)); map.render(); // measure real label widths
      for (let i = 0; i < SETTLE_STEPS; i++) map.step();
      map.render();
      /* how large the map is drawn: its box divided by the area it fits into it */
      const svg = document.getElementById("g"), [, , vw, vh] = svg.getAttribute("viewBox").split(" ").map(Number), area = svg.getBoundingClientRect();
      parent.postMessage({ open, problems: measure(), scale: Math.min(area.width / vw, area.height / vh), errors }, "*");
    } catch (e) {
      parent.postMessage({ error: String(e.message || e), errors }, "*");
    }
  }, 300)));
})();

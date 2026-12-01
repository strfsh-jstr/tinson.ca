/* ============================================================================
   INTEREST MAP
   The interactive map at the top of the page (<svg id="g"> in index.html):
   the centre (Tinson), themes round it, topics round each theme, and projects
   hanging off topics. Built from SITE.themes and SITE.projects (js/site-data.js, written by Jekyll
   from _data/themes.yml and _projects/).
   Uses escapeHtml(), imagePopoutHtml() and setPopout() from site.js.

   Nothing has a fixed position. Every node floats, held by its threads (springs)
   and pushed apart from the others; the forces below keep labels readable and
   threads from crossing. A theme's topics show while the theme is open, and a
   topic's projects while the topic is open.

   Contents
     1. Settings      every number that shapes the layout, physics and motion
     2. Graph         nodes and threads, built from _data/themes.yml and _projects/
     3. State         what is open, previewed and spotlit
     4. Physics       the forces, and one simulation step
     5. First layout  placing everything before the map is shown
     6. Drawing       SVG markup and per-frame rendering
     7. Interaction   preview, spotlight, open and close, drag, keyboard, reset button
     8. Start
   ========================================================================== */
{
const reducedMotion = prefersReducedMotion();

/* ---------------------------------------------------------------------------
   1. Settings
   Distances are in map units (the map is scaled to fit its box; the centre is
   at 0,0). Angles are in radians. Setting a force's strength to 0 turns it off.
   --------------------------------------------------------------------------- */
const MAP_SETTINGS = {
  centreName: "Tinson",

  /* heavier nodes are moved less by scrolling and by uncrossing */
  mass: { centre: 8, theme: 4, topic: 2, project: 1 },

  /* where things start, before the physics takes over */
  start: {
    themeRadius: { x: 380, y: 210 },  // themes sit round this ellipse
    firstThemeAngle: -150,            // where the first theme sits, in degrees clockwise from the right (-90 is the top, 180 the left)
    roomForTopics: 0.5,               // 0: every theme gets an equal share of the circle; 1: shares in proportion to its topics and projects
    topicRadius: { x: 125, y: 100 },  // a theme's topics fan out beyond it ...
    topicSpread: 0.85,                // ... this far apart
    sharedTopicReach: 1.45,           // a topic in several themes starts beyond their average position, by this factor
    projectRadius: { x: 85, y: 70 },  // a topic's projects fan out beyond it ...
    projectSpread: 0.5,               // ... this far apart
    topicThreadLength: 115,           // thread lengths used until the first layout measures real ones
    projectThreadLength: 80
  },

  /* the first layout: each theme is placed on its own, then everything settles together */
  layoutSteps: { perTheme: 400, together: 600 },

  /* forces that differ between the first layout ("placing") and the finished map ("settled").
     Settled is looser, so a drag or a throw glides and settles where it lands */
  placing: {
    damping: reducedMotion ? 0.7 : 0.86, // share of speed kept each step
    threadStiffness: 0.02,               // how hard a thread pulls back to its length
    repulsion: 4200,                     // how hard nodes push each other apart
    labelNudge: 0.06,                    // quick push apart for labels in the same row
    themeThreadScale: 1,                 // thread lengths, as a share of their measured length
    topicThreadScale: 1,
    maxSpeed: 40
  },
  settled: {
    damping: 0.5,
    threadStiffness: 0.01,
    repulsion: 3000,
    labelNudge: 0.04,
    themeThreadScale: 0.6,
    topicThreadScale: 0.6,
    maxSpeed: 50
  },

  /* forces that stay the same throughout */
  forces: {
    repulsionRange: 400,    // nodes further apart than this don't push each other
    labelSeparation: 0.12,  // how hard overlapping label boxes are pushed apart
    threadPush: 1.2,        // how hard a thread pushes nodes and labels off itself (and is pushed back) ...
    passSpeed: 3,           // ... unless the node is heading across it at least this fast (or is being dragged): then it
                            //     passes over, and the thread isn't dragged along. Once across, it's pushed clear on that side
    nodeClearance: 48,      // how close a node may come to a thread
    labelClearance: 16,     // how close a label may come to a thread
    fanStrength: 1.2,       // threads leaving one node are swung apart ...
    minFanAngle: 0.7,       // ... until they are at least this far apart
    ownThreadSwing: 1.2,    // how hard a node swings aside when the thread to its parent runs through its own label
    uncross: 1.5,           // how hard two crossed threads are pushed back apart
    threadSpacing: 30,      // how close two unconnected threads may run alongside each other
    sliceStrength: 0.06,    // how hard topics are kept inside their theme's slice of the circle
    sliceMargin: 0.06,      // gap between neighbouring slices
    sliceMin: 0.05,         // each half of a slice is at least ...
    sliceMax: 1.5,          // ... and at most this wide
    frameHalfWidth: 480,    // nodes beyond this frame round the centre are pushed back in, so the map stays in its box
    frameHalfHeight: 280,   // ... (both are set from the box's size: see fitToBox) ...
    frameStrength: 0.05,    // ... this hard (per unit beyond it)
    resetButtonPush: 2,     // how hard the reset button pushes nodes away, as a multiple of threadPush
    resetButtonReach: 26    // how far beyond the button's edge it pushes
  },

  /* labels sit centred under their node, on a patch of page colour so any thread passing behind doesn't cross the text */
  label: {
    offsetY: 36,          // baseline, below the node's centre
    top: -12,             // label box, relative to the baseline
    backingPadX: 3,       // the patch reaches this far past the text at each side
    bottom: 3,
    charWidth: 3.9,       // half-width per character, until the real width is measured
    rowGapX: 10,          // the quick row push: labels closer than this side by side ...
    rowHeight: 30,        // ... and this close vertically are pushed apart
    rowSideways: 0.3,     // share of that push that goes sideways
    boxPadX: 8,           // label boxes count as overlapping this close
    boxPadY: 4,
    shapeRadius: 14       // labels keep clear of other nodes' shapes, taken as boxes this far round their centre
  },

  /* the map's edges, from where everything rests when the page loads */
  bounds: {
    charWidth: 4.4,  // estimated label half-width per character
    padX: 20,        // room left beside the widest label
    padTop: 50,
    padBottom: 46,
    keepInX: 16,     // nodes are kept this far inside the edges while moving
    keepInTop: 20,
    keepInBottom: 36
  },

  /* threads are drawn as curves whose middle trails behind the nodes */
  bend: { follow: 0.07, damping: reducedMotion ? 0.6 : 0.84 },

  /* the simulation sleeps once the total movement per node drops below this,
     or at the latest this long after the last thing that woke it (a click, hover, drag or scroll) */
  restEnergy: 0.004,
  maxAwakeSeconds: 4,

  /* each node has an invisible hover area round its shape and label. While the mouse is over a node, that area also
     covers the spot where the hover began, so the node can pop and move freely without slipping out from under the
     pointer: the hover only ends when the pointer leaves both where the node is and where it was */
  hover: {
    reach: 6,       // the hover area reaches this far past the shape and label ...
    grownReach: 14  // ... and this far while hovered
  },

  motion: {
    driftAmplitude: 0,                       // a constant gentle float of every node (0: still once settled)
    driftSpeed: 1,
    driftFreqX: 0.0006,
    driftFreqY: 0.00047,
    driftPhaseY: 1.3,
    phaseStep: 1.7,                          // offsets each node's float so they don't move in step
    wiggleAmplitude: reducedMotion ? 0 : 9,  // the shake as the map loads ...
    wiggleSeconds: 1.6,                      // ... how long it lasts ...
    wiggleDecay: 2.6,                        // ... how fast it dies down ...
    wiggleFrequency: 18,                     // ... and how fast it shakes
    tiltPerSpeed: 1.5,                       // nodes tilt as they move ...
    maxTilt: 12,                             // ... up to this many degrees
    wiggleTilt: 1.2,
    scrollPush: 0.22,                        // how far scrolling nudges the map
    maxScrollStep: 60,
    dragThreshold: 4                         // pixels a press must move to count as a drag
  },

  /* node shapes, all about the same size: the centre a seven-pointed star, themes circles, topics squares, projects triangles */
  shapes: { starPoints: 7, starRadius: 18, starInner: 0.72, themeRadius: 13, topicHalfSide: 11, projectHalfBase: 13.5 },

  /* the map's box: the map is drawn at one size at every window width (one map unit to a pixel), so nodes and labels
     never shrink; only the box changes with the window, and everything is kept inside it (cramped on a phone) */
  box: { edgeX: 60, edgeY: 50 }  // the frame that holds nodes in sits this far inside the box's sides and top/bottom
};
const S = MAP_SETTINGS, F = S.forces, LABEL = S.label;
let phase = S.placing; // the current phase's forces

/* ---------------------------------------------------------------------------
   2. Graph
   Kinds of node: centre, theme, topic, project. Each node lists its parents
   (a topic can sit in several themes, a project under several topics; the
   first is its home) and its children. A thread joins a parent to a child.
   --------------------------------------------------------------------------- */
const nodes = [], threads = [], nodeById = {};

const addNode = (id, kind, name) => {
  const node = { id, kind, name, mass: S.mass[kind], x: 0, y: 0, vx: 0, vy: 0, parents: [], home: null, children: [], offset: {} };
  nodes.push(node);
  nodeById[id] = node;
  return node;
};
const link = (parent, child) => {
  if (!child.home) child.home = parent;
  child.parents.push(parent);
  parent.children.push(child);
  /* bend: the trailing midpoint that curves the thread */
  threads.push({ from: parent, to: child, kind: child.kind, length: 0, bend: { x: 0, y: 0, vx: 0, vy: 0 } });
};

const centre = addNode("centre", "centre", S.centreName);
{
  /* a topic is written either as its name or as { name, image }. One listed under several themes is
     drawn once: its first theme is its home, and its threads to the others are added after all the themes */
  const topicName = (t) => (typeof t === "string" ? t : t.name);
  const topicByName = {}, extraThemes = [];
  SITE.themes.forEach((theme, i) => {
    const themeNode = addNode(`theme-${i}`, "theme", theme.name);
    link(centre, themeNode);
    theme.topics.map(topicName).forEach((name) => {
      if (topicByName[name]) { extraThemes.push([topicByName[name], themeNode]); return; }
      topicByName[name] = addNode(`topic-${i}-${themeNode.children.length}`, "topic", name);
      link(themeNode, topicByName[name]);
    });
  });
  extraThemes.forEach(([topic, theme]) => link(theme, topic));

  SITE.projects
    .map((project) => ({
      title: project.shortTitle || project.title, // the map uses the short name, if there is one
      page: project.summary ? project.url : null, // its own page, if it has a write-up
      topics: (project.topics || []).filter((t) => topicByName[t] || console.warn(`_projects/${project.id}.md is tagged with unknown topic "${t}"`))
    }))
    .filter((p) => p.topics.length)
    .forEach((project, i) => {
      const projectNode = addNode(`project-${i}`, "project", project.title);
      projectNode.page = project.page;
      project.topics.forEach((t) => link(topicByName[t], projectNode));
    });
  /* a topic with projects links to the projects page filtered to it */
  Object.values(topicByName).forEach((topic) => {
    if (topic.children.length) topic.page = "/projects.html?topic=" + encodeURIComponent(topic.name);
  });
}
const themes = nodes.filter((o) => o.kind === "theme");

/* the threads at each node, by index */
const threadsAt = {};
nodes.forEach((o) => (threadsAt[o.id] = []));
threads.forEach((t, i) => { threadsAt[t.from.id].push(i); threadsAt[t.to.id].push(i); });

/* ---------------------------------------------------------------------------
   3. State
   The words used here (and in styles.css):
     branch     a theme or topic: something with children (a theme's topics, a topic's projects)
     open       a branch clicked open: its children show, and stay until it's closed
     preview    hovering a branch shows its children faintly, until the pointer leaves. Faint nodes ("ghosts")
                are only a preview: they can't be hovered, clicked or dragged
     spotlight  the one node last clicked: it, all its threads and all its neighbours are lit and the rest of the
                map dims. Clicking a node also opens the way to any neighbour that wasn't showing (a project's topic
                in a closed theme opens that theme)
     pin        clicking a shared node (in more than one theme or topic) also pins its threads to all its parents: they stay showing after the spotlight
                moves on or is left (clicking away, Escape), until the node is clicked again or the map is reset
     reveal     hovering a node, or spotlighting it, shows its neighbours that aren't showing (a project's topics in
                a closed theme) as ghosts, on ghost threads, until the hover or spotlight ends
   expanded     branches whose children show right now: open or previewed
   opened       branches clicked open
   spotlitId    the spotlit node, if any
   revealed     neighbours of the hovered or spotlit node shown only because of that (as ghosts)
   pinned       nodes whose threads to all their neighbours stay showing
   --------------------------------------------------------------------------- */
const expanded = new Set(), opened = new Set(), revealed = new Set(), pinned = new Set();
let spotlitId = null;
let hoveredTheme = null, hoveredTopic = null; // whose children are previewed on hover
let hoveredShared = null;                    // a shared topic or project under the pointer: all its threads show
let underPointer = null;                     // the node under the mouse: slowed, with a larger hover area (see S.hover)
let dragged = null;
let bounds = null;        // the map's edges (set after the first layout)
let resetObstacle = null; // the reset button in map units, while it shows: { x, y, r }

const isShown = (o) =>
  revealed.has(o.id) ? true
  : o.kind === "project" ? o.parents.some((t) => isShown(t) && expanded.has(t.id))
  : o.kind === "topic" ? o.parents.some((p) => expanded.has(p.id))
  : true;

/* a thread shows when both ends do, and its parent is expanded, or its child is revealed by the spotlight, or (for a shared
   topic or project) its child is hovered or spotlit.
   Hidden threads take no part in the physics */
const isThreadShown = (t) =>
  isShown(t.from) && isShown(t.to) &&
  (t.kind === "theme" || expanded.has(t.from.id) || revealed.has(t.to.id) || revealed.has(t.from.id) || t.to === hoveredShared || t.to.id === spotlitId || pinned.has(t.to.id));

/* only themes and topics open (onto their topics and projects); the centre's themes always show */
const opensOnto = (o) => (o.kind === "theme" || o.kind === "topic" ? o.children : []);

/* the topic a project currently hangs from: the hovered one if it is one of them, else the first open one */
const currentTopicOf = (project) =>
  project.parents.includes(hoveredTopic) ? hoveredTopic : project.parents.find((t) => isShown(t) && expanded.has(t.id)) || project.home;

/* the theme and topic whose hover preview a node belongs to */
const hoverThemeFor = (o) =>
  o.kind === "project" ? hoverThemeFor(currentTopicOf(o))
  : o.kind === "theme" ? o
  : o.kind === "topic" ? (o.parents.includes(hoveredTheme) ? hoveredTheme : o.parents.find((p) => opened.has(p.id)) || o.home)
  : null;
const hoverTopicFor = (o) =>
  o.kind === "project" ? currentTopicOf(o) : o.kind === "topic" && o.children.length ? o : null;

/* hidden children stay where they were last seen relative to their parent, so they reappear in place */
const rememberOffsets = (child) => child.parents.forEach((p) => { child.offset[p.id] = { x: child.x - p.x, y: child.y - p.y }; });
const rememberProjectOffsets = (topic) => topic.children.forEach((p) => { p.offset[topic.id] = { x: p.x - topic.x, y: p.y - topic.y }; });
const placeTopicAt = (topic, theme) => {
  topic.x = theme.x + topic.offset[theme.id].x;
  topic.y = theme.y + topic.offset[theme.id].y;
  topic.children.forEach((p) => {
    if (isShown(p)) return;
    p.x = topic.x + p.offset[topic.id].x;
    p.y = topic.y + p.offset[topic.id].y;
    p.vx = p.vy = 0;
  });
};
const straightenThread = (t) => { t.bend.x = (t.from.x + t.to.x) / 2; t.bend.y = (t.from.y + t.to.y) / 2; t.bend.vx = t.bend.vy = 0; };

/* ---------------------------------------------------------------------------
   4. Physics
   Each step adds every force to the shown nodes' velocities, then moves them.
   --------------------------------------------------------------------------- */

/* label geometry: half-width (measured once drawn), box, and points along its middle (close enough together that no thread slips between) */
const labelHalfWidth = (o) => (o.labelWidth ? o.labelWidth / 2 : o.name.length * LABEL.charWidth);
/* each point carries a share of the label's push, so a long label pushes no harder in total than a short one */
const labelBox = (o) => {
  const w = labelHalfWidth(o);
  return { x0: o.x - w, x1: o.x + w, y0: o.y + LABEL.offsetY + LABEL.top, y1: o.y + LABEL.offsetY + LABEL.bottom };
};
const labelPoints = (o) => {
  const b = labelBox(o), y = (b.y0 + b.y1) / 2, gaps = Math.max(2, Math.ceil((b.x1 - b.x0) / F.labelClearance));
  const points = [], share = 3 / (gaps + 1);
  for (let i = 0; i <= gaps; i++) points.push([b.x0 + (b.x1 - b.x0) * i / gaps, y, F.labelClearance, share]);
  return points;
};

/* nearest point on thread t to (px,py): distance d, unit direction (dx,dy) away from the thread, and t (0 at its parent, 1 at its child) */
const awayFromThread = (px, py, t) => {
  const ax = t.from.x, ay = t.from.y, ex = t.to.x - ax, ey = t.to.y - ay, l2 = ex * ex + ey * ey || 1;
  const along = Math.max(0, Math.min(1, ((px - ax) * ex + (py - ay) * ey) / l2));
  let dx = px - (ax + along * ex), dy = py - (ay + along * ey);
  const d = Math.hypot(dx, dy);
  if (d < 0.01) { const n = Math.hypot(ex, ey) || 1; dx = -ey / n; dy = ex / n; } else { dx /= d; dy /= d; }
  return { d, dx, dy, t: along };
};
/* push a thread sideways, shared between its ends by how near each is */
const shoveThread = (t, along, dx, dy, f) => {
  t.from.vx -= dx * f * (1 - along); t.from.vy -= dy * f * (1 - along);
  t.to.vx -= dx * f * along; t.to.vy -= dy * f * along;
};
const shareNode = (a, b) => a.from === b.from || a.from === b.to || a.to === b.from || a.to === b.to;

/* the reset button, while it shows, pushes nodes and their labels away */
const pushFromResetButton = (shown) => {
  if (!resetObstacle) return;
  const { x, y, r } = resetObstacle;
  for (const o of shown) {
    if (o === dragged) continue;
    for (const [px, py, , share = 1] of [[o.x, o.y], ...labelPoints(o)]) {
      const dx = px - x, dy = py - y, d = Math.hypot(dx, dy) || 0.01;
      if (d >= r) continue;
      const f = F.threadPush * F.resetButtonPush * (r - d) / r * share;
      o.vx += dx / d * f; o.vy += dy / d * f;
    }
  }
};

/* every pair of nodes pushes apart, harder the closer they are */
const repelNodes = (shown) => {
  const range2 = F.repulsionRange ** 2;
  for (let i = 0; i < shown.length; i++) {
    const a = shown[i];
    for (let j = i + 1; j < shown.length; j++) {
      const b = shown[j];
      let dx = a.x - b.x, dy = a.y - b.y;
      const d2 = dx * dx + dy * dy + 0.01;
      if (d2 > range2) continue;
      const d = Math.sqrt(d2), f = phase.repulsion / d2;
      dx /= d; dy /= d;
      a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
    }
  }
};

/* labels in roughly the same row that would overlap are eased apart, mostly up and down */
const nudgeLabelRows = (shown) => {
  if (!phase.labelNudge) return;
  for (let i = 0; i < shown.length; i++) {
    const a = shown[i];
    for (let j = i + 1; j < shown.length; j++) {
      const b = shown[j];
      const A = labelBox(a), B = labelBox(b), dx = (A.x0 + A.x1 - B.x0 - B.x1) / 2, dy = (A.y0 + A.y1 - B.y0 - B.y1) / 2;
      const ox = labelHalfWidth(a) + labelHalfWidth(b) + LABEL.rowGapX - Math.abs(dx), oy = LABEL.rowHeight - Math.abs(dy);
      if (ox <= 0 || oy <= 0) continue;
      const sy = Math.sign(dy) || 1, sx = Math.sign(dx) || 1, f = Math.min(oy, ox) * phase.labelNudge;
      a.vy += sy * f; b.vy -= sy * f;
      a.vx += sx * f * LABEL.rowSideways; b.vx -= sx * f * LABEL.rowSideways;
    }
  }
};

/* where two label boxes overlap, or a label overlaps another node's shape, the two nodes are pushed apart along the shorter overlap */
const shapeBox = (o) => ({ x0: o.x - LABEL.shapeRadius, x1: o.x + LABEL.shapeRadius, y0: o.y - LABEL.shapeRadius, y1: o.y + LABEL.shapeRadius });
const separateLabels = (shown) => {
  if (!F.labelSeparation) return;
  const pushApart = (a, b, A, B) => {
    const ox = Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0) + LABEL.boxPadX, oy = Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0) + LABEL.boxPadY;
    if (ox <= 0 || oy <= 0) return;
    if (oy < ox) { const s = Math.sign(A.y0 + A.y1 - (B.y0 + B.y1)) || 1, f = oy * F.labelSeparation; a.vy += s * f; b.vy -= s * f; }
    else { const s = Math.sign(A.x0 + A.x1 - (B.x0 + B.x1)) || 1, f = ox * F.labelSeparation; a.vx += s * f; b.vx -= s * f; }
  };
  for (let i = 0; i < shown.length; i++) {
    const a = shown[i], A = labelBox(a);
    for (let j = i + 1; j < shown.length; j++) {
      const b = shown[j], B = labelBox(b);
      pushApart(a, b, A, B);
      pushApart(a, b, A, shapeBox(b));
      pushApart(a, b, shapeBox(a), B);
    }
  }
};

/* threads push nodes and labels off themselves (and give way a little), so lines don't run through names.
   A node moving across a thread (or dragged over it) isn't held back: it passes over, and is pushed clear on the far side.
   A node's own threads to its children are pushed off its label too; only the child moves */
const pushOffThreads = (shown, shownThreads) => {
  for (const t of shownThreads) {
    for (const o of shown) {
      if (o === t.to) continue;
      const own = o === t.from;
      if (!own) {
        const q = awayFromThread(o.x, o.y, t);
        /* heading across: let it pass. Only once the map is settled: during the first layout everything moves fast */
        if (o === dragged || (phase === S.settled && o.vx * q.dx + o.vy * q.dy < -F.passSpeed)) continue;
      }
      const points = labelPoints(o);
      for (const [px, py, reach, share = 1] of own ? points : [[o.x, o.y, F.nodeClearance], ...points]) {
        const q = awayFromThread(px, py, t);
        if (q.d >= reach) continue;
        const f = F.threadPush * (reach - q.d) / reach * share;
        if (own) { t.to.vx -= q.dx * f; t.to.vy -= q.dy * f; }
        else { o.vx += q.dx * f; o.vy += q.dy * f; shoveThread(t, q.t, q.dx, q.dy, f * 0.5); }
      }
    }
  }
};

/* threads leaving one node fan out to at least minFanAngle apart, so none folds back onto another.
   Only the child ends swing (round the node); the node and its parents stay put */
const fanOutThreads = (shown) => {
  if (!F.fanStrength) return;
  for (const o of shown) {
    const ends = threadsAt[o.id].map((i) => threads[i]).filter(isThreadShown).map((t) => {
      const other = t.from === o ? t.to : t.from;
      return { node: other, isChild: t.from === o, angle: Math.atan2(other.y - o.y, other.x - o.x) };
    });
    for (let i = 0; i < ends.length; i++) for (let j = i + 1; j < ends.length; j++) {
      const A = ends[i], C = ends[j];
      let d = A.angle - C.angle;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      const ad = Math.abs(d);
      if (ad >= F.minFanAngle) continue;
      const f = F.fanStrength * (F.minFanAngle - ad) / F.minFanAngle, s = Math.sign(d) || 1;
      for (const [end, side] of [[A, s], [C, -s]]) {
        if (!end.isChild || end.node === dragged) continue;
        end.node.vx += -Math.sin(end.angle) * f * side;
        end.node.vy += Math.cos(end.angle) * f * side;
      }
    }
  }
};

/* labels sit below their node, so a node right above its parent has the thread to it running up through its own name.
   Such a topic or project swings sideways round its parent, harder the closer the thread runs to its label, and easing off
   to nothing as the label clears (a push that switched straight off would leave the node rocking back and forth).
   Themes are left alone */
const clearOwnThread = (shown) => {
  if (!F.ownThreadSwing) return;
  for (const o of shown) {
    const parent =
      o.kind === "project" ? o.parents.find((t) => isShown(t) && expanded.has(t.id))
      : o.kind === "topic" ? o.parents.find((p) => expanded.has(p.id))
      : null;
    if (!parent || o === dragged) continue;
    const thread = { from: parent, to: o };
    const nearest = Math.min(...labelPoints(o).map(([px, py]) => awayFromThread(px, py, thread).d));
    if (nearest >= F.labelClearance) continue;
    const f = F.ownThreadSwing * (F.labelClearance - nearest) / F.labelClearance;
    const rx = o.x - parent.x, ry = o.y - parent.y, r = Math.hypot(rx, ry) || 1, side = Math.sign(rx) || 1;
    o.vx += -ry / r * f * side;
    o.vy += rx / r * f * side;
  }
};

/* where two threads cross, each thread's child end is pushed back to the side its parent end is on,
   harder the lighter it is: a project dragged across a theme's thread goes back, rather than shoving the theme.
   While a node is being dragged, its threads are left out, so nothing gets towed along; they uncross once it's let go */
const uncrossThreads = (shownThreads) => {
  if (!F.uncross) return;
  if (dragged) shownThreads = shownThreads.filter((t) => t.from !== dragged && t.to !== dragged);
  const side = (t, x, y) => (t.to.x - t.from.x) * (y - t.from.y) - (t.to.y - t.from.y) * (x - t.from.x);
  for (let i = 0; i < shownThreads.length; i++) for (let j = i + 1; j < shownThreads.length; j++) {
    const a = shownThreads[i], b = shownThreads[j];
    if (shareNode(a, b)) continue;
    const a1 = side(b, a.from.x, a.from.y), a2 = side(b, a.to.x, a.to.y), b1 = side(a, b.from.x, b.from.y), b2 = side(a, b.to.x, b.to.y);
    if (a1 * a2 >= 0 || b1 * b2 >= 0) continue;
    for (const [t, other, s0] of [[a, b, a1], [b, a, b1]]) {
      const nx = -(other.to.y - other.from.y), ny = other.to.x - other.from.x, n = Math.hypot(nx, ny) || 1, s = Math.sign(s0);
      const k = F.uncross * 2 / t.to.mass;
      t.to.vx += nx / n * s * k; t.to.vy += ny / n * s * k;
    }
  }
};

/* two threads without a shared node push apart where one's middle comes close to the other, so they don't run together */
const spaceThreads = (shownThreads) => {
  if (!F.threadSpacing) return;
  for (let i = 0; i < shownThreads.length; i++) for (let j = 0; j < shownThreads.length; j++) {
    if (i === j) continue;
    const a = shownThreads[i], b = shownThreads[j];
    if (shareNode(a, b)) continue;
    const q = awayFromThread((a.from.x + a.to.x) / 2, (a.from.y + a.to.y) / 2, b);
    if (q.d >= F.threadSpacing) continue;
    const f = F.threadPush * 0.5 * (F.threadSpacing - q.d) / F.threadSpacing;
    a.from.vx += q.dx * f * 0.5; a.from.vy += q.dy * f * 0.5; a.to.vx += q.dx * f * 0.5; a.to.vy += q.dy * f * 0.5;
    shoveThread(b, q.t, q.dx, q.dy, f);
  }
};

/* each theme owns a slice of the circle round the centre, reaching halfway to its neighbours.
   An open theme's own topics (and their projects) are kept inside it, so neighbouring themes' threads can't cross.
   Shared topics and their projects are exempt: they belong between slices */
const keepInSlices = () => {
  if (!F.sliceStrength || themes.length < 2) return;
  const TAU = 2 * Math.PI, positive = (x) => ((x % TAU) + TAU) % TAU, wrap = (x) => x - TAU * Math.round(x / TAU);
  const slices = themes.map((theme) => ({ theme, angle: Math.atan2(theme.y - centre.y, theme.x - centre.x) })).sort((p, q) => p.angle - q.angle);
  const n = slices.length;
  slices.forEach((s, i) => {
    const next = slices[(i + 1) % n], prev = slices[(i - 1 + n) % n];
    s.hi = Math.max(F.sliceMin, Math.min(positive(next.angle - s.angle) / 2 - F.sliceMargin, F.sliceMax));
    s.lo = Math.max(F.sliceMin, Math.min(positive(s.angle - prev.angle) / 2 - F.sliceMargin, F.sliceMax));
  });
  for (const s of slices) {
    if (!expanded.has(s.theme.id)) continue;
    for (const o of s.theme.children.flatMap((topic) => [topic, ...topic.children])) {
      const shared = o.kind === "project" ? o.parents.length > 1 || o.home.parents.length > 1 : o.parents.length > 1;
      if (o === dragged || shared) continue;
      const rx = o.x - centre.x, ry = o.y - centre.y, r = Math.hypot(rx, ry) || 1, d = wrap(Math.atan2(ry, rx) - s.angle);
      const over = d > s.hi ? s.hi - d : d < -s.lo ? -s.lo - d : 0;
      if (!over) continue;
      const f = F.sliceStrength * over * r;
      o.vx += -ry / r * f; o.vy += rx / r * f;
    }
  }
};

/* nodes outside the frame are pushed back in, harder the further out they are */
const keepInFrame = (shown) => {
  if (!F.frameStrength) return;
  for (const o of shown) {
    if (o === dragged) continue;
    const ox = Math.abs(o.x - centre.x) - F.frameHalfWidth, oy = Math.abs(o.y - centre.y) - F.frameHalfHeight;
    if (ox > 0) o.vx -= Math.sign(o.x - centre.x) * ox * F.frameStrength;
    if (oy > 0) o.vy -= Math.sign(o.y - centre.y) * oy * F.frameStrength;
  }
};

/* threads are springs, pulling their ends towards the thread's length */
const pullThreads = () => {
  for (const t of threads) {
    if (!isThreadShown(t)) continue;
    const startLength = t.kind === "project" ? S.start.projectThreadLength : S.start.topicThreadLength;
    const length = (t.length || startLength) * (t.kind === "theme" ? phase.themeThreadScale : phase.topicThreadScale);
    let dx = t.to.x - t.from.x, dy = t.to.y - t.from.y;
    const d = Math.hypot(dx, dy) || 1, f = (d - length) * phase.threadStiffness;
    dx /= d; dy /= d;
    t.from.vx += dx * f; t.from.vy += dy * f; t.to.vx -= dx * f; t.to.vy -= dy * f;
  }
};

/* damp, cap the speed, move, and keep inside the map. Returns the movement, to tell when to sleep */
const moveNodes = (shown) => {
  let energy = 0;
  for (const o of shown) {
    if (o === dragged || o.fixed) { o.vx = o.vy = 0; continue; }
    o.vx *= phase.damping; o.vy *= phase.damping;
    const speed = Math.hypot(o.vx, o.vy);
    if (speed > phase.maxSpeed) { o.vx *= phase.maxSpeed / speed; o.vy *= phase.maxSpeed / speed; }
    o.x += o.vx; o.y += o.vy;
    if (bounds) {
      const halfWidth = Math.min(o.name.length * S.bounds.charWidth + S.bounds.keepInX, (bounds.x1 - bounds.x0) / 2); // a label wider than the box stays centred
      o.x = Math.max(bounds.x0 + halfWidth, Math.min(bounds.x1 - halfWidth, o.x));
      o.y = Math.max(bounds.y0 + S.bounds.keepInTop, Math.min(bounds.y1 - S.bounds.keepInBottom, o.y));
    }
    energy += o.vx * o.vx + o.vy * o.vy;
  }
  return energy;
};

/* each thread's midpoint trails behind its ends, which bends the thread as things move. Adds its movement to the total */
const trailBends = (energy) => {
  for (const t of threads) {
    const tx = (t.from.x + t.to.x) / 2, ty = (t.from.y + t.to.y) / 2, b = t.bend;
    b.vx = (b.vx + (tx - b.x) * S.bend.follow) * S.bend.damping;
    b.vy = (b.vy + (ty - b.y) * S.bend.follow) * S.bend.damping;
    b.x += b.vx; b.y += b.vy;
    energy += b.vx * b.vx + b.vy * b.vy;
  }
  return energy;
};

const step = () => {
  const shown = nodes.filter(isShown);
  const shownThreads = F.threadPush > 0 ? threads.filter(isThreadShown) : [];
  pushFromResetButton(shown);
  repelNodes(shown);
  nudgeLabelRows(shown);
  separateLabels(shown);
  pushOffThreads(shown, shownThreads);
  fanOutThreads(shown);
  clearOwnThread(shown);
  uncrossThreads(shownThreads);
  spaceThreads(shownThreads);
  keepInSlices();
  keepInFrame(shown);
  pullThreads();
  return trailBends(moveNodes(shown));
};
const stopAll = () => { nodes.forEach((o) => { o.vx = o.vy = 0; }); threads.forEach(straightenThread); };

/* ---------------------------------------------------------------------------
   5. First layout
   Themes go evenly round the centre and stay put while each theme's topics
   (and their projects) are placed on their own. Then everything settles
   together under the looser "settled" forces, and the map's edges are set
   from where everything rests.
   --------------------------------------------------------------------------- */
const fanOut = (count, j, spread) => (j - (count - 1) / 2) * spread;

{
  /* each theme's share of the circle: equal, or weighted by how much hangs off it */
  const size = (theme) => new Set(theme.children.flatMap((t) => [t, ...t.children])).size || 1;
  const shares = themes.map((t) => 1 - S.start.roomForTopics + S.start.roomForTopics * size(t));
  const total = shares.reduce((a, b) => a + b, 0);
  let before = 0;
  themes.forEach((theme, i) => {
    /* centred on its share; the first theme at the top */
    const a = S.start.firstThemeAngle * Math.PI / 180 + (before + shares[i] / 2 - shares[0] / 2) * 2 * Math.PI / total;
    before += shares[i];
    theme.x = Math.cos(a) * S.start.themeRadius.x;
    theme.y = Math.sin(a) * S.start.themeRadius.y;
  });
}
threads.forEach((t) => { if (t.kind === "theme") t.length = Math.hypot(t.to.x - t.from.x, t.to.y - t.from.y); });
nodes.forEach((o) => (o.fixed = o.kind === "centre" || o.kind === "theme"));

themes.forEach((theme) => {
  if (!theme.children.length) return;
  const a0 = Math.atan2(theme.y, theme.x), own = theme.children.filter((t) => t.parents.length === 1);
  own.forEach((topic, j) => {
    const a = a0 + fanOut(own.length, j, S.start.topicSpread);
    topic.x = theme.x + Math.cos(a) * S.start.topicRadius.x;
    topic.y = theme.y + Math.sin(a) * S.start.topicRadius.y;
    topic.vx = topic.vy = 0;
  });
  theme.children.forEach((topic) => {
    if (topic.parents.length < 2) return;
    topic.x = topic.parents.reduce((s, p) => s + p.x, 0) / topic.parents.length * S.start.sharedTopicReach;
    topic.y = topic.parents.reduce((s, p) => s + p.y, 0) / topic.parents.length * S.start.sharedTopicReach;
    topic.vx = topic.vy = 0;
  });
  theme.children.forEach((topic) => topic.children.forEach((project, j) => {
    const a = Math.atan2(topic.y, topic.x) + fanOut(topic.children.length, j, S.start.projectSpread);
    project.x = topic.x + Math.cos(a) * S.start.projectRadius.x;
    project.y = topic.y + Math.sin(a) * S.start.projectRadius.y;
    project.vx = project.vy = 0;
  }));
  const withProjects = theme.children.filter((t) => t.children.length);
  expanded.add(theme.id); withProjects.forEach((t) => expanded.add(t.id));
  for (let i = 0; i < S.layoutSteps.perTheme; i++) step();
  expanded.delete(theme.id); withProjects.forEach((t) => expanded.delete(t.id));
  theme.children.forEach((topic) => { rememberOffsets(topic); rememberProjectOffsets(topic); });
});
threads.forEach((t) => { if (t.kind !== "theme") { const o = t.to.offset[t.from.id]; t.length = Math.hypot(o.x, o.y); } });
nodes.forEach((o) => (o.fixed = false));
stopAll();

phase = S.settled;
{
  const openThemes = themes.filter((t) => t.children.length), withProjects = nodes.filter((o) => o.kind === "topic" && o.children.length);
  openThemes.forEach((theme) => { theme.children.forEach((topic) => placeTopicAt(topic, theme)); expanded.add(theme.id); });
  withProjects.forEach((t) => expanded.add(t.id));
  for (let i = 0; i < S.layoutSteps.together; i++) step();
  openThemes.forEach((theme) => { theme.children.forEach((topic) => { rememberOffsets(topic); rememberProjectOffsets(topic); }); expanded.delete(theme.id); });
  withProjects.forEach((t) => expanded.delete(t.id));
  stopAll();
}

/* the map's edges: round everything where it rests, with room for labels */
{
  const restingAt = (o) =>
    o.kind === "topic" ? [o.home.x + o.offset[o.home.id].x, o.home.y + o.offset[o.home.id].y]
    : o.kind === "project" ? (([x, y]) => [x + o.offset[o.home.id].x, y + o.offset[o.home.id].y])(restingAt(o.home))
    : [o.x, o.y];
  bounds = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
  nodes.forEach((o) => {
    const [x, y] = restingAt(o), halfWidth = o.name.length * S.bounds.charWidth + S.bounds.padX;
    bounds.x0 = Math.min(bounds.x0, x - halfWidth); bounds.x1 = Math.max(bounds.x1, x + halfWidth);
    bounds.y0 = Math.min(bounds.y0, y - S.bounds.padTop); bounds.y1 = Math.max(bounds.y1, y + S.bounds.padBottom);
  });
}
nodes.forEach((o, i) => (o.phase = i * S.motion.phaseStep));

/* ---------------------------------------------------------------------------
   6. Drawing
   --------------------------------------------------------------------------- */
const svg = document.getElementById("g"), threadLayer = document.getElementById("edges"), nodeLayer = document.getElementById("nodes");
/* the box: the map is drawn at one size (a map unit to a pixel) whatever the window, centred where the first layout
   centred it. The view, the edges nodes are kept inside, and the frame all follow the box's size, so a narrower window
   gives a smaller box with the same-sized nodes, more tightly packed. It's refitted whenever the box changes size */
const mapMiddle = { x: (bounds.x0 + bounds.x1) / 2, y: (bounds.y0 + bounds.y1) / 2 };
const fitToBox = () => {
  const w = svg.clientWidth, h = svg.clientHeight;
  if (!w || !h) return;
  bounds = { x0: mapMiddle.x - w / 2, x1: mapMiddle.x + w / 2, y0: mapMiddle.y - h / 2, y1: mapMiddle.y + h / 2 };
  F.frameHalfWidth = Math.max(40, w / 2 - S.box.edgeX);
  F.frameHalfHeight = Math.max(40, h / 2 - S.box.edgeY);
  svg.setAttribute("viewBox", `${bounds.x0.toFixed(0)} ${bounds.y0.toFixed(0)} ${w} ${h}`);
};
fitToBox();
/* to start with, themes that would sit outside the frame are brought in towards the centre (their topics and projects
   follow, as they're placed relative to them); the physics settles the rest */
for (const theme of themes) {
  const rx = theme.x - centre.x, ry = theme.y - centre.y;
  const k = Math.min(1, F.frameHalfWidth / (Math.abs(rx) || 1), F.frameHalfHeight / (Math.abs(ry) || 1));
  if (k < 1) { theme.x = centre.x + rx * k; theme.y = centre.y + ry * k; }
}
threads.forEach((t) => { if (t.kind === "theme") t.length = Math.min(t.length, Math.hypot(t.to.x - t.from.x, t.to.y - t.from.y)); straightenThread(t); });
if ("ResizeObserver" in window) new ResizeObserver(() => { fitToBox(); wake(); }).observe(svg);
svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
{
  const names = themes.map((t) => t.name.toLowerCase());
  const list = names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names.join("");
  svg.setAttribute("aria-label", `Map of interests. ${S.centreName} at the centre, linked to ${list}. Select a theme to show its topics`);
}

/* shapes: the centre a star, themes circles, topics squares, projects triangles; all outlines */
const starPath = (points, r) => {
  let p = "";
  for (let i = 0; i < 2 * points; i++) {
    const a = i * Math.PI / points - Math.PI / 2, q = i % 2 ? r * S.shapes.starInner : r;
    p += (i ? "L" : "M") + (q * Math.cos(a)).toFixed(1) + " " + (q * Math.sin(a)).toFixed(1);
  }
  return p + "Z";
};
const shapeOf = (o) => {
  const sh = S.shapes, q = sh.topicHalfSide, b = sh.projectHalfBase;
  if (o.kind === "centre") return `<path class="sh" d="${starPath(sh.starPoints, sh.starRadius)}"/>`;
  if (o.kind === "theme") return `<circle class="sh" r="${sh.themeRadius}"/>`;
  if (o.kind === "topic") return `<rect class="sh" x="${-q}" y="${-q}" width="${2 * q}" height="${2 * q}"/>`;
  return `<path class="sh" d="M0 ${-b * 1.1}L${b} ${b * 0.67}L${-b} ${b * 0.67}Z"/>`;
};

/* image pop-outs: any theme, topic or project in content.js with an image gets one, keyed "map-<node id>",
   placed in the intro's margin (<aside id="map-figures">). The centre shows the portrait ("pop-me") */
const imageOf = {};
SITE.themes.forEach((theme) => {
  if (theme.image) imageOf[theme.name] = theme.image;
  theme.topics.forEach((t) => { if (t.image) imageOf[t.name] = t.image; });
});
SITE.projects.forEach((project) => { if (project.image) imageOf[project.shortTitle || project.title] = project.image; });
const popoutKey = (o) => (o.kind === "centre" ? "me" : imageOf[o.name] ? "map-" + o.id : null);
document.getElementById("map-figures")?.insertAdjacentHTML("beforeend",
  nodes.filter((o) => o.kind !== "centre" && imageOf[o.name]).map((o) => imagePopoutHtml("map-" + o.id, imageOf[o.name])).join(""));

/* what a click on the node will do, for screen readers */
const ariaLabel = (o) => {
  const children = o.kind === "theme" ? "topics" : "projects";
  if (o.id !== spotlitId) return opensOnto(o).length && !opened.has(o.id) ? `${o.name}: spotlight and show ${children}` : `${o.name}: spotlight`;
  if (opensOnto(o).length) return `${o.name}: hide ${children}`;
  if (o.kind === "project" && o.page) return `${o.name}: go to project`; // Enter again goes to its page
  return `${o.name}: leave spotlight`;
};
threadLayer.innerHTML = threads.map((t, i) => `<path class="e t-${t.kind}" id="thread-${i}"/>`).join("");
nodeLayer.innerHTML = nodes.map((o) => {
  const opens = opensOnto(o).length > 0, key = popoutKey(o);
  return `<g class="n k-${o.kind}${opens ? " has" : ""}${o.page ? " link" : ""}${o.parents.length > 1 ? " shared" : ""}" data-id="${o.id}"` +
    `${key ? ` data-pop="${key}"` : ""} tabindex="0" role="button" aria-label="${escapeHtml(ariaLabel(o))}"${opens ? ' aria-expanded="false"' : ""}>` +
    `<rect class="hit"/><g class="rot"><g class="sz">${shapeOf(o)}</g></g>` +
    `<rect class="lbg" y="${LABEL.offsetY + LABEL.top}" height="${LABEL.bottom - LABEL.top}" width="0"/>` +
    `<text class="lb" y="${LABEL.offsetY}">${escapeHtml(o.name)}</text>` +
    `<line class="ul" y1="${LABEL.offsetY + 4}" y2="${LABEL.offsetY + 4}"/></g>`;
}).join("");
const threadEls = threads.map((_, i) => document.getElementById("thread-" + i));
const nodeEls = nodes.map((o) => {
  const g = nodeLayer.querySelector(`[data-id="${o.id}"]`);
  return { g, tilt: g.querySelector(".rot"), label: g.querySelector(".lb"), backing: g.querySelector(".lbg"), underline: g.querySelector(".ul"), hit: g.querySelector(".hit") };
});
/* the invisible hover area round a node's shape and label. While hovered it is a little larger, and stretches back
   to cover where the node was when the hover began (hoverAnchor), however far the node has moved since */
let hoverAnchor = null;
const sizeHitArea = (o) => {
  const el = nodeEls[nodes.indexOf(o)], hovered = o === underPointer, reach = hovered ? S.hover.grownReach : S.hover.reach;
  const halfWidth = Math.max(LABEL.shapeRadius, (o.labelWidth || o.name.length * 2 * LABEL.charWidth) / 2 + LABEL.backingPadX) + reach;
  const top = -LABEL.shapeRadius - reach, bottom = LABEL.offsetY + LABEL.bottom + reach;
  const ax = hovered && hoverAnchor ? hoverAnchor.x - o.x : 0, ay = hovered && hoverAnchor ? hoverAnchor.y - o.y : 0;
  const x0 = Math.min(-halfWidth, ax - halfWidth), x1 = Math.max(halfWidth, ax + halfWidth);
  const y0 = Math.min(top, ay + top), y1 = Math.max(bottom, ay + bottom);
  el.hit.setAttribute("x", x0.toFixed(1)); el.hit.setAttribute("width", (x1 - x0).toFixed(1));
  el.hit.setAttribute("y", y0.toFixed(1)); el.hit.setAttribute("height", (y1 - y0).toFixed(1));
};
const setUnderPointer = (o) => {
  if (underPointer === o) return;
  const was = underPointer;
  underPointer = o;
  hoverAnchor = o ? { x: o.x, y: o.y } : null;
  if (was) sizeHitArea(was);
  if (o) sizeHitArea(o);
  reveal(); refresh(); wake();
};
nodes.forEach(sizeHitArea);

/* motion that's only drawn, not simulated: every node drifts gently, and the map loads mid-wiggle, shaking down to rest */
const M = S.motion;
let now = performance.now();
const wiggleStart = now;
const wiggle = (o, k) => {
  if (!M.wiggleAmplitude) return 0;
  const t = (now - wiggleStart) / 1000;
  if (t < 0 || t > M.wiggleSeconds) return 0;
  return M.wiggleAmplitude * Math.exp(-t * M.wiggleDecay) * Math.cos(t * M.wiggleFrequency + o.phase * (1 + k * 0.6) + k);
};
const driftX = (o) => M.driftAmplitude * Math.sin(now * M.driftFreqX * M.driftSpeed + o.phase) + wiggle(o, 0);
const driftY = (o) => M.driftAmplitude * Math.cos(now * M.driftFreqY * M.driftSpeed + o.phase * M.driftPhaseY) + wiggle(o, 1);

const render = () => {
  threads.forEach((t, i) => {
    const hidden = !isThreadShown(t);
    threadEls[i].classList.toggle("hid", hidden);
    if (hidden) return;
    const ax = t.from.x + driftX(t.from), ay = t.from.y + driftY(t.from), bx = t.to.x + driftX(t.to), by = t.to.y + driftY(t.to);
    /* the control point that puts the curve's middle on the trailing bend point */
    const cx = 2 * t.bend.x - (t.from.x + t.to.x) / 2 + (driftX(t.from) + driftX(t.to)) / 2;
    const cy = 2 * t.bend.y - (t.from.y + t.to.y) / 2 + (driftY(t.from) + driftY(t.to)) / 2;
    threadEls[i].setAttribute("d", `M${ax.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`);
  });
  nodes.forEach((o, i) => {
    const el = nodeEls[i], shown = isShown(o);
    el.g.classList.toggle("hid", !shown);
    /* measure the label once it's drawn; its backing and underline match it */
    if (!o.labelWidth && shown) {
      const w = el.label.getComputedTextLength();
      if (w) {
        o.labelWidth = w;
        el.backing.setAttribute("x", (-w / 2 - LABEL.backingPadX).toFixed(1));
        el.backing.setAttribute("width", (w + 2 * LABEL.backingPadX).toFixed(1));
        el.underline.setAttribute("x1", (-w / 2).toFixed(1));
        el.underline.setAttribute("x2", (w / 2).toFixed(1));
        sizeHitArea(o);
      }
    }
    const tilt = Math.max(-M.maxTilt, Math.min(M.maxTilt, o.vx * M.tiltPerSpeed)) + wiggle(o, 2) * M.wiggleTilt;
    el.g.setAttribute("transform", `translate(${(o.x + driftX(o)).toFixed(1)} ${(o.y + driftY(o)).toFixed(1)})`);
    el.tilt.setAttribute("transform", `rotate(${tilt.toFixed(1)})`);
    if (o === underPointer) sizeHitArea(o); // keep its hover area reaching back to where the hover began
  });
};

/* the simulation runs only while something is moving, and never for long after the last nudge */
let running = false, wokeAt = 0;
const loop = () => {
  const energy = step();
  render();
  const settled = energy < S.restEnergy * nodes.length, tooLong = performance.now() - wokeAt > S.maxAwakeSeconds * 1000;
  if ((settled || tooLong) && !dragged) { running = false; return; }
  requestAnimationFrame(loop);
};
const wake = () => {
  wokeAt = performance.now();
  if (!running) { running = true; requestAnimationFrame(loop); }
};

/* ---------------------------------------------------------------------------
   7. Interaction
   Every node works the same way (see the words in section 3):
     hover        previews a branch's children, reveals the node's hidden neighbours as ghosts, shows a shared node's
                  threads to all its parents, and opens its image pop-out
     click        spotlights the node, opens it if it's a branch, and opens the way to any parent that wasn't showing
     click again  (on the spotlit node) does the next thing: a branch closes, anything else leaves the spotlight.
                  Closing or leaving this way also unpins it
     click label  on a node that links somewhere (a project with a write-up, a topic with projects), the label is the
                  link: to the project's page, or the projects page filtered to the topic. From the keyboard, Enter
                  on a spotlit project goes to its page
     Clicking empty space, or Escape, leaves the spotlight. The reset button closes everything
   --------------------------------------------------------------------------- */

/* show or hide a theme's topics, or a topic's projects. Children reappear where they were last seen */
const setExpanded = (o, on) => {
  if (!opensOnto(o).length || expanded.has(o.id) === on) return;
  if (o.kind === "topic") {
    if (on) {
      o.children.forEach((p) => {
        if (isShown(p)) return;
        p.x = o.x + p.offset[o.id].x; p.y = o.y + p.offset[o.id].y; p.vx = p.vy = 0;
      });
      threads.forEach((t) => { if (t.from === o && t.kind === "project") straightenThread(t); });
      expanded.add(o.id);
    } else {
      rememberProjectOffsets(o);
      expanded.delete(o.id);
    }
  } else if (on) {
    o.children.forEach((topic) => { if (isShown(topic)) return; placeTopicAt(topic, o); topic.vx = topic.vy = 0; });
    threads.forEach((t) => { if (t.kind === "project" && o.children.includes(t.from)) straightenThread(t); });
    threads.forEach((t) => { if (t.from === o && t.kind === "topic") straightenThread(t); });
    expanded.add(o.id);
  } else {
    o.children.forEach((topic) => { rememberOffsets(topic); if (expanded.has(topic.id)) rememberProjectOffsets(topic); });
    expanded.delete(o.id);
  }
  const g = nodeEls[nodes.indexOf(o)].g;
  g.setAttribute("aria-expanded", on);
  g.setAttribute("aria-label", ariaLabel(o));
};

/* each neighbour of a node: its parents and its children */
const neighboursOf = (o) => threadsAt[o.id].map((i) => (threads[i].from === o ? threads[i].to : threads[i].from));

/* bring in, as ghosts, the hovered and spotlit nodes' neighbours that aren't showing; send back the ones no longer
   needed. They come and go where they were last seen relative to their parent, like any child */
const reveal = () => {
  const want = new Set();
  [spotlitId && nodeById[spotlitId], underPointer].forEach((o) => { if (o) neighboursOf(o).forEach((n) => want.add(n.id)); });
  revealed.forEach((id) => {
    if (want.has(id)) return;
    revealed.delete(id);
    const n = nodeById[id];
    if (!isShown(n)) rememberOffsets(n);
  });
  /* parents first, so a revealed project's topic is in place before the project */
  [...want].map((id) => nodeById[id]).sort((a, b) => a.mass - b.mass).reverse().forEach((n) => {
    if (isShown(n)) return;
    const anchor = n.parents.find(isShown) || n.home;
    if (n.kind === "topic") placeTopicAt(n, anchor);
    else { n.x = anchor.x + n.offset[anchor.id].x; n.y = anchor.y + n.offset[anchor.id].y; }
    n.vx = n.vy = 0;
    revealed.add(n.id);
    threadsAt[n.id].forEach((i) => straightenThread(threads[i]));
  });
};

/* spotlight a node (or none): it and all its threads and neighbours are lit, the rest of the map dims */
const spotlight = (id) => {
  const was = spotlitId;
  spotlitId = id;
  reveal();
  [was, id].forEach((x) => { if (x) nodeEls[nodes.indexOf(nodeById[x])].g.setAttribute("aria-label", ariaLabel(nodeById[x])); });
  const lit = new Set(), litThreads = new Set();
  if (id) {
    lit.add(id);
    threadsAt[id].forEach((i) => {
      const t = threads[i];
      if (!isThreadShown(t)) return;
      litThreads.add(i); lit.add(t.from.id); lit.add(t.to.id);
    });
  }
  svg.classList.toggle("focus", !!id);
  nodes.forEach((o, i) => { nodeEls[i].g.classList.toggle("on", lit.has(o.id)); nodeEls[i].g.classList.toggle("sel", o.id === id); });
  threadEls.forEach((el, i) => el.classList.toggle("on", litThreads.has(i)));
  refresh();
  wake();
};

/* bring what's open, and what's faint, in line with the opened and hovered state */
const refresh = () => {
  nodes.forEach((o, i) => {
    if (o.kind !== "theme" && o.kind !== "topic") return;
    if (o.children.length) setExpanded(o, opened.has(o.id) || hoveredTheme === o || hoveredTopic === o);
    nodeEls[i].g.classList.toggle("open", opened.has(o.id));
  });
  /* anything only previewed (no parent open) is drawn faint */
  const faint = (topic) => !topic.parents.some((p) => opened.has(p.id));
  const faintProject = (p) => !p.parents.some((t) => isShown(t) && opened.has(t.id) && !faint(t));
  /* faint nodes are only a preview: they can't be hovered, clicked, dragged or tabbed to (see .n.ghost in styles.css) */
  nodes.forEach((o, i) => {
    if (o.kind !== "topic" && o.kind !== "project") return;
    const g = nodeEls[i].g, ghost = o.kind === "project" ? faintProject(o) : faint(o);
    g.classList.toggle("ghost", ghost);
    g.setAttribute("tabindex", ghost ? "-1" : "0");
    if (ghost) g.setAttribute("aria-hidden", "true"); else g.removeAttribute("aria-hidden");
  });
  {
    const was = resetButton.classList.contains("on"), on = opened.size + pinned.size > 0 || (!!spotlitId && nodeById[spotlitId].kind !== "centre");
    resetButton.classList.toggle("on", on);
    if (on !== was) measureResetButton();
  }
  threads.forEach((t, i) => {
    const lit = (t.to.id === spotlitId || pinned.has(t.to.id)) && !revealed.has(t.from.id);
    if (t.kind === "topic") threadEls[i].classList.toggle("ghost", !opened.has(t.from.id) && !lit);
    else if (t.kind === "project") threadEls[i].classList.toggle("ghost", (faint(t.from) || !opened.has(t.from.id)) && !lit);
  });
  render();
};

/* screen point -> map point */
const toMapPoint = (cx, cy) => {
  const m = svg.getScreenCTM();
  if (!m) return [0, 0];
  const p = new DOMPoint(cx, cy).matrixTransform(m.inverse());
  return [p.x, p.y];
};

/* reset: shown while anything is open or spotlit; closes everything and leaves the spotlight. Nothing moves */
const resetButton = document.getElementById("mapreset");
resetButton.addEventListener("click", () => {
  opened.clear(); pinned.clear();
  hoveredTheme = hoveredTopic = hoveredShared = null;
  spotlight(null);
});
/* while it shows, the button is an obstacle in the map: its centre, and a reach of its half-width plus some */
const measureResetButton = () => {
  const r = resetButton.getBoundingClientRect();
  if (!resetButton.classList.contains("on") || !svg.getScreenCTM() || !r.width) { resetObstacle = null; return; }
  const [x, y] = toMapPoint(r.left + r.width / 2, r.top + r.height / 2), [x2] = toMapPoint(r.right, r.top);
  resetObstacle = { x, y, r: x2 - x + F.resetButtonReach };
  wake();
};
addEventListener("resize", () => { if (resetObstacle) measureResetButton(); });

/* hover (mouse only): preview children, show a shared node's threads, and open the node's image pop-out */
nodeLayer.addEventListener("pointerover", (ev) => {
  if (ev.pointerType !== "mouse") return;
  const g = ev.target.closest(".n");
  if (!g) return;
  if (g.dataset.pop) setPopout(g.dataset.pop, true, g);
  const o = nodeById[g.dataset.id];
  setUnderPointer(o);
  if ((o.kind === "topic" || o.kind === "project") && o.parents.length > 1 && hoveredShared !== o) { hoveredShared = o; render(); wake(); }
  const theme = hoverThemeFor(o), topic = hoverTopicFor(o);
  if ((theme && hoveredTheme !== theme) || topic !== hoveredTopic) {
    if (theme) hoveredTheme = theme;
    hoveredTopic = topic;
    refresh();
  }
});
nodeLayer.addEventListener("pointerout", (ev) => {
  if (ev.pointerType !== "mouse") return;
  const to = ev.relatedTarget?.closest ? ev.relatedTarget.closest(".n") : null;
  const from = ev.target.closest(".n");
  if (from && to !== from && underPointer && from.dataset.id === underPointer.id) setUnderPointer(null);
  if (from && from.dataset.pop && to !== from) setPopout(from.dataset.pop, false);
  if (hoveredShared && from && from.dataset.id === hoveredShared.id && to !== from) { hoveredShared = null; render(); wake(); }
  /* moving within the same theme's preview keeps it open */
  if (to && hoveredTheme && hoverThemeFor(nodeById[to.dataset.id]) === hoveredTheme) return;
  if (dragged) return;
  hoveredTheme = hoveredTopic = null;
  refresh();
});
nodeLayer.querySelectorAll("[data-pop]").forEach((el) => {
  const key = el.dataset.pop;
  el.addEventListener("focus", () => { if (el.matches(":focus-visible")) setPopout(key, true, el); });
  el.addEventListener("blur", () => setPopout(key, false));
});

/* click (or Enter): the first click spotlights a node (and opens a branch); clicking the spotlit node again does
   the next thing: a branch closes, a project with a write-up goes to its page, anything else leaves the spotlight */
/* whether a node would show without the reveal */
const shownAnyway = (n) => {
  const saved = [...revealed];
  revealed.clear();
  const shown = isShown(n);
  saved.forEach((id) => revealed.add(id));
  return shown;
};
/* open the branches a hidden node hangs from (its home, if none of its parents is showing), so it shows */
const openWayTo = (n) => {
  if (shownAnyway(n)) return false;
  const parent = n.parents.find(shownAnyway) || n.home;
  if (!shownAnyway(parent)) openWayTo(parent);
  opened.add(parent.id);
  return true;
};

const activate = (o, fromKeyboard = false) => {
  const branch = opensOnto(o).length > 0;
  if (spotlitId !== o.id) {
    let opening = branch && !opened.has(o.id);
    if (branch) opened.add(o.id);
    /* its children show because it opens; its parents may need the way opened to them */
    o.parents.forEach((n) => { if (openWayTo(n)) opening = true; });
    if (o.parents.length > 1) pinned.add(o.id);
    refresh();
    spotlight(o.id);
    if (opening) wake();
    return;
  }
  if (fromKeyboard && o.kind === "project" && o.page) { location.href = o.page; return; }
  pinned.delete(o.id);
  if (branch) {
    opened.delete(o.id);
    if (hoveredTheme === o) hoveredTheme = null;
    if (hoveredTopic === o) hoveredTopic = null;
    refresh();
    wake();
  }
  spotlight(null);
};

/* press, drag and release. A press that doesn't move is a click (and on touch, toggles the node's pop-out). On a node that
   links somewhere (a project with a page, a topic with projects), a click on its label follows the link instead */
let press = null;
svg.addEventListener("pointerdown", (ev) => {
  const g = ev.target.closest(".n");
  if (!g) { spotlight(null); return; }
  const o = nodeById[g.dataset.id], [mx, my] = toMapPoint(ev.clientX, ev.clientY);
  press = { x: ev.clientX, y: ev.clientY, moved: false, node: o, dx: o.x - mx, dy: o.y - my, onLabel: !!(o.page && ev.target.closest(".lb,.lbg")) };
  try { svg.setPointerCapture(ev.pointerId); } catch (_) {}
});
svg.addEventListener("pointermove", (ev) => {
  if (!press) return;
  if (Math.hypot(ev.clientX - press.x, ev.clientY - press.y) > M.dragThreshold) press.moved = true;
  if (!press.moved) return;
  dragged = press.node;
  svg.classList.add("dragging");
  const [mx, my] = toMapPoint(ev.clientX, ev.clientY), nx = mx + press.dx, ny = my + press.dy;
  dragged.vx = nx - dragged.x; dragged.vy = ny - dragged.y;
  dragged.x = nx; dragged.y = ny;
  wake();
});
const release = (ev) => {
  if (!press) return;
  if (!press.moved && press.onLabel) { location.href = press.node.page; press = null; return; } // the label of a link node is the link
  if (!press.moved) {
    const el = nodeEls[nodes.indexOf(press.node)].g, key = el.dataset.pop;
    if (key && ev.pointerType !== "mouse") setPopout(key, !document.getElementById("pop-" + key).classList.contains("on"), el);
    activate(press.node);
  }
  if (dragged) {
    dragged = null;
    svg.classList.remove("dragging");
    wake();
    /* a drag can end away from where it started: close any hover preview the pointer is no longer over */
    const el = ev && ev.pointerType === "mouse" ? document.elementFromPoint(ev.clientX, ev.clientY) : null;
    const g = el?.closest ? el.closest(".n") : null, over = g ? nodeById[g.dataset.id] : null;
    const leftTheme = hoveredTheme && (!over || hoverThemeFor(over) !== hoveredTheme);
    const leftTopic = hoveredTopic && (!over || hoverTopicFor(over) !== hoveredTopic);
    if (leftTheme || leftTopic) {
      if (!over || hoverThemeFor(over) !== hoveredTheme) hoveredTheme = null;
      if (!over || hoverTopicFor(over) !== hoveredTopic) hoveredTopic = null;
      refresh();
    }
  }
  press = null;
};
svg.addEventListener("pointerup", release);
svg.addEventListener("pointercancel", release);
addEventListener("keydown", (ev) => { if (ev.key === "Escape") spotlight(null); });
nodeLayer.addEventListener("keydown", (ev) => {
  const g = ev.target.closest(".n");
  if (g && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); activate(nodeById[g.dataset.id], true); }
});

/* scrolling nudges the map: each scroll pushes the shown nodes along, lighter ones further, balanced by mass
   so the map bends rather than sliding off. They settle wherever the threads let them. Only while on screen */
let lastScrollY = scrollY, onScreen = true;
const nudgeOnScroll = () => {
  const dy = Math.max(-M.maxScrollStep, Math.min(M.maxScrollStep, scrollY - lastScrollY));
  lastScrollY = scrollY;
  if (reducedMotion || !dy || dragged || !onScreen) return;
  const shown = nodes.filter(isShown), avgInverseMass = shown.length / shown.reduce((s, o) => s + o.mass, 0);
  const push = dy * (bounds.x1 - bounds.x0) / (svg.clientWidth || 1) * M.scrollPush;
  shown.forEach((o) => { o.vy += push * (1 / o.mass - avgInverseMass); });
  wake();
};

/* ---------------------------------------------------------------------------
   8. Start
   --------------------------------------------------------------------------- */
render();
/* labels are re-measured once the web fonts arrive */
document.fonts?.ready.then(() => { nodes.forEach((o) => (o.labelWidth = 0)); render(); });
if ("IntersectionObserver" in window) new IntersectionObserver((entries) => { onScreen = entries[0].isIntersecting; }).observe(svg);
/* every frame: follow the scroll, and redraw the drift while the simulation sleeps */
const frame = (t) => {
  now = t;
  nudgeOnScroll();
  if (onScreen && !running && (M.driftAmplitude || M.wiggleAmplitude)) render();
  requestAnimationFrame(frame);
};
requestAnimationFrame(frame);

/* for tools/check-map.py: the overlap check sets window.mapTestHook before the page loads, to get at the map's
   internals. On the live site nothing sets it, so this does nothing */
if (typeof window.mapTestHook === "function") window.mapTestHook({ nodes, threads, step, activate, render, opensOnto, labelBox });
}

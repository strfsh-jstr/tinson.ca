/* ============================================================================
   SITE-WIDE SCRIPT
   Shared helpers, pop-outs, link previews, the Edinburgh clock, the header and
   the contact link, and the layout grid.

   Load order: js/site-data.js (written by Jekyll from _data/ and _projects/) -> js/site.js -> the page's own scripts
   The later files use the shared helpers defined at the top of this file.
   Everything else here sits in its own block so its names stay private.
   ========================================================================== */

/* ---------------------------------------------------------------------------
   1. Shared helpers (used by projects.js and map.js)
   --------------------------------------------------------------------------- */

/** Escape text for safe use inside HTML. */
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A length from the root's CSS custom properties in px (--u, the grid unit; --gap, column to margin). */
const cssPx = (name) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;
const gridUnit = () => {
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;height:var(--u)";
  document.body.append(probe);
  const u = probe.offsetHeight || 28;
  probe.remove();
  return u;
};

/** The HTML for an image pop-out (an `image` from _data/ or _projects/), with id "pop-<key>". */
const imagePopoutHtml = (key, image, style = "") => {
  const width = image.width || 240;
  const img = `<img src="${escapeHtml(/^(\/|[a-z]+:)/.test(image.src) ? image.src : "/" + image.src)}" alt="${escapeHtml(image.alt)}" style="display:block;width:${width}px;height:auto${image.framed ? ";background:#fff" : ""}">`;
  return `<figure class="pop" id="pop-${escapeHtml(key)}"${style ? ` style="${style}"` : ""}>` +
    (image.framed ? `<span class="frame">${img}</span>` : img) +
    `<figcaption class="cap">${escapeHtml(image.caption)}</figcaption></figure>`;
};

/* ---------------------------------------------------------------------------
   2. Pop-outs
   A trigger has data-pop="<key>"; its pop-out is the element with id "pop-<key>".
   Shown only while hovered or focused; a tap toggles it on touch screens.

   Where a pop-out opens depends on what opened it:
   - from the reading column (wide screens): into the nearer margin, level with the link
   - from the map, or on narrow screens: as a card just under the trigger
   - anything else (the header name): wherever its CSS puts it
   It never runs into the footer. Its top snaps to the grid: level with the top of the trigger's line, or on the grid
   line under it. On narrow screens a picture shrinks to fit the window.
   --------------------------------------------------------------------------- */

const narrowScreen = matchMedia("(max-width:1100px)");
const popoutGap = () => cssPx("--gap") || 56; // space between the reading column and a margin pop-out
const EDGE = 12;       // minimum distance from the window edge
const MIN_MARGIN_IMAGE = 200; // a wide image shrinks to fit the margin, but no smaller than this (then it opens below instead)

/** Position a pop-out relative to the element that opened it. */
const positionPopout = (popout, trigger) => {
  if (popout.dataset.top === undefined) popout.dataset.top = popout.style.top; // remember the CSS position
  popout.classList.remove("below", "lside");
  const fitted = popout.querySelector("img[data-full-width]");
  if (fitted) fitted.style.width = fitted.dataset.fullWidth; // undo any shrinking to fit a margin

  const parentBox = (popout.offsetParent || document.body).getBoundingClientRect();
  const triggerBox = trigger.getBoundingClientRect();
  const u = gridUnit();
  const POPOUT_GAP = popoutGap();
  /* page y to the parent's top, snapped to the grid (the body starts at the top of the page) */
  const bodyTop = document.body.getBoundingClientRect().top;
  const snapTop = (y, round) => round((y - bodyTop) / u) * u + bodyTop - parentBox.top;

  const placeUnder = () => {
    popout.classList.add("below");
    const img = popout.querySelector("img");
    if (img) {
      if (img.dataset.fullWidth === undefined) img.dataset.fullWidth = img.style.width;
      img.style.width = img.dataset.fullWidth;
      const room = innerWidth - 2 * EDGE;
      if (popout.offsetWidth > room) img.style.width = Math.floor(img.offsetWidth - (popout.offsetWidth - room)) + "px";
    }
    const width = popout.offsetWidth;
    const left = Math.max(EDGE, Math.min(innerWidth - width - EDGE, triggerBox.left + triggerBox.width / 2 - width / 2));
    popout.style.top = snapTop(triggerBox.bottom, Math.ceil) + "px";
    popout.style.left = left - parentBox.left + "px";
  };

  if (narrowScreen.matches || trigger.closest("#g")) return placeUnder();

  const column = trigger.closest(".main");
  if (column) {
    const columnBox = column.getBoundingClientRect();
    const toLeft = triggerBox.left + triggerBox.width / 2 < columnBox.left + columnBox.width / 2;
    /* a wide image (a chart, say) shrinks to fit the margin, down to MIN_MARGIN_IMAGE; it's restored to its
       full width first, so it never grows past it and a wider window gets a bigger image */
    const img = popout.querySelector("img");
    if (img) {
      if (img.dataset.fullWidth === undefined) img.dataset.fullWidth = img.style.width;
      img.style.width = img.dataset.fullWidth;
      const margin = Math.floor(toLeft ? columnBox.left - POPOUT_GAP - EDGE : innerWidth - EDGE - columnBox.right - POPOUT_GAP) - 1;
      const around = popout.offsetWidth - parseFloat(img.style.width || img.offsetWidth); // borders, padding
      if (popout.offsetWidth > margin && margin - around >= MIN_MARGIN_IMAGE) img.style.width = margin - around + "px";
    }
    const width = popout.offsetWidth;
    const left = toLeft ? columnBox.left - POPOUT_GAP - width : columnBox.right + POPOUT_GAP;
    if (left < EDGE || left + width > innerWidth - EDGE) return placeUnder();
    popout.classList.toggle("lside", toLeft);
    popout.style.top = snapTop(triggerBox.top, Math.floor) + "px";
    popout.style.left = left - parentBox.left + "px";
    return;
  }

  popout.style.top = popout.dataset.top;
  popout.style.left = "";
};

/** Position a pop-out, then keep it clear of the footer: above its trigger if it was under it, otherwise lifted. */
const placePopout = (popout, trigger) => {
  positionPopout(popout, trigger);
  /* the footer's rule, not the space above it: a pop-out may reach into that space, so it stays level with its trigger */
  const footer = document.querySelector("#foot .fin") || document.getElementById("foot");
  const footerTop = footer.getBoundingClientRect().top;
  const box = popout.getBoundingClientRect();
  const overlap = box.bottom - (footerTop - EDGE);
  if (overlap <= 0) return;

  const top = parseFloat(getComputedStyle(popout).top);
  const u = gridUnit();
  if (popout.classList.contains("below")) {
    const triggerBox = trigger.getBoundingClientRect();
    popout.style.top = top - Math.ceil((box.top - (triggerBox.top - 8 - box.height)) / u) * u + "px";
  } else {
    popout.style.top = top - Math.ceil(overlap / u) * u + "px";
  }
};

/** Show or hide the pop-out with this key. Map nodes (.n) manage their own highlight. */
const setPopout = (key, on, trigger) => {
  const popout = document.getElementById("pop-" + key);
  if (!popout) return;
  if (!on && popout.classList.contains("pinned")) return; // a pinned note stays until it's unpinned (see footnotesToPopouts)
  popout.classList.toggle("on", on);
  if (on) placePopout(popout, trigger || document.querySelector(`[data-pop="${key}"]`));
  /* highlight only the trigger that opened it: a project's title and its "Read the paper" link can share a pop-out,
     and hovering one shouldn't light up the other. Closing clears them all */
  document.querySelectorAll(`[data-pop="${key}"]:not(.n)`).forEach((el) => el.classList.toggle("on", on && (!trigger || el === trigger)));
};

/** Wire hover, focus and tap on every pop-out trigger outside the map (map.js wires its own nodes). */
const wirePopoutTriggers = (root = document) => {
  root.querySelectorAll("[data-pop]:not(.n)").forEach((trigger) => {
    const key = trigger.dataset.pop;
    trigger.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") setPopout(key, true, trigger); });
    trigger.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") setPopout(key, false); });
    trigger.addEventListener("focus", () => { if (trigger.matches(":focus-visible")) setPopout(key, true, trigger); });
    trigger.addEventListener("blur", () => setPopout(key, false));
    /* on touch, a tap toggles the pop-out; a real link just opens */
    trigger.addEventListener("pointerup", (e) => {
      const isRealLink = trigger.tagName === "A" && trigger.getAttribute("href") !== "#";
      if (e.pointerType === "mouse" || isRealLink) return;
      const popout = document.getElementById("pop-" + key);
      setPopout(key, !popout.classList.contains("on"), trigger);
    });
  });
};

/* a tap or click anywhere else closes every open pop-out */
document.addEventListener("pointerdown", (e) => {
  if (e.target.closest("[data-pop],.pop")) return;
  document.querySelectorAll(".pop.on").forEach((p) => { p.classList.remove("pinned"); setPopout(p.id.slice("pop-".length), false); });
});

/** A paper's footnotes (kramdown's, on a project page) become margin notes: each number turns into a note button that
    opens its note beside the text, like the other pop-outs. Clicking the number pins the note open, so links in it
    can be clicked; clicking it again, or anywhere else, unpins it. Without this script the notes stay at the end */
const footnotesToPopouts = () => {
  document.querySelectorAll(".paper").forEach((paper) => {
    const notes = paper.querySelector(".footnotes"), row = paper.closest(".row");
    if (!notes || !row) return;
    let side = row.querySelector(":scope > .side");
    if (!side) { side = document.createElement("aside"); side.className = "side"; row.append(side); }
    side.setAttribute("aria-label", "Notes");
    let lastPointer = "mouse";
    paper.querySelectorAll('sup[id^="fnref"]').forEach((sup) => {
      const link = sup.querySelector("a[href^='#fn']"), item = link && document.getElementById(link.getAttribute("href").slice(1));
      if (!item) return;
      const n = link.textContent.trim(), key = "paper-fn" + n;
      if (!document.getElementById("pop-" + key)) {
        item.querySelectorAll(".reversefootnote").forEach((back) => back.remove());
        const note = document.createElement("div");
        note.className = "note pop";
        note.id = "pop-" + key;
        note.innerHTML = `<span><b>${escapeHtml(n)}</b>` + [...item.children].map((child) => child.innerHTML).join(" ") + "</span>"; // the span is inked (styles.css)
        note.querySelectorAll('a[href^="http"]').forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
        side.append(note);
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "fn";
      button.dataset.pop = key;
      button.setAttribute("aria-label", "Note " + n);
      button.textContent = n;
      button.addEventListener("pointerdown", (e) => { lastPointer = e.pointerType; });
      button.addEventListener("click", () => {
        if (lastPointer !== "mouse") { lastPointer = "mouse"; return; } // taps toggle in wirePopoutTriggers
        const note = document.getElementById("pop-" + key), pin = !note.classList.contains("pinned");
        document.querySelectorAll(".note.pop.pinned").forEach((other) => { if (other !== note) { other.classList.remove("pinned"); setPopout(other.id.slice(4), false); } });
        note.classList.toggle("pinned", pin);
        setPopout(key, pin || button.matches(":hover"), button);
      });
      sup.replaceWith(button);
    });
    notes.remove();
  });
};

/* ---------------------------------------------------------------------------
   3. Link previews (SITE.linkPreviews, from _data/link_previews.yml)
   A saved screenshot of a page, shown as a pop-out on every link to that
   address. On touch screens the link just opens.
   --------------------------------------------------------------------------- */

const addLinkPreviews = (root = document) => {
  /* compare full addresses, so "media/x.pdf" in the data matches "/media/x.pdf" on any page */
  const full = (href, base) => new URL(href, base).href;
  const previewFor = Object.fromEntries(SITE.linkPreviews.map((p) => [full(p.href, location.origin + "/"), p]));
  root.querySelectorAll("a[href]").forEach((link) => {
    const preview = previewFor[full(link.getAttribute("href"), location.href)];
    if (!preview || link.dataset.pop) return;
    const key = "lk-" + preview.file;
    link.dataset.pop = key;
    if (document.getElementById("pop-" + key)) return; // one pop-out per address, shared by its links

    const figure = document.createElement("figure");
    figure.className = "pop riso";
    figure.id = "pop-" + key;
    figure.innerHTML = `<span class="frame"><img src="/media/previews/${preview.file}.jpg" width="240" alt="Preview of ${escapeHtml(preview.caption)}" style="display:block;width:240px;height:auto"></span><figcaption class="cap">${escapeHtml(preview.caption)}</figcaption>`;
    document.body.appendChild(figure);
  });
};

/* ---------------------------------------------------------------------------
   4. Edinburgh clock (pop-out #pop-time)
   The time there, with ticking seconds so it reads as live; its zone (GMT or
   BST); the day; and how far ahead or behind the visitor it is. Updates while open.
   --------------------------------------------------------------------------- */
{
  const clock = document.getElementById("pop-time");
  const ZONE = "Europe/London";
  const visitorZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const part = (selector) => clock.querySelector(selector);

  const partsIn = (date, options) =>
    Object.fromEntries(new Intl.DateTimeFormat("en-GB", options).formatToParts(date).map((p) => [p.type, p.value]));

  /** The wall-clock time in a zone, as a UTC timestamp (to compare two zones). */
  const wallClock = (date, timeZone) => {
    const p = partsIn(date, { timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  };

  const tick = () => {
    const now = new Date();
    const time = partsIn(now, { timeZone: ZONE, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    part(".clk-h").textContent = time.hour;
    part(".clk-m").textContent = time.minute;
    part(".clk-s").textContent = ":" + String(now.getUTCSeconds()).padStart(2, "0");
    part(".clk-z").textContent = partsIn(now, { timeZone: ZONE, timeZoneName: "short" }).timeZoneName || "";
    part(".clk-d").textContent =
      new Intl.DateTimeFormat("en-GB", { timeZone: ZONE, weekday: "long", day: "numeric", month: "long" }).format(now) + ", in Edinburgh";

    /* difference in hours, to the nearest half hour */
    const hours = Math.round((wallClock(now, ZONE) - wallClock(now, visitorZone)) / 18e5) / 2;
    const amount = Math.abs(hours);
    const unit = amount === 1 ? "hour" : "hours";
    part(".clk-rel").textContent =
      hours === 0 ? "Same time as you" : `${amount} ${unit} ${hours > 0 ? "ahead of" : "behind"} you`;
  };

  if (clock) {
    tick();
    setInterval(() => { if (clock.classList.contains("on")) tick(); }, 1000);
  }
}

/* ---------------------------------------------------------------------------
   5. Header and in-page links
   --------------------------------------------------------------------------- */
{
  const header = document.getElementById("top");
  const footer = document.getElementById("foot");
  const contactRow = document.getElementById("contact");

  /* header gains a rule once the page scrolls. At the end of a long page it steps aside for the footer
     (which repeats its links), but only after the reader has scrolled at least a screen: on a short page,
     where the footer is in view from the start, the header always stays */
  let footerInView = false;
  const update = () => {
    header.classList.toggle("scrolled", scrollY > 8);
    header.classList.toggle("away", footerInView && scrollY >= innerHeight);
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => { footerInView = entries[0].isIntersecting; update(); }, {
      rootMargin: "0px 0px -40px 0px"
    }).observe(footer);
  }

  /* the header's links never wrap onto a second line: when they would not fit beside the name and logo, the header
     gets .collapsed and they fold into a menu that the button opens. The menu closes on a link, Escape, a click
     elsewhere, or when the links fit again */
  const nav = header.querySelector(".nav");
  const row = header.querySelector(".in");
  const menuButton = header.querySelector(".menu");
  const setMenu = (open) => {
    header.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", open);
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Menu");
  };
  const fitNav = () => {
    header.classList.remove("collapsed"); // lay the links out in the row to measure them (nothing paints in between)
    const column = parseFloat(getComputedStyle(row).gridTemplateColumns.split(" ").pop());
    const fits = nav.scrollWidth + 24 <= column; // with some room between the links and the logo
    header.classList.toggle("collapsed", !fits);
    if (fits) setMenu(false);
    /* the logo steps aside when it would touch the name or the menu button */
    header.classList.remove("nologo");
    const logo = header.querySelector(".brand").getBoundingClientRect();
    const left = header.querySelector(".navname").getBoundingClientRect();
    const right = (fits ? nav : menuButton).getBoundingClientRect();
    header.classList.toggle("nologo", logo.left < left.right + 8 || logo.right > right.left - 8);
  };
  menuButton.hidden = false;
  fitNav();
  addEventListener("resize", fitNav);
  if (document.fonts) document.fonts.ready.then(fitNav);
  menuButton.addEventListener("click", () => setMenu(!header.classList.contains("open")));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("open")) { setMenu(false); menuButton.focus(); }
  });
  document.addEventListener("click", (e) => { if (!header.contains(e.target)) setMenu(false); });

  /* "Contact" links scroll the contact row to the middle of the screen, then flash it */
  const flashContact = () => {
    if (!contactRow) return; // only the homepage has one
    contactRow.classList.remove("ping");
    void contactRow.offsetWidth; // restart the animation
    contactRow.classList.add("ping");
    setTimeout(() => contactRow.classList.remove("ping"), 1000);
  };

  document.querySelectorAll('a[href="#contact"]').forEach((link) =>
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const instant = prefersReducedMotion();
      contactRow.scrollIntoView({ block: "center", behavior: instant ? "auto" : "smooth" });
      let flashed = false;
      const flashOnce = () => { if (!flashed) { flashed = true; flashContact(); } };
      if ("onscrollend" in window) addEventListener("scrollend", flashOnce, { once: true });
      setTimeout(flashOnce, instant ? 0 : 700); // fallback if scrollend never fires
    })
  );
  if (location.hash === "#contact") setTimeout(flashContact, 300);

  /* "back to top" links scroll up and clear the address bar's #hash */
  document.querySelectorAll('a[href="#top"]').forEach((link) =>
    link.addEventListener("click", (e) => {
      e.preventDefault();
      scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    })
  );
}

/* ---------------------------------------------------------------------------
   6. The layout grid (styles.css, "grid")
   Blocks whose height comes from their content (galleries, a paper's pictures
   and tables) get padding under them so they end on a grid line; a project's
   picture gets a margin under it, so its caption's lines sit on the grid. Both
   stay right as pictures load and the window changes.
   A gallery's pictures are cropped (from their shape, filled) to a whole
   number of units tall.
   The pink debug grid is debug/grid.js, loaded on the local server only.
   --------------------------------------------------------------------------- */
{
  const PAD = ".plates, .paper figure, .paper .table-wrap, .paper p:has(> img)";
  const MARGIN = ".project-figure img";
  const toGrid = (length) => { const u = gridUnit(); return Math.ceil(length / u - 0.01) * u - length; };

  const heights = new ResizeObserver((entries) => entries.forEach(({ target, contentRect }) => {
    const pad = toGrid(contentRect.height);
    target.style[target.matches(MARGIN) ? "marginBottom" : "paddingBottom"] = pad > 0.5 ? pad + "px" : "";
  }));

  /* a picture's height from its width and shape (--r, set from its crop; else its own), rounded to whole units */
  const plates = new ResizeObserver((entries) => entries.forEach(({ target, contentRect }) => {
    const u = gridUnit();
    const shape = parseFloat(getComputedStyle(target).getPropertyValue("--r")) ||
      (target.naturalWidth || target.width) / (target.naturalHeight || target.height) || 1;
    const height = Math.max(1, Math.round(contentRect.width / shape / u)) * u;
    if (Math.abs(contentRect.height - height) > 0.5) target.style.height = height + "px";
  }));

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(`${PAD}, ${MARGIN}`).forEach((el) => heights.observe(el));
    document.querySelectorAll(".plate img").forEach((img) => plates.observe(img));
  });
}

/* ---------------------------------------------------------------------------
   7. Start-up, once the other scripts have run (so the map's
   pop-outs are on the page): link previews, then pop-out triggers, then
   placeholder links.
   --------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  /* links in project write-ups that leave the site open in a new tab */
  document.querySelectorAll('.proj p a[href^="http"]').forEach((link) => { link.target = "_blank"; link.rel = "noopener"; });
  addLinkPreviews();
  footnotesToPopouts();
  wirePopoutTriggers();
  document.querySelectorAll('a[href="#"]').forEach((link) => link.addEventListener("click", (e) => e.preventDefault()));
});

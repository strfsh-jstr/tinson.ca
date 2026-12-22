/* A blueprint-style word count for selected text, enabled only in regular dark mode. */
(() => {
  const root = document.documentElement;
  const darkScheme = matchMedia("(prefers-color-scheme: dark)");
  const widget = document.createElement("div");
  widget.className = "selection-measure";
  widget.hidden = true;
  widget.setAttribute("role", "status");
  widget.setAttribute("aria-live", "polite");
  widget.innerHTML = `<svg aria-hidden="true"><path></path></svg><output></output>`;
  document.body.appendChild(widget);

  const isDarkMode = () => {
    if (document.body.classList.contains("mood-darkroom")) return false;
    const theme = root.dataset.theme;
    return theme === "dark" || (!theme && darkScheme.matches);
  };

  const hide = () => { widget.hidden = true; };
  const update = () => {
    if (!isDarkMode()) return hide();

    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.toString().trim()) return hide();

    const range = selection.getRangeAt(0);
    if (!document.body.contains(range.commonAncestorContainer)) return hide();
    const node = range.commonAncestorContainer;
    const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    const column = element && element.closest(".main");
    if (!column) return hide();

    const rect = range.getBoundingClientRect();
    if (!rect.width || !rect.height) return hide();

    if (rect.bottom < 0 || rect.top > innerHeight) return hide();

    const height = rect.height;
    const words = selection.toString().trim().split(/\s+/).length;
    const widgetWidth = 48;
    const requiredSpace = widgetWidth + 8;
    const columnRect = column.getBoundingClientRect();
    const leftSpace = columnRect.left;
    if (leftSpace < requiredSpace) return hide();

    const position = columnRect.left - widgetWidth;
    const arrow = Math.min(6, height / 3);
    const lineStart = 16;
    const lineEnd = widgetWidth;
    const styles = getComputedStyle(element);
    const lineHeight = parseFloat(styles.lineHeight) || parseFloat(styles.fontSize) * 1.4;
    const inward = height < lineHeight;
    const diagramHeight = height + (inward ? 2 * arrow : 0);
    const offset = inward ? arrow : 0;
    const path = widget.querySelector("path");
    const svg = widget.querySelector("svg");

    widget.style.left = `${position}px`;
    widget.style.top = `${rect.top - offset}px`;
    widget.style.height = `${diagramHeight}px`;
    svg.setAttribute("viewBox", `0 0 ${widgetWidth} ${diagramHeight}`);
    path.setAttribute("d", inward
      ? `M${lineStart} ${arrow}H${lineEnd} M${lineStart} ${height + arrow}H${lineEnd} ` +
        `M16 ${arrow}V${height + arrow} ` +
        `M16 ${arrow}L${16 - arrow} 0 M16 ${arrow}L${16 + arrow} 0 ` +
        `M16 ${height + arrow}L${16 - arrow} ${diagramHeight} M16 ${height + arrow}L${16 + arrow} ${diagramHeight}`
      : `M${lineStart} .5H${lineEnd} M${lineStart} ${height - .5}H${lineEnd} ` +
        `M16 .5V${height - .5} ` +
        `M16 .5L${16 - arrow} ${arrow} M16 .5L${16 + arrow} ${arrow} ` +
        `M16 ${height - .5}L${16 - arrow} ${height - arrow} M16 ${height - .5}L${16 + arrow} ${height - arrow}`);
    widget.querySelector("output").textContent = `${words} wds.`;
    widget.setAttribute("aria-label", `Selected text: ${words} words`);
    widget.hidden = false;
  };

  let frame = 0;
  const scheduleUpdate = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };

  document.addEventListener("selectionchange", scheduleUpdate);
  addEventListener("scroll", scheduleUpdate, { passive: true, capture: true });
  addEventListener("resize", scheduleUpdate);
  darkScheme.addEventListener("change", scheduleUpdate);
  new MutationObserver(scheduleUpdate).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
})();

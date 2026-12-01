"""
Overlap check for the interest map.

    python tools/check-map.py

Builds the site into a temporary folder (your _site/ is left alone), serves it,
and opens the homepage in headless Chrome once for each state of the map: all
closed, each theme open on its own, and everything open. In each, it lets the map
settle and counts labels overlapping labels or shapes, crossed threads and nodes
sitting on threads (the measuring is in tools/map-metrics.js), then prints a
report. Exits with status 1 if anything visible overlaps.

Options:
    --width PX         window width to check at (default 1300; try 390 for a phone)
    --keep             keep the temporary build and print where it is
    --chrome PATH      Chrome or Edge to use, if it isn't found automatically

Needs: Ruby with this site's gems (bundle install), and Chrome or Edge.
"""
import argparse, functools, html, http.server, json, os, re, shutil, socketserver, subprocess, sys, tempfile, threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
WIDTH = 1300  # the window width checked at (--width)
VISIBLE = ["labelOnLabel", "labelOnShape", "crossings", "nodeOnThread"]
NOTES = ["throughLabel", "throughOwnLabel"]
LABELS = {
    "labelOnLabel": "labels overlapping", "labelOnShape": "labels on shapes", "crossings": "crossed threads",
    "nodeOnThread": "nodes on threads", "throughLabel": "threads behind other labels", "throughOwnLabel": "threads behind own label",
}
CHROME_PATHS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
]

# the runner page: loads the site's data for the theme names, then opens the map once per state, one after another
RUNNER = """<!doctype html><meta charset="utf-8"><body><script src="/js/site-data.js"></script><script>
const states = ["closed", ...SITE.themes.map((t) => t.name), "all"], results = [];
let i = 0;
const next = () => {
  if (i >= states.length) { document.body.setAttribute("data-results", JSON.stringify(results)); return; }
  const frame = document.createElement("iframe");
  frame.style.cssText = "width:WIDTHpx;height:800px";
  frame.src = "/map-check.html#" + encodeURIComponent(JSON.stringify({ open: states[i] }));
  const done = (e) => { removeEventListener("message", done); results.push({ state: states[i], ...e.data }); frame.remove(); i++; next(); };
  addEventListener("message", done);
  document.body.appendChild(frame);
};
next();
</script>"""


def find_chrome(given):
    for path in [given] + CHROME_PATHS:
        if path and os.path.exists(path):
            return path
    for name in ["google-chrome", "chromium", "chrome", "msedge"]:
        if shutil.which(name):
            return shutil.which(name)
    sys.exit("Couldn't find Chrome or Edge. Pass its location with --chrome.")


def build(dest):
    env = dict(os.environ)
    ruby = r"C:\Ruby33-x64\bin"
    if not shutil.which("bundle") and os.path.isdir(ruby):
        env["PATH"] = ruby + os.pathsep + env["PATH"]
    print("Building the site…", flush=True)
    run = subprocess.run("bundle exec jekyll build --quiet --destination " + json.dumps(dest), cwd=ROOT, env=env, shell=True,
                         capture_output=True, text=True, encoding="utf-8", errors="replace")
    if run.returncode != 0:
        sys.exit("The Jekyll build failed:\n" + (run.stderr or run.stdout)[-3000:])


def prepare(site):
    """A copy of the homepage with the measuring script added (before the map loads), and the runner page."""
    shutil.copy(os.path.join(HERE, "map-metrics.js"), os.path.join(site, "map-metrics.js"))
    page = open(os.path.join(site, "index.html"), encoding="utf-8").read()
    if "</head>" not in page:
        sys.exit("Couldn't find </head> in the built homepage.")
    page = page.replace("</head>", '<script src="/map-metrics.js"></script>\n</head>', 1)
    open(os.path.join(site, "map-check.html"), "w", encoding="utf-8").write(page)
    open(os.path.join(site, "map-check-runner.html"), "w", encoding="utf-8").write(RUNNER.replace("WIDTH", str(WIDTH)))


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def serve(site):
    server = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=site))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


def run_chrome(chrome, url):
    print("Checking the map in headless Chrome…", flush=True)
    run = subprocess.run([chrome, "--headless=new", "--disable-gpu", "--window-size=1400,1000",
                          "--virtual-time-budget=240000", "--dump-dom", url],
                         capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=900)
    found = re.search(r'data-results="([^"]*)"', run.stdout)
    if not found:
        sys.exit("Chrome finished without results. Try again; if it keeps happening, run with --keep and open\n"
                 "map-check-runner.html from the printed folder in a browser to see what goes wrong.")
    return json.loads(html.unescape(found.group(1)))


def report(results):
    width = max(len(r["state"]) for r in results) + 2
    print()
    print(f"{'Map state':<{width}}{'Visible overlaps':<18}{'Hidden notes':<14}Map scale")
    any_visible = False
    for r in results:
        if r.get("error"):
            any_visible = True
            print(f"{r['state']:<{width}}ERROR: {r['error']}")
            continue
        p = r["problems"]
        visible = sum(len(p[k]) for k in VISIBLE)
        notes = sum(len(p[k]) for k in NOTES)
        any_visible |= visible > 0
        scale = f"{r['scale']:.2f}" if r.get("scale") else ""
        print(f"{r['state']:<{width}}{('none' if not visible else visible):<18}{notes:<14}{scale}")
    for r in results:
        if r.get("error"):
            continue
        p = r["problems"]
        lines = [f"    {LABELS[k]}: {item}" for k in VISIBLE for item in p[k]]
        if lines:
            print(f"\n{r['state']}:")
            print("\n".join(lines))
        if r.get("errors"):
            print(f"\n{r['state']}: errors on the page: {r['errors']}")
    print()
    if any_visible:
        print("Visible overlaps found. Topic order in _data/themes.yml sets where things sit (see the notes at the top\n"
              "of that file); a shorter shortTitle helps long labels; MAP_SETTINGS in js/map.js tunes the layout.")
    else:
        print("No visible overlaps. ('Hidden notes' are threads passing behind labels, which the labels' backing hides.)")
    print(f"Map scale is how large the map is drawn at a {WIDTH}px-wide window (1.00 = full size).")
    return any_visible


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description="Check the interest map for overlapping labels and crossed threads.")
    ap.add_argument("--keep", action="store_true", help="keep the temporary build")
    ap.add_argument("--chrome", help="path to Chrome or Edge")
    ap.add_argument("--width", type=int, default=1300, help="window width to check at (390 for a phone)")
    args = ap.parse_args()
    global WIDTH
    WIDTH = args.width

    chrome = find_chrome(args.chrome)
    site = tempfile.mkdtemp(prefix="map-check-")
    server = None
    try:
        build(site)
        prepare(site)
        server = serve(site)
        results = run_chrome(chrome, f"http://127.0.0.1:{server.server_address[1]}/map-check-runner.html")
        failed = report(results)
    finally:
        if server:
            server.shutdown()
        if args.keep:
            print("Build kept in", site)
        else:
            shutil.rmtree(site, ignore_errors=True)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()

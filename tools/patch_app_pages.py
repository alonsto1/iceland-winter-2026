"""Adapt app.js to the multi-page build: guard every renderer by container,
and replace hash-based nav with page-based nav."""
import io
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "assets", "app.js")
src = io.open(APP, encoding="utf-8").read()

GUARDS = {
    "function renderHero() {": 'if (!$("#heroFacts")) return;',
    "function renderStats() {": 'if (!$("#statGrid")) return;',
    "function renderRoutes() {": 'if (!$("#routeTabs")) return;',
    "function renderItinerary() {": 'if (!$("#days")) return;',
    "function renderStays() {": 'if (!$("#stayGroups")) return;',
    "function initFilters() {": 'if (!$("#fType")) return;',
    "function renderCards() {": 'if (!$("#cards")) return;',
    "function renderNYE() {": 'if (!$("#nyeTimeline")) return;',
    "function renderEssentials() {": 'if (!$("#carList")) return;',
    "function renderCost() {": 'if (!$("#costTable")) return;',
    "function renderSprings() {": 'if (!$("#springsGrid")) return;',
}
for opener, guard in GUARDS.items():
    idx = src.find(opener)
    if idx == -1:
        print("skip (not found):", opener)
        continue
    insert_at = idx + len(opener)
    if guard in src[insert_at:insert_at + 200]:
        continue
    src = src[:insert_at] + "\n    " + guard + src[insert_at:]

NEW_NAV = r'''  function initNav() {
    const page = document.body.dataset.page || "summary";
    $$(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === page));

    const bar = $("#topbar");
    if (bar) {
      const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 40);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const btn = $("#menuBtn");
    const menu = $("#mobileMenu");
    if (btn && menu) {
      btn.addEventListener("click", () => {
        menu.hidden = !menu.hidden;
        btn.setAttribute("aria-expanded", menu.hidden ? "false" : "true");
      });
      menu.innerHTML = $$(".nav a")
        .map((a) => '<a href="' + a.getAttribute("href") + '">' + a.textContent + "</a>")
        .join("");
      $$("#mobileMenu a").forEach((a) => a.addEventListener("click", () => (menu.hidden = true)));
    }

    const expand = $("#expandAll");
    if (expand) {
      expand.addEventListener("click", () => {
        const anyClosed = $$(".day").some((d) => !d.classList.contains("open"));
        $$(".day").forEach((d) => {
          d.classList.toggle("open", anyClosed);
          const h = d.querySelector(".day-head");
          if (h) h.setAttribute("aria-expanded", anyClosed ? "true" : "false");
        });
        expand.textContent = anyClosed ? "Collapse all" : "Expand all";
      });
    }

    [["lyrDays", "days"], ["lyrStops", "stops"], ["lyrStays", "stays"], ["lyrSprings", "springs"], ["lyrAlt", "alt"]]
      .forEach((pair) => {
        const el = $("#" + pair[0]);
        if (!el) return;
        el.addEventListener("change", () => {
          state.layers[pair[1]] = el.checked;
          drawMap();
        });
      });

    $$("#basemapSeg button").forEach((b) =>
      b.addEventListener("click", () => {
        $$("#basemapSeg button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        if (!state.map) return;
        state.map.removeLayer(state.tiles[state.base]);
        state.base = b.dataset.base;
        state.tiles[state.base].addTo(state.map);
        $("#map").classList.toggle("map-dark", state.base === "dark");
      })
    );

    ["paxRange", "carDaysRange", "foodRange"].forEach((id) => {
      const el = $("#" + id);
      if (!el) return;
      el.addEventListener("input", (e) => {
        const v = +e.target.value;
        if (id === "paxRange") state.pax = v;
        if (id === "carDaysRange") state.carDays = v;
        if (id === "foodRange") state.food = v;
        renderCost();
      });
    });

    $$("#tierSeg button").forEach((b) =>
      b.addEventListener("click", () => {
        state.tier = b.dataset.tier;
        renderCost();
      })
    );
  }

'''

start = src.index("  function initNav() {")
end = src.index("  function setRoute(id) {")
src = src[:start] + NEW_NAV + src[end:]

io.open(APP, "w", encoding="utf-8", newline="\n").write(src)
print("app.js patched: guards + page-based nav")

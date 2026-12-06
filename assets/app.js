/* ============================================================
   app.js — rendering + interaction for the Iceland planner
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const state = {
    route: "south",
    base: "dark",
    layers: { days: true, stops: true, stays: true, alt: false },
    hiddenDays: new Set(),
    filters: { q: "", type: "", day: "", route: "", weather: "" },
    stayTier: "all",
    tier: "mid",
    pax: 2,
    carDays: 6,
    food: 1,
    map: null,
    tiles: {},
  };

  /* ---------------- helpers ---------------- */
  const winterMin = (m) => Math.round((m * 1.3) / 5) * 5;
  const fmtKm = (n) => Math.round(n).toLocaleString("en-US") + " km";
  const fmtH = (min) => {
    const h = Math.floor(min / 60);
    const m = Math.round(min % 60);
    return m ? h + "h " + m + "m" : h + "h";
  };
  const routeObj = (id) => ROUTES.find((r) => r.id === id) || ROUTES[0];
  const daysFor = (id) => (DAYS[id] || []).slice().sort((a, b) => a.date.localeCompare(b.date));
  const dayTotals = (d) => {
    const km = d.segments.reduce((s, x) => s + (x.km || 0), 0);
    const min = d.segments.reduce((s, x) => s + (x.min || 0), 0);
    return { km, minSummer: min, min: winterMin(min) };
  };
  const isoDow = (iso) =>
    new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" });
  const isoDM = (iso) => {
    const d = new Date(iso + "T12:00:00Z");
    return d.getUTCDate() + " " + d.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });
  };
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  function imgFor(key) {
    const v = window.IMG && IMG[key];
    return v ? v.url : null;
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._h);
    t._h = setTimeout(() => (t.hidden = true), 2600);
  }

  const navLink = (lat, lng) =>
    "https://www.google.com/maps/dir/?api=1&destination=" + lat + "," + lng;

  /* ---------------- hero ---------------- */
  function renderHero() {
    const r = routeObj(state.route);
    const days = daysFor(state.route);
    const total = days.reduce((a, d) => a + dayTotals(d).km, 0);
    const drive = days.reduce((a, d) => a + dayTotals(d).min, 0);
    const rvk = SUN.forDate("2026-12-26", 64.1466, -21.9123);
    const facts = [
      { b: "7", s: "nights" },
      { b: Math.round(total).toLocaleString("en-US"), s: "km total" },
      { b: Math.round(drive / 60) + "h", s: "winter driving" },
      { b: rvk.dayLength, s: "daylight 26 Dec" },
      { b: rvk.sunriseStr + "–" + rvk.sunsetStr, s: "sun window" },
    ];
    $("#heroFacts").innerHTML = facts
      .map((f) => '<div class="fact"><b>' + esc(f.b) + "</b><span>" + esc(f.s) + "</span></div>")
      .join("");
    $("#routeQuickName").textContent = r.name.split(" ")[0];
    const bg = imgFor("aurora_iceland") || imgFor("myvatn") || imgFor("hero_iceland");
    if (bg) $("#heroBg").style.backgroundImage = "url('" + bg + "')";
  }

  /* ---------------- stats + daylight chart ---------------- */
  function renderStats() {
    const days = daysFor(state.route);
    const total = days.reduce((a, d) => a + dayTotals(d).km, 0);
    const drive = days.reduce((a, d) => a + dayTotals(d).min, 0);
    const bases = new Set(days.filter((d) => d.base && d.base !== "—").map((d) => d.base));
    const first = SUN.forDate("2026-12-26", 64.1466, -21.9123);
    const last = SUN.forDate("2027-01-01", 64.1466, -21.9123);
    const stats = [
      { b: Math.round(total).toLocaleString("en-US") + " km", s: "distance", i: "≈ " + Math.round(total / days.length) + " km per day" },
      { b: Math.round(drive / 60) + "h " + (drive % 60) + "m", s: "winter driving", i: "≈ " + Math.round(drive / 60 / days.length * 10) / 10 + "h per day" },
      { b: first.dayLength + " → " + last.dayLength, s: "daylight growth", i: "+" + (last.setMin - last.riseMin - (first.setMin - first.riseMin)) + " min over the week" },
      { b: bases.size, s: "overnight bases", i: days.length - 1 + " nights paid" },
    ];
    $("#statGrid").innerHTML = stats
      .map(
        (s) =>
          '<div class="stat"><b>' + esc(s.b) + "</b><span>" + esc(s.s) + "</span><i>" + esc(s.i) + "</i></div>"
      )
      .join("");

    // daylight chart
    const rows = days
      .filter((d) => d.date !== "2026-12-25")
      .map((d) => {
        const t = SUN.forDate(d.date, d.lat, d.lng);
        const W = 100;
        const dayStart = 540; // 09:00
        const dayEnd = 1020; // 17:00
        const p = (m) => Math.max(0, Math.min(1, (m - dayStart) / (dayEnd - dayStart))) * W;
        return (
          '<div class="dl-row" title="' + esc(d.base) + '">' +
          '<span class="dl-lbl">' + esc(isoDM(d.date)) + "</span>" +
          '<span class="dl-track">' +
          '<i class="dl-tw" style="left:' + p(t.dawnMin) + "%;width:" + (p(t.duskMin) - p(t.dawnMin)) + '%"></i>' +
          '<i class="dl-sun" style="left:' + p(t.riseMin) + "%;width:" + (p(t.setMin) - p(t.riseMin)) + '%"></i>' +
          "</span>" +
          '<span class="dl-lbl">' + esc(t.sunriseStr) + "–" + esc(t.sunsetStr) + "</span>" +
          "</div>"
        );
      });
    $("#daylightChart").innerHTML = rows.join("");

    // verdict
    const r = routeObj(state.route);
    $("#verdictCard").innerHTML =
      '<h3><span class="badge">' + (r.recommended ? "★ Recommended" : "Alternative") + "</span> " +
      esc(r.name) + " — " + esc(r.tagline) + "</h3>" +
      '<p class="he" dir="rtl" style="margin-bottom:0">' + esc(r.why_he) + "</p>";
  }

  /* ---------------- routes ---------------- */
  function renderRoutes() {
    $("#routeTabs").innerHTML = ROUTES.map(
      (r) =>
        '<button class="route-tab' + (r.id === state.route ? " on" : "") + '" data-route="' + r.id + '">' +
        (r.recommended ? '<span class="rt-flag">recommended</span>' : "") +
        '<span class="rt-name">' + esc(r.code + " · " + r.name) + "</span>" +
        '<span class="rt-meta">' + r.km.toLocaleString("en-US") + " km · " + r.drivingH + "h driving · risk " +
        ["low", "medium", "high"][r.risk - 1] + "</span>" +
        "</button>"
    ).join("");

    const r = routeObj(state.route);
    const days = daysFor(state.route);
    const total = days.reduce((a, d) => a + dayTotals(d).km, 0);
    const drive = days.reduce((a, d) => a + dayTotals(d).min, 0);
    $("#routePanel").innerHTML =
      '<div class="rp-top"><div class="rp-main">' +
      '<div class="rp-title"><h3>' + esc(r.name) + '</h3><span class="badge' + (r.recommended ? "" : " alt") + '">' +
      (r.recommended ? "Best overall" : "Alternative") + "</span></div>" +
      '<p class="muted small" style="margin:0">' + esc(r.name_he) + "</p>" +
      '<div class="rp-metrics">' +
      [[Math.round(total).toLocaleString("en-US") + " km", "distance"], [Math.round(drive / 60) + "h", "winter driving"],
       [days.length - 1, "nights"], [r.bases, "bases"]]
        .map((m) => '<div class="rp-metric"><b>' + esc(m[0]) + "</b><span>" + esc(m[1]) + "</span></div>").join("") +
      "</div>" +
      '<p class="he" dir="rtl">' + esc(r.summary_he) + "</p>" +
      '<p class="he" dir="rtl" style="color:var(--txt)">' + esc(r.verdict_he) + "</p>" +
      '<div class="pros-cons"><div class="pc good"><h4>Works</h4><ul>' +
      r.pros.map((p) => "<li>" + esc(p) + "</li>").join("") +
      '</ul></div><div class="pc bad"><h4>Costs</h4><ul>' +
      r.cons.map((p) => "<li>" + esc(p) + "</li>").join("") +
      "</ul></div></div></div>" +
      '<div class="rp-side"><h4 style="font-size:.7rem;letter-spacing:.16em;text-transform:uppercase;color:var(--dim-2);margin-bottom:.8rem">' +
      "Route signature</h4>" +
      [
        ["Golden Circle", r.golden], ["Glacier lagoon", r.iceCave], ["Snæfellsnes", r.west],
        ["North / Akureyri", r.north], ["Ice cave", r.iceCave], ["Glacier walk", r.glacier],
      ]
        .map(
          (x) =>
            '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line);font-size:.85rem">' +
            "<span style='color:var(--dim)'>" + esc(x[0]) + "</span><b style='color:" +
            (x[1] ? "var(--teal)" : "var(--dim-2)") + "'>" + (x[1] ? "✓" : "—") + "</b></div>"
        )
        .join("") +
      '<div class="mini warn" style="margin-top:16px"><h4>Risk</h4><p>' +
      ["Low — main roads, short legs, lots of slack.", "Medium — two long transfer days, exposed peninsula roads.",
       "High — 3 h daylight, mountain passes, no alternative route."][r.risk - 1] +
      "</p></div></div>";

    // comparison table
    const rows = [
      ["Distance", (r) => r.km.toLocaleString("en-US") + " km"],
      ["Winter driving", (r) => r.drivingH + " h"],
      ["Nights / bases", (r) => r.days - 1 + " / " + r.bases],
      ["Golden Circle", (r) => (r.golden ? "✓" : "—")],
      ["Glacier lagoon + ice cave", (r) => (r.iceCave ? "✓" : "—")],
      ["Snæfellsnes", (r) => (r.west ? "✓" : "—")],
      ["North / Akureyri", (r) => (r.north ? "✓" : "—")],
      ["Longest single drive", (r) => (r.id === "south" ? "3h 45m" : r.id === "west" ? "4h 25m" : "3h 30m")],
      ["Risk", (r) => '<span class="risk-bar">' + [1, 2, 3].map((i) =>
        "<i class='" + (i <= r.risk ? "on" + r.risk : "") + "'></i>").join("") + "</span>"],
    ];
    $("#cmpTable").innerHTML =
      "<thead><tr><th>Metric</th>" + ROUTES.map((r) => "<th>" + esc(r.code + " · " + r.name) + "</th>").join("") + "</tr></thead><tbody>" +
      rows.map((row) =>
        "<tr" + (row[0] === "Risk" ? "" : "") + "><td>" + esc(row[0]) + "</td>" +
        ROUTES.map((r) => "<td>" + row[1](r) + "</td>").join("") + "</tr>"
      ).join("") + "</tbody>";
  }

  /* ---------------- itinerary ---------------- */
  function daylightBar(d) {
    const t = SUN.forDate(d.date, d.lat, d.lng);
    const start = 570; // 09:30
    const end = 1020; // 17:00
    const p = (m) => Math.max(0, Math.min(100, ((m - start) / (end - start)) * 100));
    const ticks = [10, 11, 12, 13, 14, 15, 16]
      .map((h) => '<i class="tick" style="left:' + p(h * 60) + '%"></i>')
      .join("");
    const scale = [10, 11, 12, 13, 14, 15, 16]
      .map((h) => '<span style="left:' + p(h * 60) + '%">' + h + ":00</span>")
      .join("");
    return (
      '<div class="dl-bar">' +
      '<i class="seg-tw" style="left:' + p(t.dawnMin) + "%;width:" + (p(t.duskMin) - p(t.dawnMin)) + '%"></i>' +
      '<i class="seg-day" style="left:' + p(t.riseMin) + "%;width:" + (p(t.setMin) - p(t.riseMin)) + '%"></i>' +
      ticks + "</div>" +
      '<div class="dl-scale">' + scale + "</div>" +
      '<div class="dl-note"><span>dawn ' + esc(t.dawnStr) + " · sunrise " + esc(t.sunriseStr) + "</span>" +
      "<span>daylight " + esc(t.dayLength) + "</span>" +
      "<span>sunset " + esc(t.sunsetStr) + " · dusk " + esc(t.duskStr) + "</span></div>"
    );
  }

  function dayHTML(d, idx) {
    const tot = dayTotals(d);
    const t = SUN.forDate(d.date, d.lat, d.lng);
    const items = d.timeline
      .map((it) => {
        const cls = it.type === "drive" ? "drive" : it.type === "aurora" ? "aurora" : it.type === "meal" ? "meal" : "stop";
        const mark = it.type === "drive" ? "→" : it.type === "aurora" ? "✦" : it.type === "meal" ? "·" : "◆";
        const link = it.place ? " <a class='tl-link' href='" + navLink(it.place[0], it.place[1]) + "' target='_blank' rel='noopener'>navigate →</a>" : "";
        return (
          '<div class="tl-item ' + cls + '"><div class="tl-time">' + esc(it.t) + '</div><span class="tl-dot"></span>' +
          '<div class="tl-body"><strong><span class="tl-mark">' + mark + "</span> " + esc(it.title) + link + "</strong>" +
          '<p class="tl-sub">' + esc(it.sub || "") + "</p>" +
          (it.km ? '<span class="tl-km">' + esc(it.km) + "</span>" : "") +
          "</div></div>"
        );
      })
      .join("");

    return (
      '<article class="day" id="day-' + esc(d.id) + '" data-date="' + esc(d.date) + '">' +
      '<button class="day-head" aria-expanded="false">' +
      '<span class="day-num">D' + d.no + "<small>" + esc(isoDow(d.date)) + "</small></span>" +
      '<span class="day-title"><span class="dt-date">' + esc(isoDM(d.date)) + " · " + esc(d.date.slice(0, 4)) + " · base: " + esc(d.base) + "</span>" +
      "<h3>" + esc(d.title) + "</h3>" +
      '<span class="day-meta">' +
      (tot.km ? "<span>drive <b>" + Math.round(tot.km) + " km</b> · " + fmtH(tot.min) + " winter</span>" : "<span>no driving</span>") +
      "<span>light <b>" + esc(t.dayLength) + "</b></span>" +
      (d.depart && d.depart !== "—" ? "<span>depart <b>" + esc(d.depart) + "</b></span>" : "") +
      "</span></span>" +
      '<span class="day-right"><span class="day-sun">' + esc(t.sunriseStr) + " → " + esc(t.setStr || t.sunsetStr) + "</span>" +
      '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></span>' +
      "</button>" +
      '<div class="day-body">' +
      '<p class="he" dir="rtl" style="color:var(--dim);font-size:.9rem">' + esc(d.title_he) + "</p>" +
      daylightBar(d) +
      '<div class="tl">' + items + "</div>" +
      '<div class="day-cols">' +
      '<div class="mini warn"><h4>Bad weather</h4><p class="he" dir="rtl">' + esc(d.fallback_he) + "</p></div>" +
      (d.aurora_he ? '<div class="mini aurora"><h4>Aurora</h4><p class="he" dir="rtl">' + esc(d.aurora_he) + "</p></div>" : "") +
      "</div>" +
      '<div class="mini" style="margin-top:12px"><h4>Note</h4><p class="he" dir="rtl">' + esc(d.tip_he) + "</p></div>" +
      "</div></article>"
    );
  }

  function renderItinerary() {
    const r = routeObj(state.route);
    $("#itinTitle").textContent = r.name;
    const days = daysFor(state.route);
    $("#days").innerHTML = days.map(dayHTML).join("");

    $$(".day-head").forEach((btn) => {
      btn.addEventListener("click", () => {
        const art = btn.closest(".day");
        const open = art.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) {
          // map focus
          const d = days.find((x) => x.id === art.id.replace("day-", ""));
          if (d) focusDay(d.date);
        }
      });
    });

    $("#itinFootnote").innerHTML =
      "<b>איך לקרוא את לוח הזמנים:</b> השעות הן המלצה, לא חוק. חלון האור הוא 11:20–15:35, ו" +
      "כל שעת אור שאתה מבזבז על נהיגה בכביש מהיר היא שעה שלא תראה בה מפל. לכן הנהיגה הארוכה נדחקת לבוקר החשוך, " +
      "והעצירות מתרכזות בין 11:00 ל־15:30. אם יום מתעכב — ותרו על העצירה האחרונה, לא על הראשונה.";
  }

  /* ---------------- map ---------------- */
  function tileURL(kind) {
    // Key-free providers. CARTO/CartoDB now returns "API KEY REQUIRED" tiles,
    // so the night style is the standard OSM tile run through a CSS invert.
    return kind === "light"
      ? "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
      : "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  }

  function initMap() {
    if (!window.L) {
      $("#map").innerHTML = '<div style="padding:40px;color:#93a6bb">Map library failed to load (offline?). Every place still has a Google Maps link.</div>';
      return;
    }
    const map = L.map("map", {
      center: [64.35, -19.6],
      zoom: 6,
      scrollWheelZoom: false,
      attributionControl: true,
    });
    state.map = map;
    state.tiles.dark = L.tileLayer(tileURL("dark"), {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    state.tiles.light = L.tileLayer(tileURL("light"), {
      maxZoom: 17,
      attribution: '&copy; OpenStreetMap &copy; OpenTopoMap (CC-BY-SA)',
    });
    document.getElementById("map").classList.add("map-dark");
    state.layerGroup = L.layerGroup().addTo(map);
    state.needFit = true;
    drawMap();
  }

  function pinIcon(color, label) {
    return L.divIcon({
      className: "",
      html: '<div class="pin" style="width:26px;height:26px;background:' + color + '">' + (label || "") + "</div>",
      iconSize: [26, 26],
      iconAnchor: [13, 13],
    });
  }

  function drawMap() {
    if (!state.map) return;
    const map = state.map;
    state.layerGroup.clearLayers();
    const days = daysFor(state.route);
    const geo = (window.GEO && GEO[state.route]) || {};
    const legend = [];
    const allPts = [];

    days.forEach((d) => {
      const color = DAY_COLORS[d.date] || "#888";
      const pts = geo[d.date];
      if (state.layers.days && pts && !state.hiddenDays.has(d.date)) {
        pts.forEach((pt) => allPts.push(pt));
        L.polyline(pts, { color, weight: 4, opacity: 0.85, lineCap: "round" }).addTo(state.layerGroup)
          .bindPopup(
            "<h4>Day " + d.no + " · " + esc(isoDM(d.date)) + "</h4><p>" + esc(d.title) + "</p>" +
            '<div class="pop-meta">' + Math.round(dayTotals(d).km) + " km · " + fmtH(dayTotals(d).min) + " winter</div>"
          );
        legend.push({ color, label: "D" + d.no + " · " + isoDM(d.date) });
      }
    });

    if (state.layers.stops) {
      PLACES.filter((p) => p.routes.includes(state.route) && p.days.some((dt) => days.some((d) => d.date === dt))).forEach((p) => {
        const inDay = p.days.some((dt) => days.some((d) => d.date === dt));
        if (!inDay) return;
        const color = DAY_COLORS[p.days[0]] || "#37e0c1";
        L.marker([p.lat, p.lng], { icon: pinIcon(color, "") })
          .addTo(state.layerGroup)
          .bindPopup(
            "<h4>" + esc(p.name) + "</h4><p>" + esc(p.desc_en) + "</p>" +
            '<div class="pop-meta">' + esc(TYPE_LABEL[p.type] || p.type) + " · " + p.mins + " min · " + esc(p.price) + "</div>" +
            '<div style="margin-top:8px"><a href="' + navLink(p.lat, p.lng) + '" target="_blank" rel="noopener">Open in Maps →</a></div>'
          );
      });
    }

    if (state.layers.alt) {
      PLACES.filter((p) => p.alt).forEach((p) => {
        L.circleMarker([p.lat, p.lng], {
          radius: 6, color: "#ffb45c", weight: 2, fillColor: "#ffb45c", fillOpacity: 0.25, dashArray: "3 3",
        }).addTo(state.layerGroup).bindPopup(
          "<h4>☂ " + esc(p.name) + "</h4><p>" + esc(p.desc_en) + "</p><div class='pop-meta'>bad-weather option</div>"
        );
      });
    }

    if (state.layers.stays) {
      STAYS.filter((s) => Object.keys(DaysNights()).some((dt) => s.nights.includes(dt))).forEach((s) => {
        L.marker([s.lat, s.lng], { icon: pinIcon("#f2d16b", "🛏") })
          .addTo(state.layerGroup)
          .bindPopup(
            "<h4>" + esc(s.name) + "</h4><p>" + esc(s.town) + " · " + esc(s.tier) + "</p>" +
            '<div class="pop-meta">€' + s.lo + "–" + s.hi + " / night</div>" +
            '<div style="margin-top:8px"><a href="https://www.booking.com/searchresults.html?ss=' +
            encodeURIComponent(s.booking) + '" target="_blank" rel="noopener">Check availability →</a></div>'
          );
      });
    }

    $("#mapLegend").innerHTML = legend.map((l) => '<div><i style="background:' + l.color + '"></i>' + esc(l.label) + "</div>").join("");
    $("#mapDayToggles").innerHTML =
      '<span class="map-label">Days</span>' +
      days.filter((d) => d.segments.length).map((d) =>
        '<div class="day-toggle' + (state.hiddenDays.has(d.date) ? " off" : "") + '" data-day="' + d.date + '">' +
        '<span class="sw" style="background:' + (DAY_COLORS[d.date] || "#888") + '"></span>D' + d.no + " " + esc(isoDM(d.date)) + "</div>"
      ).join("");

    $$("#mapDayToggles .day-toggle").forEach((el) =>
      el.addEventListener("click", () => {
        const dt = el.dataset.day;
        if (state.hiddenDays.has(dt)) state.hiddenDays.delete(dt);
        else state.hiddenDays.add(dt);
        drawMap();
      })
    );

    if (state.needFit && allPts.length) {
      map.fitBounds(L.latLngBounds(allPts.map((p) => [p[0], p[1]])).pad(0.08), { animate: false });
      state.needFit = false;
    }
  }

  function DaysNights() {
    const o = {};
    daysFor(state.route).forEach((d) => (o[d.date] = true));
    return o;
  }

  function focusDay(date) {
    if (!state.map) return;
    const geo = (window.GEO && GEO[state.route]) || {};
    const pts = geo[date];
    if (!pts) return;
    const b = L.latLngBounds(pts.map((p) => [p[0], p[1]]));
    state.map.fitBounds(b.pad(0.25), { animate: true, duration: 0.8 });
  }

  /* ---------------- stays ---------------- */
  function renderStays() {
    const nights = DaysNights();
    const list = STAYS.filter((s) => s.nights.some((n) => nights[n]));
    const towns = [];
    list.forEach((s) => {
      if (!towns.includes(s.town)) towns.push(s.town);
    });

    $("#stayFilters").innerHTML = ["all", "budget", "mid", "comfort"]
      .map((t) => '<button class="chip' + (state.stayTier === t ? " on" : "") + '" data-tier="' + t + '">' +
        (t === "all" ? "All price ranges" : t.charAt(0).toUpperCase() + t.slice(1)) + "</button>").join("");

    const shown = list.filter((s) => state.stayTier === "all" || s.tier === state.stayTier);
    $("#stayCount").textContent = shown.length + " options · " + new Set(shown.map((s) => s.town)).size + " locations";

    $("#stayGroups").innerHTML = towns
      .map((town) => {
        const items = shown.filter((s) => s.town === town);
        if (!items.length) return "";
        const isoNights = items[0].nights.filter((n) => nights[n]);
        return (
          '<section><div class="stay-group-head"><h3>' + esc(town) + "</h3><span>" +
          isoNights.map((n) => esc(isoDM(n))).join(" · ") + " · " + items.length + " options</span></div>" +
          '<div class="stay-grid">' +
          items.map((s) =>
            '<div class="stay-card"><div class="stay-top"><h4>' + esc(s.name) + "</h4>" +
            '<span class="stay-price">€' + s.lo + "–" + s.hi + "</span></div>" +
            (s.tier === "comfort" ? '<span class="stay-badge">comfort</span>' : "") +
            '<p class="stay-notes he" dir="rtl">' + esc(s.note_he) + "</p>" +
            '<div class="stay-actions"><a class="btn tiny ghost" href="https://www.booking.com/searchresults.html?ss=' +
            encodeURIComponent(s.booking) + '" target="_blank" rel="noopener">Availability</a>' +
            '<a class="btn tiny ghost" href="' + navLink(s.lat, s.lng) + '" target="_blank" rel="noopener">Map</a></div></div>'
          ).join("") +
          "</div></section>"
        );
      })
      .join("");

    $$("#stayFilters .chip").forEach((b) =>
      b.addEventListener("click", () => {
        state.stayTier = b.dataset.tier;
        renderStays();
      })
    );
  }

  /* ---------------- attractions ---------------- */
  function initFilters() {
    const types = [...new Set(PLACES.map((p) => p.type))].sort();
    $("#fType").innerHTML = '<option value="">All types</option>' +
      types.map((t) => '<option value="' + t + '">' + esc(TYPE_LABEL[t] || t) + "</option>").join("");
    const days = daysFor("south");
    $("#fDay").innerHTML = '<option value="">All days</option>' +
      days.filter((d) => d.no > 0).map((d) => '<option value="' + d.date + '">D' + d.no + " · " + esc(isoDM(d.date)) + "</option>").join("");
    $("#fRoute").innerHTML = '<option value="">All routes</option>' +
      ROUTES.map((r) => '<option value="' + r.id + '">' + esc(r.code + " · " + r.name) + "</option>").join("");
    $("#fWeather").innerHTML = '<option value="">Any winter condition</option>' +
      '<option value="good">Easy — any weather</option><option value="caution">Careful — ice / wind</option>' +
      '<option value="guide">Guided only</option>';

    const on = (el, key) => el.addEventListener("input", () => { state.filters[key] = el.value; renderCards(); });
    on($("#searchBox"), "q");
    on($("#fType"), "type");
    on($("#fDay"), "day");
    on($("#fRoute"), "route");
    on($("#fWeather"), "weather");
    $("#resetFilters").addEventListener("click", () => {
      state.filters = { q: "", type: "", day: "", route: "", weather: "" };
      $("#searchBox").value = ""; $("#fType").value = ""; $("#fDay").value = ""; $("#fRoute").value = ""; $("#fWeather").value = "";
      renderCards();
    });
  }

  function renderCards() {
    const f = state.filters;
    const q = f.q.trim().toLowerCase();
    const list = PLACES.filter((p) => {
      if (f.type && p.type !== f.type) return false;
      if (f.day && !p.days.includes(f.day)) return false;
      if (f.route && !p.routes.includes(f.route)) return false;
      if (f.weather && p.winter !== f.weather) return false;
      if (q) {
        const hay = (p.name + " " + p.sub + " " + p.desc_en + " " + p.desc_he + " " + p.type).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $("#filterStatus").textContent = list.length + " of " + PLACES.length + " places" +
      (f.day ? " · day " + f.day : "") + (f.route ? " · route " + routeObj(f.route).code : "");

    if (!list.length) {
      $("#cards").innerHTML = '<div class="empty">Nothing matches those filters. Try resetting — or search for “waterfall”.</div>';
      return;
    }

    $("#cards").innerHTML = list.map((p) => {
      const url = imgFor(p.img);
      const wl = p.winter === "good" ? "good" : p.winter === "guide" ? "guide" : "caution";
      const wtxt = p.winter === "good" ? "all weather" : p.winter === "guide" ? "guide required" : "ice / wind";
      return (
        '<article class="pcard">' +
        '<div class="pcard-img' + (url ? "" : " noimg") + '" data-label="' + esc(p.name) + '">' +
        (url ? '<img src="' + url + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.parentNode.classList.add(\'noimg\')" />' : "") +
        '<span class="wpill ' + wl + '">' + wtxt + "</span></div>" +
        '<div class="pcard-body"><div class="pcard-head"><h3>' + esc(p.name) + '</h3><span class="pcard-type">' +
        esc(TYPE_LABEL[p.type] || p.type) + "</span></div>" +
        '<p class="muted small" style="margin:0">' + esc(p.sub) + "</p>" +
        '<p class="pcard-desc he" dir="rtl">' + esc(p.desc_he) + "</p>" +
        '<div class="pcard-meta"><span>visit <b>' + p.mins + " min</b></span><span>cost <b>" + esc(p.price) + "</b></span>" +
        '<span>day ' + (p.days.length ? daysFor("south").filter((d) => p.days.includes(d.date)).map((d) => "D" + d.no).join(", ") : "flex") + "</span></div>" +
        '<div class="pcard-actions"><a class="btn tiny ghost" href="' + navLink(p.lat, p.lng) + '" target="_blank" rel="noopener">Navigate</a>' +
        '<button class="btn tiny ghost" data-detail="' + p.id + '">Details</button></div>' +
        "</div></article>"
      );
    }).join("");

    $$("[data-detail]").forEach((b) =>
      b.addEventListener("click", () => {
        const p = PLACES.find((x) => x.id === b.dataset.detail);
        toast(p.name + " — " + p.tips_he.slice(0, 120) + (p.tips_he.length > 120 ? "…" : ""));
      })
    );
  }

  /* ---------------- NYE ---------------- */
  function renderNYE() {
    $("#nyeTimeline").innerHTML = NYE.timeline
      .map((s) => '<div class="nye-step' + (s.hot ? " hot" : "") + '"><time>' + esc(s.t) + "</time><b>" + esc(s.title) +
        "</b><p>" + esc(s.body) + "</p></div>").join("");
    $("#bonfireList").innerHTML = NYE.bonfires.map((b) => "<li><b>" + esc(b.name) + "</b> — " + esc(b.note) + "</li>").join("");
    $("#viewpointList").innerHTML = NYE.viewpoints.map((b) => "<li><b>" + esc(b.name) + "</b> — " + esc(b.note) + "</li>").join("");
    $("#jan1List").innerHTML = NYE.jan1.map((b) => "<li><b>" + esc(b.name) + "</b> — " + esc(b.note) + "</li>").join("");
    $("#nyeBookList").innerHTML = NYE.booking.map((b) => "<li><b>" + esc(b.name) + "</b> — " + esc(b.note) + "</li>").join("");
  }

  /* ---------------- essentials ---------------- */
  function renderEssentials() {
    $("#carList").innerHTML = ESSENTIALS.car.map((x) => "<li><b>" + esc(x.name) + "</b> — " + esc(x.note) + "</li>").join("");
    $("#rulesList").innerHTML = ESSENTIALS.rules.map((x) => "<li><b>" + esc(x.name) + "</b> — " + esc(x.note) + "</li>").join("");
    $("#linkList").innerHTML = ESSENTIALS.links.map((x) =>
      '<li><a href="' + x.url + '" target="_blank" rel="noopener"><span class="lnk-en">' + esc(x.name) + "</span><span>" + esc(x.note) + "</span></a></li>").join("");

    $("#weatherPlaybook").innerHTML = ESSENTIALS.weatherPlaybook.map((w) =>
      "<details class='acc'><summary>" + esc(w.q) + "</summary><div class='acc-body'>" + esc(w.a) + "</div></details>").join("");

    const a = ESSENTIALS.aurora;
    $("#auroraBox").innerHTML =
      '<p class="he" dir="rtl" style="font-size:.9rem">' + esc(a.intro_he) + "</p>" +
      '<div class="aurora-scale">' + [0, 1, 2, 3, 4, 5, 6, 7].map((k) =>
        '<i class="' + (k >= 3 && k <= 5 ? "on" : "") + '">' + k + "</i>").join("") + "</div>" +
      '<ul class="clean tight">' + a.factors.map((f) => "<li><b>" + esc(f.k) + "</b> — " + esc(f.v) + "</li>").join("") + "</ul>" +
      '<p class="muted tiny" style="margin-top:.8rem">' + esc(a.camera) + "</p>";

    $("#packList").innerHTML = ESSENTIALS.pack.map((p) => "<span>" + esc(p) + "</span>").join("");
    $("#holidayList").innerHTML = ESSENTIALS.holidays.map((h) => "<li><b>" + esc(h.name) + "</b> — " + esc(h.note) + "</li>").join("");

    $("#verifiedList").innerHTML = SOURCES.verified.map((v) => "<li><b>" + esc(v.name) + "</b><br><span class='muted tiny'>" + esc(v.src) + "</span></li>").join("");
    $("#assumptionList").innerHTML = SOURCES.assumptions.map((v) => "<li><b>" + esc(v.name) + "</b> — " + esc(v.note) + "</li>").join("");
    $("#srcLinks").innerHTML = SOURCES.links.map((l) => '<a href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.name) + "</a>").join("");
  }

  /* ---------------- cost ---------------- */
  function renderCost() {
    const c = ESSENTIALS.costs;
    const t = c.tiers[state.tier];
    const pax = state.pax;
    const rooms = Math.ceil(pax / 2);
    const nights = 7;
    const foodMult = [1, 1.15, 1.45, 1.85][state.food];

    const hotel = t.hotel * nights * rooms;
    const food = Math.round(t.food * pax * nights * foodMult);
    const car = t.car * state.carDays;
    const fixed = c.fixed;
    const fixedSum = fixed.reduce((a, x) => a + x.eur, 0);
    // per-person items scale with travellers
    const perPerson = fixed.filter((f) => /tour|Lagoon|dinner/.test(f.name)).reduce((a, x) => a + x.eur, 0);
    const fixedScaled = fixedSum - perPerson + perPerson * (pax / 2);
    const total = hotel + food + car + fixedScaled;

    $("#paxVal").textContent = pax;
    $("#carDaysVal").textContent = state.carDays;
    $("#foodVal").textContent = c.foodLabel[state.food];

    $("#costTable").innerHTML =
      '<div class="cost-row"><span>Accommodation<span class="sub">' + rooms + " room(s) × " + nights + " nights × €" + t.hotel + "</span></span><b>€" + hotel.toLocaleString("en-US") + "</b></div>" +
      '<div class="cost-row"><span>Food & drink<span class="sub">' + c.foodLabel[state.food] + " · €" + t.food + " pp/day</span></span><b>€" + food.toLocaleString("en-US") + "</b></div>" +
      '<div class="cost-row"><span>4x4 rental<span class="sub">' + state.carDays + " days × €" + t.car + " incl. gravel/ash insurance</span></span><b>€" + car.toLocaleString("en-US") + "</b></div>" +
      fixed.map((f) => '<div class="cost-row"><span>' + esc(f.name) + '<span class="sub">' + esc(f.note) + "</span></span><b>€" + Math.round(f.eur * (/tour|Lagoon|dinner/.test(f.name) ? pax / 2 : 1)) + "</b></div>").join("") +
      '<div class="cost-row total"><span>Total<span class="sub">≈ €' + Math.round(total / pax).toLocaleString("en-US") + " per person</span></span><b>€" + Math.round(total).toLocaleString("en-US") + "</b></div>";

    $$("#tierSeg button").forEach((b) => b.classList.toggle("on", b.dataset.tier === state.tier));
  }

  /* ---------------- nav / misc ---------------- */
  function initNav() {
    const links = $$(".nav a");
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const onScroll = () => {
      $("#topbar").classList.toggle("scrolled", window.scrollY > 40);
      let current = "";
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top <= 140) current = "#" + s.id;
      });
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === current));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    $("#menuBtn").addEventListener("click", () => {
      const m = $("#mobileMenu");
      m.hidden = !m.hidden;
      $("#menuBtn").setAttribute("aria-expanded", m.hidden ? "false" : "true");
    });
    $("#mobileMenu").innerHTML = links.map((a) => '<a href="' + a.getAttribute("href") + '">' + a.textContent + "</a>").join("");
    $$("#mobileMenu a").forEach((a) => a.addEventListener("click", () => ($("#mobileMenu").hidden = true)));

    $("#routeQuick").addEventListener("click", () => {
      const ids = ROUTES.map((r) => r.id);
      const i = ids.indexOf(state.route);
      setRoute(ids[(i + 1) % ids.length]);
      toast("Switched to " + routeObj(state.route).name);
    });

    $("#expandAll").addEventListener("click", () => {
      const anyClosed = $$(".day").some((d) => !d.classList.contains("open"));
      $$(".day").forEach((d) => {
        d.classList.toggle("open", anyClosed);
        const h = d.querySelector(".day-head");
        if (h) h.setAttribute("aria-expanded", anyClosed ? "true" : "false");
      });
      $("#expandAll").textContent = anyClosed ? "Collapse all" : "Expand all";
    });

    ["lyrDays", "lyrStops", "lyrStays", "lyrAlt"].forEach((id) => {
      const el = $("#" + id);
      el.addEventListener("change", () => {
        state.layers[id.replace("lyr", "").toLowerCase()] = el.checked;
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

    ["paxRange", "carDaysRange", "foodRange"].forEach((id) =>
      $("#" + id).addEventListener("input", (e) => {
        const v = +e.target.value;
        if (id === "paxRange") state.pax = v;
        if (id === "carDaysRange") state.carDays = v;
        if (id === "foodRange") state.food = v;
        renderCost();
      })
    );
    $$("#tierSeg button").forEach((b) =>
      b.addEventListener("click", () => {
        state.tier = b.dataset.tier;
        renderCost();
      })
    );
  }

  function setRoute(id) {
    state.route = id;
    state.hiddenDays.clear();
    state.needFit = true;
    renderHero();
    renderStats();
    renderRoutes();
    renderItinerary();
    renderStays();
    drawMap();
    renderCards();
    $$(".route-tab").forEach((t) => t.classList.toggle("on", t.dataset.route === id));
  }

  /* ---------------- boot ---------------- */
  function boot() {
    renderHero();
    renderStats();
    renderRoutes();
    renderItinerary();
    initFilters();
    renderCards();
    renderStays();
    renderNYE();
    renderEssentials();
    renderCost();
    initNav();
    initMap();

    document.addEventListener("click", (e) => {
      const tab = e.target.closest(".route-tab");
      if (tab) setRoute(tab.dataset.route);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

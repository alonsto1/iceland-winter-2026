/* ============================================================
   app.js — rendering + interaction
   All trip statistics are DERIVED from window.DAYS segments.
   Nothing on the page is a hand-typed total.
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const state = {
    route: "balanced",
    base: "dark",
    layers: { days: true, stops: true, stays: true, springs: true, gems: true, alt: false },
    hiddenDays: new Set(),
    filters: { q: "", type: "", day: "", route: "", weather: "" },
    stayTier: "all",
    tier: "mid",
    pax: 2,
    carDays: 6,
    food: 1,
    map: null,
    tiles: {},
    needFit: true,
  };

  /* ---------------- helpers ---------------- */
  const WINTER = 1.3;
  const winterMin = (m) => Math.round((m * WINTER) / 5) * 5;
  const fmtKm = (n) => Math.round(n).toLocaleString("en-US") + " km";
  const fmtH = (min) => {
    const h = Math.floor(min / 60);
    const m = Math.round(min % 60);
    return m ? h + "h " + m + "m" : h + "h";
  };
  const routeObj = (id) => ROUTES.find((r) => r.id === id) || ROUTES[0];
  const daysFor = (id) => (DAYS[id] || []).slice().sort((a, b) => a.date.localeCompare(b.date));

  function dayStats(d) {
    const km = d.segments.reduce((s, x) => s + (x.km || 0), 0);
    const summer = d.segments.reduce((s, x) => s + (x.min || 0), 0);
    return { km, summer, winter: winterMin(summer) };
  }

  /** Everything the route cards show, computed once from the day list. */
  function routeStats(id) {
    const days = daysFor(id);
    const tour = days.filter((d) => d.date !== "2026-12-25" && d.date !== "2027-01-01");
    const airport = days.filter((d) => d.date === "2027-01-01");
    const sum = (arr, k) => arr.reduce((a, d) => a + dayStats(d)[k], 0);
    const perDay = tour.map((d) => ({ date: d.date, no: d.no, ...dayStats(d) }));
    const maxDay = perDay.reduce((a, b) => (b.winter > a.winter ? b : a), perDay[0]);
    const over4 = perDay.filter((d) => d.winter >= 240).length;
    const bases = new Set(days.filter((d) => d.base && d.base !== "—").map((d) => d.base));
    const nights = days.filter((d) => d.date !== "2027-01-01").length;
    return {
      days,
      tourDays: tour.length,
      tourKm: sum(tour, "km"),
      tourMin: sum(tour, "winter"),
      airportKm: sum(airport, "km"),
      airportMin: sum(airport, "winter"),
      totalKm: sum(days, "km"),
      totalMin: sum(days, "winter"),
      perDay,
      maxDay,
      over4,
      bases: bases.size,
      baseList: [...bases],
      nights,
      avgMin: Math.round(sum(tour, "winter") / tour.length),
    };
  }

  const nextDay = (iso) => {
    const d = new Date(iso + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10);
  };

  /** Consecutive runs of nights for a stay, within the currently selected route. */
  const BASE_ALIAS = { Hnappavellir: "Hali", "Höfðabrekka": "Vík", Hellnar: "Hellnar" };
  function baseMatches(base, town) {
    const t = (BASE_ALIAS[town] || town).toLowerCase();
    const b = String(base || "").toLowerCase();
    return b.includes(t) || t.includes(b);
  }

  function stayRuns(stay) {
    // Only the nights this route actually spends in that town — not every
    // night the property is listed for across all routes.
    const active = new Set(
      daysFor(state.route)
        .filter((d) => d.base && d.base !== "—" && baseMatches(d.base, stay.town))
        .map((d) => d.date)
    );
    const nights = stay.nights.filter((n) => active.has(n) && n !== "2027-01-01").sort();
    const runs = [];
    let cur = null;
    nights.forEach((n) => {
      if (cur && nextDay(cur.out) === n) { cur.out = n; cur.n += 1; }
      else { cur = { in: n, out: n, n: 1 }; runs.push(cur); }
    });
    return runs;
  }

  // Deep links carry the real dates so the user lands on live availability, not a
  // generic search. No scraping: Booking answers non-browser clients with a 202
  // challenge, Airbnb serves a captcha, and both forbid it in their terms.
  function bookingUrl(stay, cin, cout) {
    const p = new URLSearchParams({
      ss: stay.name + ", " + stay.town,
      checkin: cin, checkout: cout,
      group_adults: "2", no_rooms: "1",
      selected_currency: "EUR", lang: "en-gb",
    });
    if (stay.flex) p.set("nflt", "fc=1");
    return "https://www.booking.com/searchresults.html?" + p.toString();
  }

  function airbnbUrl(town, cin, cout) {
    const place = town.replace(/\s+/g, "-") + "--Iceland";
    const p = new URLSearchParams({ checkin: cin, checkout: cout, adults: "2", currency: "EUR" });
    return "https://www.airbnb.com/s/" + encodeURIComponent(place) + "/homes?" + p.toString();
  }

  const isoDow = (iso) =>
    new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" });
  const isoDM = (iso) => {
    const d = new Date(iso + "T12:00:00Z");
    return d.getUTCDate() + " " + d.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });
  };
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const SPRING_IMG = {
    hrunalaug: "hrunalaug", seljavallalaug: "seljavallalaug", secret_lagoon: "secret_lagoon",
    vik_pool: "vik", laugarvatn_fontana: "laugarvatn_fontana", klaustur_pool: null,
    hofn_pool: null, sky_lagoon: "sky_lagoon", reykjadalur: "reykjadalur",
  };
  const PLACE_IMG = {
    faxi: "faxi", skalholt: "skalholt", kvernufoss: "kvernufoss", fjallsarlon: "fjallsarlon",
    hrunalaug: "hrunalaug", laugarvatn_fontana: "laugarvatn_fontana", vik_pool: "vik",
  };

  function imgFor(key) {
    const v = window.IMG && IMG[key];
    return v ? v.url : null;
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._h);
    t._h = setTimeout(() => (t.hidden = true), 2800);
  }

  const navLink = (lat, lng) =>
    "https://www.google.com/maps/dir/?api=1&destination=" + lat + "," + lng;

  const pct = (m, start, end) => Math.max(0, Math.min(100, ((m - start) / (end - start)) * 100));

  /* ---------------- hero ---------------- */
  function renderHero() {
    if (!$("#heroFacts")) return;
    const r = routeObj(state.route);
    const s = routeStats(state.route);
    const rvk = SUN.forDate("2026-12-26", 64.1466, -21.9123);
    const facts = [
      { b: "7", s: "nights" },
      { b: Math.round(s.totalKm).toLocaleString("en-US"), s: "km driven" },
      { b: Math.round(s.totalMin / 60) + "h", s: "behind the wheel" },
      { b: rvk.dayLength, s: "daylight on 26 Dec" },
      { b: fmtH(s.maxDay.winter), s: "longest day" },
    ];
    $("#heroFacts").innerHTML = facts
      .map((f) => '<div class="fact"><b>' + esc(f.b) + "</b><span>" + esc(f.s) + "</span></div>")
      .join("");
    $("#routeQuickName") && ($("#routeQuickName").textContent = r.name);
    const bg = imgFor("aurora_iceland") || imgFor("myvatn") || imgFor("hero_iceland");
    if (bg) $("#heroBg").style.backgroundImage = "url('" + bg + "')";
  }

  /* ---------------- overview ---------------- */
  function renderStats() {
    if (!$("#statGrid")) return;
    const s = routeStats(state.route);
    const first = SUN.forDate("2026-12-26", 64.1466, -21.9123);
    const last = SUN.forDate("2027-01-01", 64.1466, -21.9123);
    const gain = (last.setMin - last.riseMin) - (first.setMin - first.riseMin);

    const stats = [
      { b: Math.round(s.tourKm).toLocaleString("en-US") + " km", s: "tour driving", i: "26–31 Dec · " + Math.round(s.avgMin / 60 * 10) / 10 + "h average per day" },
      { b: Math.floor(s.totalMin / 60) + "h " + (s.totalMin % 60) + "m", s: "total winter driving", i: "incl. " + fmtH(s.airportMin) + " airport transfer" },
      { b: fmtH(s.maxDay.winter), s: "longest single day", i: isoDM(s.maxDay.date) + " · " + Math.round(s.maxDay.km) + " km" },
      { b: s.bases, s: "overnight bases", i: s.nights + " nights · " + s.over4 + " day(s) at 4h+" },
    ];
    $("#statGrid").innerHTML = stats
      .map((x) => '<div class="stat"><b>' + esc(x.b) + "</b><span>" + esc(x.s) + "</span><i>" + esc(x.i) + "</i></div>")
      .join("");

    // daylight chart for the selected route
    const rows = s.days
      .filter((d) => d.date !== "2026-12-25")
      .map((d) => {
        const t = SUN.forDate(d.date, d.lat, d.lng);
        return (
          '<div class="dl-row" title="' + esc(d.base) + '">' +
          '<span class="dl-lbl">' + esc(isoDM(d.date)) + "</span>" +
          '<span class="dl-track">' +
          '<i class="dl-tw" style="left:' + pct(t.dawnMin, 540, 1020) + "%;width:" + (pct(t.duskMin, 540, 1020) - pct(t.dawnMin, 540, 1020)) + '%"></i>' +
          '<i class="dl-sun" style="left:' + pct(t.riseMin, 540, 1020) + "%;width:" + (pct(t.setMin, 540, 1020) - pct(t.riseMin, 540, 1020)) + '%"></i>' +
          "</span>" +
          '<span class="dl-lbl">' + esc(t.sunriseStr) + "–" + esc(t.sunsetStr) + "</span>" +
          "</div>"
        );
      });
    $("#daylightChart").innerHTML = rows.join("") +
      '<p class="muted tiny" style="margin:.6rem 0 0">Daylight gained over the week: +' + gain + " min. Civil twilight adds roughly 80 minutes at each end.</p>";

    // driving model
    $("#driveFormula").innerHTML = ESSENTIALS.drivingModel
      .map((d) => "<li><span>" + esc(d.k) + "</span><b>" + esc(d.v) + "</b></li>")
      .join("");

    // recommendation
    const r = routeObj(state.route);
    $("#verdictCard").innerHTML =
      '<h3><span class="badge">' + (r.recommended ? "★ Recommended" : "Alternative") + "</span> " +
      esc(r.name) + " — " + esc(r.tagline) + "</h3>" +
      '<p class="he" dir="rtl" style="margin-bottom:0">' + esc(r.verdict_he) + "</p>";
  }

  /* ---------------- routes ---------------- */
  function renderRoutes() {
    if (!$("#routeTabs")) return;
    $("#routeTabs").innerHTML = ROUTES.map((r) => {
      const s = routeStats(r.id);
      return (
        '<button class="route-tab' + (r.id === state.route ? " on" : "") + '" data-route="' + r.id + '">' +
        (r.recommended ? '<span class="rt-flag">recommended</span>' : "") +
        '<span class="rt-name">' + esc(r.code + " · " + r.name) + "</span>" +
        '<span class="rt-meta">' + Math.round(s.tourKm) + " km · " + Math.round(s.tourMin / 60) + "h · max " +
        fmtH(s.maxDay.winter) + "</span>" +
        "</button>"
      );
    }).join("");

    const r = routeObj(state.route);
    const s = routeStats(state.route);

    const budget = s.perDay
      .filter((d) => d.km > 0)
      .map((d) => {
        const day = daysFor(state.route).find((x) => x.date === d.date);
        const t = SUN.forDate(d.date, day.lat, day.lng);
        const usable = (t.duskMin - t.dawnMin) / 60;
        const ratio = Math.min(100, (d.winter / 60 / usable) * 100);
        const cls = d.winter > 240 ? "bad" : d.winter > 180 ? "warn" : "good";
        return (
          '<div class="budget-row">' +
          '<span class="b-day">D' + d.no + "</span>" +
          '<span class="b-km">' + Math.round(d.km) + " km</span>" +
          '<span class="b-bar"><i class="' + cls + '" style="width:' + Math.max(6, ratio) + '%"></i></span>' +
          '<span class="b-h">' + fmtH(d.winter) + "</span>" +
          '<span class="b-light">of ' + usable.toFixed(1) + "h light</span>" +
          "</div>"
        );
      })
      .join("");

    $("#routePanel").innerHTML =
      '<div class="rp-top"><div class="rp-main">' +
      '<div class="rp-title"><h3>' + esc(r.name) + '</h3><span class="badge' + (r.recommended ? "" : " alt") + '">' +
      (r.recommended ? "Best overall" : "Alternative") + "</span></div>" +
      '<p class="muted small" style="margin:0">' + esc(r.name_he) + " · " + esc(r.character) + "</p>" +
      '<div class="rp-metrics">' +
      [[Math.round(s.tourKm) + " km", "tour distance"], [Math.round(s.tourMin / 60) + "h", "winter driving"],
       [fmtH(s.avgMin), "average day"], [fmtH(s.maxDay.winter), "longest day"], [s.bases, "bases"]]
        .map((m) => '<div class="rp-metric"><b>' + esc(m[0]) + "</b><span>" + esc(m[1]) + "</span></div>").join("") +
      "</div>" +
      '<p class="he" dir="rtl">' + esc(r.summary_he) + "</p>" +
      '<p class="he" dir="rtl" style="color:var(--txt)">' + esc(r.why_he) + "</p>" +
      '<div class="pros-cons"><div class="pc good"><h4>Works</h4><ul>' +
      r.pros.map((p) => "<li>" + esc(p) + "</li>").join("") +
      '</ul></div><div class="pc bad"><h4>Costs</h4><ul>' +
      r.cons.map((p) => "<li>" + esc(p) + "</li>").join("") +
      "</ul></div></div></div>" +
      '<div class="rp-side"><h4 class="side-h">Driving budget</h4>' +
      '<p class="muted tiny" style="margin:0 0 12px">Each bar is winter driving time against that day\'s usable light. Amber above 3 h, red above 4 h.</p>' +
      budget +
      '<div class="mini warn" style="margin-top:16px"><h4>Where you sleep</h4><p style="margin:0">' +
      esc(s.baseList.join(" → ")) + "</p></div>" +
      '<div class="mini aurora" style="margin-top:10px"><h4>Nights</h4><p style="margin:0">' +
      s.nights + " nights, " + s.bases + " bases — you unpack " + (s.bases - 1) + " time(s) beyond the first night.</p></div>" +
      "</div></div>";

    // comparison
    const rows = [
      ["Tour distance (26–31 Dec)", (x) => Math.round(routeStats(x.id).tourKm) + " km"],
      ["Total including airport", (x) => Math.round(routeStats(x.id).totalKm) + " km"],
      ["Winter driving", (x) => Math.round(routeStats(x.id).totalMin / 60) + " h"],
      ["Average day", (x) => fmtH(routeStats(x.id).avgMin)],
      ["Longest day", (x) => fmtH(routeStats(x.id).maxDay.winter)],
      ["Days at 4 h or more", (x) => routeStats(x.id).over4],
      ["Overnight bases", (x) => routeStats(x.id).bases],
      ["Glacier lagoon", (x) => (x.id === "slow" ? "—" : "✓")],
      ["Ice cave", (x) => (x.id === "slow" ? "Katla (from Vík)" : "Vatnajökull")],
      ["Glacier walk", (x) => (x.id === "slow" ? "✓" : x.id === "adventure" ? "optional" : "—")],
      ["Risk", (x) => '<span class="risk-bar">' + [1, 2, 3].map((i) =>
        "<i class='" + (i <= x.risk ? "on" + x.risk : "") + "'></i>").join("") + "</span>"],
    ];
    $("#cmpTable").innerHTML =
      "<thead><tr><th>Metric</th>" + ROUTES.map((x) => "<th>" + esc(x.code + " · " + x.name) + "</th>").join("") + "</tr></thead><tbody>" +
      rows.map((row) => "<tr><td>" + esc(row[0]) + "</td>" + ROUTES.map((x) => "<td>" + row[1](x) + "</td>").join("") + "</tr>").join("") +
      "</tbody>";
  }

  /* ---------------- itinerary ---------------- */
  function daylightBar(d) {
    const t = SUN.forDate(d.date, d.lat, d.lng);
    const start = 570, end = 1020;
    const ticks = [10, 11, 12, 13, 14, 15, 16]
      .map((h) => '<i class="tick" style="left:' + pct(h * 60, start, end) + '%"></i>').join("");
    const scale = [10, 11, 12, 13, 14, 15, 16]
      .map((h) => '<span style="left:' + pct(h * 60, start, end) + '%">' + h + ":00</span>").join("");
    return (
      '<div class="dl-bar">' +
      '<i class="seg-tw" style="left:' + pct(t.dawnMin, start, end) + "%;width:" + (pct(t.duskMin, start, end) - pct(t.dawnMin, start, end)) + '%"></i>' +
      '<i class="seg-day" style="left:' + pct(t.riseMin, start, end) + "%;width:" + (pct(t.setMin, start, end) - pct(t.riseMin, start, end)) + '%"></i>' +
      ticks + "</div>" +
      '<div class="dl-scale">' + scale + "</div>" +
      '<div class="dl-note"><span>dawn ' + esc(t.dawnStr) + " · sunrise " + esc(t.sunriseStr) + "</span>" +
      "<span>daylight " + esc(t.dayLength) + "</span>" +
      "<span>sunset " + esc(t.sunsetStr) + " · dusk " + esc(t.duskStr) + "</span></div>"
    );
  }

  function dayHTML(d) {
    const st = dayStats(d);
    const t = SUN.forDate(d.date, d.lat, d.lng);
    const ex = (state.route === "balanced" && window.A_EXTRAS && A_EXTRAS[d.date]) || null;
    const swaps = (ex && ex.swaps) || [];
    const nights = (ex && ex.night) || [];

    const swapHTML = swaps.length
      ? '<div class="swap-block"><h4 class="blk-h">If the day goes wrong <span>' + swaps.length + ' swaps</span></h4><div class="swaps">' +
        swaps
          .map((s) => {
            const dmin = s.min ? (s.min > 0 ? "+" : "−") + Math.abs(s.min) + " min" : "±0 min";
            const dkm = s.km ? (s.km > 0 ? "+" : "−") + Math.abs(s.km) + " km" : "";
            return (
              '<div class="swap tone-' + esc(s.tone) + '">' +
              '<div class="swap-when">' + esc(s.when) + "</div>" +
              '<div class="swap-main"><b>' + esc(s.label) + '</b>' +
              '<span class="swap-rep">instead of ' + esc(s.replaces) + "</span>" +
              '<p>' + esc(s.detail) + "</p></div>" +
              '<div class="swap-delta"><span>' + dmin + "</span>" + (dkm ? "<i>" + dkm + "</i>" : "") + "</div>" +
              "</div>"
            );
          })
          .join("") +
        "</div></div>"
      : "";

    const nightHTML = nights.length
      ? '<div class="swap-block night-block"><h4 class="blk-h">After dark — hot water <span>sunset ' + esc(t.sunsetStr) + '</span></h4><div class="night-grid">' +
        nights
          .map((n) => {
            const p = n.id === "aurora_hali" ? null : PLACES.find((x) => x.id === n.id);
            const name = p ? p.name : "Aurora from Hali";
            const link = p ? ' <a href="' + navLink(p.lat, p.lng) + '" target="_blank" rel="noopener">map →</a>' : "";
            return (
              '<div class="night-card tone-' + esc(n.tone || "easy") + '"><div class="nc-top"><b>' + esc(name) + "</b><span>" + n.min + " min</span></div>" +
              '<p class="he" dir="rtl">' + esc(n.why) + "</p>" + link + "</div>"
            );
          })
          .join("") +
        "</div></div>"
      : "";

    const items = d.timeline
      .map((it) => {
        const cls = it.type === "drive" ? "drive" : it.type === "aurora" ? "aurora" : it.type === "meal" ? "meal" : "stop";
        const mark = it.type === "drive" ? "→" : it.type === "aurora" ? "✦" : it.type === "meal" ? "·" : "◆";
        return (
          '<div class="tl-item ' + cls + '"><div class="tl-time">' + esc(it.t) + '</div><span class="tl-dot"></span>' +
          '<div class="tl-body"><strong><span class="tl-mark">' + mark + "</span> " + esc(it.title) + "</strong>" +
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
      '<span class="day-title"><span class="dt-date">' + esc(isoDM(d.date)) + " · base: " + esc(d.base) + "</span>" +
      "<h3>" + esc(d.title) + "</h3>" +
      '<span class="day-meta">' +
      (st.km ? "<span>drive <b>" + Math.round(st.km) + " km</b> · " + fmtH(st.winter) + " winter</span>" : "<span>no driving</span>") +
      "<span>light <b>" + esc(t.dayLength) + "</b></span>" +
      (swaps.length ? "<span>swaps <b>" + swaps.length + "</b></span>" : "") +
      (d.depart && d.depart !== "—" ? "<span>depart <b>" + esc(d.depart) + "</b></span>" : "") +
      "</span></span>" +
      '<span class="day-right"><span class="day-sun">' + esc(t.sunriseStr) + " → " + esc(t.sunsetStr) + "</span>" +
      '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></span>' +
      "</button>" +
      '<div class="day-body">' +
      '<p class="he" dir="rtl" style="color:var(--dim);font-size:.9rem">' + esc(d.title_he) + "</p>" +
      daylightBar(d) +
      '<div class="tl">' + items + "</div>" +
      swapHTML +
      nightHTML +
      '<div class="grid-3 mini-grid">' +
      '<div class="mini warn"><h4>If the weather turns</h4><p class="he" dir="rtl">' + esc(d.fallback_he) + "</p></div>" +
      (d.aurora_he ? '<div class="mini aurora"><h4>Aurora</h4><p class="he" dir="rtl">' + esc(d.aurora_he) + "</p></div>" : "") +
      '<div class="mini"><h4>Cut first</h4><p class="he" dir="rtl">' + esc(d.cut) + "</p></div>" +
      "</div>" +
      '<div class="grid-2 mini-grid">' +
      '<div class="mini"><h4>Note</h4><p class="he" dir="rtl">' + esc(d.tip_he) + "</p></div>" +
      '<div class="mini"><h4>Book with flexibility</h4><p class="he" dir="rtl">' + esc(d.book_he) + "</p></div>" +
      "</div>" +
      "</div></article>"
    );
  }

  function renderItinerary() {
    if (!$("#days")) return;
    const r = routeObj(state.route);
    const s = routeStats(state.route);
    $("#itinTitle").textContent = r.name + " — " + Math.round(s.tourKm) + " km over " + s.tourDays + " driving days";
    $("#days").innerHTML = daysFor(state.route).map(dayHTML).join("");
    $$(".day-head").forEach((btn) =>
      btn.addEventListener("click", () => {
        const art = btn.closest(".day");
        const open = art.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) {
          const d = daysFor(state.route).find((x) => "day-" + x.id === art.id);
          if (d) focusDay(d.date);
        }
      })
    );
    $("#itinFootnote").innerHTML =
      "<b>איך לקרוא את לוח הזמנים:</b> כל שעה כאן היא הערכה עם מרווח, לא התחייבות. חלון האור בדצמבר הוא 11:00–15:35, " +
      "ולכן הנהיגה הארוכה (כשהיא קיימת) יושבת בבוקר החשוך והעצירות מתרכזות בין 10:45 ל־15:30. " +
      "אם יום מתעכב — מורידים את העצירה האחרונה, לא את הנהיגה. הגעה בחושך על כביש לא מוכר היא הסיכון הגדול בטיול, יותר מכל אטרקציה שתפספסו.";
  }

  /* ---------------- map ---------------- */
  function tileURL(kind) {
    return kind === "light"
      ? "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
      : "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  }

  function initMap() {
    if (!$("#map")) return;
    if (!window.L) {
      $("#map").innerHTML = '<div style="padding:40px;color:#93a6bb">Map library failed to load. Every place still has a Google Maps link.</div>';
      return;
    }
    const map = L.map("map", { center: [64.35, -19.6], zoom: 6, scrollWheelZoom: false });
    state.map = map;
    state.tiles.dark = L.tileLayer(tileURL("dark"), { maxZoom: 18, attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
    state.tiles.light = L.tileLayer(tileURL("light"), { maxZoom: 17, attribution: "&copy; OpenStreetMap &copy; OpenTopoMap (CC-BY-SA)" });
    state.layerGroup = L.layerGroup().addTo(map);
    document.getElementById("map").classList.add("map-dark");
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
    const dates = new Set(days.map((d) => d.date));
    const geo = (window.GEO && GEO[state.route]) || {};
    const legend = [];
    const allPts = [];

    days.forEach((d) => {
      const color = DAY_COLORS[d.date] || "#888";
      const pts = geo[d.date];
      if (state.layers.days && pts && !state.hiddenDays.has(d.date)) {
        pts.forEach((pt) => allPts.push(pt));
        L.polyline(pts, { color, weight: 4, opacity: 0.85, lineCap: "round" })
          .addTo(state.layerGroup)
          .bindPopup(
            "<h4>Day " + d.no + " · " + esc(isoDM(d.date)) + "</h4><p>" + esc(d.title) + "</p>" +
            '<div class="pop-meta">' + Math.round(dayStats(d).km) + " km · " + fmtH(dayStats(d).winter) + " winter</div>"
          );
        legend.push({ color, label: "D" + d.no + " · " + isoDM(d.date) });
      }
    });

    if (state.layers.stops) {
      PLACES.filter((p) => p.routes.includes(state.route) && p.days.some((dt) => dates.has(dt))).forEach((p) => {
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
        L.circleMarker([p.lat, p.lng], { radius: 6, color: "#ffb45c", weight: 2, fillColor: "#ffb45c", fillOpacity: 0.25, dashArray: "3 3" })
          .addTo(state.layerGroup)
          .bindPopup("<h4>☂ " + esc(p.name) + "</h4><p>" + esc(p.desc_en) + "</p><div class='pop-meta'>bad-weather option</div>");
      });
    }

    if (state.layers.springs && window.HOT_SPRINGS) {
      HOT_SPRINGS.forEach((sp) => {
        const far = !!sp.detour;
        const icon = far
          ? L.divIcon({ className: "", html: '<div class="pin pin-detour">♨</div>', iconSize: [26, 26], iconAnchor: [13, 13] })
          : pinIcon("#8b7bff", "♨");
        L.marker([sp.lat, sp.lng], { icon })
          .addTo(state.layerGroup)
          .bindPopup(
            "<h4>♨ " + esc(sp.name) + (far ? ' <span class="pop-far">long detour</span>' : "") + "</h4><p>" + esc(sp.town) + "</p>" +
            '<div class="pop-meta">' + esc(sp.temp) + " · " + esc(sp.price) + "</div>" +
            '<div class="pop-meta" style="margin-top:4px">' + esc(sp.hours) + "</div>" +
            (far ? '<div class="pop-meta pop-warn" style="margin-top:4px">↗ ' + esc(sp.detour) + "</div>" : "") +
            '<div style="margin-top:8px"><a href="' + navLink(sp.lat, sp.lng) + '" target="_blank" rel="noopener">Open in Maps →</a></div>'
          );
      });
      if (HOT_SPRINGS.some((sp) => sp.detour)) legend.push({ color: "#ffb45c", label: "Wild spring — long detour" });
    }

    if (state.layers.gems && window.GEMS) {
      GEMS.filter((g) => g.routes.includes(state.route) && g.days.some((dt) => dates.has(dt))).forEach((g) => {
        L.marker([g.lat, g.lng], {
          icon: L.divIcon({
            className: "",
            html: '<div class="pin gem-pin">◆</div>',
            iconSize: [30, 30],
            iconAnchor: [15, 15],
          }),
        })
          .addTo(state.layerGroup)
          .bindPopup(
            "<h4>◆ " + esc(g.name) + "</h4>" +
            '<p class="he" dir="rtl">' + esc(g.desc_he) + "</p>" +
            '<div class="pop-meta">' + esc(g.drive) + " · " + esc(g.hikeKm + " km walk") + " · " + esc(g.difficulty) + "</div>" +
            '<div class="pop-meta" style="margin-top:4px">' + (g.winter === "good" ? "all-weather stop" : "ice / wind — read the tip") + " · " + g.mins + " min</div>" +
            '<div style="margin-top:8px"><a href="' + navLink(g.lat, g.lng) + '" target="_blank" rel="noopener">Open in Maps →</a></div>'
          );
      });
    }

    if (state.layers.stays) {
      STAYS.filter((s) => !isBookedStay(s) && s.nights.some((n) => dates.has(n))).forEach((s) => {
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

    if (state.layers.gems && window.GEMS) legend.push({ color: "#ff7a59", label: "Wild gem" });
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

  function focusDay(date) {
    if (!state.map) return;
    const pts = ((window.GEO || {})[state.route] || {})[date];
    if (!pts) return;
    state.map.fitBounds(L.latLngBounds(pts.map((p) => [p[0], p[1]])).pad(0.25), { animate: true, duration: 0.8 });
  }

  /* ---------------- stays ---------------- */
  // Nights the traveller has already booked: 25 Dec (Keflavík) and 31 Dec
  // (Reykjavík). Properties that only cover those nights are not suggestions
  // any more — they are done, so the site stops offering them.
  const BOOKED_NIGHTS = new Set(["2026-12-25", "2026-12-31"]);
  const isBookedStay = (s) => s.nights.length > 0 && s.nights.every((n) => BOOKED_NIGHTS.has(n));

  function livePrice(stayId, cin, cout) {
    if (!window.PRICES || !PRICES.hotels) return null;
    const h = PRICES.hotels[stayId];
    if (!h || !h.rates) return null;
    const r = h.rates[cin + "|" + cout];
    return r && !r.error ? r : null;
  }

  function liveBadge(stay, cin, cout) {
    const p = livePrice(stay.id, cin, cout);
    if (!p) return '<span class="live-na">no live rate</span>';
    return (
      '<span class="live-price" title="' + esc(p.room + " · " + p.board) + '">€' + p.amount.toFixed(0) +
      ' <i>€' + p.perNight.toFixed(0) + "/night</i></span>"
    );
  }

  const BASE_TOWN = { "Vík í Mýrdal": "Vík", "Keflavík": "Keflavík", "Flúðir": "Flúðir", "Hali": "Hali", "Reykjavík": "Reykjavík" };
  const TOWN_BACKUPS = { "Flúðir": ["Selfoss", "Hella"], "Hali": ["Höfn"] };
  const BACKUP_NOTE = { "Selfoss": "20 min from Flúðir", "Hella": "30 min from Flúðir", "Höfn": "60 km east of Hali" };

  /** Consecutive nights with the same base = one booking block. */
  function routeStayBlocks() {
    const days = daysFor(state.route).filter((d) => d.base && d.base !== "—" && d.date !== "2027-01-01");
    const blocks = [];
    let cur = null;
    days.forEach((d) => {
      if (cur && cur.base === d.base && nextDay(cur.out) === d.date) {
        cur.out = d.date;
        cur.n += 1;
      } else {
        cur = { base: d.base, town: BASE_TOWN[d.base] || d.base, in: d.date, out: d.date, n: 1 };
        blocks.push(cur);
      }
    });
    return blocks;
  }

  function renderLiveSummary() {
    const box = $("#liveBox");
    if (!box) return;
    if (!window.PRICES) { box.innerHTML = ""; return; }

    const blocks = routeStayBlocks().filter((b) => !BOOKED_NIGHTS.has(b.in));
    const totalNights = blocks.reduce((a, b) => a + b.n, 0);
    let covered = 0;
    let total = 0;

    blocks.forEach((b) => {
      const cout = nextDay(b.out);
      const towns = [b.town].concat(TOWN_BACKUPS[b.town] || []);
      let best = null;
      STAYS.filter((s) => towns.indexOf(s.town) !== -1).forEach((s) => {
        const p = livePrice(s.id, b.in, cout);
        if (p && (best === null || p.perNight < best)) best = p.perNight;
      });
      if (best !== null) {
        covered += b.n;
        total += best * b.n;
      }
    });

    box.innerHTML =
      '<div class="live-inner"><div class="live-badge">LIVE</div><div class="live-text">' +
      "<b>" + covered + " of " + totalNights + " nights priced right now</b>" +
      "<span>Cheapest double room per block: <b>€" + Math.round(total).toLocaleString("en-US") +
      "</b> for those " + covered + " night(s), " + esc(PRICES.occupancy) + ". Checked " + esc(PRICES.checkedAt) + ".</span>" +
      '<span class="live-warn">Sandbox inventory via ' + esc(PRICES.source) +
      ". Indicative only — confirm before booking. Vík rates look roughly double typical winter pricing, and Hali Country Hotel is not in the inventory (Höfn shown instead).</span>" +
      "</div></div>";
  }

  function renderStays() {
    if (!$("#stayGroups")) return;
    renderLiveSummary();
    const blocks = routeStayBlocks();
    const visible = blocks.filter((b) => !BOOKED_NIGHTS.has(b.in));

    $("#stayFilters").innerHTML = ["all", "budget", "mid", "comfort"]
      .map((t) => '<button class="chip' + (state.stayTier === t ? " on" : "") + '" data-tier="' + t + '">' +
        (t === "all" ? "All price ranges" : t.charAt(0).toUpperCase() + t.slice(1)) + "</button>").join("");

    const bookedCount = blocks.length - visible.length;
    $("#stayCount").textContent =
      visible.length + " booking block(s) · " + visible.reduce((a, b) => a + b.n, 0) + " nights to book" +
      (bookedCount ? " · " + bookedCount + " night(s) already booked" : "");

    $("#stayGroups").innerHTML = visible.map((b) => {
      const cout = nextDay(b.out);
      const towns = [b.town].concat(TOWN_BACKUPS[b.town] || []);
      let items = STAYS.filter((s) => towns.indexOf(s.town) !== -1);
      if (state.stayTier !== "all") items = items.filter((s) => s.tier === state.stayTier);
      items = items.slice().sort((a, c) => (a.town === b.town ? 0 : 1) - (c.town === b.town ? 0 : 1));

      if (!items.length) return "";

      const cards = items.map((s) => {
        const isBackup = s.town !== b.town;
        return (
          '<div class="stay-card"><div class="stay-top"><h4>' + esc(s.name) + "</h4>" +
          '<span class="stay-price">€' + s.lo + "–" + s.hi + "</span></div>" +
          (s.tier === "comfort" ? '<span class="stay-badge">comfort</span>' : "") +
          (s.flex ? '<span class="stay-badge flex">free cancellation</span>' : '<span class="stay-badge rigid">non-refundable likely</span>') +
          (isBackup ? '<span class="stay-badge backup">backup · ' + esc(BACKUP_NOTE[s.town] || s.town) + "</span>" : "") +
          '<p class="stay-notes he" dir="rtl">' + esc(s.note_he) + "</p>" +
          '<div class="stay-runs"><div class="run">' +
          '<span class="run-dates">' + esc(isoDM(b.in)) + " → " + esc(isoDM(cout)) + " <i>" + b.n + "n</i></span>" +
          liveBadge(s, b.in, cout) +
          '<span class="run-links">' +
          '<a class="btn tiny ghost" href="' + bookingUrl(s, b.in, cout) + '" target="_blank" rel="noopener">Booking ↗</a>' +
          '<a class="btn tiny ghost" href="' + airbnbUrl(s.town, b.in, cout) + '" target="_blank" rel="noopener">Airbnb ↗</a>' +
          "</span></div></div>" +
          '<div class="stay-actions"><a class="btn tiny ghost" href="' + navLink(s.lat, s.lng) + '" target="_blank" rel="noopener">Map</a></div></div>'
        );
      }).join("");

      return (
        '<section><div class="stay-group-head"><h3>' + esc(b.town) + "</h3><span>" +
        esc(isoDM(b.in)) + " → " + esc(isoDM(cout)) + " · <b>" + b.n + (b.n > 1 ? " nights" : " night") + "</b> · " +
        items.length + " options</span></div>" +
        '<div class="stay-grid">' + cards + "</div></section>"
      );
    }).join("");

    $$("#stayFilters .chip").forEach((b2) =>
      b2.addEventListener("click", () => { state.stayTier = b2.dataset.tier; renderStays(); })
    );
  }

  /* ---------------- attractions ---------------- */
  function initFilters() {
    if (!$("#fType")) return;
    const types = [...new Set(PLACES.map((p) => p.type))].sort();
    $("#fType").innerHTML = '<option value="">All types</option>' +
      types.map((t) => '<option value="' + t + '">' + esc(TYPE_LABEL[t] || t) + "</option>").join("");
    $("#fDay").innerHTML = '<option value="">All days</option>' +
      daysFor("balanced").filter((d) => d.no > 0 && d.date !== "2027-01-01")
        .map((d) => '<option value="' + d.date + '">D' + d.no + " · " + esc(isoDM(d.date)) + "</option>").join("");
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
      ["#searchBox", "#fType", "#fDay", "#fRoute", "#fWeather"].forEach((s) => ($(s).value = ""));
      renderCards();
    });
  }

  function renderCards() {
    if (!$("#cards")) return;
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
      const url = imgFor(p.img || PLACE_IMG[p.id]);
      const wl = p.winter === "good" ? "good" : p.winter === "guide" ? "guide" : "caution";
      const wtxt = p.winter === "good" ? "all weather" : p.winter === "guide" ? "guide required" : "ice / wind";
      const dayNos = p.days.map((dt) => {
        const d = daysFor(state.route).find((x) => x.date === dt);
        return d ? "D" + d.no : null;
      }).filter(Boolean);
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
        '<span>' + (dayNos.length ? dayNos.join(", ") : "optional") + "</span></div>" +
        '<div class="pcard-actions"><a class="btn tiny ghost" href="' + navLink(p.lat, p.lng) + '" target="_blank" rel="noopener">Navigate</a>' +
        '<button class="btn tiny ghost" data-detail="' + p.id + '">Tip</button></div>' +
        "</div></article>"
      );
    }).join("");

    $$("[data-detail]").forEach((b) =>
      b.addEventListener("click", () => {
        const p = PLACES.find((x) => x.id === b.dataset.detail);
        toast(p.name + " — " + p.tips_he.slice(0, 130) + (p.tips_he.length > 130 ? "…" : ""));
      })
    );
  }

  /* ---------------- NYE ---------------- */
  function renderNYE() {
    if (!$("#nyeTimeline")) return;
    $("#nyeTimeline").innerHTML = NYE.timeline.map((s) =>
      '<div class="nye-step' + (s.hot ? " hot" : "") + '"><time>' + esc(s.t) + "</time><b>" + esc(s.title) + "</b><p>" + esc(s.body) + "</p></div>").join("");
    $("#bonfireList").innerHTML = NYE.bonfires.map((b) => "<li><b>" + esc(b.name) + "</b> — " + esc(b.note) + "</li>").join("");
    $("#viewpointList").innerHTML = NYE.viewpoints.map((b) => "<li><b>" + esc(b.name) + "</b> — " + esc(b.note) + "</li>").join("");
    $("#jan1List").innerHTML = NYE.jan1.map((b) => "<li><b>" + esc(b.name) + "</b> — " + esc(b.note) + "</li>").join("");
    $("#nyeBookList").innerHTML = NYE.booking.map((b) => "<li><b>" + esc(b.name) + "</b> — " + esc(b.note) + "</li>").join("");
  }

  /* ---------------- wild gems ---------------- */
  function renderGems() {
    if (!$("#gemsGrid") || !window.GEMS) return;
    const days = daysFor(state.route);
    $("#gemsGrid").innerHTML = GEMS.slice().sort((a, b) => a.days[0].localeCompare(b.days[0])).map((g) => {
      const d = days.find((x) => x.date === g.days[0]);
      const dayLabel = d ? (d.no > 0 ? "D" + d.no + " · " + isoDM(d.date) : "Arrival · " + isoDM(d.date)) : "optional";
      const wl = g.winter === "good" ? "all weather" : "ice / wind";
      return (
        '<article class="gem-card">' +
        '<div class="gem-top"><div><h3>' + esc(g.name) + '</h3>' +
        '<p class="gem-sub">' + esc(g.sub) + '</p></div>' +
        '<span class="gem-badge">◆ wild</span></div>' +
        '<p class="gem-day">' + esc(dayLabel) + " · " + esc(g.drive) + " · " + esc(g.price) + '</p>' +
        '<p class="gem-desc he" dir="rtl">' + esc(g.desc_he) + '</p>' +
        '<dl class="gem-facts">' +
        '<div><dt>walk</dt><dd>' + g.hikeKm + " km · " + g.hikeMin + ' min</dd></div>' +
        '<div><dt>visit</dt><dd>' + g.mins + ' min</dd></div>' +
        '<div><dt>effort</dt><dd>' + esc(g.difficulty) + '</dd></div>' +
        '<div><dt>winter</dt><dd>' + esc(wl) + '</dd></div>' +
        '</dl>' +
        '<p class="gem-tip he" dir="rtl"><b>בשטח:</b> ' + esc(g.tips_he) + '</p>' +
        '<div class="gem-actions"><a class="btn tiny ghost" href="' + navLink(g.lat, g.lng) + '" target="_blank" rel="noopener">Navigate</a></div>' +
        "</article>"
      );
    }).join("");
  }

  /* ---------------- hot springs ---------------- */
  function renderSprings() {
    if (!$("#springsGrid")) return;
    if (!window.HOT_SPRINGS) return;
    const filters = [
      { id: "all", label: "All" },
      { id: "route", label: "On this route" },
      { id: "wild", label: "Wild & dark (no lights)" },
      { id: "easy", label: "Towns & spas" },
      { id: "detour", label: "Long detours" },
      { id: "vik", label: "Near Vík" },
    ];
    if (!state.springFilter) state.springFilter = "all";

    $("#springFilters").innerHTML = filters
      .map((f) => '<button class="chip' + (state.springFilter === f.id ? " on" : "") + '" data-spring="' + f.id + '">' + esc(f.label) + "</button>")
      .join("");

    const list = HOT_SPRINGS.filter((s) => {
      if (state.springFilter === "route") return !s.detour;
      if (state.springFilter === "detour") return !!s.detour;
      if (state.springFilter === "wild") return s.dark >= 4;
      if (state.springFilter === "easy") return s.tone === "easy";
      if (state.springFilter === "vik") return /Vík|Eyjafjallajökull|Skógar/i.test(s.town);
      return true;
    });

    $("#springsGrid").innerHTML = list
      .map((s) => {
        const dots = [1, 2, 3, 4, 5].map((i) => '<i class="' + (i <= s.dark ? "on" : "") + '"></i>').join("");
        const sImg = imgFor(SPRING_IMG[s.id]);
        return (
          '<article class="spring tone-' + esc(s.tone) + '">' +
          '<div class="spring-img' + (sImg ? "" : " noimg") + '" data-label="' + esc(s.name) + '">' +
          (sImg ? '<img src="' + sImg + '" alt="' + esc(s.name) + '" loading="lazy" onerror="this.parentNode.classList.add(\'noimg\')" />' : "") +
          "</div>" +
          '<div class="spring-body">' +
          '<div class="spring-top"><h3>' + esc(s.name) + '</h3><span class="spring-temp">' + esc(s.temp) + "</span></div>" +
          '<p class="spring-town">' + esc(s.town) + " · " + esc(s.day) + "</p>" +
          (s.detour ? '<p class="spring-detour he" dir="rtl">↗ ' + esc(s.detour) + "</p>" : "") +
          '<div class="spring-dark"><span>darkness</span><span class="dots">' + dots + "</span></div>" +
          '<p class="spring-desc he" dir="rtl">' + esc(s.desc_he) + "</p>" +
          '<dl class="spring-facts"><div><dt>walk</dt><dd>' + esc(s.walk) + "</dd></div>" +
          "<div><dt>facilities</dt><dd>" + esc(s.facilities) + "</dd></div>" +
          "<div><dt>hours</dt><dd>" + esc(s.hours) + "</dd></div>" +
          "<div><dt>cost</dt><dd>" + esc(s.price) + "</dd></div></dl>" +
          '<p class="spring-tip he" dir="rtl"><b>בפועל:</b> ' + esc(s.tips_he) + "</p>" +
          '<div class="spring-actions"><a class="btn tiny ghost" href="' + navLink(s.lat, s.lng) + '" target="_blank" rel="noopener">Map</a></div>' +
          "</div></article>"
        );
      })
      .join("");

    $$("#springFilters .chip").forEach((b) =>
      b.addEventListener("click", () => { state.springFilter = b.dataset.spring; renderSprings(); })
    );
  }

  /* ---------------- essentials ---------------- */
  function renderEssentials() {
    if (!$("#carList")) return;
    const c = ESSENTIALS.conditions;
    $("#conditionsCard").innerHTML =
      '<h3 class="card-title">Three conditions, three decisions</h3>' +
      '<p class="muted small">Decide before you start the engine, not at the first drift. These are the thresholds this itinerary is built around.</p>' +
      '<div class="cond-grid">' +
      [["green", "Green — go", c.green], ["amber", "Amber — shorten", c.amber], ["red", "Red — stop", c.red]]
        .map((x) => '<div class="cond cond-' + x[0] + '"><h4>' + esc(x[1]) + "</h4><ul>" +
          x[2].map((i) => "<li>" + esc(i) + "</li>").join("") + "</ul></div>").join("") +
      "</div><ul class='clean tight' style='margin-top:14px'>" +
      c.rules.map((r) => "<li>" + esc(r) + "</li>").join("") + "</ul>";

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
    $("#auditList").innerHTML = SOURCES.audit.map((a2) => "<li><b>" + esc(a2.k) + "</b> — " + esc(a2.v) + "</li>").join("");
  }

  /* ---------------- cost ---------------- */
  const ACTIVITIES = {
    balanced: [{ name: "Vatnajökull ice cave", pp: 165, note: "~23,900 ISK, 3 h" }],
    slow: [
      { name: "Katla ice cave", pp: 185, note: "~26,900 ISK, 3 h" },
      { name: "Sólheimajökull glacier walk", pp: 95, note: "~13,900 ISK, 2 h" },
    ],
    adventure: [
      { name: "Vatnajökull ice cave", pp: 165, note: "~23,900 ISK, 3 h" },
      { name: "Secret Lagoon", pp: 28, note: "~4,000 ISK" },
    ],
  };

  function renderCost() {
    if (!$("#costTable")) return;
    const c = ESSENTIALS.costs;
    const t = c.tiers[state.tier];
    const s = routeStats(state.route);
    const pax = state.pax;
    const rooms = Math.ceil(pax / 2);
    const nights = 7 - BOOKED_NIGHTS.size;
    const foodMult = [1, 1.15, 1.45, 1.85][state.food];

    const hotel = t.hotel * nights * rooms;
    const food = Math.round(t.food * pax * nights * foodMult);
    const car = t.car * state.carDays;
    const fuel = Math.round(s.totalKm * c.fuelPerKm);
    const acts = ACTIVITIES[state.route].reduce((a, x) => a + x.pp * pax, 0);
    const parking = 45;
    const nyeDinner = 125 * pax;
    const total = hotel + food + car + fuel + acts + parking + nyeDinner;

    $("#paxVal").textContent = pax;
    $("#carDaysVal").textContent = state.carDays;
    $("#foodVal").textContent = c.foodLabel[state.food];

    $("#costTable").innerHTML =
      '<div class="cost-row"><span>Accommodation<span class="sub">' + rooms + " room(s) × " + nights + " nights × €" + t.hotel + "</span></span><b>€" + hotel.toLocaleString("en-US") + "</b></div>" +
      '<div class="cost-row"><span>Food & drink<span class="sub">' + c.foodLabel[state.food] + " · €" + t.food + " pp/day</span></span><b>€" + food.toLocaleString("en-US") + "</b></div>" +
      '<div class="cost-row"><span>4x4 rental<span class="sub">' + state.carDays + " days × €" + t.car + " incl. gravel/ash cover</span></span><b>€" + car.toLocaleString("en-US") + "</b></div>" +
      '<div class="cost-row"><span>Fuel<span class="sub">' + Math.round(s.totalKm) + " km × €" + c.fuelPerKm + "/km</span></span><b>€" + fuel + "</b></div>" +
      ACTIVITIES[state.route].map((a) =>
        '<div class="cost-row"><span>' + esc(a.name) + '<span class="sub">' + esc(a.note) + " × " + pax + "</span></span><b>€" + a.pp * pax + "</b></div>").join("") +
      '<div class="cost-row"><span>Parking<span class="sub">8 paid car parks</span></span><b>€' + parking + "</b></div>" +
      '<div class="cost-row"><span>NYE dinner<span class="sub">set menu × ' + pax + "</span></span><b>€" + nyeDinner + "</b></div>" +
      '<div class="cost-row total"><span>Total<span class="sub">≈ €' + Math.round(total / pax).toLocaleString("en-US") + " per person</span></span><b>€" + Math.round(total).toLocaleString("en-US") + "</b></div>";

    $$("#tierSeg button").forEach((b) => b.classList.toggle("on", b.dataset.tier === state.tier));
  }

  /* ---------------- nav / misc ---------------- */
  function initNav() {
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

    [["lyrDays", "days"], ["lyrStops", "stops"], ["lyrStays", "stays"], ["lyrSprings", "springs"], ["lyrGems", "gems"], ["lyrAlt", "alt"]]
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
    renderCost();
    $$(".route-tab").forEach((t) => t.classList.toggle("on", t.dataset.route === id));
  }

  function boot() {
    renderHero();
    renderStats();
    renderRoutes();
    renderItinerary();
    initFilters();
    renderCards();
    renderStays();
    renderGems();
    renderSprings();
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

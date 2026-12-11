# -*- coding: utf-8 -*-
"""Wire the glacier comparison page: render function, nav link, cache-bust."""
import io, glob, os, re

ROOT = r"E:\python\iceland-winter"

# ---------- 1. render function in app.js ----------
APP = os.path.join(ROOT, "assets", "app.js")
src = io.open(APP, encoding="utf-8").read()

JS = u'''  /* ---------------- glacier tours ---------------- */
  const GL_TYPE = {
    cave: "Ice cave",
    hike: "Glacier hike",
    climb: "Ice climbing",
    cavehike: "Cave + hike",
    snow: "Snowmobile",
  };
  const levelDots = (n) => "\u25cf".repeat(n) + "\u25cb".repeat(Math.max(0, 5 - n));

  function renderGlacier() {
    if (!window.GLACIER || !$("#glTable")) return;
    const G = GLACIER;
    $("#glIntro").innerHTML = G.intro_he;

    $("#glReality").innerHTML = G.reality.map((r) =>
      '<div class="reality-card"><b>' + esc(r.k) + "</b><p>" + esc(r.v) + "</p></div>").join("");

    $("#glTable").innerHTML =
      "<thead><tr><th>Tour</th><th>Type</th><th>Len</th><th>On ice</th><th>Group</th><th>Age</th>" +
      "<th>Drive</th><th>Price</th><th>Extreme</th></tr></thead><tbody>" +
      G.tours.map((t) =>
        '<tr><td><b>' + esc(t.name) + '</b><span class="gl-op">' + esc(t.operator) + "</span></td>" +
        '<td><span class="gl-type t-' + t.type + '">' + esc(GL_TYPE[t.type] || t.type) + "</span></td>" +
        "<td>" + esc(t.hours) + "</td><td>" + esc(t.ice) + "</td><td>" + esc(t.group) + "</td>" +
        "<td>" + esc(t.age) + "</td><td>" + t.drive + " min</td><td><b>" + esc(t.price) + "</b></td>" +
        '<td class="gl-lvl" title="' + t.level + '/5">' + levelDots(t.level) + "</td></tr>"
      ).join("") + "</tbody>";

    $("#glCards").innerHTML = G.tours.map((t) =>
      '<article class="gl-card">' +
      '<div class="gl-top"><span class="gl-type t-' + t.type + '">' + esc(GL_TYPE[t.type] || t.type) + "</span>" +
      '<span class="gl-drive">' + t.drive + " min from the hotel</span></div>" +
      "<h3>" + esc(t.name) + "</h3>" +
      '<p class="gl-sub">' + esc(t.operator) + " \u00b7 " + esc(t.base) + "</p>" +
      '<p class="gl-desc he" dir="rtl">' + esc(t.desc_he) + "</p>" +
      '<p class="gl-ext he" dir="rtl"><span>אקסטרים ' + t.level + "/5</span>" + esc(t.extreme_he) + "</p>" +
      '<p class="gl-fit he" dir="rtl">' + esc(t.fit_he) + "</p>" +
      '<div class="gl-meta"><span><b>' + esc(t.hours) + "</b> total</span><span><b>" + esc(t.ice) + "</b> on the ice</span>" +
      "<span><b>" + esc(t.price) + "</b></span><span>" + esc(t.season) + "</span><span>" + esc(t.times) + "</span></div>" +
      '<a class="btn tiny ghost" href="' + esc(t.link) + '" target="_blank" rel="noopener">Operator \u2197</a>' +
      "</article>"
    ).join("");

    $("#glPlan").innerHTML = G.plan.map((p) =>
      '<div class="plan-card"><p class="plan-day">' + esc(p.day) + "</p>" +
      '<p class="plan-window he" dir="rtl">' + esc(p.window_he) + "</p>" +
      '<h3>' + esc(p.pick) + "</h3>" +
      '<p class="he" dir="rtl">' + esc(p.why_he) + "</p>" +
      '<p class="plan-alt he" dir="rtl">' + esc(p.alt_he) + "</p></div>").join("");

    $("#glNotes").innerHTML = G.notes_he.map((n) => '<li class="he" dir="rtl">' + esc(n) + "</li>").join("");
    $("#glSources").innerHTML = G.sources.map((s) =>
      '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + " \u2197</a></li>").join("");
  }

'''

marker = u"  /* ---------------- attractions ---------------- */"
assert marker in src
src = src.replace(marker, JS + marker, 1)
src = src.replace(u"    renderNYE();", u"    renderNYE();\n    renderGlacier();", 1)
io.open(APP, "w", encoding="utf-8", newline="\n").write(src)
print("app.js wired")

# ---------- 2. nav link on every page ----------
NAV_GL = '<a href="glacier.html" data-nav="glacier">Glacier</a>'
for f in sorted(glob.glob(os.path.join(ROOT, "*.html"))):
    t = io.open(f, encoding="utf-8").read()
    if 'data-nav="glacier"' in t:
        continue
    new = t.replace('<a href="stays.html" data-nav="stays">Stays</a>',
                    NAV_GL + "\n      " + '<a href="stays.html" data-nav="stays">Stays</a>', 1)
    if new != t:
        io.open(f, "w", encoding="utf-8", newline="\n").write(new)
        print("nav ->", os.path.basename(f))

# ---------- 3. cache-bust ----------
for f in glob.glob(os.path.join(ROOT, "*.html")):
    t = io.open(f, encoding="utf-8").read()
    t2 = t.replace("?v=20261210a", "?v=20261211a")
    if t2 != t:
        io.open(f, "w", encoding="utf-8", newline="\n").write(t2)
print("versions bumped")

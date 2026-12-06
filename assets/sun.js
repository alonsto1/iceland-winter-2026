/* ============================================================
   sun.js — solar geometry for Iceland, December
   ------------------------------------------------------------
   Implements the standard low-precision solar position algorithm
   (NOAA / Astronomy Answers, same math used by SunCalc, MIT).
   Accuracy is ~1 minute for high latitudes in winter, which is
   well inside the planning tolerance.

   IMPORTANT: Iceland runs on UTC all year (no daylight saving),
   so every time here is formatted with UTC getters — never the
   viewer's local timezone.
   ============================================================ */
(function () {
  const rad = Math.PI / 180;
  const dayMs = 86400000;
  const J1970 = 2440588;
  const J2000 = 2451545;
  const e = rad * 23.4397; // obliquity of the Earth

  const sin = Math.sin;
  const cos = Math.cos;
  const asin = (x) => Math.asin(Math.min(1, Math.max(-1, x)));
  const acos = (x) => Math.acos(Math.min(1, Math.max(-1, x)));

  const toJulian = (date) => date.valueOf() / dayMs - 0.5 + J1970;
  const fromJulian = (j) => new Date((j + 0.5 - J1970) * dayMs);
  const toDays = (date) => toJulian(date) - J2000;

  const solarMeanAnomaly = (d) => rad * (357.5291 + 0.98560028 * d);

  function eclipticLongitude(M) {
    const C = rad * (1.9148 * sin(M) + 0.02 * sin(2 * M) + 0.0003 * sin(3 * M));
    const P = rad * 102.9372;
    return M + C + P + Math.PI;
  }

  const declination = (l, b) => asin(sin(b) * cos(e) + cos(b) * sin(e) * sin(l));

  const J0 = 0.0009;
  const julianCycle = (d, lw) => Math.round(d - J0 - lw / (2 * Math.PI));
  const approxTransit = (Ht, lw, n) => J0 + (Ht + lw) / (2 * Math.PI) + n;
  const solarTransitJ = (ds, M, L) => J2000 + ds + 0.0053 * sin(M) - 0.0069 * sin(2 * L);
  const hourAngle = (h, phi, d) => acos((sin(h) - sin(phi) * sin(d)) / (cos(phi) * cos(d)));

  function getSetJ(h, lw, phi, dec, n, M, L) {
    const w = hourAngle(h, phi, dec);
    const a = approxTransit(w, lw, n);
    return solarTransitJ(a, M, L);
  }

  /**
   * @param {Date} date        any moment on the day of interest
   * @param {number} lat       degrees
   * @param {number} lng       degrees
   * @param {number} height    observer altitude in metres (default 0)
   */
  function times(date, lat, lng, height = 0) {
    const lw = rad * -lng;
    const phi = rad * lat;
    const d = toDays(date);
    const n = julianCycle(d, lw);
    const ds = approxTransit(0, lw, n);
    const M = solarMeanAnomaly(ds);
    const L = eclipticLongitude(M);
    const dec = declination(L, 0);
    const Jnoon = solarTransitJ(ds, M, L);

    // standard refraction-corrected solar altitude, adjusted for elevation
    const h0 = (-0.833 * rad) - (0.0347 * rad) * Math.sqrt(Math.max(0, height));

    const Jset = getSetJ(h0, lw, phi, dec, n, M, L);
    const Jrise = Jnoon - (Jset - Jnoon);

    const civil = -6 * rad;
    const JsetC = getSetJ(civil, lw, phi, dec, n, M, L);
    const JriseC = Jnoon - (JsetC - Jnoon);

    return {
      solarNoon: fromJulian(Jnoon),
      sunrise: fromJulian(Jrise),
      sunset: fromJulian(Jset),
      civilDawn: fromJulian(JriseC),
      civilDusk: fromJulian(JsetC),
      noonAltitude: 90 - Math.abs(lat - dec / rad),
    };
  }

  /** "11:24" in Iceland time (= UTC) */
  function hhmm(date) {
    if (!date || isNaN(date)) return "—";
    return String(date.getUTCHours()).padStart(2, "0") + ":" +
      String(date.getUTCMinutes()).padStart(2, "0");
  }

  function minutesOfDay(date) {
    return date.getUTCHours() * 60 + date.getUTCMinutes();
  }

  function duration(a, b) {
    const m = Math.round((b - a) / 60000);
    return Math.floor(m / 60) + "h " + String(m % 60).padStart(2, "0") + "m";
  }

  /** decimal hours, for the daylight bars */
  function hours(date) {
    return date.getUTCHours() + date.getUTCMinutes() / 60;
  }

  function forDate(iso, lat, lng, height) {
    // noon UTC — unambiguous within the day for Iceland
    const d = new Date(iso + "T12:00:00Z");
    const t = times(d, lat, lng, height);
    return {
      ...t,
      sunriseStr: hhmm(t.sunrise),
      sunsetStr: hhmm(t.sunset),
      dawnStr: hhmm(t.civilDawn),
      duskStr: hhmm(t.civilDusk),
      dayLength: duration(t.sunrise, t.sunset),
      usableLight: duration(t.civilDawn, t.civilDusk),
      riseMin: minutesOfDay(t.sunrise),
      setMin: minutesOfDay(t.sunset),
      dawnMin: minutesOfDay(t.civilDawn),
      duskMin: minutesOfDay(t.civilDusk),
    };
  }

  window.SUN = { times, forDate, hhmm, minutesOfDay, duration, hours };
})();

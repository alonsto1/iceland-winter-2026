/* Single-route build: the Balanced itinerary is the only one shown.
   Kept as a separate file so data.js stays a complete, honest dataset. */
window.ROUTES = window.ROUTES.filter(function (r) { return r.id === "balanced"; });
window.DAYS = { balanced: window.DAYS.balanced };

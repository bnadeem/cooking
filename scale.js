// Scaling and formatting helpers. Works in the browser (window.Scale) and in Node (module.exports).
(function (root) {
  var FRAC = { 0.125: "⅛", 0.25: "¼", 0.375: "⅜", 0.5: "½", 0.625: "⅝", 0.75: "¾", 0.875: "⅞" };
  var STEP = { tsp: 0.125, tbsp: 0.125, cup: 0.125, lb: 0.25, oz: 1, clove: 1, inch: 0.5 };
  var PLURAL = { clove: "cloves", can: "cans", stalk: "stalks", cup: "cups", kit: "kits",
    jar: "jars", head: "heads", "big handful": "big handfuls", inch: "inches" };

  function roundTo(x, step) { return Math.round(x / step) * step; }

  function fmtNum(x) {
    var whole = Math.floor(x + 1e-9);
    var rest = Math.round((x - whole) * 1000) / 1000;
    var f = FRAC[rest] || (rest ? String(rest).replace(/^0/, "") : "");
    if (!whole) return f || "0";
    return whole + f;
  }

  function stepFor(u) { return STEP.hasOwnProperty(u) ? STEP[u] : 0.5; }

  // Round a quantity for its unit, never rounding a real amount down to zero.
  function roundQty(q, u) {
    var s = stepFor(u);
    var r = roundTo(q, s);
    if (r === 0 && q > 0) r = s;
    return r;
  }

  function unitLabel(u, q) {
    if (!u) return "";
    return q > 1 && PLURAL[u] ? PLURAL[u] : u;
  }

  // Turn large teaspoon / tablespoon amounts into friendlier units.
  function friendly(q, u) {
    if (u === "tsp" && q >= 3) {
      var tb = q / 3;
      if (Math.abs(tb * 2 - Math.round(tb * 2)) < 1e-6) return { q: tb, u: "tbsp" };
      var whole = Math.floor(tb);
      var rem = roundTo(q - whole * 3, 0.125);
      return { combo: fmtNum(whole) + " tbsp + " + fmtNum(rem) + " tsp" };
    }
    if (u === "tbsp" && q >= 8 && Math.abs(q % 2) < 1e-6) return { q: q / 16, u: "cup" };
    if (u === "cup" && q < 0.25) return { q: roundTo(q * 16, 0.5), u: "tbsp" };
    if (u === "tbsp" && q < 1) return { q: roundTo(q * 3, 0.125), u: "tsp" };
    return { q: q, u: u };
  }

  function formatAmount(ing, factor) {
    if (ing.t) return ing.t;
    var lo = roundQty(ing.q * factor, ing.u);
    if (ing.hi != null) {
      var hi = roundQty(ing.hi * factor, ing.u);
      if (hi > lo) return fmtNum(lo) + "–" + fmtNum(hi) + (ing.u ? " " + unitLabel(ing.u, hi) : "");
    }
    var f = friendly(lo, ing.u);
    if (f.combo) return f.combo;
    return fmtNum(f.q) + (f.u ? " " + unitLabel(f.u, f.q) : "");
  }

  // Match the noun to the amount for counted items ("2 onions", "1 carrot").
  var SING = { tomatoes: "tomato", leaves: "leaf", chilies: "chili", chillis: "chilli" };
  var PLUR = { tomato: "tomatoes", leaf: "leaves", chili: "chilies", chilli: "chillis" };
  function itemText(ing, factor) {
    if (ing.t || (ing.u && ing.u !== "large")) return ing.i;
    var base = ing.q, now = roundQty(ing.q * factor, ing.u), hiNow = ing.hi != null ? roundQty(ing.hi * factor, ing.u) : now;
    var parts = ing.i.split(","), head = parts[0], m = head.match(/^(.*?)(\w+)$/);
    if (!m) return ing.i;
    var word = m[2], lw = word.toLowerCase(), out = word;
    if (base <= 1 && hiNow > 1) out = PLUR[lw] || (/s$/.test(lw) ? word : word + "s");
    else if (base > 1 && hiNow <= 1) out = SING[lw] || word.replace(/s$/, "");
    parts[0] = m[1] + out;
    return parts.join(",");
  }

  var api = { formatAmount: formatAmount, itemText: itemText, fmtNum: fmtNum, roundQty: roundQty };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Scale = api;
})(this);

(function () {
  "use strict";

  var rafId = null;

  function stopAnim() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Color tokens matching theme.css
  var C = {
    ink: "var(--ink)",
    ink2: "var(--ink-2)",
    muted: "var(--muted)",
    line: "var(--line-strong)",
    grid: "var(--grid-line)",
    axis: "var(--axis-line)",
    card: "var(--card)",
    hi: "var(--surface-hi)",
    hot: "var(--hot)",
    cold: "var(--cold)",
    work: "var(--work)",
    good: "var(--good)",
    green: "var(--green)",
    orange: "var(--orange)",
    violet: "var(--violet)",
    blueSoft: "var(--blue-soft)",
    redSoft: "var(--red-soft)",
    amberSoft: "var(--amber-soft)"
  };

  function cardBox(x, y, w, h, title, opts) {
    opts = opts || {};
    var fill = opts.fill || C.hi;
    var stroke = opts.stroke || C.ink;
    var sw = opts.sw || 1.6;
    var badge = opts.badge || "";
    return (
      '<g transform="translate(' + x + ',' + y + ')">' +
        '<rect x="2.5" y="3.5" width="' + w + '" height="' + h + '" rx="12" fill="var(--drop)" opacity="0.14"/>' +
        '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
        (title ? '<text x="14" y="22" font-size="11.5" font-weight="800" fill="' + C.ink + '">' + esc(title) + '</text>' : '') +
        (badge ? '<rect x="' + (w - 86) + '" y="9" width="74" height="19" rx="9.5" fill="' + (opts.badgeFill || C.green) + '" stroke="' + C.ink2 + '" stroke-width="1.1"/>' +
                 '<text x="' + (w - 49) + '" y="22" text-anchor="middle" font-size="9.5" font-weight="800" fill="' + C.ink + '">' + esc(badge) + '</text>' : '') +
      '</g>'
    );
  }

  // ---------- PV Diagram Helper ----------
  function renderPV(ox, oy, w, h, pv) {
    pv = pv || {};
    var padL = 48, padR = 22, padT = 26, padB = 38;
    var gx0 = ox + padL, gy0 = oy + padT;
    var gw = w - padL - padR, gh = h - padT - padB;
    var vMin = pv.vMin != null ? pv.vMin : 0.6;
    var vMax = pv.vMax != null ? pv.vMax : 5.2;
    var pMin = pv.pMin != null ? pv.pMin : 0;
    var pMax = pv.pMax != null ? pv.pMax : 5.2;

    function sx(v) { return gx0 + ((v - vMin) / (vMax - vMin)) * gw; }
    function sy(p) { return gy0 + gh - ((p - pMin) / (pMax - pMin)) * gh; }

    var out = [];
    // subtle grid
    for (var i = 1; i <= 5; i++) {
      var x = gx0 + (gw * i) / 5;
      var y = gy0 + (gh * i) / 5;
      out.push('<line x1="' + x.toFixed(1) + '" y1="' + gy0 + '" x2="' + x.toFixed(1) + '" y2="' + (gy0 + gh) + '" stroke="' + C.grid + '" stroke-width="1"/>');
      out.push('<line x1="' + gx0 + '" y1="' + y.toFixed(1) + '" x2="' + (gx0 + gw) + '" y2="' + y.toFixed(1) + '" stroke="' + C.grid + '" stroke-width="1"/>');
    }

    // Background isotherms if requested
    if (pv.isotherms) {
      pv.isotherms.forEach(function (iso) {
        var pts = [];
        for (var k = 0; k <= 40; k++) {
          var vv = vMin + 0.25 + ((vMax - vMin - 0.35) * k) / 40;
          var pp = iso.k / vv;
          if (pp <= pMax * 0.98 && pp >= pMin + 0.15) {
            pts.push((pts.length ? "L" : "M") + sx(vv).toFixed(1) + "," + sy(pp).toFixed(1));
          }
        }
        if (pts.length > 2) {
          out.push('<path d="' + pts.join(" ") + '" fill="none" stroke="' + C.line + '" stroke-width="1.2" stroke-dasharray="4 4"/>');
          if (iso.label) {
            var lv = vMax - 0.55;
            var lp = Math.min(pMax - 0.4, Math.max(pMin + 0.3, iso.k / lv));
            out.push('<text x="' + sx(lv).toFixed(1) + '" y="' + (sy(lp) - 5).toFixed(1) + '" font-size="9.5" font-weight="700" fill="' + C.muted + '">' + esc(iso.label) + '</text>');
          }
        }
      });
    }

    // Shaded areas (under curve or cycle interior)
    if (pv.areas) {
      pv.areas.forEach(function (a) {
        var d = buildPathPoints(a.points, sx, sy, true);
        out.push('<path d="' + d + '" fill="' + (a.fill || "rgba(124,99,208,0.18)") + '" stroke="none" class="pop-in"/>');
        if (a.label) {
          var lx = sx(a.lx || 2.5), ly = sy(a.ly || 1.2);
          out.push('<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + (a.labelColor || C.work) + '">' + esc(a.label) + '</text>');
        }
      });
    }

    // Curves / segments
    if (pv.curves) {
      pv.curves.forEach(function (c) {
        var d = buildPathPoints(c.points, sx, sy, false);
        var col = c.tone === "hot" ? C.hot : c.tone === "cold" ? C.cold : c.tone === "work" ? C.work : c.tone === "good" ? C.good : c.tone === "muted" ? C.muted : C.ink;
        var cls = c.draw ? "draw-path" : c.flow ? "flow-dash" : "";
        var sw = c.cur ? 3.6 : c.done ? 2.6 : 2.2;
        var dash = c.dashed ? ' stroke-dasharray="6 4"' : "";
        out.push('<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"' + dash + (cls ? ' class="' + cls + '"' : '') + '/>');
        if (c.arrow) {
          var n = c.points.length;
          var mid = Math.floor(n / 2);
          var p1 = c.points[Math.max(0, mid - 1)];
          var p2 = c.points[Math.min(n - 1, mid)];
          var ang = Math.atan2(sy(p2[1]) - sy(p1[1]), sx(p2[0]) - sx(p1[0])) * 180 / Math.PI;
          var mx = (sx(p1[0]) + sx(p2[0])) / 2;
          var my = (sy(p1[1]) + sy(p2[1])) / 2;
          out.push('<polygon points="-5,-4 6,0 -5,4" fill="' + col + '" transform="translate(' + mx.toFixed(1) + ',' + my.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')"/>');
        }
        if (c.label) {
          var lpt = c.points[Math.floor(c.points.length / 2)];
          out.push('<rect x="' + (sx(lpt[0]) + (c.dx || 0) - 34).toFixed(1) + '" y="' + (sy(lpt[1]) + (c.dy || -14) - 10).toFixed(1) + '" width="68" height="16" rx="5" fill="' + C.hi + '" stroke="' + col + '" stroke-width="1.1"/>');
          out.push('<text x="' + (sx(lpt[0]) + (c.dx || 0)).toFixed(1) + '" y="' + (sy(lpt[1]) + (c.dy || -14) + 2).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="' + col + '">' + esc(c.label) + '</text>');
        }
      });
    }

    // Axes
    out.push('<line x1="' + gx0 + '" y1="' + gy0 + '" x2="' + gx0 + '" y2="' + (gy0 + gh) + '" stroke="' + C.axis + '" stroke-width="2" stroke-linecap="round"/>');
    out.push('<line x1="' + gx0 + '" y1="' + (gy0 + gh) + '" x2="' + (gx0 + gw) + '" y2="' + (gy0 + gh) + '" stroke="' + C.axis + '" stroke-width="2" stroke-linecap="round"/>');
    // Arrowheads
    out.push('<polygon points="' + gx0 + ',' + (gy0 - 6) + ' ' + (gx0 - 4) + ',' + (gy0 + 3) + ' ' + (gx0 + 4) + ',' + (gy0 + 3) + '" fill="' + C.axis + '"/>');
    out.push('<polygon points="' + (gx0 + gw + 6) + ',' + (gy0 + gh) + ' ' + (gx0 + gw - 3) + ',' + (gy0 + gh - 4) + ' ' + (gx0 + gw - 3) + ',' + (gy0 + gh + 4) + '" fill="' + C.axis + '"/>');
    out.push('<text x="' + (gx0 - 12) + '" y="' + (gy0 + 6) + '" text-anchor="end" font-size="12" font-weight="800" fill="' + C.ink + '">' + esc(pv.yLabel || "P") + '</text>');
    out.push('<text x="' + (gx0 + gw + 2) + '" y="' + (gy0 + gh + 20) + '" text-anchor="end" font-size="12" font-weight="800" fill="' + C.ink + '">' + esc(pv.xLabel || "V") + '</text>');

    // State points & projections
    if (pv.points) {
      pv.points.forEach(function (pt) {
        var px = sx(pt.v), py = sy(pt.p);
        if (pt.proj) {
          out.push('<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + (gy0 + gh) + '" stroke="' + C.muted + '" stroke-width="1" stroke-dasharray="3 3"/>');
          out.push('<line x1="' + gx0 + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="' + C.muted + '" stroke-width="1" stroke-dasharray="3 3"/>');
          if (pt.vLab) out.push('<text x="' + px.toFixed(1) + '" y="' + (gy0 + gh + 14).toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="700" fill="' + C.muted + '">' + esc(pt.vLab) + '</text>');
          if (pt.pLab) out.push('<text x="' + (gx0 - 7) + '" y="' + (py + 3).toFixed(1) + '" text-anchor="end" font-size="10" font-weight="700" fill="' + C.muted + '">' + esc(pt.pLab) + '</text>');
        }
        var fill = pt.active ? C.hot : pt.done ? C.good : C.hi;
        if (pt.active) {
          out.push('<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="10" fill="none" stroke="' + C.hot + '" stroke-width="2" class="pulse-soft"/>');
        }
        out.push('<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="5.5" fill="' + fill + '" stroke="' + C.ink + '" stroke-width="1.8"/>');
        out.push('<text x="' + (px + (pt.dx != null ? pt.dx : 10)).toFixed(1) + '" y="' + (py + (pt.dy != null ? pt.dy : -8)).toFixed(1) + '" font-size="12" font-weight="800" fill="' + C.ink + '">' + esc(pt.label) + '</text>');
      });
    }

    return out.join("");
  }

  function buildPathPoints(pts, sx, sy, closeBase) {
    if (!pts || !pts.length) return "";
    var d = pts.map(function (p, i) {
      return (i === 0 ? "M" : "L") + sx(p[0]).toFixed(1) + "," + sy(p[1]).toFixed(1);
    }).join(" ");
    if (closeBase) {
      var first = pts[0], last = pts[pts.length - 1];
      if (Math.abs(first[0] - last[0]) > 0.01 && Math.abs(first[1] - last[1]) > 0.01) {
        // area down to P=0
        d += " L" + sx(last[0]).toFixed(1) + "," + sy(0).toFixed(1) +
             " L" + sx(first[0]).toFixed(1) + "," + sy(0).toFixed(1) + " Z";
      } else {
        d += " Z";
      }
    }
    return d;
  }

  // ---------- Animated Piston-Cylinder Helper ----------
  function renderPiston(ox, oy, w, h, pCfg) {
    pCfg = pCfg || {};
    var level = pCfg.level != null ? pCfg.level : 0.55; // 0.25 (compressed) to 0.85 (expanded)
    var cylX = ox + 34, cylY = oy + 46, cylW = w - 68, cylH = h - 90;
    var pistonY = cylY + cylH * (1 - level);
    var temp = pCfg.temp || "warm"; // hot | warm | cold
    var gasFill = temp === "hot" ? "rgba(208,104,58,0.18)" : temp === "cold" ? "rgba(47,134,206,0.18)" : "rgba(252,220,189,0.28)";
    var pColor = temp === "hot" ? C.hot : temp === "cold" ? C.cold : "#a5650c";

    var out = [];
    // Gas cavity
    out.push('<rect x="' + cylX + '" y="' + pistonY.toFixed(1) + '" width="' + cylW + '" height="' + (cylY + cylH - pistonY).toFixed(1) + '" fill="' + gasFill + '"/>');
    // Particle container (animated in RAF)
    out.push('<g class="sim-particles" data-x="' + (cylX + 8) + '" data-y="' + (pistonY + 8).toFixed(1) + '" data-w="' + (cylW - 16) + '" data-h="' + Math.max(18, cylY + cylH - pistonY - 16).toFixed(1) + '" data-speed="' + (temp === "hot" ? 2.4 : temp === "cold" ? 0.8 : 1.4) + '" data-color="' + pColor + '"></g>');

    // Cylinder walls (U-shape open at top)
    out.push('<path d="M' + cylX + ',' + cylY + ' V' + (cylY + cylH) + ' H' + (cylX + cylW) + ' V' + cylY + '" fill="none" stroke="' + C.ink + '" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>');

    // Piston head & rod
    out.push('<rect x="' + (cylX + 3) + '" y="' + (pistonY - 14).toFixed(1) + '" width="' + (cylW - 6) + '" height="14" rx="3" fill="var(--card-2)" stroke="' + C.ink + '" stroke-width="2"/>');
    out.push('<rect x="' + (cylX + cylW / 2 - 5) + '" y="' + (oy + 18) + '" width="10" height="' + Math.max(8, pistonY - 14 - (oy + 18)).toFixed(1) + '" rx="2" fill="var(--line-strong)" stroke="' + C.ink + '" stroke-width="1.6"/>');

    // Weights on top if any
    if (pCfg.weights) {
      for (var i = 0; i < pCfg.weights; i++) {
        var wx = cylX + 18 + i * 28;
        if (wx + 22 < cylX + cylW - 10) {
          out.push('<rect x="' + wx + '" y="' + (pistonY - 28).toFixed(1) + '" width="22" height="12" rx="2.5" fill="var(--amber-soft)" stroke="' + C.ink + '" stroke-width="1.4"/>');
        }
      }
    }

    // Force / Work arrow on piston
    if (pCfg.workDir) {
      var ax = cylX + cylW / 2 + 28;
      var ay1 = pistonY - 38, ay2 = pistonY - 16;
      if (pCfg.workDir === "down") {
        out.push('<line x1="' + ax + '" y1="' + ay1 + '" x2="' + ax + '" y2="' + (ay2 - 4) + '" stroke="' + C.work + '" stroke-width="2.6" stroke-linecap="round"/>');
        out.push('<polygon points="' + (ax - 5) + ',' + (ay2 - 6) + ' ' + (ax + 5) + ',' + (ay2 - 6) + ' ' + ax + ',' + (ay2 + 2) + '" fill="' + C.work + '"/>');
        out.push('<text x="' + (ax + 10) + '" y="' + (ay1 + 10) + '" font-size="10.5" font-weight="800" fill="' + C.work + '">W &gt; 0</text>');
      } else {
        out.push('<line x1="' + ax + '" y1="' + ay2 + '" x2="' + ax + '" y2="' + (ay1 + 4) + '" stroke="' + C.work + '" stroke-width="2.6" stroke-linecap="round"/>');
        out.push('<polygon points="' + (ax - 5) + ',' + (ay1 + 6) + ' ' + (ax + 5) + ',' + (ay1 + 6) + ' ' + ax + ',' + (ay1 - 2) + '" fill="' + C.work + '"/>');
        out.push('<text x="' + (ax + 10) + '" y="' + (ay1 + 10) + '" font-size="10.5" font-weight="800" fill="' + C.work + '">W &lt; 0</text>');
      }
    }

    // Thermal reservoir at bottom (Q_in / Q_out / adiabat)
    var by = cylY + cylH + 10;
    if (pCfg.heat === "in") {
      out.push('<rect x="' + (cylX + 12) + '" y="' + (by + 10) + '" width="' + (cylW - 24) + '" height="22" rx="7" fill="' + C.redSoft + '" stroke="' + C.hot + '" stroke-width="1.5"/>');
      out.push('<text x="' + (cylX + cylW / 2) + '" y="' + (by + 25) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + C.hot + '">' + esc(pCfg.heatLabel || "Q > 0 (Source chaude)") + '</text>');
      for (var k = -1; k <= 1; k++) {
        var hx = cylX + cylW / 2 + k * 28;
        out.push('<line x1="' + hx + '" y1="' + (by + 9) + '" x2="' + hx + '" y2="' + (by - 1) + '" stroke="' + C.hot + '" stroke-width="2" class="flow-dash"/>');
      }
    } else if (pCfg.heat === "out") {
      out.push('<rect x="' + (cylX + 12) + '" y="' + (by + 10) + '" width="' + (cylW - 24) + '" height="22" rx="7" fill="' + C.blueSoft + '" stroke="' + C.cold + '" stroke-width="1.5"/>');
      out.push('<text x="' + (cylX + cylW / 2) + '" y="' + (by + 25) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + C.cold + '">' + esc(pCfg.heatLabel || "Q < 0 (Source froide)") + '</text>');
      for (var m = -1; m <= 1; m++) {
        var cx = cylX + cylW / 2 + m * 28;
        out.push('<line x1="' + cx + '" y1="' + (by - 1) + '" x2="' + cx + '" y2="' + (by + 9) + '" stroke="' + C.cold + '" stroke-width="2" class="flow-dash"/>');
      }
    } else if (pCfg.heat === "adiabat") {
      out.push('<rect x="' + (cylX - 6) + '" y="' + (cylY + 12) + '" width="6" height="' + (cylH - 12) + '" rx="2" fill="var(--line-strong)" opacity="0.7"/>');
      out.push('<rect x="' + (cylX + cylW) + '" y="' + (cylY + 12) + '" width="6" height="' + (cylH - 12) + '" rx="2" fill="var(--line-strong)" opacity="0.7"/>');
      out.push('<rect x="' + (cylX + 12) + '" y="' + (by + 10) + '" width="' + (cylW - 24) + '" height="22" rx="7" fill="var(--paper-2)" stroke="' + C.muted + '" stroke-width="1.3" stroke-dasharray="4 3"/>');
      out.push('<text x="' + (cylX + cylW / 2) + '" y="' + (by + 25) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + C.muted + '">Paroi isolante : Q = 0</text>');
    }

    if (pCfg.caption) {
      out.push('<text x="' + (cylX + cylW / 2) + '" y="' + (oy + 22) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.ink + '">' + esc(pCfg.caption) + '</text>');
    }

    return out.join("");
  }

  // ---------- Heat Machine Helper ----------
  function renderMachine(ox, oy, w, h, mCfg) {
    mCfg = mCfg || {};
    var cx = ox + w / 2;
    var hotY = oy + 20, engY = oy + h / 2 - 4, coldY = oy + h - 56;
    var hotFill = C.redSoft, coldFill = C.blueSoft;
    var isFrigo = mCfg.mode === "frigo" || mCfg.mode === "pac";
    var out = [];

    // Hot reservoir
    out.push('<rect x="' + (cx - 98) + '" y="' + hotY + '" width="196" height="40" rx="10" fill="' + hotFill + '" stroke="' + C.hot + '" stroke-width="1.8"/>');
    out.push('<text x="' + cx + '" y="' + (hotY + 18) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.hot + '">' + esc(mCfg.hotTitle || "Source chaude T_C") + '</text>');
    out.push('<text x="' + cx + '" y="' + (hotY + 33) + '" text-anchor="middle" font-size="10" font-weight="700" fill="' + C.ink2 + '">' + esc(mCfg.hotSub || "") + '</text>');

    // Cold reservoir
    out.push('<rect x="' + (cx - 98) + '" y="' + coldY + '" width="196" height="40" rx="10" fill="' + coldFill + '" stroke="' + C.cold + '" stroke-width="1.8"/>');
    out.push('<text x="' + cx + '" y="' + (coldY + 18) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.cold + '">' + esc(mCfg.coldTitle || "Source froide T_F") + '</text>');
    out.push('<text x="' + cx + '" y="' + (coldY + 33) + '" text-anchor="middle" font-size="10" font-weight="700" fill="' + C.ink2 + '">' + esc(mCfg.coldSub || "") + '</text>');

    // Pipes: Hot <-> Engine
    var qHotActive = mCfg.qHotActive !== false;
    var qColdActive = mCfg.qColdActive !== false;
    var wActive = mCfg.wActive !== false;

    if (qHotActive) {
      var clsH = isFrigo ? "flow-dash-rev" : "flow-dash";
      out.push('<line x1="' + cx + '" y1="' + (hotY + 40) + '" x2="' + cx + '" y2="' + (engY - 34) + '" stroke="' + C.hot + '" stroke-width="3.2" class="' + clsH + '"/>');
      var ayH = isFrigo ? hotY + 46 : engY - 40;
      var triH = isFrigo ? (cx - 6) + ',' + (ayH + 8) + ' ' + (cx + 6) + ',' + (ayH + 8) + ' ' + cx + ',' + ayH : (cx - 6) + ',' + (ayH - 8) + ' ' + (cx + 6) + ',' + (ayH - 8) + ' ' + cx + ',' + ayH;
      out.push('<polygon points="' + triH + '" fill="' + C.hot + '"/>');
      out.push('<text x="' + (cx + 12) + '" y="' + ((hotY + 40 + engY - 34) / 2 + 4) + '" font-size="11" font-weight="800" fill="' + C.hot + '">' + esc(mCfg.qHotLabel || "Q_C > 0") + '</text>');
    } else {
      out.push('<line x1="' + cx + '" y1="' + (hotY + 40) + '" x2="' + cx + '" y2="' + (engY - 34) + '" stroke="' + C.line + '" stroke-width="2" stroke-dasharray="4 4"/>');
    }

    if (qColdActive) {
      var clsC = isFrigo ? "flow-dash-rev" : "flow-dash";
      out.push('<line x1="' + cx + '" y1="' + (engY + 34) + '" x2="' + cx + '" y2="' + coldY + '" stroke="' + C.cold + '" stroke-width="3.2" class="' + clsC + '"/>');
      var ayC = isFrigo ? engY + 40 : coldY - 6;
      var triC = isFrigo ? (cx - 6) + ',' + (ayC + 8) + ' ' + (cx + 6) + ',' + (ayC + 8) + ' ' + cx + ',' + ayC : (cx - 6) + ',' + (ayC - 8) + ' ' + (cx + 6) + ',' + (ayC - 8) + ' ' + cx + ',' + ayC;
      out.push('<polygon points="' + triC + '" fill="' + C.cold + '"/>');
      out.push('<text x="' + (cx + 12) + '" y="' + ((engY + 34 + coldY) / 2 + 4) + '" font-size="11" font-weight="800" fill="' + C.cold + '">' + esc(mCfg.qColdLabel || "Q_F < 0") + '</text>');
    } else if (!mCfg.hideColdPipe) {
      out.push('<line x1="' + cx + '" y1="' + (engY + 34) + '" x2="' + cx + '" y2="' + coldY + '" stroke="' + C.line + '" stroke-width="2" stroke-dasharray="4 4"/>');
    }

    // Engine circle
    out.push('<circle cx="' + cx + '" cy="' + engY + '" r="34" fill="' + C.hi + '" stroke="' + C.ink + '" stroke-width="2.2"/>');
    out.push('<text x="' + cx + '" y="' + (engY - 2) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.ink + '">' + esc(mCfg.engTitle || "Fluide") + '</text>');
    out.push('<text x="' + cx + '" y="' + (engY + 13) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="' + C.muted + '">' + esc(mCfg.engSub || "Cycle") + '</text>');

    // Work pipe (to the right)
    if (wActive) {
      var wx1 = cx + 34, wx2 = cx + 115;
      var clsW = isFrigo ? "flow-dash-rev" : "flow-dash";
      out.push('<line x1="' + wx1 + '" y1="' + engY + '" x2="' + wx2 + '" y2="' + engY + '" stroke="' + C.work + '" stroke-width="3.2" class="' + clsW + '"/>');
      var axW = isFrigo ? wx1 + 6 : wx2 - 2;
      var triW = isFrigo ? (axW + 8) + ',' + (engY - 6) + ' ' + (axW + 8) + ',' + (engY + 6) + ' ' + axW + ',' + engY : (axW - 8) + ',' + (engY - 6) + ' ' + (axW - 8) + ',' + (engY + 6) + ' ' + axW + ',' + engY;
      out.push('<polygon points="' + triW + '" fill="' + C.work + '"/>');
      out.push('<text x="' + (wx2 + 6) + '" y="' + (engY - 6) + '" font-size="11" font-weight="800" fill="' + C.work + '">' + esc(mCfg.wLabel || "W < 0") + '</text>');
      if (mCfg.wSub) {
        out.push('<text x="' + (wx2 + 6) + '" y="' + (engY + 10) + '" font-size="9.5" font-weight="600" fill="' + C.muted + '">' + esc(mCfg.wSub) + '</text>');
      }
    }

    return out.join("");
  }

  // ---------- Custom Scene Dispatchers ----------
  function renderMath(sc) {
    var out = [];
    if (sc.variant === "diff-1d") {
      // Curve f(x) showing dx, df (tangent) vs Delta f
      out.push(cardBox(30, 18, 660, 355, "Approximation différentielle : df vs Δf", { badge: sc.badge || "1 variable" }));
      var ox = 95, oy = 315;
      out.push('<line x1="' + ox + '" y1="' + oy + '" x2="620" y2="' + oy + '" stroke="' + C.axis + '" stroke-width="2"/>');
      out.push('<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="62" stroke="' + C.axis + '" stroke-width="2"/>');
      out.push('<text x="625" y="' + (oy + 5) + '" font-size="12" font-weight="800" fill="' + C.ink + '">x</text>');
      out.push('<text x="' + (ox - 10) + '" y="58" text-anchor="end" font-size="12" font-weight="800" fill="' + C.ink + '">f(x)</text>');
      // Curve
      out.push('<path d="M120,285 Q320,255 565,92" fill="none" stroke="' + C.cold + '" stroke-width="3" class="draw-path"/>');
      // x0 and x0+dx
      var x0 = 250, y0 = 242, x1 = 460, y1 = 152, yt = 186;
      out.push('<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + oy + '" stroke="' + C.muted + '" stroke-dasharray="3 3"/>');
      out.push('<text x="' + x0 + '" y="' + (oy + 18) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.ink + '">x₀</text>');
      if (sc.showDx) {
        out.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x1 + '" y2="' + oy + '" stroke="' + C.muted + '" stroke-dasharray="3 3"/>');
        out.push('<text x="' + x1 + '" y="' + (oy + 18) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.ink + '">x₀ + dx</text>');
        out.push('<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="' + C.ink2 + '" stroke-width="1.6"/>');
        out.push('<text x="' + ((x0 + x1) / 2) + '" y="' + (y0 + 16) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + C.ink + '">dx = Δx</text>');
      }
      if (sc.showTangent) {
        out.push('<line x1="170" y1="263" x2="530" y2="167" stroke="' + C.hot + '" stroke-width="2.4" class="draw-path"/>');
        out.push('<line x1="' + x1 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + yt + '" stroke="' + C.hot + '" stroke-width="3"/>');
        out.push('<text x="' + (x1 + 10) + '" y="' + ((y0 + yt) / 2 + 4) + '" font-size="11.5" font-weight="800" fill="' + C.hot + '">df = f\'(x₀)·dx</text>');
      }
      if (sc.showDelta) {
        out.push('<line x1="' + (x1 + 3) + '" y1="' + yt + '" x2="' + (x1 + 3) + '" y2="' + y1 + '" stroke="' + C.work + '" stroke-width="2.6" stroke-dasharray="3 2"/>');
        out.push('<text x="' + (x1 + 12) + '" y="' + ((yt + y1) / 2 + 4) + '" font-size="10.5" font-weight="700" fill="' + C.work + '">ε(dx) → 0</text>');
      }
      out.push('<circle cx="' + x0 + '" cy="' + y0 + '" r="5.5" fill="' + C.hot + '" stroke="' + C.ink + '" stroke-width="1.8"/>');
      if (sc.showDx) out.push('<circle cx="' + x1 + '" cy="' + y1 + '" r="5.5" fill="' + C.cold + '" stroke="' + C.ink + '" stroke-width="1.8"/>');
    } else if (sc.variant === "partial") {
      // 2-variable grid showing df = (∂f/∂x)dx + (∂f/∂y)dy
      out.push(cardBox(30, 18, 660, 355, "Fonction de 2 variables f(x, y) : dérivées partielles", { badge: sc.badge || "2 variables" }));
      var bx = 130, by = 78, bw = 460, bh = 240;
      out.push('<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="10" fill="var(--card)" stroke="' + C.line + '"/>');
      var px0 = 220, py0 = 250, px1 = 470, py1 = 128;
      // X step (y fixed)
      if (sc.stepX) {
        out.push('<line x1="' + px0 + '" y1="' + py0 + '" x2="' + px1 + '" y2="' + py0 + '" stroke="' + C.hot + '" stroke-width="3.2" class="draw-path"/>');
        out.push('<polygon points="' + px1 + ',' + py0 + ' ' + (px1 - 9) + ',' + (py0 - 5) + ' ' + (px1 - 9) + ',' + (py0 + 5) + '" fill="' + C.hot + '"/>');
        out.push('<text x="' + ((px0 + px1) / 2) + '" y="' + (py0 + 22) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.hot + '">1) y constant : (∂f/∂x)_y · dx</text>');
      }
      // Y step (x fixed)
      if (sc.stepY) {
        out.push('<line x1="' + px1 + '" y1="' + py0 + '" x2="' + px1 + '" y2="' + py1 + '" stroke="' + C.cold + '" stroke-width="3.2" class="draw-path"/>');
        out.push('<polygon points="' + px1 + ',' + py1 + ' ' + (px1 - 5) + ',' + (py1 + 9) + ' ' + (px1 + 5) + ',' + (py1 + 9) + '" fill="' + C.cold + '"/>');
        out.push('<text x="' + (px1 + 12) + '" y="' + ((py0 + py1) / 2) + '" font-size="11.5" font-weight="800" fill="' + C.cold + '">2) x cst : (∂f/∂y)_x · dy</text>');
      }
      if (sc.total) {
        out.push('<line x1="' + px0 + '" y1="' + py0 + '" x2="' + px1 + '" y2="' + py1 + '" stroke="' + C.good + '" stroke-width="3.2" stroke-dasharray="6 4"/>');
        out.push('<text x="275" y="165" font-size="12" font-weight="800" fill="' + C.good + '">df = (∂f/∂x)dx + (∂f/∂y)dy</text>');
      }
      out.push('<circle cx="' + px0 + '" cy="' + py0 + '" r="6" fill="' + C.hot + '" stroke="' + C.ink + '" stroke-width="1.8"/>');
      out.push('<text x="' + (px0 - 14) + '" y="' + (py0 + 4) + '" text-anchor="end" font-size="11.5" font-weight="800" fill="' + C.ink + '">(x, y)</text>');
      if (sc.stepY) {
        out.push('<circle cx="' + px1 + '" cy="' + py1 + '" r="6" fill="' + C.good + '" stroke="' + C.ink + '" stroke-width="1.8"/>');
        out.push('<text x="' + (px1 + 12) + '" y="' + (py1 - 6) + '" font-size="11.5" font-weight="800" fill="' + C.ink + '">(x+dx, y+dy)</text>');
      }
    } else if (sc.variant === "paths") {
      // Exact DTE vs Inexact path dependence
      out.push(cardBox(24, 24, 326, 345, "Forme exacte (DTE) : df", { badge: "Δf indépendant", badgeFill: C.green }));
      out.push(cardBox(370, 24, 326, 345, "Forme non exacte : δω", { badge: "dépend du chemin", badgeFill: C.redSoft }));

      // Left box paths
      out.push('<path d="M85,295 C105,155 210,120 285,110" fill="none" stroke="' + C.good + '" stroke-width="3" class="draw-path"/>');
      out.push('<path d="M85,295 C175,305 265,245 285,110" fill="none" stroke="' + C.cold + '" stroke-width="3" stroke-dasharray="6 4"/>');
      out.push('<circle cx="85" cy="295" r="6" fill="' + C.hi + '" stroke="' + C.ink + '" stroke-width="2"/><text x="72" y="315" font-size="12" font-weight="800">A</text>');
      out.push('<circle cx="285" cy="110" r="6" fill="' + C.good + '" stroke="' + C.ink + '" stroke-width="2"/><text x="296" y="108" font-size="12" font-weight="800">B</text>');
      out.push('<text x="187" y="180" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.good + '">I₁ = I₂ = f(B) − f(A)</text>');
      out.push('<text x="187" y="346" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.ink2 + '">∂P/∂y = ∂Q/∂x  ⇒  ∮ df = 0</text>');

      // Right box paths
      out.push('<path d="M430,295 C450,155 555,120 630,110" fill="none" stroke="' + C.hot + '" stroke-width="3" class="draw-path"/>');
      out.push('<path d="M430,295 C520,305 610,245 630,110" fill="none" stroke="' + C.work + '" stroke-width="3" stroke-dasharray="6 4"/>');
      out.push('<circle cx="430" cy="295" r="6" fill="' + C.hi + '" stroke="' + C.ink + '" stroke-width="2"/><text x="417" y="315" font-size="12" font-weight="800">A</text>');
      out.push('<circle cx="630" cy="110" r="6" fill="' + C.hot + '" stroke="' + C.ink + '" stroke-width="2"/><text x="641" y="108" font-size="12" font-weight="800">B</text>');
      out.push('<text x="532" y="180" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.hot + '">I₁ ≠ I₂ (ex: δW, δQ)</text>');
      out.push('<text x="532" y="346" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.ink2 + '">∂P/∂y ≠ ∂Q/∂x  ⇒  ∮ δω ≠ 0</text>');
    }
    return '<svg class="stage-svg" viewBox="0 0 720 390">' + out.join("") + '</svg>';
  }

  function renderSystem(sc) {
    var out = [];
    if (sc.variant === "types") {
      var kinds = [
        { x: 24, t: "Système OUVERT", sub: "Échange matière + énergie", mat: true, ene: true, fill: C.green, on: sc.active === "all" || sc.active === "open" },
        { x: 256, t: "Système FERMÉ", sub: "Échange énergie seule", mat: false, ene: true, fill: C.amberSoft, on: sc.active === "all" || sc.active === "closed" },
        { x: 488, t: "Système ISOLÉ", sub: "Aucun échange (ΔU = 0)", mat: false, ene: false, fill: C.violet, on: sc.active === "all" || sc.active === "isolated" }
      ];
      kinds.forEach(function (k) {
        out.push('<g opacity="' + (k.on ? "1" : "0.38") + '">');
        out.push(cardBox(k.x, 45, 208, 290, k.t, { fill: k.on ? C.hi : C.card }));
        out.push('<circle cx="' + (k.x + 104) + '" cy="185" r="56" fill="' + k.fill + '" stroke="' + C.ink + '" stroke-width="2"' + (k.mat ? ' stroke-dasharray="6 4"' : '') + '/>');
        out.push('<text x="' + (k.x + 104) + '" y="182" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.ink + '">Système</text>');
        out.push('<text x="' + (k.x + 104) + '" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="' + C.muted + '">' + (k.mat ? "Paroi perméable" : k.ene ? "Paroi diatherme" : "Paroi adiabatique") + '</text>');
        if (k.ene) {
          out.push('<line x1="' + (k.x + 18) + '" y1="185" x2="' + (k.x + 48) + '" y2="185" stroke="' + C.hot + '" stroke-width="2.6" class="flow-dash"/>');
          out.push('<text x="' + (k.x + 28) + '" y="174" font-size="10.5" font-weight="800" fill="' + C.hot + '">Q, W</text>');
        }
        if (k.mat) {
          out.push('<line x1="' + (k.x + 160) + '" y1="185" x2="' + (k.x + 190) + '" y2="185" stroke="' + C.good + '" stroke-width="2.6" class="flow-dash"/>');
          out.push('<text x="' + (k.x + 175) + '" y="174" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + C.good + '">dm</text>');
        }
        out.push('<text x="' + (k.x + 104) + '" y="308" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + C.ink2 + '">' + esc(k.sub) + '</text>');
        out.push('</g>');
      });
    } else if (sc.variant === "zero") {
      out.push(cardBox(36, 36, 648, 318, "Principe zéro : Équilibre thermique & Thermométrie", { badge: "T_A = T_B = T_C" }));
      out.push('<rect x="85" y="135" width="140" height="110" rx="14" fill="' + C.redSoft + '" stroke="' + C.ink + '" stroke-width="2"/>');
      out.push('<text x="155" y="185" text-anchor="middle" font-size="15" font-weight="800">Corps A</text>');
      out.push('<text x="155" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.hot + '">T_A = 298 K</text>');

      out.push('<rect x="290" y="110" width="140" height="160" rx="14" fill="' + C.green + '" stroke="' + C.ink + '" stroke-width="2"/>');
      out.push('<text x="360" y="176" text-anchor="middle" font-size="14" font-weight="800">Thermomètre C</text>');
      out.push('<text x="360" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.good + '">T_C = 298 K</text>');

      out.push('<rect x="495" y="135" width="140" height="110" rx="14" fill="' + C.blueSoft + '" stroke="' + C.ink + '" stroke-width="2"/>');
      out.push('<text x="565" y="185" text-anchor="middle" font-size="15" font-weight="800">Corps B</text>');
      out.push('<text x="565" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.cold + '">T_B = 298 K</text>');

      out.push('<line x1="225" y1="190" x2="290" y2="190" stroke="' + C.ink + '" stroke-width="2.5" stroke-dasharray="5 4" class="flow-dash"/>');
      out.push('<line x1="430" y1="190" x2="495" y2="190" stroke="' + C.ink + '" stroke-width="2.5" stroke-dasharray="5 4" class="flow-dash"/>');
      out.push('<text x="360" y="318" text-anchor="middle" font-size="12" font-weight="800" fill="' + C.ink + '">Si A ~ C et B ~ C en équilibre thermique  ⇒  A ~ B (même température T)</text>');
    }
    return '<svg class="stage-svg" viewBox="0 0 720 390">' + out.join("") + '</svg>';
  }

  function renderEntropy(sc) {
    var out = [];
    if (sc.variant === "joule") {
      out.push(cardBox(30, 26, 660, 338, "Détente de Joule–Gay-Lussac (enceinte rigide isolée : W = 0, Q = 0)", { badge: sc.opened ? "Irréversible" : "État initial", badgeFill: sc.opened ? C.redSoft : C.green }));
      // Two chambers
      var xL = 110, xR = 360, y0 = 105, cw = 250, ch = 175;
      out.push('<rect x="' + xL + '" y="' + y0 + '" width="' + (cw * 2) + '" height="' + ch + '" rx="12" fill="var(--card)" stroke="' + C.ink + '" stroke-width="3"/>');
      if (!sc.opened) {
        out.push('<line x1="' + xR + '" y1="' + y0 + '" x2="' + xR + '" y2="' + (y0 + ch) + '" stroke="' + C.ink + '" stroke-width="3"/>');
        out.push('<rect x="' + (xR - 14) + '" y="' + (y0 + ch / 2 - 14) + '" width="28" height="28" rx="6" fill="' + C.amberSoft + '" stroke="' + C.ink + '" stroke-width="1.6"/>');
        out.push('<text x="' + xR + '" y="' + (y0 + ch / 2 + 4) + '" text-anchor="middle" font-size="10" font-weight="800">Rob.</text>');
        out.push('<g class="sim-particles" data-x="' + (xL + 10) + '" data-y="' + (y0 + 10) + '" data-w="' + (cw - 20) + '" data-h="' + (ch - 20) + '" data-speed="1.5" data-color="' + C.hot + '"></g>');
        out.push('<text x="' + (xL + cw / 2) + '" y="' + (y0 + ch + 26) + '" text-anchor="middle" font-size="11.5" font-weight="800">Gaz parfait (V₁, T₀)</text>');
        out.push('<text x="' + (xR + cw / 2) + '" y="' + (y0 + ch + 26) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.muted + '">Vide (P = 0)</text>');
      } else {
        out.push('<line x1="' + xR + '" y1="' + y0 + '" x2="' + xR + '" y2="' + (y0 + 35) + '" stroke="' + C.muted + '" stroke-width="2" stroke-dasharray="4 4"/>');
        out.push('<line x1="' + xR + '" y1="' + (y0 + ch - 35) + '" x2="' + xR + '" y2="' + (y0 + ch) + '" stroke="' + C.muted + '" stroke-width="2" stroke-dasharray="4 4"/>');
        out.push('<g class="sim-particles" data-x="' + (xL + 10) + '" data-y="' + (y0 + 10) + '" data-w="' + (cw * 2 - 20) + '" data-h="' + (ch - 20) + '" data-speed="1.5" data-color="' + C.hot + '" data-count="22"></g>');
        out.push('<text x="' + xR + '" y="' + (y0 + ch + 26) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + C.hot + '">Volume doublé (2V₁, T₀) : ΔU = 0 mais ΔS = S_c = nR ln(2) &gt; 0</text>');
      }
    } else if (sc.variant === "glass") {
      // Verre d'eau 80°C -> 25°C du cours
      out.push(cardBox(30, 26, 660, 338, "Exemple du cours : Verre d'eau (100 g à 80°C → atmosphère 25°C)", { badge: "S_c > 0", badgeFill: C.redSoft }));
      out.push('<rect x="105" y="105" width="150" height="165" rx="12" fill="' + (sc.cooled ? C.blueSoft : C.redSoft) + '" stroke="' + C.ink + '" stroke-width="2.4"/>');
      out.push('<text x="180" y="182" text-anchor="middle" font-size="15" font-weight="800">' + (sc.cooled ? "25 °C (298 K)" : "80 °C (353 K)") + '</text>');
      out.push('<text x="180" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.muted + '">100 g eau</text>');

      out.push('<line x1="265" y1="185" x2="395" y2="185" stroke="' + C.hot + '" stroke-width="3.2" class="flow-dash"/>');
      out.push('<polygon points="395,185 385,179 385,191" fill="' + C.hot + '"/>');
      out.push('<text x="330" y="172" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.hot + '">Q = −5500 cal</text>');

      out.push('<rect x="405" y="105" width="220" height="165" rx="12" fill="' + C.green + '" stroke="' + C.ink + '" stroke-width="2.2"/>');
      out.push('<text x="515" y="178" text-anchor="middle" font-size="14" font-weight="800">Atmosphère</text>');
      out.push('<text x="515" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.good + '">T_ext = 25 °C (298 K)</text>');

      if (sc.showBalance) {
        out.push('<text x="360" y="315" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C.ink + '">ΔS_eau = −16,9 cal/K  |  ΔS_atm = +18,5 cal/K  ⇒  S_c = +1,6 cal/K &gt; 0</text>');
      }
    }
    return '<svg class="stage-svg" viewBox="0 0 720 390">' + out.join("") + '</svg>';
  }

  // ---------- Corrigé : tableau de calcul ----------
  function renderBoard(sc) {
    var out = [];
    out.push(cardBox(20, 14, 680, 362, sc.title || "Corrigé détaillé", { badge: sc.badge, badgeFill: sc.badgeFill }));
    var x0 = 44;
    var y = 58;
    var maxY = 340;
    (sc.rows || []).forEach(function (r) {
      if (r.gap) y += r.gap;
      if (r.head) {
        out.push('<text x="' + x0 + '" y="' + y + '" font-size="9.5" font-weight="800" letter-spacing="0.9" fill="' + C.muted + '">' + esc(r.head) + '</text>');
        y += 19;
        return;
      }
      if (y > maxY) return;
      var size = r.size || 13.5;
      var tone = r.tone ? (C[r.tone] || r.tone) : C.ink;
      if (r.on) {
        out.push('<rect x="' + (x0 - 12) + '" y="' + (y - size - 1) + '" width="656" height="' + (size + 11) + '" rx="7" fill="' + (r.fill || "var(--amber-soft)") + '" stroke="' + C.ink2 + '" stroke-width="1.1"/>');
      }
      var tx = x0;
      if (r.mark) {
        var good = r.mark === "check";
        out.push('<circle cx="' + (x0 + 8) + '" cy="' + (y - size / 3 - 1) + '" r="7.5" fill="' + (good ? C.green : C.redSoft) + '" stroke="' + C.ink2 + '" stroke-width="1.1"/>');
        out.push('<text x="' + (x0 + 8) + '" y="' + (y - size / 3 + 2.6) + '" text-anchor="middle" font-size="10" font-weight="800">' + (good ? "✓" : "✗") + '</text>');
        tx = x0 + 24;
      }
      out.push('<text x="' + tx + '" y="' + y + '" font-size="' + size + '" font-weight="' + (r.bold ? 800 : 600) + '" fill="' + tone + '">' + esc(r.t) + '</text>');
      y += size + (r.after != null ? r.after : 13);
      if (r.sub) {
        out.push('<text x="' + tx + '" y="' + (y - 3) + '" font-size="11" font-weight="600" fill="' + C.muted + '">' + esc(r.sub) + '</text>');
        y += 12;
      }
    });
    if (sc.note) {
      out.push('<line x1="44" y1="' + Math.min(y + 2, 352) + '" x2="676" y2="' + Math.min(y + 2, 352) + '" stroke="' + C.line + '" stroke-width="1" stroke-dasharray="3 3"/>');
      out.push('<text x="44" y="' + Math.min(y + 22, 372) + '" font-size="11.5" font-weight="700" fill="' + C.ink2 + '">' + esc(sc.note) + '</text>');
    }
    return '<svg class="stage-svg" viewBox="0 0 720 390">' + out.join("") + '</svg>';
  }

  // ---------- Corrigé : test de Schwarz ----------
  function renderSchwarz(sc) {
    var out = [];
    var exact = sc.exact !== false;
    out.push(cardBox(20, 14, 680, 362, sc.title || "Test de Schwarz", {
      badge: sc.badge || (exact ? "DTE ✓" : "Pas une DTE"),
      badgeFill: exact ? C.green : C.redSoft
    }));
    out.push('<rect x="44" y="48" width="632" height="40" rx="9" fill="var(--card)" stroke="' + C.ink2 + '" stroke-width="1.2"/>');
    out.push('<text x="360" y="74" text-anchor="middle" font-size="15" font-weight="800">' + esc(sc.form || "") + '</text>');

    var boxes = [
      { x: 44, label: "P(x, y)", t: sc.p, tone: C.hot, head: "∂P/∂y" + (sc.vars ? " (x fixé)" : ""), val: sc.dpdy },
      { x: 360, label: "Q(x, y)", t: sc.q, tone: C.cold, head: "∂Q/∂x" + (sc.vars ? " (y fixé)" : ""), val: sc.dqdx }
    ];
    boxes.forEach(function (b) {
      out.push('<rect x="' + b.x + '" y="104" width="316" height="128" rx="10" fill="var(--card)" stroke="' + C.ink2 + '" stroke-width="1.3"/>');
      out.push('<text x="' + (b.x + 14) + '" y="' + 126 + '" font-size="9.5" font-weight="800" letter-spacing="0.8" fill="' + C.muted + '">' + esc(b.label) + '</text>');
      out.push('<text x="' + (b.x + 14) + '" y="' + 150 + '" font-size="14" font-weight="800" fill="' + b.tone + '">' + esc(b.t) + '</text>');
      out.push('<text x="' + (b.x + 14) + '" y="' + 180 + '" font-size="10.5" font-weight="800" fill="' + C.muted + '">' + esc(b.head) + '</text>');
      out.push('<text x="' + (b.x + 14) + '" y="' + 205 + '" font-size="14" font-weight="800" fill="' + C.ink + '">' + esc(b.val) + '</text>');
    });

    out.push('<circle cx="360" cy="168" r="16" fill="var(--stage-bg)" stroke="' + C.ink2 + '" stroke-width="1.2"/>');
    out.push('<text x="360" y="174" text-anchor="middle" font-size="16" font-weight="800" fill="' + (exact ? C.good : C.bad) + '">' + (exact ? "=" : "≠") + '</text>');

    out.push('<rect x="44" y="248" width="632" height="52" rx="10" fill="' + (exact ? "var(--green-tile)" : "var(--red-soft)") + '" stroke="' + C.ink2 + '" stroke-width="1.3"/>');
    out.push('<text x="60" y="270" font-size="9.5" font-weight="800" letter-spacing="0.8" fill="' + C.muted + '">VERDICT</text>');
    out.push('<text x="60" y="291" font-size="13.5" font-weight="800" fill="' + (exact ? C.good : C.bad) + '">' + esc(sc.verdict || (exact ? "δω est une différentielle totale exacte" : "δω n'est pas une différentielle totale exacte")) + '</text>');
    if (sc.f) {
      out.push('<text x="44" y="330" font-size="13" font-weight="700" fill="' + C.ink + '">' + esc(sc.f) + '</text>');
    }
    if (sc.note) {
      out.push('<text x="44" y="' + (sc.f ? 352 : 330) + '" font-size="11" font-weight="600" fill="' + C.muted + '">' + esc(sc.note) + '</text>');
    }
    return '<svg class="stage-svg" viewBox="0 0 720 390">' + out.join("") + '</svg>';
  }

  function render(svgEl, scene) {
    stopAnim();
    if (!svgEl || !scene) return;

    var html = "";
    if (scene.kind === "pv") {
      html = '<svg class="stage-svg" viewBox="0 0 720 390">' +
        cardBox(20, 14, 680, 362, scene.title || "Diagramme de Clapeyron (P, V)", { badge: scene.badge }) +
        renderPV(24, 34, 672, 336, scene.pv) +
        '</svg>';
    } else if (scene.kind === "piston") {
      html = '<svg class="stage-svg" viewBox="0 0 720 390">' +
        cardBox(150, 14, 420, 362, scene.title || "Cylindre & Piston", { badge: scene.badge }) +
        renderPiston(175, 42, 370, 326, scene.piston) +
        '</svg>';
    } else if (scene.kind === "pv-piston") {
      html = '<svg class="stage-svg" viewBox="0 0 720 390">' +
        cardBox(14, 14, 412, 362, scene.pvTitle || "Diagramme (P, V)", { badge: scene.badge }) +
        renderPV(18, 36, 402, 334, scene.pv) +
        cardBox(440, 14, 266, 362, scene.pistonTitle || "Système réel", { fill: C.card }) +
        renderPiston(446, 40, 254, 326, scene.piston) +
        '</svg>';
    } else if (scene.kind === "pv-machine") {
      html = '<svg class="stage-svg" viewBox="0 0 720 390">' +
        cardBox(14, 14, 402, 362, scene.pvTitle || "Diagramme (P, V)", { badge: scene.badge }) +
        renderPV(18, 36, 392, 334, scene.pv) +
        cardBox(430, 14, 276, 362, scene.mTitle || "Machine ditherme", { fill: C.card }) +
        renderMachine(434, 44, 268, 324, scene.machine) +
        '</svg>';
    } else if (scene.kind === "machine") {
      html = '<svg class="stage-svg" viewBox="0 0 720 390">' +
        cardBox(90, 14, 540, 362, scene.title || "Machine thermique", { badge: scene.badge }) +
        renderMachine(140, 44, 440, 324, scene.machine) +
        '</svg>';
    } else if (scene.kind === "math") {
      html = renderMath(scene);
    } else if (scene.kind === "system") {
      html = renderSystem(scene);
    } else if (scene.kind === "entropy") {
      html = renderEntropy(scene);
    } else if (scene.kind === "board") {
      html = renderBoard(scene);
    } else if (scene.kind === "schwarz") {
      html = renderSchwarz(scene);
    }

    svgEl.innerHTML = html;
    startParticles(svgEl);
  }

  function startParticles(root) {
    var groups = root.querySelectorAll(".sim-particles");
    if (!groups.length) return;
    var state = [];
    groups.forEach(function (g) {
      var x = parseFloat(g.dataset.x);
      var y = parseFloat(g.dataset.y);
      var w = parseFloat(g.dataset.w);
      var h = parseFloat(g.dataset.h);
      var spd = parseFloat(g.dataset.speed || "1.3");
      var col = g.dataset.color || "#d0683a";
      var count = parseInt(g.dataset.count || "14", 10);
      var dots = [];
      for (var i = 0; i < count; i++) {
        var ang = (i * 2.39996);
        var cx = x + ((i * 37) % Math.max(10, w));
        var cy = y + ((i * 53) % Math.max(10, h));
        var vx = Math.cos(ang) * spd;
        var vy = Math.sin(ang) * spd;
        var c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        c.setAttribute("r", "3.4");
        c.setAttribute("fill", col);
        c.setAttribute("stroke", "var(--ink)");
        c.setAttribute("stroke-width", "1");
        g.appendChild(c);
        dots.push({ el: c, x: cx, y: cy, vx: vx, vy: vy });
      }
      state.push({ x: x, y: y, w: w, h: h, dots: dots });
    });

    function tick() {
      for (var s = 0; s < state.length; s++) {
        var b = state[s];
        for (var i = 0; i < b.dots.length; i++) {
          var d = b.dots[i];
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < b.x) { d.x = b.x; d.vx = Math.abs(d.vx); }
          if (d.x > b.x + b.w) { d.x = b.x + b.w; d.vx = -Math.abs(d.vx); }
          if (d.y < b.y) { d.y = b.y; d.vy = Math.abs(d.vy); }
          if (d.y > b.y + b.h) { d.y = b.y + b.h; d.vy = -Math.abs(d.vy); }
          d.el.setAttribute("cx", d.x.toFixed(1));
          d.el.setAttribute("cy", d.y.toFixed(1));
        }
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  // Curve generators for Clapeyron diagrams
  function isoPts(k, v1, v2, steps) {
    steps = steps || 28;
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var v = v1 + ((v2 - v1) * i) / steps;
      pts.push([v, k / v]);
    }
    return pts;
  }
  function adiPts(k, gamma, v1, v2, steps) {
    steps = steps || 28;
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var v = v1 + ((v2 - v1) * i) / steps;
      pts.push([v, k / Math.pow(v, gamma)]);
    }
    return pts;
  }

  window.Diagrams = {
    render: render,
    stop: stopAnim,
    isoPts: isoPts,
    adiPts: adiPts
  };
})();

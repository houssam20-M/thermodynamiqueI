(function () {
  "use strict";

  var R = 8.314;

  function fmt(x, unit) {
    if (!isFinite(x)) return "—";
    var abs = Math.abs(x);
    var s = abs >= 1000 ? x.toFixed(0) : abs >= 10 ? x.toFixed(1) : x.toFixed(2);
    return s + (unit ? " " + unit : "");
  }

  // ==================== SIMULATEUR P-V ====================
  function renderSimulator(sheetEl) {
    sheetEl.classList.add("is-scroll");
    sheetEl.innerHTML =
      '<div class="lesson-head">' +
        '<div class="crumb">Simulateur interactif <span>/</span> Clapeyron (P, V)</div>' +
        '<div class="lesson-head__row">' +
          '<h1 class="title">Laboratoire Gaz Parfait & Cycles</h1>' +
          '<div class="tags"><span class="tag tag--mint">R = 8,314 J/mol·K</span><span class="tag tag--sand">Calcul en direct</span></div>' +
        '</div>' +
        '<p class="subtitle">Comparez Isotherme, Isobare, Isochore, Adiabatique (Laplace) ou un cycle complet de Carnot / Otto / Diesel.</p>' +
      '</div>' +
      '<div class="view-wrap">' +
        '<div class="sim-grid">' +
          '<div class="card sim-panel">' +
            '<div class="sim-field">' +
              '<label for="sim-mode">Mode</label>' +
              '<select id="sim-mode">' +
                '<option value="iso">Transformation Isotherme (T = cte)</option>' +
                '<option value="bar">Transformation Isobare (P = cte)</option>' +
                '<option value="cho">Transformation Isochore (V = cte)</option>' +
                '<option value="adi">Transformation Adiabatique (PV^γ = cte)</option>' +
                '<option value="carnot">Cycle de Carnot (T_C, T_F, V_B/V_A)</option>' +
                '<option value="otto">Cycle d\'Otto (Beau de Rochas)</option>' +
              '</select>' +
            '</div>' +
            '<div class="sim-row">' +
              '<div class="sim-field"><label for="sim-n">n (mol)</label><input id="sim-n" type="number" value="1" min="0.1" max="10" step="0.1"></div>' +
              '<div class="sim-field"><label for="sim-g">γ = C_P/C_V</label><input id="sim-g" type="number" value="1.4" min="1.1" max="1.67" step="0.01"></div>' +
            '</div>' +
            '<div class="sim-row">' +
              '<div class="sim-field"><label for="sim-t1">T₁ / T_C (K)</label><input id="sim-t1" type="number" value="600" min="150" max="2000" step="10"></div>' +
              '<div class="sim-field"><label for="sim-v1">V₁ (L)</label><input id="sim-v1" type="number" value="10" min="2" max="80" step="1"></div>' +
            '</div>' +
            '<div class="sim-field" id="wrap-v2">' +
              '<label for="sim-v2"><span>V₂ (L)</span><span id="sim-v2-val">25 L</span></label>' +
              '<input id="sim-v2" type="range" min="3" max="80" step="1" value="25">' +
            '</div>' +
            '<div class="sim-field" id="wrap-tf" hidden>' +
              '<label for="sim-tf"><span>T_F ou T₂ (K)</span><span id="sim-tf-val">300 K</span></label>' +
              '<input id="sim-tf" type="range" min="120" max="1200" step="10" value="300">' +
            '</div>' +
            '<div class="sim-field" id="wrap-tau" hidden>' +
              '<label for="sim-tau"><span>Taux compression τ</span><span id="sim-tau-val">8</span></label>' +
              '<input id="sim-tau" type="range" min="2" max="18" step="0.5" value="8">' +
            '</div>' +
            '<div class="formula-box" id="sim-eq" style="margin-top:4px"></div>' +
          '</div>' +
          '<div class="card sim-stage">' +
            '<svg id="sim-svg" class="stage-svg" viewBox="0 0 640 340" style="height:310px"></svg>' +
            '<table class="sim-table" id="sim-tbl"></table>' +
          '</div>' +
        '</div>' +
      '</div>';

    var modeEl = sheetEl.querySelector("#sim-mode");
    var nEl = sheetEl.querySelector("#sim-n");
    var gEl = sheetEl.querySelector("#sim-g");
    var t1El = sheetEl.querySelector("#sim-t1");
    var v1El = sheetEl.querySelector("#sim-v1");
    var v2El = sheetEl.querySelector("#sim-v2");
    var tfEl = sheetEl.querySelector("#sim-tf");
    var tauEl = sheetEl.querySelector("#sim-tau");

    function update() {
      var mode = modeEl.value;
      var n = Math.max(0.1, parseFloat(nEl.value) || 1);
      var g = Math.min(1.67, Math.max(1.1, parseFloat(gEl.value) || 1.4));
      var T1 = Math.max(100, parseFloat(t1El.value) || 600);
      var V1 = Math.max(1, parseFloat(v1El.value) || 10) * 1e-3; // m3
      var V2 = Math.max(1, parseFloat(v2El.value) || 25) * 1e-3;
      var TF = Math.min(T1 - 20, Math.max(100, parseFloat(tfEl.value) || 300));
      var tau = Math.max(2, parseFloat(tauEl.value) || 8);

      sheetEl.querySelector("#wrap-v2").hidden = (mode === "cho" || mode === "otto");
      sheetEl.querySelector("#wrap-tf").hidden = (mode !== "cho" && mode !== "carnot");
      sheetEl.querySelector("#wrap-tau").hidden = (mode !== "otto");
      sheetEl.querySelector("#sim-v2-val").textContent = (V2 * 1e3).toFixed(0) + " L";
      sheetEl.querySelector("#sim-tf-val").textContent = TF.toFixed(0) + " K";
      sheetEl.querySelector("#sim-tau-val").textContent = tau.toFixed(1);

      var cv = R / (g - 1);
      var cp = g * cv;
      var P1 = (n * R * T1) / V1;
      var W = 0, Q = 0, dU = 0, dH = 0, dS = 0, eta = null;
      var eqText = "";
      var curves = [];
      var pts = [];
      var areas = [];

      if (mode === "iso") {
        var P2 = (n * R * T1) / V2;
        W = -n * R * T1 * Math.log(V2 / V1);
        Q = -W;
        dU = 0; dH = 0;
        dS = n * R * Math.log(V2 / V1);
        eqText = "W = −nRT ln(V₂/V₁)  |  Q = −W  |  ΔU = 0";
        var vA = V1 * 1e3, vB = V2 * 1e3;
        var k = (P1 / 1e5) * vA;
        var arr = window.Diagrams.isoPts(k, vA, vB, 30);
        areas.push({ points: arr, fill: "rgba(124,99,208,0.18)" });
        curves.push({ points: arr, tone: "hot", arrow: true });
        pts.push({ v: vA, p: P1 / 1e5, label: "1", done: true }, { v: vB, p: P2 / 1e5, label: "2", active: true });
      } else if (mode === "bar") {
        var T2 = T1 * (V2 / V1);
        W = -P1 * (V2 - V1);
        Q = n * cp * (T2 - T1);
        dU = n * cv * (T2 - T1);
        dH = Q;
        dS = n * cp * Math.log(T2 / T1);
        eqText = "W = −P₁(V₂ − V₁)  |  Q_P = ΔH = n c_P ΔT";
        var vA = V1 * 1e3, vB = V2 * 1e3, pBar = P1 / 1e5;
        areas.push({ points: [[vA, pBar], [vB, pBar], [vB, 0], [vA, 0]], fill: "rgba(63,164,86,0.18)" });
        curves.push({ points: [[vA, pBar], [vB, pBar]], tone: "good", arrow: true });
        pts.push({ v: vA, p: pBar, label: "1", done: true }, { v: vB, p: pBar, label: "2", active: true });
      } else if (mode === "cho") {
        var T2 = TF;
        var P2 = P1 * (T2 / T1);
        W = 0;
        Q = n * cv * (T2 - T1);
        dU = Q;
        dH = n * cp * (T2 - T1);
        dS = n * cv * Math.log(T2 / T1);
        eqText = "W = 0  |  Q_V = ΔU = n c_V (T₂ − T₁)";
        var vA = V1 * 1e3;
        curves.push({ points: [[vA, P1 / 1e5], [vA, P2 / 1e5]], tone: "cold", arrow: true });
        pts.push({ v: vA, p: P1 / 1e5, label: "1", done: true }, { v: vA, p: P2 / 1e5, label: "2", active: true });
      } else if (mode === "adi") {
        var T2 = T1 * Math.pow(V1 / V2, g - 1);
        var P2 = P1 * Math.pow(V1 / V2, g);
        Q = 0;
        dU = n * cv * (T2 - T1);
        W = dU;
        dH = n * cp * (T2 - T1);
        dS = 0;
        eqText = "PV^γ = cte  |  Q = 0  |  W = ΔU = (P₂V₂−P₁V₁)/(γ−1)";
        var vA = V1 * 1e3, vB = V2 * 1e3;
        var ka = (P1 / 1e5) * Math.pow(vA, g);
        var arr = window.Diagrams.adiPts(ka, g, vA, vB, 30);
        areas.push({ points: arr, fill: "rgba(208,104,58,0.18)" });
        curves.push({ points: arr, tone: "work", arrow: true });
        pts.push({ v: vA, p: P1 / 1e5, label: "1", done: true }, { v: vB, p: P2 / 1e5, label: "2", active: true });
      } else if (mode === "carnot") {
        var r = Math.max(1.2, V2 / V1);
        var Qc = n * R * T1 * Math.log(r);
        var Qf = -n * R * TF * Math.log(r);
        Q = Qc + Qf;
        W = -Q;
        eta = 1 - TF / T1;
        eqText = "η_C = 1 − T_F / T_C = " + (eta * 100).toFixed(1) + " %";
        var vA = 1.2, vB = Math.min(3.0, 1.2 * r);
        var vC = vB * Math.pow(T1 / TF, 1 / (g - 1));
        var vD = vA * Math.pow(T1 / TF, 1 / (g - 1));
        var kC = 5.4, kF = 5.4 * (TF / T1);
        var pB = kC / vB, pD = kF / vD;
        var cAB = window.Diagrams.isoPts(kC, vA, vB);
        var cBC = window.Diagrams.adiPts(pB * Math.pow(vB, g), g, vB, vC);
        var cCD = window.Diagrams.isoPts(kF, vC, vD);
        var cDA = window.Diagrams.adiPts(pD * Math.pow(vD, g), g, vD, vA);
        areas.push({ points: cAB.concat(cBC).concat(cCD).concat(cDA), fill: "rgba(63,164,86,0.20)" });
        curves.push({ points: cAB, tone: "hot", arrow: true }, { points: cBC, tone: "work", arrow: true }, { points: cCD, tone: "cold", arrow: true }, { points: cDA, tone: "work", arrow: true });
        pts.push({ v: vA, p: kC / vA, label: "A" }, { v: vB, p: pB, label: "B" }, { v: vC, p: kF / vC, label: "C" }, { v: vD, p: pD, label: "D" });
      } else if (mode === "otto") {
        eta = 1 - Math.pow(tau, 1 - g);
        var T2 = T1 * Math.pow(tau, g - 1);
        var T3 = T2 * 1.8;
        var T4 = T3 * Math.pow(tau, 1 - g);
        var Qc = n * cv * (T3 - T2);
        var Qf = n * cv * (T1 - T4);
        Q = Qc + Qf;
        W = -Q;
        eqText = "η_Otto = 1 − τ^(1−γ) = " + (eta * 100).toFixed(1) + " %";
        var vMin = 1.1, vMax = 4.2;
        var c12 = window.Diagrams.adiPts(0.7 * Math.pow(vMax, g), g, vMax, vMin);
        var p2 = c12[c12.length - 1][1], p3 = p2 * 1.65;
        var c34 = window.Diagrams.adiPts(p3 * Math.pow(vMin, g), g, vMin, vMax);
        var p4 = c34[c34.length - 1][1];
        areas.push({ points: c12.concat([[vMin, p3]]).concat(c34).concat([[vMax, 0.7]]), fill: "rgba(208,104,58,0.18)" });
        curves.push({ points: c12, tone: "work", arrow: true }, { points: [[vMin, p2], [vMin, p3]], tone: "hot", arrow: true }, { points: c34, tone: "work", arrow: true }, { points: [[vMax, p4], [vMax, 0.7]], tone: "cold", arrow: true });
        pts.push({ v: vMax, p: 0.7, label: "1" }, { v: vMin, p: p2, label: "2" }, { v: vMin, p: p3, label: "3" }, { v: vMax, p: p4, label: "4" });
      }

      sheetEl.querySelector("#sim-eq").innerHTML =
        '<div class="formula-box__label">Relation</div><div class="formula-box__eq">' + eqText + '</div>';

      // Auto-bounds for SVG PV
      var allV = [0.5], allP = [0.5];
      curves.forEach(function (c) { c.points.forEach(function (p) { allV.push(p[0]); allP.push(p[1]); }); });
      var vMaxPlot = Math.max.apply(null, allV) * 1.15;
      var pMaxPlot = Math.max.apply(null, allP) * 1.18;

      var svgEl = sheetEl.querySelector("#sim-svg");
      var fakeScene = {
        kind: "pv",
        title: mode === "carnot" || mode === "otto" ? "Cycle dans (P, V)" : "Transformation (P en bar, V en L)",
        badge: eta != null ? "η = " + (eta * 100).toFixed(1) + "%" : mode.toUpperCase(),
        pv: { vMin: 0, vMax: vMaxPlot, pMin: 0, pMax: pMaxPlot, areas: areas, curves: curves, points: pts, yLabel: "P (bar)", xLabel: "V (L)" }
      };
      window.Diagrams.render(svgEl, fakeScene);

      sheetEl.querySelector("#sim-tbl").innerHTML =
        '<thead><tr><th>Grandeur</th><th>Valeur (SI)</th><th>Interprétation</th></tr></thead>' +
        '<tbody>' +
          '<tr><td>Travail W</td><td>' + fmt(W, "J") + '</td><td>' + (W < 0 ? "Fourni par le gaz" : W > 0 ? "Reçu par le gaz" : "Nul") + '</td></tr>' +
          '<tr><td>Chaleur Q</td><td>' + fmt(Q, "J") + '</td><td>' + (Q > 0 ? "Absorbée" : Q < 0 ? "Cédée" : "Adiabatique") + '</td></tr>' +
          '<tr><td>ΔU</td><td>' + fmt(dU, "J") + '</td><td>Variation énergie interne</td></tr>' +
          '<tr><td>ΔS</td><td>' + fmt(dS, "J/K") + '</td><td>Variation entropie</td></tr>' +
          (eta != null ? '<tr><td>Rendement η</td><td>' + (eta * 100).toFixed(2) + ' %</td><td>Performance du cycle</td></tr>' : '') +
        '</tbody>';
    }

    [modeEl, nEl, gEl, t1El, v1El, v2El, tfEl, tauEl].forEach(function (el) {
      el.addEventListener("input", update);
    });
    update();
  }

  // ==================== DOCUMENTS & EXAMENS READER ====================
  var DOC_GROUPS = {
    cours: {
      title: "Cours officiel & Formulaire",
      items: ["prof1", "prof2", "prof3", "prof4", "prof5", "form", "ch1", "ch2", "ch3", "ch4", "ch5"]
    },
    td: {
      title: "TD & Séries corrigées",
      items: ["td1", "td1c", "td2", "td3", "td4", "calo", "s1", "s1c", "s2", "s2c", "s3", "s3c", "s4", "s4c", "s5", "s5c", "s6", "s6c"]
    },
    machines: {
      title: "Diaporamas Machines thermiques",
      items: ["m-carnot", "m-diesel", "m-bochas", "m-lenoir", "m-cycle"]
    },
    exams: {
      title: "Contrôles, Examens & Polycopié Raji",
      items: ["ex1", "ex2", "ex3", "excorr", "expoly"]
    }
  };

  function renderDocsView(sheetEl, defaultCat, initialSlug) {
    var DOCS = window.DOCS || {};
    var cat = defaultCat || "cours";
    var slugs = DOC_GROUPS[cat].items.filter(function (s) { return DOCS[s]; });
    var curSlug = initialSlug && DOCS[initialSlug] ? initialSlug : slugs[0];
    var curPage = 1;

    try {
      var saved = JSON.parse(localStorage.getItem("th:docpos") || "{}");
      if (saved[curSlug]) curPage = saved[curSlug];
    } catch (e) {}

    sheetEl.classList.add("is-scroll");
    sheetEl.innerHTML =
      '<div class="lesson-head">' +
        '<div class="crumb">Bibliothèque hors-ligne <span>/</span> 516 pages pré-rendues</div>' +
        '<div class="lesson-head__row">' +
          '<h1 class="title">' + (cat === "exams" ? "Examens & Corrigés" : "Cours, TD & Formulaires PDF") + '</h1>' +
          '<div class="tags"><span class="tag tag--sand">Ressources S1</span><span class="tag tag--mint">Hors ligne</span></div>' +
        '</div>' +
        '<p class="subtitle">Feuilletez les PDF officiels page par page (← → ou curseur) ou ouvrez l\'original.</p>' +
      '</div>' +
      '<div class="view-wrap">' +
        '<div class="docs-cats">' +
          '<button class="cat-btn" data-cat="cours">Cours & Formulaire</button>' +
          '<button class="cat-btn" data-cat="td">TD & Séries corrigées</button>' +
          '<button class="cat-btn" data-cat="machines">Diaporamas Machines</button>' +
          '<button class="cat-btn" data-cat="exams">Examens & Annales</button>' +
        '</div>' +
        '<div class="reader-grid">' +
          '<div class="doc-list" id="doc-list"></div>' +
          '<div class="card doc-stage">' +
            '<div class="doc-stage__bar">' +
              '<strong id="doc-title" style="font-size:13px"></strong>' +
              '<div style="display:flex;gap:8px;align-items:center">' +
                '<span id="doc-count" style="font-size:12px;color:var(--muted);font-weight:700"></span>' +
                '<a id="doc-pdf" class="btn-ghost" style="height:30px;padding:0 10px;font-size:11.5px" target="_blank" rel="noopener">PDF ↗</a>' +
              '</div>' +
            '</div>' +
            '<div class="doc-stage__canvas">' +
              '<button id="doc-prev" class="btn-ghost" style="position:absolute;left:10px;height:36px;padding:0 10px" aria-label="Page précédente">←</button>' +
              '<img id="doc-img" alt="Page du document">' +
              '<button id="doc-next" class="btn-ghost" style="position:absolute;right:10px;height:36px;padding:0 10px" aria-label="Page suivante">→</button>' +
            '</div>' +
            '<div class="doc-stage__foot">' +
              '<input id="doc-scrub" type="range" min="1" max="1" value="1" aria-label="Numéro de page">' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    function paintCats() {
      sheetEl.querySelectorAll(".cat-btn").forEach(function (b) {
        b.classList.toggle("is-on", b.dataset.cat === cat);
      });
    }

    function paintList() {
      slugs = DOC_GROUPS[cat].items.filter(function (s) { return DOCS[s]; });
      if (slugs.indexOf(curSlug) === -1) {
        curSlug = slugs[0];
        curPage = 1;
      }
      var listEl = sheetEl.querySelector("#doc-list");
      listEl.innerHTML = slugs.map(function (s) {
        var d = DOCS[s];
        return '<button class="doc-btn' + (s === curSlug ? ' is-on' : '') + '" data-slug="' + s + '">' +
          '<span class="doc-btn__t">' + d.title + '</span>' +
          '<span class="doc-btn__m">' + d.pages + ' page' + (d.pages > 1 ? 's' : '') + '</span>' +
        '</button>';
      }).join("");
    }

    function paintPage() {
      var d = DOCS[curSlug];
      if (!d) return;
      curPage = Math.max(1, Math.min(d.pages, curPage));
      sheetEl.querySelector("#doc-title").textContent = d.title;
      sheetEl.querySelector("#doc-count").textContent = "Page " + curPage + " / " + d.pages;
      sheetEl.querySelector("#doc-pdf").href = d.pdf;
      var scrub = sheetEl.querySelector("#doc-scrub");
      scrub.max = d.pages;
      scrub.value = curPage;
      sheetEl.querySelector("#doc-prev").disabled = curPage <= 1;
      sheetEl.querySelector("#doc-next").disabled = curPage >= d.pages;
      sheetEl.querySelector("#doc-img").src = "reader/" + curSlug + "/p" + String(curPage).padStart(3, "0") + ".webp";
      try {
        var saved = JSON.parse(localStorage.getItem("th:docpos") || "{}");
        saved[curSlug] = curPage;
        localStorage.setItem("th:docpos", JSON.stringify(saved));
      } catch (e) {}
      sheetEl.querySelectorAll(".doc-btn").forEach(function (b) {
        b.classList.toggle("is-on", b.dataset.slug === curSlug);
      });
    }

    sheetEl.querySelector(".docs-cats").addEventListener("click", function (e) {
      var b = e.target.closest(".cat-btn");
      if (!b) return;
      cat = b.dataset.cat;
      paintCats();
      paintList();
      paintPage();
    });

    sheetEl.querySelector("#doc-list").addEventListener("click", function (e) {
      var b = e.target.closest(".doc-btn");
      if (!b) return;
      curSlug = b.dataset.slug;
      curPage = 1;
      paintPage();
    });

    sheetEl.querySelector("#doc-prev").onclick = function () { curPage--; paintPage(); };
    sheetEl.querySelector("#doc-next").onclick = function () { curPage++; paintPage(); };
    sheetEl.querySelector("#doc-scrub").oninput = function (e) { curPage = +e.target.value; paintPage(); };

    paintCats();
    paintList();
    paintPage();
  }

  // ==================== TD CORRIGÉS (hub) ====================
  var TD_META = [
    {
      num: 1, title: "Rappels mathématiques",
      pdf: "../02-td/prof/TD-01-rappels-mathematiques.pdf",
      corr: "../02-td/prof/TD-01-rappels-mathematiques-CORRIGE.pdf",
      ex: ["Dérivées partielles & DTE", "Six différentielles à trier", "Six formes différentielles",
           "Une DTE à démontrer", "df exacte ?", "Conditions en 3D & fonction F",
           "Coefficients thermoélastiques", "Retrouver l'équation d'état"]
    },
    {
      num: 2, title: "Formalisme thermodynamique",
      pdf: "../02-td/prof/TD-02-formalisme-thermodynamique.pdf",
      ex: ["Formalisme : travail, chaleur, dimensions", "Cycle isobare / isotherme / isochore",
           "Chemins ACB vs ADB", "Cylindre adiabatique & masses", "Glace & chaleur latente"]
    },
    {
      num: 3, title: "Coefficients calorimétriques",
      pdf: "../02-td/prof/TD-03-coefficients-calorimetriques.pdf",
      ex: ["Coefficients l et h", "Deux liquides & entropie", "Piston & masses",
           "Fer + plomb", "Glace dans le lac", "Cylindre à deux compartiments"]
    },
    {
      num: 4, title: "Machines thermiques",
      pdf: "../02-td/prof/TD-04-machines-thermiques.pdf",
      ex: ["Cycle diatomique (4 transformations)", "Pompe à chaleur", "Carnot avec N₂",
           "Machine frigorifique & glace"]
    }
  ];

  function renderTdHub(sheetEl) {
    sheetEl.classList.add("is-scroll");
    var mods = window.THERMO_TD_MODULES || [];

    var cards = TD_META.map(function (td) {
      var mod = mods.filter(function (m) { return m.td === td.num; })[0];
      var lessons = mod ? mod.lessons : [];
      var ready = lessons.length > 0;
      var doneCount = lessons.filter(function (l) {
        try { return JSON.parse(localStorage.getItem("th:done") || "[]").indexOf(l.id) >= 0; } catch (e) { return false; }
      }).length;

      var items = td.ex.map(function (label, i) {
        var l = lessons[i];
        if (l) {
          return '<li><a class="td-item" href="#/lesson/' + l.id + '">' +
            '<span class="td-item__n">' + (i + 1) + '</span>' +
            '<span class="td-item__t">' + label + '</span>' +
            '<span class="td-item__s is-ready">Corrigé animé</span>' +
          '</a></li>';
        }
        return '<li><span class="td-item is-soon">' +
          '<span class="td-item__n">' + (i + 1) + '</span>' +
          '<span class="td-item__t">' + label + '</span>' +
          '<span class="td-item__s">Bientôt</span>' +
        '</span></li>';
      }).join("");

      return '<section class="card td-card">' +
        '<header class="td-card__head">' +
          '<span class="td-card__num">TD ' + td.num + '</span>' +
          '<div class="td-card__titles">' +
            '<h2 class="td-card__title">' + td.title + '</h2>' +
            '<span class="td-card__meta">' + td.ex.length + ' exercices · ' +
              (ready ? (doneCount + '/' + lessons.length + ' corrigés vus') : 'corrigés en préparation') +
            '</span>' +
          '</div>' +
          (ready ? '<span class="td-card__badge">Animé</span>' : '<span class="td-card__badge is-soon">Bientôt</span>') +
        '</header>' +
        '<ul class="td-card__list">' + items + '</ul>' +
        '<footer class="td-card__links">' +
          '<a class="td-link" href="' + td.pdf + '" target="_blank" rel="noopener">' + UI.icon("file", { size: 13 }) + 'Énoncé PDF</a>' +
          (td.corr ? '<a class="td-link" href="' + td.corr + '" target="_blank" rel="noopener">' + UI.icon("check", { size: 13 }) + 'Corrigé (PDF)</a>' : '') +
        '</footer>' +
      '</section>';
    }).join("");

    sheetEl.innerHTML =
      '<div class="lesson-head">' +
        '<div class="crumb">TD corrigés <span>/</span> Les 4 TD du module</div>' +
        '<div class="lesson-head__row">' +
          '<h1 class="title">TD corrigés pas à pas</h1>' +
          '<div class="tags"><span class="tag tag--sand">TD 1 → TD 4</span><span class="tag tag--mint">Corrigés animés</span></div>' +
        '</div>' +
        '<p class="subtitle">Les 4 TD du module uniquement : énoncé, correction détaillée animée, et simulation quand les données sont numériques.</p>' +
      '</div>' +
      '<div class="view-wrap"><div class="td-hub">' + cards + '</div></div>';
  }

  window.Views = {
    renderSimulator: renderSimulator,
    renderDocs: renderDocsView,
    renderTdHub: renderTdHub,
    docGroups: DOC_GROUPS
  };
})();

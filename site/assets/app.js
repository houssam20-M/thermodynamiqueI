(function () {
  "use strict";

  var MODULES = (window.THERMO_MODULES || []).concat(window.THERMO_TD_MODULES || []);
  var LESSONS = [];
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l, idx) {
      l.module = m;
      l.index = idx + 1;
      l.of = m.lessons.length;
      LESSONS.push(l);
    });
  });

  var COURSE_MODULES = MODULES.filter(function (m) { return !m.td; });
  var TD_MODULES = MODULES.filter(function (m) { return m.td; });
  var COURSE_LESSONS = LESSONS.filter(function (l) { return !l.module.td; });
  var TD_LESSONS = LESSONS.filter(function (l) { return l.module.td; });

  var CHAPTERS = {
    setup: { label: "Situation", tone: "sand" },
    problem: { label: "Problème", tone: "red" },
    solution: { label: "Solution", tone: "green" },
    technique: { label: "Méthode", tone: "blue" },
    tradeoff: { label: "Comparaison", tone: "amber" },
    insight: { label: "Principe clé", tone: "violet" },
    recap: { label: "Bilan", tone: "ink" }
  };

  var CALLOUTS = {
    tip: { title: "Astuce examen", icon: "lightbulb" },
    warn: { title: "Attention piège", icon: "alert" },
    info: { title: "À retenir", icon: "sparkles" }
  };

  var store = {
    get: function (k, def) {
      try {
        var v = localStorage.getItem("th:" + k);
        return v ? JSON.parse(v) : def;
      } catch (e) { return def; }
    },
    set: function (k, v) {
      try { localStorage.setItem("th:" + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  var state = {
    route: "lesson", // lesson | sim | docs | exams
    lessonId: LESSONS[0] ? LESSONS[0].id : null,
    step: 0,
    done: new Set(store.get("done", [])),
    openMods: new Set(MODULES.map(function (m) { return m.id; })),
    progressOpen: store.get("progressOpen", false),
    playing: false,
    playTimer: null,
    prevMetrics: {},
    zoom: { s: 1, x: 0, y: 0 }
  };

  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || "");
  var shortcutLabel = isMac ? "⌘K" : "Ctrl+K";

  // ==================== BUILD APP SHELL ====================
  var app = document.getElementById("app");
  app.innerHTML =
    '<div class="window">' +
      '<header class="topbar">' +
        '<button class="menu-btn" id="menu-btn" type="button" aria-label="Menu du cours">' + UI.icon("menu", { size: 19, stroke: 2.2 }) + '</button>' +
        '<a class="brand" href="#/">' +
          UI.logo() +
          '<span class="brand__name">Thermo <span>Scale</span></span>' +
        '</a>' +
        '<nav class="nav" aria-label="Navigation principale">' +
          '<a class="nav__item is-active btn-pop" href="#/lesson/' + state.lessonId + '" data-nav="lesson">' + UI.icon("book", { size: 16 }) + '<span>Cours animé</span></a>' +
          '<a class="nav__item" href="#/td" data-nav="td">' + UI.icon("check", { size: 16, stroke: 2.4 }) + '<span>TD corrigés</span></a>' +
          '<a class="nav__item" href="#/sim" data-nav="sim">' + UI.icon("activity", { size: 16 }) + '<span>Simulateur P-V</span></a>' +
          '<a class="nav__item" href="#/docs" data-nav="docs">' + UI.icon("file", { size: 16 }) + '<span>Cours & TD PDF</span></a>' +
          '<a class="nav__item" href="#/exams" data-nav="exams">' + UI.icon("award", { size: 16 }) + '<span>Examens</span></a>' +
        '</nav>' +
        '<button class="search" id="search-open" type="button" aria-label="Rechercher dans le cours">' +
          UI.icon("search", { size: 15, stroke: 2 }) +
          '<span class="search__hint">Rechercher leçons, formules, TD…</span>' +
          '<kbd>' + shortcutLabel + '</kbd>' +
        '</button>' +
        '<button class="theme-btn" id="theme-btn" type="button" title="Changer de thème"></button>' +
        '</header>' +
      '<div class="drawer-backdrop" id="drawer-backdrop"></div>' +
      '<div class="body" id="body-grid">' +
        '<aside class="sidebar" id="sidebar">' +
          '<div class="drawer-head">' +
            '<strong>Thermodynamique I</strong>' +
            '<button class="btn-ghost" id="drawer-close" style="height:32px;padding:0 10px">' + UI.icon("close", { size: 16 }) + '</button>' +
          '</div>' +
          '<div class="tree-root">' +
            '<span>Cours</span>' +
            '<span class="tree-root__meta">' + COURSE_LESSONS.length + ' leçons</span>' +
          '</div>' +
          '<nav class="course" id="course-tree"></nav>' +
          '<div class="card progress" id="progress-box"></div>' +
        '</aside>' +
        '<main class="sheet" id="sheet"></main>' +
        '<aside class="rail" id="rail">' +
          '<section class="card guide" id="guide"></section>' +
          '<section class="card goals" id="goals"></section>' +
        '</aside>' +
      '</div>' +
      '<div class="sx" id="sx" hidden>' +
        '<div class="sx__backdrop" id="sx-backdrop"></div>' +
        '<div class="sx__dialog" role="dialog" aria-modal="true" aria-label="Recherche">' +
          '<div class="sx__bar">' +
            UI.icon("search", { size: 18, stroke: 2 }) +
            '<input class="sx__input" id="sx-input" type="text" placeholder="Rechercher une leçon, une formule (Carnot, Schwarz, Mayer…), un TD ou un examen…">' +
            '<span class="sx__esc">Esc</span>' +
          '</div>' +
          '<div class="sx__list" id="sx-list"></div>' +
        '</div>' +
      '</div>' +
      '<footer class="app-footer">Developed by HOUSSAM OUBAHA</footer>' +
    '</div>';

  var $ = function (sel) { return document.querySelector(sel); };

  // ==================== THEME TOGGLE ====================
  function paintThemeBtn() {
    var dark = document.documentElement.dataset.theme === "dark";
    $("#theme-btn").innerHTML = UI.icon(dark ? "sun" : "moon", { size: 15 }) + '<span>' + (dark ? "Clair" : "Sombre") + '</span>';
  }
  $("#theme-btn").addEventListener("click", function () {
    var dark = document.documentElement.dataset.theme === "dark";
    if (dark) {
      delete document.documentElement.dataset.theme;
      store.set("theme", "light");
    } else {
      document.documentElement.dataset.theme = "dark";
      store.set("theme", "dark");
    }
    paintThemeBtn();
  });
  paintThemeBtn();

  // ==================== SIDEBAR TREE & PROGRESS ====================
  function renderTree() {
    var tree = $("#course-tree");
    function modHtml(m) {
      var open = state.openMods.has(m.id);
      var lis = m.lessons.map(function (l) {
        var cur = state.route === "lesson" && state.lessonId === l.id;
        var done = state.done.has(l.id);
        return '<li class="lesson' + (cur ? ' is-current' : '') + '">' +
          '<a href="#/lesson/' + l.id + '">' +
            '<span class="lesson__mark' + (done ? ' lesson__mark--done' : '') + '">' +
              UI.icon(done ? "check" : (m.td ? "check" : "book"), { size: 13, stroke: done ? 2.6 : 1.8 }) +
            '</span>' +
            '<span class="lesson__title">' + l.title + '</span>' +
          '</a>' +
        '</li>';
      }).join("");

      return '<div class="mod' + (open ? ' is-open' : '') + (m.td ? ' mod--td' : '') + '" data-mod="' + m.id + '">' +
        '<button class="mod__head" type="button">' +
          UI.icon("chevronRight", { size: 14, stroke: 2.3, cls: "mod__chev" }) +
          UI.folder(m.color) +
          '<span class="mod__title">' + m.num + ' · ' + m.title + '</span>' +
          '<span class="mod__count">' + m.lessons.length + '</span>' +
        '</button>' +
        '<div class="mod__body"><div class="mod__clip"><ul class="mod__lessons">' + lis + '</ul></div></div>' +
      '</div>';
    }

    var html = COURSE_MODULES.map(modHtml).join("");
    if (TD_MODULES.length) {
      html += '<div class="tree-root tree-root--td"><span>TD corrigés</span>' +
        '<span class="tree-root__meta">' + TD_LESSONS.length + ' exercices</span></div>';
      html += TD_MODULES.map(modHtml).join("");
    }
    tree.innerHTML = html;
  }

  $("#course-tree").addEventListener("click", function (e) {
    var head = e.target.closest(".mod__head");
    if (head) {
      var mod = head.closest(".mod");
      var id = mod.dataset.mod;
      if (state.openMods.has(id)) state.openMods.delete(id);
      else state.openMods.add(id);
      mod.classList.toggle("is-open");
    }
    if (e.target.closest(".lesson a")) {
      setDrawer(false);
    }
  });

  function renderProgress() {
    var total = COURSE_LESSONS.length;
    var doneCount = COURSE_LESSONS.filter(function (l) { return state.done.has(l.id); }).length;
    var pct = total ? Math.round((doneCount / total) * 100) : 0;

    var modRows = COURSE_MODULES.map(function (m) {
      var d = m.lessons.filter(function (l) { return state.done.has(l.id); }).length;
      var cls = d === m.lessons.length ? "is-on" : d > 0 ? "is-part" : "";
      return '<li>' +
        '<span class="check ' + cls + '">' + UI.icon("check", { size: 11, stroke: 3 }) + '</span>' +
        '<span>' + m.num + '. ' + m.title + '</span>' +
        '<span class="progress__count">' + d + '/' + m.lessons.length + '</span>' +
      '</li>';
    }).join("");

    if (TD_LESSONS.length) {
      modRows += '<li class="progress__sep"><span class="eyebrow">TD corrigés</span></li>' + TD_MODULES.map(function (m) {
        var d = m.lessons.filter(function (l) { return state.done.has(l.id); }).length;
        var cls = d === m.lessons.length ? "is-on" : d > 0 ? "is-part" : "";
        return '<li>' +
          '<span class="check ' + cls + '">' + UI.icon("check", { size: 11, stroke: 3 }) + '</span>' +
          '<span>' + m.num + ' · ' + m.title + '</span>' +
          '<span class="progress__count">' + d + '/' + m.lessons.length + '</span>' +
        '</li>';
      }).join("");
    }

    var box = $("#progress-box");
    box.className = "card progress" + (state.progressOpen ? " is-open" : "");
    box.innerHTML =
      '<button class="progress__head" type="button" id="prog-toggle">' +
        '<span class="eyebrow">Progression</span>' +
        '<span class="progress__pct">' + doneCount + ' / ' + total + ' (' + pct + '%)</span>' +
        UI.icon("chevronDown", { size: 15, stroke: 2.2, cls: "progress__chev" }) +
      '</button>' +
      '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
      '<div class="progress__body"><div class="progress__clip">' +
        '<ul class="progress__list">' + modRows + '</ul>' +
        '<button class="progress__reset" type="button" id="prog-reset">Réinitialiser la progression</button>' +
      '</div></div>';

    $("#prog-toggle").onclick = function () {
      state.progressOpen = !state.progressOpen;
      store.set("progressOpen", state.progressOpen);
      box.classList.toggle("is-open", state.progressOpen);
    };
    $("#prog-reset").onclick = function () {
      state.done.clear();
      store.set("done", []);
      renderTree();
      renderProgress();
    };
  }

  // ==================== LESSON RENDERER ====================
  function findLesson(id) {
    return LESSONS.find(function (l) { return l.id === id; }) || LESSONS[0];
  }

  function nextLesson(id) {
    var idx = LESSONS.findIndex(function (l) { return l.id === id; });
    return idx >= 0 && idx + 1 < LESSONS.length ? LESSONS[idx + 1] : null;
  }

  // ==================== TD PANEL (énoncé + simulation) ====================
  var labState = { model: {}, vals: {} };

  function tdPanelEl() {
    var el = document.getElementById("td-panel");
    if (!el) {
      el = document.createElement("section");
      el.className = "card td-panel";
      el.id = "td-panel";
      var rail = document.getElementById("rail");
      rail.insertBefore(el, document.getElementById("goals"));
    }
    return el;
  }

  function labVals(lesson) {
    var k = lesson.id;
    if (!labState.vals[k]) {
      labState.vals[k] = {};
      (lesson.lab.inputs || []).forEach(function (i) { labState.vals[k][i.k] = i.value; });
    }
    return labState.vals[k];
  }

  function labModel(lesson) {
    return labState.model[lesson.id] || (lesson.lab.models && lesson.lab.models[0].id) || "";
  }

  function labHtml(lesson) {
    var lab = lesson.lab;
    var vals = labVals(lesson);
    var model = labModel(lesson);
    var html = '<div class="lab">' +
      '<div class="lab__head"><span class="eyebrow">' + (lab.title || "Simulation") + '</span></div>' +
      (lab.hint ? '<p class="lab__hint">' + lab.hint + '</p>' : '');
    if (lab.models) {
      html += '<div class="lab__models">' + lab.models.map(function (m) {
        return '<button type="button" class="lab__model' + (m.id === model ? " is-on" : "") + '" data-model="' + m.id + '">' + m.label + '</button>';
      }).join("") + '</div>';
    }
    (lab.inputs || []).forEach(function (i) {
      html += '<label class="lab__field">' +
        '<span class="lab__label"><b>' + i.label + '</b><output data-out="' + i.k + '">' + vals[i.k] + '</output></span>' +
        '<input type="range" data-in="' + i.k + '" min="' + i.min + '" max="' + i.max + '" step="' + i.step + '" value="' + vals[i.k] + '">' +
      '</label>';
    });
    html += '<div class="lab__verdict" id="lab-verdict"></div>' +
      '<table class="lab__table" id="lab-table"></table>' +
    '</div>';
    return html;
  }

  function bindLab(lesson) {
    var el = document.getElementById("td-panel");
    if (!el) return;

    function apply() {
      var res = lesson.lab.run ? lesson.lab.run(labVals(lesson), labModel(lesson)) : null;
      if (!res) return;
      var v = el.querySelector("#lab-verdict");
      if (v) {
        v.textContent = res.verdict || "";
        v.setAttribute("data-level", res.level || "");
      }
      var t = el.querySelector("#lab-table");
      if (t) {
        t.innerHTML = (res.rows || []).map(function (r) {
          return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>';
        }).join("");
      }
      if (res.metrics) {
        Object.keys(res.metrics).forEach(function (k) {
          var chip = document.querySelector('#hud .chip[data-k="' + k + '"]');
          if (!chip) return;
          var mv = res.metrics[k];
          chip.querySelector(".chip__value").textContent = mv[0];
          chip.setAttribute("data-level", mv[1] || "");
        });
      }
    }

    el.querySelectorAll("[data-in]").forEach(function (inp) {
      inp.oninput = function () {
        var k = inp.dataset.in;
        labVals(lesson)[k] = parseFloat(inp.value);
        var out = el.querySelector('[data-out="' + k + '"]');
        if (out) out.textContent = inp.value;
        apply();
      };
    });
    el.querySelectorAll("[data-model]").forEach(function (b) {
      b.onclick = function () {
        labState.model[lesson.id] = b.dataset.model;
        el.querySelectorAll("[data-model]").forEach(function (x) {
          x.classList.toggle("is-on", x === b);
        });
        apply();
      };
    });
    apply();
  }

  function renderTdPanel(lesson) {
    var el = tdPanelEl();
    if (!lesson.td) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }
    el.hidden = false;
    var mod = lesson.module;
    var links = '<a class="td-link" href="' + (mod.pdf || "#/td") + '" target="_blank" rel="noopener">' +
      UI.icon("file", { size: 13 }) + 'Énoncé PDF</a>';
    if (mod.pdfCorrige) {
      links += '<a class="td-link" href="' + mod.pdfCorrige + '" target="_blank" rel="noopener">' +
        UI.icon("check", { size: 13 }) + 'Corrigé PDF</a>';
    }

    el.innerHTML =
      '<div class="td-panel__head">' +
        '<span class="eyebrow">Énoncé · ' + mod.num + ' · Ex. ' + lesson.td.ex + '</span>' +
      '</div>' +
      '<div class="td-panel__body">' + (lesson.statement || []).join("") + '</div>' +
      '<div class="td-panel__links">' + links + '</div>' +
      (lesson.lab ? labHtml(lesson) : "");

    if (lesson.lab) bindLab(lesson);
  }

  function renderLessonShell(lesson) {
    var sheet = $("#sheet");
    sheet.classList.remove("is-scroll");
    var tagsHtml = (lesson.tags || []).map(function (t, i) {
      var cls = i === 0 ? "tag--sand" : i === 1 ? "tag--violet" : "tag--mint";
      return '<span class="tag ' + cls + '">' + t + '</span>';
    }).join("");

    var hudHtml = (lesson.metrics || []).map(function (m) {
      return '<div class="chip" data-k="' + m.k + '">' +
        '<span class="chip__label">' + UI.icon(m.icon || "activity", { size: 12, stroke: 2 }) + m.label + '</span>' +
        '<span class="chip__value">—</span>' +
      '</div>';
    }).join("");

    var legendHtml = (lesson.legend || []).map(function (item) {
      return '<span><i class="lg lg--' + item[0] + '"></i>' + item[1] + '</span>';
    }).join("");

    var n = lesson.steps.length;
    var tlSteps = lesson.steps.map(function (s, i) {
      var tone = (CHAPTERS[s.chapter] || CHAPTERS.setup).tone;
      return '<li><button data-step="' + i + '" title="' + s.title.replace(/"/g, "&quot;") + '">' +
        '<span class="timeline__dot chapter--' + tone + '">' + (i + 1) + '</span>' +
        '<span class="timeline__label">' + s.short + '</span>' +
      '</button></li>';
    }).join("");

    var crumbHtml = lesson.module.td
      ? '<a class="crumb__back" href="#/td">TD corrigés</a> <span>/</span> ' + lesson.module.num + ' · Exercice ' + lesson.td.ex + ' sur ' + lesson.of
      : lesson.module.num + ' · ' + lesson.module.title + ' <span>/</span> Leçon ' + lesson.index + ' sur ' + lesson.of;

    sheet.innerHTML =
      '<div class="lesson-head">' +
        '<div class="crumb">' + crumbHtml + '</div>' +
        '<div class="lesson-head__row">' +
          '<h1 class="title">' + lesson.title + '</h1>' +
          '<div class="tags">' + tagsHtml + '</div>' +
        '</div>' +
        '<p class="subtitle">' + lesson.subtitle + '</p>' +
      '</div>' +
      '<div class="card stage" id="stage">' +
        '<div class="stage__hud" id="hud">' + hudHtml + '</div>' +
        '<div class="stage__tools">' +
          '<button class="tool" id="btn-replay" type="button" title="Rejouer (R)">' + UI.icon("replay", { size: 14 }) + '<span>Rejouer</span></button>' +
          '<button class="tool" id="btn-play" type="button" title="Lecture auto (Espace)">' + UI.icon("play", { size: 14 }) + '<span>Auto</span></button>' +
          '<button class="tool" id="btn-fit" type="button" hidden>' + UI.icon("scan", { size: 14 }) + '<span>Ajuster</span></button>' +
          '<button class="tool" id="btn-expand" type="button" title="Plein écran">' + UI.icon("expand", { size: 14 }) + '</button>' +
        '</div>' +
        '<div class="stage__canvas" id="canvas"><svg class="stage-svg" id="stage-svg" viewBox="0 0 720 390"></svg></div>' +
        '<div class="stage__legend">' + legendHtml + '</div>' +
      '</div>' +
      '<div class="card timeline" id="timeline">' +
        '<div class="timeline__head">' +
          '<span class="eyebrow">Dans cette leçon</span>' +
          '<span class="timeline__count" id="tl-count"></span>' +
        '</div>' +
        '<div class="timeline__track" style="--n:' + n + '">' +
          '<div class="timeline__rail"><span id="tl-fill"></span></div>' +
          '<ol class="timeline__steps">' + tlSteps + '</ol>' +
        '</div>' +
      '</div>';

    // Goals card
    $("#goals").innerHTML =
      '<div class="eyebrow">' + (lesson.td ? "Plan de résolution" : "Tu vas apprendre") + '</div>' +
      '<ul>' + (lesson.goals || []).map(function (g) {
        return '<li><span class="check">' + UI.icon("check", { size: 11, stroke: 3 }) + '</span><span>' + g.text + '</span></li>';
      }).join("") + '</ul>';

    renderTdPanel(lesson);
    var railEl = document.getElementById("rail");
    if (railEl) railEl.classList.toggle("is-td", !!lesson.td);

    bindStageTools();
    $("#timeline").addEventListener("click", function (e) {
      var b = e.target.closest("[data-step]");
      if (b) goStep(lesson.id, +b.dataset.step);
    });
  }

  function renderStep(lesson, idx) {
    var st = lesson.steps[idx];
    var total = lesson.steps.length;
    var ch = CHAPTERS[st.chapter] || CHAPTERS.setup;

    // Update SVG stage
    var svgEl = $("#stage-svg");
    window.Diagrams.render(svgEl, st.scene);
    var cv = $("#canvas");
    if (cv) cv.classList.toggle("is-text", !!st.scene && (st.scene.kind === "board" || st.scene.kind === "schwarz"));
    applyZoom();

    // Update HUD metrics
    if (st.metrics) {
      $("#hud").querySelectorAll(".chip").forEach(function (chip) {
        var k = chip.dataset.k;
        var valArr = st.metrics[k];
        if (!valArr) return;
        var val = valArr[0], lvl = valArr[1] || "";
        var valEl = chip.querySelector(".chip__value");
        var changed = state.prevMetrics[k] !== undefined && state.prevMetrics[k] !== val;
        state.prevMetrics[k] = val;
        valEl.textContent = val;
        chip.setAttribute("data-level", lvl);
        chip.classList.remove("is-changed");
        if (changed) {
          void chip.offsetWidth;
          chip.classList.add("is-changed");
        }
      });
    }

    // Timeline
    var lis = document.querySelectorAll(".timeline__steps li");
    lis.forEach(function (li, i) {
      li.classList.toggle("is-current", i === idx);
      li.classList.toggle("is-done", i < idx);
    });
    $("#tl-fill").style.width = (total > 1 ? (idx / (total - 1)) * 100 : 100) + "%";
    $("#tl-count").textContent = "Étape " + (idx + 1) + " sur " + total;

    // Guide panel
    var isLast = idx === total - 1;
    var nxt = nextLesson(lesson.id);
    var nextLabel = isLast ? (nxt ? "Suivant : " + nxt.title : "Terminer la leçon") : ("Suivant : " + lesson.steps[idx + 1].short);

    var formulaHtml = st.formula
      ? '<div class="formula-box"><div class="formula-box__label">' + st.formula.label + '</div><div class="formula-box__eq">' + st.formula.eq + '</div></div>'
      : "";

    var calloutHtml = st.callout
      ? '<div class="callout callout--' + (st.callout.kind || "info") + '">' +
          '<div class="callout__icon">' + UI.icon((CALLOUTS[st.callout.kind] || CALLOUTS.info).icon, { size: 16, stroke: 2 }) + '</div>' +
          '<div><div class="callout__title">' + (st.callout.title || (CALLOUTS[st.callout.kind] || CALLOUTS.info).title) + '</div><p>' + st.callout.text + '</p></div>' +
        '</div>'
      : "";

    var changesHtml = st.changes && st.changes.length
      ? '<div class="changes"><div class="eyebrow">Ce qui change</div><ul>' + st.changes.map(function (c) {
          var t = c[0] === "+" ? "add" : (c[0] === "−" || c[0] === "-") ? "del" : "mod";
          return '<li class="chg chg--' + t + '"><b>' + c[0] + '</b><span>' + c.slice(2) + '</span></li>';
        }).join("") + '</ul></div>'
      : "";

    $("#guide").innerHTML =
      '<div class="guide__meta">' +
        '<span class="eyebrow">Étape ' + (idx + 1) + ' / ' + total + '</span>' +
        '<span class="chapter chapter--' + ch.tone + '">' + ch.label + '</span>' +
      '</div>' +
      '<div class="guide__content">' +
        '<h2 class="guide__title">' + st.title + '</h2>' +
        '<div class="guide__body">' + st.body.map(function (p) { return '<p>' + p + '</p>'; }).join("") + '</div>' +
        formulaHtml + calloutHtml + changesHtml +
      '</div>' +
      '<div class="guide__nav">' +
        '<button class="btn-ghost" id="btn-back" ' + (idx === 0 ? "disabled" : "") + '>' + UI.icon("arrowLeft", { size: 15, stroke: 2.2 }) + 'Retour</button>' +
        '<button class="btn-pop btn-next" id="btn-next"><span class="btn-next__label">' + nextLabel + '</span>' + UI.icon(isLast && !nxt ? "check" : "arrowRight", { size: 15, stroke: 2.2 }) + '</button>' +
      '</div>' +
      '<div class="guide__hint">' + UI.icon("keyboard", { size: 14 }) + '<span><kbd>←</kbd> <kbd>→</kbd> étape · <kbd>R</kbd> rejouer · <kbd>Espace</kbd> auto</span></div>';

    $("#btn-back").onclick = function () { goStep(lesson.id, idx - 1); };
    $("#btn-next").onclick = function () {
      if (isLast) {
        markDone(lesson.id);
        if (nxt) location.hash = "#/lesson/" + nxt.id + "/0";
      } else {
        goStep(lesson.id, idx + 1);
      }
    };

    // Goals progress
    $("#goals").querySelectorAll("li").forEach(function (li, i) {
      var goal = lesson.goals[i];
      var hit = goal && idx >= (goal.step - 1);
      li.classList.toggle("is-hit", hit);
      li.querySelector(".check").classList.toggle("is-on", hit);
    });

    if (isLast) markDone(lesson.id);
  }

  function markDone(id) {
    if (!state.done.has(id)) {
      state.done.add(id);
      store.set("done", Array.from(state.done));
      renderTree();
      renderProgress();
    }
  }

  // ==================== STAGE PAN/ZOOM & PLAYBACK ====================
  function applyZoom() {
    var svg = $("#stage-svg");
    var canvas = $("#canvas");
    var fit = $("#btn-fit");
    if (!svg || !canvas) return;
    var z = state.zoom;
    if (z.s <= 1.01 && Math.abs(z.x) < 1 && Math.abs(z.y) < 1) {
      svg.style.transform = "";
      canvas.classList.remove("is-zoomed");
      if (fit) fit.hidden = true;
    } else {
      svg.style.transform = "translate(" + z.x + "px," + z.y + "px) scale(" + z.s + ")";
      svg.style.transformOrigin = "center center";
      canvas.classList.add("is-zoomed");
      if (fit) fit.hidden = false;
    }
  }

  function bindStageTools() {
    state.zoom = { s: 1, x: 0, y: 0 };
    var canvas = $("#canvas");
    var dragging = false, sx = 0, sy = 0;

    canvas.onwheel = function (e) {
      e.preventDefault();
      var ns = Math.min(2.6, Math.max(1, state.zoom.s * (e.deltaY < 0 ? 1.12 : 0.9)));
      state.zoom.s = ns;
      if (ns === 1) { state.zoom.x = 0; state.zoom.y = 0; }
      applyZoom();
    };
    canvas.onpointerdown = function (e) {
      if (state.zoom.s <= 1.01) return;
      dragging = true;
      sx = e.clientX - state.zoom.x;
      sy = e.clientY - state.zoom.y;
      canvas.classList.add("is-dragging");
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = function (e) {
      if (!dragging) return;
      state.zoom.x = e.clientX - sx;
      state.zoom.y = e.clientY - sy;
      applyZoom();
    };
    canvas.onpointerup = function () { dragging = false; canvas.classList.remove("is-dragging"); };

    $("#btn-fit").onclick = function () { state.zoom = { s: 1, x: 0, y: 0 }; applyZoom(); };
    $("#btn-replay").onclick = function () {
      var l = findLesson(state.lessonId);
      renderStep(l, state.step);
    };
    $("#btn-play").onclick = togglePlay;
    $("#btn-expand").onclick = function () {
      var stg = $("#stage");
      var full = stg.classList.toggle("is-full");
      document.documentElement.classList.toggle("has-full", full);
      $("#btn-expand").innerHTML = UI.icon(full ? "collapse" : "expand", { size: 14 });
    };
  }

  function stopPlay() {
    state.playing = false;
    clearInterval(state.playTimer);
    state.playTimer = null;
    var btn = $("#btn-play");
    if (btn) {
      btn.classList.remove("is-on");
      btn.innerHTML = UI.icon("play", { size: 14 }) + '<span>Auto</span>';
    }
  }

  function togglePlay() {
    if (state.playing) { stopPlay(); return; }
    state.playing = true;
    var btn = $("#btn-play");
    if (btn) {
      btn.classList.add("is-on");
      btn.innerHTML = UI.icon("pause", { size: 14 }) + '<span>Pause</span>';
    }
    state.playTimer = setInterval(function () {
      if (state.route !== "lesson") { stopPlay(); return; }
      var l = findLesson(state.lessonId);
      if (state.step + 1 < l.steps.length) {
        goStep(l.id, state.step + 1);
      } else {
        stopPlay();
      }
    }, 3400);
  }

  function goStep(lessonId, stepIdx) {
    var l = findLesson(lessonId);
    var clamped = Math.max(0, Math.min(l.steps.length - 1, stepIdx));
    location.hash = "#/lesson/" + l.id + "/" + clamped;
  }

  // ==================== ROUTER ====================
  function updateTopNav(active) {
    document.querySelectorAll(".nav__item").forEach(function (a) {
      var on = a.dataset.nav === active;
      a.classList.toggle("is-active", on);
      a.classList.toggle("btn-pop", on);
    });
  }

  function handleRoute() {
    stopPlay();
    window.Diagrams.stop();
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);

    var bodyGrid = $("#body-grid");
    var rail = $("#rail");

    if (parts[0] === "td") {
      state.route = "td";
      updateTopNav("td");
      bodyGrid.classList.add("is-wide");
      rail.style.display = "none";
      renderTree();
      window.Views.renderTdHub($("#sheet"));
      return;
    }

    if (parts[0] === "sim") {
      state.route = "sim";
      updateTopNav("sim");
      bodyGrid.classList.add("is-wide");
      rail.style.display = "none";
      renderTree();
      window.Views.renderSimulator($("#sheet"));
      return;
    }

    if (parts[0] === "docs") {
      state.route = "docs";
      updateTopNav("docs");
      bodyGrid.classList.add("is-wide");
      rail.style.display = "none";
      renderTree();
      window.Views.renderDocs($("#sheet"), parts[1] || "cours", parts[2] || null);
      return;
    }

    if (parts[0] === "exams") {
      state.route = "exams";
      updateTopNav("exams");
      bodyGrid.classList.add("is-wide");
      rail.style.display = "none";
      renderTree();
      window.Views.renderDocs($("#sheet"), "exams", parts[1] || null);
      return;
    }

    // Default: lesson
    state.route = "lesson";
    var lid = parts[0] === "lesson" && parts[1] ? parts[1] : state.lessonId;
    var step = parts[0] === "lesson" && parts[2] != null ? parseInt(parts[2], 10) || 0 : 0;
    var lesson = findLesson(lid);
    updateTopNav(lesson.module.td ? "td" : "lesson");
    bodyGrid.classList.remove("is-wide");
    rail.style.display = "";
    var changedLesson = state.lessonId !== lesson.id || !$("#stage");

    state.lessonId = lesson.id;
    state.step = Math.max(0, Math.min(lesson.steps.length - 1, step));
    state.openMods.add(lesson.module.id);

    if (changedLesson) {
      state.prevMetrics = {};
      renderTree();
      renderLessonShell(lesson);
    }
    renderStep(lesson, state.step);
    renderProgress();
  }

  // ==================== DRAWER & RESPONSIVE ====================
  function setDrawer(open) {
    document.documentElement.classList.toggle("is-drawer", open);
  }
  $("#menu-btn").onclick = function () { setDrawer(true); };
  $("#drawer-close").onclick = function () { setDrawer(false); };
  $("#drawer-backdrop").onclick = function () { setDrawer(false); };

  function handleResize() {
    var z = window.UI_ZOOM || 1;
    var w = innerWidth / z, h = innerHeight / z;
    var lay = w >= 1200 && h >= 560 ? "desktop" : w >= 960 && h >= 600 ? "tablet" : "stack";
    document.documentElement.dataset.layout = lay;
    if (lay === "desktop") setDrawer(false);
    var tl = $("#timeline");
    var stepsOl = document.querySelector(".timeline__steps");
    if (tl && stepsOl) {
      tl.classList.toggle("is-tight", stepsOl.clientWidth / Math.max(1, stepsOl.children.length) < 66);
    }
  }
  window.addEventListener("resize", handleResize);

  // ==================== SEARCH MODAL (⌘K) ====================
  var sx = $("#sx"), sxInput = $("#sx-input"), sxList = $("#sx-list");
  var searchItems = [];
  LESSONS.forEach(function (l) {
    var kind = l.module.td ? "TD" : "Leçon";
    var sub = l.module.td ? (l.module.num + " · Exercice " + l.td.ex) : (l.module.num + " · " + l.module.title);
    searchItems.push({ kind: kind, title: l.title, sub: sub, href: "#/lesson/" + l.id + "/0", icon: l.module.td ? "check" : "book" });
    l.steps.forEach(function (s, idx) {
      searchItems.push({ kind: "Étape", title: s.title, sub: l.title + " · Étape " + (idx + 1) + (s.formula ? " · " + s.formula.eq : ""), href: "#/lesson/" + l.id + "/" + idx, icon: "sparkles" });
    });
  });
  Object.keys(window.DOCS || {}).forEach(function (slug) {
    var d = window.DOCS[slug];
    var cat = slug.startsWith("ex") ? "exams" : slug.startsWith("m-") ? "machines" : (slug.startsWith("td") || slug.startsWith("s") || slug === "calo") ? "td" : "cours";
    searchItems.push({ kind: "PDF", title: d.title, sub: d.pages + " pages", href: "#/docs/" + cat + "/" + slug, icon: "file" });
  });

  function openSearch() {
    sx.hidden = false;
    requestAnimationFrame(function () { sx.classList.add("is-open"); sxInput.focus(); sxInput.select(); });
    renderSearch("");
  }
  function closeSearch() {
    sx.classList.remove("is-open");
    setTimeout(function () { sx.hidden = true; }, 150);
  }
  function renderSearch(q) {
    var term = q.trim().toLowerCase();
    var hits = searchItems.filter(function (it) {
      return !term || it.title.toLowerCase().indexOf(term) !== -1 || it.sub.toLowerCase().indexOf(term) !== -1;
    }).slice(0, 24);
    if (!hits.length) {
      sxList.innerHTML = '<div style="padding:24px;text-align:center;color:var(--muted)">Aucun résultat pour « ' + q + ' »</div>';
      return;
    }
    sxList.innerHTML = hits.map(function (it, i) {
      return '<a class="sx__item' + (i === 0 ? ' is-sel' : '') + '" href="' + it.href + '">' +
        '<span class="sx__icon">' + UI.icon(it.icon, { size: 15 }) + '</span>' +
        '<span style="min-width:0"><div class="sx__title">' + it.title + '</div><div class="sx__text">' + it.sub + '</div></span>' +
        '<span class="sx__badge">' + it.kind + '</span>' +
      '</a>';
    }).join("");
  }

  $("#search-open").onclick = openSearch;
  $("#sx-backdrop").onclick = closeSearch;
  sxInput.addEventListener("input", function () { renderSearch(sxInput.value); });
  sxList.addEventListener("click", function (e) { if (e.target.closest(".sx__item")) closeSearch(); });

  // ==================== KEYBOARD SHORTCUTS ====================
  window.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (sx.hidden) openSearch(); else closeSearch();
      return;
    }
    if (e.key === "Escape") {
      if (!sx.hidden) { closeSearch(); return; }
      if ($("#stage") && $("#stage").classList.contains("is-full")) {
        $("#stage").classList.remove("is-full");
        document.documentElement.classList.remove("has-full");
      }
      setDrawer(false);
      return;
    }
    if (!sx.hidden) {
      if (e.key === "Enter") {
        var sel = sxList.querySelector(".sx__item.is-sel");
        if (sel) { sel.click(); closeSearch(); }
      }
      return;
    }
    if (e.target.closest("input, select, textarea")) return;

    if (state.route === "lesson") {
      var l = findLesson(state.lessonId);
      if (e.key === "ArrowRight") { e.preventDefault(); if (state.step + 1 < l.steps.length) goStep(l.id, state.step + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); if (state.step > 0) goStep(l.id, state.step - 1); }
      else if (e.key === " " || e.code === "Space") { e.preventDefault(); togglePlay(); }
      else if (e.key.toLowerCase() === "r") { e.preventDefault(); renderStep(l, state.step); }
    } else if (state.route === "docs" || state.route === "exams") {
      if (e.key === "ArrowRight" && $("#doc-next")) $("#doc-next").click();
      else if (e.key === "ArrowLeft" && $("#doc-prev")) $("#doc-prev").click();
    }
  });

  window.addEventListener("hashchange", handleRoute);
  renderProgress();
  handleRoute();
  handleResize();
})();

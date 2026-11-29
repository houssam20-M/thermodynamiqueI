/* TD corrigés — corrections animées, rédigées pas à pas.
   Chargé après lessons-2.js, avant views.js. app.js concatène
   window.THERMO_TD_MODULES à window.THERMO_MODULES. */
(function () {
  "use strict";

  var D = window.Diagrams;

  window.THERMO_TD_MODULES = [
    {
      id: "td1",
      num: "TD 1",
      title: "Maths",
      color: "sand",
      td: 1,
      pdf: "../02-td/prof/TD-01-rappels-mathematiques.pdf",
      pdfCorrige: "../02-td/prof/TD-01-rappels-mathematiques-CORRIGE.pdf",
      lessons: [
        /* ================= EXERCICE 1 ================= */
        {
          id: "td1-ex1",
          title: "Ex. 1 — Dérivées partielles & DTE",
          subtitle: "Trois fonctions de deux variables : dériver, différentier, puis tester l'exactitude avec Schwarz.",
          tags: ["TD 1 · Exercice 1", "Corrigé animé"],
          td: { num: 1, ex: 1 },
          statement: [
            "<p><b>f₁</b> = xy / (x² + y²)</p>",
            "<p><b>f₂</b> = x²y² / √y</p>",
            "<p><b>f₃</b> = y log x + x sin y</p>",
            "<p>1. Calculer les dérivées partielles.<br>2. En déduire leurs différentielles.<br>3. Sont-elles totales exactes ?</p>"
          ],
          metrics: [
            { k: "n", label: "Fonctions", icon: "activity" },
            { k: "dte", label: "Exactitude", icon: "check" },
            { k: "regle", label: "Règle", icon: "zap" }
          ],
          goals: [
            { step: 1, text: "Dériver en figeant l'autre variable" },
            { step: 3, text: "Écrire df = (∂f/∂x)dx + (∂f/∂y)dy" },
            { step: 4, text: "Tester l'égalité des dérivées croisées" }
          ],
          steps: [
            {
              short: "Méthode",
              chapter: "technique",
              title: "Dériver par rapport à une variable, l'autre figée",
              body: [
                "Une dérivée partielle <code>(∂f/∂x)_y</code> se calcule comme une dérivée ordinaire : on dérive par rapport à <strong>x</strong> et on traite <strong>y</strong> comme une constante.",
                "Pour f₂, simplifie d'abord : <code>y²/√y = y^(3/2)</code>. Ça évite les erreurs de puissance."
              ],
              formula: { label: "Dérivée partielle", eq: "(∂f/∂x)_y : y = constante" },
              metrics: { n: ["3 fonctions", ""], dte: ["À tester", "warn"], regle: ["1 variable à la fois", "good"] },
              scene: {
                kind: "board",
                title: "Exercice 1 — les trois fonctions",
                badge: "Énoncé",
                badgeFill: "var(--amber-soft)",
                rows: [
                  { head: "Fonctions à dériver" },
                  { t: "f₁(x,y) = xy / (x² + y²)" },
                  { t: "f₂(x,y) = x²y² / √y = x²·y^(3/2)" },
                  { t: "f₃(x,y) = y·log x + x·sin y" },
                  { gap: 8, head: "Règles de dérivation" },
                  { t: "(u/v)′ = (u′v − uv′)/v²", tone: "muted", size: 12.5 },
                  { t: "(x^n)′ = n·x^(n−1)    (log x)′ = 1/x", tone: "muted", size: 12.5 },
                  { t: "(sin y)′ = cos y    (cos y)′ = −sin y", tone: "muted", size: 12.5 },
                  { t: "En x : y est une constante. En y : x est une constante.", tone: "good", bold: true, size: 12.5 }
                ],
                note: "Écris toujours (∂f/∂x)_y : l'indice rappelle ce qui est figé."
              }
            },
            {
              short: "Dérivées",
              chapter: "solution",
              title: "Les dérivées partielles des trois fonctions",
              body: [
                "Pour f₁ on applique <code>(u/v)′</code> avec <code>u = xy</code> et <code>v = x² + y²</code>.",
                "Le résultat est symétrique : on échange x et y et le signe change, ce qui est normal pour <code>xy/(x²+y²)</code>."
              ],
              formula: { label: "f₁ — dérivées", eq: "(∂f₁/∂x)_y = y(y² − x²)/(x² + y²)²" },
              metrics: { n: ["9 dérivées", "good"], dte: ["À tester", "warn"], regle: ["Produit / quotient", ""] },
              scene: {
                kind: "board",
                title: "Dérivées partielles",
                badge: "Étape 2",
                rows: [
                  { head: "f₁ = xy/(x² + y²)" },
                  { t: "∂f₁/∂x = y(y² − x²)/(x² + y²)²", tone: "hot" },
                  { t: "∂f₁/∂y = x(x² − y²)/(x² + y²)²", tone: "cold" },
                  { gap: 4, head: "f₂ = x²·y^(3/2)" },
                  { t: "∂f₂/∂x = 2x·y^(3/2)", tone: "hot" },
                  { t: "∂f₂/∂y = (3/2)·x²·y^(1/2)", tone: "cold" },
                  { gap: 4, head: "f₃ = y log x + x sin y" },
                  { t: "∂f₃/∂x = y/x + sin y", tone: "hot" },
                  { t: "∂f₃/∂y = log x + x cos y", tone: "cold" }
                ]
              }
            },
            {
              short: "Différentielles",
              chapter: "solution",
              title: "Assembler la différentielle df",
              body: [
                "La différentielle est la somme des contributions de chaque variable : <code>df = (∂f/∂x)dx + (∂f/∂y)dy</code>.",
                "Elle donne la variation de f pour de petits déplacements dx et dy."
              ],
              formula: { label: "Différentielle totale", eq: "df = (∂f/∂x)_y dx + (∂f/∂y)_x dy" },
              metrics: { n: ["3 df", "good"], dte: ["À tester", "warn"], regle: ["Somme des ∂", ""] },
              scene: {
                kind: "board",
                title: "Les trois différentielles",
                badge: "Étape 3",
                rows: [
                  { head: "df₁ (f₁ = xy/(x²+y²))" },
                  { t: "df₁ = [y(y²−x²)dx + x(x²−y²)dy] / (x²+y²)²", tone: "hot", size: 12.5 },
                  { gap: 6, head: "df₂ (f₂ = x²y^(3/2))" },
                  { t: "df₂ = 2x·y^(3/2) dx + (3/2)x²·y^(1/2) dy", tone: "hot", size: 12.5 },
                  { gap: 6, head: "df₃ (f₃ = y log x + x sin y)" },
                  { t: "df₃ = (y/x + sin y) dx + (log x + x cos y) dy", tone: "hot", size: 12.5 }
                ],
                note: "Même formule pour les trois : on recopie les dérivées trouvées à l'étape 2."
              }
            },
            {
              short: "Schwarz",
              chapter: "recap",
              title: "Test de Schwarz : les trois sont exactes",
              body: [
                "Une forme <code>P dx + Q dy</code> est une différentielle totale exacte (DTE) si <code>∂P/∂y = ∂Q/∂x</code>.",
                "Ici les trois fonctions sont données explicitement : leur différentielle est donc exacte par construction. Le test le confirme."
              ],
              formula: { label: "Critère de Schwarz", eq: "∂P/∂y = ∂Q/∂x  ⇔  δω = df" },
              callout: { kind: "tip", title: "Réflexe examen", text: "Si f est donnée, df est exacte : pas besoin de calculer. Le test sert surtout quand on te donne P et Q sans la fonction f (exercice 3)." },
              metrics: { n: ["3 / 3", "good"], dte: ["3 exactes", "good"], regle: ["Schwarz ✓", "good"] },
              scene: {
                kind: "schwarz",
                title: "Exercice 1 — vérification sur f₁",
                badge: "3 / 3 exactes",
                form: "df₁ = P dx + Q dy",
                p: "y(y² − x²)/(x² + y²)²",
                q: "x(x² − y²)/(x² + y²)²",
                dpdy: "(6x²y² − x⁴ − y⁴)/(x² + y²)³",
                dqdx: "(6x²y² − x⁴ − y⁴)/(x² + y²)³",
                exact: true,
                f: "f₂ et f₃ donnent aussi ∂²f/∂x∂y = ∂²f/∂y∂x.",
                note: "Conclusion : df₁, df₂ et df₃ sont des différentielles totales exactes."
              }
            }
          ]
        },

        /* ================= EXERCICE 2 ================= */
        {
          id: "td1-ex2",
          title: "Ex. 2 — Six différentielles à trier",
          subtitle: "Calculer df pour six fonctions, puis décider lesquelles sont des différentielles totales exactes.",
          tags: ["TD 1 · Exercice 2", "Corrigé animé"],
          td: { num: 1, ex: 2 },
          statement: [
            "<p><b>f₁</b> = x²/y · <b>f₂</b> = log|xy| · <b>f₃</b> = x^y</p>",
            "<p><b>f₄</b> = (x² + y²)^(1/3) · <b>f₅</b> = log(1/√(x²+y²)) · <b>f₆</b> = zx log|y|</p>",
            "<p>1. Calculer les différentielles.<br>2. Lesquelles sont des différentielles totales exactes ?</p>"
          ],
          metrics: [
            { k: "n", label: "Fonctions", icon: "activity" },
            { k: "dte", label: "Exactitude", icon: "check" },
            { k: "regle", label: "Règle", icon: "zap" }
          ],
          goals: [
            { step: 1, text: "Différencier les six fonctions" },
            { step: 2, text: "Repérer les pièges (log, puissance)" },
            { step: 3, text: "Conclure sur l'exactitude" }
          ],
          steps: [
            {
              short: "Les 6 fonctions",
              chapter: "technique",
              title: "Repérer la forme de chaque fonction",
              body: [
                "f₆ dépend de <strong>trois</strong> variables : sa différentielle aura trois termes, <code>dx</code>, <code>dy</code> et <code>dz</code>.",
                "Pour f₂ et f₅, logarithme ⇒ on utilisera <code>(log u)′ = u′/u</code>. Pour f₅, simplifie d'abord : <code>log(1/√(x²+y²)) = −½log(x²+y²)</code>."
              ],
              formula: { label: "Rappel", eq: "log(1/u) = −log u    et    √u = u^(1/2)" },
              metrics: { n: ["6 fonctions", ""], dte: ["À tester", "warn"], regle: ["Simplifier d'abord", "good"] },
              scene: {
                kind: "board",
                title: "Exercice 2 — les six fonctions",
                badge: "Énoncé",
                badgeFill: "var(--amber-soft)",
                rows: [
                  { head: "Deux variables" },
                  { t: "f₁ = x²/y", size: 13 },
                  { t: "f₂ = log|xy|", size: 13 },
                  { t: "f₃ = x^y", size: 13 },
                  { t: "f₄ = (x² + y²)^(1/3)", size: 13 },
                  { t: "f₅ = log(1/√(x²+y²)) = −½ log(x²+y²)", size: 13 },
                  { gap: 6, head: "Trois variables" },
                  { t: "f₆(x,y,z) = z·x·log|y|", size: 13 },
                  { t: "df₆ = (∂f/∂x)dx + (∂f/∂y)dy + (∂f/∂z)dz", tone: "muted", size: 12.5 }
                ]
              }
            },
            {
              short: "Les 6 df",
              chapter: "solution",
              title: "Écrire les six différentielles",
              body: [
                "Chaque ligne suit le même schéma : dérivée partielle × d(variable), puis somme.",
                "Attention à f₃ = x^y : la dérivée en x utilise <code>y·x^(y−1)</code>, la dérivée en y utilise <code>x^y·log|x|</code>."
              ],
              formula: { label: "f₃ — cas délicat", eq: "d(x^y) = y·x^(y−1) dx + x^y·log|x| dy" },
              metrics: { n: ["6 df", "good"], dte: ["À tester", "warn"], regle: ["3 termes pour f₆", ""] },
              scene: {
                kind: "board",
                title: "Les six différentielles",
                badge: "Étape 2",
                rows: [
                  { t: "df₁ = (2x/y) dx − (x²/y²) dy", size: 12.5 },
                  { t: "df₂ = dx/x + dy/y", size: 12.5 },
                  { t: "df₃ = y·x^(y−1) dx + x^y·log|x| dy", size: 12.5 },
                  { t: "df₄ = (2/3)x(x²+y²)^(−2/3) dx + (2/3)y(x²+y²)^(−2/3) dy", size: 12 },
                  { t: "df₅ = −x/(x²+y²) dx − y/(x²+y²) dy", size: 12.5 },
                  { t: "df₆ = z·log|y| dx + (xz/y) dy + x·log|y| dz", size: 12.5 }
                ],
                note: "f₄ : la puissance 1/3 devient −2/3 après dérivation (règle de la chaîne)."
              }
            },
            {
              short: "Verdict",
              chapter: "recap",
              title: "Les six sont exactes (attention au corrigé)",
              body: [
                "Chaque fonction fᵢ est écrite explicitement : sa différentielle est donc exacte, par définition. Le test de Schwarz le confirme pour chacune.",
                "<strong>Remarque importante :</strong> le corrigé fourni annonce df₃ « non exacte ». C'est une coquille : pour f₃ = x^y, on trouve <code>x^(y−1)(1 + y log x)</code> des deux côtés."
              ],
              formula: { label: "Vérification f₃", eq: "∂²f₃/∂x∂y = x^(y−1)(1 + y log x) = ∂²f₃/∂y∂x" },
              callout: { kind: "warn", title: "À vérifier", text: "df₃ est bien exacte (x^y est une fonction). Signale-le en TD : c'est probablement une faute de frappe dans le corrigé." },
              metrics: { n: ["6 / 6", "good"], dte: ["6 exactes", "good"], regle: ["Schwarz ✓", "good"] },
              scene: {
                kind: "board",
                title: "Bilan de l'exercice 2",
                badge: "6 / 6",
                rows: [
                  { head: "Test de Schwarz pour chaque fonction" },
                  { t: "df₁ : 2x/y² des deux côtés", mark: "check", size: 13 },
                  { t: "df₂ : 0 des deux côtés", mark: "check", size: 13 },
                  { t: "df₃ : x^(y−1)(1 + y log x) des deux côtés", mark: "check", size: 13 },
                  { t: "df₄ : −(4/9)xy(x²+y²)^(−5/3) des deux côtés", mark: "check", size: 12.5 },
                  { t: "df₅ : 2xy/(x²+y²)² des deux côtés", mark: "check", size: 12.5 },
                  { t: "df₆ : 1/y des deux côtés", mark: "check", size: 13 }
                ],
                note: "Le corrigé fourni écrit « df₃ n'est pas exacte » : coquille, le calcul donne l'égalité."
              }
            }
          ]
        },

        /* ================= EXERCICE 3 ================= */
        {
          id: "td1-ex3",
          title: "Ex. 3 — Six formes différentielles",
          subtitle: "Tester ω₁ … ω₆ avec Schwarz, puis reconstruire la fonction f dont elles sont la différentielle.",
          tags: ["TD 1 · Exercice 3", "Corrigé animé"],
          td: { num: 1, ex: 3 },
          statement: [
            "<p>ω₁ = (x + (y+1)²)dx + 2x(y+1)dy</p>",
            "<p>ω₂ = (y² − 3)x dx + (1 + x²)y dy</p>",
            "<p>ω₃ = (1/y)dx − (x/y²)dy</p>",
            "<p>ω₄ = y²x dx + x²y dy</p>",
            "<p>ω₅ = x/(x²+y²) dx + y/(x²+y²) dy</p>",
            "<p>ω₆ = −4y² dx − x² dy</p>",
            "<p>1. Montrer que ω₁…ω₅ sont exactes et que ω₆ ne l'est pas.<br>2. Trouver f₁…f₅ telles que dfᵢ = ωᵢ.</p>"
          ],
          metrics: [
            { k: "n", label: "Formes testées", icon: "activity" },
            { k: "dte", label: "Exactitude", icon: "check" },
            { k: "pot", label: "Potentiel f", icon: "zap" }
          ],
          goals: [
            { step: 1, text: "Appliquer ∂P/∂y = ∂Q/∂x" },
            { step: 3, text: "Repérer la forme qui échoue" },
            { step: 4, text: "Reconstruire f par intégration" }
          ],
          steps: [
            {
              short: "Critère",
              chapter: "technique",
              title: "Le test de Schwarz, mode d'emploi",
              body: [
                "On écrit la forme <code>ω = P dx + Q dy</code>. Elle est exacte s'il existe f telle que <code>∂f/∂x = P</code> et <code>∂f/∂y = Q</code>.",
                "D'après Schwarz, cela équivaut à <code>∂P/∂y = ∂Q/∂x</code>. Un seul contre-exemple suffit pour dire « pas exacte »."
              ],
              formula: { label: "Critère", eq: "ω exacte  ⇔  ∂P/∂y = ∂Q/∂x" },
              metrics: { n: ["0 / 6", ""], dte: ["À tester", "warn"], pot: ["—", ""] },
              scene: {
                kind: "board",
                title: "Méthode en 3 lignes",
                badge: "Méthode",
                badgeFill: "var(--violet)",
                rows: [
                  { head: "1. Identifier P et Q" },
                  { t: "ω = P(x,y) dx + Q(x,y) dy" },
                  { gap: 4, head: "2. Dériver" },
                  { t: "∂P/∂y  (x figé)        ∂Q/∂x  (y figé)", tone: "hot" },
                  { gap: 4, head: "3. Comparer" },
                  { t: "égales  ⇒  exacte  ⇒  il existe f", tone: "good" },
                  { t: "différentes  ⇒  pas exacte", tone: "bad" }
                ],
                note: "Pour ω₆, on verra que −8y ≠ −2x : c'est le contre-exemple."
              }
            },
            {
              short: "ω₁ ω₂ ω₃",
              chapter: "solution",
              title: "Les trois premières formes sont exactes",
              body: [
                "ω₁ : ∂/∂y(x + (y+1)²) = 2(y+1) et ∂/∂x(2x(y+1)) = 2(y+1). Égalité.",
                "ω₂ : ∂/∂y(x(y²−3)) = 2xy et ∂/∂x(y(1+x²)) = 2xy. ω₃ : −1/y² des deux côtés."
              ],
              formula: { label: "ω₂", eq: "∂P/∂y = 2xy = ∂Q/∂x" },
              metrics: { n: ["3 / 6", ""], dte: ["3 exactes", "good"], pot: ["À reconstruire", "warn"] },
              scene: {
                kind: "board",
                title: "ω₁, ω₂, ω₃ — test de Schwarz",
                badge: "3 ✓",
                rows: [
                  { head: "ω₁ = (x + (y+1)²)dx + 2x(y+1)dy" },
                  { t: "∂P/∂y = 2(y+1) = ∂Q/∂x", mark: "check", size: 13 },
                  { gap: 4, head: "ω₂ = x(y²−3)dx + y(1+x²)dy" },
                  { t: "∂P/∂y = 2xy = ∂Q/∂x", mark: "check", size: 13 },
                  { gap: 4, head: "ω₃ = (1/y)dx − (x/y²)dy" },
                  { t: "∂P/∂y = −1/y² = ∂Q/∂x", mark: "check", size: 13 }
                ]
              }
            },
            {
              short: "ω₄ ω₅ ω₆",
              chapter: "problem",
              title: "ω₆ échoue au test",
              body: [
                "ω₄ et ω₅ passent le test. Pour ω₆ = −4y²dx − x²dy, on obtient <code>∂P/∂y = −8y</code> et <code>∂Q/∂x = −2x</code>.",
                "Ces deux expressions ne sont pas identiques : ω₆ <strong>n'est pas</strong> une différentielle totale exacte."
              ],
              formula: { label: "ω₆", eq: "∂P/∂y = −8y  ≠  −2x = ∂Q/∂x" },
              callout: { kind: "warn", title: "Piège", text: "Ne conclus jamais « exacte » parce que les deux dérivées se ressemblent : il faut l'égalité exacte, pas l'allure." },
              metrics: { n: ["6 / 6", "good"], dte: ["5 exactes, 1 non", "bad"], pot: ["À reconstruire", "warn"] },
              scene: {
                kind: "board",
                title: "ω₄, ω₅, ω₆ — test de Schwarz",
                badge: "2 ✓ / 1 ✗",
                badgeFill: "var(--amber-soft)",
                rows: [
                  { head: "ω₄ = xy²dx + x²y dy" },
                  { t: "∂P/∂y = 2xy = ∂Q/∂x", mark: "check", size: 13 },
                  { gap: 4, head: "ω₅ = x/(x²+y²) dx + y/(x²+y²) dy" },
                  { t: "∂P/∂y = −2xy/(x²+y²)² = ∂Q/∂x", mark: "check", size: 13 },
                  { gap: 4, head: "ω₆ = −4y²dx − x²dy" },
                  { t: "∂P/∂y = −8y   ≠   −2x = ∂Q/∂x", mark: "cross", size: 13 },
                  { t: "ω₆ n'admet aucune fonction f : elle n'est pas exacte", tone: "bad", bold: true, size: 12.5 }
                ]
              }
            },
            {
              short: "Potentiels f",
              chapter: "solution",
              title: "Reconstruire f par intégration",
              body: [
                "On intègre <code>P</code> par rapport à x : <code>f = ∫P dx + φ(y)</code>. La « constante » est une fonction de y.",
                "Puis on dérive par rapport à y et on identifie à <code>Q</code> pour trouver <code>φ′(y)</code>."
              ],
              formula: { label: "Méthode", eq: "f = ∫P dx + φ(y)   puis   ∂f/∂y = Q" },
              metrics: { n: ["6 / 6", "good"], dte: ["5 exactes", "good"], pot: ["5 trouvées", "good"] },
              scene: {
                kind: "board",
                title: "Les cinq potentiels",
                badge: "Résultat",
                rows: [
                  { t: "f₁ = x²/2 + x(y+1)² + C", size: 13 },
                  { t: "f₂ = (x²/2)(y² − 3) + y²/2 + C", size: 13 },
                  { t: "f₃ = x/y + C", size: 13 },
                  { t: "f₄ = x²y²/2 + C", size: 13 },
                  { t: "f₅ = ½ log(x² + y²) + C", size: 13 }
                ],
                note: "Vérifie toujours en dérivant f : tu dois retomber sur P et Q."
              }
            }
          ],
          lab: {
            title: "Testeur de formes",
            hint: "Choisis une forme : le test se fait en direct.",
            models: [
              { id: "w1", label: "ω₁" }, { id: "w2", label: "ω₂" }, { id: "w3", label: "ω₃" },
              { id: "w4", label: "ω₄" }, { id: "w5", label: "ω₅" }, { id: "w6", label: "ω₆" }
            ],
            run: function (vals, model) {
              var F = {
                w1: { p: "x + (y+1)²", q: "2x(y+1)", dp: "2(y+1)", dq: "2(y+1)", f: "x²/2 + x(y+1)² + C" },
                w2: { p: "x(y² − 3)", q: "y(1 + x²)", dp: "2xy", dq: "2xy", f: "(x²/2)(y²−3) + y²/2 + C" },
                w3: { p: "1/y", q: "−x/y²", dp: "−1/y²", dq: "−1/y²", f: "x/y + C" },
                w4: { p: "xy²", q: "x²y", dp: "2xy", dq: "2xy", f: "x²y²/2 + C" },
                w5: { p: "x/(x²+y²)", q: "y/(x²+y²)", dp: "−2xy/(x²+y²)²", dq: "−2xy/(x²+y²)²", f: "½ log(x²+y²) + C" },
                w6: { p: "−4y²", q: "−x²", dp: "−8y", dq: "−2x", f: "—" }
              }[model] || {};
              var ok = F.dp === F.dq;
              return {
                verdict: ok ? "Exacte : il existe f" : "Pas exacte : aucune fonction f",
                level: ok ? "good" : "bad",
                rows: [
                  ["P(x,y)", F.p],
                  ["Q(x,y)", F.q],
                  ["∂P/∂y", F.dp],
                  ["∂Q/∂x", F.dq],
                  ["f(x,y)", F.f]
                ]
              };
            }
          }
        },

        /* ================= EXERCICE 4 ================= */
        {
          id: "td1-ex4",
          title: "Ex. 4 — Une DTE à démontrer",
          subtitle: "Montrer que l'expression donnée est exacte, puis retrouver f(x, y).",
          tags: ["TD 1 · Exercice 4", "Corrigé animé"],
          td: { num: 1, ex: 4 },
          statement: [
            "<p>Montrer que l'expression</p>",
            "<p>(x + y + 1/y − y/x²)dx + (y + x + 1/x − x/y²)dy</p>",
            "<p>est la différentielle totale exacte d'une fonction f(x, y) que l'on déterminera.</p>"
          ],
          metrics: [
            { k: "test", label: "Schwarz", icon: "check" },
            { k: "f", label: "Potentiel", icon: "zap" },
            { k: "etape", label: "Étape", icon: "activity" }
          ],
          goals: [
            { step: 1, text: "Identifier P et Q" },
            { step: 2, text: "Montrer l'égalité des dérivées croisées" },
            { step: 3, text: "Intégrer pour trouver f" }
          ],
          steps: [
            {
              short: "P et Q",
              chapter: "technique",
              title: "Identifier P et Q",
              body: [
                "La forme est déjà écrite <code>P dx + Q dy</code>. On relève P et Q tels quels.",
                "Les termes <code>−y/x²</code> et <code>−x/y²</code> sont les seuls qui contiennent l'autre variable au dénominateur : c'est eux qui vont donner le même résultat des deux côtés."
              ],
              formula: { label: "Forme", eq: "ω = P dx + Q dy" },
              metrics: { test: ["À faire", "warn"], f: ["—", ""], etape: ["1 / 3", ""] },
              scene: {
                kind: "board",
                title: "Exercice 4 — poser P et Q",
                badge: "Énoncé",
                badgeFill: "var(--amber-soft)",
                rows: [
                  { head: "P(x, y)" },
                  { t: "P = x + y + 1/y − y/x²", tone: "hot" },
                  { gap: 4, head: "Q(x, y)" },
                  { t: "Q = y + x + 1/x − x/y²", tone: "cold" }
                ],
                note: "Astuce : écris P et Q sur deux lignes séparées avant de dériver."
              }
            },
            {
              short: "Schwarz",
              chapter: "solution",
              title: "Les deux dérivées croisées sont égales",
              body: [
                "On dérive P par rapport à y : la dérivée de <code>1/y</code> est <code>−1/y²</code>, celle de <code>−y/x²</code> est <code>−1/x²</code>.",
                "On dérive Q par rapport à x : on retrouve exactement <code>1 − 1/y² − 1/x²</code>."
              ],
              formula: { label: "Résultat", eq: "∂P/∂y = 1 − 1/y² − 1/x² = ∂Q/∂x" },
              metrics: { test: ["Égalité ✓", "good"], f: ["À intégrer", "warn"], etape: ["2 / 3", ""] },
              scene: {
                kind: "schwarz",
                title: "Exercice 4 — test de Schwarz",
                badge: "DTE ✓",
                form: "ω = P dx + Q dy",
                p: "x + y + 1/y − y/x²",
                q: "y + x + 1/x − x/y²",
                dpdy: "1 − 1/y² − 1/x²",
                dqdx: "1 − 1/y² − 1/x²",
                exact: true,
                f: "Donc il existe f telle que df = ω.",
                note: "Les termes 1/y et 1/x donnent chacun leur contribution."
              }
            },
            {
              short: "f(x, y)",
              chapter: "recap",
              title: "Intégrer pour obtenir f",
              body: [
                "On intègre P en x : <code>∫(x + y + 1/y − y/x²)dx = x²/2 + xy + x/y + y/x</code>.",
                "On ajoute <code>y²/2</code> qui vient de l'intégration en y, et une constante C."
              ],
              formula: { label: "Résultat", eq: "f = x²/2 + y²/2 + xy + x/y + y/x + C" },
              metrics: { test: ["Exacte ✓", "good"], f: ["Trouvée", "good"], etape: ["3 / 3", "good"] },
              scene: {
                kind: "board",
                title: "Intégration",
                badge: "Résultat",
                rows: [
                  { head: "Intégrer P en x" },
                  { t: "∫P dx = x²/2 + xy + x/y + y/x + φ(y)", size: 12.5 },
                  { gap: 4, head: "Dériver en y et identifier à Q" },
                  { t: "∂/∂y : x − x/y² + 1/x + φ′(y) = Q", size: 12.5 },
                  { t: "⇒ φ′(y) = y  ⇒  φ(y) = y²/2 + C", size: 12.5 },
                  { gap: 6, head: "Fonction finale" },
                  { t: "f = x²/2 + y²/2 + x(y + 1/y) + y/x + C", tone: "good", bold: true, size: 13 }
                ]
              }
            }
          ]
        },

        /* ================= EXERCICE 5 ================= */
        {
          id: "td1-ex5",
          title: "Ex. 5 — df exacte ?",
          subtitle: "Dérivées partielles, test de Schwarz et recherche de la fonction d'état f(x, y).",
          tags: ["TD 1 · Exercice 5", "Corrigé animé"],
          td: { num: 1, ex: 5 },
          statement: [
            "<p>df = (1 − y²)/(1 + xy)² dx + (1 − x²)/(1 + xy)² dy</p>",
            "<p>1. Quelles sont les dérivées partielles de f ?<br>2. df est-elle une différentielle totale exacte ?<br>3. Chercher la fonction d'état f(x, y).</p>"
          ],
          metrics: [
            { k: "p", label: "∂f/∂x", icon: "activity" },
            { k: "test", label: "Schwarz", icon: "check" },
            { k: "f", label: "f(x, y)", icon: "zap" }
          ],
          goals: [
            { step: 1, text: "Lire les deux dérivées partielles" },
            { step: 2, text: "Vérifier l'égalité des dérivées croisées" },
            { step: 3, text: "Intégrer avec une fonction φ(y)" }
          ],
          steps: [
            {
              short: "Les ∂",
              chapter: "technique",
              title: "Les dérivées partielles sont données",
              body: [
                "Ici la forme est déjà écrite <code>df = (∂f/∂x)dx + (∂f/∂y)dy</code> : les dérivées partielles se lisent directement.",
                "Le dénominateur <code>(1 + xy)²</code> est commun aux deux."
              ],
              formula: { label: "Dérivées", eq: "(∂f/∂x)_y = (1 − y²)/(1 + xy)²" },
              metrics: { p: ["(1−y²)/(1+xy)²", ""], test: ["À faire", "warn"], f: ["—", ""] },
              scene: {
                kind: "board",
                title: "Exercice 5 — dérivées partielles",
                badge: "Question 1",
                rows: [
                  { t: "∂f/∂x = (1 − y²) / (1 + xy)²", tone: "hot" },
                  { t: "∂f/∂y = (1 − x²) / (1 + xy)²", tone: "cold" }
                ],
                note: "Les deux numérateurs sont croisés : 1 − y² en x, 1 − x² en y."
              }
            },
            {
              short: "Schwarz",
              chapter: "solution",
              title: "La forme est exacte",
              body: [
                "On dérive <code>(1 − y²)(1 + xy)^(−2)</code> en y, et <code>(1 − x²)(1 + xy)^(−2)</code> en x.",
                "Après réduction, les deux valent <code>−2(x + y)/(1 + xy)³</code>."
              ],
              formula: { label: "Dérivées croisées", eq: "∂²f/∂x∂y = −2(x + y)/(1 + xy)³ = ∂²f/∂y∂x" },
              metrics: { p: ["Données", "good"], test: ["Égalité ✓", "good"], f: ["À intégrer", "warn"] },
              scene: {
                kind: "schwarz",
                title: "Exercice 5 — test de Schwarz",
                badge: "DTE ✓",
                form: "df = P dx + Q dy",
                p: "(1 − y²)/(1 + xy)²",
                q: "(1 − x²)/(1 + xy)²",
                dpdy: "−2(x + y)/(1 + xy)³",
                dqdx: "−2(x + y)/(1 + xy)³",
                exact: true,
                f: "⇒ f existe et df = P dx + Q dy.",
                note: "La symétrie x ↔ y explique que les deux résultats soient identiques."
              }
            },
            {
              short: "Intégrer",
              chapter: "solution",
              title: "Intégrer P en x avec φ(y)",
              body: [
                "On intègre <code>(1 − y²)(1 + xy)^(−2)</code> par rapport à x. Une primitive de <code>(1 + xy)^(−2)</code> en x est <code>−1/(y(1 + xy))</code>.",
                "D'où <code>f = −(1 − y²)/(y(1 + xy)) + φ(y)</code>."
              ],
              formula: { label: "Après intégration", eq: "f = (y² − 1)/(y(1 + xy)) + φ(y)" },
              metrics: { p: ["Intégrée", "good"], test: ["Exacte ✓", "good"], f: ["φ(y) à trouver", "warn"] },
              scene: {
                kind: "board",
                title: "Intégration en x",
                badge: "Étape 3",
                rows: [
                  { t: "∫(1−y²)(1+xy)^(−2) dx = −(1−y²)/(y(1+xy)) + φ(y)", size: 12 },
                  { t: "f = (y² − 1)/(y(1 + xy)) + φ(y)", size: 13, tone: "hot" },
                  { gap: 6, head: "Dériver en y" },
                  { t: "∂f/∂y = (y² + 1 + 2xy)/(y²(1+xy)²) + φ′(y)", size: 12 },
                  { t: "= Q = (1 − x²)/(1 + xy)²", size: 12.5 }
                ]
              }
            },
            {
              short: "f(x, y)",
              chapter: "recap",
              title: "Simplifier pour obtenir f",
              body: [
                "En identifiant, il reste <code>φ′(y) = −1/y²</code>, donc <code>φ(y) = 1/y + C</code>.",
                "En regroupant, la fonction se simplifie énormément : <code>f = (x + y)/(1 + xy) + C</code>."
              ],
              formula: { label: "Fonction d'état", eq: "f(x, y) = (x + y)/(1 + xy) + C" },
              callout: { kind: "tip", title: "Vérification express", text: "Dérive (x + y)/(1 + xy) en x : tu dois retrouver (1 − y²)/(1 + xy)². Si oui, c'est gagné." },
              metrics: { p: ["OK", "good"], test: ["Exacte ✓", "good"], f: ["(x+y)/(1+xy)", "good"] },
              scene: {
                kind: "board",
                title: "Résultat final",
                badge: "Résultat",
                rows: [
                  { head: "Identifier φ′" },
                  { t: "φ′(y) = −1/y²  ⇒  φ(y) = 1/y + C", size: 13 },
                  { gap: 6, head: "Regrouper" },
                  { t: "f = (y² − 1)/(y(1+xy)) + 1/y + C", size: 12.5 },
                  { t: "= (y² + xy)/(y(1+xy)) + C", size: 12.5 },
                  { t: "f = (x + y)/(1 + xy) + C", tone: "good", bold: true, size: 15 }
                ],
                note: "La forme compacte est celle qu'attend le correcteur."
              }
            }
          ]
        },

        /* ================= EXERCICE 6 ================= */
        {
          id: "td1-ex6",
          title: "Ex. 6 — Conditions en 3D & fonction F",
          subtitle: "Conditions d'exactitude pour ω = P dx + Q dy + R dz, détermination de φ(x), puis étude de dF.",
          tags: ["TD 1 · Exercice 6", "Corrigé animé"],
          td: { num: 1, ex: 6 },
          statement: [
            "<p>ω = P dx + Q dy + R dz, avec P, Q, R fonctions de x, y, z.</p>",
            "<p>1. Conditions pour que ω soit une DTE ?</p>",
            "<p>2. P = φ(x)(x²z + z² + 2xz), Q = 0, R = φ(x)(x² + x)(x + 2z).</p>",
            "<p>3. Trouver φ(x) pour que ces conditions soient vérifiées.</p>",
            "<p>Puis F(P,V,T) = P/V − PV/T − P/(VT²) : écrire dF et dire si elle est exacte.</p>"
          ],
          metrics: [
            { k: "cond", label: "Conditions", icon: "check" },
            { k: "phi", label: "φ(x)", icon: "zap" },
            { k: "dF", label: "dF", icon: "activity" }
          ],
          goals: [
            { step: 1, text: "Écrire les 3 conditions croisées" },
            { step: 3, text: "Résoudre l'équation en φ" },
            { step: 5, text: "Tester l'exactitude de dF" }
          ],
          steps: [
            {
              short: "3 conditions",
              chapter: "technique",
              title: "Trois paires de dérivées à comparer",
              body: [
                "En 3D, l'exactitude exige que chaque variable croisée donne le même résultat, dans les trois plans (x,y), (x,z) et (y,z).",
                "C'est la généralisation directe du test de Schwarz à deux variables."
              ],
              formula: { label: "Conditions", eq: "∂P/∂y = ∂Q/∂x · ∂P/∂z = ∂R/∂x · ∂Q/∂z = ∂R/∂y" },
              metrics: { cond: ["3 conditions", "good"], phi: ["—", ""], dF: ["À faire", "warn"] },
              scene: {
                kind: "board",
                title: "Exercice 6 — conditions d'exactitude en 3D",
                badge: "Question 1",
                rows: [
                  { t: "ω = P dx + Q dy + R dz", size: 14 },
                  { gap: 6, head: "Trois conditions" },
                  { t: "∂P/∂y = ∂Q/∂x", mark: "check", size: 13 },
                  { t: "∂P/∂z = ∂R/∂x", mark: "check", size: 13 },
                  { t: "∂Q/∂z = ∂R/∂y", mark: "check", size: 13 }
                ],
                note: "Ici Q = 0 : la 1re et la 3e condition vont donner ∂P/∂y = 0 et ∂R/∂y = 0."
              }
            },
            {
              short: "P, Q, R",
              chapter: "solution",
              title: "Calculer les dérivées utiles",
              body: [
                "Avec <code>Q = 0</code>, il ne reste que <code>∂P/∂z = ∂R/∂x</code> à exploiter.",
                "<code>∂P/∂z = φ(x)(x² + 2z + 2x)</code> et <code>∂R/∂x</code> se calcule avec la règle du produit (φ dépend de x)."
              ],
              formula: { label: "À identifier", eq: "φ(x)(x² + 2z + 2x) = ∂R/∂x" },
              metrics: { cond: ["Q = 0", ""], phi: ["En cours", "warn"], dF: ["À faire", "warn"] },
              scene: {
                kind: "board",
                title: "Dérivées de P et R",
                badge: "Étape 2",
                rows: [
                  { head: "Données" },
                  { t: "P = φ(x)(x²z + z² + 2xz)", size: 12.5 },
                  { t: "Q = 0", size: 12.5 },
                  { t: "R = φ(x)(x² + x)(x + 2z)", size: 12.5 },
                  { gap: 6, head: "Dérivées" },
                  { t: "∂P/∂z = φ(x)(x² + 2z + 2x)", tone: "hot", size: 12.5 },
                  { t: "∂R/∂x = φ′(x²+x)(x+2z) + φ(3x²+4xz+2x+2z)", tone: "cold", size: 11.5 }
                ]
              }
            },
            {
              short: "φ(x)",
              chapter: "solution",
              title: "L'équation se simplifie en φ′/φ = −2/(x+1)",
              body: [
                "En égalant les deux expressions, les termes en z se simplifient deux à deux. Il reste <code>φ′(x)(x + 1) = −2φ(x)</code>.",
                "C'est une équation différentielle simple : <code>φ′/φ = −2/(x+1)</code> ⇒ <code>φ = k/(x+1)²</code>."
              ],
              formula: { label: "Solution", eq: "φ(x) = k / (x + 1)²" },
              callout: { kind: "tip", title: "Contrôle rapide", text: "Prends x = 2, z = 1, k = 1 : ∂P/∂z = 10/9 et ∂R/∂x = 10/9. Si tu retrouves la même valeur, ton φ est bon." },
              metrics: { cond: ["Vérifiées", "good"], phi: ["k/(x+1)²", "good"], dF: ["À faire", "warn"] },
              scene: {
                kind: "board",
                title: "Détermination de φ",
                badge: "Question 3",
                rows: [
                  { head: "Égaler ∂P/∂z et ∂R/∂x" },
                  { t: "φ(x² + 2z + 2x) = φ′(x²+x)(x+2z) + φ(3x²+4xz+2x+2z)", size: 11 },
                  { t: "φ[x² + 2z + 2x − 3x² − 4xz − 2x − 2z] = φ′(x²+x)(x+2z)", size: 11 },
                  { t: "−2φ(x)(x + 2z) = φ′(x)(x+1)(x+2z)", size: 12 },
                  { t: "φ′(x)(x + 1) = −2φ(x)", size: 13, tone: "hot" },
                  { gap: 4, head: "Intégrer" },
                  { t: "φ(x) = k / (x + 1)²", size: 15, tone: "good", bold: true }
                ]
              }
            },
            {
              short: "dF",
              chapter: "solution",
              title: "Écrire la différentielle de F(P, V, T)",
              body: [
                "F dépend de trois variables : <code>dF = (∂F/∂P)dP + (∂F/∂V)dV + (∂F/∂T)dT</code>.",
                "On dérive chaque terme en figant les deux autres."
              ],
              formula: { label: "dF", eq: "dF = (1/V − V/T − 1/(VT²))dP + (−P/V² − P/T + P/(V²T²))dV + (PV/T² + 2P/(VT³))dT" },
              metrics: { cond: ["Vérifiées", "good"], phi: ["Trouvé", "good"], dF: ["Écrite", ""] },
              scene: {
                kind: "board",
                title: "Différentielle de F",
                badge: "Étape 4",
                rows: [
                  { t: "F = P/V − PV/T − P/(VT²)", size: 14 },
                  { gap: 4, head: "Dérivées partielles" },
                  { t: "∂F/∂P = 1/V − V/T − 1/(VT²)", size: 11.5, tone: "hot" },
                  { t: "∂F/∂V = −P/V² − P/T + P/(V²T²)", size: 11.5, tone: "cold" },
                  { t: "∂F/∂T = PV/T² + 2P/(VT³)", size: 11.5, tone: "work" }
                ],
                note: "Attention au signe de P/(VT²) quand on dérive en V : +P/(V²T²)."
              }
            },
            {
              short: "Exactitude",
              chapter: "recap",
              title: "dF est exacte : les trois paires coïncident",
              body: [
                "On vérifie les trois égalités croisées. Elles sont toutes satisfaites, donc <code>dF</code> est une différentielle totale exacte.",
                "Autrement dit, il existe une fonction F(P, V, T) — celle de l'énoncé — dont dF est la différentielle."
              ],
              formula: { label: "Conclusion", eq: "∂²F/∂V∂P = ∂²F/∂P∂V  etc.  ⇒  dF exacte" },
              metrics: { cond: ["3 / 3 ✓", "good"], phi: ["Trouvé", "good"], dF: ["Exacte ✓", "good"] },
              scene: {
                kind: "board",
                title: "Vérification de l'exactitude",
                badge: "dF exacte",
                rows: [
                  { head: "Les trois paires" },
                  { t: "∂/∂V(1/V − V/T − 1/VT²) = −1/V² − 1/T + 1/(V²T²)", size: 11, mark: "check" },
                  { t: "= ∂/∂P(−P/V² − P/T + P/(V²T²))", size: 11, tone: "muted" },
                  { gap: 2, t: "∂/∂T(∂F/∂P) = V/T² + 2/(VT³) = ∂/∂P(∂F/∂T)", size: 11, mark: "check" },
                  { gap: 2, t: "∂/∂V(∂F/∂T) = P/T² − 2P/(V²T³) = ∂/∂T(∂F/∂V)", size: 11, mark: "check" }
                ],
                note: "Trois paires égales ⇒ dF est une différentielle totale exacte."
              }
            }
          ]
        },

        /* ================= EXERCICE 7 ================= */
        {
          id: "td1-ex7",
          title: "Ex. 7 — Coefficients thermoélastiques",
          subtitle: "α, β, χ_T pour le gaz parfait, le gaz de Clausius P(V−nb) = nRT et Van der Waals.",
          tags: ["TD 1 · Exercice 7", "Corrigé animé"],
          td: { num: 1, ex: 7 },
          statement: [
            "<p>α = (1/V)(∂V/∂T)_P · β = (1/P)(∂P/∂T)_V · χ_T = −(1/V)(∂V/∂P)_T</p>",
            "<p>1. Gaz parfait PV = nRT<br>2. Gaz P(V − nb) = nRT<br>3. Van der Waals (P + n²a/V²)(V − nb) = nRT</p>"
          ],
          metrics: [
            { k: "alpha", label: "α", icon: "activity" },
            { k: "beta", label: "β", icon: "gauge" },
            { k: "chi", label: "χ_T", icon: "zap" }
          ],
          goals: [
            { step: 1, text: "Lire la définition de chaque coefficient" },
            { step: 2, text: "Dériver l'équation d'état" },
            { step: 4, text: "Utiliser α = P β χ_T pour VdW" }
          ],
          steps: [
            {
              short: "Définitions",
              chapter: "technique",
              title: "Trois dérivées, trois lectures physiques",
              body: [
                "<strong>α</strong> mesure la dilatation à pression constante, <strong>β</strong> l'augmentation de pression à volume constant, <strong>χ_T</strong> la compressibilité à température constante.",
                "Pour un gaz parfait, α = β = 1/T et χ_T = 1/P : ces résultats servent de repère."
              ],
              formula: { label: "Relation utile", eq: "α = P · β · χ_T" },
              metrics: { alpha: ["—", ""], beta: ["—", ""], chi: ["—", ""] },
              scene: {
                kind: "board",
                title: "Définitions",
                badge: "Rappel",
                badgeFill: "var(--violet)",
                rows: [
                  { t: "α = (1/V)(∂V/∂T)_P   dilatation", size: 13 },
                  { t: "β = (1/P)(∂P/∂T)_V   augmentation de pression", size: 13 },
                  { t: "χ_T = −(1/V)(∂V/∂P)_T   compressibilité", size: 13 },
                  { gap: 8, head: "Identité à connaître" },
                  { t: "α = P · β · χ_T", size: 15, tone: "good", bold: true }
                ],
                note: "Cette identité permet de trouver χ_T sans dériver si α et β sont connus."
              }
            },
            {
              short: "Gaz parfait",
              chapter: "solution",
              title: "PV = nRT : α = β = 1/T, χ_T = 1/P",
              body: [
                "À P constante, <code>V = nRT/P</code> ⇒ <code>∂V/∂T = nR/P</code>, d'où <code>α = nR/(PV) = 1/T</code>.",
                "À V constant, <code>P = nRT/V</code> ⇒ <code>β = 1/T</code>. À T constante, <code>∂V/∂P = −nRT/P²</code> ⇒ <code>χ_T = 1/P</code>."
              ],
              formula: { label: "Gaz parfait", eq: "α = 1/T · β = 1/T · χ_T = 1/P" },
              metrics: { alpha: ["1/T", "good"], beta: ["1/T", "good"], chi: ["1/P", "good"] },
              scene: {
                kind: "board",
                title: "Gaz parfait",
                badge: "Cas 1",
                rows: [
                  { head: "α (P constante)" },
                  { t: "V = nRT/P  ⇒  ∂V/∂T = nR/P", size: 12.5 },
                  { t: "α = (1/V)(nR/P) = nR/(PV) = 1/T", size: 13, tone: "hot" },
                  { gap: 4, head: "β (V constant)" },
                  { t: "β = (1/P)(nR/V) = nR/(PV) = 1/T", size: 13, tone: "cold" },
                  { gap: 4, head: "χ_T (T constante)" },
                  { t: "χ_T = −(1/V)(−nRT/P²) = nRT/(VP²) = 1/P", size: 13, tone: "work" }
                ]
              }
            },
            {
              short: "Clausius",
              chapter: "solution",
              title: "P(V − nb) = nRT : un volume « corrigé »",
              body: [
                "Le covolume b retire un volume aux molécules : <code>V = nRT/P + nb</code>.",
                "α devient <code>(V − nb)/(VT)</code>, β reste <code>1/T</code>, χ_T devient <code>(V − nb)/(PV)</code>."
              ],
              formula: { label: "Clausius", eq: "α = (V − nb)/(VT) · β = 1/T · χ_T = (V − nb)/(PV)" },
              metrics: { alpha: ["(V−nb)/VT", "good"], beta: ["1/T", "good"], chi: ["(V−nb)/PV", "good"] },
              scene: {
                kind: "board",
                title: "Gaz de Clausius P(V − nb) = nRT",
                badge: "Cas 2",
                rows: [
                  { t: "V = nRT/P + nb", size: 13 },
                  { t: "∂V/∂T = nR/P = (V − nb)/T", size: 12.5, tone: "muted" },
                  { t: "α = (V − nb)/(V T)", size: 13, tone: "hot" },
                  { t: "β = nR/(P(V − nb)) = 1/T", size: 13, tone: "cold" },
                  { t: "χ_T = nRT/(VP²) = (V − nb)/(PV)", size: 13, tone: "work" }
                ],
                note: "Pour b = 0 on retrouve exactement le gaz parfait."
              }
            },
            {
              short: "Van der Waals",
              chapter: "recap",
              title: "VdW : β d'abord, puis α = P β χ_T",
              body: [
                "Pour VdW, dériver directement α est lourd. On calcule <code>β = nR/(P(V − nb))</code>, puis on utilise <code>∂T/∂V</code> à P constante pour α.",
                "<code>∂T/∂V = (1/nR)(P − n²a/V² + 2n³ab/V³)</code> d'où α et χ_T."
              ],
              formula: { label: "VdW", eq: "α = nR / [V(P − n²a/V² + 2n³ab/V³)]" },
              metrics: { alpha: ["Formule VdW", "good"], beta: ["nR/(P(V−nb))", "good"], chi: ["Formule VdW", "good"] },
              scene: {
                kind: "board",
                title: "Van der Waals",
                badge: "Cas 3",
                rows: [
                  { t: "(P + n²a/V²)(V − nb) = nRT", size: 12.5 },
                  { t: "β = nR / (P(V − nb))", size: 13, tone: "cold" },
                  { gap: 4, head: "α via ∂T/∂V à P constante" },
                  { t: "∂T/∂V = (1/nR)(P − n²a/V² + 2n³ab/V³)", size: 11.5 },
                  { t: "α = nR / [V(P − n²a/V² + 2n³ab/V³)]", size: 12, tone: "hot" },
                  { gap: 4, head: "χ_T via α = P β χ_T" },
                  { t: "χ_T = (V − nb) / [V(P − n²a/V² + 2n³ab/V³)]", size: 11.5, tone: "work" }
                ],
                note: "Avec a = b = 0, on retombe sur α = 1/T et χ_T = 1/P."
              }
            }
          ],
          lab: {
            title: "Calculateur α, β, χ",
            hint: "Change P, T et b : les coefficients se recalculent (n = 1 mol).",
            models: [
              { id: "gp", label: "Gaz parfait" },
              { id: "cl", label: "Clausius P(V−nb)=nRT" }
            ],
            inputs: [
              { k: "P", label: "P (bar)", min: 1, max: 50, step: 1, value: 10 },
              { k: "T", label: "T (K)", min: 200, max: 800, step: 5, value: 300 },
              { k: "b", label: "b (L/mol)", min: 0, max: 0.2, step: 0.005, value: 0.04 }
            ],
            run: function (v, model) {
              var R = 0.08314; // L·bar/mol·K
              var P = v.P, T = v.T, b = model === "cl" ? v.b : 0;
              var V = R * T / P + b;
              var alpha = R / (P * V);
              var beta = R / (P * (V - b));
              var chi = (V - b) / (P * V);
              return {
                verdict: model === "cl"
                  ? (b === 0 ? "b = 0 : on retrouve le gaz parfait" : "Covolume b = " + b.toFixed(3) + " L/mol")
                  : "Gaz parfait : α = β = 1/T, χ = 1/P",
                level: "good",
                metrics: {
                  alpha: [alpha.toExponential(3) + " K⁻¹", "hot"],
                  beta: [beta.toExponential(3) + " K⁻¹", "cold"],
                  chi: [chi.toExponential(3) + " bar⁻¹", "work"]
                },
                rows: [
                  ["V (L)", V.toFixed(3)],
                  ["α (K⁻¹)", alpha.toExponential(3)],
                  ["β (K⁻¹)", beta.toExponential(3)],
                  ["χ_T (bar⁻¹)", chi.toExponential(3)],
                  ["P·β·χ_T − α", (P * beta * chi - alpha).toExponential(1) + "  (≈ 0 ✓)"]
                ]
              };
            }
          }
        },

        /* ================= EXERCICE 8 ================= */
        {
          id: "td1-ex8",
          title: "Ex. 8 — Retrouver l'équation d'état",
          subtitle: "À partir de α et χ_T mesurés, remonter à l'équation d'état du gaz réel.",
          tags: ["TD 1 · Exercice 8", "Corrigé animé"],
          td: { num: 1, ex: 8 },
          statement: [
            "<p>Pour une mole : α = R/(RT + bP) et χ_T = RT/(P(RT + bP)).</p>",
            "<p>En déduire l'équation d'état du gaz (b constante caractéristique du gaz).</p>"
          ],
          metrics: [
            { k: "alpha", label: "α donné", icon: "activity" },
            { k: "int", label: "Intégration", icon: "zap" },
            { k: "eq", label: "Équation d'état", icon: "check" }
          ],
          goals: [
            { step: 1, text: "Transformer α en dérivée de log V" },
            { step: 2, text: "Intégrer puis utiliser χ_T" },
            { step: 3, text: "Passer à la limite gaz parfait" }
          ],
          steps: [
            {
              short: "α → log V",
              chapter: "technique",
              title: "α est la dérivée de log V à P constante",
              body: [
                "Par définition <code>α = (1/V)(∂V/∂T)_P = (∂ln V/∂T)_P</code>.",
                "Donc <code>∂ln V/∂T = R/(RT + bP)</code>, dont une primitive en T est <code>ln(RT + bP)</code>."
              ],
              formula: { label: "Intégration en T", eq: "ln V = ln(RT + bP) + f(P)" },
              metrics: { alpha: ["R/(RT+bP)", "good"], int: ["1re intégration", ""], eq: ["—", ""] },
              scene: {
                kind: "board",
                title: "Exercice 8 — première intégration",
                badge: "Étape 1",
                rows: [
                  { t: "α = (1/V)(∂V/∂T)_P = (∂ ln V/∂T)_P", size: 12.5 },
                  { t: "∂ ln V/∂T = R/(RT + bP)", size: 13, tone: "hot" },
                  { t: "⇒ ln V = ln(RT + bP) + f(P)", size: 13, tone: "good" }
                ],
                note: "f(P) joue le rôle de la constante d'intégration : elle peut dépendre de P."
              }
            },
            {
              short: "χ_T → f′",
              chapter: "solution",
              title: "Dériver en P et identifier χ_T",
              body: [
                "On dérive <code>ln V = ln(RT + bP) + f(P)</code> par rapport à P : <code>b/(RT + bP) + f′(P)</code>.",
                "Or <code>−(1/V)(∂V/∂P)_T = χ_T = RT/(P(RT + bP))</code>, ce qui donne <code>f′(P) = −1/P</code>."
              ],
              formula: { label: "Identification", eq: "b/(RT+bP) + f′(P) = RT/(P(RT+bP))  ⇒  f′(P) = −1/P" },
              metrics: { alpha: ["Utilisé", "good"], int: ["2e intégration", ""], eq: ["—", ""] },
              scene: {
                kind: "board",
                title: "Seconde intégration",
                badge: "Étape 2",
                rows: [
                  { t: "∂ ln V/∂P = b/(RT + bP) + f′(P)", size: 12.5 },
                  { t: "= −χ_T = −RT/(P(RT + bP))", size: 12.5, tone: "cold" },
                  { t: "f′(P) = −RT/(P(RT+bP)) − b/(RT+bP)", size: 12 },
                  { t: "f′(P) = −1/P", size: 13, tone: "hot" },
                  { t: "⇒ f(P) = −ln P + cte", size: 13, tone: "good" }
                ]
              }
            },
            {
              short: "Équation d'état",
              chapter: "recap",
              title: "PV = A(RT + bP) puis limite gaz parfait",
              body: [
                "En regroupant : <code>ln V = ln(RT + bP) − ln P + K</code>, soit <code>PV = A(RT + bP)</code>.",
                "Quand P → 0, le gaz doit se comporter comme un gaz parfait : <code>PV → RT</code>, donc A = 1.",
                "Finalement <code>P(V − b) = RT</code> : c'est l'équation d'un gaz de Clausius."
              ],
              formula: { label: "Équation d'état", eq: "P(V − b) = RT" },
              callout: { kind: "info", title: "Sens physique", text: "b est le covolume : le volume réellement disponible est V − b. Les interactions entre molécules sont négligées (sinon on aurait Van der Waals)." },
              metrics: { alpha: ["Utilisé", "good"], int: ["Terminée", "good"], eq: ["P(V−b) = RT", "good"] },
              scene: {
                kind: "board",
                title: "Équation d'état retrouvée",
                badge: "Résultat",
                rows: [
                  { t: "ln V = ln(RT + bP) − ln P + K", size: 13 },
                  { t: "PV = A(RT + bP)", size: 13, tone: "hot" },
                  { gap: 4, head: "Limite gaz parfait (P → 0)" },
                  { t: "PV → RT  ⇒  A = 1", size: 13 },
                  { gap: 6, head: "Équation finale" },
                  { t: "P(V − b) = RT", size: 17, tone: "good", bold: true }
                ],
                note: "Gaz de Clausius : covolume b, sans interactions attractives."
              }
            }
          ]
        }
      ]
    },

    /* ============================================================ TD 2 */
    {
      id: "td2",
      num: "TD 2",
      title: "Formalisme",
      color: "violet",
      td: 2,
      pdf: "../02-td/prof/TD-02-formalisme-thermodynamique.pdf",
      lessons: [
        /* -------- Exercice 1 : formalisme -------- */
        {
          id: "td2-ex1",
          title: "Ex. 1 — Formalisme & dimensions",
          subtitle: "Travail, chaleur, température absolue et expressions de δQ selon les variables choisies.",
          tags: ["TD 2 · Exercice 1", "Corrigé animé"],
          td: { num: 2, ex: 1 },
          statement: [
            "<p>1. Définir le travail d'une force et montrer que PΔV a la dimension d'un travail.</p>",
            "<p>2. Dimensions (SI) de la chaleur et de T ; relation avec θ (°C).</p>",
            "<p>3. Expressions de δQ en (T,V), (T,P) et (P,V).</p>",
            "<p>4. Peut-on apporter de la chaleur sans changer T ?<br>5. Peut-on changer T sans apporter de chaleur ?</p>"
          ],
          metrics: [
            { k: "w", label: "Travail", icon: "activity" },
            { k: "q", label: "Chaleur", icon: "flame" },
            { k: "var", label: "Variables", icon: "zap" }
          ],
          goals: [
            { step: 1, text: "Vérifier l'homogénéité de PΔV" },
            { step: 2, text: "T (K) = θ (°C) + 273,15" },
            { step: 3, text: "Écrire δQ dans les 3 systèmes de variables" },
            { step: 4, text: "Distinguer isotherme et adiabatique" }
          ],
          steps: [
            {
              short: "Travail PΔV",
              chapter: "technique",
              title: "Le travail d'une force, et pourquoi PΔV en est un",
              body: [
                "Le travail élémentaire d'une force est <code>δW = F·dl = F dx cos α</code>. Ici c'est une force de pression qui déplace le piston.",
                "La pression est une force par surface : <code>P = F/S</code>, donc <code>F = P·S</code> et <code>P·S·dx = P·dV</code> puisque <code>S dx = dV</code>."
              ],
              formula: { label: "Dimension", eq: "[P·ΔV] = (N/m²)·m³ = N·m = J" },
              metrics: { w: ["−P dV", "good"], q: ["À faire", "warn"], var: ["(P, V)", ""] },
              scene: {
                kind: "board",
                title: "Travail d'une force de pression",
                badge: "Question 1",
                rows: [
                  { t: "δW = F·dl = F dx cos α", size: 14 },
                  { t: "P = F/S  ⇒  F = P·S", size: 13 },
                  { t: "S·dx = dV  ⇒  δW = −P_ext dV", size: 13, tone: "hot" },
                  { gap: 6, head: "Analyse dimensionnelle" },
                  { t: "[P] = Pa = N·m⁻² = kg·m⁻¹·s⁻²", size: 12 },
                  { t: "[V] = m³  ⇒  [P·ΔV] = kg·m²·s⁻² = J", size: 12, tone: "good" }
                ],
                note: "Le signe − est une convention : W > 0 quand le système reçoit du travail."
              }
            },
            {
              short: "Dimensions",
              chapter: "solution",
              title: "Chaleur et température absolue",
              body: [
                "La chaleur Q est une énergie échangée : elle se mesure en joules (J), comme le travail. Ce n'est pas une fonction d'état.",
                "La température absolue T se mesure en kelvin (K). Le degré Celsius θ est décalé de 273,15 : <code>T = θ + 273,15</code>."
              ],
              formula: { label: "Conversion", eq: "T (K) = θ (°C) + 273,15" },
              metrics: { w: ["J", "good"], q: ["J", "good"], var: ["T = θ + 273,15", ""] },
              scene: {
                kind: "board",
                title: "Unités du système international",
                badge: "Question 2",
                rows: [
                  { head: "Grandeur · unité SI · nature" },
                  { t: "Q (chaleur) : J = kg·m²·s⁻²  —  grandeur de chemin", size: 12.5 },
                  { t: "W (travail) : J  —  grandeur de chemin", size: 12.5 },
                  { t: "U (énergie interne) : J  —  fonction d'état", size: 12.5 },
                  { t: "T (absolue) : K  —  grandeur intensive", size: 12.5 },
                  { t: "θ (Celsius) : °C  —  T = θ + 273,15", size: 12.5, tone: "hot" }
                ],
                note: "Un écart de température est le même en K et en °C : ΔT = Δθ."
              }
            },
            {
              short: "Les δQ",
              chapter: "solution",
              title: "Trois façons d'écrire la chaleur élémentaire",
              body: [
                "Selon les variables choisies, on isole la dérivée qui correspond à la transformation étudiée.",
                "Pour un gaz parfait, en (T,V) : <code>δQ = C_V dT + P dV</code> (le terme de dilatation est ℓ = P)."
              ],
              formula: { label: "En (T, P)", eq: "δQ = C_P dT − T(∂V/∂T)_P dP" },
              metrics: { w: ["J", "good"], q: ["3 formes", "good"], var: ["(T,V) (T,P) (P,V)", ""] },
              scene: {
                kind: "board",
                title: "Les trois écritures de δQ",
                badge: "Question 3",
                rows: [
                  { head: "En (T, V)" },
                  { t: "δQ = C_V dT + ℓ dV ,  ℓ = (∂U/∂V)_T + P", size: 12 },
                  { t: "Gaz parfait : δQ = C_V dT + P dV", size: 12, tone: "hot" },
                  { gap: 4, head: "En (T, P)" },
                  { t: "δQ = C_P dT + h dP ,  h = −T(∂V/∂T)_P", size: 12 },
                  { t: "Gaz parfait : δQ = C_P dT − V dP", size: 12, tone: "cold" },
                  { gap: 4, head: "En (P, V) — gaz parfait" },
                  { t: "δQ = [1/(γ−1)] V dP + [γ/(γ−1)] P dV", size: 12, tone: "work" }
                ],
                note: "δQ n'est pas une différentielle totale exacte : elle dépend du chemin."
              }
            },
            {
              short: "Cas limites",
              chapter: "recap",
              title: "Oui aux deux questions : isotherme et adiabatique",
              body: [
                "Transformation <strong>isotherme</strong> d'un gaz parfait : T constante, donc ΔU = 0, mais le gaz peut recevoir de la chaleur et la convertir entièrement en travail : <code>Q = −W ≠ 0</code>.",
                "Transformation <strong>adiabatique</strong> : Q = 0 par définition (paroi isolante), mais T change puisque <code>ΔU = W</code>."
              ],
              formula: { label: "Deux réponses", eq: "Isotherme : Q ≠ 0, ΔT = 0  ·  Adiabatique : Q = 0, ΔT ≠ 0" },
              callout: { kind: "tip", title: "À retenir", text: "Chaleur et température ne sont pas la même chose : Q est un échange d'énergie, T un état du système." },
              metrics: { w: ["−P dV", "good"], q: ["Q ≠ 0 possible", "good"], var: ["Isotherme / Adiabatique", "good"] },
              scene: {
                kind: "pv-piston",
                title: "Deux transformations pour répondre",
                badge: "Q et T",
                pvTitle: "Diagramme (P, V)",
                pistonTitle: "Cylindre",
                pv: {
                  isotherms: [{ k: 4.2, label: "T = cte" }],
                  curves: [
                    { points: D.isoPts(4.2, 1.2, 3.6), tone: "cold", arrow: true, draw: true, label: "Isotherme : Q > 0" },
                    { points: D.adiPts(4.2, 1.4, 3.6, 1.4), tone: "hot", arrow: true, draw: true, label: "Adiabatique : Q = 0" }
                  ],
                  points: [
                    { v: 1.2, p: 3.5, label: "A", active: true },
                    { v: 3.6, p: 1.17, label: "B", done: true }
                  ]
                },
                piston: { level: 0.7, temp: "warm", heat: "in", caption: "Isotherme : Q entre, T fixe" }
              }
            }
          ]
        },

        /* -------- Exercice 2 : cycle isobare/isotherme/isochore -------- */
        {
          id: "td2-ex2",
          title: "Ex. 2 — Cycle isobare → isotherme → isochore",
          subtitle: "1 mol, P₀ = 2·10⁵ Pa, V₀ = 14 L, γ = 1,4 : dessiner le cycle, puis calculer W et Q sur chaque branche.",
          tags: ["TD 2 · Exercice 2", "Corrigé animé"],
          td: { num: 2, ex: 2 },
          statement: [
            "<p>État initial : P₀ = 2×10⁵ Pa, V₀ = 14 L, n = 1 mol.</p>",
            "<p>0→1 détente isobare qui double le volume ; 1→2 compression isotherme qui ramène au volume initial ; 2→0 refroidissement isochore qui ramène à l'état initial.</p>",
            "<p>1. Allure du cycle (P,V). 2. Température de l'isotherme et pression max. 3. W₀₁, W₁₂, W₂₀ et Q₀₁, Q₁₂, Q₂₀. 4. Vérifier ΔU = 0 sur le cycle.</p>"
          ],
          metrics: [
            { k: "t", label: "T isotherme", icon: "thermometer" },
            { k: "p", label: "P max", icon: "gauge" },
            { k: "w", label: "W cycle", icon: "activity" }
          ],
          goals: [
            { step: 1, text: "Tracer les 3 branches dans (P,V)" },
            { step: 2, text: "T₀ = P₀V₀/R puis T₁ = 2T₀" },
            { step: 3, text: "Bilans W et Q de chaque transformation" },
            { step: 4, text: "Vérifier W + Q = 0 sur le cycle" }
          ],
          steps: [
            {
              short: "Le cycle",
              chapter: "setup",
              title: "Trois branches, trois formes dans le plan (P, V)",
              body: [
                "0→1 est une <strong>horizontale</strong> (P constante) vers la droite. 1→2 suit une <strong>hyperbole</strong> (PV = cte) vers la gauche en montant. 2→0 est une <strong>verticale</strong> (V constante) vers le bas.",
                "Le cycle tourne dans le sens antihoraire : le gaz reçoit du travail net."
              ],
              formula: { label: "Points", eq: "0 (14 L, 2 bar) · 1 (28 L, 2 bar) · 2 (14 L, 4 bar)" },
              metrics: { t: ["À calculer", "warn"], p: ["À calculer", "warn"], w: ["—", ""] },
              scene: {
                kind: "pv",
                title: "Cycle 0 → 1 → 2 → 0",
                badge: "Antihoraire",
                badgeFill: "var(--blue-soft)",
                pv: {
                  vMin: 9, vMax: 32, pMin: 0, pMax: 5,
                  isotherms: [{ k: 56, label: "T₁ = 673 K" }],
                  curves: [
                    { points: [[14, 2], [28, 2]], tone: "good", arrow: true, draw: true, label: "0→1 isobare" },
                    { points: D.isoPts(56, 28, 14), tone: "hot", arrow: true, draw: true, label: "1→2 isotherme" },
                    { points: [[14, 4], [14, 2]], tone: "cold", arrow: true, draw: true, label: "2→0 isochore" }
                  ],
                  points: [
                    { v: 14, p: 2, label: "0", active: true, dx: -18, dy: 8 },
                    { v: 28, p: 2, label: "1", done: true, dx: 8, dy: 8 },
                    { v: 14, p: 4, label: "2", done: true, dx: -18, dy: -8 }
                  ]
                }
              }
            },
            {
              short: "Températures",
              chapter: "solution",
              title: "L'isotherme se fait à T₁ = 2T₀",
              body: [
                "À l'état 0 : <code>T₀ = P₀V₀/(nR) = 2×10⁵ × 0,014 / 8,32 ≈ 336,5 K</code>.",
                "La détente isobare double V donc double T (Gay-Lussac) : <code>T₁ = 673,1 K</code>. L'isotherme 1→2 se fait à cette température."
              ],
              formula: { label: "Pression max", eq: "P₂ = nRT₁/V₀ = 2P₀ = 4×10⁵ Pa" },
              metrics: { t: ["673 K", "good"], p: ["4×10⁵ Pa", "good"], w: ["—", ""] },
              scene: {
                kind: "board",
                title: "États du cycle",
                badge: "Étape 2",
                rows: [
                  { head: "État 0" },
                  { t: "T₀ = P₀V₀/(nR) = 336,5 K", size: 13 },
                  { gap: 4, head: "État 1 (isobare : V ×2 ⇒ T ×2)" },
                  { t: "T₁ = 673,1 K", size: 13, tone: "hot" },
                  { gap: 4, head: "État 2 (isotherme à T₁, V₀)" },
                  { t: "P₂ = nRT₁/V₀ = 2P₀ = 4×10⁵ Pa", size: 13, tone: "cold" }
                ],
                note: "La pression maximale est atteinte en 2, juste avant le retour isochore."
              }
            },
            {
              short: "W et Q",
              chapter: "solution",
              title: "Bilan détaillé des trois transformations",
              body: [
                "On utilise <code>C_V = R/(γ−1) = 20,8 J/mol·K</code> et <code>C_P = γC_V = 29,12 J/mol·K</code>.",
                " Convention : W = −∫P dV (positif si le système reçoit du travail) et ΔU = W + Q."
              ],
              formula: { label: "Isobare 0→1", eq: "W₀₁ = −P₀ΔV = −2800 J · Q₀₁ = C_P ΔT = +9800 J" },
              metrics: { t: ["673 K", "good"], p: ["4 bar", "good"], w: ["+1082 J", "warn"] },
              scene: {
                kind: "board",
                title: "Travaux et chaleurs (en J)",
                badge: "Étape 3",
                rows: [
                  { head: "0→1 isobare  (ΔT = +336,5 K)" },
                  { t: "W₀₁ = −P₀(V₁−V₀) = −2800", size: 12.5, tone: "hot" },
                  { t: "ΔU₀₁ = C_V ΔT = +7000  ⇒  Q₀₁ = ΔU−W = +9800", size: 11.5 },
                  { gap: 3, head: "1→2 isotherme  (ΔU = 0)" },
                  { t: "W₁₂ = −nRT₁ ln(V₂/V₁) = +3882", size: 12, tone: "cold" },
                  { t: "Q₁₂ = −W₁₂ = −3882", size: 12.5 },
                  { gap: 3, head: "2→0 isochore  (W = 0)" },
                  { t: "ΔU₂₀ = C_V(−336,5) = −7000  ⇒  Q₂₀ = −7000", size: 11.5, tone: "work" }
                ],
                note: "ΔU = C_V ΔT reste valable pour un gaz parfait, quelle que soit la transformation."
              }
            },
            {
              short: "Bilan cycle",
              chapter: "recap",
              title: "ΔU = 0 sur le cycle, donc W + Q = 0",
              body: [
                "Le système revient à son état initial : l'énergie interne est une fonction d'état, donc <code>ΔU_cycle = 0</code>.",
                "Bilan : <code>W = −2800 + 3882 + 0 = +1082 J</code> et <code>Q = 9800 − 3882 − 7000 = −1082 J</code>."
              ],
              formula: { label: "Vérification", eq: "ΔU = W + Q = 1082 − 1082 = 0 ✓" },
              callout: { kind: "info", title: "Lecture", text: "Le gaz reçoit 1082 J de travail net et rejette autant de chaleur : ce cycle consomme du travail (sens antihoraire)." },
              metrics: { t: ["673 K", "good"], p: ["4 bar", "good"], w: ["+1082 J", "good"] },
              scene: {
                kind: "pv",
                title: "Aire du cycle = |W_net|",
                badge: "ΔU = 0",
                pv: {
                  vMin: 9, vMax: 32, pMin: 0, pMax: 5,
                  isotherms: [{ k: 56, label: "T₁" }],
                  areas: [{ points: D.isoPts(56, 14, 28), fill: "rgba(124,99,208,0.22)", label: "|W_net| = 1082 J", lx: 2, ly: 2.4, labelColor: "var(--work)" }],
                  curves: [
                    { points: [[14, 2], [28, 2]], tone: "good", arrow: true },
                    { points: D.isoPts(56, 28, 14), tone: "hot", arrow: true, cur: true },
                    { points: [[14, 4], [14, 2]], tone: "cold", arrow: true }
                  ],
                  points: [
                    { v: 14, p: 2, label: "0" }, { v: 28, p: 2, label: "1" }, { v: 14, p: 4, label: "2" }
                  ]
                }
              }
            }
          ],
          lab: {
            title: "Simulateur du cycle",
            hint: "Change P₀, V₀ et γ : les 3 branches et tous les bilans se recalculent (n = 1 mol).",
            models: [{ id: "cycle", label: "Cycle 0→1→2→0" }],
            inputs: [
              { k: "P", label: "P₀ (bar)", min: 0.5, max: 10, step: 0.5, value: 2 },
              { k: "V", label: "V₀ (L)", min: 5, max: 40, step: 1, value: 14 },
              { k: "g", label: "γ", min: 1.1, max: 1.67, step: 0.01, value: 1.4 }
            ],
            run: function (v) {
              var R = 8.32, n = 1;
              var P0 = v.P * 1e5, V0 = v.V * 1e-3, T0 = P0 * V0 / R, T1 = 2 * T0;
              var Cv = R / (v.g - 1), Cp = v.g * Cv;
              var W01 = -P0 * V0, Q01 = Cv * (T1 - T0) - W01;
              var W12 = R * T1 * Math.log(2), Q12 = -W12;
              var Q20 = Cv * (T0 - T1), Wtot = W01 + W12, Qtot = Q01 + Q12 + Q20;
              return {
                verdict: "ΔU cycle = W + Q = " + (Wtot + Qtot).toFixed(1) + " J  (≈ 0 ✓)",
                level: "good",
                metrics: {
                  t: [T1.toFixed(0) + " K", "hot"],
                  p: [(2 * v.P).toFixed(1) + " bar", "cold"],
                  w: [Wtot.toFixed(0) + " J", "work"]
                },
                rows: [
                  ["T₀ / T₁ (K)", T0.toFixed(1) + " / " + T1.toFixed(1)],
                  ["W₀₁ / Q₀₁ (J)", W01.toFixed(0) + " / " + Q01.toFixed(0)],
                  ["W₁₂ / Q₁₂ (J)", W12.toFixed(0) + " / " + Q12.toFixed(0)],
                  ["W₂₀ / Q₂₀ (J)", "0 / " + Q20.toFixed(0)],
                  ["W cycle (J)", Wtot.toFixed(0)],
                  ["Q cycle (J)", Qtot.toFixed(0)]
                ]
              };
            }
          }
        },

        /* -------- Exercice 3 : deux chemins -------- */
        {
          id: "td2-ex3",
          title: "Ex. 3 — Deux chemins entre A et B",
          subtitle: "n = 0,5 mol : comparer le chemin isochore + isotherme (ACB) au chemin isotherme + isochore (ADB).",
          tags: ["TD 2 · Exercice 3", "Corrigé animé"],
          td: { num: 2, ex: 3 },
          statement: [
            "<p>n = 0,5 mol · V_A = 5 L · T_A = 287 K · V_B = 20 L · T_B = 350 K · γ = 1,4 · R = 8,32 J/mol·K.</p>",
            "<p>Chemin 1 : chauffage isochore A→C (T_C = 350 K) puis détente isotherme C→B.</p>",
            "<p>Chemin 2 : détente isotherme A→D (V_D = V_B) puis chauffage isochore D→B.</p>",
            "<p>Calculer W, Q et ΔU pour chaque chemin, comparer et conclure.</p>"
          ],
          metrics: [
            { k: "du", label: "ΔU", icon: "zap" },
            { k: "w", label: "W", icon: "activity" },
            { k: "q", label: "Q", icon: "flame" }
          ],
          goals: [
            { step: 1, text: "Placer A, B, C, D dans (P,V)" },
            { step: 2, text: "Calculer W et Q sur ACB" },
            { step: 3, text: "Calculer W et Q sur ADB" },
            { step: 4, text: "Conclure : ΔU même, W et Q différents" }
          ],
          steps: [
            {
              short: "Les 4 états",
              chapter: "setup",
              title: "Deux isothermes, deux isochores",
              body: [
                "Les isothermes passent par A (287 K) et par C,B (350 K). Les isochores sont les verticales V = 5 L et V = 20 L.",
                "Le chemin ACB passe par le haut (isotherme chaude), le chemin ADB passe par le bas (isotherme froide)."
              ],
              formula: { label: "Positions", eq: "A(5 L, 287 K) · C(5 L, 350 K) · D(20 L, 287 K) · B(20 L, 350 K)" },
              metrics: { du: ["À calculer", "warn"], w: ["—", ""], q: ["—", ""] },
              scene: {
                kind: "pv",
                title: "Les deux chemins dans (P, V)",
                badge: "2 chemins",
                pv: {
                  vMin: 2, vMax: 24, pMin: 0, pMax: 4,
                  isotherms: [{ k: 11.94, label: "287 K" }, { k: 14.56, label: "350 K" }],
                  curves: [
                    { points: [[5, 2.39], [5, 2.91]], tone: "good", arrow: true, draw: true, label: "A→C" },
                    { points: D.isoPts(14.56, 5, 20), tone: "good", arrow: true, draw: true, label: "C→B" },
                    { points: D.isoPts(11.94, 5, 20), tone: "cold", arrow: true, dashed: true, label: "A→D" },
                    { points: [[20, 0.60], [20, 0.73]], tone: "cold", arrow: true, dashed: true, label: "D→B" }
                  ],
                  points: [
                    { v: 5, p: 2.39, label: "A", active: true, dx: -18, dy: -6 },
                    { v: 5, p: 2.91, label: "C", dx: -18, dy: -6 },
                    { v: 20, p: 0.60, label: "D", dx: 8, dy: 10 },
                    { v: 20, p: 0.73, label: "B", done: true, dx: 8, dy: -6 }
                  ]
                }
              }
            },
            {
              short: "Chemin ACB",
              chapter: "solution",
              title: "ACB : isochore puis isotherme chaude",
              body: [
                "A→C à V constant : <code>W = 0</code> et <code>ΔU = nC_VΔT = 655,2 J</code>, donc <code>Q = 655,2 J</code>.",
                "C→B à 350 K : <code>ΔU = 0</code>, <code>W = −nRT ln(20/5) = −2018 J</code> et <code>Q = +2018 J</code>."
              ],
              formula: { label: "Bilan ACB", eq: "W = −2018 J · Q = +2674 J · ΔU = +655 J" },
              metrics: { du: ["+655 J", "good"], w: ["−2018 J", "hot"], q: ["+2674 J", "good"] },
              scene: {
                kind: "board",
                title: "Chemin 1 : A → C → B",
                badge: "ACB",
                rows: [
                  { head: "A→C (V cst, 287 → 350 K)" },
                  { t: "W_AC = 0", size: 13 },
                  { t: "ΔU_AC = nC_V(350−287) = +655,2 J", size: 12 },
                  { t: "Q_AC = +655,2 J", size: 13, tone: "hot" },
                  { gap: 5, head: "C→B (T = 350 K, V ×4)" },
                  { t: "ΔU_CB = 0", size: 13 },
                  { t: "W_CB = −nRT_B ln 4 = −2018,4 J", size: 12.5, tone: "cold" },
                  { t: "Q_CB = −W_CB = +2018,4 J", size: 12.5 }
                ],
                note: "C_V = R/(γ−1) = 20,8 J/mol·K."
              }
            },
            {
              short: "Chemin ADB",
              chapter: "solution",
              title: "ADB : isotherme froide puis isochore",
              body: [
                "A→D à 287 K : <code>ΔU = 0</code>, <code>W = −nRT_A ln(20/5) = −1655 J</code> et <code>Q = +1655 J</code>.",
                "D→B à V constant : <code>W = 0</code>, <code>ΔU = 655,2 J</code> et <code>Q = 655,2 J</code>."
              ],
              formula: { label: "Bilan ADB", eq: "W = −1655 J · Q = +2310 J · ΔU = +655 J" },
              metrics: { du: ["+655 J", "good"], w: ["−1655 J", "cold"], q: ["+2310 J", "good"] },
              scene: {
                kind: "board",
                title: "Chemin 2 : A → D → B",
                badge: "ADB",
                badgeFill: "var(--blue-soft)",
                rows: [
                  { head: "A→D (T = 287 K, V ×4)" },
                  { t: "ΔU_AD = 0", size: 13 },
                  { t: "W_AD = −nRT_A ln 4 = −1655,1 J", size: 12.5, tone: "cold" },
                  { t: "Q_AD = +1655,1 J", size: 13 },
                  { gap: 5, head: "D→B (V cst, 287 → 350 K)" },
                  { t: "W_DB = 0", size: 13 },
                  { t: "ΔU_DB = +655,2 J  ⇒  Q_DB = +655,2 J", size: 12.5 }
                ],
                note: "Même variation de température que AC : même ΔU sur le segment isochore."
              }
            },
            {
              short: "Comparaison",
              chapter: "recap",
              title: "ΔU identique, W et Q différents",
              body: [
                "Les deux chemins relient les mêmes états A et B : <code>ΔU = +655,2 J</code> dans les deux cas. L'énergie interne est une <strong>fonction d'état</strong>.",
                "En revanche <code>|W_ACB| &gt; |W_ADB|</code> car l'aire sous l'isotherme chaude est plus grande. W et Q dépendent du <strong>chemin</strong>."
              ],
              formula: { label: "Conclusion", eq: "W₁ + Q₁ = W₂ + Q₂ = ΔU = +655,2 J" },
              callout: { kind: "info", title: "Notation", text: "dU, dH, dS s'écrivent avec un d droit (différentielles exactes) ; δW et δQ avec un delta (échanges dépendant du chemin)." },
              metrics: { du: ["+655 J (même)", "good"], w: ["−2018 vs −1655", "warn"], q: ["+2674 vs +2310", "good"] },
              scene: {
                kind: "pv",
                title: "Aire = |W| : l'isotherme chaude est au-dessus",
                badge: "Fonction d'état",
                pv: {
                  vMin: 2, vMax: 24, pMin: 0, pMax: 4,
                  isotherms: [{ k: 11.94, label: "287 K" }, { k: 14.56, label: "350 K" }],
                  areas: [
                    { points: D.isoPts(14.56, 5, 20), fill: "rgba(47,138,67,0.22)", label: "|W_ACB|", lx: 12, ly: 1.6, labelColor: "var(--good)" },
                    { points: D.isoPts(11.94, 5, 20), fill: "rgba(47,134,206,0.18)", label: "|W_ADB|", lx: 16, ly: 0.35, labelColor: "var(--cold)" }
                  ],
                  curves: [
                    { points: [[5, 2.39], [5, 2.91]], tone: "good", arrow: true },
                    { points: D.isoPts(14.56, 5, 20), tone: "good", arrow: true, cur: true },
                    { points: D.isoPts(11.94, 5, 20), tone: "cold", arrow: true }
                  ],
                  points: [
                    { v: 5, p: 2.39, label: "A" }, { v: 5, p: 2.91, label: "C" },
                    { v: 20, p: 0.60, label: "D" }, { v: 20, p: 0.73, label: "B" }
                  ]
                }
              }
            }
          ],
          lab: {
            title: "Comparateur de chemins",
            hint: "Change les températures et le rapport V_B/V_A : W et Q suivent, ΔU reste le même.",
            inputs: [
              { k: "TA", label: "T_A (K)", min: 200, max: 400, step: 5, value: 287 },
              { k: "TB", label: "T_B (K)", min: 250, max: 600, step: 5, value: 350 },
              { k: "r", label: "V_B / V_A", min: 1.5, max: 8, step: 0.5, value: 4 }
            ],
            run: function (v) {
              var R = 8.32, n = 0.5, Cv = R / 0.4;
              var du = n * Cv * (v.TB - v.TA);
              var w1 = -n * R * v.TB * Math.log(v.r), w2 = -n * R * v.TA * Math.log(v.r);
              return {
                verdict: "ΔU identique sur les deux chemins : " + du.toFixed(0) + " J",
                level: "good",
                metrics: {
                  du: [du.toFixed(0) + " J", "good"],
                  w: [w1.toFixed(0) + " / " + w2.toFixed(0), "warn"],
                  q: [(du - w1).toFixed(0) + " / " + (du - w2).toFixed(0), "good"]
                },
                rows: [
                  ["ΔU (les 2 chemins)", du.toFixed(1) + " J"],
                  ["W_ACB / W_ADB", w1.toFixed(1) + " / " + w2.toFixed(1) + " J"],
                  ["Q_ACB / Q_ADB", (du - w1).toFixed(1) + " / " + (du - w2).toFixed(1) + " J"],
                  ["|W_ACB| − |W_ADB|", (Math.abs(w1) - Math.abs(w2)).toFixed(1) + " J"]
                ]
              };
            }
          }
        },

        /* -------- Exercice 4 : cylindre adiabatique -------- */
        {
          id: "td2-ex4",
          title: "Ex. 4 — Piston adiabatique puis retour isobare",
          subtitle: "Cylindre isolé, masses ajoutées progressivement, puis échange thermique avec T₀ = 300 K.",
          tags: ["TD 2 · Exercice 4", "Corrigé animé"],
          td: { num: 2, ex: 4 },
          statement: [
            "<p>V₁ = 12,5×10⁻² m³ · P₁ = 2,5×10⁵ Pa · T₁ = 300 K · γ = 7/5 · R = 8,32 J/mol·K.</p>",
            "<p>1. On ajoute de petites masses jusqu'à P₂ = 7,5×10⁵ Pa (cylindre isolé). Nature de la transformation ? Calculer V₂, T₂, ΔU et W (sans calcul direct du travail).</p>",
            "<p>2. Le cylindre n'est plus isolé, T_ext = T₀ = 300 K, P₃ = P₂. Nature ? T₃, V₃, ΔU ?</p>"
          ],
          metrics: [
            { k: "nat", label: "Transformation", icon: "zap" },
            { k: "v2", label: "V₂", icon: "activity" },
            { k: "du", label: "ΔU", icon: "gauge" }
          ],
          goals: [
            { step: 1, text: "Reconnaître la compression adiabatique réversible" },
            { step: 2, text: "Loi PV^γ = cte pour V₂ et T₂" },
            { step: 3, text: "ΔU = W car Q = 0" },
            { step: 4, text: "Retour isobare à T₀ = 300 K" }
          ],
          steps: [
            {
              short: "Nature 1→2",
              chapter: "setup",
              title: "Petites masses + paroi isolante = adiabatique réversible",
              body: [
                "Les masses sont ajoutées <strong>une à une, très petites</strong> : la pression extérieure reste à chaque instant très proche de celle du gaz, donc la transformation est <strong>quasi-statique</strong> (réversible mécaniquement).",
                "La paroi est isolante : <code>Q = 0</code>. C'est donc une <strong>compression adiabatique réversible</strong>, régie par <code>PV^γ = cte</code>."
              ],
              formula: { label: "Loi de Laplace", eq: "P₁V₁^γ = P₂V₂^γ   et   TV^(γ−1) = cte" },
              metrics: { nat: ["Adiabatique rév.", "good"], v2: ["À calculer", "warn"], du: ["W", ""] },
              scene: {
                kind: "piston",
                title: "Compression par ajout de masses",
                badge: "Q = 0",
                piston: { level: 0.3, temp: "hot", weights: 6, workDir: "down", heat: "adiabat", caption: "P₁ = 2,5 bar → P₂ = 7,5 bar" }
              }
            },
            {
              short: "V₂ et T₂",
              chapter: "solution",
              title: "V₂ ≈ 5,70×10⁻² m³ et T₂ ≈ 411 K",
              body: [
                "Avec <code>P₂/P₁ = 3</code> : <code>V₂ = V₁(P₁/P₂)^(1/γ) = 0,125 × 3^(−1/1,4)</code>.",
                "Pour la température : <code>T₂ = T₁(P₂/P₁)^((γ−1)/γ) = 300 × 3^(2/7) ≈ 410,6 K</code>."
              ],
              formula: { label: "Résultats", eq: "V₂ = 5,70×10⁻² m³ · T₂ = 410,6 K" },
              metrics: { nat: ["Adiabatique rév.", "good"], v2: ["5,70×10⁻² m³", "good"], du: ["W", ""] },
              scene: {
                kind: "pv-piston",
                title: "1 → 2 : adiabatic compression",
                badge: "PV^γ",
                pvTitle: "Diagramme (P, V)",
                pistonTitle: "Cylindre isolé",
                pv: {
                  vMin: 40, vMax: 130, pMin: 0, pMax: 9,
                  curves: [{ points: D.adiPts(2.5 * Math.pow(125, 1.4), 1.4, 125, 57), tone: "hot", arrow: true, draw: true, label: "1→2 adiabatique" }],
                  points: [
                    { v: 125, p: 2.5, label: "1", active: true, dx: -18, dy: -6 },
                    { v: 57, p: 7.5, label: "2", done: true, dx: -18, dy: -6 }
                  ]
                },
                piston: { level: 0.3, temp: "hot", weights: 6, workDir: "down", heat: "adiabat", caption: "V : 125 L → 57 L" }
              }
            },
            {
              short: "W et ΔU",
              chapter: "solution",
              title: "Pas besoin d'intégrer : ΔU suffit",
              body: [
                "Comme <code>Q = 0</code>, le premier principe donne directement <code>ΔU = W</code> (le travail reçu par le gaz).",
                "Pour un gaz parfait <code>ΔU = nC_V(T₂−T₁)</code> avec <code>n = P₁V₁/(RT₁) ≈ 12,52 mol</code> et <code>C_V = R/(γ−1) = 20,8 J/mol·K</code>."
              ],
              formula: { label: "Bilan", eq: "ΔU = W = nC_V(T₂−T₁) ≈ +28,8 kJ" },
              metrics: { nat: ["Adiabatique rév.", "good"], v2: ["5,70×10⁻² m³", "good"], du: ["+28,8 kJ", "good"] },
              scene: {
                kind: "board",
                title: "Travail et énergie interne",
                badge: "Étape 3",
                rows: [
                  { t: "n = P₁V₁/(RT₁) = 12,52 mol", size: 12.5 },
                  { t: "C_V = R/(γ−1) = 20,8 J/mol·K", size: 12.5 },
                  { t: "ΔU = nC_V(T₂−T₁) = +28 808 J", size: 12.5, tone: "hot" },
                  { t: "Q = 0  ⇒  W = ΔU = +28 808 J", size: 13, tone: "good", bold: true }
                ],
                note: "Contrôle : W = (P₂V₂ − P₁V₁)/(γ−1) donne le même résultat."
              }
            },
            {
              short: "2→3 isobare",
              chapter: "recap",
              title: "Retour à T₀ sous pression constante",
              body: [
                "Le cylindre n'est plus isolé : le gaz est en contact avec un réservoir à 300 K. Le piston est libre, donc la pression reste <code>P₃ = P₂</code> : c'est un <strong>refroidissement isobare</strong>.",
                "L'état final étant à l'équilibre thermique avec le milieu, <code>T₃ = 300 K</code>."
              ],
              formula: { label: "Résultats", eq: "T₃ = 300 K · V₃ = nRT₃/P₂ = 4,17×10⁻² m³ · ΔU₂₃ = −28,8 kJ" },
              metrics: { nat: ["Isobare", "good"], v2: ["4,17×10⁻² m³", "good"], du: ["−28,8 kJ", "good"] },
              scene: {
                kind: "pv-piston",
                title: "2 → 3 : refroidissement isobare",
                badge: "P = cte",
                pvTitle: "Diagramme (P, V)",
                pistonTitle: "Cylindre diatherme",
                pv: {
                  vMin: 35, vMax: 130, pMin: 0, pMax: 9,
                  curves: [
                    { points: D.adiPts(2.5 * Math.pow(125, 1.4), 1.4, 125, 57), tone: "muted", dashed: true, label: "1→2" },
                    { points: [[57, 7.5], [41.7, 7.5]], tone: "cold", arrow: true, draw: true, label: "2→3 isobare" }
                  ],
                  points: [
                    { v: 57, p: 7.5, label: "2", active: true },
                    { v: 41.7, p: 7.5, label: "3", done: true }
                  ]
                },
                piston: { level: 0.22, temp: "cold", weights: 6, workDir: "up", heat: "out", caption: "T : 411 K → 300 K" }
              }
            }
          ],
          lab: {
            title: "Simulateur du cylindre",
            hint: "Change les pressions et le volume initial : V₂, T₂ et les énergies suivent.",
            inputs: [
              { k: "P1", label: "P₁ (bar)", min: 0.5, max: 6, step: 0.5, value: 2.5 },
              { k: "P2", label: "P₂ (bar)", min: 2, max: 15, step: 0.5, value: 7.5 },
              { k: "V1", label: "V₁ (L)", min: 50, max: 250, step: 5, value: 125 },
              { k: "T1", label: "T₁ (K)", min: 200, max: 600, step: 10, value: 300 }
            ],
            run: function (v) {
              var R = 8.32, g = 1.4, Cv = R / (g - 1);
              if (v.P2 <= v.P1) v.P2 = v.P1 + 0.5;
              var ratio = v.P2 / v.P1;
              var V2 = v.V1 * Math.pow(v.P1 / v.P2, 1 / g);
              var T2 = v.T1 * Math.pow(ratio, (g - 1) / g);
              var n = v.P1 * 1e5 * v.V1 * 1e-3 / (R * v.T1);
              var dU = n * Cv * (T2 - v.T1);
              var V3 = n * R * 300 / (v.P2 * 1e5) * 1000;
              return {
                verdict: "Adiabatique : Q = 0 ⇒ W = ΔU = " + dU.toFixed(0) + " J",
                level: "good",
                metrics: {
                  nat: ["PV^γ = cte", "good"],
                  v2: [(V2 / 1000).toExponential(2) + " m³", "hot"],
                  du: [dU.toFixed(0) + " J", "good"]
                },
                rows: [
                  ["n (mol)", n.toFixed(2)],
                  ["V₂ (L)", V2.toFixed(2)],
                  ["T₂ (K)", T2.toFixed(1)],
                  ["W = ΔU₁₂ (J)", dU.toFixed(0)],
                  ["T₃ (K)", "300"],
                  ["V₃ (L)", V3.toFixed(2)],
                  ["ΔU₂₃ (J)", (-dU).toFixed(0)]
                ]
              };
            }
          }
        },

        /* -------- Exercice 5 : glace -------- */
        {
          id: "td2-ex5",
          title: "Ex. 5 — Fondre 5 kg de glace",
          subtitle: "Chaleur latente et chaleurs massiques : trois étapes à additionner, de −18 °C à 40 °C.",
          tags: ["TD 2 · Exercice 5", "Corrigé animé"],
          td: { num: 2, ex: 5 },
          statement: [
            "<p>5 litres d'eau chaude à 40 °C à préparer à partir de 5 kg de glace à −18 °C. c_eau = 4180 J/kg·°C, c_glace = 2100 J/kg·°C, L_f = 335 kJ/kg.</p>",
            "<p>1. D'où vient la chaleur ? 2. Nom du changement d'état ? 3. Calculer Q₁, Q₂, Q₃ et dire quelle étape demande le plus de chaleur.</p>"
          ],
          metrics: [
            { k: "q1", label: "Q₁ glace", icon: "thermometer" },
            { k: "q2", label: "Q₂ fusion", icon: "flame" },
            { k: "q3", label: "Q₃ eau", icon: "activity" }
          ],
          goals: [
            { step: 1, text: "Identifier la source de chaleur (réchaud à gaz)" },
            { step: 2, text: "Q₁ = m c_glace ΔT" },
            { step: 3, text: "Q₂ = m L_f puis Q₃ = m c_eau ΔT" }
          ],
          steps: [
            {
              short: "Le principe",
              chapter: "setup",
              title: "La chaleur vient du réchaud à gaz",
              body: [
                "Le réchaud brûle du gaz : l'énergie chimique est transformée en chaleur transmise à la bouilloire puis à la glace.",
                "Le changement d'état observé est la <strong>fusion</strong> (passage solide → liquide), à température constante 0 °C."
              ],
              formula: { label: "Bilan", eq: "Q_tot = Q₁ + Q₂ + Q₃" },
              metrics: { q1: ["À calculer", "warn"], q2: ["À calculer", "warn"], q3: ["À calculer", "warn"] },
              scene: {
                kind: "board",
                title: "Les trois étapes du chauffage",
                badge: "Fusion",
                rows: [
                  { head: "Étape 1 — glace −18 °C → 0 °C" },
                  { t: "Q₁ = m·c_glace·(0 − (−18)) = 5·2100·18", size: 12.5 },
                  { head: "Étape 2 — fusion à 0 °C" },
                  { t: "Q₂ = m·L_f = 5·335 000", size: 12.5, tone: "hot" },
                  { head: "Étape 3 — eau 0 °C → 40 °C" },
                  { t: "Q₃ = m·c_eau·40 = 5·4180·40", size: 12.5 }
                ],
                note: "Pendant la fusion, T reste à 0 °C : toute la chaleur sert à changer l'état."
              }
            },
            {
              short: "Calculs",
              chapter: "solution",
              title: "189 kJ + 1675 kJ + 836 kJ",
              body: [
                "La fusion domine très largement : <code>Q₂ = 1675 kJ</code> est près de 8 fois Q₁ et 2 fois Q₃.",
                "Au total il faut fournir <code>2700 kJ</code> pour obtenir 5 L d'eau à 40 °C."
              ],
              formula: { label: "Résultats", eq: "Q₁ = 189 kJ · Q₂ = 1675 kJ · Q₃ = 836 kJ" },
              metrics: { q1: ["189 kJ", "good"], q2: ["1675 kJ", "hot"], q3: ["836 kJ", "good"] },
              scene: {
                kind: "board",
                title: "Résultats numériques",
                badge: "Total 2700 kJ",
                rows: [
                  { t: "Q₁ = 5 × 2100 × 18 = 189 000 J = 189 kJ", size: 12.5, tone: "cold" },
                  { t: "Q₂ = 5 × 335 000 = 1 675 000 J = 1675 kJ", size: 12.5, tone: "hot", bold: true },
                  { t: "Q₃ = 5 × 4180 × 40 = 836 000 J = 836 kJ", size: 12.5 },
                  { gap: 6, t: "Q_tot = 2 700 000 J = 2700 kJ", size: 14, tone: "good", bold: true }
                ],
                note: "L'étape qui consomme le plus de chaleur est la fusion (Q₂)."
              }
            },
            {
              short: "Bilan",
              chapter: "recap",
              title: "La fusion est l'étape la plus coûteuse",
              body: [
                "Comparer les trois chaleurs : <code>Q₂ &gt; Q₃ &gt; Q₁</code>. C'est typique : changer d'état demande beaucoup plus d'énergie que changer de température.",
                "La chaleur latente de fusion de l'eau (335 kJ/kg) est grande à cause des liaisons hydrogène du réseau de glace."
              ],
              formula: { label: "Classement", eq: "1675 kJ  >  836 kJ  >  189 kJ" },
              callout: { kind: "tip", title: "Astuce examen", text: "Ne jamais utiliser c·ΔT pendant un changement d'état : utiliser Q = m·L et garder T constante." },
              metrics: { q1: ["189 kJ", "good"], q2: ["1675 kJ (max)", "good"], q3: ["836 kJ", "good"] },
              scene: {
                kind: "board",
                title: "Comparaison des trois apports",
                badge: "Q₂ max",
                rows: [
                  { t: "Q₁ = 189 kJ   (réchauffage glace)", size: 13, tone: "cold" },
                  { t: "Q₂ = 1675 kJ  (fusion)  ← LE PLUS GRAND", size: 13, tone: "hot", bold: true },
                  { t: "Q₃ = 836 kJ   (réchauffage eau)", size: 13 },
                  { gap: 6, t: "Q₂ / Q₁ ≈ 8,9    ·    Q₂ / Q₃ ≈ 2,0", size: 12.5, tone: "muted" }
                ],
                note: "2,7 MJ au total — pense à le convertir en kWh si on te le demande (0,75 kWh)."
              }
            }
          ],
          lab: {
            title: "Calculateur de chaleur latente",
            hint: "Change la masse et les températures : les trois Q et le total se recalculent.",
            inputs: [
              { k: "m", label: "m (kg)", min: 0.2, max: 10, step: 0.2, value: 5 },
              { k: "ti", label: "T glace (°C)", min: -40, max: 0, step: 1, value: -18 },
              { k: "tf", label: "T eau finale (°C)", min: 1, max: 100, step: 1, value: 40 }
            ],
            run: function (v) {
              var m = v.m, Q1 = m * 2100 * (0 - v.ti), Q2 = m * 335000, Q3 = m * 4180 * v.tf;
              var best = Q2 >= Q1 && Q2 >= Q3 ? "fusion" : (Q3 >= Q1 ? "réchauffage eau" : "réchauffage glace");
              return {
                verdict: "Étape la plus coûteuse : " + best,
                level: "good",
                metrics: {
                  q1: [(Q1 / 1000).toFixed(0) + " kJ", "cold"],
                  q2: [(Q2 / 1000).toFixed(0) + " kJ", "hot"],
                  q3: [(Q3 / 1000).toFixed(0) + " kJ", "good"]
                },
                rows: [
                  ["Q₁ (kJ)", (Q1 / 1000).toFixed(1)],
                  ["Q₂ (kJ)", (Q2 / 1000).toFixed(1)],
                  ["Q₃ (kJ)", (Q3 / 1000).toFixed(1)],
                  ["Q total (kJ / kWh)", ((Q1 + Q2 + Q3) / 1000).toFixed(0) + " / " + ((Q1 + Q2 + Q3) / 3.6e6).toFixed(3)]
                ]
              };
            }
          }
        }
      ]
    },

    /* ============================================================ TD 3 */
    {
      id: "td3",
      num: "TD 3",
      title: "Calorimétrie",
      color: "mint",
      td: 3,
      pdf: "../02-td/prof/TD-03-coefficients-calorimetriques.pdf",
      lessons: [
        /* -------- Exercice 1 -------- */
        {
          id: "td3-ex1",
          title: "Ex. 1 — Coefficients ℓ et h",
          subtitle: "Exprimer ℓ et h en fonction de c_P − c_V et des dérivées partielles de T(P,V), puis cas du gaz parfait.",
          tags: ["TD 3 · Exercice 1", "Corrigé animé"],
          td: { num: 3, ex: 1 },
          statement: [
            "<p>δQ = c_V dT + ℓ dV = c_P dT + h dP (transformation réversible élémentaire).</p>",
            "<p>1. À P cte puis à V cte, trouver ℓ et h en fonction de c_P − c_V et des dérivées de T(P,V).<br>2. Retrouver ℓ et h pour le gaz parfait (c_P − c_V = nR).<br>3. En (T,V), δQ est-elle une différentielle totale exacte ? Et δQ/T ?</p>"
          ],
          metrics: [
            { k: "l", label: "ℓ", icon: "activity" },
            { k: "h", label: "h", icon: "gauge" },
            { k: "dte", label: "Exactitude", icon: "check" }
          ],
          goals: [
            { step: 1, text: "Écrire dT en fonction de dP et dV" },
            { step: 2, text: "Identifier ℓ et h par identification" },
            { step: 3, text: "Gaz parfait : ℓ = P, h = −V" },
            { step: 4, text: "δQ non exacte, δQ/T exacte" }
          ],
          steps: [
            {
              short: "Méthode",
              chapter: "technique",
              title: "Développer dT pour identifier les coefficients",
              body: [
                "T est une fonction d'état de P et V : <code>dT = (∂T/∂P)_V dP + (∂T/∂V)_P dV</code>.",
                "On substitue cette expression dans <code>δQ = c_V dT + ℓ dV</code> puis on identifie terme à terme avec la forme en c_P."
              ],
              formula: { label: "Différentielle totale de T", eq: "dT = (∂T/∂P)_V dP + (∂T/∂V)_P dV" },
              metrics: { l: ["À trouver", "warn"], h: ["À trouver", "warn"], dte: ["À tester", "warn"] },
              scene: {
                kind: "board",
                title: "Deux écritures d'une même chaleur",
                badge: "Question 1",
                rows: [
                  { t: "δQ = c_V dT + ℓ dV", size: 14, tone: "hot" },
                  { t: "δQ = c_P dT + h dP", size: 14, tone: "cold" },
                  { gap: 6, t: "dT = (∂T/∂P)_V dP + (∂T/∂V)_P dV", size: 12.5 },
                  { gap: 6, head: "Identification" },
                  { t: "ℓ = (c_P − c_V)(∂T/∂V)_P", size: 13, tone: "good" },
                  { t: "h = (c_V − c_P)(∂T/∂P)_V = −nR(∂T/∂P)_V", size: 12, tone: "good" }
                ]
              }
            },
            {
              short: "Gaz parfait",
              chapter: "solution",
              title: "Pour un gaz parfait, ℓ = P et h = −V",
              body: [
                "Avec <code>PV = nRT</code> : <code>(∂T/∂V)_P = P/(nR)</code> et <code>(∂T/∂P)_V = V/(nR)</code>.",
                "Donc <code>ℓ = nR·P/(nR) = P</code> et <code>h = −nR·V/(nR) = −V</code>. On retrouve les formules connues."
              ],
              formula: { label: "Deux formes", eq: "δQ = c_V dT + P dV = c_P dT − V dP" },
              metrics: { l: ["P", "good"], h: ["−V", "good"], dte: ["À tester", "warn"] },
              scene: {
                kind: "board",
                title: "Cas du gaz parfait",
                badge: "Question 2",
                rows: [
                  { t: "(∂T/∂V)_P = P/(nR)    (∂T/∂P)_V = V/(nR)", size: 12 },
                  { t: "ℓ = (c_P − c_V)·P/(nR) = P", size: 13, tone: "hot" },
                  { t: "h = −(c_P − c_V)·V/(nR) = −V", size: 13, tone: "cold" },
                  { gap: 8, t: "δQ = c_V dT + P dV = c_P dT − V dP", size: 13, tone: "good", bold: true }
                ]
              }
            },
            {
              short: "Exactitude",
              chapter: "recap",
              title: "δQ n'est pas exacte, mais δQ/T l'est",
              body: [
                "En variables (T,V) pour un gaz parfait : <code>δQ = c_V dT + (nRT/V)dV</code>. La dérivée croisée donne <code>∂c_V/∂V = 0</code> d'un côté et <code>∂(nRT/V)/∂T = nR/V</code> de l'autre : pas égalité.",
                "En divisant par T : <code>δQ/T = c_V dT/T + nR dV/V = d(c_V ln T + nR ln V)</code> : c'est une différentielle totale exacte, l'entropie S."
              ],
              formula: { label: "Conclusion", eq: "δQ/T = dS  est exacte ; δQ ne l'est pas" },
              callout: { kind: "info", title: "Second principe", text: "C'est précisément pour ça que Clausius a défini l'entropie : un facteur intégrant 1/T rend la chaleur exacte." },
              metrics: { l: ["P", "good"], h: ["−V", "good"], dte: ["δQ/T exacte", "good"] },
              scene: {
                kind: "board",
                title: "Test de Schwarz sur δQ et δQ/T",
                badge: "Question 3",
                badgeFill: "var(--green)",
                rows: [
                  { t: "δQ = c_V dT + (nRT/V) dV", size: 13 },
                  { t: "∂P/∂T = nR/V  ≠  ∂Q/∂V = 0", mark: "cross", size: 12.5 },
                  { t: "⇒ δQ n'est PAS exacte", size: 13, tone: "bad" },
                  { gap: 6, t: "δQ/T = c_V dT/T + nR dV/V", size: 13, tone: "hot" },
                  { t: "∂/∂V(c_V/T) = 0 = ∂/∂T(nR/V)", mark: "check", size: 12.5 },
                  { t: "⇒ δQ/T = dS est exacte", size: 13, tone: "good", bold: true }
                ]
              }
            }
          ]
        },

        /* -------- Exercice 2 : deux liquides -------- */
        {
          id: "td3-ex2",
          title: "Ex. 2 — Deux liquides en contact",
          subtitle: "Température d'équilibre de deux liquides isolés, puis variation d'entropie de l'univers.",
          tags: ["TD 3 · Exercice 2", "Corrigé animé"],
          td: { num: 3, ex: 2 },
          statement: [
            "<p>Deux liquides incompressibles L₁ (T₁) et L₂ (T₂ < T₁), capacités C₁ et C₂, isolés du milieu extérieur et mis en contact thermique.</p>",
            "<p>1. Température d'équilibre T_e ?<br>2. Si C₁ = C₂ = C : ΔS₁, ΔS₂, ΔS_univers et vérification du second principe.</p>"
          ],
          metrics: [
            { k: "te", label: "T équilibre", icon: "thermometer" },
            { k: "s1", label: "ΔS liquide 1", icon: "activity" },
            { k: "su", label: "ΔS univers", icon: "check" }
          ],
          goals: [
            { step: 1, text: "Bilan d'énergie : C₁(T_e−T₁) + C₂(T_e−T₂) = 0" },
            { step: 2, text: "Cas C₁=C₂ : T_e = (T₁+T₂)/2" },
            { step: 3, text: "ΔS = C ln(Te/T) et ΔS_univ > 0" }
          ],
          steps: [
            {
              short: "T équilibre",
              chapter: "solution",
              title: "L'équilibre vient du bilan d'énergie",
              body: [
                "Système isolé : la chaleur perdue par L₁ est gagnée par L₂, donc <code>C₁(T₁ − T_e) = C₂(T_e − T₂)</code>.",
                "En isolant T_e : <code>T_e = (C₁T₁ + C₂T₂)/(C₁ + C₂)</code> : une moyenne pondérée."
              ],
              formula: { label: "Température d'équilibre", eq: "T_e = (C₁T₁ + C₂T₂)/(C₁ + C₂)" },
              metrics: { te: ["À calculer", "warn"], s1: ["—", ""], su: ["—", ""] },
              scene: {
                kind: "board",
                title: "Bilan d'énergie",
                badge: "Question 1",
                rows: [
                  { t: "Q₁ + Q₂ = 0  (système isolé)", size: 14 },
                  { t: "C₁(T_e − T₁) + C₂(T_e − T₂) = 0", size: 13 },
                  { t: "T_e(C₁+C₂) = C₁T₁ + C₂T₂", size: 13 },
                  { t: "T_e = (C₁T₁ + C₂T₂)/(C₁+C₂)", size: 14, tone: "good", bold: true }
                ],
                note: "T_e est toujours entre T₂ et T₁."
              }
            },
            {
              short: "Entropies",
              chapter: "solution",
              title: "C₁ = C₂ = C : T_e = (T₁+T₂)/2",
              body: [
                "Chaque liquide échange de la chaleur à température variable : l'entropie se calcule par intégration <code>ΔS = ∫C dT/T = C ln(T_final/T_initial)</code>.",
                "Le liquide chaud perd de l'entropie, le froid en gagne davantage."
              ],
              formula: { label: "Entropies", eq: "ΔS₁ = C ln(T_e/T₁) < 0 · ΔS₂ = C ln(T_e/T₂) > 0" },
              metrics: { te: ["(T₁+T₂)/2", "good"], s1: ["C ln(Te/T₁)", ""], su: ["À additionner", "warn"] },
              scene: {
                kind: "board",
                title: "Exemple numérique : T₁ = 350 K, T₂ = 300 K, C = 100 J/K",
                badge: "Étape 2",
                rows: [
                  { t: "T_e = (350 + 300)/2 = 325 K", size: 13, tone: "hot" },
                  { t: "ΔS₁ = 100 ln(325/350) = −7,41 J/K", size: 12.5, tone: "hot" },
                  { t: "ΔS₂ = 100 ln(325/300) = +8,00 J/K", size: 12.5, tone: "cold" }
                ]
              }
            },
            {
              short: "Second principe",
              chapter: "recap",
              title: "ΔS_univers > 0 : la mise en contact est irréversible",
              body: [
                "On additionne : <code>ΔS_univ = C ln(T_e²/(T₁T₂))</code>. Par l'inégalité « moyenne ≥ moyenne géométrique », <code>T_e² ≥ T₁T₂</code> donc <code>ΔS_univ > 0</code> si T₁ ≠ T₂.",
                "Le second principe est vérifié avec strict positivité : le transfert de chaleur entre deux corps à températures différentes est irréversible."
              ],
              formula: { label: "Bilan", eq: "ΔS_univ = C ln(T_e²/(T₁T₂)) > 0" },
              metrics: { te: ["325 K", "good"], s1: ["−7,41 J/K", "good"], su: ["+0,59 J/K", "good"] },
              scene: {
                kind: "board",
                title: "Vérification du second principe",
                badge: "S_univ > 0",
                rows: [
                  { t: "ΔS_univ = ΔS₁ + ΔS₂ = C ln(T_e²/(T₁T₂))", size: 12 },
                  { t: "T_e² = 325² = 105 625   ·   T₁T₂ = 350×300 = 105 000", size: 11.5 },
                  { t: "ΔS_univ = 100 ln(105625/105000) = +0,59 J/K", size: 12.5, tone: "good", bold: true },
                  { t: "ΔS_univ > 0  ⇒  transformation irréversible ✓", size: 12.5 }
                ],
                note: "Si T₁ = T₂, T_e² = T₁T₂ et ΔS_univ = 0 : pas de transfert."
              }
            }
          ],
          lab: {
            title: "Simulateur d'équilibrage thermique",
            hint: "Change les capacités et les températures : T_e et les entropies se recalculent.",
            inputs: [
              { k: "C1", label: "C₁ (J/K)", min: 20, max: 400, step: 10, value: 100 },
              { k: "C2", label: "C₂ (J/K)", min: 20, max: 400, step: 10, value: 100 },
              { k: "T1", label: "T₁ (K)", min: 250, max: 600, step: 5, value: 350 },
              { k: "T2", label: "T₂ (K)", min: 200, max: 450, step: 5, value: 300 }
            ],
            run: function (v) {
              if (v.T2 >= v.T1) v.T2 = v.T1 - 5;
              var Te = (v.C1 * v.T1 + v.C2 * v.T2) / (v.C1 + v.C2);
              var s1 = v.C1 * Math.log(Te / v.T1), s2 = v.C2 * Math.log(Te / v.T2), su = s1 + s2;
              return {
                verdict: "ΔS univers = " + su.toFixed(3) + " J/K  " + (su >= 0 ? "> 0 ✓ second principe respecté" : "< 0 ✗ impossible"),
                level: su >= 0 ? "good" : "bad",
                metrics: {
                  te: [Te.toFixed(1) + " K", "hot"],
                  s1: [s1.toFixed(2) + " J/K", "cold"],
                  su: [su.toFixed(3) + " J/K", "good"]
                },
                rows: [
                  ["T_e (K)", Te.toFixed(2)],
                  ["ΔS₁ (J/K)", s1.toFixed(3)],
                  ["ΔS₂ (J/K)", s2.toFixed(3)],
                  ["ΔS_univ (J/K)", su.toFixed(4)],
                  ["T_e² − T₁T₂", (Te * Te - v.T1 * v.T2).toFixed(0)]
                ]
              };
            }
          }
        },

        /* -------- Exercice 3 : piston + masses -------- */
        {
          id: "td3-ex3",
          title: "Ex. 3 — Piston, masses et entropie",
          subtitle: "1 mol, masses ajoutées progressivement, parois perméables à T₀ : compression isotherme réversible.",
          tags: ["TD 3 · Exercice 3", "Corrigé animé"],
          td: { num: 3, ex: 3 },
          statement: [
            "<p>1 mol dans un cylindre à piston de section S et masse m₀. On ajoute progressivement des masses très petites de total M. Pression atmosphérique négligée, T_ext = T₀, g = 10 m/s², R = 8,32.</p>",
            "<p>1. Nature de la transformation ? 2. Travail reçu. 3. ΔS gaz. 4. ΔS milieu extérieur. 5. ΔS univers. 6. Second principe vérifié ?</p>"
          ],
          metrics: [
            { k: "nat", label: "Transformation", icon: "zap" },
            { k: "w", label: "W reçu", icon: "activity" },
            { k: "su", label: "ΔS univers", icon: "check" }
          ],
          goals: [
            { step: 1, text: "P₁ = m₀g/S, P₂ = (m₀+M)g/S" },
            { step: 2, text: "Isotherme réversible : W = RT₀ ln(P₂/P₁)" },
            { step: 3, text: "ΔS_gaz + ΔS_ext = 0" }
          ],
          steps: [
            {
              short: "Nature",
              chapter: "setup",
              title: "Isotherme réversible : les masses sont très petites",
              body: [
                "Les parois sont perméables à la chaleur et le milieu extérieur est un réservoir à T₀ : le gaz reste à <code>T₀</code> en permanence.",
                "Les masses ajoutées sont très petites : la pression reste quasi statique à chaque instant. La compression est donc <strong>isotherme réversible</strong>."
              ],
              formula: { label: "Pressions", eq: "P₁ = m₀g/S   ·   P₂ = (m₀+M)g/S" },
              metrics: { nat: ["Isotherme rév.", "good"], w: ["À calculer", "warn"], su: ["À calculer", "warn"] },
              scene: {
                kind: "piston",
                title: "Compression isotherme par ajout de masses",
                badge: "T = T₀",
                piston: { level: 0.28, temp: "warm", weights: 6, workDir: "down", heat: "out", caption: "m₀ → m₀ + M" }
              }
            },
            {
              short: "Travail",
              chapter: "solution",
              title: "W = RT₀ ln((m₀+M)/m₀)",
              body: [
                "Pour une compression isotherme réversible, <code>W = −∫P dV = nRT₀ ln(V₁/V₂) = RT₀ ln(P₂/P₁)</code> avec n = 1.",
                "Comme ΔU = 0 (gaz parfait, T constante), la chaleur rejetée vaut <code>Q = −W</code>."
              ],
              formula: { label: "Travail reçu", eq: "W = RT₀ ln((m₀+M)/m₀) > 0" },
              metrics: { nat: ["Isotherme rév.", "good"], w: ["RT₀ ln(1+M/m₀)", "good"], su: ["À calculer", "warn"] },
              scene: {
                kind: "board",
                title: "Travail et chaleur",
                badge: "Étape 2",
                rows: [
                  { t: "P₂/P₁ = (m₀+M)/m₀ = 1 + M/m₀", size: 13 },
                  { t: "W = RT₀ ln(V₁/V₂) = RT₀ ln(1 + M/m₀)", size: 12.5, tone: "hot" },
                  { t: "ΔU = 0  ⇒  Q = −W < 0 (chaleur rejetée)", size: 12.5, tone: "cold" }
                ],
                note: "Exemple m₀ = 2 kg, M = 8 kg, T₀ = 300 K : W ≈ 4017 J."
              }
            },
            {
              short: "Entropies",
              chapter: "solution",
              title: "Le gaz perd exactement ce que gagne le réservoir",
              body: [
                "Le gaz : <code>ΔS_gaz = R ln(V₂/V₁) = −R ln(1 + M/m₀) &lt; 0</code> (compression).",
                "Le réservoir reçoit la chaleur <code>−Q = W</code> à température constante T₀ : <code>ΔS_ext = W/T₀ = +R ln(1 + M/m₀)</code>."
              ],
              formula: { label: "Bilan", eq: "ΔS_univ = ΔS_gaz + ΔS_ext = 0" },
              metrics: { nat: ["Isotherme rév.", "good"], w: ["+4017 J", "good"], su: ["0", "good"] },
              scene: {
                kind: "board",
                title: "Entropie du gaz et du milieu",
                badge: "Étape 3",
                rows: [
                  { t: "ΔS_gaz = R ln(V₂/V₁) = −R ln(1+M/m₀)", size: 12.5, tone: "cold" },
                  { t: "ΔS_ext = −Q/T₀ = W/T₀ = +R ln(1+M/m₀)", size: 12.5, tone: "hot" },
                  { t: "ΔS_univ = 0", size: 15, tone: "good", bold: true }
                ],
                note: "Si on ajoutait la totalité de M d'un coup (brusque), ΔS_univ serait > 0."
              }
            },
            {
              short: "Second principe",
              chapter: "recap",
              title: "Égalité : transformation réversible",
              body: [
                "Le second principe impose <code>ΔS_univ ≥ 0</code>. Ici on obtient <code>ΔS_univ = 0</code> : la transformation est réversible, ce qui est cohérent avec l'hypothèse de petites masses ajoutées progressivement.",
                "Si l'ajout était brusque, la pression extérieure serait constante et supérieure à la pression du gaz pendant la compression : ΔS_univ &gt; 0."
              ],
              formula: { label: "Vérification", eq: "ΔS_univ = 0  ⇒  réversible ✓" },
              callout: { kind: "warn", title: "Attention", text: "Ne pas confondre : una compression isotherme peut être réversible (petites masses) ou irréversible (masse ajoutée d'un coup). Le calcul de ΔS_univ le dit." },
              metrics: { nat: ["Réversible", "good"], w: ["+4017 J", "good"], su: ["0 ✓", "good"] },
              scene: {
                kind: "board",
                title: "Conclusion",
                badge: "S_univ = 0",
                rows: [
                  { t: "ΔS_univ = 0  ≥ 0  ⇒  second principe vérifié", size: 13, tone: "good" },
                  { t: "Cas réversible : l'égalité est atteinte", size: 12.5 },
                  { t: "Cas irréversible (M ajouté d'un bloc) : ΔS_univ > 0", size: 12.5, tone: "muted" }
                ]
              }
            }
          ],
          lab: {
            title: "Simulateur du piston",
            hint: "Change m₀, M et T₀ (n = 1 mol) : le travail et les entropies suivent.",
            inputs: [
              { k: "m0", label: "m₀ (kg)", min: 0.5, max: 10, step: 0.5, value: 2 },
              { k: "M", label: "M ajoutée (kg)", min: 0.5, max: 20, step: 0.5, value: 8 },
              { k: "T0", label: "T₀ (K)", min: 200, max: 600, step: 10, value: 300 }
            ],
            run: function (v) {
              var ratio = (v.m0 + v.M) / v.m0;
              var W = 8.32 * v.T0 * Math.log(ratio);
              var sg = -8.32 * Math.log(ratio), se = 8.32 * Math.log(ratio);
              return {
                verdict: "ΔS univers = " + (sg + se).toFixed(3) + " J/K  → réversible ✓",
                level: "good",
                metrics: {
                  nat: ["Isotherme rév.", "good"],
                  w: ["+" + W.toFixed(0) + " J", "hot"],
                  su: ["0 J/K", "good"]
                },
                rows: [
                  ["P₂/P₁", ratio.toFixed(3)],
                  ["W reçu (J)", W.toFixed(1)],
                  ["Q du gaz (J)", (-W).toFixed(1)],
                  ["ΔS_gaz (J/K)", sg.toFixed(3)],
                  ["ΔS_ext (J/K)", se.toFixed(3)],
                  ["ΔS_univ (J/K)", (sg + se).toFixed(3)]
                ]
              };
            }
          }
        },

        /* -------- Exercice 4 : fer + plomb -------- */
        {
          id: "td3-ex4",
          title: "Ex. 4 — Bloc de fer + bloc de plomb",
          subtitle: "Deux blocs à 400 K et 200 K dans une enceinte rigide : température d'équilibre et entropie.",
          tags: ["TD 3 · Exercice 4", "Corrigé animé"],
          td: { num: 3, ex: 4 },
          statement: [
            "<p>Fer : m_f = 50 g, T_f = 400 K, c_f = 447 J/kg·K. Plomb : m_p = 100 g, T_p = 200 K, c_p = 128 J/kg·K.</p>",
            "<p>1. Équation régissant les échanges (1er principe), T_e ?<br>2. Variation d'entropie du système « fer + plomb ».</p>"
          ],
          metrics: [
            { k: "te", label: "T équilibre", icon: "thermometer" },
            { k: "sf", label: "ΔS fer", icon: "activity" },
            { k: "su", label: "ΔS total", icon: "check" }
          ],
          goals: [
            { step: 1, text: "Bilan Q_f + Q_p = 0 dans l'enceinte isolée" },
            { step: 2, text: "T_e = 327,2 K" },
            { step: 3, text: "ΔS = m_f c_f ln(Te/400) + m_p c_p ln(Te/200)" }
          ],
          steps: [
            {
              short: "Bilan",
              chapter: "solution",
              title: "Le fer cède ce que le plomb reçoit",
              body: [
                "L'enceinte est rigide et isolée : <code>W = 0</code> et <code>Q_ext = 0</code>, donc <code>ΔU_total = 0</code>, soit <code>Q_f + Q_p = 0</code>.",
                "Avec <code>Q = mc(T_e − T_initiale)</code> : <code>m_f c_f (T_e − 400) + m_p c_p (T_e − 200) = 0</code>."
              ],
              formula: { label: "Équation", eq: "m_f c_f (T_e − T_f) + m_p c_p (T_e − T_p) = 0" },
              metrics: { te: ["À calculer", "warn"], sf: ["—", ""], su: ["—", ""] },
              scene: {
                kind: "board",
                title: "Données et bilan",
                badge: "Question 1",
                rows: [
                  { t: "Fer : m_f c_f = 0,050 × 447 = 22,35 J/K", size: 12.5, tone: "hot" },
                  { t: "Plomb : m_p c_p = 0,100 × 128 = 12,80 J/K", size: 12.5, tone: "cold" },
                  { t: "22,35(T_e − 400) + 12,80(T_e − 200) = 0", size: 12 },
                  { t: "T_e = (8940 + 2560)/35,15 = 327,2 K", size: 13, tone: "good" }
                ]
              }
            },
            {
              short: "Entropies",
              chapter: "solution",
              title: "Fer : −4,50 J/K · Plomb : +6,31 J/K",
              body: [
                "Chaque bloc échange à température variable : <code>ΔS = mc ln(T_e/T_initial)</code>.",
                "Le fer (chaud) perd de l'entropie ; le plomb (froid) en gagne plus, car son ln est plus grand."
              ],
              formula: { label: "Entropies", eq: "ΔS_f = 22,35 ln(327,2/400) · ΔS_p = 12,80 ln(327,2/200)" },
              metrics: { te: ["327,2 K", "good"], sf: ["−4,50 J/K", "good"], su: ["+1,81 J/K", "good"] },
              scene: {
                kind: "board",
                title: "Variations d'entropie",
                badge: "Étape 2",
                rows: [
                  { t: "ΔS_f = 22,35 ln(327,2/400) = −4,50 J/K", size: 12.5, tone: "hot" },
                  { t: "ΔS_p = 12,80 ln(327,2/200) = +6,31 J/K", size: 12.5, tone: "cold" },
                  { t: "ΔS_total = −4,50 + 6,31 = +1,81 J/K", size: 13, tone: "good", bold: true }
                ],
                note: "ΔS > 0 : la mise en contact est irréversible."
              }
            },
            {
              short: "Second principe",
              chapter: "recap",
              title: "ΔS_univ = +1,81 J/K > 0",
              body: [
                "Le système fer + plomb est isolé : son entropie est celle de l'univers. Elle augmente, donc le second principe est respecté.",
                "L'écart de température diminue jusqu'à 0 : la transformation est irréversible."
              ],
              formula: { label: "Bilan", eq: "ΔS_univ = +1,81 J/K > 0 ✓" },
              metrics: { te: ["327,2 K", "good"], sf: ["−4,50 J/K", "good"], su: ["+1,81 J/K", "good"] },
              scene: {
                kind: "board",
                title: "Vérification",
                badge: "S_univ > 0",
                rows: [
                  { t: "T_f = 400 K  →  T_e = 327,2 K  →  T_p = 200 K", size: 12.5 },
                  { t: "ΔS_univ = +1,81 J/K > 0", size: 14, tone: "good", bold: true },
                  { t: "Second principe vérifié (irréversible) ✓", size: 12.5 }
                ]
              }
            }
          ],
          lab: {
            title: "Calculateur fer + plomb",
            hint: "Change les masses et les températures initiales.",
            inputs: [
              { k: "mf", label: "m fer (kg)", min: 0.01, max: 0.5, step: 0.01, value: 0.05 },
              { k: "mp", label: "m plomb (kg)", min: 0.01, max: 0.5, step: 0.01, value: 0.1 },
              { k: "Tf", label: "T fer (K)", min: 250, max: 700, step: 10, value: 400 },
              { k: "Tp", label: "T plomb (K)", min: 150, max: 350, step: 10, value: 200 }
            ],
            run: function (v) {
              if (v.Tp >= v.Tf) v.Tp = v.Tf - 10;
              var cf = v.mf * 447, cp = v.mp * 128;
              var Te = (cf * v.Tf + cp * v.Tp) / (cf + cp);
              var sf = cf * Math.log(Te / v.Tf), sp = cp * Math.log(Te / v.Tp);
              return {
                verdict: "ΔS univers = " + (sf + sp).toFixed(3) + " J/K  (> 0 ✓)",
                level: "good",
                metrics: {
                  te: [Te.toFixed(1) + " K", "hot"],
                  sf: [sf.toFixed(2) + " J/K", "cold"],
                  su: [(sf + sp).toFixed(2) + " J/K", "good"]
                },
                rows: [
                  ["m_f·c_f (J/K)", cf.toFixed(2)],
                  ["m_p·c_p (J/K)", cp.toFixed(2)],
                  ["T_e (K)", Te.toFixed(2)],
                  ["ΔS fer (J/K)", sf.toFixed(3)],
                  ["ΔS plomb (J/K)", sp.toFixed(3)],
                  ["ΔS total (J/K)", (sf + sp).toFixed(3)]
                ]
              };
            }
          }
        },

        /* -------- Exercice 5 : glace dans le lac -------- */
        {
          id: "td3-ex5",
          title: "Ex. 5 — Cube de glace dans un lac",
          subtitle: "10 g de glace à −10 °C dans un lac à 15 °C : entropie du cube, du lac et de l'univers.",
          tags: ["TD 3 · Exercice 5", "Corrigé animé"],
          td: { num: 3, ex: 5 },
          statement: [
            "<p>10 g de glace à −10 °C dans un lac à 15 °C (système isolé). c_glace = 2220, c_eau = 4180 J/kg·K, L_f = 334×10³ J/kg.</p>",
            "<p>Calculer ΔS du cube, du lac, de l'univers, et commenter.</p>"
          ],
          metrics: [
            { k: "sc", label: "ΔS cube", icon: "thermometer" },
            { k: "sl", label: "ΔS lac", icon: "activity" },
            { k: "su", label: "ΔS univers", icon: "check" }
          ],
          goals: [
            { step: 1, text: "Trois contributions pour le cube : réchauffer, fondre, réchauffer" },
            { step: 2, text: "Le lac reçoit −Q_cube à T constante" },
            { step: 3, text: "ΔS_univ > 0 → irréversible" }
          ],
          steps: [
            {
              short: "Chaleur",
              chapter: "solution",
              title: "La chaleur absorbée par le cube",
              body: [
                "Le cube reçoit de la chaleur pour : (1) passer de −10 °C à 0 °C, (2) fondre à 0 °C, (3) passer de 0 °C à 15 °C.",
                "Q_tot = m[c_g·10 + L_f + c_e·15] = 4189 J."
              ],
              formula: { label: "Chaleur", eq: "Q_cube = 0,01(2220×10 + 334000 + 4180×15) = 4189 J" },
              metrics: { sc: ["4189 J reçus", "hot"], sl: ["—", ""], su: ["—", ""] },
              scene: {
                kind: "board",
                title: "Les trois apports de chaleur",
                badge: "Q = 4189 J",
                rows: [
                  { t: "Q₁ = 0,01 × 2220 × 10 = 222 J", size: 12.5, tone: "cold" },
                  { t: "Q₂ = 0,01 × 334000 = 3340 J", size: 12.5, tone: "hot" },
                  { t: "Q₃ = 0,01 × 4180 × 15 = 627 J", size: 12.5 },
                  { t: "Q_tot = 4189 J", size: 13, tone: "good", bold: true }
                ]
              }
            },
            {
              short: "ΔS cube",
              chapter: "solution",
              title: "Entropie du cube : +15,29 J/K",
              body: [
                "On intègre <code>dS = δQ/T</code> sur chaque étape. La fusion se fait à T = 273,15 K : <code>ΔS = mL_f/T_f</code>.",
                "La dernière étape va de 273,15 K à 288,15 K."
              ],
              formula: { label: "Entropie du cube", eq: "ΔS_cub = m[c_g ln(273,15/263,15) + L_f/273,15 + c_e ln(288,15/273,15)]" },
              metrics: { sc: ["+15,29 J/K", "good"], sl: ["À calculer", "warn"], su: ["—", ""] },
              scene: {
                kind: "board",
                title: "Entropie du cube de glace",
                badge: "Étape 2",
                rows: [
                  { t: "réchauffage glace : 22,2 ln(273,15/263,15) = 0,83", size: 11.5 },
                  { t: "fusion : 3340/273,15 = 12,23", size: 12 },
                  { t: "réchauffage eau : 41,8 ln(288,15/273,15) = 2,23", size: 11.5 },
                  { t: "ΔS_cub = +15,29 J/K", size: 13, tone: "good", bold: true }
                ]
              }
            },
            {
              short: "ΔS lac",
              chapter: "solution",
              title: "Le lac est un réservoir à 288,15 K",
              body: [
                "Le lac perd la chaleur gagnée par le cube : <code>Q_lac = −4189 J</code>. Sa température reste constante (grand réservoir).",
                "Donc <code>ΔS_lac = Q_lac/T_lac = −4189/288,15 = −14,54 J/K</code>."
              ],
              formula: { label: "Entropie du lac", eq: "ΔS_lac = −4189 / 288,15 = −14,54 J/K" },
              metrics: { sc: ["+15,29 J/K", "good"], sl: ["−14,54 J/K", "cold"], su: ["+0,75 J/K", "good"] },
              scene: {
                kind: "board",
                title: "Entropie du lac",
                badge: "Étape 3",
                rows: [
                  { t: "Q_lac = −Q_cub = −4189 J", size: 13, tone: "cold" },
                  { t: "T_lac = 15 °C = 288,15 K (constante)", size: 12.5 },
                  { t: "ΔS_lac = −4189/288,15 = −14,54 J/K", size: 13, tone: "cold" }
                ]
              }
            },
            {
              short: "Univers",
              chapter: "recap",
              title: "ΔS_univ = +0,75 J/K : irréversible",
              body: [
                "On additionne : <code>15,29 − 14,54 = +0,75 J/K &gt; 0</code>. Le second principe est vérifié.",
                "Le contact entre deux corps à températures différentes est irréversible, même si le lac est immense."
              ],
              formula: { label: "Bilan", eq: "ΔS_univ = +0,75 J/K > 0 ✓" },
              callout: { kind: "tip", title: "Attention au piège", text: "La fusion à 0 °C se fait à T constante : utilise L_f/T_f, pas c·ΔT. C'est souvent là que les points sont perdus." },
              metrics: { sc: ["+15,29 J/K", "good"], sl: ["−14,54 J/K", "good"], su: ["+0,75 J/K", "good"] },
              scene: {
                kind: "board",
                title: "Bilan de l'univers",
                badge: "S_univ > 0",
                rows: [
                  { t: "ΔS_cube = +15,29 J/K", size: 13, tone: "hot" },
                  { t: "ΔS_lac = −14,54 J/K", size: 13, tone: "cold" },
                  { t: "ΔS_univ = +0,75 J/K > 0", size: 14, tone: "good", bold: true },
                  { t: "Second principe vérifié : transformation irréversible", size: 12 }
                ]
              }
            }
          ],
          lab: {
            title: "Simulateur du cube de glace",
            hint: "Change la masse, la température de la glace et celle du lac.",
            inputs: [
              { k: "m", label: "m glace (kg)", min: 0.002, max: 0.2, step: 0.002, value: 0.01 },
              { k: "Ti", label: "T glace (°C)", min: -40, max: -1, step: 1, value: -10 },
              { k: "Tl", label: "T lac (°C)", min: 1, max: 60, step: 1, value: 15 }
            ],
            run: function (v) {
              var Tm = 273.15, Ti = 273.15 + v.Ti, Tl = 273.15 + v.Tl;
              var Q = v.m * (2220 * (Tm - Ti) + 334000 + 4180 * (Tl - Tm));
              var sc = v.m * (2220 * Math.log(Tm / Ti) + 334000 / Tm + 4180 * Math.log(Tl / Tm));
              var sl = -Q / Tl, su = sc + sl;
              return {
                verdict: "ΔS univers = " + su.toFixed(3) + " J/K  " + (su >= 0 ? "> 0 ✓" : "< 0 ✗"),
                level: su >= 0 ? "good" : "bad",
                metrics: {
                  sc: [sc.toFixed(2) + " J/K", "hot"],
                  sl: [sl.toFixed(2) + " J/K", "cold"],
                  su: [su.toFixed(3) + " J/K", "good"]
                },
                rows: [
                  ["Q cube (J)", Q.toFixed(0)],
                  ["ΔS cube (J/K)", sc.toFixed(3)],
                  ["ΔS lac (J/K)", sl.toFixed(3)],
                  ["ΔS univers (J/K)", su.toFixed(3)]
                ]
              };
            }
          }
        },

        /* -------- Exercice 6 : cylindre à deux compartiments -------- */
        {
          id: "td3-ex6",
          title: "Ex. 6 — Deux compartiments, piston conducteur",
          subtitle: "Cylindre rigide isolé, deux moitiés à 2 atm et 1 atm : état final et entropie du système.",
          tags: ["TD 3 · Exercice 6", "Corrigé animé"],
          td: { num: 3, ex: 6 },
          statement: [
            "<p>Chaque moitié a V₀ = 1 L, T₀ = 300 K. Air idéal : P₁ = 2 atm à gauche, P₂ = 1 atm à droite. Le piston est conducteur de la chaleur et initialement bloqué.</p>",
            "<p>Quand on le libère : calculer T_finale, P_finale et la variation d'entropie du système constitué des deux parties.</p>"
          ],
          metrics: [
            { k: "pf", label: "P finale", icon: "gauge" },
            { k: "tf", label: "T finale", icon: "thermometer" },
            { k: "ds", label: "ΔS total", icon: "check" }
          ],
          goals: [
            { step: 1, text: "Équilibre mécanique et thermique" },
            { step: 2, text: "Conservation de l'énergie : T_f = T₀" },
            { step: 3, text: "P_f = (P₁+P₂)/2 = 1,5 atm" },
            { step: 4, text: "ΔS = Σ nR ln(V_f/V_i) > 0" }
          ],
          steps: [
            {
              short: "Données",
              chapter: "setup",
              title: "Un piston conducteur dans un cylindre isolé",
              body: [
                "Le cylindre est rigide (volume total 2 L constant) et thermiquement isolé (aucun échange avec l'extérieur). Le piston conducteur permet un échange de chaleur entre les deux compartiments.",
                "À la fin, les deux parties sont en équilibre <strong>mécanique</strong> (même pression) et <strong>thermique</strong> (même température)."
              ],
              formula: { label: "Contraintes", eq: "P_g = P_d = P_f   ·   T_g = T_d = T_f   ·   V_g + V_d = 2 L" },
              metrics: { pf: ["À calculer", "warn"], tf: ["À calculer", "warn"], ds: ["—", ""] },
              scene: {
                kind: "board",
                title: "État initial",
                badge: "Bloqué",
                badgeFill: "var(--amber-soft)",
                rows: [
                  { t: "Gauche : V₀ = 1 L · T₀ = 300 K · P₁ = 2 atm", size: 13, tone: "hot" },
                  { t: "Droite : V₀ = 1 L · T₀ = 300 K · P₂ = 1 atm", size: 13, tone: "cold" },
                  { gap: 6, head: "Après libération" },
                  { t: "P_f commune   ·   T_f commune   ·   V_g + V_d = 2 L", size: 12.5 }
                ]
              }
            },
            {
              short: "T et P finales",
              chapter: "solution",
              title: "T_f = 300 K et P_f = 1,5 atm",
              body: [
                "L'énergie interne totale est conservée : <code>ΔU_g + ΔU_d = 0</code>. Pour des gaz parfaits, <code>U</code> ne dépend que de T, donc la température finale commune vaut <code>T₀ = 300 K</code>.",
                "Le nombre total de moles est constant : <code>P_f·(2V₀)/(RT₀) = (P₁V₀ + P₂V₀)/(RT₀)</code>, donc <code>P_f = (P₁+P₂)/2</code>."
              ],
              formula: { label: "Résultats", eq: "T_f = 300 K · P_f = 1,5 atm · V_g = 4/3 L · V_d = 2/3 L" },
              metrics: { pf: ["1,5 atm", "good"], tf: ["300 K", "good"], ds: ["À calculer", "warn"] },
              scene: {
                kind: "board",
                title: "État final",
                badge: "Équilibre",
                rows: [
                  { t: "T_f = T₀ = 300 K  (ΔU_total = 0)", size: 13, tone: "hot" },
                  { t: "P_f = (P₁ + P₂)/2 = 1,5 atm", size: 13, tone: "cold" },
                  { t: "V_g = P₁V₀/P_f = 2/1,5 = 4/3 L", size: 12.5 },
                  { t: "V_d = P₂V₀/P_f = 1/1,5 = 2/3 L", size: 12.5 }
                ]
              }
            },
            {
              short: "Entropie",
              chapter: "solution",
              title: "ΔS_total = +0,057 J/K",
              body: [
                "Chaque compartiment subit une transformation isotherme : <code>ΔS = nR ln(V_f/V_i)</code>.",
                "La compression du gaz de droite perd moins d'entropie que la détente du gaz de gauche n'en gagne."
              ],
              formula: { label: "Bilan", eq: "ΔS = n_g R ln(4/3) + n_d R ln(2/3) ≈ +0,057 J/K" },
              metrics: { pf: ["1,5 atm", "good"], tf: ["300 K", "good"], ds: ["+0,057 J/K", "good"] },
              scene: {
                kind: "board",
                title: "Calcul de l'entropie",
                badge: "Étape 3",
                rows: [
                  { t: "n_g = P₁V₀/(RT₀) = 0,0812 mol", size: 12 },
                  { t: "n_d = P₂V₀/(RT₀) = 0,0406 mol", size: 12 },
                  { t: "ΔS_g = n_g R ln(4/3) = +0,194 J/K", size: 12.5, tone: "hot" },
                  { t: "ΔS_d = n_d R ln(2/3) = −0,137 J/K", size: 12.5, tone: "cold" },
                  { t: "ΔS_total = +0,057 J/K > 0", size: 13, tone: "good", bold: true }
                ],
                note: "L'entropie augmente : l'équilibrage pression/température est irréversible."
              }
            }
          ],
          lab: {
            title: "Simulateur du cylindre",
            hint: "Change les deux pressions initiales, le volume et la température.",
            inputs: [
              { k: "P1", label: "P gauche (atm)", min: 1, max: 8, step: 0.5, value: 2 },
              { k: "P2", label: "P droite (atm)", min: 0.2, max: 5, step: 0.1, value: 1 },
              { k: "V0", label: "V de chaque moitié (L)", min: 0.5, max: 5, step: 0.5, value: 1 },
              { k: "T0", label: "T₀ (K)", min: 200, max: 600, step: 10, value: 300 }
            ],
            run: function (v) {
              if (v.P2 >= v.P1) v.P2 = v.P1 - 0.2;
              var R = 8.314, Pf = (v.P1 + v.P2) / 2;
              var Vg = v.P1 * v.V0 / Pf, Vd = v.P2 * v.V0 / Pf;
              var ng = v.P1 * 101325 * v.V0 * 1e-3 / (R * v.T0);
              var nd = v.P2 * 101325 * v.V0 * 1e-3 / (R * v.T0);
              var ds = ng * R * Math.log(Vg / v.V0) + nd * R * Math.log(Vd / v.V0);
              return {
                verdict: "ΔS univers = " + ds.toFixed(4) + " J/K  " + (ds >= 0 ? "> 0 ✓" : "< 0 ✗"),
                level: ds >= 0 ? "good" : "bad",
                metrics: {
                  pf: [Pf.toFixed(2) + " atm", "good"],
                  tf: [v.T0 + " K", "hot"],
                  ds: [ds.toFixed(4) + " J/K", "good"]
                },
                rows: [
                  ["P_f (atm)", Pf.toFixed(3)],
                  ["V gauche final (L)", Vg.toFixed(3)],
                  ["V droite final (L)", Vd.toFixed(3)],
                  ["n gauche / n droite", ng.toFixed(4) + " / " + nd.toFixed(4)],
                  ["ΔS total (J/K)", ds.toFixed(4)]
                ]
              };
            }
          }
        }
      ]
    },

    /* ============================================================ TD 4 */
    {
      id: "td4",
      num: "TD 4",
      title: "Machines",
      color: "orange",
      td: 4,
      pdf: "../02-td/prof/TD-04-machines-thermiques.pdf",
      lessons: [
        /* -------- Exercice 1 -------- */
        {
          id: "td4-ex1",
          title: "Ex. 1 — Cycle diatomique à 4 branches",
          subtitle: "1 mol, 1,5 atm, 20 °C : adiabatique, isobare, isotherme, isochore. ΔU, rendement, nombre de cycles.",
          tags: ["TD 4 · Exercice 1", "Corrigé animé"],
          td: { num: 4, ex: 1 },
          statement: [
            "<p>1 mol de gaz parfait diatomique, P_A = 1,5 atm, T_A = 20 °C, γ = 1,4.</p>",
            "<p>A→B compression adiabatique jusqu'à 20 atm ; B→C détente isobare qui double V ; C→D détente isotherme qui ramène à V_initial ; D→A isochore qui ramène à P_initial.</p>",
            "<p>1. Cycle (P,V). 2. ΔU de chaque transformation. 3. Rendement η. 4. Nombre de cycles/min si P = 73,6 kW.</p>"
          ],
          metrics: [
            { k: "du", label: "ΔU branches", icon: "activity" },
            { k: "eta", label: "Rendement", icon: "gauge" },
            { k: "n", label: "Cycles/min", icon: "zap" }
          ],
          goals: [
            { step: 1, text: "Tracer le cycle et placer A, B, C, D" },
            { step: 2, text: "ΔU = nC_VΔT pour chaque branche" },
            { step: 3, text: "η = |W_net| / Q_absorbée" },
            { step: 4, text: "N = Puissance / |W_par_cycle|" }
          ],
          steps: [
            {
              short: "Le cycle",
              chapter: "setup",
              title: "Quatre branches, quatre allures dans (P,V)",
              body: [
                "A→B adiabatique (courbe raide vers la gauche), B→C isobare (horizontale vers la droite), C→D isotherme (hyperbole), D→A isochore (verticale vers le bas).",
                "Le cycle est moteur (sens horaire)."
              ],
              formula: { label: "États (bar, L)", eq: "A(1,5 ; 16,0) · B(20 ; 2,52) · C(20 ; 5,04) · D(6,29 ; 16,0)" },
              metrics: { du: ["À calculer", "warn"], eta: ["À calculer", "warn"], n: ["—", ""] },
              scene: {
                kind: "pv",
                title: "Cycle moteur A → B → C → D → A",
                badge: "Moteur",
                pv: {
                  vMin: 1, vMax: 19, pMin: 0, pMax: 23,
                  isotherms: [{ k: 0.082057 * 1228.3, label: "T_C = 1228 K" }],
                  curves: [
                    { points: D.adiPts(1.5 * Math.pow(16.03, 1.4), 1.4, 16.03, 2.52), tone: "hot", arrow: true, draw: true, label: "A→B adiabatique" },
                    { points: [[2.52, 20], [5.04, 20]], tone: "good", arrow: true, draw: true, label: "B→C isobare" },
                    { points: D.isoPts(100.8, 5.04, 16.03), tone: "work", arrow: true, draw: true, label: "C→D isotherme" },
                    { points: [[16.03, 6.29], [16.03, 1.5]], tone: "cold", arrow: true, draw: true, label: "D→A isochore" }
                  ],
                  points: [
                    { v: 16.03, p: 1.5, label: "A", active: true, dx: 8, dy: 8 },
                    { v: 2.52, p: 20, label: "B", dx: -18, dy: -6 },
                    { v: 5.04, p: 20, label: "C", dx: 8, dy: -6 },
                    { v: 16.03, p: 6.29, label: "D", done: true, dx: 8, dy: -6 }
                  ]
                }
              }
            },
            {
              short: "T aux sommets",
              chapter: "solution",
              title: "T_B = 614 K, T_C = 1228 K",
              body: [
                "Adiabatique : <code>T_B = T_A(P_B/P_A)^((γ−1)/γ) = 293 × (20/1,5)^(2/7) ≈ 614 K</code>.",
                "L'isobare double V donc double T : <code>T_C = 2T_B ≈ 1228 K</code>. L'isotherme C→D se fait à T_C, puis l'isochore D→A revient à 293 K."
              ],
              formula: { label: "Volumes", eq: "V_A = RT_A/P_A ≈ 16,0 L · V_B ≈ 2,52 L · V_C ≈ 5,04 L" },
              metrics: { du: ["4 branches", ""], eta: ["À calculer", "warn"], n: ["—", ""] },
              scene: {
                kind: "board",
                title: "Températures et volumes",
                badge: "Étape 2",
                rows: [
                  { t: "A : T = 293 K · V = 16,0 L · P = 1,5 atm", size: 12 },
                  { t: "B : T = 614 K · V = 2,52 L · P = 20 atm", size: 12, tone: "hot" },
                  { t: "C : T = 1228 K · V = 5,04 L · P = 20 atm", size: 12, tone: "good" },
                  { t: "D : T = 1228 K · V = 16,0 L · P = 6,29 atm", size: 12, tone: "cold" }
                ]
              }
            },
            {
              short: "ΔU",
              chapter: "solution",
              title: "ΔU = C_V ΔT sur chaque branche",
              body: [
                "Pour un gaz parfait, <code>ΔU = nC_VΔT</code> avec <code>C_V = R/(γ−1) = 2,5R ≈ 20,8 J/mol·K</code>, quelle que soit la transformation.",
                "Les quatre variations se compensent exactement sur le cycle."
              ],
              formula: { label: "Résultats (J)", eq: "+6680 (AB) · +12774 (BC) · 0 (CD) · −19454 (DA)" },
              metrics: { du: ["0 sur le cycle", "good"], eta: ["À calculer", "warn"], n: ["—", ""] },
              scene: {
                kind: "board",
                title: "Énergie interne par branche",
                badge: "Étape 3",
                rows: [
                  { t: "A→B : 20,8 × (614 − 293) = +6680 J", size: 12.5, tone: "hot" },
                  { t: "B→C : 20,8 × (1228 − 614) = +12774 J", size: 12.5, tone: "good" },
                  { t: "C→D : ΔT = 0 ⇒ ΔU = 0", size: 12.5 },
                  { t: "D→A : 20,8 × (293 − 1228) = −19454 J", size: 12.5, tone: "cold" },
                  { t: "Somme ≈ 0 ✓", size: 13, tone: "good", bold: true }
                ]
              }
            },
            {
              short: "Rendement",
              chapter: "solution",
              title: "η ≈ 34,5 %",
              body: [
                "Travaux (convention W reçu = −∫P dV) : <code>W_AB = +6680 J</code>, <code>W_BC = −5106 J</code>, <code>W_CD = −11824 J</code>, <code>W_DA = 0</code>.",
                "Le travail net produit est <code>≈ 10,25 kJ</code>. La chaleur absorbée est <code>Q_BC + Q_CD ≈ 29,7 kJ</code>."
              ],
              formula: { label: "Rendement", eq: "η = |W_net| / Q_in = 10250 / 29705 ≈ 0,345" },
              metrics: { du: ["0 ✓", "good"], eta: ["34,5 %", "good"], n: ["À calculer", "warn"] },
              scene: {
                kind: "board",
                title: "Bilan énergétique du cycle",
                badge: "η = 34,5 %",
                rows: [
                  { t: "W_AB = +6680 · W_BC = −5106 · W_CD = −11824 · W_DA = 0", size: 11 },
                  { t: "W_net = −10250 J  ⇒  produit = +10250 J", size: 12.5, tone: "hot" },
                  { t: "Q_in = Q_BC + Q_CD = 12774 + 5106 + 11824 = 29705 J", size: 11.5 },
                  { t: "η = 10250/29705 = 0,345 = 34,5 %", size: 13, tone: "good", bold: true }
                ],
                note: "Q_AB = 0 (adiabatique) et Q_DA = −19454 J (chaleur rejetée)."
              }
            },
            {
              short: "Cycles/min",
              chapter: "recap",
              title: "Environ 431 cycles par minute",
              body: [
                "La puissance est l'énergie produite par unité de temps : <code>Puissance = |W_cycle| × N_cycles/s</code>.",
                "Avec 73,6 kW et 10,25 kJ par cycle : <code>N = 73600/10250 ≈ 7,18 cycles/s</code>, soit ≈ 431 cycles/min."
              ],
              formula: { label: "Fréquence", eq: "N = 73 600 / 10 250 ≈ 7,18 tr/s ≈ 431 tr/min" },
              metrics: { du: ["0 ✓", "good"], eta: ["34,5 %", "good"], n: ["431 cycles/min", "good"] },
              scene: {
                kind: "machine",
                title: "Machine thermique : bilan par cycle",
                badge: "431 tr/min",
                machine: {
                  mode: "moteur",
                  hotTitle: "Source chaude · T_C = 1228 K",
                  hotSub: "Q_in = 29,7 kJ par cycle",
                  coldTitle: "Source froide · 293 K",
                  coldSub: "Q_out = 19,5 kJ",
                  engTitle: "Cycle",
                  engSub: "diatomique",
                  qHotLabel: "Q_C > 0",
                  qColdLabel: "Q_F < 0",
                  wLabel: "W = −10,25 kJ",
                  wSub: "produit"
                }
              }
            }
          ],
          lab: {
            title: "Simulateur du cycle",
            hint: "Change P_A, P_B, T_A et γ : le rendement et la cadence se recalculent.",
            inputs: [
              { k: "PA", label: "P_A (atm)", min: 0.5, max: 5, step: 0.1, value: 1.5 },
              { k: "PB", label: "P_B (atm)", min: 5, max: 40, step: 1, value: 20 },
              { k: "TA", label: "T_A (K)", min: 250, max: 500, step: 5, value: 293 },
              { k: "g", label: "γ", min: 1.1, max: 1.67, step: 0.01, value: 1.4 }
            ],
            run: function (v) {
              if (v.PB <= v.PA * 2) v.PB = v.PA * 2 + 1;
              var R = 8.32, Rl = 0.082057, Cv = R / (v.g - 1);
              var TB = v.TA * Math.pow(v.PB / v.PA, (v.g - 1) / v.g), TC = 2 * TB;
              var VA = Rl * v.TA / v.PA, VB = Rl * TB / v.PB, VC = 2 * VB;
              var Wab = Cv * (TB - v.TA), Wbc = -v.PB * 101325 * (VC - VB) * 1e-3, Wcd = -R * TC * Math.log(VA / VC);
              var Dbc = Cv * (TC - TB), Dda = Cv * (v.TA - TC);
              var Wnet = Wab + Wbc + Wcd, Qin = (Dbc - Wbc) - Wcd, eta = Qin > 0 ? -Wnet / Qin : 0;
              return {
                verdict: "Rendement η = " + (eta * 100).toFixed(1) + " %  ·  " + (73600 / Math.max(1, -Wnet) * 60).toFixed(0) + " cycles/min à 73,6 kW",
                level: "good",
                metrics: {
                  du: ["0 ✓", "good"],
                  eta: [(eta * 100).toFixed(1) + " %", "good"],
                  n: [(73600 / Math.max(1, -Wnet) * 60).toFixed(0) + " tr/min", "hot"]
                },
                rows: [
                  ["T_B / T_C (K)", TB.toFixed(0) + " / " + TC.toFixed(0)],
                  ["ΔU AB / BC / DA (J)", (Cv * (TB - v.TA)).toFixed(0) + " / " + Dbc.toFixed(0) + " / " + Dda.toFixed(0)],
                  ["W_net (J)", Wnet.toFixed(0)],
                  ["Q_in (J)", Qin.toFixed(0)],
                  ["η (%)", (eta * 100).toFixed(2)]
                ]
              };
            }
          }
        },

        /* -------- Exercice 2 : pompe à chaleur -------- */
        {
          id: "td4-ex2",
          title: "Ex. 2 — Pompe à chaleur de Carnot",
          subtitle: "Schéma de principe, COP, et nombre de kWh de chaleur par kWh électrique pour −4 °C / 26 °C.",
          tags: ["TD 4 · Exercice 2", "Corrigé animé"],
          td: { num: 4, ex: 2 },
          statement: [
            "<p>Une pompe à chaleur de Carnot chauffe une salle entre T_ext et T_int (extérieur froid, intérieur chaud).</p>",
            "<p>1. Schéma avec signes des Q et W, sources chaude et froide.<br>2. Expression du COP.<br>3. Combien de kWh de chaleur par kWh électrique ?<br>4. Application : T_ext = −4 °C, T_int = 26 °C.</p>"
          ],
          metrics: [
            { k: "cop", label: "COP", icon: "gauge" },
            { k: "qf", label: "Q_froid", icon: "activity" },
            { k: "qc", label: "Q_chaud", icon: "flame" }
          ],
          goals: [
            { step: 1, text: "Repérer les signes : W > 0, Q_F > 0, Q_C < 0" },
            { step: 2, text: "COP = Q_chaud/W" },
            { step: 3, text: "COP_max = T_int/(T_int − T_ext)" }
          ],
          steps: [
            {
              short: "Schéma",
              chapter: "setup",
              title: "La PAC prend Q_F dehors et rejette Q_C dedans",
              body: [
                "La machine reçoit du travail <code>W &gt; 0</code> (électricité), absorbe <code>Q_F &gt; 0</code> de la source froide (extérieur) et cède <code>Q_C = −(Q_F + W) &lt; 0</code> à la source chaude (salle).",
                "L'effet utile est la chaleur fournie à la salle : <code>|Q_C|</code>."
              ],
              formula: { label: "Premier principe", eq: "|Q_C| = Q_F + W" },
              metrics: { cop: ["À calculer", "warn"], qf: ["Q_F > 0", "good"], qc: ["Q_C < 0", "good"] },
              scene: {
                kind: "machine",
                title: "Pompe à chaleur (Carnot)",
                badge: "PAC",
                machine: {
                  mode: "pac",
                  hotTitle: "Salle (source chaude) T_int",
                  hotSub: "reçoit |Q_C| > 0",
                  coldTitle: "Extérieur (source froide) T_ext",
                  coldSub: "donne Q_F > 0",
                  engTitle: "PAC",
                  engSub: "Carnot inversé",
                  qHotLabel: "Q_C < 0 (rejeté)",
                  qColdLabel: "Q_F > 0 (prélevé)",
                  wLabel: "W > 0 (reçu)",
                  wSub: "électricité"
                }
              }
            },
            {
              short: "COP",
              chapter: "solution",
              title: "Le coefficient de performance",
              body: [
                "Par définition, <code>COP = chaleur utile / travail consommé = |Q_C|/W</code>.",
                "Pour un cycle de Carnot réversible, <code>Q_C/T_int + Q_F/T_ext = 0</code> (égalité de Clausius)."
              ],
              formula: { label: "COP", eq: "COP = |Q_C|/W = T_int/(T_int − T_ext)" },
              metrics: { cop: ["T_int/(T_int−T_ext)", "good"], qf: ["Q_F > 0", "good"], qc: ["|Q_C| = Q_F+W", "good"] },
              scene: {
                kind: "board",
                title: "Dérivation du COP",
                badge: "Question 2",
                rows: [
                  { t: "COP = |Q_C| / W", size: 14, tone: "hot" },
                  { t: "Clausius : Q_F/T_ext = |Q_C|/T_int", size: 12.5 },
                  { t: "W = |Q_C| − Q_F = |Q_C|(1 − T_ext/T_int)", size: 12 },
                  { t: "COP = 1 / (1 − T_ext/T_int) = T_int/(T_int − T_ext)", size: 12, tone: "good" }
                ]
              }
            },
            {
              short: "kWh",
              chapter: "solution",
              title: "Le COP est le nombre de kWh de chaleur par kWh électrique",
              body: [
                "Si <code>W = 1 kWh</code> d'électricité, la chaleur fournie est <code>|Q_C| = COP × 1 kWh</code>.",
                "Plus l'écart de température est petit, plus le COP est grand : une PAC est efficace quand il ne fait pas trop froid dehors."
              ],
              formula: { label: "Interprétation", eq: "1 kWh électrique → COP kWh de chaleur" },
              metrics: { cop: ["≈ 10", "good"], qf: ["Q_F > 0", "good"], qc: ["|Q_C| = 10 W", "good"] },
              scene: {
                kind: "board",
                title: "Application numérique",
                badge: "Question 4",
                rows: [
                  { t: "T_ext = −4 °C = 269 K · T_int = 26 °C = 299 K", size: 12.5 },
                  { t: "COP = 299/(299 − 269) = 299/30 ≈ 9,97", size: 13, tone: "good" },
                  { t: "≈ 10 kWh de chaleur pour 1 kWh électrique", size: 13, tone: "hot", bold: true }
                ]
              }
            },
            {
              short: "Bilan",
              chapter: "recap",
              title: "Un COP ~10, très au-dessus d'un chauffage électrique",
              body: [
                "Un radiateur électrique a un COP de 1 (1 kWh → 1 kWh de chaleur). La PAC de Carnot donne ~10 fois plus, car elle puise l'essentiel de l'énergie dans l'air extérieur.",
                "Le COP réel est plus faible (≤ 5 environ) à cause des irréversibilités."
              ],
              formula: { label: "Ordre de grandeur", eq: "COP_carnot ≈ 10  ≫  COP_radiateur = 1" },
              callout: { kind: "tip", title: "Attention", text: "Utilise toujours des températures en KELVIN dans le COP, jamais en °C (ici 269 K et 299 K)." },
              metrics: { cop: ["9,97", "good"], qf: ["Q_F > 0", "good"], qc: ["~10 kWh", "good"] },
              scene: {
                kind: "board",
                title: "Comparaison",
                badge: "COP ≈ 10",
                rows: [
                  { t: "PAC de Carnot : 1 kWh → 9,97 kWh", size: 13, tone: "good" },
                  { t: "Radiateur électrique : 1 kWh → 1 kWh", size: 13, tone: "muted" },
                  { t: "Gain d'un facteur ~10 en faveur de la PAC", size: 13, tone: "hot", bold: true }
                ]
              }
            }
          ],
          lab: {
            title: "Simulateur de COP",
            hint: "Change les températures extérieure et intérieure (en °C).",
            inputs: [
              { k: "te", label: "T_ext (°C)", min: -30, max: 20, step: 1, value: -4 },
              { k: "ti", label: "T_int (°C)", min: 15, max: 40, step: 1, value: 26 }
            ],
            run: function (v) {
              if (v.ti <= v.te + 1) v.ti = v.te + 2;
              var Te = v.te + 273.15, Ti = v.ti + 273.15;
              var cop = Ti / (Ti - Te);
              return {
                verdict: "COP = " + cop.toFixed(2) + "  →  " + cop.toFixed(1) + " kWh de chaleur par kWh électrique",
                level: "good",
                metrics: {
                  cop: [cop.toFixed(2), "good"],
                  qf: ["Q_F = " + (cop - 1).toFixed(2) + " W", "cold"],
                  qc: ["|Q_C| = " + cop.toFixed(2) + " W", "hot"]
                },
                rows: [
                  ["T_ext (K)", Te.toFixed(2)],
                  ["T_int (K)", Ti.toFixed(2)],
                  ["COP = T_int/(T_int−T_ext)", cop.toFixed(3)],
                  ["Chaleur pour 1 kWh (kWh)", cop.toFixed(2)],
                  ["Prélevé dehors pour 1 kWh (kWh)", (cop - 1).toFixed(2)]
                ]
              };
            }
          }
        },

        /* -------- Exercice 3 : Carnot N2 -------- */
        {
          id: "td4-ex3",
          title: "Ex. 3 — Machine de Carnot au N₂",
          subtitle: "P = 500 kPa, T = 95 °C, V = 0,2 m³ : moles, chaleur, travail, rendement et optimisation.",
          tags: ["TD 4 · Exercice 3", "Corrigé animé"],
          td: { num: 4, ex: 3 },
          statement: [
            "<p>N₂ parfait : P = 500 kPa, T = 95 °C, V = 0,2 m³. Détente isotherme qui double V ; la détente adiabatique qui suit finit à 0 °C.</p>",
            "<p>1. Cycle (P,V). 2. Nombre de moles. 3. Chaleur absorbée. 4. Travail et rendement. 5. Vaut-il mieux +10 °C sur la source chaude ou −10 °C sur la source froide ?</p>"
          ],
          metrics: [
            { k: "n", label: "Moles", icon: "activity" },
            { k: "q", label: "Q absorbée", icon: "flame" },
            { k: "eta", label: "Rendement", icon: "gauge" }
          ],
          goals: [
            { step: 1, text: "n = PV/(RT) avec T en K" },
            { step: 2, text: "Q_C = PV ln 2 à T_C constante" },
            { step: 3, text: "η = 1 − T_F/T_C" },
            { step: 4, text: "Comparer les deux optimisations" }
          ],
          steps: [
            {
              short: "Le cycle",
              chapter: "setup",
              title: "Carnot moteur : deux isothermes, deux adiabatiques",
              body: [
                "A→B détente isotherme à <code>T_C = 368 K</code> avec V doublé, B→C détente adiabatique jusqu'à <code>T_F = 273 K</code>, C→D compression isotherme à T_F, D→A compression adiabatique.",
                "Le rendement ne dépend que des deux températures."
              ],
              formula: { label: "Températures", eq: "T_C = 95 + 273 = 368 K · T_F = 0 + 273 = 273 K" },
              metrics: { n: ["À calculer", "warn"], q: ["À calculer", "warn"], eta: ["À calculer", "warn"] },
              scene: {
                kind: "pv",
                title: "Cycle de Carnot (N₂)",
                badge: "Carnot",
                pv: {
                  vMin: 0.1, vMax: 1.8, pMin: 0, pMax: 8,
                  isotherms: [{ k: 1, label: "T_C" }, { k: 0.5, label: "T_F" }],
                  curves: [
                    { points: D.isoPts(1, 0.4, 0.8), tone: "hot", arrow: true, draw: true, label: "A→B isotherme" },
                    { points: D.adiPts(1, 1.4, 0.8, 1.5), tone: "good", arrow: true, draw: true, label: "B→C adia." },
                    { points: D.isoPts(0.5, 1.5, 0.75), tone: "cold", arrow: true, dashed: true, label: "C→D isotherme" },
                    { points: D.adiPts(0.5, 1.4, 0.75, 0.4), tone: "work", arrow: true, dashed: true, label: "D→A adia." }
                  ],
                  points: [
                    { v: 0.4, p: 2.5, label: "A", active: true, dx: -18, dy: -4 },
                    { v: 0.8, p: 1.25, label: "B", dx: 8, dy: -4 },
                    { v: 1.5, p: 0.33, label: "C", dx: 8, dy: 12 },
                    { v: 0.75, p: 0.67, label: "D", done: true, dx: -18, dy: -6 }
                  ]
                }
              }
            },
            {
              short: "Moles",
              chapter: "solution",
              title: "n ≈ 32,6 mol",
              body: [
                "On applique l'équation d'état à l'état initial, en convertissant la température en kelvin : <code>T = 95 + 273 = 368 K</code>.",
                "<code>n = PV/(RT) = 5×10⁵ × 0,2 / (8,32 × 368) ≈ 32,6 mol</code>."
              ],
              formula: { label: "Calcul", eq: "n = 100 000 / (8,32 × 368) ≈ 32,65 mol" },
              metrics: { n: ["32,6 mol", "good"], q: ["À calculer", "warn"], eta: ["À calculer", "warn"] },
              scene: {
                kind: "board",
                title: "Nombre de moles",
                badge: "Question 2",
                rows: [
                  { t: "P = 500 kPa = 5×10⁵ Pa", size: 13 },
                  { t: "V = 0,2 m³ · T = 368 K", size: 13 },
                  { t: "n = PV/(RT) = 10⁵/(8,32×368) = 32,65 mol", size: 12.5, tone: "good" }
                ]
              }
            },
            {
              short: "Q absorbée",
              chapter: "solution",
              title: "Q_C = PV ln 2 ≈ 69,3 kJ",
              body: [
                "Sur l'isotherme à T_C, <code>ΔU = 0</code> et <code>Q = −W = nRT_C ln(V_B/V_A) = PV ln 2</code>.",
                "Le produit PV initial vaut <code>5×10⁵ × 0,2 = 10⁵ J</code>, donc <code>Q_C ≈ 69,3 kJ</code>."
              ],
              formula: { label: "Chaleur", eq: "Q_C = nRT_C ln 2 = PV ln 2 ≈ 69,3 kJ" },
              metrics: { n: ["32,6 mol", "good"], q: ["69,3 kJ", "hot"], eta: ["À calculer", "warn"] },
              scene: {
                kind: "board",
                title: "Chaleur absorbée",
                badge: "Question 3",
                rows: [
                  { t: "A→B isotherme à T_C : ΔU = 0", size: 12.5 },
                  { t: "Q_C = −W = nRT_C ln(V_B/V_A)", size: 13 },
                  { t: "Q_C = PV ln 2 = 10⁵ × 0,693 = 69 315 J", size: 12.5, tone: "hot" }
                ]
              }
            },
            {
              short: "W et η",
              chapter: "solution",
              title: "W ≈ 17,9 kJ et η ≈ 25,8 %",
              body: [
                "Pour Carnot, <code>Q_F/Q_C = T_F/T_C</code>, donc <code>W = Q_C(1 − T_F/T_C)</code>.",
                "Le rendement vaut <code>η = 1 − 273/368 ≈ 0,258</code>."
              ],
              formula: { label: "Bilan", eq: "W = Q_C·η ≈ 69315 × 0,258 ≈ 17,9 kJ" },
              metrics: { n: ["32,6 mol", "good"], q: ["69,3 kJ", "good"], eta: ["25,8 %", "good"] },
              scene: {
                kind: "machine",
                title: "Moteur de Carnot",
                badge: "η = 25,8 %",
                machine: {
                  mode: "moteur",
                  hotTitle: "Source chaude T_C = 368 K",
                  hotSub: "Q_C = 69,3 kJ",
                  coldTitle: "Source froide T_F = 273 K",
                  coldSub: "Q_F = 51,4 kJ",
                  engTitle: "N₂",
                  engSub: "Carnot",
                  qHotLabel: "Q_C > 0",
                  qColdLabel: "Q_F < 0",
                  wLabel: "W = −17,9 kJ",
                  wSub: "produit"
                }
              }
            },
            {
              short: "Optimisation",
              chapter: "recap",
              title: "Mieux vaut refroidir la source froide",
              body: [
                "Option 1 : <code>T_C + 10 → η = 1 − 273/378 ≈ 27,8 %</code>. Option 2 : <code>T_F − 10 → η = 1 − 263/368 ≈ 28,5 %</code>.",
                "Baisser T_F de 10 K est plus efficace, car la variation relative est plus grande au dénominateur froid."
              ],
              formula: { label: "Comparaison", eq: "η(F−10) ≈ 28,5 %  >  η(C+10) ≈ 27,8 %" },
              callout: { kind: "tip", title: "Astuce", text: "η = 1 − T_F/T_C : pour un même ΔT, agir sur le plus petit dénominateur (T_F) rapporte plus." },
              metrics: { n: ["32,6 mol", "good"], q: ["69,3 kJ", "good"], eta: ["28,5 % optimal", "good"] },
              scene: {
                kind: "board",
                title: "Deux stratégies",
                badge: "Froid gagne",
                rows: [
                  { t: "Référence : η = 1 − 273/368 = 25,8 %", size: 12.5 },
                  { t: "T_C +10 K (378 K) : η = 27,8 %", size: 13, tone: "hot" },
                  { t: "T_F −10 K (263 K) : η = 28,5 %", size: 13, tone: "cold", bold: true },
                  { t: "⇒ diminuer la source froide est le meilleur choix", size: 12.5, tone: "good" }
                ]
              }
            }
          ],
          lab: {
            title: "Simulateur Carnot N₂",
            hint: "Change P, V et les deux températures ; l'optimisation se recalcule.",
            inputs: [
              { k: "P", label: "P (kPa)", min: 100, max: 1000, step: 50, value: 500 },
              { k: "V", label: "V (m³)", min: 0.05, max: 1, step: 0.05, value: 0.2 },
              { k: "TC", label: "T chaude (°C)", min: 40, max: 300, step: 5, value: 95 },
              { k: "TF", label: "T froide (°C)", min: -50, max: 30, step: 5, value: 0 }
            ],
            run: function (v) {
              if (v.TF >= v.TC - 10) v.TF = v.TC - 15;
              var R = 8.32, TC = v.TC + 273.15, TF = v.TF + 273.15;
              var n = v.P * 1000 * v.V / (R * TC), Q = v.P * 1000 * v.V * Math.log(2);
              var eta = 1 - TF / TC, W = Q * eta;
              var etaUp = 1 - TF / (TC + 10), etaDown = 1 - (TF - 10) / TC;
              return {
                verdict: "η = " + (eta * 100).toFixed(1) + " % · meilleur choix : " + (etaDown > etaUp ? "refroidir T_F de 10 K" : "chauffer T_C de 10 K"),
                level: "good",
                metrics: {
                  n: [n.toFixed(1) + " mol", "good"],
                  q: [(Q / 1000).toFixed(1) + " kJ", "hot"],
                  eta: [(eta * 100).toFixed(1) + " %", "good"]
                },
                rows: [
                  ["n (mol)", n.toFixed(2)],
                  ["Q_C (kJ)", (Q / 1000).toFixed(2)],
                  ["W (kJ)", (W / 1000).toFixed(2)],
                  ["η actuel (%)", (eta * 100).toFixed(2)],
                  ["η si T_C+10 (%)", (etaUp * 100).toFixed(2)],
                  ["η si T_F−10 (%)", (etaDown * 100).toFixed(2)]
                ]
              };
            }
          }
        },

        /* -------- Exercice 4 : machine frigorifique -------- */
        {
          id: "td4-ex4",
          title: "Ex. 4 — Machine frigorifique et glace",
          subtitle: "0 °C côté glace, 27 °C côté foyer, 50 J par gramme de glace formée : Q cédé et réversibilité.",
          tags: ["TD 4 · Exercice 4", "Corrigé animé"],
          td: { num: 4, ex: 4 },
          statement: [
            "<p>Une machine frigorifique extrait de la chaleur d'un mélange eau/glace à 0 °C et cède de la chaleur à un foyer à 27 °C. Pour chaque gramme de glace formé, elle consomme W = 50 J. L_f = 334×10³ J/kg.</p>",
            "<p>1. Chaleur cédée au foyer par cycle ?<br>2. La machine est-elle réversible ? Justifier.</p>"
          ],
          metrics: [
            { k: "qf", label: "Q prélevé", icon: "thermometer" },
            { k: "qc", label: "Q cédé", icon: "flame" },
            { k: "rev", label: "Réversibilité", icon: "check" }
          ],
          goals: [
            { step: 1, text: "Q_F = mL_f = 334 J par gramme" },
            { step: 2, text: "Q_C = Q_F + W = 384 J" },
            { step: 3, text: "Comparer COP réel et COP de Carnot" }
          ],
          steps: [
            {
              short: "Q cédé",
              chapter: "solution",
              title: "384 J cédés au foyer par gramme de glace",
              body: [
                "Pour former 1 g de glace à 0 °C, la machine doit retirer la chaleur latente de fusion : <code>Q_F = mL_f = 0,001 × 334000 = 334 J</code>.",
                "Elle consomme <code>W = 50 J</code>, donc d'après le 1er principe elle rejette <code>Q_C = Q_F + W = 384 J</code>."
              ],
              formula: { label: "Bilan", eq: "Q_C = Q_F + W = 334 + 50 = 384 J" },
              metrics: { qf: ["334 J", "cold"], qc: ["384 J", "hot"], rev: ["À tester", "warn"] },
              scene: {
                kind: "machine",
                title: "Machine frigorifique",
                badge: "Q_C = 384 J",
                machine: {
                  mode: "frigo",
                  hotTitle: "Foyer chaud T_C = 300 K",
                  hotSub: "reçoit 384 J",
                  coldTitle: "Eau + glace T_F = 273 K",
                  coldSub: "donne 334 J",
                  engTitle: "Frigo",
                  engSub: "par gramme",
                  qHotLabel: "Q_C < 0",
                  qColdLabel: "Q_F > 0",
                  wLabel: "W = +50 J",
                  wSub: "consommé"
                }
              }
            },
            {
              short: "COP réel",
              chapter: "solution",
              title: "COP réel = 334/50 = 6,68",
              body: [
                "Pour une machine frigorifique, <code>COP = Q_F/W</code> (chaleur extraite / travail consommé).",
                "Ici <code>COP = 334/50 = 6,68</code>."
              ],
              formula: { label: "COP réel", eq: "COP = 334/50 = 6,68" },
              metrics: { qf: ["334 J", "good"], qc: ["384 J", "good"], rev: ["COP réel 6,68", "warn"] },
              scene: {
                kind: "board",
                title: "COP de la machine",
                badge: "COP = 6,68",
                rows: [
                  { t: "Effet utile : Q_F = 334 J (chaleur extraite)", size: 12.5, tone: "cold" },
                  { t: "Coût : W = 50 J", size: 12.5, tone: "hot" },
                  { t: "COP = Q_F/W = 334/50 = 6,68", size: 13, tone: "good" }
                ]
              }
            },
            {
              short: "Réversibilité",
              chapter: "recap",
              title: "COP_carnot = 10,1 > 6,68 : la machine est irréversible",
              body: [
                "Le COP maximal de Carnot entre 273 K et 300 K vaut <code>T_F/(T_C − T_F) = 273/27 ≈ 10,1</code>.",
                "Le COP réel (6,68) est plus faible : la machine est <strong>irréversible</strong>. Vérification entropique : <code>ΔS = −334/273 + 384/300 ≈ +0,057 J/K &gt; 0</code>."
              ],
              formula: { label: "Conclusion", eq: "6,68 < 10,1 ⇒ irréversible ; ΔS_univ ≈ +0,057 J/K > 0" },
              callout: { kind: "warn", title: "Piège", text: "Pour un frigo, le COP utilise Q_F (chaleur extraite), pas Q_C. Pour une PAC, il utilise |Q_C| (chaleur fournie)." },
              metrics: { qf: ["334 J", "good"], qc: ["384 J", "good"], rev: ["Irréversible ✗", "good"] },
              scene: {
                kind: "board",
                title: "Test de réversibilité",
                badge: "Irréversible",
                badgeFill: "var(--red-soft)",
                rows: [
                  { t: "COP_Carnot = 273/(300−273) = 273/27 = 10,12", size: 12.5, tone: "cold" },
                  { t: "COP_réel = 6,68 < 10,12", size: 13, tone: "bad" },
                  { t: "ΔS_univ = −334/273,15 + 384/300,15", size: 12 },
                  { t: "= −1,223 + 1,279 = +0,057 J/K > 0", size: 12.5, tone: "good", bold: true },
                  { t: "⇒ machine irréversible, second principe respecté ✓", size: 12 }
                ]
              }
            }
          ],
          lab: {
            title: "Simulateur du frigo",
            hint: "Change le travail consommé par gramme et les deux températures.",
            inputs: [
              { k: "W", label: "W par gramme (J)", min: 10, max: 120, step: 5, value: 50 },
              { k: "Tf", label: "T froide (°C)", min: -20, max: 20, step: 1, value: 0 },
              { k: "Tc", label: "T chaude (°C)", min: 10, max: 80, step: 1, value: 27 }
            ],
            run: function (v) {
              if (v.Tc <= v.Tf + 2) v.Tc = v.Tf + 3;
              var TF = v.Tf + 273.15, TC = v.Tc + 273.15;
              var QF = 334, QC = QF + v.W, cop = QF / v.W, copMax = TF / (TC - TF);
              var ds = -QF / TF + QC / TC;
              return {
                verdict: cop <= copMax + 1e-9 ? "Réversible possible : COP réel ≤ COP Carnot ✓" : "Impossible : COP réel > COP Carnot ✗",
                level: cop <= copMax + 1e-9 ? "good" : "bad",
                metrics: {
                  qf: [QF + " J", "cold"],
                  qc: [QC + " J", "hot"],
                  rev: [cop <= copMax + 1e-9 ? "COP ≤ Carnot ✓" : "COP > Carnot ✗", cop <= copMax ? "good" : "bad"]
                },
                rows: [
                  ["Q_F (J/g)", QF],
                  ["Q_C = Q_F + W (J/g)", QC],
                  ["COP réel", cop.toFixed(3)],
                  ["COP Carnot", copMax.toFixed(3)],
                  ["ΔS univers (J/K/g)", ds.toFixed(4)],
                  ["Second principe", ds >= 0 ? "respecté ✓" : "violé ✗"]
                ]
              };
            }
          }
        }
      ]
    }
  ];
})();

(function () {
  "use strict";

  var D = window.Diagrams;

  window.THERMO_MODULES = [
    {
      id: "outils-math",
      num: "01",
      title: "Outils maths",
      color: "sand",
      lessons: [
        {
          id: "differentielles",
          title: "Différentielle & dérivées partielles",
          subtitle: "Comment décrire une petite variation df d'une fonction de plusieurs variables (P, V, T).",
          tags: ["Partie 1 · Cours animé", "TD 1"],
          metrics: [
            { k: "var", label: "Variables", icon: "activity" },
            { k: "df", label: "Différentielle", icon: "zap" },
            { k: "err", label: "Écart Δf − df", icon: "gauge" }
          ],
          legend: [["hot", "Tangente / variation linéaire df"], ["cold", "Courbe réelle f(x)"], ["work", "Terme résiduel ε(dx)"]],
          goals: [
            { step: 1, text: "Distinguer variation finie Δf et différentielle df" },
            { step: 2, text: "Calculer une dérivée partielle à variable fixée" },
            { step: 3, text: "Écrire df = (∂f/∂x)dx + (∂f/∂y)dy" }
          ],
          steps: [
            {
              short: "Variation Δf",
              chapter: "setup",
              title: "Partir d'un état x₀ vers x₀ + dx",
              body: [
                "En thermodynamique, une transformation fait varier les grandeurs d'état (<strong>P</strong>, <strong>V</strong>, <strong>T</strong>).",
                "Lorsque la variable passe de <code>x₀</code> à <code>x₀ + dx</code>, la fonction réelle varie de <code>Δf = f(x₀ + dx) − f(x₀)</code>."
              ],
              formula: { label: "Variation exacte", eq: "Δf = f(x₀ + dx) − f(x₀)" },
              metrics: { var: ["1 var (x)", "good"], df: ["À définir", "warn"], err: ["—", ""] },
              scene: { kind: "math", variant: "diff-1d", badge: "État initial", showDx: true }
            },
            {
              short: "Tangente df",
              chapter: "insight",
              title: "La différentielle df est l'approximation linéaire",
              body: [
                "Pour un accroissement infinitésimal <code>dx → 0</code>, on remplace localement la courbe par sa <strong>tangente</strong> de pente <code>f'(x₀)</code>.",
                "La variation le long de cette tangente est la <strong>différentielle</strong> : <code>df = f'(x₀) dx</code>."
              ],
              formula: { label: "Différentielle (1D)", eq: "df = f'(x₀) · dx" },
              callout: { kind: "tip", title: "À retenir", text: "L'écart Δf − df = ε(dx)·dx devient négligeable quand dx est très petit." },
              changes: ["+ Tracé de la tangente de pente f'(x₀)", "~ Remplacement local de Δf par df"],
              metrics: { var: ["1 var (x)", "good"], df: ["f'(x₀) dx", "good"], err: ["ε(dx) → 0", "good"] },
              scene: { kind: "math", variant: "diff-1d", badge: "Approximation", showDx: true, showTangent: true, showDelta: true }
            },
            {
              short: "2 variables",
              chapter: "technique",
              title: "Dérivée partielle : figer les autres variables",
              body: [
                "Une fonction d'état dépend souvent de <strong>deux</strong> variables indépendantes, par exemple <code>P(V, T) = nRT / V</code>.",
                "Pour calculer <code>(∂f/∂x)_y</code>, on dérive par rapport à <code>x</code> en traitant <code>y</code> comme une <strong>constante</strong>."
              ],
              formula: { label: "Dérivée partielle à y fixé", eq: "(∂f/∂x)_y = lim_{Δx→0} [f(x+Δx, y) − f(x, y)] / Δx" },
              metrics: { var: ["2 vars (x, y)", "good"], df: ["(∂f/∂x)_y dx", "hot"], err: ["y = cte", ""] },
              scene: { kind: "math", variant: "partial", badge: "Étape 1 : y fixe", stepX: true }
            },
            {
              short: "Diff. totale",
              chapter: "recap",
              title: "Superposition : la différentielle totale df",
              body: [
                "Quand <code>x</code> et <code>y</code> varient simultanément de <code>dx</code> et <code>dy</code>, la différentielle totale est la somme des deux contributions partielles.",
                "Exemple pour un gaz parfait : <code>dP = (nR/V) dT − (nRT/V²) dV</code>."
              ],
              formula: { label: "Différentielle totale", eq: "df = (∂f/∂x)_y dx + (∂f/∂y)_x dy" },
              changes: ["+ Ajout de (∂f/∂y)_x dy (à x constant)", "+ Somme vectorielle des deux variations"],
              metrics: { var: ["(x, y)", "good"], df: ["df totale", "good"], err: ["Ordre 1 exact", "good"] },
              scene: { kind: "math", variant: "partial", badge: "Bilan", stepX: true, stepY: true, total: true }
            }
          ]
        },
        {
          id: "dte",
          title: "Formes différentielles & DTE",
          subtitle: "Critère de Schwarz : distinguer une différentielle totale exacte (df) d'une forme quelconque (δω).",
          tags: ["Partie 1 · Cours animé", "TD 1 Ex. 3"],
          metrics: [
            { k: "schwarz", label: "Critère Schwarz", icon: "activity" },
            { k: "cycle", label: "Intégrale cyclique", icon: "replay" },
            { k: "type", label: "Nature", icon: "award" }
          ],
          legend: [["good", "Chemin 1 (DTE)"], ["cold", "Chemin 2 (DTE)"], ["hot", "Chemin 1 (Non DTE)"], ["work", "Chemin 2 (Non DTE)"]],
          goals: [
            { step: 1, text: "Appliquer le théorème de Schwarz : ∂P/∂y = ∂Q/∂x" },
            { step: 2, text: "Relier DTE et indépendance du chemin suivi" },
            { step: 3, text: "Intégrer une DTE pour retrouver f(x, y)" }
          ],
          steps: [
            {
              short: "Forme δω",
              chapter: "setup",
              title: "Écrire une forme différentielle à 2 variables",
              body: [
                "On note une forme différentielle générale <code>δω = P(x, y) dx + Q(x, y) dy</code>.",
                "Question cruciale du TD 1 : existe-t-il une fonction <code>f(x, y)</code> telle que <code>δω = df</code> ? Si oui, <code>δω</code> est une <strong>Différentielle Totale Exacte (DTE)</strong>."
              ],
              formula: { label: "Forme différentielle", eq: "δω = P(x, y) dx + Q(x, y) dy" },
              metrics: { schwarz: ["À tester", "warn"], cycle: ["∮ δω ?", ""], type: ["Forme", ""] },
              scene: { kind: "math", variant: "paths" }
            },
            {
              short: "Schwarz",
              chapter: "technique",
              title: "Le test des dérivées croisées (Schwarz)",
              body: [
                "Si <code>δω = df</code>, alors <code>P = ∂f/∂x</code> et <code>Q = ∂f/∂y</code>. Comme les dérivées secondes croisées d'une fonction régulière sont égales, on obtient le critère de Schwarz :",
                "<code>(∂P/∂y)_x = (∂Q/∂x)_y</code>. Si cette égalité est fausse, ce n'est <strong>pas</strong> une DTE !"
              ],
              formula: { label: "Condition nécessaire et suffisante (domaine simple)", eq: "(∂P/∂y)_x = (∂Q/∂x)_y" },
              callout: { kind: "warn", title: "Piège classique TD 1", text: "Pour ω₂ = (y² − 3x)dx + (1 + x²y)dy : ∂P/∂y = 2y ≠ ∂Q/∂x = 2xy ⇒ pas une DTE !" },
              metrics: { schwarz: ["∂P/∂y = ∂Q/∂x", "good"], cycle: ["∮ df = 0", "good"], type: ["Test exact", "good"] },
              scene: { kind: "math", variant: "paths" }
            },
            {
              short: "Intégration",
              chapter: "recap",
              title: "Retrouver la fonction f(x, y) par intégration",
              body: [
                "Une fois le critère vérifié (ex : <code>ω₁ = (x + (y+1)²)dx + 2x(y+1)dy</code>), on intègre <code>P</code> par rapport à <code>x</code> à <code>y</code> constant :",
                "<code>f(x, y) = ½x² + x(y+1)² + g(y)</code>, puis on dérive par rapport à <code>y</code> pour identifier <code>g'(y)</code>."
              ],
              formula: { label: "Méthode d'intégration", eq: "f(x,y) = ∫ P(x,y) dx + g(y)  puis  ∂f/∂y = Q" },
              changes: ["+ Indépendance totale du chemin A → B", "+ Sur tout cycle fermé : ∮ df = 0"],
              metrics: { schwarz: ["Égalité vérifiée", "good"], cycle: ["∮ df = 0", "good"], type: ["Fonction d'état", "good"] },
              scene: { kind: "math", variant: "paths" }
            }
          ]
        },
        {
          id: "fonctions-etat",
          title: "Fonctions d'état vs grandeurs de chemin",
          subtitle: "Pourquoi ΔU et ΔS ne dépendent que de A et B, alors que W et Q dépendent du trajet suivi.",
          tags: ["Lien Maths ↔ Thermo", "Examen"],
          metrics: [
            { k: "etat", label: "ΔU, ΔH, ΔS", icon: "award" },
            { k: "chemin", label: "W et Q", icon: "flame" },
            { k: "cycle", label: "Sur un cycle", icon: "replay" }
          ],
          legend: [["good", "Trajet ACB (isochore + isotherme)"], ["cold", "Trajet ADB (isotherme + isochore)"]],
          goals: [
            { step: 1, text: "Reconnaître dU, dH, dS comme des DTE (notées d)" },
            { step: 2, text: "Reconnaître δW, δQ comme des formes non exactes (notées δ)" },
            { step: 3, text: "Vérifier que W_ACB ≠ W_ADB mais ΔU_ACB = ΔU_ADB" }
          ],
          steps: [
            {
              short: "Deux trajets",
              chapter: "setup",
              title: "Aller de l'état A à l'état B par deux chemins (TD 2 Ex. 3)",
              body: [
                "Un gaz parfait passe de <code>A(V_A, T_A)</code> à <code>B(V_B, T_B)</code> soit via <code>C</code> (chauffage isochore puis détente isotherme), soit via <code>D</code> (détente isotherme puis chauffage isochore).",
                "Les états initial <code>A</code> et final <code>B</code> sont strictement identiques pour les deux trajets."
              ],
              metrics: { etat: ["ΔU_ACB = ΔU_ADB", "good"], chemin: ["À comparer", "warn"], cycle: ["—", ""] },
              scene: {
                kind: "pv",
                title: "TD 2 Ex. 3 : Chemins ACB vs ADB",
                badge: "2 chemins",
                pv: {
                  isotherms: [{ k: 2.8, label: "T_A" }, { k: 6.0, label: "T_B" }],
                  curves: [
                    { points: [[1.4, 2.0], [1.4, 4.3]], tone: "good", arrow: true, draw: true, label: "A→C (V cst)" },
                    { points: D.isoPts(6.0, 1.4, 3.6), tone: "good", arrow: true, draw: true, label: "C→B (T_B)" },
                    { points: D.isoPts(2.8, 1.4, 3.6), tone: "cold", arrow: true, dashed: true, label: "A→D (T_A)" },
                    { points: [[3.6, 0.78], [3.6, 1.67]], tone: "cold", arrow: true, dashed: true, label: "D→B (V cst)" }
                  ],
                  points: [
                    { v: 1.4, p: 2.0, label: "A", active: true, dx: -16, dy: 4 },
                    { v: 1.4, p: 4.3, label: "C", dx: -16, dy: -4 },
                    { v: 3.6, p: 0.78, label: "D", dx: 8, dy: 12 },
                    { v: 3.6, p: 1.67, label: "B", done: true, dx: 10, dy: -4 }
                  ]
                }
              }
            },
            {
              short: "Aire = |W|",
              chapter: "problem",
              title: "Le travail W dépend du chemin (aire sous la courbe)",
              body: [
                "Sur le trajet <code>A → C → B</code>, la détente isotherme se fait à haute pression (<code>T_B</code>) : l'aire balayée est <strong>grande</strong>.",
                "Sur <code>A → D → B</code>, elle se fait à basse pression (<code>T_A</code>) : l'aire est plus petite. Donc <code>|W_ACB| &gt; |W_ADB|</code> et <code>Q_ACB ≠ Q_ADB</code> !"
              ],
              formula: { label: "Grandeurs de chemin", eq: "δW et δQ ne sont PAS des DTE ⇒ W₁ ≠ W₂" },
              metrics: { etat: ["ΔU₁ = ΔU₂", "good"], chemin: ["W_ACB ≠ W_ADB", "bad"], cycle: ["∮ δW ≠ 0", "warn"] },
              scene: {
                kind: "pv",
                title: "Aire sous C→B plus grande que sous A→D",
                badge: "|W₁| > |W₂|",
                pv: {
                  areas: [
                    { points: D.isoPts(6.0, 1.4, 3.6), fill: "rgba(63,164,86,0.22)", label: "|W_ACB|", lx: 2.5, ly: 1.5, labelColor: "var(--good)" }
                  ],
                  curves: [
                    { points: [[1.4, 2.0], [1.4, 4.3]], tone: "good", arrow: true },
                    { points: D.isoPts(6.0, 1.4, 3.6), tone: "good", arrow: true, cur: true },
                    { points: D.isoPts(2.8, 1.4, 3.6), tone: "cold", arrow: true, dashed: true },
                    { points: [[3.6, 0.78], [3.6, 1.67]], tone: "cold", arrow: true, dashed: true }
                  ],
                  points: [
                    { v: 1.4, p: 2.0, label: "A", dx: -16, dy: 4 },
                    { v: 1.4, p: 4.3, label: "C", dx: -16, dy: -4 },
                    { v: 3.6, p: 0.78, label: "D", dx: 8, dy: 12 },
                    { v: 3.6, p: 1.67, label: "B", done: true, dx: 10, dy: -4 }
                  ]
                }
              }
            },
            {
              short: "Bilan ΔU",
              chapter: "recap",
              title: "La somme W + Q = ΔU reste identique",
              body: [
                "Même si <code>W</code> et <code>Q</code> changent séparément, leur somme <code>W + Q</code> est exactement la même sur les deux chemins !",
                "C'est la signature d'une <strong>fonction d'état</strong> : <code>ΔU = U(B) − U(A)</code> ne dépend que des points extrêmes."
              ],
              formula: { label: "Invariance de la fonction d'état", eq: "W_ACB + Q_ACB = W_ADB + Q_ADB = ΔU(A→B)" },
              callout: { kind: "info", title: "Notation", text: "On écrit toujours dU, dH, dS (d droit = DTE) et δW, δQ (delta = échange élémentaire dépendant du chemin)." },
              metrics: { etat: ["ΔU = U_B − U_A", "good"], chemin: ["W₁ ≠ W₂, Q₁ ≠ Q₂", "warn"], cycle: ["∮ dU = 0", "good"] },
              scene: {
                kind: "pv",
                title: "ΔU = W + Q indépendant du chemin",
                badge: "Fonction d'état",
                pv: {
                  curves: [
                    { points: [[1.4, 2.0], [1.4, 4.3]], tone: "good", arrow: true },
                    { points: D.isoPts(6.0, 1.4, 3.6), tone: "good", arrow: true },
                    { points: D.isoPts(2.8, 1.4, 3.6), tone: "cold", arrow: true },
                    { points: [[3.6, 0.78], [3.6, 1.67]], tone: "cold", arrow: true }
                  ],
                  points: [
                    { v: 1.4, p: 2.0, label: "A (U_A)", active: true, dx: 10, dy: 6 },
                    { v: 3.6, p: 1.67, label: "B (U_B)", done: true, dx: 10, dy: -6 }
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: "vocabulaire-gp",
      num: "02",
      title: "Vocabulaire",
      color: "orange",
      lessons: [
        {
          id: "systeme-etat",
          title: "Système, état & principe zéro",
          subtitle: "Frontières ouvertes, fermées ou isolées, variables intensives/extensives et équilibre thermique.",
          tags: ["Partie 2 · Cours animé"],
          metrics: [
            { k: "mat", label: "Matière dm", icon: "activity" },
            { k: "ene", label: "Énergie W, Q", icon: "flame" },
            { k: "eq", label: "Équilibre", icon: "thermometer" }
          ],
          legend: [["good", "Échange de matière"], ["hot", "Échange d'énergie (W, Q)"]],
          goals: [
            { step: 1, text: "Classer un système : ouvert, fermé ou isolé" },
            { step: 2, text: "Distinguer variables intensives (P, T) et extensives (V, m, n, U)" },
            { step: 3, text: "Énoncer le principe zéro de la thermométrie" }
          ],
          steps: [
            {
              short: "3 systèmes",
              chapter: "setup",
              title: "Délimiter le système par rapport au milieu extérieur",
              body: [
                "L'univers se divise en deux : le <strong>système</strong> (ce qu'on étudie) et le <strong>milieu extérieur</strong> (le reste).",
                "Selon la nature de la frontière, un système est <strong>ouvert</strong> (échange matière + énergie), <strong>fermé</strong> (énergie seule) ou <strong>isolé</strong> (aucun échange)."
              ],
              metrics: { mat: ["Selon paroi", ""], ene: ["W et Q", "hot"], eq: ["—", ""] },
              scene: { kind: "system", variant: "types", active: "all" }
            },
            {
              short: "Fermé / Isolé",
              chapter: "insight",
              title: "Le gaz dans un cylindre est un système fermé",
              body: [
                "Dans 95% des exercices de Thermodynamique I, on étudie <code>n</code> moles de gaz enfermées par un piston mobile : <strong>système fermé</strong> (<code>dm = 0</code>).",
                "Si la paroi est de plus rigide et calorifugée (adiabatique), le système devient <strong>isolé</strong> (<code>W = 0, Q = 0</code>)."
              ],
              formula: { label: "Variables d'état", eq: "Intensives : P, T, ρ (indép. de la taille)  |  Extensives : V, m, n, U, S" },
              callout: { kind: "tip", title: "Astuce", text: "Le rapport de deux grandeurs extensives est toujours intensif (ex : volume molaire V_m = V/n)." },
              metrics: { mat: ["dm = 0 (fermé)", "good"], ene: ["Isolé : 0", "cold"], eq: ["Variables P,V,T", "good"] },
              scene: { kind: "system", variant: "types", active: "closed" }
            },
            {
              short: "Principe zéro",
              chapter: "recap",
              title: "Principe zéro : définition de la température T",
              body: [
                "Si deux corps <code>A</code> et <code>B</code> sont séparément en équilibre thermique avec un troisième corps <code>C</code> (le thermomètre), alors ils sont en équilibre thermique entre eux.",
                "Cette relation d'équivalence définit une grandeur intensive universelle : la <strong>température</strong> <code>T(K) = θ(°C) + 273,15</code>."
              ],
              formula: { label: "Température absolue (SI)", eq: "T (K) = θ (°C) + 273,15" },
              metrics: { mat: ["—", ""], ene: ["Q_net = 0", "good"], eq: ["T_A = T_B = T_C", "good"] },
              scene: { kind: "system", variant: "zero" }
            }
          ]
        },
        {
          id: "gaz-parfait",
          title: "Gaz parfait & transformations usuelles",
          subtitle: "Équation d'état PV = nRT et signature des 3 transformations à paramètre fixé.",
          tags: ["Partie 2 · TD 2"],
          metrics: [
            { k: "loi", label: "Loi d'état", icon: "gauge" },
            { k: "temp", label: "Température T", icon: "thermometer" },
            { k: "pente", label: "Courbe (P,V)", icon: "activity" }
          ],
          legend: [["hot", "Isotherme (T = cte)"], ["good", "Isobare (P = cte)"], ["cold", "Isochore (V = cte)"]],
          goals: [
            { step: 1, text: "Utiliser PV = nRT en unités SI (Pa, m³, K)" },
            { step: 2, text: "Tracer isochore, isobare et isotherme en (P, V)" },
            { step: 3, text: "Appliquer P₁V₁/T₁ = P₂V₂/T₂" }
          ],
          steps: [
            {
              short: "PV = nRT",
              chapter: "setup",
              title: "Le modèle du gaz parfait (molécules ponctuelles)",
              body: [
                "À basse pression, les molécules n'interagissent pas entre elles. L'état d'équilibre est entièrement relié par l'équation de Clapeyron : <code>PV = nRT</code>.",
                "Attention aux unités SI : <code>P</code> en Pascals (<code>1 bar = 10⁵ Pa</code>), <code>V</code> en m³ (<code>1 L = 10⁻³ m³</code>), <code>R = 8,314 J·mol⁻¹·K⁻¹</code>."
              ],
              formula: { label: "Équation d'état du gaz parfait", eq: "P · V = n · R · T   ⇒   P₁V₁ / T₁ = P₂V₂ / T₂" },
              metrics: { loi: ["PV = nRT", "good"], temp: ["300 K", ""], pente: ["Piston libre", ""] },
              scene: {
                kind: "pv-piston",
                badge: "Gaz parfait",
                pv: {
                  isotherms: [{ k: 3.0, label: "T₁" }, { k: 5.5, label: "T₂" }],
                  points: [{ v: 2.0, p: 1.5, label: "A", active: true, proj: true, vLab: "V₁", pLab: "P₁" }]
                },
                piston: { level: 0.48, temp: "warm", weights: 2, caption: "Équilibre (P₁, V₁, T₁)" }
              }
            },
            {
              short: "Isobare",
              chapter: "technique",
              title: "Transformation isobare : P = constante (Loi de Charles)",
              body: [
                "On chauffe le gaz en laissant le piston monter librement sous une pression extérieure constante (mêmes masses posées dessus).",
                "Le volume augmente proportionnellement à <code>T</code> : <code>V / T = cte</code>. En diagramme <code>(P, V)</code>, c'est un segment <strong>horizontal</strong>."
              ],
              formula: { label: "Isobare (P = cte)", eq: "V₁ / T₁ = V₂ / T₂" },
              changes: ["+ Pression P constante", "~ Volume V et Température T augmentent ensemble"],
              metrics: { loi: ["V/T = cte", "good"], temp: ["T₁ → 2T₁", "hot"], pente: ["Horizontale", "good"] },
              scene: {
                kind: "pv-piston",
                badge: "P = cte",
                pv: {
                  isotherms: [{ k: 3.0, label: "T₁" }, { k: 6.0, label: "2T₁" }],
                  curves: [{ points: [[1.5, 2.0], [3.0, 2.0]], tone: "good", arrow: true, draw: true, label: "Isobare" }],
                  points: [
                    { v: 1.5, p: 2.0, label: "1", done: true, proj: true, vLab: "V₁", pLab: "P₀" },
                    { v: 3.0, p: 2.0, label: "2", active: true, proj: true, vLab: "2V₁" }
                  ]
                },
                piston: { level: 0.78, temp: "hot", weights: 2, heat: "in", workDir: "up", caption: "Chauffage isobare" }
              }
            },
            {
              short: "Isochore",
              chapter: "technique",
              title: "Transformation isochore : V = constante (Gay-Lussac)",
              body: [
                "On bloque le piston : le volume <code>V</code> ne peut plus bouger. En refroidissant ou chauffant, la pression suit <code>P / T = cte</code>.",
                "Sur le diagramme <code>(P, V)</code>, c'est une droite <strong>verticale</strong> : comme <code>dV = 0</code>, aucun travail mécanique n'est échangé (<code>W = 0</code>)."
              ],
              formula: { label: "Isochore (V = cte)", eq: "P₁ / T₁ = P₂ / T₂   et   W = 0" },
              metrics: { loi: ["P/T = cte", "good"], temp: ["T₂ → T₁", "cold"], pente: ["Verticale (W=0)", "cold"] },
              scene: {
                kind: "pv-piston",
                badge: "V = cte",
                pv: {
                  isotherms: [{ k: 2.0, label: "T₁" }, { k: 4.5, label: "T₂" }],
                  curves: [{ points: [[2.0, 2.25], [2.0, 1.0]], tone: "cold", arrow: true, draw: true, label: "Isochore" }],
                  points: [
                    { v: 2.0, p: 2.25, label: "1", done: true },
                    { v: 2.0, p: 1.0, label: "2", active: true }
                  ]
                },
                piston: { level: 0.5, temp: "cold", heat: "out", heatLabel: "Q < 0 (piston bloqué)", caption: "Refroidissement isochore" }
              }
            },
            {
              short: "Isotherme",
              chapter: "recap",
              title: "Transformation isotherme : T = constante (Boyle-Mariotte)",
              body: [
                "Le gaz reste en contact avec un thermostat à <code>T = cte</code> pendant qu'on le détend ou comprime lentement.",
                "On obtient l'hyperbole <code>P · V = cte</code>. Plus on comprime (<code>V ↓</code>), plus la pression monte (<code>P ↑</code>)."
              ],
              formula: { label: "Isotherme (T = cte)", eq: "P₁ · V₁ = P₂ · V₂" },
              metrics: { loi: ["PV = cte", "good"], temp: ["T = cte", "good"], pente: ["Hyperbole", "hot"] },
              scene: {
                kind: "pv-piston",
                badge: "T = cte",
                pv: {
                  curves: [{ points: D.isoPts(4.8, 1.1, 4.2), tone: "hot", arrow: true, draw: true, label: "PV = cte" }],
                  points: [
                    { v: 1.1, p: 4.36, label: "1", done: true, proj: true, vLab: "V₁", pLab: "P₁" },
                    { v: 4.2, p: 1.14, label: "2", active: true, proj: true, vLab: "V₂", pLab: "P₂" }
                  ]
                },
                piston: { level: 0.8, temp: "warm", heat: "in", heatLabel: "Thermostat T = cte", workDir: "up", caption: "Détente isotherme" }
              }
            }
          ]
        },
        {
          id: "travail-pression",
          title: "Travail mécanique & forces de pression",
          subtitle: "Convention de signe, intégrale W = −∫ P_ext dV et comparaison réversible vs irréversible.",
          tags: ["Partie 2 & 3 · Fondamental"],
          metrics: [
            { k: "dw", label: "δW", icon: "zap" },
            { k: "signe", label: "Signe de W", icon: "activity" },
            { k: "type", label: "Mode", icon: "gauge" }
          ],
          legend: [["work", "Aire |W| = ∫ P dV"], ["hot", "Compression (W > 0)"], ["cold", "Détente (W < 0)"]],
          goals: [
            { step: 1, text: "Maîtriser le signe de δW = −P_ext dV" },
            { step: 2, text: "Calculer W pour isobare, isochore et isotherme" },
            { step: 3, text: "Différencier détente réversible et brusque (irréversible)" }
          ],
          steps: [
            {
              short: "Définition δW",
              chapter: "setup",
              title: "Pourquoi y a-t-il un signe moins dans δW = −P_ext dV ?",
              body: [
                "La convention du physicien place le point de vue <strong>dans le système</strong> : ce que le gaz <em>reçoit</em> est positif (<code>+</code>), ce qu'il <em>fournit</em> est négatif (<code>−</code>).",
                "Lors d'une compression, le volume diminue (<code>dV &lt; 0</code>) et le gaz reçoit du travail : <code>δW = −P_ext · dV &gt; 0</code> !"
              ],
              formula: { label: "Travail élémentaire des forces de pression", eq: "δW = − P_ext · dV" },
              callout: { kind: "warn", title: "Toujours P_ext !", text: "La formule générale utilise P_ext (pression extérieure). On ne remplace P_ext par P du gaz que si la transformation est quasi-statique/réversible !" },
              metrics: { dw: ["−P_ext dV", "good"], signe: ["Compression > 0", "hot"], type: ["Général", ""] },
              scene: {
                kind: "pv-piston",
                badge: "Convention",
                pv: {
                  areas: [{ points: D.isoPts(4.5, 1.4, 3.6), fill: "rgba(124,99,208,0.22)", label: "Aire = |W|", lx: 2.5, ly: 0.9 }],
                  curves: [{ points: D.isoPts(4.5, 3.6, 1.4), tone: "hot", arrow: true, draw: true, label: "Compression" }],
                  points: [
                    { v: 3.6, p: 1.25, label: "1", done: true },
                    { v: 1.4, p: 3.21, label: "2", active: true }
                  ]
                },
                piston: { level: 0.35, temp: "hot", weights: 3, workDir: "down", caption: "dV < 0 ⇒ W > 0 (reçu)" }
              }
            },
            {
              short: "Détente rév.",
              chapter: "technique",
              title: "Détente isotherme réversible : W = −nRT ln(V₂/V₁)",
              body: [
                "Si la détente est réversible (suite continue d'états d'équilibre), alors à chaque instant <code>P_ext = P = nRT / V</code>.",
                "On intègre entre <code>V₁</code> et <code>V₂</code> : <code>W_rév = −∫ (nRT/V) dV = −nRT ln(V₂/V₁) &lt; 0</code>. Le gaz pousse le piston et fournit du travail."
              ],
              formula: { label: "Travail isotherme réversible", eq: "W_rév = − nRT ln(V₂ / V₁) = nRT ln(P₂ / P₁)" },
              metrics: { dw: ["−(nRT/V) dV", "good"], signe: ["Détente < 0", "cold"], type: ["Réversible", "good"] },
              scene: {
                kind: "pv-piston",
                badge: "Réversible",
                pv: {
                  areas: [{ points: D.isoPts(4.5, 1.4, 3.6), fill: "rgba(47,134,206,0.22)", label: "W_rév (max fourni)", lx: 2.5, ly: 0.85, labelColor: "var(--cold)" }],
                  curves: [{ points: D.isoPts(4.5, 1.4, 3.6), tone: "cold", arrow: true, draw: true }],
                  points: [
                    { v: 1.4, p: 3.21, label: "1", done: true },
                    { v: 3.6, p: 1.25, label: "2", active: true }
                  ]
                },
                piston: { level: 0.8, temp: "warm", weights: 1, workDir: "up", caption: "dV > 0 ⇒ W < 0 (fourni)" }
              }
            },
            {
              short: "Irréversible",
              chapter: "tradeoff",
              title: "Détente brusque (irréversible) : P_ext = P₂ = cte",
              body: [
                "Si on retire brutalement la surcharge jusqu'à la pression finale <code>P₂</code>, le piston se détend contre une pression constante <code>P_ext = P₂</code>.",
                "Le travail fourni est seulement le rectangle <code>W_irrév = −P₂(V₂ − V₁)</code> : on récupère <strong>moins</strong> de travail utile qu'en réversible !"
              ],
              formula: { label: "Comparaison détente", eq: "|W_irrév| = P₂(V₂ − V₁)  <  |W_rév|" },
              changes: ["− Perte de travail utile par irréversibilité", "~ Même état final (P₂, V₂), mais rectangle < aire sous hyperbole"],
              metrics: { dw: ["−P₂ dV", "warn"], signe: ["|W_irrév| < |W_rév|", "warn"], type: ["Irréversible", "bad"] },
              scene: {
                kind: "pv",
                title: "Travail réversible vs irréversible (détente)",
                badge: "Irréversibilité",
                pv: {
                  isotherms: [{ k: 4.5, label: "T₀" }],
                  areas: [
                    { points: [[1.4, 1.25], [3.6, 1.25], [3.6, 0], [1.4, 0]], fill: "rgba(208,104,58,0.22)", label: "|W_irrév| = P₂ΔV", lx: 2.5, ly: 0.65, labelColor: "var(--hot)" }
                  ],
                  curves: [
                    { points: D.isoPts(4.5, 1.4, 3.6), tone: "cold", dashed: true, label: "Réversible" },
                    { points: [[1.4, 3.21], [1.4, 1.25], [3.6, 1.25]], tone: "hot", cur: true, arrow: true, label: "P_ext = P₂" }
                  ],
                  points: [
                    { v: 1.4, p: 3.21, label: "1", done: true, proj: true, pLab: "P₁" },
                    { v: 3.6, p: 1.25, label: "2", active: true, proj: true, pLab: "P₂", vLab: "V₂" }
                  ]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: "premier-principe",
      num: "03",
      title: "1er principe",
      color: "green",
      lessons: [
        {
          id: "premier-principe",
          title: "Équivalence travail–chaleur & ΔU",
          subtitle: "Conservation de l'énergie, expérience de Joule et bilan ΔU = W + Q.",
          tags: ["Partie 3 · Cours animé"],
          metrics: [
            { k: "du", label: "ΔU", icon: "zap" },
            { k: "w", label: "Travail W", icon: "activity" },
            { k: "q", label: "Chaleur Q", icon: "flame" }
          ],
          legend: [["hot", "Chaleur Q"], ["work", "Travail W"], ["good", "Énergie interne U"]],
          goals: [
            { step: 1, text: "Comprendre le principe d'équivalence sur un cycle : W + Q = 0" },
            { step: 2, text: "Écrire le 1er principe ΔU = W + Q pour toute transformation" },
            { step: 3, text: "Appliquer la première loi de Joule : dU = n C_V dT (gaz parfait)" }
          ],
          steps: [
            {
              short: "Sur un cycle",
              chapter: "setup",
              title: "Principe d'équivalence (Joule) : sur un cycle, W + Q = 0",
              body: [
                "Lorsque le système revient exactement à son état initial après un cycle fermé, la somme algébrique des travaux et chaleurs échangés est nulle.",
                "Travail et chaleur sont deux modes de transfert d'une même grandeur : l'<strong>énergie</strong> (<code>1 cal = 4,184 J</code>)."
              ],
              formula: { label: "Équivalence sur un cycle", eq: "∮ (δW + δQ) = 0   ⇔   W_cycle + Q_cycle = 0" },
              metrics: { du: ["ΔU_cycle = 0", "good"], w: ["W_cycle", ""], q: ["−W_cycle", ""] },
              scene: {
                kind: "pv",
                title: "Transformation cyclique : retour à l'état initial",
                badge: "Cycle fermé",
                pv: {
                  areas: [{ points: [[1.5, 1.5], [1.5, 3.6], [3.8, 3.6], [3.8, 1.5]], fill: "rgba(127,194,120,0.22)", label: "W + Q = 0", lx: 2.65, ly: 2.55, labelColor: "var(--good)" }],
                  curves: [
                    { points: [[1.5, 1.5], [1.5, 3.6]], tone: "hot", arrow: true },
                    { points: [[1.5, 3.6], [3.8, 3.6]], tone: "hot", arrow: true },
                    { points: [[3.8, 3.6], [3.8, 1.5]], tone: "cold", arrow: true },
                    { points: [[3.8, 1.5], [1.5, 1.5]], tone: "cold", arrow: true }
                  ],
                  points: [{ v: 1.5, p: 1.5, label: "A = final", active: true, dx: 10, dy: 14 }]
                }
              }
            },
            {
              short: "ΔU = W + Q",
              chapter: "insight",
              title: "Énergie interne U : la fonction d'état du 1er principe",
              body: [
                "Puisque <code>δW + δQ</code> a une intégrale nulle sur tout cycle, <code>δW + δQ</code> est une <strong>DTE</strong> ! On la note <code>dU</code>.",
                "Pour toute transformation (réversible ou non) entre <code>1</code> et <code>2</code> : <code>ΔU = U₂ − U₁ = W + Q</code>."
              ],
              formula: { label: "Premier principe de la thermodynamique", eq: "ΔU = W + Q   (forme diff. : dU = δW + δQ)" },
              callout: { kind: "info", title: "1re loi de Joule (Gaz parfait)", text: "Pour un gaz parfait, l'énergie interne U ne dépend QUE de la température T : dU = n · C_V · dT !" },
              metrics: { du: ["U₂ − U₁", "good"], w: ["Reçu (+)", "work"], q: ["Reçu (+)", "hot"] },
              scene: {
                kind: "piston",
                title: "Bilan d'énergie sur le système fermé",
                badge: "dU = δW + δQ",
                piston: { level: 0.62, temp: "hot", weights: 2, workDir: "down", heat: "in", heatLabel: "Q > 0 et W > 0 ⇒ ΔU > 0", caption: "Énergie stockée dans U" }
              }
            },
            {
              short: "Cas Isochore",
              chapter: "recap",
              title: "Application : à volume constant (V = cte), Q_V = ΔU",
              body: [
                "Si les parois sont rigides (<code>dV = 0</code>), le travail des forces de pression est nul (<code>W = 0</code>).",
                "Le premier principe donne directement : <code>Q_V = ΔU = n C_V ΔT</code>. La chaleur échangée à volume constant devient indépendante du chemin !"
              ],
              formula: { label: "Transformation isochore", eq: "W = 0   ⇒   Q_V = ΔU = ∫ n C_V dT" },
              metrics: { du: ["n C_V ΔT", "good"], w: ["0 J", "cold"], q: ["Q_V = ΔU", "hot"] },
              scene: {
                kind: "pv-piston",
                badge: "V = cte",
                pv: {
                  curves: [{ points: [[2.2, 1.3], [2.2, 3.8]], tone: "hot", arrow: true, draw: true, label: "Q_V = ΔU" }],
                  points: [{ v: 2.2, p: 1.3, label: "1", done: true }, { v: 2.2, p: 3.8, label: "2", active: true }]
                },
                piston: { level: 0.5, temp: "hot", heat: "in", heatLabel: "Chauffage isochore Q_V", caption: "Piston bloqué : W = 0" }
              }
            }
          ]
        },
        {
          id: "enthalpie",
          title: "Enthalpie H & transformations usuelles",
          subtitle: "Pourquoi définir H = U + PV ? Parce qu'à pression constante, Q_P = ΔH.",
          tags: ["Partie 3 · Cours animé"],
          metrics: [
            { k: "h", label: "Enthalpie H", icon: "award" },
            { k: "qp", label: "Chaleur Q_P", icon: "flame" },
            { k: "du", label: "ΔU", icon: "zap" }
          ],
          legend: [["good", "Isobare Q_P = ΔH"], ["work", "Travail W = −PΔV"]],
          goals: [
            { step: 1, text: "Définir H = U + PV comme fonction d'état" },
            { step: 2, text: "Démontrer Q_P = ΔH pour une transformation isobare" },
            { step: 3, text: "Appliquer la 2e loi de Joule : dH = n C_P dT (gaz parfait)" }
          ],
          steps: [
            {
              short: "À P = cte",
              chapter: "setup",
              title: "Le problème à pression constante (réacteur ouvert à l'air)",
              body: [
                "Dans un cylindre à pression constante <code>P₀</code>, une partie de la chaleur fournie <code>Q_P</code> sert à chauffer le gaz (<code>ΔU</code>), et l'autre partie pousse le piston (<code>−W = P₀ ΔV</code>).",
                "Donc <code>Q_P = ΔU − W = (U₂ − U₁) + P₀(V₂ − V₁) = (U₂ + P₂V₂) − (U₁ + P₁V₁)</code>."
              ],
              metrics: { h: ["U + PV", "good"], qp: ["ΔU + PΔV", "hot"], du: ["U₂ − U₁", ""] },
              scene: {
                kind: "pv-piston",
                badge: "P = P₀",
                pv: {
                  areas: [{ points: [[1.4, 2.4], [3.6, 2.4], [3.6, 0], [1.4, 0]], fill: "rgba(124,99,208,0.18)", label: "|W| = P₀ΔV", lx: 2.5, ly: 1.1 }],
                  curves: [{ points: [[1.4, 2.4], [3.6, 2.4]], tone: "good", arrow: true, draw: true, label: "Q_P = ΔH" }],
                  points: [{ v: 1.4, p: 2.4, label: "1", done: true }, { v: 3.6, p: 2.4, label: "2", active: true }]
                },
                piston: { level: 0.78, temp: "hot", weights: 2, workDir: "up", heat: "in", heatLabel: "Q_P = ΔH", caption: "P₀ constante" }
              }
            },
            {
              short: "H = U + PV",
              chapter: "solution",
              title: "Définition de l'enthalpie H et 2e loi de Joule",
              body: [
                "En posant <code>H = U + PV</code>, on crée une nouvelle <strong>fonction d'état</strong> (somme et produit de variables d'état).",
                "Pour un gaz parfait, comme <code>U = U(T)</code> et <code>PV = nRT</code>, <strong>H ne dépend aussi que de T</strong> : <code>dH = n C_P dT</code> !"
              ],
              formula: { label: "Enthalpie (J)", eq: "H = U + PV   |   Q_P = ΔH = n C_P ΔT (gaz parfait)" },
              callout: { kind: "tip", title: "Résumé Isotherme GP", text: "Si T = cte pour un gaz parfait : ΔU = 0 et ΔH = 0, donc Q = −W = nRT ln(V₂/V₁) !" },
              metrics: { h: ["n C_P dT", "good"], qp: ["ΔH", "hot"], du: ["ΔH − nRΔT", "good"] },
              scene: {
                kind: "pv",
                title: "Récapitulatif U et H pour un gaz parfait",
                badge: "2e loi de Joule",
                pv: {
                  isotherms: [{ k: 2.4, label: "T₁ (U₁, H₁)" }, { k: 5.2, label: "T₂ (U₂, H₂)" }],
                  curves: [
                    { points: [[1.5, 1.6], [1.5, 3.47]], tone: "cold", arrow: true, label: "Isochore: Q_V=ΔU" },
                    { points: [[1.5, 1.6], [3.25, 1.6]], tone: "hot", arrow: true, label: "Isobare: Q_P=ΔH" }
                  ],
                  points: [
                    { v: 1.5, p: 1.6, label: "1", done: true },
                    { v: 1.5, p: 3.47, label: "2 (T₂)", active: true },
                    { v: 3.25, p: 1.6, label: "2' (T₂)", active: true }
                  ]
                }
              }
            }
          ]
        },
        {
          id: "calorimetrie",
          title: "Coefficients calorimétriques & Mayer",
          subtitle: "Exprimer δQ dans (T,V), (T,P) ou (P,V) et démontrer C_P − C_V = nR.",
          tags: ["Partie 3 · TD 3"],
          metrics: [
            { k: "dq", label: "Expression δQ", icon: "flame" },
            { k: "mayer", label: "Relation Mayer", icon: "zap" },
            { k: "gamma", label: "γ = C_P / C_V", icon: "gauge" }
          ],
          legend: [["hot", "δQ(T, V) = C_V dT + l dV"], ["cold", "δQ(T, P) = C_P dT + h dP"]],
          goals: [
            { step: 1, text: "Connaître les 3 formes de δQ : (T,V), (T,P) et (P,V)" },
            { step: 2, text: "Identifier l = P et h = −V pour un gaz parfait" },
            { step: 3, text: "Démontrer la relation de Mayer : C_p − C_v = R" }
          ],
          steps: [
            {
              short: "3 formes δQ",
              chapter: "setup",
              title: "Les 6 coefficients calorimétriques (TD 2 & TD 3)",
              body: [
                "Pour une transformation réversible, la chaleur élémentaire s'exprime avec deux variables d'état au choix :",
                "En <code>(T, V)</code> : <code>δQ = C_V dT + l dV</code> · En <code>(T, P)</code> : <code>δQ = C_P dT + h dP</code> · En <code>(P, V)</code> : <code>δQ = λ dP + μ dV</code>."
              ],
              formula: { label: "Chaleur élémentaire (réversible)", eq: "δQ = C_V dT + l dV = C_P dT + h dP" },
              metrics: { dq: ["C_V dT + l dV", "hot"], mayer: ["À démontrer", "warn"], gamma: ["C_P / C_V", ""] },
              scene: { kind: "math", variant: "partial", badge: "Variables (T,V)", stepX: true, stepY: true }
            },
            {
              short: "l = P, h = −V",
              chapter: "technique",
              title: "Pour un gaz parfait : l = P et h = −V",
              body: [
                "Comme <code>dU = δQ + δW = C_V dT + (l − P) dV</code> et que pour un gaz parfait <code>U</code> ne dépend que de <code>T</code> (1re loi de Joule), le terme en <code>dV</code> doit être nul : <code>l = P</code> !",
                "De même avec <code>dH = C_P dT + (h + V) dP</code> et <code>H = H(T)</code> : on trouve <code>h = −V</code>."
              ],
              formula: { label: "Gaz parfait (1re & 2e lois de Joule)", eq: "l = P   et   h = −V" },
              metrics: { dq: ["C_V dT + P dV", "good"], mayer: ["En cours…", "warn"], gamma: ["1,67 / 1,4", ""] },
              scene: { kind: "math", variant: "paths" }
            },
            {
              short: "Mayer",
              chapter: "recap",
              title: "Relation de Mayer : C_P − C_V = nR",
              body: [
                "Pour un gaz parfait, <code>H = U + PV = U + nRT</code>. En différentiant : <code>dH = dU + nR dT</code>.",
                "Or <code>dH = n c_P dT</code> et <code>dU = n c_V dT</code> ⇒ <code>c_P − c_V = R</code> (en J·mol⁻¹·K⁻¹). Avec <code>γ = c_P / c_V</code> : <code>c_V = R / (γ−1)</code> et <code>c_P = γR / (γ−1)</code>."
              ],
              formula: { label: "Formules clés d'examen", eq: "c_P − c_V = R  |  c_V = R/(γ−1)  |  c_P = γR/(γ−1)" },
              callout: { kind: "tip", title: "Valeurs à connaître", text: "Gaz monoatomique (He, Ar) : γ = 5/3 ≈ 1,67. Gaz diatomique (O₂, N₂, air) : γ = 7/5 = 1,4." },
              metrics: { dq: ["l=P, h=−V", "good"], mayer: ["c_P − c_V = R", "good"], gamma: ["1,4 (diatom.)", "good"] },
              scene: {
                kind: "pv",
                title: "c_V = R/(γ−1) et c_P = γR/(γ−1)",
                badge: "Mayer",
                pv: {
                  isotherms: [{ k: 2.5, label: "T₁" }, { k: 5.0, label: "T₂" }],
                  curves: [
                    { points: [[1.6, 1.56], [1.6, 3.12]], tone: "cold", arrow: true, label: "c_V ΔT" },
                    { points: [[1.6, 1.56], [3.2, 1.56]], tone: "hot", arrow: true, label: "c_P ΔT" }
                  ],
                  points: [
                    { v: 1.6, p: 1.56, label: "A", done: true },
                    { v: 1.6, p: 3.12, label: "B", active: true },
                    { v: 3.2, p: 1.56, label: "C", active: true }
                  ]
                }
              }
            }
          ]
        },
        {
          id: "adiabatique",
          title: "Détente adiabatique (Loi de Laplace)",
          subtitle: "Quand Q = 0 en réversible, T chute en détente et la courbe PV^γ = cte est plus raide que l'isotherme.",
          tags: ["Partie 3 · Laplace"],
          metrics: [
            { k: "q", label: "Chaleur Q", icon: "flame" },
            { k: "laplace", label: "Loi Laplace", icon: "activity" },
            { k: "temp", label: "Température", icon: "thermometer" }
          ],
          legend: [["hot", "Adiabatique PV^γ = cte"], ["cold", "Isotherme PV = cte"]],
          goals: [
            { step: 1, text: "Démontrer PV^γ = cte pour un gaz parfait (rév. + Q = 0)" },
            { step: 2, text: "Comparer les pentes : |pente adia| = γ |pente iso|" },
            { step: 3, text: "Calculer le travail adiabatique W = ΔU = (P₂V₂−P₁V₁)/(γ−1)" }
          ],
          steps: [
            {
              short: "Paroi isolée",
              chapter: "setup",
              title: "Transformation adiabatique : δQ = 0",
              body: [
                "On isole thermiquement le cylindre (<code>δQ = 0</code>) et on laisse le gaz se détendre de manière réversible (<code>δW = −P dV</code>).",
                "Le gaz fournit du travail <strong>en puisant dans sa propre énergie interne</strong> : <code>dU = −P dV &lt; 0</code> ⇒ sa température <strong>chute</strong> !"
              ],
              formula: { label: "Bilan adiabatique", eq: "δQ = 0   ⇒   dU = δW   ⇒   n c_V dT = −P dV" },
              metrics: { q: ["0 J", "cold"], laplace: ["dU = −P dV", ""], temp: ["T₂ < T₁", "cold"] },
              scene: {
                kind: "pv-piston",
                badge: "Q = 0",
                pv: {
                  isotherms: [{ k: 4.8, label: "T₁ (chaud)" }, { k: 2.5, label: "T₂ (froid)" }],
                  curves: [{ points: D.adiPts(6.2, 1.4, 1.2, 3.3), tone: "hot", arrow: true, draw: true, label: "Adiabatique" }],
                  points: [{ v: 1.2, p: 4.8, label: "1", done: true }, { v: 3.3, p: 1.16, label: "2", active: true }]
                },
                piston: { level: 0.78, temp: "cold", heat: "adiabat", workDir: "up", caption: "Détente sans chaleur : refroidissement" }
              }
            },
            {
              short: "PV^γ = cte",
              chapter: "technique",
              title: "Les 3 formes de la loi de Laplace (γ constant)",
              body: [
                "En remplaçant <code>P = nRT/V</code> dans <code>n c_V dT + P dV = 0</code> et en utilisant <code>R/c_V = γ − 1</code>, on intègre : <code>dT/T + (γ−1) dV/V = 0</code>.",
                "On obtient les 3 relations de Laplace (valables uniquement pour un <strong>gaz parfait</strong>, <strong>réversible</strong>, <strong>adiabatique</strong>) :"
              ],
              formula: { label: "Lois de Laplace", eq: "P V^γ = cte   |   T V^(γ−1) = cte   |   T^γ P^(1−γ) = cte" },
              callout: { kind: "warn", title: "Attention !", text: "Laplace ne s'applique JAMAIS à une détente adiabatique irréversible !" },
              metrics: { q: ["0 J", "cold"], laplace: ["P V^γ = cte", "good"], temp: ["T₂ = T₁(V₁/V₂)^(γ−1)", "good"] },
              scene: {
                kind: "pv",
                title: "Pente adiabatique = γ × Pente isotherme",
                badge: "Comparaison",
                pv: {
                  isotherms: [{ k: 4.8, label: "T₁" }, { k: 2.8, label: "T₂" }],
                  curves: [
                    { points: D.isoPts(4.8, 1.1, 3.6), tone: "cold", dashed: true, label: "Isotherme" },
                    { points: D.adiPts(5.5, 1.4, 1.1, 3.3), tone: "hot", cur: true, arrow: true, label: "Adiabatique" }
                  ],
                  points: [
                    { v: 1.1, p: 4.36, label: "1", done: true },
                    { v: 3.3, p: 1.03, label: "2 (plus bas)", active: true }
                  ]
                }
              }
            },
            {
              short: "Travail W",
              chapter: "recap",
              title: "Travail adiabatique sans aucune intégrale",
              body: [
                "Grâce au premier principe, pas besoin d'intégrer <code>P = cte / V^γ</code> ! Comme <code>Q = 0</code>, on a simplement :",
                "<code>W = ΔU = n c_V (T₂ − T₁) = (P₂V₂ − P₁V₁) / (γ − 1)</code>."
              ],
              formula: { label: "Travail adiabatique (GP)", eq: "W = ΔU = n c_V (T₂ − T₁) = (P₂V₂ − P₁V₁) / (γ − 1)" },
              metrics: { q: ["0 J", "good"], laplace: ["PV^γ = cte", "good"], temp: ["W = ΔU", "good"] },
              scene: {
                kind: "pv",
                title: "Travail adiabatique = aire sous PV^γ",
                badge: "W = ΔU",
                pv: {
                  areas: [{ points: D.adiPts(5.5, 1.4, 1.1, 3.3), fill: "rgba(208,104,58,0.20)", label: "W = (P₂V₂−P₁V₁)/(γ−1)", lx: 2.2, ly: 0.75, labelColor: "var(--hot)" }],
                  curves: [{ points: D.adiPts(5.5, 1.4, 1.1, 3.3), tone: "hot", cur: true, arrow: true }],
                  points: [{ v: 1.1, p: 4.81, label: "1", done: true }, { v: 3.3, p: 1.03, label: "2", active: true }]
                }
              }
            }
          ]
        }
      ]
    }
  ];
})();

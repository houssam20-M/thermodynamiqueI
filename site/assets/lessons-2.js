(function () {
  "use strict";

  var D = window.Diagrams;

  var MODULES_PART2 = [
    {
      id: "second-principe",
      num: "04",
      title: "2e principe",
      color: "violet",
      lessons: [
        {
          id: "sens-evolution",
          title: "Pourquoi le 1er principe ne suffit pas",
          subtitle: "Irréversibilité naturelle : un gaz se détend dans le vide mais ne se recomprime jamais seul.",
          tags: ["Partie 4 · Cours animé"],
          metrics: [
            { k: "du", label: "1er Principe ΔU", icon: "zap" },
            { k: "sens", label: "Sens naturel", icon: "activity" },
            { k: "sc", label: "Création S_c", icon: "alert" }
          ],
          legend: [["hot", "Évolution spontanée (irréversible)"]],
          goals: [
            { step: 1, text: "Comprendre pourquoi l'inverse conserve l'énergie mais est impossible" },
            { step: 2, text: "Connaître les énoncés historiques de Kelvin et Clausius" }
          ],
          steps: [
            {
              short: "État initial",
              chapter: "setup",
              title: "Le gaz confiné avant l'ouverture du robinet",
              body: [
                "Un récipient rigide et isolé comporte deux compartiments : le gaz est à gauche, le <strong>vide</strong> est à droite.",
                "Comme les parois sont isolantes et rigides, tout échange futur avec l'extérieur sera nul : <code>W = 0</code> et <code>Q = 0</code>."
              ],
              metrics: { du: ["0 J", "good"], sens: ["En attente", ""], sc: ["0 J/K", "good"] },
              scene: { kind: "entropy", variant: "joule", opened: false }
            },
            {
              short: "Détente libre",
              chapter: "problem",
              title: "On ouvre le robinet : le gaz envahit tout le volume",
              body: [
                "Spontanément, le gaz se répartit dans les deux compartiments (volume <code>2V₁</code>). Le 1er principe donne <code>ΔU = 0</code> ⇒ <code>T</code> reste constante.",
                "Mais jamais on ne verra toutes les molécules revenir d'elles-mêmes à gauche, même si cela vérifierait aussi <code>ΔU = 0</code> ! Il faut un <strong>2e principe</strong> qui impose le sens d'évolution."
              ],
              formula: { label: "Clausius & Kelvin", eq: "La chaleur ne passe pas d'un corps froid vers un corps chaud sans travail fourni." },
              metrics: { du: ["0 J (T = cte)", "good"], sens: ["1 → 2 seul possible", "hot"], sc: ["nR ln 2 > 0", "bad"] },
              scene: { kind: "entropy", variant: "joule", opened: true }
            }
          ]
        },
        {
          id: "entropie",
          title: "Entropie : ΔS = S_r + S_c",
          subtitle: "Entropie échangée S_r = ∫ δQ/T_ext, entropie créée S_c ≥ 0 et exemple du verre d'eau du cours.",
          tags: ["Partie 4 · Cours animé"],
          metrics: [
            { k: "ds", label: "ΔS système", icon: "activity" },
            { k: "sr", label: "S_échangée (S_r)", icon: "flame" },
            { k: "sc", label: "S_créée (S_c)", icon: "alert" }
          ],
          legend: [["hot", "Transfert thermique Q"], ["cold", "Corps refroidi"], ["good", "Milieu extérieur"]],
          goals: [
            { step: 1, text: "Écrire le bilan entropique : ΔS = S_r + S_c avec S_c ≥ 0" },
            { step: 2, text: "Calculer ΔS via un chemin réversible imaginaire" },
            { step: 3, text: "Calculer S_c dans le refroidissement d'un verre d'eau (80°C → 25°C)" }
          ],
          steps: [
            {
              short: "Bilan ΔS",
              chapter: "setup",
              title: "Énoncé du Second Principe : S_r + S_c",
              body: [
                "L'entropie <code>S</code> (en <code>J/K</code>) est une <strong>fonction d'état extensive</strong>. Sa variation s'écrit toujours :",
                "<code>ΔS = S_r + S_c</code> où <code>S_r = ∫ δQ / T_frontière</code> est l'entropie reçue, et <code>S_c ≥ 0</code> est l'entropie créée par les irréversibilités."
              ],
              formula: { label: "Second principe", eq: "ΔS = S_r + S_c   avec   S_c = 0 (rév.)  et  S_c > 0 (irrév.)" },
              metrics: { ds: ["∫ δQ_rév / T", "good"], sr: ["∫ δQ / T_ext", ""], sc: ["≥ 0 toujours", "good"] },
              scene: { kind: "entropy", variant: "glass", cooled: false }
            },
            {
              short: "Verre à 80°C",
              chapter: "technique",
              title: "Exemple du cours : verre d'eau de 80°C vers 25°C",
              body: [
                "On abandonne 100 g d'eau à 80 °C (353 K) dans l'air à 25 °C (298 K). L'eau cède <code>Q = m c_p (25 − 80) = −5500 cal</code>.",
                "Comme <code>S</code> est une fonction d'état, on calcule <code>ΔS_eau</code> sur un chemin réversible imaginaire : <code>ΔS_eau = m c_p ln(298 / 353) = −16,9 cal/K</code>."
              ],
              formula: { label: "Variation d'entropie de l'eau", eq: "ΔS_eau = m · c_p · ln(T_f / T_i) = −16,9 cal/K" },
              metrics: { ds: ["−16,9 cal/K", "cold"], sr: ["Q / T_atm", ""], sc: ["À déduire", "warn"] },
              scene: { kind: "entropy", variant: "glass", cooled: true }
            },
            {
              short: "Création S_c",
              chapter: "recap",
              title: "Bilan complet : S_c = ΔS_eau − S_r > 0",
              body: [
                "L'atmosphère à <code>T_ext = 298 K</code> reçoit <code>+5500 cal</code>, donc l'entropie échangée reçue par le verre est <code>S_r = −5500 / 298 = −18,5 cal/K</code>.",
                "On en déduit l'entropie créée : <code>S_c = ΔS_eau − S_r = −16,9 − (−18,5) = +1,6 cal/K &gt; 0</code>. Transformation bien irréversible !"
              ],
              formula: { label: "Entropie créée (univers)", eq: "S_c = ΔS_syst + ΔS_ext = +1,6 cal/K > 0" },
              callout: { kind: "info", title: "Adiabatique réversible = Isentropique", text: "Si δQ = 0 (adiabatique) ET S_c = 0 (réversible), alors ΔS = 0 : la transformation est isentropique !" },
              metrics: { ds: ["−16,9 cal/K", "cold"], sr: ["−18,5 cal/K", "hot"], sc: ["+1,6 cal/K > 0", "bad"] },
              scene: { kind: "entropy", variant: "glass", cooled: true, showBalance: true }
            }
          ]
        },
        {
          id: "entropie-gp",
          title: "Entropie d'un gaz parfait",
          subtitle: "Calculer ΔS entre deux états quelconques avec (T,V) ou (T,P) et vérifier ΔS_univers ≥ 0.",
          tags: ["Partie 4 · TD 3"],
          metrics: [
            { k: "ds", label: "Formule ΔS", icon: "activity" },
            { k: "iso", label: "Isotherme", icon: "thermometer" },
            { k: "adia", label: "Isentropique", icon: "award" }
          ],
          legend: [["good", "Chemin réversible d'intégration"]],
          goals: [
            { step: 1, text: "Démontrer ΔS(T, V) = n c_V ln(T₂/T₁) + nR ln(V₂/V₁)" },
            { step: 2, text: "Passer aux variables (T, P) : n c_P ln(T₂/T₁) − nR ln(P₂/P₁)" },
            { step: 3, text: "Retrouver Laplace depuis ΔS = 0" }
          ],
          steps: [
            {
              short: "dS en (T, V)",
              chapter: "setup",
              title: "Combiner le 1er et le 2e principe pour un gaz parfait",
              body: [
                "Le long d'une transformation réversible : <code>dS = δQ_rév / T = (dU − δW_rév) / T = (n c_V dT + P dV) / T</code>.",
                "En remplaçant <code>P / T = nR / V</code>, les variables se séparent parfaitement :"
              ],
              formula: { label: "Entropie GP en (T, V)", eq: "ΔS = n c_V ln(T₂ / T₁) + n R ln(V₂ / V₁)" },
              metrics: { ds: ["En (T, V)", "good"], iso: ["nR ln(V₂/V₁)", ""], adia: ["—", ""] },
              scene: {
                kind: "pv",
                title: "ΔS ne dépend que des états 1 et 2",
                badge: "Fonction d'état",
                pv: {
                  isotherms: [{ k: 2.2, label: "T₁" }, { k: 4.8, label: "T₂" }],
                  curves: [{ points: [[1.3, 1.7], [3.5, 1.37]], tone: "good", arrow: true, draw: true, label: "Chemin rév." }],
                  points: [{ v: 1.3, p: 1.7, label: "1", done: true }, { v: 3.5, p: 1.37, label: "2", active: true }]
                }
              }
            },
            {
              short: "dS en (T, P)",
              chapter: "technique",
              title: "Variante en (T, P) et retour sur la loi de Laplace",
              body: [
                "Avec <code>V₂/V₁ = (T₂/T₁)(P₁/P₂)</code> et la relation de Mayer <code>c_V + R = c_P</code>, on obtient l'expression en <code>(T, P)</code> :",
                "<code>ΔS = n c_P ln(T₂/T₁) − nR ln(P₂/P₁)</code>. Et si <code>ΔS = 0</code>, on retrouve immédiatement <code>T V^(γ−1) = cte</code> !"
              ],
              formula: { label: "Entropie GP en (T, P)", eq: "ΔS = n c_P ln(T₂ / T₁) − n R ln(P₂ / P₁)" },
              metrics: { ds: ["En (T, P)", "good"], iso: ["−nR ln(P₂/P₁)", "good"], adia: ["ΔS = 0 ⇒ Laplace", "good"] },
              scene: {
                kind: "pv",
                title: "Adiabatique réversible ⇔ ΔS = 0 (isentropique)",
                badge: "ΔS = 0",
                pv: {
                  curves: [{ points: D.adiPts(5.2, 1.4, 1.2, 3.4), tone: "work", arrow: true, cur: true, label: "Isentrope (S=cte)" }],
                  points: [{ v: 1.2, p: 4.03, label: "1", done: true }, { v: 3.4, p: 0.94, label: "2", active: true }]
                }
              }
            }
          ]
        }
      ]
    },
    {
      id: "machines-thermiques",
      num: "05",
      title: "Machines",
      color: "blue",
      lessons: [
        {
          id: "carnot",
          title: "Cycle de Carnot (9 étapes)",
          subtitle: "Le cycle moteur idéal entre T_C et T_F : 2 isothermes + 2 adiabatiques sur le diagramme (P, V).",
          tags: ["Partie 5 · Cours animé", "TD 4 Ex. 3"],
          metrics: [
            { k: "etape", label: "Phase", icon: "activity" },
            { k: "qc", label: "Chaleur Q_C / Q_F", icon: "flame" },
            { k: "eta", label: "Rendement η_C", icon: "award" }
          ],
          legend: [["hot", "Isotherme chaude T_C (Q_C > 0)"], ["cold", "Isotherme froide T_F (Q_F < 0)"], ["work", "Adiabatiques (Q = 0)"]],
          goals: [
            { step: 2, text: "Identifier les 4 transformations du cycle de Carnot" },
            { step: 5, text: "Relier l'aire du cycle au travail produit |W|" },
            { step: 7, text: "Appliquer l'égalité de Clausius : Q_C/T_C + Q_F/T_F = 0" },
            { step: 8, text: "Calculer le rendement maximal η_C = 1 − T_F / T_C" }
          ],
          steps: [
            {
              short: "Principe",
              chapter: "setup",
              title: "Impossible de produire du travail avec une seule source",
              body: [
                "D'après l'énoncé de Kelvin (2e principe), une machine cyclique doit obligatoirement fonctionner entre <strong>au moins deux sources</strong> : chaude (<code>T_C</code>) et froide (<code>T_F</code>).",
                "Le cycle de Carnot (1824) est le cycle <strong>réversible</strong> idéal : aucune perte par frottement ni transfert thermique avec écart de température."
              ],
              metrics: { etape: ["Ditherme", "good"], qc: ["Q_C > 0, Q_F < 0", ""], eta: ["η_max = ?", "warn"] },
              scene: {
                kind: "pv-machine",
                badge: "2 sources",
                pv: {
                  isotherms: [{ k: 5.4, label: "T_C" }, { k: 2.2, label: "T_F" }],
                  points: [{ v: 1.3, p: 4.15, label: "A", active: true, proj: true, vLab: "V_A", pLab: "P_A" }]
                },
                machine: { mode: "engine", hotTitle: "Source chaude T_C", coldTitle: "Source froide T_F", qHotLabel: "Q_C > 0", qColdLabel: "Q_F < 0", wLabel: "W < 0" }
              }
            },
            {
              short: "1) A → B",
              chapter: "technique",
              title: "Détente isotherme à T_C : absorption de Q_C > 0",
              body: [
                "Le gaz est mis en contact avec la <strong>source chaude</strong> à température constante <code>T_C</code>. Son volume passe de <code>V_A</code> à <code>V_B</code>.",
                "Comme <code>ΔU_AB = 0</code> (gaz parfait, <code>T = cte</code>), toute la chaleur absorbée est convertie en travail fourni : <code>Q_C = −W_AB = n R T_C ln(V_B / V_A) &gt; 0</code>."
              ],
              formula: { label: "Phase A → B (T = T_C)", eq: "Q_C = + n R T_C ln(V_B / V_A) > 0" },
              changes: ["+ Volume V_A → V_B (détente)", "+ La source chaude cède Q_C au gaz"],
              metrics: { etape: ["A → B (Iso T_C)", "hot"], qc: ["Q_C > 0 absorbé", "hot"], eta: ["En cours", ""] },
              scene: {
                kind: "pv-machine",
                badge: "1 / 4 · A→B",
                pv: {
                  isotherms: [{ k: 5.4, label: "T_C" }, { k: 2.2, label: "T_F" }],
                  curves: [{ points: D.isoPts(5.4, 1.3, 2.5), tone: "hot", cur: true, arrow: true, draw: true, label: "T_C = cte" }],
                  points: [
                    { v: 1.3, p: 4.15, label: "A", done: true },
                    { v: 2.5, p: 2.16, label: "B", active: true }
                  ]
                },
                machine: { mode: "engine", qHotActive: true, qColdActive: false, wActive: true, qHotLabel: "Q_C > 0", wLabel: "W_AB < 0" }
              }
            },
            {
              short: "2) B → C",
              chapter: "technique",
              title: "Détente adiabatique réversible : T_C → T_F",
              body: [
                "On isole le cylindre (<code>Q = 0</code>). Le gaz continue de se détendre de <code>V_B</code> à <code>V_C</code> en fournissant du travail sur sa propre énergie interne.",
                "La température chute exactement de <code>T_C</code> à <code>T_F</code> suivant la loi de Laplace : <code>T_C V_B^(γ−1) = T_F V_C^(γ−1)</code>."
              ],
              formula: { label: "Phase B → C (Q = 0)", eq: "W_BC = n c_V (T_F − T_C) < 0   et   Q_BC = 0" },
              changes: ["+ Température chute : T_C → T_F", "~ Aucun échange de chaleur (Q = 0)"],
              metrics: { etape: ["B → C (Adia)", "work"], qc: ["Q_BC = 0", "cold"], eta: ["En cours", ""] },
              scene: {
                kind: "pv-machine",
                badge: "2 / 4 · B→C",
                pv: {
                  isotherms: [{ k: 5.4, label: "T_C" }, { k: 2.2, label: "T_F" }],
                  curves: [
                    { points: D.isoPts(5.4, 1.3, 2.5), tone: "hot", done: true, arrow: true },
                    { points: D.adiPts(7.8, 1.4, 2.5, 4.1), tone: "work", cur: true, arrow: true, draw: true, label: "Q = 0" }
                  ],
                  points: [
                    { v: 1.3, p: 4.15, label: "A", done: true },
                    { v: 2.5, p: 2.16, label: "B", done: true },
                    { v: 4.1, p: 1.08, label: "C", active: true }
                  ]
                },
                machine: { mode: "engine", qHotActive: false, qColdActive: false, wActive: true, wLabel: "W_BC < 0", engSub: "Adiabatique" }
              }
            },
            {
              short: "3) C → D",
              chapter: "technique",
              title: "Compression isotherme à T_F : rejet de Q_F < 0",
              body: [
                "Le gaz est mis en contact avec la <strong>source froide</strong> à <code>T_F</code> et comprimé de <code>V_C</code> à <code>V_D</code>.",
                "Comme <code>ΔU_CD = 0</code>, le travail reçu est intégralement cédé sous forme de chaleur à la source froide : <code>Q_F = n R T_F ln(V_D / V_C) &lt; 0</code>."
              ],
              formula: { label: "Phase C → D (T = T_F)", eq: "Q_F = n R T_F ln(V_D / V_C) < 0" },
              changes: ["+ Compression V_C → V_D", "+ Chaleur Q_F cédée à la source froide"],
              metrics: { etape: ["C → D (Iso T_F)", "cold"], qc: ["Q_F < 0 cédé", "cold"], eta: ["En cours", ""] },
              scene: {
                kind: "pv-machine",
                badge: "3 / 4 · C→D",
                pv: {
                  isotherms: [{ k: 5.4, label: "T_C" }, { k: 2.2, label: "T_F" }],
                  curves: [
                    { points: D.isoPts(5.4, 1.3, 2.5), tone: "hot", done: true, arrow: true },
                    { points: D.adiPts(7.8, 1.4, 2.5, 4.1), tone: "work", done: true, arrow: true },
                    { points: D.isoPts(4.43, 4.1, 2.15), tone: "cold", cur: true, arrow: true, draw: true, label: "T_F = cte" }
                  ],
                  points: [
                    { v: 1.3, p: 4.15, label: "A", done: true },
                    { v: 2.5, p: 2.16, label: "B", done: true },
                    { v: 4.1, p: 1.08, label: "C", done: true },
                    { v: 2.15, p: 2.06, label: "D", active: true }
                  ]
                },
                machine: { mode: "engine", qHotActive: false, qColdActive: true, wActive: true, qColdLabel: "Q_F < 0", wLabel: "W_CD > 0" }
              }
            },
            {
              short: "4) D → A",
              chapter: "technique",
              title: "Compression adiabatique réversible : T_F → T_C",
              body: [
                "On isole à nouveau le cylindre (<code>Q = 0</code>) et on comprime le gaz de <code>V_D</code> à <code>V_A</code> pour refermer le cycle.",
                "La température remonte de <code>T_F</code> à <code>T_C</code>, avec <code>W_DA = n c_V (T_C − T_F) = −W_BC</code> : les deux travaux adiabatiques s'annulent exactement !"
              ],
              formula: { label: "Phase D → A (Q = 0)", eq: "W_DA = + n c_V (T_C − T_F) = −W_BC" },
              changes: ["+ Le cycle est fermé en A", "+ W_BC + W_DA = 0"],
              metrics: { etape: ["D → A (Adia)", "work"], qc: ["Q_DA = 0", "cold"], eta: ["Cycle fermé !", "good"] },
              scene: {
                kind: "pv-machine",
                badge: "4 / 4 · D→A",
                pv: {
                  curves: [
                    { points: D.isoPts(5.4, 1.3, 2.5), tone: "hot", done: true, arrow: true },
                    { points: D.adiPts(7.8, 1.4, 2.5, 4.1), tone: "work", done: true, arrow: true },
                    { points: D.isoPts(4.43, 4.1, 2.15), tone: "cold", done: true, arrow: true },
                    { points: D.adiPts(6.0, 1.4, 2.15, 1.3), tone: "work", cur: true, arrow: true, draw: true }
                  ],
                  points: [
                    { v: 1.3, p: 4.15, label: "A", active: true },
                    { v: 2.5, p: 2.16, label: "B", done: true },
                    { v: 4.1, p: 1.08, label: "C", done: true },
                    { v: 2.15, p: 2.06, label: "D", done: true }
                  ]
                },
                machine: { mode: "engine", qHotActive: false, qColdActive: false, wActive: true, wLabel: "W_DA > 0" }
              }
            },
            {
              short: "Aire = |W|",
              chapter: "insight",
              title: "Le cycle tourne dans le sens horaire : c'est un MOTEUR",
              body: [
                "La boucle <code>A → B → C → D → A</code> est parcourue dans le sens des aiguilles d'une montre.",
                "L'aire intérieure représente le <strong>travail net produit</strong> <code>|W| = Q_C + Q_F &gt; 0</code> (avec <code>W_cycle = −(Q_C + Q_F) &lt; 0</code>)."
              ],
              formula: { label: "Bilan du cycle (ΔU = 0)", eq: "W_cycle + Q_C + Q_F = 0   ⇒   |W| = Q_C − |Q_F|" },
              metrics: { etape: ["Sens horaire", "good"], qc: ["Q_C > |Q_F|", "hot"], eta: ["W < 0 (moteur)", "good"] },
              scene: {
                kind: "pv-machine",
                badge: "Aire = |W|",
                pv: {
                  areas: [{ points: D.isoPts(5.4, 1.3, 2.5).concat(D.adiPts(7.8, 1.4, 2.5, 4.1)).concat(D.isoPts(4.43, 4.1, 2.15)).concat(D.adiPts(6.0, 1.4, 2.15, 1.3)), fill: "rgba(124,99,208,0.22)", label: "W < 0 (Aire)", lx: 2.6, ly: 2.25 }],
                  curves: [
                    { points: D.isoPts(5.4, 1.3, 2.5), tone: "hot", arrow: true },
                    { points: D.adiPts(7.8, 1.4, 2.5, 4.1), tone: "work", arrow: true },
                    { points: D.isoPts(4.43, 4.1, 2.15), tone: "cold", arrow: true },
                    { points: D.adiPts(6.0, 1.4, 2.15, 1.3), tone: "work", arrow: true }
                  ],
                  points: [
                    { v: 1.3, p: 4.15, label: "A", done: true },
                    { v: 2.5, p: 2.16, label: "B", done: true },
                    { v: 4.1, p: 1.08, label: "C", done: true },
                    { v: 2.15, p: 2.06, label: "D", done: true }
                  ]
                },
                machine: { mode: "engine", qHotLabel: "Q_C > 0", qColdLabel: "Q_F < 0", wLabel: "W < 0" }
              }
            },
            {
              short: "Rapports V",
              chapter: "technique",
              title: "Simplification géométrique : V_B/V_A = V_C/V_D",
              body: [
                "Les deux adiabatiques relient les mêmes isothermes <code>T_C</code> et <code>T_F</code> : <code>T_C V_B^(γ−1) = T_F V_C^(γ−1)</code> et <code>T_C V_A^(γ−1) = T_F V_D^(γ−1)</code>.",
                "En divisant membre à membre, les rapports de volumes s'égalisent : <code>V_B / V_A = V_C / V_D</code> !"
              ],
              formula: { label: "Égalité des rapports", eq: "V_B / V_A = V_C / V_D   ⇒   ln(V_B/V_A) = −ln(V_D/V_C)" },
              metrics: { etape: ["Rapports égaux", "good"], qc: ["Q_C/T_C = −Q_F/T_F", "good"], eta: ["Calcul de η_C", ""] },
              scene: {
                kind: "pv",
                title: "Symétrie logarithmique de Carnot",
                badge: "V_B/V_A = V_C/V_D",
                pv: {
                  curves: [
                    { points: D.isoPts(5.4, 1.3, 2.5), tone: "hot", cur: true, arrow: true, label: "T_C" },
                    { points: D.adiPts(7.8, 1.4, 2.5, 4.1), tone: "work", arrow: true },
                    { points: D.isoPts(4.43, 4.1, 2.15), tone: "cold", cur: true, arrow: true, label: "T_F" },
                    { points: D.adiPts(6.0, 1.4, 2.15, 1.3), tone: "work", arrow: true }
                  ],
                  points: [
                    { v: 1.3, p: 4.15, label: "A", proj: true, vLab: "V_A" },
                    { v: 2.5, p: 2.16, label: "B", proj: true, vLab: "V_B" },
                    { v: 4.1, p: 1.08, label: "C", proj: true, vLab: "V_C" },
                    { v: 2.15, p: 2.06, label: "D", proj: true, vLab: "V_D" }
                  ]
                }
              }
            },
            {
              short: "Clausius",
              chapter: "insight",
              title: "Égalité de Clausius : Q_C/T_C + Q_F/T_F = 0",
              body: [
                "En substituant dans <code>Q_C</code> et <code>Q_F</code>, les logarithmes s'annulent et il reste l'identité fondamentale de Clausius pour un cycle réversible :",
                "<code>Q_C / T_C + Q_F / T_F = 0</code> (soit <code>ΔS_cycle = 0</code>). Plus généralement, pour tout cycle réel : <code>Q_C / T_C + Q_F / T_F ≤ 0</code>."
              ],
              formula: { label: "Théorème de Clausius (ditherme)", eq: "Q_C / T_C + Q_F / T_F ≤ 0   (= 0 si réversible)" },
              metrics: { etape: ["Clausius", "good"], qc: ["Q_C/T_C = |Q_F|/T_F", "good"], eta: ["η = 1 + Q_F/Q_C", ""] },
              scene: {
                kind: "machine",
                title: "Théorème de Clausius : ΔS_cycle = 0",
                badge: "Égalité de Clausius",
                machine: { mode: "engine", hotTitle: "Source chaude T_C", hotSub: "S cédée = −Q_C / T_C", coldTitle: "Source froide T_F", coldSub: "S reçue = −Q_F / T_F", qHotLabel: "Q_C > 0", qColdLabel: "Q_F < 0", wLabel: "|W| = Q_C + Q_F" }
              }
            },
            {
              short: "Rendement η_C",
              chapter: "recap",
              title: "Théorème de Carnot : η_C = 1 − T_F / T_C",
              body: [
                "Le rendement est le rapport entre ce qu'on gagne (<code>|W|</code>) et ce qu'on paie (<code>Q_C</code>) : <code>η = |W| / Q_C = 1 + Q_F / Q_C</code>.",
                "Pour Carnot : <code>η_C = 1 − T_F / T_C</code>. C'est le <strong>rendement maximal théorique</strong> indépendant du fluide ! Pour l'améliorer (TD 4 Ex. 3), diminuer <code>T_F</code> est plus efficace qu'augmenter <code>T_C</code> du même ΔT."
              ],
              formula: { label: "Rendement maximal de Carnot", eq: "η ≤ η_Carnot = 1 − T_F / T_C < 1   (T en Kelvin !)" },
              callout: { kind: "warn", title: "Erreur fatale d'examen", text: "Toujours convertir T_F et T_C en Kelvin (K = °C + 273,15) avant de calculer η_C !" },
              metrics: { etape: ["Théorème Carnot", "good"], qc: ["Indép. du fluide", "good"], eta: ["1 − T_F / T_C", "good"] },
              scene: {
                kind: "pv-machine",
                badge: "η_C = 1 − T_F/T_C",
                pv: {
                  areas: [{ points: D.isoPts(5.4, 1.3, 2.5).concat(D.adiPts(7.8, 1.4, 2.5, 4.1)).concat(D.isoPts(4.43, 4.1, 2.15)).concat(D.adiPts(6.0, 1.4, 2.15, 1.3)), fill: "rgba(63,164,86,0.22)", label: "η_max", lx: 2.6, ly: 2.25, labelColor: "var(--good)" }],
                  curves: [
                    { points: D.isoPts(5.4, 1.3, 2.5), tone: "hot", arrow: true },
                    { points: D.adiPts(7.8, 1.4, 2.5, 4.1), tone: "work", arrow: true },
                    { points: D.isoPts(4.43, 4.1, 2.15), tone: "cold", arrow: true },
                    { points: D.adiPts(6.0, 1.4, 2.15, 1.3), tone: "work", arrow: true }
                  ],
                  points: [{ v: 1.3, p: 4.15, label: "A" }, { v: 2.5, p: 2.16, label: "B" }, { v: 4.1, p: 1.08, label: "C" }, { v: 2.15, p: 2.06, label: "D" }]
                },
                machine: { mode: "engine", hotTitle: "T_C (K)", coldTitle: "T_F (K)", qHotLabel: "Q_C > 0", qColdLabel: "Q_F < 0", wLabel: "W < 0", wSub: "η_C = 1 − T_F/T_C" }
              }
            }
          ]
        },
        {
          id: "machines-dithermes",
          title: "Moteur vs Frigo vs Pompe à chaleur",
          subtitle: "Sens des flèches, signes de (W, Q_C, Q_F) et coefficients de performance (η, COP).",
          tags: ["Partie 5 · TD 4 Ex. 2 & 4"],
          metrics: [
            { k: "sens", label: "Sens cycle (P,V)", icon: "replay" },
            { k: "signes", label: "Signes (W, Q_C, Q_F)", icon: "zap" },
            { k: "perf", label: "Efficacité", icon: "award" }
          ],
          legend: [["hot", "Chaleur haute T_C"], ["cold", "Chaleur basse T_F"], ["work", "Travail W"]],
          goals: [
            { step: 1, text: "Distinguer cycle moteur (horaire) et cycle récepteur (anti-horaire)" },
            { step: 2, text: "Calculer COP_frigo = Q_F / W" },
            { step: 3, text: "Calculer COP_PAC = −Q_C / W = 1 + COP_frigo" }
          ],
          steps: [
            {
              short: "Moteur",
              chapter: "setup",
              title: "Moteur thermique : reçoit Q_C, produit W < 0",
              body: [
                "Un <strong>moteur</strong> prélève de la chaleur à la source chaude (<code>Q_C &gt; 0</code>), rejette <code>Q_F &lt; 0</code> à la source froide et fournit du travail (<code>W &lt; 0</code>).",
                "Le rendement vaut <code>η = −W / Q_C ≤ 1 − T_F/T_C &lt; 1</code>."
              ],
              formula: { label: "Moteur thermique", eq: "η = −W / Q_C = 1 + Q_F / Q_C ≤ 1 − T_F / T_C" },
              metrics: { sens: ["Horaire", "good"], signes: ["W<0, Q_C>0, Q_F<0", "hot"], perf: ["η < 1", "good"] },
              scene: {
                kind: "machine",
                title: "Moteur thermique (cycle moteur)",
                badge: "W < 0",
                machine: { mode: "engine", hotTitle: "Source chaude T_C", coldTitle: "Source froide T_F", qHotLabel: "Q_C > 0", qColdLabel: "Q_F < 0", wLabel: "W < 0 (fourni)" }
              }
            },
            {
              short: "Frigorifique",
              chapter: "technique",
              title: "Machine frigorifique : reçoit W > 0, pompe Q_F > 0",
              body: [
                "En inversant le sens du cycle (anti-horaire, on consomme de l'électricité <code>W &gt; 0</code>), on extrait de la chaleur de l'enceinte froide (<code>Q_F &gt; 0</code>) pour la rejeter dehors (<code>Q_C &lt; 0</code>).",
                "L'effet utile est <code>Q_F</code> : <code>COP_frigo = Q_F / W ≤ T_F / (T_C − T_F)</code>."
              ],
              formula: { label: "Machine frigorifique (TD 4 Ex. 4)", eq: "COP_frigo = Q_F / W ≤ T_F / (T_C − T_F)" },
              metrics: { sens: ["Anti-horaire", "cold"], signes: ["W>0, Q_F>0, Q_C<0", "cold"], perf: ["COP souvent > 1", "good"] },
              scene: {
                kind: "machine",
                title: "Réfrigérateur (effet utile = Q_F > 0)",
                badge: "COP_frigo",
                machine: { mode: "frigo", hotTitle: "Pièce chaude T_C", coldTitle: "Intérieur frigo T_F", qHotLabel: "Q_C < 0 (rejeté)", qColdLabel: "Q_F > 0 (extrait)", wLabel: "W > 0 (reçu)" }
              }
            },
            {
              short: "Pompe à chaleur",
              chapter: "recap",
              title: "Pompe à chaleur (PAC) : l'effet utile est −Q_C > 0",
              body: [
                "Même machine inversée, mais l'objectif est maintenant de <strong>chauffer la salle</strong> (source chaude <code>T_C</code>) en pompant la chaleur de l'extérieur froid (<code>T_F</code>) !",
                "<code>COP_PAC = |Q_C| / W = −Q_C / W = 1 + COP_frigo ≤ T_C / (T_C − T_F)</code>. On obtient ainsi plus d'1 kWh de chaleur par kWh électrique consommé (TD 4 Ex. 2)."
              ],
              formula: { label: "Pompe à chaleur (TD 4 Ex. 2)", eq: "COP_PAC = |Q_C| / W = 1 + COP_frigo ≤ T_C / (T_C − T_F)" },
              metrics: { sens: ["Anti-horaire", "hot"], signes: ["W>0, Q_F>0, Q_C<0", "hot"], perf: ["COP_PAC > 1", "good"] },
              scene: {
                kind: "machine",
                title: "Pompe à chaleur (effet utile = |Q_C|)",
                badge: "COP_PAC",
                machine: { mode: "pac", hotTitle: "Salle chauffée T_i", coldTitle: "Extérieur T_e", qHotLabel: "|Q_C| (utile)", qColdLabel: "Q_F > 0 (gratuit)", wLabel: "W > 0 (payé)" }
              }
            }
          ]
        },
        {
          id: "otto",
          title: "Cycle d'Otto (Beau de Rochas)",
          subtitle: "Moteur à essence à 4 temps : 2 adiabatiques + 2 isochores et rendement en fonction du taux de compression τ.",
          tags: ["Partie 5 · Moteur essence"],
          metrics: [
            { k: "phase", label: "Phase", icon: "activity" },
            { k: "tau", label: "Taux τ = V_max/V_min", icon: "gauge" },
            { k: "eta", label: "Rendement η", icon: "award" }
          ],
          legend: [["work", "Adiabatiques (1→2, 3→4)"], ["hot", "Isochore combustion (2→3)"], ["cold", "Isochore échappement (4→1)"]],
          goals: [
            { step: 1, text: "Identifier les 4 transformations du cycle d'Otto" },
            { step: 2, text: "Montrer que Q_reçue = Q₂₃ (isochore)" },
            { step: 3, text: "Établir η_Otto = 1 − τ^(1−γ)" }
          ],
          steps: [
            {
              short: "Compression",
              chapter: "setup",
              title: "1 → 2 : Compression adiabatique (taux τ = V₁ / V₂)",
              body: [
                "Après l'admission du mélange air-essence, le piston comprime rapidement le gaz sans échange de chaleur : <code>V₁ → V₂ = V₁ / τ</code>.",
                "La pression et la température montent fortement selon Laplace : <code>T₂ = T₁ · τ^(γ−1)</code>."
              ],
              formula: { label: "Taux de compression volumétrique", eq: "τ = V₁ / V₂ > 1   ⇒   T₂ = T₁ · τ^(γ−1)" },
              metrics: { phase: ["1 → 2 (Adia)", "work"], tau: ["τ = V₁/V₂ ≈ 9", "good"], eta: ["—", ""] },
              scene: {
                kind: "pv",
                title: "Cycle d'Otto (Beau de Rochas)",
                badge: "1 → 2",
                pv: {
                  curves: [{ points: D.adiPts(6.5, 1.4, 3.8, 1.3), tone: "work", cur: true, arrow: true, draw: true, label: "Compression" }],
                  points: [{ v: 3.8, p: 1.0, label: "1", done: true, proj: true, vLab: "V_max" }, { v: 1.3, p: 4.5, label: "2", active: true, proj: true, vLab: "V_min" }]
                }
              }
            },
            {
              short: "Étincelle 2→3",
              chapter: "technique",
              title: "2 → 3 : Combustion isochore (explosion rapide)",
              body: [
                "La bougie déclenche l'étincelle au point mort haut : la combustion est si rapide que le piston n'a pas le temps de bouger (<code>V = cte</code>).",
                "Le système reçoit la chaleur <code>Q_C = Q₂₃ = n c_V (T₃ − T₂) &gt; 0</code>."
              ],
              formula: { label: "Apport de chaleur (V = cte)", eq: "Q₂₃ = n c_V (T₃ − T₂) > 0   (W₂₃ = 0)" },
              metrics: { phase: ["2 → 3 (Isochore)", "hot"], tau: ["V = V_min", ""], eta: ["Q₂₃ reçu", "hot"] },
              scene: {
                kind: "pv",
                title: "Explosion à volume constant (2 → 3)",
                badge: "2 → 3",
                pv: {
                  curves: [
                    { points: D.adiPts(6.5, 1.4, 3.8, 1.3), tone: "work", done: true, arrow: true },
                    { points: [[1.3, 4.5], [1.3, 5.1]], tone: "hot", cur: true, arrow: true, draw: true }
                  ],
                  points: [{ v: 3.8, p: 1.0, label: "1" }, { v: 1.3, p: 3.2, label: "2" }, { v: 1.3, p: 5.0, label: "3", active: true }]
                }
              }
            },
            {
              short: "Détente + Échap.",
              chapter: "recap",
              title: "3 → 4 → 1 et rendement η = 1 − τ^(1−γ)",
              body: [
                "Les gaz chauds poussent le piston (détente adiabatique <code>3 → 4</code>, temps moteur), puis refroidissent à <code>V_max</code> (<code>4 → 1</code>, <code>Q₄₁ = n c_V(T₁ − T₄) &lt; 0</code>).",
                "Comme <code>T₄/T₃ = T₁/T₂ = τ^(1−γ)</code>, le rendement ne dépend que de <code>τ</code> et <code>γ</code> : <code>η = 1 − 1 / τ^(γ−1)</code>."
              ],
              formula: { label: "Rendement du cycle d'Otto", eq: "η_Otto = 1 − (T₄ − T₁)/(T₃ − T₂) = 1 − τ^(1−γ)" },
              callout: { kind: "tip", title: "Ordre de grandeur", text: "Pour τ = 9 et γ = 1,4 : η = 1 − 9^(-0,4) ≈ 58 % (théorique)." },
              metrics: { phase: ["Cycle complet", "good"], tau: ["τ = V₁/V₂", "good"], eta: ["1 − τ^(1−γ)", "good"] },
              scene: {
                kind: "pv",
                title: "Cycle d'Otto complet : 2 adia + 2 isochores",
                badge: "η = 1 − τ^(1−γ)",
                pv: {
                  areas: [{ points: D.adiPts(7.5, 1.4, 1.3, 3.8).concat([[3.8, 1.0]]).concat(D.adiPts(6.5, 1.4, 3.8, 1.3)), fill: "rgba(208,104,58,0.18)", label: "W_net < 0", lx: 2.35, ly: 2.25 }],
                  curves: [
                    { points: D.adiPts(4.6, 1.4, 3.8, 1.3), tone: "work", arrow: true },
                    { points: [[1.3, 3.19], [1.3, 5.0]], tone: "hot", arrow: true, label: "Q_C > 0" },
                    { points: D.adiPts(7.2, 1.4, 1.3, 3.8), tone: "work", arrow: true },
                    { points: [[3.8, 1.11], [3.8, 0.71]], tone: "cold", arrow: true, label: "Q_F < 0" }
                  ],
                  points: [
                    { v: 3.8, p: 0.71, label: "1" },
                    { v: 1.3, p: 3.19, label: "2" },
                    { v: 1.3, p: 5.0, label: "3" },
                    { v: 3.8, p: 1.11, label: "4" }
                  ]
                }
              }
            }
          ]
        },
        {
          id: "diesel",
          title: "Cycle Diesel",
          subtitle: "Auto-allumage par forte compression (τ ≈ 18) et combustion isobare.",
          tags: ["Partie 5 · Cours animé"],
          metrics: [
            { k: "phase", label: "Combustion", icon: "flame" },
            { k: "tau", label: "Compression τ", icon: "gauge" },
            { k: "eta", label: "Rendement", icon: "award" }
          ],
          legend: [["work", "Adiabatiques"], ["hot", "Isobare d'injection (2→3)"], ["cold", "Isochore (4→1)"]],
          goals: [
            { step: 1, text: "Différencier Diesel (combustion isobare) et Otto (isochore)" },
            { step: 2, text: "Exprimer Q₂₃ = n c_P (T₃ − T₂) et Q₄₁ = n c_V (T₁ − T₄)" },
            { step: 3, text: "Écrire η_Diesel en fonction de τ et du taux d'injection ρ = V₃/V₂" }
          ],
          steps: [
            {
              short: "Combustion P=cte",
              chapter: "setup",
              title: "La différence clé : injection progressive à pression constante",
              body: [
                "Dans un moteur Diesel, on comprime d'abord de l'air pur jusqu'à un taux élevé (<code>τ = V₁/V₂ ≈ 16–22</code>), sans risque d'auto-inflammation prématurée.",
                "Puis on injecte le carburant : la combustion se fait progressivement pendant que le piston recule, à <strong>pression constante</strong> (<code>2 → 3</code>) !"
              ],
              formula: { label: "Chaleur reçue (isobare 2→3)", eq: "Q₂₃ = n c_P (T₃ − T₂) > 0   (P = cte)" },
              metrics: { phase: ["Isobare 2→3", "hot"], tau: ["τ = V₁/V₂ ≈ 18", "good"], eta: ["Q₂₃ = n c_P ΔT", ""] },
              scene: {
                kind: "pv",
                title: "Cycle Diesel : injection isobare 2 → 3",
                badge: "P₂ = P₃",
                pv: {
                  curves: [
                    { points: D.adiPts(5.2, 1.4, 3.8, 1.2), tone: "work", arrow: true },
                    { points: [[1.2, 4.03], [2.1, 4.03]], tone: "hot", cur: true, arrow: true, draw: true, label: "Isobare 2→3" }
                  ],
                  points: [
                    { v: 3.8, p: 0.80, label: "1" },
                    { v: 1.2, p: 4.03, label: "2" },
                    { v: 2.1, p: 4.03, label: "3", active: true }
                  ]
                }
              }
            },
            {
              short: "Rendement",
              chapter: "recap",
              title: "Cycle complet et rendement Diesel",
              body: [
                "Après la détente adiabatique (<code>3 → 4</code>) et le refroidissement isochore (<code>4 → 1</code>, <code>Q₄₁ = n c_V(T₁ − T₄)</code>), le rendement vaut :",
                "<code>η_Diesel = 1 + Q₄₁ / Q₂₃ = 1 − (1 / γ) · (T₄ − T₁) / (T₃ − T₂)</code>. Avec <code>ρ = V₃/V₂</code> : <code>η = 1 − τ^(1−γ) · (ρ^γ − 1) / [γ(ρ − 1)]</code>."
              ],
              formula: { label: "Rendement Diesel", eq: "η_Diesel = 1 − τ^(1−γ) · (ρ^γ − 1) / [γ (ρ − 1)]" },
              callout: { kind: "info", title: "Comparaison Otto vs Diesel", text: "À τ égal, η_Otto > η_Diesel, mais en pratique un Diesel supporte un τ beaucoup plus grand, d'où un meilleur rendement réel." },
              metrics: { phase: ["Cycle complet", "good"], tau: ["τ = 18, ρ = V₃/V₂", "good"], eta: ["η ≈ 60–65 %", "good"] },
              scene: {
                kind: "pv",
                title: "Cycle Diesel complet",
                badge: "Cycle Diesel",
                pv: {
                  areas: [{ points: D.adiPts(11.3, 1.4, 2.1, 3.8).concat([[3.8, 0.8]]).concat(D.adiPts(5.2, 1.4, 3.8, 1.2)).concat([[2.1, 4.03]]), fill: "rgba(47,134,206,0.20)", label: "W_net < 0", lx: 2.4, ly: 2.1, labelColor: "var(--cold)" }],
                  curves: [
                    { points: D.adiPts(5.2, 1.4, 3.8, 1.2), tone: "work", arrow: true },
                    { points: [[1.2, 4.03], [2.1, 4.03]], tone: "hot", arrow: true, label: "Q₂₃ (P=cte)" },
                    { points: D.adiPts(11.3, 1.4, 2.1, 3.8), tone: "work", arrow: true },
                    { points: [[3.8, 1.74], [3.8, 0.80]], tone: "cold", arrow: true, label: "Q₄₁ (V=cte)" }
                  ],
                  points: [
                    { v: 3.8, p: 0.80, label: "1" },
                    { v: 1.2, p: 4.03, label: "2" },
                    { v: 2.1, p: 4.03, label: "3" },
                    { v: 3.8, p: 1.74, label: "4" }
                  ]
                }
              }
            }
          ]
        }
      ]
    }
  ];

  window.THERMO_MODULES = (window.THERMO_MODULES || []).concat(MODULES_PART2);
})();

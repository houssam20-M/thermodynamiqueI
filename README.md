# Thermo Scale — Thermodynamique I

**Site en ligne : https://houssam20-m.github.io/thermodynamiqueI/site/index.html**

Cours interactif de Thermodynamique I : schémas animés étape par étape, simulateur P-V, TD corrigés, cours et examens en PDF. 100 % statique — pas de build, pas de backend, fonctionne hors ligne.

## Contenu

- **17 leçons animées** en 5 modules : outils mathématiques, vocabulaire et gaz parfaits, premier principe et calorimétrie, second principe et entropie, machines thermiques.
- **23 exercices de TD corrigés pas à pas** (TD 1 → TD 4) : énoncé, correction animée et simulateurs numériques (cycles P-V, entropie, rendement, COP…).
- **Simulateur P-V** : isotherme, isobare, isochore, adiabatique, cycles de Carnot / Otto / Diesel.
- **Visionneuse PDF** page par page (516 pages WebP pré-rendues) pour les cours, TD et examens.
- Recherche rapide `Ctrl+K` / `⌘K`, thème clair/sombre, progression sauvegardée dans le navigateur.

## Lancer en local

```bash
python3 -m http.server 8080
```

Puis ouvrir : http://localhost:8080/site/index.html

## Structure

| Dossier | Contenu |
|---|---|
| `site/index.html` | point d'entrée du site |
| `site/assets/` | CSS, JS, schémas SVG, leçons et corrections TD |
| `site/reader/` | pages WebP de la visionneuse PDF |
| `01-cours/`, `02-td/`, `03-examens/` | PDF sources référencés par le site |

Développé par **HOUSSAM OUBAHA**.

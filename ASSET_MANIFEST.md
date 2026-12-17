# Asset- und Lizenzmanifest – Frontier Visual Edition 0.2

Stand: 17. Dezember 2026  
Geltungsbereich: Öffentliche Browser-Demo (`menders78-max/frontier-exiles-saga`)

## 1. Übersicht der Laufzeitdateien (GitHub Pages)

Alle von der Anwendung geladenen Dateien liegen relativ im Repository und erzeugen keinerlei externe Netzwerkanfragen:

| Pfad | Typ | Herkunft | Lizenz / Freigabe |
|---|---|---|---|
| `index.html` | HTML | Eigenentwicklung (auf Basis Frontier 0.1) | Öffentlich für diese Demo freigegeben |
| `frontier.js` | Gebündeltes JavaScript | Gebaut aus `src/*.js` inkl. Three.js & Lucide | Eigenentwicklung + MIT / ISC (siehe Abschnitt 2) |
| `src/style.css` | CSS | Eigenentwicklung | Öffentlich für diese Demo freigegeben |
| `assets/frontier.jpeg` | Titelpanorama (JPEG, 2048 × 878, web-optimiert) | Übernommen aus dem öffentlichen Basisrepository `menders78-max/Frontier` | Für die öffentliche Browser-Demo bereits freigegeben |
| `assets/cinzel-latin-600-normal.woff2` | Webfont | `@fontsource/cinzel` | SIL Open Font License 1.1 (OFL-1.1) |
| `assets/cinzel-latin-800-normal.woff2` | Webfont | `@fontsource/cinzel` | SIL Open Font License 1.1 (OFL-1.1) |
| `assets/eb-garamond-latin-400-italic.woff2` | Webfont | `@fontsource/eb-garamond` | SIL Open Font License 1.1 (OFL-1.1) |
| `assets/source-sans-3-latin-400-normal.woff2` | Webfont | `@fontsource/source-sans-3` | SIL Open Font License 1.1 (OFL-1.1) |
| `assets/source-sans-3-latin-600-normal.woff2` | Webfont | `@fontsource/source-sans-3` | SIL Open Font License 1.1 (OFL-1.1) |
| `assets/licenses.txt` | Lizenzsammlung | Automatisch aus `node_modules/*/LICENSE` erzeugt | Volltexte aller Drittlizenzen |

## 2. Drittanbieter-Bibliotheken

| Paket | Version | Verwendung | Lizenz |
|---|---|---|---|
| `three` | 0.180.0 | WebGL-2-Rendering, PBR, Post-Processing (`EffectComposer`, `UnrealBloomPass`, `ShaderPass`, `OutputPass`) | MIT |
| `lucide` | 1.91.0 | UI-Vektorsymbole | ISC |
| `@fontsource/cinzel` | 5.3.1 | Überschriften-Schriftart | SIL OFL 1.1 |
| `@fontsource/eb-garamond` | 5.3.1 | Zitat-/Untertitel-Schriftart | SIL OFL 1.1 |
| `@fontsource/source-sans-3` | 5.3.2 | UI-Fließtext-Schriftart | SIL OFL 1.1 |
| `esbuild` | 0.28.2 | Nur Build-Werkzeug (nicht im Browser-Bundle) | MIT |
| `playwright` | 1.66.0 | Nur lokale Testautomatisierung (nicht im Browser-Bundle) | Apache-2.0 |

## 3. Prozedurale Eigeninhalte (Quellcode)

Sämtliche folgenden Inhalte werden zur Laufzeit eigenständig im Quellcode erzeugt – ohne fremde Texturen, ohne externe 3D-Modelle, ohne gekaufte Asset-Packs und ohne interne/private Projektassets:

- **PBR-Texturen (`src/textures.js`):** Albedo-, Normal- und Roughness-Maps für Grasland, Erde, Granitfels, Baumrinde, Holzplanken, Mauerwerk, Schindeldächer, antiken Ruinenbasalt, gewebten Stoff, Leder, geschmiedetes Metall, Fell, Haar und Haut sowie Canvas2D-Vegetationstexturen (Nadelzweige, Eichenlaub, Farne, Grasbüschel, Schilf, Partikel) und prozedurale PMREM-Umgebungskarte.
- **Shader & Post-Processing (`src/sky.js`, `src/world.js`, `src/postfx.js`):** Atmosphärischer Himmel mit Wolken, Tag-/Nachtwechsel, Mond, Sternen, Nordlicht, Spiegelsee-Wassershader mit Tiefenabsorption/Fresnel/Schaum/Regenringen, Multi-Layer-Terrain-Splat-Shader mit Regen-Nässe und Talnebel, selektives HDR-Bloom und Dark-Fantasy-Color-Grading.
- **3D-Modelle (`src/models.js`, `src/landmarks.js`, `src/build-models.js`):** Eigenständige, öffentlich verwendbare männliche und weibliche Demo-Charaktere (nordisch, wüstenkulturell/orientalisch, Grenzgänger), Tiere, Hüter der Schwelle, mittelalterliche Siedlungsgebäude, überwucherte Ruinen, Höhle und 12 Spieler-Bauteile.
- **Audio (`src/audio.js`):** Rein prozedurale Web-Audio-Klangsynthese.

## 4. Ausschlussprüfung (Vertrauliche / Private Daten)

- Keine Dateien aus internen Projekt- oder Konzeptordnern übernommen.
- Keine internen Charaktertechnologien oder privaten Assets enthalten.
- Keine API-Schlüssel, Zugangsdaten, Telemetrie-Endpunkte oder externen CDNs enthalten.

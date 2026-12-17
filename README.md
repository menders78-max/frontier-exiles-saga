# Frontier – Exiles & Saga · Visual Edition 0.2

*The old world has fallen. Your story begins.*

**Spielbare Online-Browser-Demo – Visual Edition 0.2** · Deutsch · Einzelspieler · Desktop (WebGL 2)

> **Hinweis zum Mehrspielermodus:** Diese Demo ist aktuell eine reine **Einzelspieler-Version**. Sie kann von mehreren Computern gleichzeitig und unabhängig über dieselbe öffentliche Adresse im Browser gespielt werden. Ein echter gemeinsamer Koop-Modus ist noch nicht enthalten.

---

## Spielen im Browser

1. Die Demo direkt über GitHub Pages in **Google Chrome** oder **Microsoft Edge** öffnen (kein Benutzerkonto, keine Installation, keine externen Dienste).
2. **Neues Spiel** wählen und deine Spielfigur individuell gestalten:
   - Männlicher oder weiblicher Körperbau
   - Kulturelle Erscheinung (**Nordisch**, **Wüstenkultur / Orientalisch** oder **Grenzgänger**) sowie vier Schnellvorlagen
   - Sechs Frisuren, Haar- und Hauttöne sowie Gewandungsfarben
   - Drehbare 3D-Charaktervorschau (per Mausziehen oder Schaltflächen)
   - Überlebensprofil (**Entspannt**, **Ausgewogen**, **Herausfordernd**)
3. **Reise beginnen** wählen und nach der Steuerungsübersicht mit **Welt betreten** das Grenzland erkunden.

Vorausgesetzt sind ein aktueller Desktop-Browser (Chrome / Edge) mit aktiviertem WebGL 2 und Hardwarebeschleunigung sowie Maus und Tastatur.

---

## Grafikprofile

Über **Einstellungen → Grafikprofil** stehen drei Profile bereit:

- **Hoch (Standard):** Volle PBR-Materialien (Normal- und Roughness-Maps), dynamische PMREM-Umgebungsreflexionen, ACES-Filmic-Tonemapping, weiche dynamische Schatten, HDR-Bloom für Runen, Fenster und Feuer, atmosphärisches Color-Grading, volle Vegetationsdichte und Wettereffekte. Optimiert für **60+ FPS bei 2560 × 1440** auf moderner Desktop-Hardware.
- **Mittel:** PBR-Beleuchtung und Schatten ohne Post-Processing-Bloom sowie leicht reduzierte Vegetationsdichte.
- **Niedrig:** Reduzierte Auflösung, deaktivierte Schatten und schlanke Vegetationsdichte für leichtere Systeme.

---

## Enthaltene Spielmechaniken

Alle Kernmechaniken des Grenzland-Prototyps sind vollständig spielbar:

- **Charaktererstellung & Individualisierung** mit drehbarer 3D-Vorschau
- **Freie 3rd-Person-Kamera**, Bewegung, Sprint, Sprung und Ausweichrolle
- **Erkundung von 8 Orten:** Wanderpfad, Grenzwacht, Düsterhain, Sonnenwiese, Spiegelsee, Krähenlager, Tor der Alten und Erzkluft
- **Ressourcensammlung** (Holz, Stein, Pflanzenfasern, Heilkräuter, Waldbeeren, Quellwasser, Kupfer- und Eisenerz) mit Qualitätsstufen und Nachwuchs
- **Inventar, Ausrüstung & Schnellzugriff (1–8)** inkl. Verschleiß, Reparatur und Veredelung
- **Handwerk** (Werkzeuge, Waffen, Bogen & Pfeile, Lederrüstung, Fackel, Braten)
- **Bausystem** mit 12 Bauteilen (Fundament, Wände, Türrahmen, Tür, Fensterwand, Dach, Treppe, Lagerfeuer, Werkbank, Schmiede, Lagertruhe, Schlafplatz), Einrasten und Abbau
- **Nah- und Fernkampf** (leichter & schwerer Angriff, Blocken, Zielen, Ausweichen) gegen Tiere, Räuber und den Hüter der Schwelle
- **5 Dorfbewohner in Grenzwacht** mit Dialogen, Handel und Aufträgen
- **Überlebenssystem** (Gesundheit, Ausdauer, Hunger, Durst, Temperatur, Tag-/Nachtwechsel, Regen & Nebel)
- **8 Fertigkeiten** mit Erfahrungspunkten und Stufenaufstiegen
- **3 dynamische Weltereignisse** (Überfall am Dorf, Gefahr in der Wildnis, Erwachen der Alten)
- **Speichern & Laden** (automatisch lokal im Browser sowie JSON-Export und -Import, abwärtskompatibel zu Spielständen der Version 0.1)

---

## Steuerung

| Taste / Eingabe | Aktion |
|---|---|
| `W A S D` / Maus / Mausrad | Laufen, Kamera drehen, Kameradistanz |
| `Umschalt` / `Leertaste` / `Strg` | Sprinten, Springen, Ausweichen |
| `E` | Sammeln, Sprechen, Tür öffnen, Rasten, Station nutzen |
| Linksklick / Halten (> 0,4 s) | Leichter / Schwerer Angriff, im Baumodus platzieren |
| Rechts halten | Blocken oder mit dem Bogen zielen |
| `1` – `8` | Schnellzugriff |
| `I` / `C` / `K` | Inventar, Charakter, Fertigkeiten |
| `Tab` / `B` | Handwerk, Bauen |
| `R` / `X` | Bauteil drehen / Bauteil abbauen |
| `M` | Weltkarte, Wegpunkt & Weltereignisse |
| `Esc` | Zurück, Bauen beenden oder Pause |

---

## Spielstände & Datenschutz

- Spielstände und Einstellungen werden ausschließlich lokal im Browser (`localStorage`) gespeichert.
- Über **Pause → Spielstände** lassen sich Spielstände jederzeit als JSON-Datei exportieren und importieren.
- Die Demo lädt ausschließlich lokale Dateien derselben Herkunft. Es gibt **keine Telemetrie**, **keine externen API-Aufrufe**, **kein Tracking** und **keine Benutzerkonten**.

---

## Lokale Entwicklung & Tests

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd test
```

## Lizenzen

Sämtliche 3D-Modelle, Shader, PBR-Texturen, Vegetationsgrafiken und Web-Audio-Klänge werden im Quellcode prozedural erzeugt. Die Lizenzen aller eingebundenen Open-Source-Bibliotheken und Schriftarten sind vollständig in [assets/licenses.txt](assets/licenses.txt) und im [ASSET_MANIFEST.md](ASSET_MANIFEST.md) dokumentiert.

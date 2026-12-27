![Beispielbild1](Beispielbild1.png)

# Ausgaben-Visualizer

Lokales Web-Tool zur Visualisierung von Kontoauszügen und Ausgaben im CSV-Format (Semikolon-getrennt, UTF-8) als interaktives Liniendiagramm mit Kennzahlen und Gehaltszyklus-Ansicht.

## Nutzung

Direkt über [GitHub Pages](https://joshua97979.github.io/Ausgaben-Visualizer/) aufrufen oder die HTML-Datei lokal im Browser öffnen – kein Build-Schritt oder Backend nötig.

## Funktionen

- Liniendiagramm für den Kontoverlauf mit farblicher Unterscheidung von Einnahmen und Ausgaben sowie optionaler Monatsansicht
- CSV-Import mit Startbetrag, Schwellenwert-Labeln und Live-Kennzahlen (Endsaldo, Einnahmen, Ausgaben, Netto)
- Interaktives Zoomen (Mausrad), Verschieben (Ziehen) und Zurücksetzen (Mausrad-Klick)
- Hover-Tooltip mit Buchungsdetails, Klick-Hervorhebung nach IBAN sowie Shift-Klick-Hervorhebung ähnlicher Verwendungszwecke (inkl. Legende)
- Gehaltsquellen-Verwaltung (IBAN) und Gehaltszyklus mit Label-Versatz (`-1M` / `0M` / `+1M`)
- Regler für horizontalen und vertikalen Abstand sowie lokale Speicherung der Einstellungen im `localStorage`

## CSV-Erwartung

Erwartet wird eine UTF-8-codierte, Semikolon-getrennte (`;`) CSV-Datei – z. B. der CSV-Export der Sparkasse (App oder Webseite). Die Spalten werden **anhand der exakten Überschrift** in der ersten Zeile zugeordnet; die Reihenfolge ist egal und zusätzliche Spalten werden einfach ignoriert.

- **Pflichtspalte:** `Betrag` (deutsches Zahlenformat, z. B. `-49,99` oder `1.234,56`)
- **Optionale Spalten:** `Buchungstag` (`TT.MM.JJJJ`), `Beguenstigter/Zahlungspflichtiger`, `Kontonummer/IBAN`, `Verwendungszweck`

Der Saldo wird automatisch aus dem Startbetrag plus Buchungen berechnet. Alle Daten bleiben lokal im Browser.

## Hinweis zur Erstellung

Der Code dieses Projekts wurde hauptsächlich mit **Gemini (Google)** erstellt.
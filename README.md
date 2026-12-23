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

Passend für den CSV-Export der Sparkasse (z. B. über App oder Webseite) mit dem Aufbau:

`Buchungstag;Valuta;Buchungstext;Beguenstigter/Zahlungspflichtiger;Kontonummer/IBAN;Verwendungszweck;Betrag;Waehrung;Kategorie;Saldo`

Davon werden aktuell nicht alle Spalten ausgewertet, sondern vor allem `Buchungstag`, `Beguenstigter/Zahlungspflichtiger`, `Kontonummer/IBAN`, `Verwendungszweck`, `Betrag` und `Kategorie` (der Saldo wird aus Startbetrag plus Buchungen berechnet). Alle Daten bleiben lokal im Browser.

## Hinweis zur Erstellung

Der Code dieses Projekts wurde hauptsächlich mit **Gemini (Google)** erstellt.
# 🏁 Racing Track App

Einfacher iRacing-Rundenzeiten-Tracker für das Heimnetz: Rundenzeiten von dir und deinen Freunden
eingeben (Wer – Welche Zeit – Welche Strecke – Welches Auto) und auf einem sortier- und
filterbaren Dashboard anzeigen. Die Daten liegen in einer SQLite-Datei auf dem NAS.

## Features

- Auswahllisten für Strecke und Auto mit allen aktiven iRacing-Inhalten
  (Strecken: alle Road-Kurse inkl. Varianten – Roval- und Street-Courses dabei, Oval/Dirt/Rallycross raus;
  Autos: Road-Klassen; Stand in `public/iracing-data.js`)
- Dashboard mit Klick-Sortierung auf jeder Spalte (auf-/absteigend, auch nach Datum)
- Filter nach Fahrer, Strecke und Auto plus Freitextsuche
- Bestzeit pro Strecke wird grün mit 🏆 hervorgehoben
- Kennzahlen: Runden im Filter, Bestzeit, gesamte Fahrzeit, aktive Fahrer
- Einträge bearbeiten und löschen
- **Aktueller Fahrer + Stream Deck:** „Steht am Rig“ zeigt, wer gerade fährt; per HTTP-Aufruf
  (z. B. Stream-Deck-Plugin „HTTP Request“) setzt ein Button pro Freund den Fahrer:
  `http://<nas-ip>:8080/api/current-driver?driver=<Name>&pin=<PIN>`
- **Garage-61-Sync:** holt neue Runden aus deinem Garage-61-Konto (inkl. Teamkollegen) und pflegt
  sie automatisch ein – auch invalide Runden, diese sind im Dashboard mit „⚠️ invalide" markiert
  (Vermerk „Import: Garage 61 (invalide)" in der Notiz-Spalte). Auf der Nürburgring-Nordschleife
  „Touristenfahrten" werden zusätzlich Pit-In- und Pit-Out-Runden importiert (Markierung
  „🅿️ Pit In/Out"), auf allen anderen Strecken nur vollständige Runden. Der Sync beginnt mit der
  ersten Synchronisierung: alles, was danach gefahren wird, wird importiert. Runden werden
  anhand ihres Zeitstempels dem Fahrer zugeordnet, der laut „Steht am Rig“-Protokoll zu dem
  Zeitpunkt angemeldet war. Voraussetzung: `GARAGE61_TOKEN` in der `docker-compose.yml`
  (API-Token aus dem Garage-61-Entwicklerportal). Ohne Token bleibt der Sync inaktiv.
- PIN-Schutz, Dark Mode, responsiv für iPad und Smartphone („Zum Home-Bildschirm“ macht es zur App, inkl. eigenem App-Icon)
- Daten in einer einzelnen SQLite-Datei – einfach zu sichern

## Setup auf der Synology NAS (Container Manager)

1. Repo auf die NAS klonen oder die Dateien in einen freigegebenen Ordner legen
   (z. B. `/docker/racing-track-app`).
2. In `docker-compose.yml` die Umgebungsvariable `APP_PIN` auf eine eigene PIN setzen
   (im Repo aktuell: `213`). Optional: `GARAGE61_TOKEN` mit dem API-Token aus dem
   [Garage-61-Entwicklerportal](https://garage61.net/developer) füllen, um den Sync zu aktivieren.
3. *Container Manager* → *Projekt* → *Erstellen* → den Ordner mit der
   `docker-compose.yml` auswählen → *Erstellen*.
4. Im Heimnetz öffnen: `http://<nas-ip>:8080`, PIN eingeben, fertig.
5. Auf dem iPad/Smartphone: über „Teilen → Zum Home-Bildschirm“ als App ablegen.

Die Datenbank liegt unter `./data/racing.db` neben der Compose-Datei – dieser Ordner
reicht als Backup.

> Die App ist bewusst **nur im Heimnetz** erreichbar: kein Port-Forwarding am Router einrichten.

## Lokale Entwicklung

```bash
npm install
APP_PIN=iracing npm start
# http://localhost:8080
```

Erfordert Node.js 22.5+ (nutzt das eingebaute `node:sqlite`).

## Technik

- **Backend:** Node.js + Express, SQLite über `node:sqlite` (keine nativen Abhängigkeiten)
- **Frontend:** klassisches HTML/CSS/JS, keine Build-Schritte
- **Auth:** PIN wird gegen die Umgebungsvariable `APP_PIN` geprüft und auf dem Gerät gespeichert

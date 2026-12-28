# Volle Ladung

RC-Rennspiel im Browser: Stunts, Boost und Ladespuren, mit gemeinsamer Lobby für bis zu 8 Autos.

**Spielen:** `https://DEIN-GITHUB-NAME.github.io/volle-ladung/`

## Aufbau

- `site/` ist das Spiel, genau dieser Ordner geht online
- `tests/check.mjs` prüft Dateien, Syntax und simuliert Testrennen
- `.github/workflows/deploy.yml` ist die Pipeline

Bei jeder Änderung auf `main` laufen erst die Prüfungen, dann geht das Spiel online. Schlägt eine Prüfung fehl, bleibt die alte Version stehen.

Lokal prüfen: `node tests/check.mjs`

Die Spieler verbinden sich direkt miteinander (WebRTC). Den ersten Kontakt stellt der öffentliche PeerJS-Server her. Mitspieler können technisch die IP-Adressen der anderen sehen.

Lizenzen der verwendeten Bibliotheken und Schriften: `LIZENZEN.txt`

## Goldhain Brauerei

Zweites Spiel in diesem Projekt: Tavernen- und Heldenspiel im Ordner `site/goldhain/`, online unter `/volle-ladung/goldhain/`. Spielstände liegen im Browser des Spielers.

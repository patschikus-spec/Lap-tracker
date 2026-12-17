# Abi 2027 – App für das NRW-Abitur

Android-App (und offline-fähige Web-App) für das Abitur 2027 in NRW mit
**Mathematik LK, Englisch LK, Chemie GK (3. Fach) und Erdkunde bilingual (4. Fach, mündlich)**.

## Funktionen

- **Start:** Countdown zur nächsten Abiturprüfung, nächste Termine, Lernstand je Fach.
- **Kalender:** Monats- und Listenansicht mit Ferien NRW 2026/27, Feiertagen, allen
  Rahmenterminen des Abiturs 2027 (Zulassung, letzter Unterrichtstag, Prüfungstermine,
  Nachschreibtermine, mündliche Prüfungen, Zeugnisausgabe). Eigene Termine (Klausuren,
  Lerntage …) per **+** hinzufügen, antippen zum Bearbeiten/Löschen.
- **Fächer:** Themenübersicht je Fach nach den offiziellen *Vorgaben Abitur 2027*
  (Inhaltsfelder, inhaltliche Schwerpunkte, Fokussierungen), Prüfungsinfos (Dauer,
  Aufbau, Hilfsmittel) und Suche über alle Themen.
- **Jedes Thema** hat einen eigenen Bereich mit Vorgaben-Wortlaut, Lernhinweisen,
  Lernstand (Offen / In Arbeit / Sitzt), **Notizen** und **To-dos**. Zusätzlich gibt es
  pro Fach „Allgemeine Notizen“.
- **Infos:** Abifächer, Punkteberechnung im Überblick, Tipps, Datensicherung
  (Export/Import), Quellen.

Alle Daten bleiben lokal auf dem Gerät.

## APK bekommen

Bei jedem Push wird über GitHub Actions (`.github/workflows/abi-app-android.yml`) eine
APK gebaut und im Release **„abi-app-latest“** des Repos als `Abi-2027.apk`
veröffentlicht. Auf dem Handy herunterladen, öffnen, „Aus unbekannten Quellen
installieren“ erlauben.

**Updates ohne Neuinstallation:** Lege im Repo unter *Settings → Secrets and
variables → Actions* ein Secret `ABI_APP_KEYSTORE_BASE64` an (Base64 eines
Keystores mit dem Alias `androiddebugkey`, Passwort `android`). Ohne Secret wird jede
APK mit einem anderen Schlüssel signiert – dann vor dem Update die alte App
deinstallieren und vorher unter *Infos → Sicherung exportieren* die Notizen sichern.

## Lokal entwickeln

```bash
npm run serve            # Web-Version unter http://localhost:8080
npm install && npm run android:init   # Android-Projekt erzeugen (Node ≥ 24, JDK 21, Android SDK)
cd android && ./gradlew assembleDebug
```

Inhalte (Themen, Termine) stehen in `www/data.js`.

## Quellen (Stand Dezember 2026)

- Vorgaben Abitur 2027 für Mathematik, Englisch (geänderte Fassung), Chemie, Geographie –
  standardsicherung.schulministerium.nrw.de
- Runderlass „Rahmentermine und Fachprüfungstermine … Abiturprüfungen 2027“ (BASS)
- Ferienordnung NRW bis 2029/30 – schulministerium.nrw

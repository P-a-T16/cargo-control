# Cargo-Control

🚚 CargoControl – Entwicklungsstand (aktuelle Zusammenfassung)
Grundidee des Spiels

CargoControl ist ein Online-Browser-Wirtschaftsspiel über Spedition und Logistik.

Der Spieler startet als:

🚐 Einzelunternehmer

und entwickelt seine Firma über viele Spielstunden oder reale Spielzeit zu:

🚐 Einzelunternehmer
↓
🚚 kleine Transportfirma
↓
🏢 Spedition
↓
🏭 Logistikunternehmen
↓
🌍 internationaler Logistikkonzern

Der Fokus liegt auf:

Wirtschaftssimulation

Transportmanagement

Flottenmanagement

realer Karte

Multiplayer-Wirtschaft

🗺️ Spielwelt

Die Spielwelt basiert auf einer realen Karte.

Technologien:

OpenStreetMap
Leaflet.js
OSRM Routing

Spieler sehen:

echte Städte

reale Entfernungen

Straßenverbindungen

Ländergrenzen

Routing berechnet:

Start
→ Route
→ Entfernung
→ Fahrzeit
🚐 Spielstart

Der Spieler startet sehr klein.

Startbedingungen:

Home Office
1–3 Fahrzeuge
Spieler fährt selbst

Typische Startaufträge:

Pakete

Möbel

Ersatzteile

Medikamente

Baumaterial

🚚 Fahrzeugklassen

Aktuell im Spiel:

Fahrzeug	Geschwindigkeit
🚐 Transporter	~110 km/h
🚛 LKW	~85 km/h

Geplante Erweiterungen:

Fahrzeug	Einsatz
Transporter	Kurierdienste
7,5t LKW	regionale Transporte
18t LKW	mittlere Transporte
Sattelzug	Fernverkehr
🚛 Trailer-System (geplant)

Später können Fahrzeuge Trailer ziehen:

Trailer	Ware
Planenauflieger	Paletten
Kühlauflieger	Lebensmittel
Tankauflieger	Flüssigkeiten
Containerchassis	Container
Tieflader	Maschinen
📦 Auftragssystem

Ein Auftrag besteht aus:

Firma
Ware
Menge
Route
Preis

Beispiel:

FastFreight
Berlin → Hamburg
Möbel
8 Paletten
1141 €

Spieler kann Aufträge:

annehmen
→ Fahrzeug fährt Route
→ Lieferung
→ Geld
🚚 Fahrzeugbewegung

Das System nutzt:

OSRM Routing
Leaflet Map
Zeitbasierte Animation

Ablauf:

Auftrag angenommen
↓
Route wird berechnet
↓
Route wird auf Karte gezeichnet
↓
Fahrzeugmarker fährt entlang der Strecke
↓
Lieferung abgeschlossen
↓
Geld wird gutgeschrieben

Technik:

progress = (Zeit / Fahrzeit)
Position = Route * progress
📍 Städte im aktuellen Prototyp

Momentan sind diese Städte eingebaut:

Hamburg
Berlin
Köln
Frankfurt
München
Stuttgart
Düsseldorf
Dortmund

Diese dienen als:

Startpunkte

Zielpunkte

Job-Generator

📊 Wirtschaftssystem (Prototyp)

Aktuell:

Jobs werden zufällig generiert

Preisberechnung:

Preis = Distanz * 4
      + Paletten * 15

Später geplant:

Angebot / Nachfrage
Industrieproduktion
Events
Spieleraktivität
🧑‍✈️ Fahrersystem (geplant)

Fahrer werden später Eigenschaften besitzen:

Erfahrung
Zuverlässigkeit
Fahrstil
Wohnort
Einsatzradius
⏱️ Lenkzeiten (geplant)

Für LKW:

max Fahrzeit
Pflichtpausen

Beeinflusst:

Ferntransporte

Lieferzeiten

🚨 Pannen & Unfälle (geplant)

Während Transporte können auftreten:

Reifenplatzer
Motorschaden
Unfall

Folgen:

Verspätung
Ware beschädigt
Transport abgebrochen
📦 Transportversicherung (geplant)

Spieler kann Transporte versichern.

Ohne Versicherung:

Totalverlust
🤝 Firmenbewertung (geplant)

Firmen merken sich Spielerleistung.

Bewertungssystem:

⭐
⭐⭐
⭐⭐⭐
⭐⭐⭐⭐
⭐⭐⭐⭐⭐

Einfluss auf:

Preis
Aufträge
Exklusivverträge
⚙️ Technik

Frontend:

HTML
CSS
JavaScript
Leaflet

Routing:

OSRM

Karte:

OpenStreetMap
🎮 Aktueller spielbarer Prototyp

Das Spiel kann momentan:

Karte
OpenStreetMap anzeigen
Deutschland zentrieren
Städte anzeigen
Fahrzeuge
Transporter kaufen
LKW kaufen
Flottenanzeige
Aufträge
Jobs werden automatisch generiert
Auftragssystem
Auftrag annehmen
Route anzeigen
Fahrzeug fährt
Lieferung
Geld erhalten
Fahrzeugbewegung
Marker bewegt sich entlang OSRM Route
Map
Route wird auf Karte angezeigt
Start und Ziel sichtbar
🎨 UI-System (neues Design)

Wir haben das UI komplett überarbeitet.

Layout:

+------------------------------------------------+
| CargoControl | Geld | Fahrzeuge | Flotte       |
+---------------+--------------------------------+
| Sidebar       | Map                            |
|               |                                |
| Dashboard     |                                |
| Karte         |                                |
| Aufträge      |                                |
| Fahrzeuge     |                                |
| Fahrer        |                                |
| Gebäude       |                                |
| Wirtschaft    |                                |
| News          |                                |
+---------------+--------------------------------+
| Statusbar                                      |
+------------------------------------------------+
🎨 Farbdesign (neu)

Du wolltest kein Blau → daher wurde alles angepasst.

Farbschema:

Hintergrund        #0f0f0f
Panels             #282828
Cards              #333
Buttons            #444
Highlight          #888
Text               #ffffff
Route              #e53935

Also:

schwarz
dunkelgrau
grau
rot (Route)
weiß (Text)

Wir haben außerdem entfernt:

blauer Hintergrund
blaue Buttons
blaue Route
🗺️ Map-Route

Die Route auf der Karte ist jetzt:

Rot (#e53935)

Dadurch sieht man sie besser auf der Karte.

📊 Job-UI

Aufträge erscheinen rechts als Karten:

Firma
Route
Ware
Paletten
Preis
Button: Annehmen

Beispiel:

FastFreight
Berlin → Hamburg
Möbel
8 Paletten
1141 €
[Annehmen]
🧩 Nächste sinnvolle Entwicklungsschritte

Die wichtigsten Features als nächstes:

1️⃣ permanente Fahrzeuge auf der Karte

Statt nur während einer Route.

2️⃣ Flottenübersicht
🚐 Transporter #1  frei
🚐 Transporter #2  Hamburg → Berlin
🚛 LKW #1          Köln → Frankfurt
3️⃣ Statusmeldungen unten
🚚 LKW #1 hat Frankfurt erreicht
📦 Auftrag abgeschlossen
💰 +1141 €
4️⃣ Start / Ziel Marker
📍 Start
🏁 Ziel
5️⃣ Branchen / Industrien

z.B.

Lebensmittel
Stahl
Automobil
Elektronik
🚀 Der aktuelle Entwicklungsstand

Der Prototyp ist bereits:

spielbar

Features:

Karte
Fahrzeuge
Aufträge
Routing
Fahrzeugbewegung
Bezahlung
UI
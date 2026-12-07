# Bewerbungen bei Partnerprogrammen

Stand 11.11.2026. Nichts davon ist abgeschickt. Daniel legt die Konten an und sendet ab, die KI bereitet vor.
Die Tabelle unten wird aus `src/data/brands.json` erzeugt: `npm run bewerbungen`.

## Bevor du dich bewirbst (sonst droht Ablehnung wie bei xmasgift.shop)

- [ ] Seite ist live unter `https://www.weihnachtsmann.store`
- [ ] `curl -sI https://weihnachtsmann.store/impressum/ | grep -i location` zeigt `https://www.weihnachtsmann.store/impressum/` (Pfad bleibt erhalten)
- [ ] Impressum, Datenschutz, Werbehinweis und „Über uns“ (mit deinem Namen) sind erreichbar
- [ ] `partner@weihnachtsmann.store` leitet an dein Postfach weiter (Cloudflare Email Routing)
- [ ] Ein Social-Profil existiert und ist in der Bewerbung angegeben (Pinterest reicht)
- [ ] Mit der Gestoría geklärt: Die Netzwerke fragen nach Steuerdaten. Anmeldung vor oder nach der Autónomo-Registrierung?

## Reihenfolge

1. **Awin** (ein Konto, die meisten unserer Marken). Laut einer Partnerseite fällt bei der Registrierung einmalig 1 € zur Verifizierung an (Drittquelle, Betrag bei der Anmeldung prüfen). Anmeldung: https://ui.awin.com/publisher-signup/de/awin/step1
2. Innerhalb von Awin zuerst die Programme, die bis Heiligabend verkaufen und gut zahlen: **Jochen Schweizer, mydays** (Gutscheine per E-Mail, 11 %), **meinfoto.de** (16 %), **Pets Deli** (17 % Neukunden), **Die Stadtgärtner** (bis 20 %), **momox fashion** (20 % Neukunden), **Sellpy** (15 % Neukunden), **Santaverde** (bis 15 %).
3. Danach die übrigen Awin-Programme aus der Tabelle.
4. **Adcell** (WUNSCHGUTSCHEIN, TeeGschwendner, Holzkern; alle laut Drittquelle, im Netzwerk prüfen): https://www.adcell.de
5. **Webgains** nur, falls Lebkuchen-Schmidt dort bestätigt ist (Drittquelle).
6. Ohne Programm (Steiff, tonies, Manufactum): bleiben wegen der Qualität im Sortiment, verlinkt ohne Provision. Später direkt bei den Marken anfragen.

Nach jeder Zulassung: `npm run add -- approve <marke>` (bei Awin zusätzlich einmalig `awinId` in `src/data/site.json`), bauen, deployen, Testklick im Dashboard prüfen. Erst dann erscheint „Anzeige“ an den Links dieser Marke.

## Daten zum Kopieren

| Feld | Wert |
|---|---|
| Website | https://www.weihnachtsmann.store |
| Name der Seite | Weihnachtsmann-Store |
| Betreiber | Daniel Schindler |
| Anschrift | Calle German Pinzon 40, 07680 Manacor (Illes Balears), Spanien |
| E-Mail | partner@weihnachtsmann.store |
| Art der Seite | Content / redaktioneller Geschenkführer (kein Gutschein-, Cashback- oder Deal-Portal) |
| Sprache, Markt | Deutsch; Deutschland, Österreich, Schweiz |
| Themen | Geschenke, Weihnachten, Familie, Genuss, Spielzeug, Nachhaltigkeit |
| Werbeformen | Textlinks und Produktempfehlungen im redaktionellen Umfeld. Kein SEA auf Markennamen, keine Gutscheincodes, kein Cashback, keine E-Mail-Werbung |
| Impressum | https://www.weihnachtsmann.store/impressum/ |
| Werbehinweis | https://www.weihnachtsmann.store/werbehinweis/ |

## Bewerbungstext (allgemein)

> Guten Tag,
>
> ich betreibe weihnachtsmann.store, einen deutschsprachigen Weihnachtsgeschenk-Führer für Deutschland, Österreich und die Schweiz. Das Konzept: „Der Geschenkführer ohne Amazon“. Wir verkaufen nichts selbst, sondern empfehlen ausgewählte Geschenke und verlinken direkt in die Shops von Herstellern, Manufakturen, Familienbetrieben und Fachhändlern.
>
> Jedes Geschenk bekommt einen eigenen Text (was es ist, warum wir es empfehlen). Preise zeigen wir nur mit Prüfdatum, Werbelinks sind als „Anzeige“ gekennzeichnet. Wir arbeiten ohne Gutscheincodes, ohne Cashback und ohne Markengebote in Suchmaschinen.
>
> Besucher kommen über Pinterest, über KI-Assistenten (die Seite stellt ihre Inhalte maschinenlesbar bereit: llms.txt und Katalog) und über Suchmaschinen. Die Seite ist neu und startet zur Weihnachtssaison 2026. Die Inhalte bleiben das ganze Jahr online und werden jährlich aktualisiert.
>
> [MARKE] passt in unsere Geschenkwelt „[RAUM]“. Ich würde mich freuen, Ihre Produkte dort als Partner zu empfehlen.
>
> Freundliche Grüße
> Daniel Schindler
> weihnachtsmann.store · partner@weihnachtsmann.store

Die eckigen Klammern vor dem Absenden ersetzen. Der Raum zur Marke steht auf `/marken/`.

## Programme

Datenlage: **offiziell** = Awin-Profil oder Seite der Marke am 11.11.2026 gelesen · **drittquelle** = Affiliate-Verzeichnis, vor der Bewerbung im Netzwerk prüfen · **unbekannt** = nichts gefunden.
Sätze sind Standardsätze für Content-Partner. Erst nach der Zulassung gilt, was im Dashboard steht.

<!-- TABELLE:START -->
| Marke | Netzwerk | Provision | Cookie | Datenlage | Link | Geschenke | Stand |
|---|---|---|---|---|---|---|---|
| Die Stadtgärtner | Awin | bis 20 % (je nach Modell) | 30 T. | offiziell | [Profil 26319](https://ui.awin.com/merchant-profile/26319) | 4 | offen |
| momox fashion | Awin | 20 % (Neukunden) | 60 T. | offiziell | [Profil 11346](https://ui.awin.com/merchant-profile/11346) | 1 | zugelassen |
| Lucky Pets | Awin | 20 % Neukunden, 7 % Bestandskunden | 30 T. | offiziell | [Profil 129697](https://ui.awin.com/merchant-profile/129697) | 4 | offen |
| Pets Deli | Awin | Content-Partner: 17 % Neukunden, 4 % Bestandskunden | 30 T. | offiziell | [Profil 22950](https://ui.awin.com/merchant-profile/22950) | 1 | offen |
| Birkholz | Awin | 10–17 % (laut Awin individuell) | 30 T. | offiziell | [Profil 57175](https://ui.awin.com/merchant-profile/57175) | 0 | offen |
| meinfoto.de | Awin | 16 % Standard | 30 T. | offiziell | [Profil 14764](https://ui.awin.com/merchant-profile/14764) | 2 | offen |
| Sellpy | Awin | 15 % (Neukunden) | 30 T. | offiziell | [Profil 26107](https://ui.awin.com/merchant-profile/26107) | 1 | offen |
| Santaverde | Awin | bis 15 % | 30 T. | offiziell | [Profil 51141](https://ui.awin.com/merchant-profile/51141) | 11 | zugelassen |
| Tierliebhaber.de | Awin | 15 % Neukunden, 7,5 % Bestandskunden | 30 T. | offiziell | [Profil 86929](https://ui.awin.com/merchant-profile/86929) | 0 | offen |
| Jochen Schweizer | Awin | 11 % (Content-Partner) | 30 T. | offiziell | [Profil 11717](https://ui.awin.com/merchant-profile/11717) | 5 | offen |
| mydays | Awin | 11 % (Content-Partner) | 30 T. | offiziell | [Profil 14087](https://ui.awin.com/merchant-profile/14087) | 2 | offen |
| Terra Canis | Awin | bis 11 % | 30 T. | offiziell | [Profil 11353](https://ui.awin.com/merchant-profile/11353) | 4 | offen |
| medimops | Awin | 10 % Neukunden, 5 % Bestandskunden | 60 T. | offiziell | [Profil 11364](https://ui.awin.com/merchant-profile/11364) | 5 | zugelassen |
| PersonalNOVEL | Awin | bis 10 % | 60 T. | offiziell | [Profil 13559](https://ui.awin.com/merchant-profile/13559) | 2 | zugelassen |
| TIPP-KICK | Awin | bis 10 % | 30 T. | offiziell | [Profil 116381](https://ui.awin.com/merchant-profile/116381) | 2 | zugelassen |
| Knuffelwuff | Awin | 10 % | 30 T. | offiziell | [Profil 114938](https://ui.awin.com/merchant-profile/114938) | 2 | offen |
| BARFGOLD | Awin | bis 10 % | ? | offiziell | [Profil 115050](https://ui.awin.com/merchant-profile/115050) | 0 | offen |
| Hund unterwegs | Awin | 10 % | 30 T. | offiziell | [Profil 22115](https://ui.awin.com/merchant-profile/22115) | 0 | offen |
| Ankerkraut | Awin | 8 % | 30 T. | offiziell | [Profil 127917](https://ui.awin.com/merchant-profile/127917) | 4 | offen |
| ZWILLING | Awin | 8 % (6,4 % mit Gutschein) | 60 T. | offiziell | [Profil 14525](https://ui.awin.com/merchant-profile/14525) | 2 | offen |
| Avocadostore | Awin | 8 % | 30 T. | offiziell | [Profil 19075](https://ui.awin.com/merchant-profile/19075) | 5 | zugelassen |
| Fressnapf | Awin | 8 % Neukunden, 4 % Bestandskunden (ohne Gutschein) | 60 T. | offiziell | [Profil 14757](https://ui.awin.com/merchant-profile/14757) | 4 | zugelassen |
| Dog’s Hundemarke | Awin | 4–6,75 % | 30 T. | offiziell | [Profil 122624](https://ui.awin.com/merchant-profile/122624) | 1 | offen |
| Emmy & Pepe | Awin | 4–6,75 % | 30 T. | offiziell | [Profil 118687](https://ui.awin.com/merchant-profile/118687) | 2 | offen |
| HABA | Awin | 6 % | 30 T. | offiziell | [Profil 26709](https://ui.awin.com/merchant-profile/26709) | 5 | offen |
| Berliner Kaffeerösterei | Awin | 5 % (ab 500 € Warenkorb pauschal 50 €) | 30 T. | offiziell | [Profil 25012](https://ui.awin.com/merchant-profile/25012) | 1 | offen |
| Zotter Schokolade | Awin | 2–4,25 % (laut Awin-Profil) | 30 T. | offiziell | [Profil 14396](https://ui.awin.com/merchant-profile/14396) | 4 | offen |
| rebuy | Awin | ca. 4 % (Elektronik, Neukunden) | 30 T. | offiziell | [Profil 14000](https://ui.awin.com/merchant-profile/14000) | 1 | offen |
| zooplus | Awin | 3 % erste drei Bestellungen, danach 1 % | 30 T. | offiziell | [Profil 11330](https://ui.awin.com/merchant-profile/11330) | 0 | offen |
| Wunderwunsch | Awin | ungeprüft | 30 T. | offiziell | [Profil 128307](https://ui.awin.com/merchant-profile/128307) | 5 | zugelassen |
| Coffee Circle | Awin | ungeprüft | 60 T. | offiziell | [Profil 14018](https://ui.awin.com/merchant-profile/14018) | 9 | zugelassen |
| Back Market | Awin | ungeprüft | 30 T. | offiziell | [Profil 25209](https://ui.awin.com/merchant-profile/25209) | 3 | offen |
| PALOPA | Awin | ungeprüft | ? | offiziell | [Profil 128497](https://ui.awin.com/merchant-profile/128497) | 0 | offen |
| Kölle Zoo | Awin | ungeprüft | 30 T. | offiziell | [Profil 17093](https://ui.awin.com/merchant-profile/17093) | 4 | offen |
| Haustierkost | Awin | ungeprüft | 30 T. | offiziell | [Profil 106515](https://ui.awin.com/merchant-profile/106515) | 4 | offen |
| Nutriment | Awin | ungeprüft | 30 T. | offiziell | [Profil 124736](https://ui.awin.com/merchant-profile/124736) | 0 | offen |
| Hundpur | Awin | ungeprüft | 30 T. | offiziell | [Profil 26937](https://ui.awin.com/merchant-profile/26937) | 0 | offen |
| ALPHAZOO | Awin | ungeprüft | ? | offiziell | [Profil 22411](https://ui.awin.com/merchant-profile/22411) | 0 | offen |
| alsa-hundewelt | Awin | ungeprüft | ? | offiziell | [Profil 13683](https://ui.awin.com/merchant-profile/13683) | 4 | offen |
| bosch Tiernahrung | Awin | ungeprüft | 30 T. | offiziell | [Profil 84955](https://ui.awin.com/merchant-profile/84955) | 0 | offen |
| bellerei | Awin | ungeprüft | ? | offiziell | [Profil 56633](https://ui.awin.com/merchant-profile/56633) | 5 | zugelassen |
| allerFeinst | Awin | ungeprüft | ? | offiziell | [Profil 68710](https://ui.awin.com/merchant-profile/68710) | 3 | zugelassen |
| ROCKBROS | Awin | ungeprüft | ? | offiziell | [Profil 122456](https://ui.awin.com/merchant-profile/122456) | 10 | zugelassen |
| Lunzo | Awin | ungeprüft | ? | offiziell | [Profil 69786](https://ui.awin.com/merchant-profile/69786) | 4 | zugelassen |
| Pfotenklee | Awin | ungeprüft | ? | offiziell | [Profil 131171](https://ui.awin.com/merchant-profile/131171) | 4 | zugelassen |
| Simbye | Awin | ungeprüft | ? | offiziell | [Profil 107814](https://ui.awin.com/merchant-profile/107814) | 3 | zugelassen |
| OTTO | Awin | ungeprüft | ? | offiziell | [Profil 14336](https://ui.awin.com/merchant-profile/14336) | 4 | zugelassen |
| WellCard | Awin | ungeprüft | ? | offiziell | [Profil 85789](https://ui.awin.com/merchant-profile/85789) | 3 | zugelassen |
| Holzkern | Adcell | 10 % (Drittquelle) | 30 T. | drittquelle | [Quelle](https://affi.io/m/holzkern) | 1 | offen |
| Lebkuchen-Schmidt | Webgains | 8 % (Drittquelle) | 30 T. | drittquelle | [Quelle](https://affi.io/m/lebkuchen-schmidt-de) | 1 | offen |
| WUNSCHGUTSCHEIN | Adcell | ungeprüft | 30 T. | drittquelle | [Quelle](https://affi.io/m/wunschgutschein) | 1 | offen |
| TeeGschwendner | Adcell | ungeprüft | ? | drittquelle | [Quelle](https://www.affilitizer.com/programs/teegschwendner.de) | 3 | offen |
| Tractive | Adcell | ungeprüft | ? | offiziell | [Quelle](https://tractive.com/de/pa/affiliate) | 1 | offen |
| Herb World | UpPromote | ungeprüft | ? | offiziell | [Quelle](https://herbworld.com/?sca_ref=12262920.5y6wNtKB97&sca_source=weihnachtsmann) | 61 | zugelassen |
| YourSurprise | Netzwerk offen | 10 % (Drittquelle) | ? | drittquelle | [Quelle](https://affi.io/m/yoursurprise) | 3 | offen |
| tonies | kein Programm gefunden | ungeprüft | ? | unbekannt | – | 3 | offen |
| Steiff | kein Programm gefunden | ungeprüft | ? | unbekannt | – | 5 | offen |
| Manufactum | kein Programm gefunden | ungeprüft | ? | unbekannt | – | 6 | offen |
| refurbed | Netzwerk offen | ungeprüft | ? | drittquelle | [Quelle](https://affi.io/m/refurbed) | 3 | offen |
| LucyBalu | kein Programm gefunden | ungeprüft | ? | unbekannt | – | 4 | offen |
| Cloud7 | kein Programm gefunden | ungeprüft | ? | unbekannt | – | 4 | offen |
<!-- TABELLE:ENDE -->

## Kandidaten für die nächste Runde (noch nicht im Sortiment)

| Marke | Netzwerk | Provision | Datenlage | Warum |
|---|---|---|---|---|
| Vinos (spanische Weine) | Awin 14587 | 12 % Neukunden, 8 % Bestandskunden | offiziell (Programmbedingungen) | Wein als Geschenk, hohe Warenkörbe. Braucht Altershinweis 16 |
| Weinfürst | Awin 117489 | 20 % Neukunden, 5 % Bestandskunden | offiziell | wie oben |
| Pixum | Awin 11510 | ungeprüft (ältere Drittquelle: 10 % plus Fixbetrag) | Profil gelesen, Satz offen | Fotobuch und Fotokalender, Cookie 28 Tage |
| hessnatur | Awin 14474 | ungeprüft | Profil gelesen, Satz offen | Naturtextilien, passt in „Nachhaltig schenken“ |
| allerFeinst | Awin 68710 | 12 % | offiziell | Sortiment noch prüfen |
| bygge.store | Awin 73359 | ungeprüft | Profil gelesen | Nachhaltiges Spielzeug, DACH |
| Stapelstein | Awin 20615 | 5 %, Cookie nur 7 Tage | offiziell | Bekanntes Kinderprodukt, Warenkorb über 150 € |
| Käthe Wohlfahrt | Webgains | 2,5 % | Drittquelle | Weihnachtsdeko aus Rothenburg, passt thematisch, zahlt wenig |

Geprüft und zurückgestellt: Ravensburger (DE-Programme laut Drittquelle geschlossen), Junglück (Adcell laut Drittquelle geschlossen), Giesswein (keine belastbare Quelle).

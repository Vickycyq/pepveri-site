---
title: "Beschaffung von Autoteilen für Elektrofahrzeuge aus China: Compliance, Versand und Montage"
description: "Ein Leitfaden für Käufer zur Beschaffung von Autoteilen für Elektrofahrzeuge aus China. Die vier Teilefamilien, UN38.3 und Klasse 9-Versand, Software-Matching und Garantierisiko."
lead: "Ein Leitfaden für Käufer zur Beschaffung von Autoteilen für Elektrofahrzeuge aus China. Die vier Teilefamilien, UN38.3 und Klasse 9-Versand, Software-Matching und Garantierisiko."
layout: "article"
category: "sourcing-considerations"
categoryTitle: "Beschaffungsentscheidungen"
url: "/de/resources/sourcing-considerations/category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china/"
weight: 10
date: "2026-12-11"
draft: false
faqs:
  - q: "Kann ich EV-Batteriepacks aus China importieren?"
    a: "Ja, aber sie werden als Gefahrgut der Klasse 9 versendet. Sie benötigen einen vollständigen UN 38.3-Prüfbericht, eine korrekte Gefahrgutdeklaration, eine konforme Verpackung und einen für Lithiumbaugruppen zertifizierten Spediteur. Buchen Sie einen Akku niemals als normale Fracht."
  - q: "Warum kann eine Werkstatt nicht einfach eine defekte Zelle in einer chinesischen Elektrofahrzeugbatterie ersetzen?"
    a: "Die meisten modernen Pakete verwenden eine Zelle-zu-Paket-Konstruktion mit Strukturklebstoffen, die schwer zu entfernen sind, ohne benachbarte Zellen zu beschädigen. Selbst nach einer physischen Reparatur benötigen Sie die OEM-Software, um das Paket neu auszubalancieren und BMS-Fehlercodes zu löschen, sonst bleibt das Auto bewegungsunfähig."
  - q: "Was sind die drei elektrischen Teile eines Elektrofahrzeugs?"
    a: "Dabei handelt es sich um die Batterie, den Fahrmotor und die elektrische Steuereinheit, zu der auch der Wechselrichter gehört. Bei vielen chinesischen Elektrofahrzeugen bedeutet ein Fehler in einem dieser Elektrofahrzeuge, dass die gesamte Baugruppe ausgetauscht und nicht repariert wird. Das beeinflusst sowohl die Kosten als auch den Beschaffungsweg."
  - q: "Was ist UN 38.3 und wer muss es bereitstellen?"
    a: "Es handelt sich um einen Satz von acht Transporttests für Lithiumzellen und -batterien mit den Nummern T1 bis T8. Bitten Sie den Zellenhersteller um den vollständigen Bericht, nicht um eine Zusammenfassung des Verkäufers. Der Zoll kann eine Sendung beschlagnahmen, die ohne diesen ankommt."
  - q: "Gibt es für EV-Teile aus China eine Garantie?"
    a: "Gehen Sie nicht davon aus. Parallelexportfahrzeuge fallen oft nicht unter die offizielle Garantie auf dem Zielmarkt. Holen Sie sich die schriftlichen Bedingungen des Verkäufers für Ihre Fahrgestellnummer und Ihr Land. Viele Importeure berechnen eine Garantiereserve oder kaufen eine Deckung durch Dritte."
  - q: "Kann ich EV-Motoren und Wechselrichter direkt von Tier-1-Lieferanten beziehen?"
    a: "Oft ja, für funktionell gleichwertige Baugruppen. Bestätigen Sie die Teilenummer, den Software-Initialisierungspfad, die Garantiegrenze und die Einhaltung der Zielmarktbestimmungen schriftlich, bevor Sie bestellen. Normalerweise können Sie keine Einheit mit Automarke kaufen, aber Sie können die Baugruppe des Herstellers kaufen."
  - q: "Was ist ein OBC und was sollte ich vor dem Kauf prüfen?"
    a: "Das integrierte Ladegerät wandelt den Wechselstromeingang in Gleichstrom für die Batterie um. Überprüfen Sie Eingangsspannung, Nennleistung, Steckertyp und Protokollkompatibilität mit Ihrem Fahrzeug. Bestätigen Sie für Europa und die USA die EMV- und Konformitätszertifikate für Ihren Markt."
  - q: "Wie überprüfe ich einen chinesischen EV-Teilelieferanten?"
    a: "Ermitteln Sie, wer das Teil tatsächlich herstellt, bestätigen Sie, dass IATF 16949 den Fertigungsstandort abdeckt, und überprüfen Sie den Diagnose- und Inbetriebnahmezugang. Arbeiten Sie bei Batteriebaugruppen mit einem lizenzierten chinesischen Servicepartner zusammen, der nachverfolgbare Rechnungen und Exportdokumente ausstellen kann."
  - q: "Sind Elektroauto-Ersatzteile aus China günstiger als OEM-Ersatzteile?"
    a: "Normalerweise beträgt der Stückpreis jedoch nur einen Block der Gesamtkosten. Fügen Sie Gefahrgutfracht, Konformitätsprüfungen, eine Garantiereserve und mögliche Nacharbeiten für die Softwareanpassung hinzu. Modellieren Sie all dies, bevor Sie ein Angebot mit einem OEM-Preis vergleichen."
---

Eine Werkstatt erhielt von einem chinesischen Verkäufer ein Ersatzbatteriemodul. Die Box sah richtig aus. Der Preis war halb so hoch wie der Händlerpreis. Die Zollabfertigung erfolgte nie, da der Verkäufer eine einseitige Testzusammenfassung anstelle des vollständigen UN 38.3-Berichts schickte. Die Sendung lag im Hafen, während das Auto auf der Hebebühne blieb.

So sieht die Beschaffung von Autoteilen für Elektrofahrzeuge aus China in der Praxis aus. Die Chance ist real. China exportierte in den ersten drei Quartalen 2026 Autoteile im Wert von rund 79,6 Milliarden US-Dollar, 10 % mehr als im Vorjahr. Wer sich über die Beschaffung von Autoteilen für Elektrofahrzeuge in China informiert, wird das schnellste Wachstum bei Komponenten für Elektrofahrzeuge feststellen. Aber die Regeln, die für einen Bremsbelag gelten, gelten nicht für ein Hochvoltpaket. In diesem Leitfaden erfahren Sie die vier Teilefamilien, die Dokumente, die echt sein müssen, und die Software-Gates, die darüber entscheiden, ob ein Teil überhaupt funktioniert.

## Warum EV-Teile das normale Autoteile-Playbook durchbrechen

Die konventionelle Beschaffung im Ersatzteilmarkt hat einen vertrauten Rhythmus. Finden Sie das Teil, vergleichen Sie es mit der OE-Nummer, überprüfen Sie das Muster und versenden Sie es. Bei Teilen von Elektrofahrzeugen kommen zwei Variablen hinzu, die es in diesem Rhythmus nicht gibt: Gefahrgüter und Software.

Eine Lithiumbatterie ist Fracht, die von der Fluggesellschaft als Gefahr eingestuft wird. Ein Steuermodul ist ein Hardwareteil, das in ein bestimmtes Fahrzeug eingebaut werden muss. Ignorieren Sie eines davon und ein vollkommen guter Teil wird wertlos.

Drei Änderungen sind am wichtigsten.

- **Bei der Beschaffung handelt es sich um Austausch, nicht um Reparatur.** Viele dreielektrische Teile sind versiegelte Baugruppen. Ein Fehler ersetzt das Gerät.
- **Logistik kann die Kosten dominieren.** Ein Batteriesatz wird als Gefahrgut der Klasse 9 transportiert, mit eigenem Papierkram und eigener Fracht.
- **Fitment verfügt über eine digitale Ebene.** Ein Modul muss möglicherweise mit der VIN initialisiert werden, bevor das Auto sie akzeptiert.

### Warum der Stückpreis irreführt

Ein konventionelles Teil konkurriert um den Stückpreis. Ein EV-Teil konkurriert auf einem gelandeten Paket. Ein per Flugzeug gelieferter Wechselrichter für 2.000 US-Dollar kann insgesamt weniger kosten als ein Gerät für 1.400 US-Dollar, das drei Wochen lang im Hafen festsitzt. Fracht, Zoll und Nacharbeit bestimmen die tatsächliche Zahl.

Ein europäischer Importeur kaufte einmal zwanzig elektrisch einwandfreie Bordladegeräte. Niemand würde mit dem Fahrzeug reden. Das Protokoll bezog sich auf ein anderes Modelljahr. Die Teile waren nicht defekt. Sie waren für dieses Auto nicht initialisiert. Der Stückpreis sah bis zur Installation hervorragend aus.

Als allgemeine Grundlage für die Beschaffung beginnen Sie mit unserem [Leitfaden zur Lieferantenüberprüfung](https://pepveri.com/de/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/). In diesem Leitfaden erfahren Sie, was sich ändert, wenn das Teil elektrisch ist.

## Die vier Familien von Ersatzteilen für Elektrofahrzeuge – und warum man sie nie mischen sollte

Nicht jedes Elektrofahrzeugteil ist eine Batterie. Bei der Beschaffung von Autoteilen für Elektrofahrzeuge aus China teilt sich die Kategorie in vier Familien mit sehr unterschiedlichen Versand- und Compliance-Anforderungen. Sie in einem Plan zu vermischen, ist der häufigste Fehler erster Ordnung.

| Teil der Familie | Beispiele | Envio e cumprimento | Sensibilidade ao custo |
|---|---|---|---|
| Energie und Batterie | Pakete, Module, Zellen, BMS | Mercadorias perigosas de classe 9, ONU 38.3 komplett | muito alto |
| Ladesysteme | Wallboxen, CC-Schnellladegeräte, Cabos | Konformitätszertifiziert, EMV-geprüft | Mittel und Alt |
| Acionamento elétrico e eletrônico de potência. | Motoren, Wechselrichter, OBC, Kontrolleinheiten. | Transportieren Sie regelmäßig mit konformer Technik. | Médio |
| Elektrischer Strom und Carroceria. | Sensoren, Kameras, Displays, LED, Schmerzen. | Bitte beachten Sie, dass dies nicht der Fall ist | Baixo |

Ein Gulf-Importeur baute einen ersten Auftrag rund um Filter und Aufhängungen für Haval- und MG-Modelle und verlegte sich dann nach der Einrichtung der Werkstattbasis auf elektrische Teile mit höheren Gewinnspannen. Diese Reihenfolge ist absichtlich. Lernen Sie eine Familie kennen, bevor Sie gefährliche Bestände transportieren.

### Beginnen Sie mit der Familie, die Sie inspizieren können

Die Gruppe „Allgemeine Elektrik und Karosserie“ ist der einfachste Einstiegspunkt. Ein Sensor oder ein Display wird wie jedes andere Teil versendet und fällt wie jedes andere Teil aus. Es zeigt Ihnen, wie ein Lieferant Angebote macht, verpackt und auf einen Mangel reagiert. Erst dann sollten Sie Ladehardware oder Akkus hinzufügen.

Die Lautstärke dahinter ist real. Der Golf importierte im Jahr 2025 etwa 7,4 Milliarden US-Dollar an chinesischen Elektrofahrzeugen, was einer Steigerung von 92 % entspricht. Auf chinesische Marken entfielen mehr als 20 % der Neuwagenverkäufe im Golf-Kooperationsrat, und BYD allein hielt etwa 60 % des Marktes für Elektrofahrzeuge im Nahen Osten. Die Verkäufe von Elektrofahrzeugen in Saudi-Arabien stiegen im Jahr 2025 um 78 % auf etwa 44.800 Einheiten, und die Verkäufe von BYD stiegen dort im ersten Halbjahr 2026 um 277 %. Ersatzteile folgen der verkauften Flotte, nicht dem Nachrichtenzyklus. Unser [Exportdatenleitfaden](https://pepveri.com/de/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) stellt diese Zahlen in einen Kontext.

## Die „Replace-Only“-Regel für chinesische EV-Komponenten

Der größte mentale Wandel für einen traditionellen Teilekäufer ist folgender: Bei vielen chinesischen Elektrofahrzeugen werden die drei elektrischen Teile nicht auf Komponentenebene gewartet. Das ist die zentrale Herausforderung bei der Beschaffung von Autoteilen für Elektrofahrzeuge aus China. Der Standpunkt des Herstellers besteht darin, die Baugruppe auszutauschen.

Diese Haltung kommt aus der Architektur. Cell-to-Pack-Designs verbinden Zellen mit Klebstoff in der Struktur. Beim Öffnen einer Packung besteht die Gefahr, dass benachbarte Zellen beschädigt werden. Selbst eine erfolgreiche physische Reparatur hinterlässt im Batteriemanagementsystem Fehlercodes, die nur durch Werkssoftware gelöscht werden können.

| parte caída | Typische Haltung des Herstellers | Praktische B2B-Rota | Ladeklasse | Banda de custos ca |
|---|---|---|---|---|
| Pacote de hochspannungm | Ersetzen Sie alles durch Pacote | Autorisierter Kundendienst oder autorisiertes Zentrum | Aula 9 | 8.000–15.000 US-Dollar |
| Submodulo BMS | Ersetzen Sie alles durch Pacote | Wiederaufbereitungsmodul mit Autorisierung, Fahrgestellnummer dokumentiert | Varia | Baixo a médio |
| Motor de Tração | Ersetzen Sie die motorische Verbindung | Direkt zum Hersteller von Stufe 1 | Padrão | 3.000–6.000 US-Dollar |
| Wechselrichter | Reemplazar unidade | Direkt zum Hersteller von Stufe 1 | Padrão | 1.500–3.000 US-Dollar |
| Carregador a bordo | Ersetzen Sie die Verbindung | Stufe 1 oder mit Lizenz | Padrão | 1.000–2.000 US-Dollar |
| Hochspannungskontakt | Sobald das Gerät isoliert ist, ist eine Reparatur möglich | Elektroverteiler der Stufe 2 | Padrão | 100–300 US-Dollar |

### Warum aus einem Modulfehler eine ganze Baugruppe wird

Die Regel fühlt sich verschwenderisch an, bis man die Konstruktion sieht. Zu einem Paket zusammengebundene Zellen können nicht sauber getrennt werden. Ein Steuergerät, das eine VIN gelernt hat, kann nicht einfach in ein anderes Auto eingebaut werden. Die Kostenspanne in der Tabelle spiegelt diese Realität wider: Die Packung dominiert, während ein Schütz ein kleiner Kauf ist.

Behandeln Sie die Bergungselektronik als Einzelstück und nicht als Versorgungskanal. Sofern Sie die Herkunft, den Sicherheitsstatus, den Softwarepfad und die lokale Legalität nicht dokumentieren können, kaufen Sie ein Problem mit einer Teilenummer. Ein Käufer bezog ein „getestetes“ BMS von einem Demontageunternehmen. Es enthielt Fehlercodes vom Originalfahrzeug und konnte nicht zurückgesetzt werden. Das Auto sprang nicht an.

## Batteriebeschaffung: UN 38.3 und die Dokumente, die echt sein müssen

Lithiumbatterien unterliegen den Gefahrgutvorschriften. Das Kerndokument ist der Prüfbericht UN 38.3, acht Prüfungen mit den Nummern T1 bis T8. Holen Sie sich den vollständigen Bericht vom Zellhersteller. Ein Zusammenfassungsblatt reicht beim Zoll nicht aus, und eine kopierte Zusammenfassung ist noch schlimmer.

### Was wird ein Spediteur vor der Buchung fragen?

- Der vollständige UN 38.3-Bericht für das genaue Zell- und Packmodell.
- Ein zum Produkt passendes Sicherheitsdatenblatt.
- Korrekte Gefahrgutdeklaration und Verpackungsanweisungen.
- UN-zugelassene Verpackung mit den richtigen Markierungen.
- Ein für Lithium-Baugruppen mit dem entsprechenden Gewicht zertifizierter Spediteur.

Der Zoll beschlagnahmte eine Sendung, deren Verkäufer lediglich eine Testzusammenfassung vorgelegt hatte. Der Käufer hatte die Fabrik bereits bezahlt. Die Zellen waren gestrandet und das Installationsdatum ging verloren. Ein vollständiger Bericht des Zellherstellers kostet im Vergleich zu einem verpassten Container wenig.

Die Durchlaufzeit fügt eine weitere Variable hinzu. Ein individuelles Paket läuft in der Regel 25 bis 45 Tage nach der Zeichnungsgenehmigung, wobei bei kleineren Integratoren eine Anzahlung von 30 % und eine Anzahlung von 70 % vor dem Versand erfolgt. Im Jahr 2026 führte China eine Verbrauchssteuer von 2 % auf Lithiumbatterien ein und kündigte im Januar 2027 die Abschaffung des Batterieexportrabatts an. Der Bestellzeitpunkt ist nun eine Preisentscheidung, nicht nur eine logistische.

## Software ist das verborgene Tor bei der Beschaffung von Autoteilen für Elektrofahrzeuge

Ein Hochspannungsteil wird durch seine Hardware nicht vollständig beschrieben. Viele Module müssen auf eine VIN initialisiert werden, bevor das Fahrzeug sie akzeptiert. Ohne diesen Schritt kann das Auto auch dann stillstehen, wenn das Teil physikalisch perfekt ist.

Stellen Sie drei Fragen, bevor Sie eine elektronische Baugruppe kaufen.

- **Diagnose:** Können Sie das fehlerhafte Teil mit Software auf Werksebene oder einem dokumentierten Workflow eines Drittanbieters identifizieren?
- **Inbetriebnahme:** Kann der Verkäufer oder ein lizenzierter Techniker den Ersatz auf Ihre Fahrgestellnummer initialisieren, und zwar auf eine Weise, die in Ihrem Land legal ist?
- **Kompatibilität:** Stimmt das Protokoll mit Ihrem Modelljahr überein, nicht nur mit dem Modellnamen?

### Zuordnung nach Softwareversion, nicht nach Modellname

Ein Käufer importierte ein Steuergerät für ein 2023er Modell und baute es in ein 2022er Auto mit der gleichen Karosserie ein. Hardware abgestimmt. Das CAN-Protokoll tat dies nicht. Das Teil wurde auf seine Kosten zurückgesandt. Die Lösung bestand darin, die Quellen anhand der Softwareversion und nicht anhand des Gehäusecodes zu ermitteln.

Die BMS-Firmware kann auch an das Diagnosetool des Herstellers gebunden sein. Ein physikalisch einwandfreies Paket bleibt unbrauchbar, wenn Sie es nicht in den CAN-Stack Ihres Fahrzeugs integrieren können. Fragen Sie vor der Bestellung nach dem Initialisierungsverfahren und testen Sie es an einem Gerät.

Fragen Sie bei 540-V- bis 800-V-Systemen auch nach Isolationsüberwachung, Schützsteuerlogik und Nachweisen zur funktionalen Sicherheit wie ISO 6469-1. Unser [Leitfaden zur Verifizierung von Großbestellungen](https://pepveri.com/de/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) zeigt, wie man Prozessnachweise liest, wenn das Teil selbst nicht die ganze Geschichte erzählen kann.

## Wo man Autoteile für Elektrofahrzeuge beschafft: Drei Wege im Vergleich

Es gibt keinen einzelnen guten Kanal für jeden EV-Teil. Der richtige Weg hängt davon ab, ob es sich bei dem Teil um eine regulierte Baugruppe oder um eine elektronische Standardkomponente handelt.

| Ruta | O melhor para | Fortaleza | Limitar |
|---|---|---|---|
| Direkt zum Hersteller von Stufe 1 | Motoren, Wechselrichter, OBC | Lieferung bis zur Fertigungsebene, vor der Treppe | Kompromisse bei der Lautstärke, als Marke des Automobils |
| Autorisierter Sozialdienst in China | Batteriepakete, inklusive OEM | Rechtsvergleich, gesetzliche Bestimmungen, Exportdokumente. | Es ist notwendig, dass ein Dokumentarfilm nicht entfremdet wird |
| Komponentenverteiler der Stufe 2 | Contators, Relés, Kleingeräte, Elektrogeräte. | Baixo custo, rápido para peças pequenas | Sem Garantia de nível de ensamblaje |

Generell ist es nicht möglich, einen Automarkenmotor zu kaufen. Sie können die Baugruppe oft bei dem Unternehmen kaufen, das sie herstellt, nachdem Sie die Teilenummer, den Softwarepfad und die Garantiegrenzen schriftlich bestätigt haben. Die Unterscheidung ist sowohl für die Rechtmäßigkeit als auch für die Unterstützung von Bedeutung.

### Ordnen Sie den Hersteller zu, bevor Sie den Preis festlegen

Fragen Sie, welches Unternehmen die Batterie, den Motor und das Bordladegerät für das von Ihnen unterstützte spezifische Modell herstellt. Ein Tier-1-Hersteller, beispielsweise ein Batterie- oder Antriebshersteller, verkauft möglicherweise eine gleichwertige Baugruppe, die nicht für das Auto geeignet ist. Das ist ein legitimer Weg, wenn die Dokumentation vollständig ist. Ein Händler, der den Hersteller nicht nennen kann, ist keine Route, sondern nur ein Aufschlag.

Chinas Zuliefererbasis verfügt über eine enorme Größe. Die erste Demonstrationszone für intelligentes Laden und Batteriewechsel, die Ende 2024 in Jiangsu fertiggestellt wurde, erstreckt sich über fast 500 Quadratkilometer und verfügt über etwa 1.300 Ladesäulen für über 500.000 Elektrofahrzeuge. Fabriken, die diese inländische Flotte beliefern, bieten auch Teile in Exportqualität an. Die Auswahl des richtigen Partners erfordert noch ein echtes [Werksaudit](https://pepveri.com/de/resources/sourcing-considerations/supplier-verification-factory-audit/factory-capacity-audit-auto-parts/).

## Ladekomponenten und OBC: Standards ändern sich je nach Markt

Die Ladehardware sieht einfach aus, bis man den Stecker und die Regeln überprüft. Eine Wallbox für einen Markt kann in einem anderen Markt aus Gründen, die nichts mit der Verarbeitungsqualität zu tun haben, bei der Inspektion durchfallen.

- Bestätigen Sie den Steckerstandard und die Eingangsspannung für das Ziel.
- Fordern Sie EMV- und Konformitätszertifikate an, nicht nur eine CE-Selbsterklärung.
- Überprüfen Sie die IP-Schutzart für die Installation im Freien oder in der Garage.
- Passen Sie beim OBC das Protokoll an das Fahrzeug an, nicht nur an die Nennleistung.

Ein Händler verglich ein OBC über einen Markenkanal zu etwa 850 bis 1.200 Yuan mit einem Originalwerksangebot von 320 bis 480 Yuan bei mindestens 50 Einheiten. Das Werk verfügt über IATF 16949 und konnte Gehäuse und CAN-Protokoll anpassen. Der Preisunterschied war real, aber auch das Bedürfnis des Käufers, diese Behauptungen zu überprüfen, war real. Websites, die 800-V-Plattformen und SiC-Geräte unterstützen, sind mittlerweile in Lieferantenkatalogen weit verbreitet. Behandeln Sie sie als Ansprüche, die es zu testen gilt, und nicht als Merkmale, die man annehmen muss.

Wenn Sie für dasselbe Programm auch Carbon- oder Verbundwerkstoffteile kaufen, verwendet der [Composite Factory Guide](https://pepveri.com/de/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) einen ähnlichen evidenzorientierten Ansatz.

## Garantie- und Graumarktrisiko bei der Beschaffung von Autoteilen für Elektrofahrzeuge aus China

Das sind die Kosten, die Käufer vergessen. Für ein Parallelexportfahrzeug gilt auf dem Zielmarkt häufig keine offizielle Garantie. Das Versprechen eines Verkäufers überdauert den Kontakt mit dem örtlichen Händler möglicherweise nicht.

Erhalten Sie schriftliche Begriffe, die Ihre Fahrgestellnummer und Ihr Land benennen. Wenn der Verkäufer sie nicht geben kann, gehen Sie davon aus, dass keine Garantie besteht. Viele Importeure bauen eine Rücklage in die Gesamtkosten ein oder schließen eine Deckung durch Dritte ab.

Auch die Werkstattseite ist wichtig. In Europa ist für strukturelle Arbeiten an Batteriepaketen möglicherweise eine Hochspannungszertifizierung der Stufen 3 oder 4 erforderlich. Ein billiger Rucksack ist nicht billig, wenn kein lokaler Laden dafür qualifiziert ist. Bevor Sie sich für ein Modell entscheiden, prüfen Sie, wer das Teil einbaut und was er anfassen darf.

Drei Fragen schließen den Kreis.

- Werden in der Garantie des Verkäufers Ihr Markt und Ihre Fahrgestellnummer genannt?
- Gibt es in Ihrem Land eine qualifizierte Werkstatt für diese Reparatur?
- Was passiert, wenn das Modul eine Initialisierung benötigt, die der Verkäufer nicht bereitstellen kann?

## Checkliste für Elektroautoteile eines Käufers

Führen Sie diese Liste durch, bevor Sie eine Anzahlung überweisen. Jede Zeile beseitigt einen bestimmten Fehler.

- Identifizieren Sie die Teilefamilie und ihre Frachtklasse.
- Ordnen Sie den tatsächlichen Hersteller hinter dem Verkäufer zu.
- Besorgen Sie sich für Batterien den vollständigen UN 38.3-Bericht und die DG-Unterlagen.
- Bestätigen Sie, dass IATF 16949 den Standort abdeckt, der das Teil herstellt.
- Überprüfen Sie den Software-Initialisierungspfad für Ihre Fahrgestellnummer und Ihr Land.
- Passen Sie Protokoll und Modelljahr an, nicht nur den Fahrgestellcode.
- Holen Sie sich die Garantiebedingungen schriftlich oder legen Sie einen Preis für die Reservierung fest.
- Buchen Sie einen für die jeweilige Ladung zertifizierten Spediteur.
- Prüfen Sie einen ersten Artikel, bevor Sie die Restzahlung freigeben.

Bei Teilen für Elektrofahrzeuge gibt es mehr Spielraum als in vielen herkömmlichen Kategorien. Es geht in den Details verloren: ein fehlender Bericht, ein gesperrtes Modul, eine Garantie, die niemand einhält. Unser [Leitfaden zum Sourcing-Risiko](https://pepveri.com/de/resources/auto-parts-sourcing-basics/industrial-clusters-markets/auto-parts-sourcing-risks-agent/) deckt ein breiteres Spektrum an Problemen ab, und der [Leitfaden zum Wert von Agenten](https://pepveri.com/de/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/why-work-with-sourcing-agent/) erklärt, wann sich die Hilfe vor Ort amortisiert.

## Häufig gestellte Fragen

<details>
<summary><strong>1. Kann ich EV-Batteriepakete aus China importieren?</strong></summary>

Ja, aber sie werden als Gefahrgut der Klasse 9 versendet. Sie benötigen einen vollständigen UN 38.3-Prüfbericht, eine korrekte Gefahrgutdeklaration, eine konforme Verpackung und einen für Lithiumbaugruppen zertifizierten Spediteur. Buchen Sie niemals einen Akku als normale Fracht.

</details>

<details>
<summary><strong>2. Warum kann eine Werkstatt nicht einfach eine defekte Zelle in einer chinesischen Elektrofahrzeugbatterie austauschen?</strong></summary>

Die meisten modernen Packungen verwenden eine Zelle-zu-Pack-Konstruktion mit Strukturklebstoffen, die sich nur schwer entfernen lassen, ohne benachbarte Zellen zu beschädigen. Selbst nach einer physischen Reparatur benötigen Sie die OEM-Software, um das Paket neu auszubalancieren und BMS-Fehlercodes zu löschen, sonst bleibt das Auto bewegungsunfähig.

</details>

<details>
<summary><strong>3. Was sind die drei elektrischen Teile eines Elektrofahrzeugs?</strong></summary>

Dabei handelt es sich um die Batterie, den Fahrmotor und die elektrische Steuereinheit, zu der auch der Wechselrichter gehört. Bei vielen chinesischen Elektrofahrzeugen führt ein Fehler in einem dieser Teile dazu, dass die gesamte Baugruppe ausgetauscht und nicht repariert wird. Das beeinflusst sowohl die Kosten als auch die Beschaffungsroute.

</details>

<details>
<summary><strong>4. Was ist UN 38.3 und wer muss es bereitstellen?</strong></summary>

Es handelt sich um eine Reihe von acht Transporttests für Lithiumzellen und -batterien mit den Nummern T1 bis T8. Bitten Sie den Zellenhersteller um den vollständigen Bericht, nicht um eine Zusammenfassung des Verkäufers. Der Zoll kann eine Sendung beschlagnahmen, die ohne dieses Dokument ankommt.

</details>

<details>
<summary><strong>5. Gibt es für EV-Teile aus China eine Garantie?</strong></summary>

Gehen Sie nicht davon aus. Parallelexportfahrzeuge fallen im Zielmarkt häufig nicht unter die offizielle Garantie. Holen Sie sich die schriftlichen Geschäftsbedingungen des Verkäufers für Ihre Fahrgestellnummer und Ihr Land. Viele Importeure kalkulieren eine Garantiereserve oder kaufen eine Drittversicherung ein.

</details>

<details>
<summary><strong>6. Kann ich EV-Motoren und Wechselrichter direkt von Tier-1-Lieferanten beziehen?</strong></summary>

Oftmals ja, bei funktional gleichwertigen Baugruppen. Bestätigen Sie vor der Bestellung schriftlich die Teilenummer, den Software-Initialisierungspfad, die Garantiegrenze und die Zielmarktkonformität. Normalerweise können Sie keine Einheit mit der Marke eines Autos kaufen, aber Sie können die Baugruppe des Herstellers kaufen.

</details>

<details>
<summary><strong>7. Was ist ein OBC und was sollte ich vor dem Kauf überprüfen?</strong></summary>

Das integrierte Ladegerät wandelt den Wechselstromeingang in Gleichstrom für die Batterie um. Überprüfen Sie Eingangsspannung, Nennleistung, Steckertyp und Protokollkompatibilität mit Ihrem Fahrzeug. Bestätigen Sie für Europa und die USA die EMV- und Konformitätszertifikate für Ihren Markt.

</details>

<details>
<summary><strong>8. Wie verifiziere ich einen chinesischen EV-Teilelieferanten?</strong></summary>

Stellen Sie fest, wer das Teil tatsächlich herstellt, bestätigen Sie, dass IATF 16949 den Fertigungsstandort abdeckt, und überprüfen Sie den Diagnose- und Inbetriebnahmezugang. Arbeiten Sie bei Batteriebaugruppen mit einem lizenzierten chinesischen Servicepartner zusammen, der nachverfolgbare Rechnungen und Exportdokumente ausstellen kann.

</details>

<details>
<summary><strong>9. Sind EV-Ersatzteile aus China günstiger als OEM-Ersatzteile?</strong></summary>

Normalerweise beträgt der Stückpreis jedoch nur einen Block der Gesamtkosten. Fügen Sie Gefahrgutfracht, Konformitätsprüfungen, eine Garantiereserve und mögliche Nacharbeiten für den Softwareabgleich hinzu. Modellieren Sie all dies, bevor Sie ein Angebot mit einem OEM-Preis vergleichen.

</details>

## Verwandte Ressourcen
- [HS-Klassifizierung, Zölle und versteckte Kosten für Autoteile aus Kohlefaserverbundwerkstoffen](https://pepveri.com/de/resources/sourcing-considerations/incoterms-landed-cost-payment/hs-code-carbon-fiber-auto-parts/) – die Dokumentendisziplin für regulierte Fracht.
- [Zahlungsbedingungen für China-Autoteilebestellungen: T/T, L/C, Treuhandkonto und Handelsrisiken](https://pepveri.com/de/resources/sourcing-considerations/incoterms-landed-cost-payment/payment-terms-china-auto-parts/) – T/T, L/C und Treuhandkonto für China-Bestellungen.
- [So berechnen Sie die Anschaffungskosten für aus China importierte Autoteile](https://pepveri.com/de/resources/sourcing-considerations/incoterms-landed-cost-payment/landed-cost-auto-parts-import/) – die Kosten für regulierte und gefährliche Fracht.
- [Incoterms für den Import von Autoteilen: EXW, FOB, CIF, DAP und DDP](https://pepveri.com/de/resources/sourcing-considerations/incoterms-landed-cost-payment/incoterms-for-auto-parts-import/) – Gefahrgüter und Spezialfracht.

- [Produktentwicklung und Anpassung von Autoteilen: Vollständiger Workflow](https://pepveri.com/de/resources/sourcing-considerations/product-development-customization/auto-parts-product-development-workflow/) – der allgemeine Weg, bevor das Teil elektrisch wird.
- [Werkzeug- und Formenbau für Autoteile in China](https://pepveri.com/de/resources/sourcing-considerations/product-development-customization/auto-parts-tooling-mold-making-china/) – Eigentum und Vorlaufzeit für kundenspezifische Teile.
- [So überprüfen Sie chinesische Autoteilelieferanten vor Großbestellungen](https://pepveri.com/de/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) – Das Unternehmen und der Standort prüfen, ob noch Teile für Elektrofahrzeuge benötigt werden.
- [Häufige Risiken bei der Beschaffung von Autoteilen aus chinesischen Märkten](https://pepveri.com/de/resources/auto-parts-sourcing-basics/industrial-clusters-markets/auto-parts-sourcing-risks-agent/) – das umfassendere Risikoset für neue Importeure.
- [Warum mit einem China Auto Parts Sourcing Agent zusammenarbeiten](https://pepveri.com/de/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/why-work-with-sourcing-agent/) – wenn sich die Hilfe vor Ort bezahlt macht.
- [Daten und Trends zum Export von Autoteilen aus China: Was Käufer wissen sollten (2026)](https://pepveri.com/de/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) – wohin sich das Elektrofahrzeugvolumen entwickelt.
- [Fabrikkapazitätsprüfung für Autoteile](https://pepveri.com/de/resources/sourcing-considerations/supplier-verification-factory-audit/factory-capacity-audit-auto-parts/) – bestätigen Sie, dass die Linie mit der Geschwindigkeit laufen kann.
- [So finden Sie zuverlässige Fabriken für Kohlefaserverbundwerkstoffe](https://pepveri.com/de/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) – der gleiche evidenzorientierte Ansatz für Verbundwerkstoffe.
- [OE, OEM, VIN, Original- und Aftermarket-Autoteile](https://pepveri.com/de/resources/auto-parts-sourcing-basics/auto-parts-terms/oe-oem-vin-genuine-aftermarket-parts-difference/) – die Etiketten verwechseln Käufer immer noch.

## Arbeiten Sie mit einem EV-Sourcing-Partner zusammen

Die Beschaffung von Autoteilen für Elektrofahrzeuge aus China belohnt den Käufer, der Dokumente und Software vor dem Preis prüft. Pepveri bildet den tatsächlichen Hersteller ab, verifiziert UN 38.3- und IATF-Beweise, bucht die richtige Fracht und prüft die Kommissionierungswege, bevor eine Bestellung versandt wird. Wenn Sie ein EV-Teileprogramm planen, sprechen Sie mit uns, bevor der erste Container gebucht wird.

---
title: "Beräkna landad kostnad för bildelar"
description: "Beräkna landad kostnad för bildelar: pris, frakt, tull, moms och dolda avgifter. En formel ni kan använda per enhet."
lead: "Beräkna landad kostnad för bildelar: pris, frakt, tull, moms och dolda avgifter. En formel ni kan använda per enhet."
layout: "article"
category: "sourcing-considerations"
categoryTitle: "Inköpsöverväganden"
url: "/sv/resources/sourcing-considerations/incoterms-landed-cost-payment/landed-cost-auto-parts-import/"
weight: 20
date: "2026-12-11"
draft: false
faqs:
  - q: "Vad är landkostnaden vid import av bildelar?"
    a: "Det är den totala kostnaden för en del när den når ert lager: produktpris, frakt, försäkring, tull, tariffer, tullavgifter, mäklaravgifter och lokal leverans. Leverantörsfakturan är bara första raden."
  - q: "Hur beräknar jag landad kostnad per enhet?"
    a: "Lägg till varje kostnadsrad för försändelsen, dividera sedan med antalet enheter. Behåll fasta avgifter som mäklararvoden och MPF som separata rader så att ni kan se hur de förändras med orderstorlek."
  - q: "Beräknas tullen på FOB- eller CIF-värde?"
    a: "I USA baseras tullen på transaktionsvärdet, i allmänhet FOB-värdet i den utländska hamnen; frakt och försäkring är undantagna. EU och de flesta WTO-värderingsländer använder en CIF-bas, så det tullpliktiga värdet inkluderar frakt och försäkring."
  - q: "Vad är MPF och HMF?"
    a: "MPF är Merchandise Processing Fee, 0,3464 % av det angivna värdet inom ett lagstadgat minimum och maximum. HMF är Harbour Maintenance Fee, 0,125 %, som endast tillämpas på sjötransporter. Båda är amerikanska federala avgifter."
  - q: "Hur påverkar avsnitt 301 landade kostnader för bildelar?"
    a: "Många bildelar med kinesiskt ursprung har en extra sektion 301-avgift utöver den normala HTS-taxan. Priset beror på produktens klassificering. Bekräfta alltid den aktuella siffran för er 10-siffriga kod innan ni prissätter."
  - q: "Vilka dolda kostnader glömmer importörerna?"
    a: "Valutaomvandlingsspreadar, bankavgifter, tullprov, överliggstid och kvarhållande, produkttester, högsäsongstillägg, leverans i avlägsna områden och tull som betalas på returnerade varor som inte kan återvinnas."
  - q: "Varför sjunker min landade kostnad per enhet när jag beställer mer?"
    a: "Fasta kostnader som mäklararvoden, obligationer och MPF-minimum är fördelade på fler enheter. Frakten förbättras också med volymen. Det är därför en liten provorder kan se dyr ut per styck."
  - q: "Behöver jag en tullmäklare för att räkna ut detta?"
    a: "För en försändelse med staplade tariffer eller ett värde över den informella inträdesgränsen är en licensierad mäklare värd avgiften. De kan också bekräfta er HTS-kod och aktuell kurs."
  - q: "Vilket är det vanligaste misstaget med landade kostnader?"
    a: "Att använda leverantörens fakturapris som er varukostnad. Att prissätta en del innan ni lägger till tull, avgifter och leverans kan förvandla en sund marginal till en förlust utan någon varning i er försäljningsdata."
---

En distributör prissatte en bromsbelägg till 5,00 USD från en fabrik i Shanghai och satte sin detaljhandelsmarginal runt den siffran. Sex månader senare upptäckte han att delen faktiskt landade på $7,45. Tull, en Kinatull, avgifter och lastbilstransporter hade lagt till 49 %. Varje försäljning hade varit mindre än den såg ut. Han hade byggt upp en prismodell på fakturan och struntade i allt efter den.

Den här guiden visar hur man beräknar landad kostnad för bildelar importerade från Kina, rad för rad. Formeln är inte komplicerad. Disciplinen är att samla in varje rad och uppdatera de som förändras. Incoterms avgör vem som betalar varje räkning; den här guiden visar hur man summerar dem. Om ni vill ha jämförelsen term för term först, läs vår [Incoterms för import av bildelar: EXW, FOB, CIF, DAP & DDP](https://pepveri.com/sv/resources/sourcing-considerations/incoterms-landed-cost-payment/incoterms-for-auto-parts-import/).

## Varför leverantörsofferten inte är er kostnad

Fabrikspriset är den första raden av landad kostnad, inte den totala. När en del når ert lager har flera andra räkningar betalats: frakt, försäkring, tull, tariffer, federala avgifter, mäklaren, hamnen och lastbilen.

Klyftan är större än vad de flesta nya importörer förväntar sig. Ett publicerat exempel på 1 000 enheter till ett fakturapris på 20 USD uppgick till 24,42 USD per enhet från en leverantör utanför Kina, cirka 22 % över dekalen. Köp samma varor från Kina med en sektion 301-taxa och totalsumman steg till cirka 29,42 USD, en premie på 47 %.

Tre anledningar gör detta mer i bildelar.

- Delar har stora tullskillnader efter HS-kod, ofta flera procentenheter från varandra.
- Varor med ursprung i Kina kan ha en extra 301-tullsats utöver baspriset.
- Bildelar är skrymmande, så frakt och hamnavgifter tillför riktiga pengar per enhet.

En köpare som prissätter fakturan tjänar inte bara mindre. Han säljer med förlust och ser det först när kvartalet stänger.

### Numret som hör till er prismodell

Använd landad kostnad per enhet som bas för varje prisbeslut. Multiplicera det med er målmarginal och lägg sedan till marknadsplatsavgifter och returreserv. En produkt med en faktura på 5,00 USD och en landad kostnad på 7,45 USD kan inte bära samma pris som en som verkligen kostar 5,00 USD. Gapet är inte ett marginalval. Det är aritmetik ni måste göra innan noteringen går live.

Att få detta rätt en gång ändrar hur ni källkod. Ni kommer att börja jämföra leverantörer på landad kostnad snarare än FOB-pris, och en billig fabrik i en högtaxekod kommer att sluta se billig ut.

## Formeln för landad kostnad, rad för rad

Arbetsformeln är en summa. Skriv ner den en gång och använd den på varje beställning.

**Landskostnad = produktkostnad + frakt + försäkring + tull + särskilda tariffer + federala avgifter + hamnavgifter + obligation + mäklaravgifter + lokal leverans**

|Komponent|Who charges it|Typical basis|When it lands|
|---|---|---|---|
|Produkt kostnad|leverantör|Fakturavärde|Före eller vid leverans|
|Internationell frakt|Transportör eller speditör|Per behållare, CBM eller kg|Vid bokning eller release|
|Lastförsäkring|Försäkringsgivare|0.3–0.5% av värde|Innan avresa|
|Bas tullavgift|tull myndighet|HTS taxa × tullpliktigt värde|Vid inträde|
|Section 301|tull myndighet|Taxa × tullpliktigt värde|Vid inträde|
|MPF och HMF|tull myndighet|Procent av angett värde|Vid inträde|
|Hamn och hantering|Terminal and agent|Fast per försändelse|Vid ankomst|
|Obligation och mäklare|Mäklare eller borgen|Per inträde eller årligen|Vid inträde|
|Lokal leverans|Trucking company|Per försändelse|Efter godkännande|

### Statliga avgifter kontra marknadspriser

Två grupper beter sig olika. Tull, MPF och HMF bestäms av regel. Ni kan slå upp dem. Frakt, mäklararvoden och lastbilstransporter är offererade. De rör sig med efterfrågan, bränsle och säsong. Håll dem i separata kolumner i ert ark så att ni kan se vilket nummer som ändrades när en total flyttas.

En användbar disciplin är att datumstämpla varje fraktoffert. Freightos rapporterade havpriser från Asien till USA:s västkust runt 1 916 USD per container och östkusten runt 3 457 USD i februari 2026. Ett offert från en annan månad är inte aktuellt.

### Varför landad kostnad för bildelar importerade från Kina behöver ett levande ark

Tullsatser, frakt och växelkurser rör sig alla. Ett blad som var korrekt i januari kan ha fel i mars. Se över tull- och tarifflinjerna när ett statligt meddelande ändrar en taxa, och uppdatera frakten minst en gång per kvartal. En modell med gamla ingångar ser exakt ut och är sämre än ingen modell alls.

## Steg 1: Börja med rätt pliktbas

Innan ni multiplicerar något, bestäm vilket nummer tullen gäller. Detta är det steg köpare oftast får fel, och det ändras mellan marknaderna.

I USA värderas importerade varor på transaktionsvärdet, det pris ni faktiskt betalade. Internationell frakt och försäkring är undantagna. Tullen beräknas i praktiken på FOB-värdet i den utländska hamnen.

Europeiska unionen och de flesta länder som följer WTO:s värderingsregler använder en CIF-bas. Där inkluderar tullvärdet godset plus frakt och försäkring till gränsen. Samma försändelse kan ha olika beskattningsunderlag på två marknader.

### Varför basen ändrar ert nummer

En order på 10 000 USD med frakt på 1 200 USD illustrerar poängen. Vid 5 % ger en amerikansk tullberäkning på 10 000 USD 500 USD. På en CIF-bas på $11 200 ger samma 5% $560. De extra $60 har ingenting att göra med produkten. Det kommer från hur marknaden definierar värde.

Transaktionsvärdet förutsätter också en försäljning mellan icke-närstående parter. Om ni köper från ett dotterbolag kan tullen avvisa det deklarerade värdet och använda en annan metod. Vår [guide för leverantörsverifiering](https://pepveri.com/sv/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) förklarar hur ni kontrollerar vem som faktiskt säljer till vem.

### En anteckning om närstående

Om er leverantör och ert köpande företag delar ägandet, berätta för er mäklare. Tullen kommer att titta på om förhållandet påverkade priset. Ni kan behöva stödja det deklarerade värdet med jämförbar försäljning eller en kostnadsuppbyggnad. Detta ändrar inte den landade kostnadsformeln, men det kan ändra värdet som skatten tillämpas på.

## Steg 2: Lägg till frakt och försäkring

Frakt är vad ni betalar för att flytta varorna. Försäkringar skyddar deras värde på vägen.

Få en offert som matchar den verkliga försändelsen. Mindre än containerlast prissätts i volym, ofta per kubikmeter. En full container har ett schablonbelopp plus tilläggsavgifter. Flygfrakt prissätts efter avgiftsbelagd vikt, som är den högsta av faktisk och volymvikt.

Försäkring kostar vanligtvis 0,3 % till 0,5 % av deklarerat värde. En försändelse på 25 000 USD kan kosta 75 till 125 USD. Det är litet bredvid förlusten av en oförsäkrad behållare.

En förstagångsköpare jämförde två skotare och valde den billigare sjöofferten. Det exkluderade destinationsavgifter, som senare dök upp som en separat sedel på 450 USD. Fraktlinjen hade sett $450 bättre ut ända fram till ankomst. Fråga om en offert inkluderar ursprungsavgifter, destinationsavgifter och tilläggsavgifter innan ni jämför.

## Steg 3: Beräkna avgift för bildelar

Plikten börjar med HS-klassificeringen av er del. Det harmoniserade systemet använder sexsiffriga koder internationellt, med fler siffror tillagda lokalt. I USA är det den 10-siffriga HTS-underrubriken som bestämmer kursen.

### Basränta plus Kinatullar

För en del med ursprung i Kina kan arbetslinjen ha två lager. Den första är den normala HTS-hastigheten. Den andra är eventuell tilläggsplikt enligt § 301 som gäller för den koden. Dessa staplar; de ersätter inte varandra.

Priser och listor har ändrats upprepade gånger. Behandla vilken figur som helst i en artikel som ett planeringsexempel, inte ett offert. Bekräfta den aktuella kursen för er exakta 10-siffriga kod med CBP eller en licensierad mäklare innan ni anger ett pris.

Klassificeringsfel är dyra. Ett ensiffrigt misstag kan förskjuta kursen med tvåsiffriga siffror och utsätta er för straff. När en del rimligen skulle kunna falla under två koder, be om ett bindande beslut. [exportdataguiden](https://pepveri.com/sv/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) visar hur kategorier definieras i handelsstatistik, vilket hjälper till att rama in frågan.

### Håll felmarginalen synlig

Ingen landad kostnadssiffra är exakt till cent. Fraktförflyttningar, mäklare anger annorlunda och tullen kan omvärdera en försändelse. Lägg till en beredskapslinje på några procent till er modell och spåra variansen när posten stänger. Om er uppskattning är genomgående låg, talar gapet om vilken insats ni underskattar. Med tiden gör den återkopplingsslingan beräkning av landkostnad för bildelar importerade från Kina snabbare och mer tillförlitlig.

## Steg 4: Lägg till de avgifter ni inte kan undvika

Tullavgifterna är små individuellt och långlivade. Varje post bär dem.

- **MPF**, varuhanteringsavgiften: 0,3464 % av det angivna värdet, med ett lagstadgat golv och tak. Publicerade planeringssiffror för 2026 satte intervallet nära $32 till $615 per formell inträde.
- **HMF**, hamnunderhållsavgiften: 0,125 % av lastvärdet, endast på sjötransporter.
- **ISF filing**: en säkerhetsanmälan för havslast, ofta $25 till $50.
- **tullmäklare**: ungefär $75 till $250 för en standardpost.
- **tullförbindelse**: en engångsgaranti för en försändelse eller en kontinuerlig förbindelse mellan $400 och $600 per år.
- **Drayage och lokal leverans**: transport från hamn till lager, plus chassi och eventuell förvaring.

### Varför fasta avgifter straffar små beställningar

MPF har ett minimum. En mäklare har ett minimum. En bindning finns oavsett om behållaren är full eller nästan tom. På en liten flygsändning sprids dessa fasta avgifter över få enheter och dominerar kostnaden per enhet.

En liten beställning på 50 specialtillbehör innebar en minsta MPF och en mäklaravgift på $175. Bara dessa två rader lade flera dollar till varje enhet. Samma avgifter på en container med 2 000 enheter registreras knappt. Det är därför er första provbeställning alltid ser sämre ut per styck än en produktionskörning.

## Arbetat exempel 1: 2 000 bromsbelägg från LCL

Siffror gör metoden tydlig. Här är ett publicerat exempel med runda siffror: 2 000 enheter för $5,00 FOB Shanghai, fraktad mindre än containerlast. Tullen är 3,4 % bas plus 7,5 % § 301, båda tillämpade på tullvärdet på 10 000 USD.

|Rad|Belopp|Per styck|
|---|---|---|
|Produkt, FOB|$10,000.00|$5.00|
|Ocean LCL frakt och tillägg|$2,400.00|$1.20|
|tullavgift vid 3.4%|$340.00|$0.17|
|Section 301 vid 7.5%|$750.00|$0.38|
|MPF vid 0.3464%|$34.64|$0.02|
|HMF vid 0.125%|$12.50|$0.01|
|Lastförsäkring|$120.00|$0.06|
|Clearance, ISF och obligationsandel|$550.00|$0.27|
|Drayage och leverans|$700.00|$0.35|
|**landad kostnad**|**$14,907.14**|**$7.45**|

En del som såg ut som ett köp på $5,00 landar på $7,45, cirka 49% över fakturan. Pris den till $5,00 och ni ger bort hela gapet. Observera att frakten är 16 % av totalsumman och tullen plus Kinatullarna är ytterligare 7 %. Ingetdera syns i leverantörsofferten.

## Bearbetat exempel 2: En liten luftförsändelse

Krymp nu beställningen. Femtio specialtillbehör för $80 vardera producerar en faktura på $4 000. Flygfrakt för $6 per kilo på 75 kilo kostar $450. Försäkringen är $0,50 per enhet. Grundskatten är 4,5 %, eller 3,60 USD per enhet. MPF-minimum gäller, och mäklaren debiterar $175. Lokal leverans kostar 250 USD.

Den landade kostnaden kommer till cirka 102,23 USD per enhet mot ett produktpris på 80 USD. Procentsatserna liknar sjöexemplet, men de fasta avgifterna skadar mer. MPF minimum och mäklaravgift landar på endast 50 enheter. Modellera er egen orderstorlek istället för att kopiera någon annans per-enhetssiffra.

För varor som behöver hantering av farligt gods, lägg till specialistfrakt. [EV-bildelsguiden](https://pepveri.com/sv/resources/sourcing-considerations/category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china/) täcker dessa försändelser.

## De dolda kostnaderna som bryter er marginal

Formeln täcker standardlinjerna. Flera andra kostnader dyker upp senare och är lätta att utelämna.

|Dold kostnad|Typical range|When it surprises you|
|---|---|---|
|Valutaomvandling|1–3% av värde|When you pay in RMB|
|Wire or letter of credit|$25–50, or 1–3%|Vid betalning|
|tullundersökning och förvaring|$100–300  per dag|When a shipment is held|
|Produkttester och certifiering|$500–5,000  per SKU|Innan du kan importera|
|Högsäsongstillägg|20–40% ovan erbjudande|Augusti till oktober|
|Fjärrområde leverans|$200–800  per försändelse|When your lager is inland|
|tullavgift vid returer|Fullt betalt, återbetalas inte|When customers return goods|

En container som hölls på Long Beach för en dokumentationsfråga kostade en importör 275 USD per dag i fyra dagar. Det var $1 100 på en försändelse på $6 000, pengar han aldrig hade modellerat. En tredagars stopp på en annan beställning gav $3 per enhet.

Returer förtjänar särskild uppmärksamhet. Tull som betalats vid import återvinns inte när en kund skickar tillbaka delen. Vid en avkastning på 15 % blir den döda avgiften en verklig kostnad för varje såld enhet. Vik in det i ert pris.

### Att bygga ett ark som ni kan återanvända

Skapa kolumner för leverantörs-SKU, enhetspris, kvantitet, HTS-kod, tullsats, frakt, försäkring, tull, MPF, HMF, mäklare, leverans och totalt per enhet. Lägg till en datumkolumn för varje noterad kurs. I slutet multiplicerar ni er totalsumma per enhet med kvantitet och kontrollerar den mot speditörens faktura och inmatningssammanfattningen. Om de två siffrorna inte stämmer överens, hitta gapet innan ni sätter ett pris.

## Vanliga frågor

<details>
<summary><strong>1. Vad är landkostnaden vid import av bildelar?</strong></summary>

Det är den totala kostnaden för en del när den når ert lager: produktpris, frakt, försäkring, tull, tariffer, tullavgifter, mäklaravgifter och lokal leverans. Leverantörsfakturan är bara första raden.

</details>

<details>
<summary><strong>2. Hur beräknar jag landad kostnad per enhet?</strong></summary>

Lägg till varje kostnadsrad för försändelsen, dividera sedan med antalet enheter. Behåll fasta avgifter som mäklararvoden och MPF som separata rader så att ni kan se hur de förändras med orderstorlek.

</details>

<details>
<summary><strong>3. Beräknas tullen på FOB- eller CIF-värde?</strong></summary>

I USA baseras tullen på transaktionsvärdet, i allmänhet FOB-värdet i den utländska hamnen; frakt och försäkring är undantagna. EU och de flesta WTO-värderingsländer använder en CIF-bas, så det tullpliktiga värdet inkluderar frakt och försäkring.

</details>

<details>
<summary><strong>4. Vad är MPF och HMF?</strong></summary>

MPF är Merchandise Processing Fee, 0,3464 % av det angivna värdet inom ett lagstadgat minimum och maximum. HMF är Harbour Maintenance Fee, 0,125 %, som endast tillämpas på sjötransporter. Båda är amerikanska federala avgifter.

</details>

<details>
<summary><strong>5. Hur påverkar avsnitt 301 landade kostnader för bildelar?</strong></summary>

Många bildelar med kinesiskt ursprung har en extra sektion 301-avgift utöver den normala HTS-taxan. Priset beror på produktens klassificering. Bekräfta alltid den aktuella siffran för er 10-siffriga kod innan ni prissätter.

</details>

<details>
<summary><strong>6. Vilka dolda kostnader glömmer importörerna?</strong></summary>

Valutaomvandlingsspreadar, bankavgifter, tullprov, överliggstid och kvarhållande, produkttester, högsäsongstillägg, leverans i avlägsna områden och tull som betalas på returnerade varor som inte kan återvinnas.

</details>

<details>
<summary><strong>7. Varför sjunker min landade kostnad per enhet när jag beställer mer?</strong></summary>

Fasta kostnader som mäklararvoden, obligationer och MPF-minimum är fördelade på fler enheter. Frakten förbättras också med volymen. Det är därför en liten provorder kan se dyr ut per styck.

</details>

<details>
<summary><strong>8. Behöver jag en tullmäklare för att räkna ut detta?</strong></summary>

För en försändelse med staplade tariffer eller ett värde över den informella inträdesgränsen är en licensierad mäklare värd avgiften. De kan också bekräfta er HTS-kod och aktuell kurs.

</details>

<details>
<summary><strong>9. Vilket är det vanligaste misstaget med landade kostnader?</strong></summary>

Att använda leverantörens fakturapris som er varukostnad. Att prissätta en del innan ni lägger till tull, avgifter och leverans kan förvandla en sund marginal till en förlust utan någon varning i er försäljningsdata.

</details>

## Relaterade resurser
- [HS-klassificering, avgifter och dolda kostnader för kolfiberkompositbildelar](https://pepveri.com/sv/resources/sourcing-considerations/incoterms-landed-cost-payment/hs-code-carbon-fiber-auto-parts/) — kostnadsbladet efter klassificering.
- [Betalningsvillkor för beställningar av bildelar i Kina: T/T, L/C, Escrow och handelsrisker](https://pepveri.com/sv/resources/sourcing-considerations/incoterms-landed-cost-payment/payment-terms-china-auto-parts/) — den totala kostnaden efter betalning.

- [Incotermer för import av bildelar: EXW, FOB, CIF, DAP och DDP](https://pepveri.com/sv/resources/sourcing-considerations/incoterms-landed-cost-payment/incoterms-for-auto-parts-import/) — vilken term tilldelar varje kostnadsrad.
- [Inköp av elbilsdelar från Kina: efterlevnad, frakt och montering](https://pepveri.com/sv/resources/sourcing-considerations/category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china/) — den extra kostnaden för reglerad last.
- [Kina Auto Delar Export Data & Trends](https://pepveri.com/sv/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) — kategorier och klassificeringskontext.
- [Verifiera kinesiska bildelarleverantörer före bulkbeställningar](https://pepveri.com/sv/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) – bekräfta vem som säljer till vem innan ni deklarerar värde.
- [Varför arbeta med en leverantör av bildelar i Kina](https://pepveri.com/sv/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/why-work-with-sourcing-agent/) — när lokal hjälp betalar sig själv.
- [Vanliga risker Att köpa bildelar från kinesiska marknader och hur en inköpsagent hjälper](https://pepveri.com/sv/resources/auto-parts-sourcing-basics/industrial-clusters-markets/auto-parts-sourcing-risks-agent/) — andra kostnader som visas efter offerten.
- [Chinese Auto Delar Inköp Channels Compared](https://pepveri.com/sv/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-sourcing-channels/) — hur varje kanal strukturerar ett pris.
- [Bildelar Produktutveckling och anpassning från Kina: Fullständigt arbetsflöde](https://pepveri.com/sv/resources/sourcing-considerations/product-development-customization/auto-parts-product-development-workflow/) — kostnaderna före den första leveransen.
- [Skicka bildelar från Kina](https://pepveri.com/sv/resources/sourcing-considerations/incoterms-landed-cost-payment/shipping-auto-parts-from-china/) — hur läge och faktureringsgrund ställer in fraktlinjen.

## Arbeta med en inköpspartner

Att beräkna landad kostnad är inte svårt. Att samla in varje indata korrekt kräver lokal kunskap och aktuell data. Pepveri kontrollerar HS-klassificering, aktuella tull- och tulllager, fraktomfattning och de avgifter som anländer efter klarering. Om ni importerar bildelar från Kina, prata med oss innan ni anger ett pris från en leverantörsoffert.

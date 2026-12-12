---
title: "Sourcing EV Auto Parts fra Kina: Overholdelse, forsendelse og montering"
description: "En købervejledning til indkøb af elbiler fra Kina. De fire dele familier, UN38.3 og klasse 9 forsendelse, softwarematchning og garantirisiko."
lead: "En købervejledning til indkøb af elbiler fra Kina. De fire dele familier, UN38.3 og klasse 9 forsendelse, softwarematchning og garantirisiko."
layout: "article"
category: "sourcing-considerations"
categoryTitle: "Overvejelser om indkøb"
url: "/da/resources/sourcing-considerations/category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china/"
weight: 10
date: "2026-12-11"
draft: false
faqs:
  - q: "Kan jeg importere EV-batteripakker fra Kina?"
    a: "Ja, men de sendes som farligt gods i klasse 9. Du skal have en fuldstændig UN 38.3 testrapport, en korrekt erklæring om farligt gods, kompatibel emballage og en speditør, der er certificeret til lithium-enheder. Book aldrig en batteripakke som almindelig last."
  - q: "Hvorfor kan et værksted ikke bare erstatte en dårlig celle i et kinesisk EV-batteri?"
    a: "De fleste moderne pakker bruger celle-til-pakke-konstruktion med strukturelle klæbemidler, der er svære at fjerne uden at beskadige celler i nærheden. Selv efter en fysisk reparation har du brug for OEM-softwaren til at genbalancere pakken og fjerne BMS-fejlkoder, ellers forbliver bilen immobiliseret."
  - q: "Hvad er de tre elektriske dele af en EV?"
    a: "De er batteriet, traktionsmotoren og den elektriske styreenhed, som inkluderer inverteren. I mange kinesiske elbiler betyder en fejl i en af ​​disse, at hele enheden udskiftes i stedet for at blive repareret. Det driver både omkostningerne og indkøbsruten."
  - q: "Hvad er UN 38.3, og hvem skal levere det?"
    a: "Det er et sæt på otte transporttests for lithiumceller og batterier, nummereret T1 til T8. Spørg celleproducenten om den fulde rapport, ikke et resumé fra sælgeren. Toldvæsenet kan beslaglægge en forsendelse, der ankommer uden."
  - q: "Kommer EV-dele fra Kina med en garanti?"
    a: "Det skal du ikke gå ud fra. Paralleleksportkøretøjer falder ofte uden for den officielle garanti på destinationsmarkedet. Få sælgerens skriftlige vilkår for dit VIN og land. Mange importører prissætter en garantireserve eller køber tredjepartsdækning."
  - q: "Kan jeg købe EV-motorer og invertere direkte fra Tier-1-leverandører?"
    a: "Ofte ja, for funktionelt ækvivalente samlinger. Bekræft varenummeret, softwareinitieringsstien, garantigrænsen og overholdelse af destinationsmarkedet skriftligt, før du bestiller. Du kan normalt ikke købe en bilmærket enhed, men du kan købe fabrikantens samling."
  - q: "Hvad er en OBC, og hvad skal jeg tjekke, før jeg køber en?"
    a: "Den indbyggede oplader konverterer AC-input til DC for batteriet. Tjek indgangsspænding, effekt, stiktype og protokolkompatibilitet med dit køretøj. For Europa og USA skal du bekræfte EMC- og overensstemmelsescertifikaterne for dit marked."
  - q: "Hvordan verificerer jeg en kinesisk leverandør af elbiler?"
    a: "Kortlæg, hvem der rent faktisk fremstiller delen, bekræft, at IATF 16949 dækker produktionsstedet, og kontroller diagnosticering og idriftsættelsesadgang. For batterienheder skal du arbejde med en licenseret Kina-servicepartner, som kan udstede sporbare fakturaer og eksportdokumenter."
  - q: "Er EV-reservedele fra Kina billigere end OEM?"
    a: "Normalt, men enhedsprisen er kun én blok af landingsomkostninger. Tilføj farligt gods fragt, overensstemmelsestest, en garantireserve og mulig omarbejdelse til softwarematchning. Modellér alle disse, før du sammenligner et tilbud med en OEM-pris."
---

Et værksted modtog et erstatningsbatterimodul fra en kinesisk sælger. Kassen så rigtig ud. Prisen var halvdelen af ​​forhandlerens tilbud. Det fortoldede aldrig, fordi sælgeren sendte et testresumé på én side i stedet for den fulde UN 38.3-rapport. Forsendelsen sad på havnen, mens bilen blev på liften.

Sådan ser indkøb af elbiler fra Kina ud i praksis. Muligheden er reel. Kina eksporterede omkring 79,6 milliarder dollars i autodele i de første tre kvartaler af 2026, en stigning på 10% år-til-år. Enhver, der forsker i indkøb af elbiler fra Kina, vil finde den hurtigste vækst i elbilkomponenter. Men de regler, der gælder for en bremseklods, gælder ikke for en højspændingspakke. Denne guide giver dig de fire delfamilier, de dokumenter, der skal være ægte, og de softwareporte, der afgør, om en del overhovedet virker.

## Hvorfor EV Parts Break the Normal Auto Parts Playbook

Konventionel eftermarkeds sourcing har en velkendt rytme. Find delen, match OE-nummeret, tjek prøven, send den. EV-dele tilføjer to variabler, der ikke eksisterer i den rytme: farligt gods og software.

Et lithiumbatteri er fragt, som flyselskabet behandler som en fare. Et kontrolmodul er et stykke hardware, der skal introduceres til et specifikt køretøj. Ignorer begge dele, og en helt god del bliver værdiløs.

Tre ændringer betyder mest.

- **kilde er udskiftning, ikke reparation.** Mange tre-elektriske dele er forseglede samlinger. En fejl erstatter enheden.
- **Logistik kan dominere omkostningerne.** En batteripakke rejser som farligt gods i klasse 9 med eget papirarbejde og fragt.
- **Fitment har et digitalt lag.** Et modul skal muligvis VIN-initialisering, før bilen accepterer det.

### Hvorfor enhedsprisen vildleder

En konventionel del konkurrerer på stykprisen. En EV-del konkurrerer på en landede pakke. En inverter til $2.000 leveret med luft kan samlet set koste mindre end en enhed på $1.400, der sidder fast i en havn i tre uger. Fragt, told og omarbejde bestemmer det reelle antal.

En europæisk importør købte engang tyve indbyggede opladere, der var elektrisk korrekte. Ingen ville tale med køretøjet. Protokollen var for et andet modelår. Delene var ikke defekte. De var uinitialiseret til den bil. Stykprisen havde set fremragende ud lige til monteringen.

For det generelle indkøbsgrundlag, start med vores [leverandørbekræftelsesvejledning](https://pepveri.com/da/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/). Denne vejledning dækker, hvad der ændrer sig, når delen er elektrisk.

## De fire familier af EV-reservedele - og hvorfor du aldrig blander dem

Ikke alle EV-dele er et batteri. Inden for indkøb af elbiler fra Kina opdeles kategorien i fire familier med meget forskellige forsendelses- og overholdelsesbehov. At blande dem i én plan er den mest almindelige første-ordens fejl.

| 이스토리아 로지니 | 제이미 | 인비아트 단 아키스타트 | 크리크・파다・크리엔 |
|---|---|---|---|
| 판두안 펭나 | 패키지, 모듈, 셀렌, BMS | Marchés Peragosas de classe 9, ONU 38.3 พdigitaali | 린타 |
| 시스템얀베르베다 | Wallboxen, CC-Schnellladegeräte, 카보스크 | 판두안 펭나 EMV | 브란、캄디 |
| 냐라칸・리스트리크・디・리스트리크. | 모터리, 베크세르리히타, OBC, 콘트로라인하이텐 | Transportera Sie regelmäßig med konformer Technik. | 프레디니 |
| Электрисер Стром dan Карроцерия. | 티다크 에이다 LED, 티다크 에이다 LED, 티다크 에이다 LED, 티다크 에이다 LED | Bitte Beachten Sie, Dass Dies Nicht der Fall | やあ |

En Gulf-importør byggede en første ordre omkring filtre og affjedring til Haval- og MG-modeller, og flyttede derefter til elektriske dele med højere marginer, efter at værkstedsbasen var etableret. Den rækkefølge er bevidst. Lær en familie, før du bærer farligt materiel.

### Start med familien, du kan inspicere

Den generelle elektriske og kropsgruppe er det nemmeste indgangspunkt. En sensor eller et display sendes som enhver anden del og fejler som enhver anden del. Den lærer dig, hvordan en leverandør citerer, pakker og reagerer på en defekt. Først derefter bør du tilføje opladningshardware eller batterier.

Volumen bag dette er reel. Golfen importerede omkring $7,4 milliarder kinesiske elbiler i 2025, en stigning på 92%. Kinesiske mærker havde mere end 20 % af salget af nye biler i hele GCC, og BYD alene havde omkring 60 % af markedet for elbiler i Mellemøsten. Saudi EV-salget voksede 78% i 2025 til omkring 44.800 enheder, og BYDs salg der steg 277% i første halvår af 2026. Reservedele følger den solgte flåde, ikke nyhedscyklussen. Vores [eksportdataguide](https://pepveri.com/da/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) sætter disse tal i sammenhæng.

## Udskiftningsreglen for kinesiske elbilskomponenter

Det største mentale skift for en traditionel reservedelskøber er dette: På mange kinesiske elbiler bliver de tre-elektriske dele ikke serviceret på komponentniveau. Det er den centrale udfordring ved indkøb af elbiler fra Kina. Producentens holdning er at erstatte samlingen.

Den holdning kommer fra arkitekturen. Cell-to-pack designer bindeceller ind i strukturen med klæbemiddel. Åbning af en pakke risikerer at beskadige naboceller. Selv en vellykket fysisk reparation efterlader batteristyringssystemet med fejlkoder, som kun fabrikssoftware kan slette.

| 페스티벌 | 판두안 펭나 | B2B | Дополнительный 클래스 | 밴드・데・베아・쿠카이 |
|---|---|---|---|---|
| 카르트 쿠레디트 얀 바그스 | 라야난・페랑간 | Autorisierter Kundendienst lub autorisiertes Zentrum | 9 | 8.000-tl 15.000-ig 펜바야란 탄바한 |
| 소토모둘로 БМС | 라야난・페랑간 | Wiederaufbereitungsmodul med Autorisierung, Fahrgestellnummer | Зменяй сень | 베크・단・브룩크 |
| 모터디트라사오 | Ersetzen Sie는 Motorische Verbindung에 속합니다. | 아라마트 하스테라, 팬 1 | 파라 | 3 000-톨 6 000-ig 펜바야란 탄바한 |
| 벡터 | 소다니에 에딘스트바 | 아라마트 하스테라, 팬 1 | 파라 | 세키타르 1 500 힌가 3 000 드르 AS |
| 카리카토레 코르우드 | 에르세츠・시・아다라・캠 | 세키타르 1 브란 | 파라 | 세키타르 1 000 르 2 000 드르 |
| คมแท็ค на Живо | Sobald the Gerät ist, ist eine Reparatur möglich | 라야난 리스트리크 운트츠하리 2 | 파라 | 세키타르 100 쥬타 300 쥬타 300 쥬타 |

### Hvorfor en modulfejl bliver til en hel samling

Reglen føles spild, indtil du ser konstruktionen. Celler bundet til en pakke kan ikke adskilles rent. Et kontrolmodul, der har lært en VIN, kan ikke bare flyttes til en anden bil. Omkostningsbåndet i tabellen afspejler den virkelighed: pakken dominerer, mens en kontaktor er et lille køb.

Behandl bjærgningselektronik som en enkeltstående, ikke en forsyningskanal. Medmindre du kan dokumentere herkomst, sikkerhedsstatus, softwarestien og lokal lovlighed, køber du et problem med et reservedelsnummer. En køber købte en "testet" BMS fra en demonteringsmaskine. Den havde fejlkoder fra dets originale køretøj og kunne ikke nulstilles. Bilen ville ikke starte.

## Batterikilde: UN 38.3 og de dokumenter, der skal være rigtige

Lithium-batterier bevæger sig under regler for farligt gods. Kernedokumentet er UN 38.3 testrapporten, otte test nummereret T1 til T8. Få hele rapporten fra celleproducenten. Et resumé er ikke nok i tolden, og et kopieret resume er værre.

### Hvad en speditør vil spørge om, inden du bestiller

- Den fulde UN 38.3-rapport for den nøjagtige celle- og pakkemodel.
- Et materialesikkerhedsdatablad, der matcher produktet.
- Korrekt erklæring om farligt gods og pakningsinstruktioner.
- FN-godkendt emballage med de rigtige markeringer.
- En speditør certificeret til lithium-enheder af den relevante vægt.

Toldvæsenet beslaglagde en forsendelse, hvis sælger kun leverede et testresumé. Køberen havde allerede betalt fabrikken. Cellerne var strandet, og installationsdatoen gik tabt. En fuldstændig rapport fra celleproducenten koster lidt sammenlignet med en savnet beholder.

Ledetid tilføjer endnu en variabel. En brugerdefineret pakke kører normalt 25 til 45 dage efter trækgodkendelse, med 30 % depositum og 70 % før forsendelse blandt mindre integratorer. I 2026 genoprettede Kina en forbrugsafgift på 2 % på lithiumbatterier og annoncerede fjernelse af batterieksportrabatten i januar 2027. Ordretidspunktet er nu en prisfastsættelsesbeslutning, ikke kun en logistik.

## Software er den skjulte port i indkøb af elbiler

En højspændingsdel er ikke fuldt beskrevet af dens hardware. Mange moduler skal initialiseres til et VIN, før køretøjet accepterer dem. Uden det trin kan bilen forblive immobiliseret, selv når delen er fysisk perfekt.

Stil tre spørgsmål, før du køber en elektronisk samling.

- **Diagnostik:** kan du identificere den fejlslagne del med software på fabriksniveau eller en dokumenteret tredjeparts workflow?
- **Idriftsættelse:** kan sælgeren eller en autoriseret tekniker initialisere erstatningen til dit VIN på en måde, der er lovlig i dit land?
- **Kompatibilitet:** matcher protokollen dit modelår, ikke kun modelnavnet?

### Match efter softwareversion, ikke efter modelnavn

En køber importerede en kontrolenhed til en 2023-model og monterede den på en 2022-bil med samme karrosseri. Hardware matchet. Det gjorde CAN-protokollen ikke. Delen blev returneret for hans regning. Rettelsen var at kilde efter softwareversion, ikke efter chassiskode.

BMS-firmwaren kan også ankomme låst til producentens diagnostiske værktøj. En pakke, der er fysisk sund, forbliver ubrugelig, hvis du ikke kan integrere den med dit køretøjs CAN-stabel. Bed om initialiseringsproceduren før ordren, og test den på én enhed.

For 540V til 800V systemer, spørg også om isolationsovervågning, kontaktorkontrollogik og funktionssikkerhedsbeviser såsom ISO 6469-1. Vores [vejledning til verifikation af masseordre](https://pepveri.com/da/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) viser, hvordan du læser procesbeviser, når delen i sig selv ikke kan fortælle dig hele historien.

## Hvor kan man købe EV-bildele: Tre ruter sammenlignet

Der er ikke en enkelt god kanal for hver EV-del. Den rigtige rute afhænger af, om delen er en reguleret samling eller en vare elektronisk komponent.

| 티다크・비사 | 러시아인 | 아르셀로 | 카타탄 |
|---|---|---|---|
| 아라마트 하스테라, 팬 1 | 모타, Вексельрихтер, OBC | Lieferung bis zur Fertigungsebene, หप หप หप्र्त | 안다 티다크 다팟트 메라크칸 아파푼 트크 멘반트 안다 |
| 중국의 회사 会福祉施設の自動運転装置 | 패킷파켓트와OEM | Rechtsvergleich, gesetzliche Bestimmungen, بانات | 지카 티다크、안다 티다크 다팟트 메라크칸 아파푼。 |
| 핌・헤이・낫트 2 | 、비스니스、비스니스 | Tentu saja, Rapido Peças Pequenas hänelle | 테리마・카시 |

Du kan generelt ikke købe en bilmærket motor. Du kan ofte købe samlingen fra firmaet, der fremstiller den, når du har bekræftet varenummeret, softwarestien og garantigrænsen skriftligt. Sondringen har betydning for både lovlighed og støtte.

### Kortlæg producenten, før du kortlægger prisen

Spørg, hvilket firma der bygger batteriet, motoren og den indbyggede oplader til den specifikke model, du understøtter. En Tier-1, såsom en batteri- eller drevfabrikant, kan sælge en tilsvarende enhed, der ikke er mærket til bilen. Det er en legitim rute, når dokumentationen er komplet. En erhvervsdrivende, der ikke kan navngive producenten, er ikke en rute, kun en opmærkning.

Kinas leverandørbase har skala bag sig. Den første demonstrationszone for smart opladning og batteriudskiftning, færdiggjort i Jiangsu i slutningen af ​​2024, strækker sig over næsten 500 kvadratkilometer og kører omkring 1.300 opladningsbunker, der betjener over 500.000 elektriske køretøjer. Fabrikker, der betjener den indenlandske flåde, tilbyder også dele i eksportkvalitet. At vælge den rigtige partner kræver stadig en reel [fabriksrevision](https://pepveri.com/da/resources/sourcing-considerations/supplier-verification-factory-audit/factory-capacity-audit-auto-parts/).

## Opladningskomponenter og OBC: Standardændringer efter marked

Opladning af hardware ser enkel ud, indtil du tjekker stikket og reglerne. En wallbox til et marked kan fejle inspektion på et andet af årsager, der ikke har noget med byggekvalitet at gøre.

- Bekræft stikkets standard og indgangsspænding for destinationen.
- Bed om EMC- og overensstemmelsescertifikater, ikke kun en CE-selverklæring.
- Tjek IP-klassificering for udendørs- eller garageinstallation.
- For OBC'en skal du matche protokollen til køretøjet, ikke kun den nominelle effekt.

En distributør sammenlignede en OBC gennem en mærkevarekanal til omkring 850 til 1.200 yuan med en kildefabrikspris på 320 til 480 yuan ved et minimum på 50 enheder. Fabrikken havde IATF 16949 og kunne justere huset og CAN-protokollen. Prisforskellen var reel, men det samme var køberens behov for at verificere disse påstande. Websteder, der understøtter 800V-platforme og SiC-enheder, er nu almindelige i leverandørkataloger. Behandl dem som påstande om at teste, ikke funktioner at antage.

Hvis du også køber kulstof- eller kompositdele til det samme program, bruger [kompositfabriksvejledningen](https://pepveri.com/da/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) en lignende evidens-først tilgang.

## Garanti og grå-markedsrisiko ved indkøb af elbiler fra Kina

Det er de omkostninger, købere glemmer. Et paralleleksportkøretøj er ofte uden for den officielle garanti på destinationsmarkedet. En sælgers løfte overlever muligvis ikke kontakt med den lokale distributør.

Få skriftlige vilkår, der navngiver dit VIN og land. Hvis sælgeren ikke kan give dem, antage, at der ikke er nogen garanti. Mange importører bygger en reserve ind i de landede omkostninger eller køber tredjepartsdækning.

Værkstedssiden har også betydning. I Europa kan strukturelt batteripakkearbejde kræve niveau 3 eller niveau 4 højspændingscertificering. En billig pakke er ikke billig, hvis ingen lokal butik er kvalificeret til at passe den. Før du forpligter dig til en model, skal du kontrollere, hvem der skal installere delen, og hvad de må røre ved.

Tre spørgsmål lukker løkken.

- Navngiver sælgers garanti dit marked og din VIN?
- Er der et kvalificeret værksted i dit land til denne reparation?
- Hvad sker der, hvis modulet skal initialiseres, som sælgeren ikke kan levere?

## Tjekliste til en købers elbiler

Kør denne liste, før du overfører et indskud. Hver linje fjerner en specifik fejl.

- Identificer delfamilien og dens fragtklasse.
- Kortlæg den faktiske producent bag sælgeren.
- For batterier, indhent den fulde UN 38.3-rapport og DG-papirer.
- Bekræft, at IATF 16949 dækker det websted, der fremstiller delen.
- Bekræft softwareinitieringsstien for din VIN og dit land.
- Match protokol og modelår, ikke kun chassiskode.
- Få garantibetingelserne skriftligt, eller pris en reserve.
- Book en speditør certificeret til den relevante last.
- Undersøg en første artikel, før du frigiver saldobetaling.

Mere margin er tilgængelig i EV-dele end i mange konventionelle kategorier. Det går tabt i detaljerne: en manglende rapport, et låst modul, en garanti, som ingen respekterer. Vores [sourcing-risikoguide](https://pepveri.com/da/resources/auto-parts-sourcing-basics/industrial-clusters-markets/auto-parts-sourcing-risks-agent/) dækker det bredere sæt af problemer, og [Hvorfor arbejde med en Kina Auto Part Sourcing Agent for Aftermarket & EV Parts](https://pepveri.com/da/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/why-work-with-sourcing-agent/) forklarer, hvornår lokal hjælp betaler sig selv.

## Ofte stillede spørgsmål

<details>
<summary><strong>1. Kan jeg importere EV-batteripakker fra Kina?</strong></summary>

Ja, men de sendes som farligt gods i klasse 9. Du har brug for en komplet UN 38.3-testrapport, en korrekt erklæring om farligt gods, kompatibel emballage og en speditør, der er certificeret til lithium-enheder. Bestil aldrig en batteripakke som almindelig last.

</details>

<details>
<summary><strong>2. Hvorfor kan et værksted ikke bare erstatte en dårlig celle i et kinesisk EV-batteri?</strong></summary>

De fleste moderne pakker bruger celle-til-pakke konstruktion med strukturelle klæbemidler, der er svære at fjerne uden at beskadige nærliggende celler. Selv efter en fysisk reparation har du brug for OEM-softwaren til at genbalancere pakken og rydde BMS-fejlkoder, ellers forbliver bilen immobiliseret.

</details>

<details>
<summary><strong>3. Hvad er de tre elektriske dele af en elbil?</strong></summary>

De er batteriet, traktionsmotoren og den elektriske styreenhed, som inkluderer inverteren. I mange kinesiske elbiler betyder en fejl i en af ​​disse, at hele enheden udskiftes i stedet for at blive repareret. Det driver både omkostningerne og indkøbsruten.

</details>

<details>
<summary><strong>4. Hvad er UN 38.3, og hvem skal levere det?</strong></summary>

Det er et sæt på otte transporttests for lithiumceller og batterier, nummereret T1 til T8. Spørg celleproducenten om den fulde rapport, ikke et resumé fra sælgeren. Toldvæsenet kan beslaglægge en forsendelse, der ankommer uden.

</details>

<details>
<summary><strong>5. Kommer elbiler fra Kina med en garanti?</strong></summary>

Antag det ikke. Paralleleksportkøretøjer falder ofte uden for den officielle garanti på destinationsmarkedet. Få sælgerens skriftlige vilkår for din VIN og dit land. Mange importører prissætter en garantireserve eller køber tredjepartsdækning.

</details>

<details>
<summary><strong>6. Kan jeg købe EV-motorer og invertere direkte fra Tier-1-leverandører?</strong></summary>

Ofte ja, for funktionelt tilsvarende samlinger. Bekræft varenummeret, softwareinitieringsstien, garantigrænsen og overholdelse af destinationsmarkedet skriftligt, før du bestiller. Du kan normalt ikke købe en bilmærket enhed, men du kan købe producentens samling.

</details>

<details>
<summary><strong>7. Hvad er en OBC, og hvad skal jeg tjekke, før jeg køber en?</strong></summary>

Den indbyggede oplader konverterer AC input til DC for batteriet. Kontroller indgangsspænding, nominel effekt, stiktype og protokolkompatibilitet med dit køretøj. For Europa og USA skal du bekræfte EMC- og overensstemmelsescertifikaterne for dit marked.

</details>

<details>
<summary><strong>8. Hvordan bekræfter jeg en kinesisk leverandør af elbiler?</strong></summary>

Kort, hvem der rent faktisk fremstiller delen, bekræft, at IATF 16949 dækker produktionsstedet, og kontroller diagnosticering og idriftsættelsesadgang. For batterienheder skal du arbejde med en licenseret Kina-servicepartner, som kan udstede sporbare fakturaer og eksportdokumenter.

</details>

<details>
<summary><strong>9. Er EV-reservedele fra Kina billigere end OEM?</strong></summary>

Normalt, men enhedsprisen er kun en blok af landede omkostninger. Tilføj fragt af farligt gods, overensstemmelsestest, en garantireserve og mulig omarbejde til softwarematchning. Model alle disse, før du sammenligner et tilbud med en OEM-pris.

</details>

## Relaterede ressourcer
- [HS-klassificering, told og skjulte omkostninger for sammensatte bildele i kulfiber](https://pepveri.com/da/resources/sourcing-considerations/incoterms-landed-cost-payment/hs-code-carbon-fiber-auto-parts/) — dokumentdisciplinen for reguleret last.
- [Betalingsbetingelser for ordrer på reservedele i Kina: T/T, L/C, Escrow og handelsrisici](https://pepveri.com/da/resources/sourcing-considerations/incoterms-landed-cost-payment/payment-terms-china-auto-parts/) — T/T, L/C og deponering for Kina-ordrer.
- [Sådan beregnes omkostninger i land for bildele importeret fra Kina](https://pepveri.com/da/resources/sourcing-considerations/incoterms-landed-cost-payment/landed-cost-auto-parts-import/) — omkostningerne ved reguleret og farlig last.
- [Incoterms for Auto Part Import: EXW, FOB, CIF, DAP & DDP](https://pepveri.com/da/resources/sourcing-considerations/incoterms-landed-cost-payment/incoterms-for-auto-parts-import/) — farligt gods og specialfragt.

- [Auto Parts Product Development & Customization: Fuld Workflow](https://pepveri.com/da/resources/sourcing-considerations/product-development-customization/auto-parts-product-development-workflow/) — den generelle vej, før delen bliver elektrisk.
- [Værktøj til bildele og fremstilling af forme i Kina](https://pepveri.com/da/resources/sourcing-considerations/product-development-customization/auto-parts-tooling-mold-making-china/) — ejerskab og leveringstid på tilpassede dele.
- [Sådan verificeres kinesiske autoreservedelsleverandører før bulkordrer](https://pepveri.com/da/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) — enheden og stedet kontrollerer EV-dele, der stadig mangler.
- [Fælles risici ved at købe autodele fra kinesiske markeder](https://pepveri.com/da/resources/auto-parts-sourcing-basics/industrial-clusters-markets/auto-parts-sourcing-risks-agent/) — det bredere risikosæt for nye importører.
- [Hvorfor arbejde med en agent til indkøb af autodele i Kina](https://pepveri.com/da/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/why-work-with-sourcing-agent/) — når lokal hjælp betaler sig selv.
- [Kina Auto Parts Export Data & Trends](https://pepveri.com/da/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) — hvor EV-lydstyrken er på vej.
- [Fabrikskapacitetsrevision for autodele](https://pepveri.com/da/resources/sourcing-considerations/supplier-verification-factory-audit/factory-capacity-audit-auto-parts/) — bekræft, at linjen kan køre med hastighed.
- [Sådan finder du pålidelige kulfiberkompositfabrikker](https://pepveri.com/da/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) — den samme evidensførste tilgang til kompositter.
- [OE, OEM, VIN, originale og eftermarkedsdele: Hvad er forskellen for købere](https://pepveri.com/da/resources/auto-parts-sourcing-basics/auto-parts-terms/oe-oem-vin-genuine-aftermarket-parts-difference/) – mærkerne forvirrer køberne stadig.

## Arbejd med en EV Sourcing-partner

Indkøb af elbiler fra Kina belønner køberen, der kontrollerer dokumenter og software før prisen. Pepveri kortlægger den rigtige producent, verificerer UN 38.3 og IATF-beviser, booker den rigtige fragt og kontrollerer idriftsættelsesveje, før en ordre afsendes. Hvis du planlægger et EV-deleprogram, så tal med os inden den første container bookes.

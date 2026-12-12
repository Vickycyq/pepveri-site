---
title: "Elektromos autóalkatrészek beszerzése Kínából: megfelelőség, szállítás és felszerelés"
description: "Vevői útmutató az elektromos autóalkatrészek Kínából történő beszerzéséhez. A négy részből álló családok, az UN38.3 és a 9. osztályú szállítás, a szoftverek egyeztetése és a garanciális kockázat."
lead: "Vevői útmutató az elektromos autóalkatrészek Kínából történő beszerzéséhez. A négy részből álló családok, az UN38.3 és a 9. osztályú szállítás, a szoftverek egyeztetése és a garanciális kockázat."
layout: "article"
category: "sourcing-considerations"
categoryTitle: "Beszerzési szempontok"
url: "/hu/resources/sourcing-considerations/category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china/"
weight: 10
date: "2026-12-11"
draft: false
faqs:
  - q: "Importálhatok elektromos autó akkumulátorokat Kínából?"
    a: "Igen, de 9. osztályú veszélyes áruként szállítják. Szüksége van egy teljes UN 38.3 vizsgálati jelentésre, a veszélyes árukról szóló helyes nyilatkozatra, a megfelelő csomagolásra és egy lítium-szerelvényekre minősített szállítmányozóra. Soha ne foglaljon akkumulátorcsomagot közönséges rakományként."
  - q: "Miért nem tud egy műhely egyszerűen kicserélni egy rossz cellát egy kínai elektromos autó akkumulátorában?"
    a: "A legtöbb modern csomag cella-csomagolást használ szerkezeti ragasztókkal, amelyeket nehéz eltávolítani anélkül, hogy károsítaná a közeli cellákat. Még fizikai javítás után is szüksége van az OEM-szoftverre a csomag kiegyensúlyozásához és a BMS hibakódok törléséhez, különben az autó mozdulatlan marad."
  - q: "Melyek az elektromos járművek három elektromos részei?"
    a: "Ezek az akkumulátor, a vontatómotor és az elektromos vezérlőegység, amely magában foglalja az invertert. Sok kínai elektromos autóban ezek egyikének hibája azt jelenti, hogy az egész szerelvényt kicserélik, nem pedig javítják. Ez befolyásolja a költségeket és a beszerzési útvonalat is."
  - q: "Mi az UN 38.3, és kinek kell biztosítania?"
    a: "Ez egy nyolc szállítási tesztből álló lítiumcellák és akkumulátorok, T1-től T8-ig számozott készlet. A teljes jelentést kérje a cellagyártótól, ne az eladótól származó összefoglalót. A vámhatóság lefoglalhatja a nélküle érkező szállítmányt."
  - q: "Garancia jár a Kínából származó elektromos autóalkatrészekre?"
    a: "Ne feltételezze, hogy így van. A párhuzamosan exportált járművek gyakran kívül esnek a hivatalos garancián a célpiacon. Szerezze be az eladó írásos feltételeit az Ön alvázszámára és országára vonatkozóan. Sok importőr garanciális tartalékot áraz, vagy harmadik féltől vásárol fedezetet."
  - q: "Beszerezhetek elektromos motorokat és invertereket közvetlenül Tier-1 beszállítóktól?"
    a: "Gyakran igen, funkcionálisan egyenértékű szerelvényeknél. Rendelés előtt írásban erősítse meg az alkatrészszámot, a szoftver inicializálási útvonalát, a garanciális határt és a cél-piaci megfelelést. Autómárkás egységet általában nem vásárolhat, de a gyártó összeállítását igen."
  - q: "Mi az az OBC, és mit kell ellenőriznem vásárlás előtt?"
    a: "A beépített töltő az akkumulátor váltakozó áramú bemenetét egyenárammá alakítja. Ellenőrizze a bemeneti feszültséget, a névleges teljesítményt, a csatlakozó típusát és a protokoll kompatibilitását járművével. Európa és az Egyesült Államok esetében ellenőrizze az Ön piacára vonatkozó EMC- és megfelelőségi tanúsítványokat."
  - q: "Hogyan ellenőrizhetem a kínai elektromos járművek alkatrész-beszállítóját?"
    a: "Térképes, hogy ki gyártja az alkatrészt, ellenőrizze, hogy az IATF 16949 lefedi a gyártási helyet, és ellenőrizze a diagnosztikai és üzembe helyezési hozzáférést. Az akkumulátor-összeállítások esetében működjön együtt egy engedéllyel rendelkező kínai szervizpartnerrel, aki nyomon követhető számlákat és exportdokumentumokat tud kiállítani."
  - q: "A Kínából származó elektromos autóalkatrészek olcsóbbak, mint az OEM?"
    a: "Általában, de az egységár csak egy blokk a leszállási költségből. Adja hozzá a veszélyes áruk fuvarozását, a megfelelőségi tesztelést, a garanciatartalékot és a szoftverillesztés lehetséges utómunkálatait. Modellezze mindezt, mielőtt összehasonlítja az árajánlatot az OEM-árral."
---

Egy műhely csereakkumulátor modult kapott egy kínai eladótól. A doboz jól nézett ki. Az ár a kereskedő árajánlatának fele volt. Soha nem vámkezelt, mert az eladó a teljes UN 38.3 jelentés helyett egy oldalas tesztösszefoglalót küldött. A szállítmány a kikötőben ült, míg az autó a liften maradt.

Így néz ki a gyakorlatban az elektromos autóalkatrészek Kínából történő beszerzése. A lehetőség valós. Kína mintegy 79,6 milliárd dollár értékben exportált autóalkatrészeket 2026 első három negyedévében, ami 10%-os növekedés éves szinten. Bárki, aki a Kínából származó elektromos autóalkatrészek beszerzését kutatja, az elektromos járművek alkatrészeinek leggyorsabb növekedését fogja tapasztalni. De a fékbetétre vonatkozó szabályok nem vonatkoznak a nagyfeszültségű csomagra. Ez az útmutató megadja a négy részcsaládot, a dokumentumokat, amelyeknek valódiaknak kell lenniük, és azokat a szoftverkapukat, amelyek eldöntik, hogy egy alkatrész egyáltalán működik-e.

## Miért törik az elektromos járművek alkatrészei a normál autóalkatrészek útmutatóját?

A hagyományos utángyártott beszerzésnek ismerős ritmusa van. Keresse meg az alkatrészt, egyeztesse az OE számmal, ellenőrizze a mintát, küldje el. Az elektromos járművek részei két olyan változót adnak hozzá, amelyek nem léteznek ebben a ritmusban: a veszélyes árukat és a szoftvereket.

A lítium akkumulátor olyan rakomány, amelyet a légitársaság veszélyként kezel. A vezérlőmodul egy hardver, amelyet be kell vezetni egy adott járműhöz. Ha valamelyiket figyelmen kívül hagyja, egy teljesen jó rész értéktelenné válik.

Három változás a legfontosabb.

- **A beszerzés csere, nem javítás.** Sok három elektromos alkatrész tömített összeállítás. Hiba cseréli ki az egységet.
- **A logisztika uralhatja a költségeket.** Az akkumulátorcsomag 9. osztályú veszélyes áruként utazik, saját papírmunkával és fuvarozással.
- **A Fitmentnek van egy digitális rétege.** Előfordulhat, hogy egy modul VIN inicializálásra szorul, mielőtt az autó elfogadná.

### Miért vezet félre az egységár?

A hagyományos alkatrész darabáron versenyez. Egy EV-alkatrész egy leszálló csomagon versenyez. Egy légi úton szállított 2000 dolláros inverter összességében kevesebbe kerülhet, mint egy 1400 dolláros egység, amelyet három hétig a kikötőben ragadnak. A fuvar, a vám és az utómunkálatok döntik el a valós számot.

Egy európai importőr vásárolt egyszer húsz elektromosan megfelelő fedélzeti töltőt. Senki sem beszélt a járművel. A protokoll egy másik évjáratra vonatkozott. Az alkatrészek nem voltak hibásak. Nem voltak inicializálva ahhoz az autóhoz. Az egységár egészen a telepítésig kiválónak tűnt.

Az általános beszerzési alapokhoz kezdje [beszállítói ellenőrzési útmutatónkkal](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/). Ez az útmutató leírja, hogy mi változik, ha az alkatrész elektromos.

## Az elektromos járművek alkatrészeinek négy családja – és miért nem kevered őket soha

Nem minden elektromos alkatrész akkumulátor. A Kínából származó elektromos autóalkatrészek beszerzésében a kategória négy családra oszlik, nagyon eltérő szállítási és megfelelőségi igényekkel. Ezek egy tervben való keverése a leggyakoribb elsőrendű hiba.

| История Родзины | Эсемпи | Inviato e aquistato | Вражливось на клиента |
|---|---|---|---|
| Энергия и батарея | Пачетто, Модуль, Зеллен, BMS | Marchés Perigosas de classe 9, ONU 38.3 полный | линька |
| Дирикарическая система | Wallboxen, CC-Schnellladegeräte, Кабос | Сертификат згодности, сертификат EMV | Мойен, я в |
| Azione elettrica és elettrica. | Motori, Wechselrichter, OBC, Kontrolleinheiten. | Transportieren Sie regelmäßig mit konformer Technik. | Средний |
| Электришер Стром и Карроцерия. | Captatori, телекамера, schermi, LED, luci. | Bitte Beachten Sie, Dass Dies Nicht der Fall ist | Байшо |

Egy Gulf-i importőr az első rendelést a Haval és MG modellek szűrői és felfüggesztése köré építette, majd a műhelybázis létrehozása után a magasabb árrésű elektromos alkatrészekbe költözött. Ez a sorrend szándékos. Tanuljon meg egy családot, mielőtt veszélyes árut visz magával.

### Kezdje azzal a családdal, akit ellenőrizhet

Az általános elektromos és testcsoport a legkönnyebb belépési pont. Az érzékelő vagy a kijelző ugyanúgy szállítható, mint bármely más alkatrész, és meghibásodik, mint bármely más alkatrész. Megtanítja Önnek, hogy a beszállító hogyan idéz, csomagol és hogyan reagál egy hibára. Csak ezután szabad töltőhardvert vagy akkumulátorokat hozzáadni.

A hangerő e mögött valós. Az Öböl 2025-ben mintegy 7,4 milliárd dollár értékben importált kínai elektromos járműveket, ami 92%-os növekedés. A kínai márkák az ÖET-ben az újautó-eladások több mint 20%-át birtokolták, és a BYD egyedül a közel-keleti elektromos járművek piacának nagyjából 60%-át birtokolta. A szaúdi elektromos járművek eladása 78%-kal nőtt 2025-ben, körülbelül 44 800 darabra, a BYD eladásai pedig 277%-kal nőttek 2026 első felében. A pótalkatrészek az eladott flottát követik, nem a hírciklust. Az [adatexportálási útmutatónk](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) kontextusba helyezi ezeket a számokat.

## A kínai elektromos járművek alkatrészeinek csak cseréjére vonatkozó szabály

A hagyományos alkatrészvásárlók legnagyobb mentális váltása a következő: sok kínai elektromos autón a három elektromos alkatrészt nem szervizelik alkatrész szinten. Ez az elektromos autóalkatrészek Kínából történő beszerzésének központi kihívása. A gyártó álláspontja az, hogy cserélje ki a szerelvényt.

Ez az álláspont az építészetből származik. A Cell-to-Pack kialakítás a sejteket ragasztóval rögzíti a szerkezetbe. Egy csomag felnyitása a szomszédos sejtek károsodásának kockázatával jár. Még egy sikeres fizikai javítás is olyan hibakódokat hagy az akkumulátorkezelő rendszerben, amelyeket csak a gyári szoftver képes törölni.

| Феста Кайда | Типичный торговый объект | Практика вращения B2B | Дополнительный класс | Bande de custos ок |
|---|---|---|---|---|
| Пакет высокого качества | Ersetzen Sie alles durch Pacote | Autorisierter Kundendienst lub autorisiertes Zentrum | Аула 9 | 8.000-től 15.000-ig американских долларов |
| Соттомодуло БМС | Ersetzen Sie alles durch Pacote | Wiederaufbereitungsmodul mit Autorisierung, Fahrgestellnummer documenté | Зменяй сень | Бассо и медио |
| Моторе-ди-Трасао | Ersetzen Sie die Motorische Verbindung | Прямой адрес Hersteller, Stufe 1 | Падрао | 3 000-től 6 000-ig американских долларов |
| Вексельрихтера | Создание единства | Прямой адрес Hersteller, Stufe 1 | Падрао | От 1 500 до 3 000 американских долларов |
| Caricatore бордо | Ersetzen Sie die Verbindung | Номер 1 с лицензией | Падрао | От 1 000 до 2 000 американских долларов |
| Контакт на Живо | Sobald the Gerät ist, ist eine Reparatur möglich | Электрический прибор для дома 2 | Падрао | От 100 до 300 американских долларов |

### Miért válik egy modulhibából egy teljes szerelvény?

A szabály pazarlónak tűnik, amíg nem látja az építkezést. A csomagba kötött sejteket nem lehet tisztán szétválasztani. A VIN-t megtanuló vezérlőmodult nem lehet egyszerűen áthelyezni egy másik autóba. A táblázatban szereplő költségsáv ezt a valóságot tükrözi: a csomag dominál, míg a kontaktor kis vásárlás.

Kezelje a mentési elektronikát egyedi, nem ellátási csatornaként. Hacsak nem tudja dokumentálni a származást, a biztonsági állapotot, a szoftver elérési útját és a helyi jogszerűséget, akkor alkatrészszámmal kapcsolatos problémát vásárol. Az egyik vásárló egy szétszerelőtől beszerzett egy "tesztelt" BMS-t. Az eredeti járműből származó hibakódokat hordozta, és nem lehetett visszaállítani. Az autó nem indult be.

## Elemek beszerzése: ENSZ 38.3 és a dokumentumok, amelyeknek valódinak kell lenniük

A lítium akkumulátorok a veszélyes árukra vonatkozó szabályok szerint mozognak. Az alapdokumentum az UN 38.3 vizsgálati jelentés, nyolc teszt T1-től T8-ig számozott. Szerezze be a teljes jelentést a cella gyártójától. A vámon nem elég az összesítő lap, rosszabb a másolt összesítő.

### Mit kérdez egy szállítmányozó a foglalás előtt

- A teljes UN 38.3 jelentés a pontos cella- és csomagmodellhez.
- A terméknek megfelelő anyagbiztonsági adatlap.
- Helyes a veszélyes árukra vonatkozó nyilatkozat és a csomagolási utasítások helyessége.
- ENSZ által jóváhagyott csomagolás megfelelő jelölésekkel.
- A megfelelő súlyú lítium szerelvényekhez minősített szállítmányozó.

A vámhatóság lefoglalt egy szállítmányt, amelynek eladója csak egy tesztösszesítést adott meg. A vevő már kifizette a gyárat. A cellák elakadtak, és a telepítés dátuma elveszett. A cellagyártótól származó teljes jelentés kevésbe kerül egy kihagyott tárolóhoz képest.

Az átfutási idő egy másik változót ad hozzá. Az egyedi csomagok általában 25-45 nappal a jóváhagyás után futnak le, 30% letéttel és 70% szállítás előtt a kisebb integrátorok körében. 2026-ban Kína visszaállította a 2%-os fogyasztási adót a lítium akkumulátorokra, és 2027 januárjában bejelentette az akkumulátorexport-visszatérítés megszüntetését. A rendelés időzítése ma már árképzési döntés, nem csak logisztikai döntés.

## A szoftver a rejtett kapu az elektromos autóalkatrészek beszerzésében

A nagyfeszültségű alkatrészt a hardver nem írja le teljesen. Sok modult VIN-re kell inicializálni, mielőtt a jármű elfogadná őket. E lépés nélkül az autó mozdulatlan maradhat még akkor is, ha az alkatrész fizikailag tökéletes.

Tegyen fel három kérdést, mielőtt elektronikus szerelvényt vásárol.

- **Diagnostics:** be tudja azonosítani a meghibásodott alkatrészt gyári szintű szoftverrel vagy dokumentált, harmadik féltől származó munkafolyamattal?
- **Üzembe helyezés:** inicializálhatja-e az eladó vagy egy engedéllyel rendelkező technikus az Ön VIN-je cseréjét az Ön országában legális módon?
- **Kompatibilitás:** a protokoll megegyezik a modellévvel, nem csak a modell neve?

### Egyezzen szoftververzió szerint, nem modellnév szerint

Egy vevő importált egy vezérlőegységet egy 2023-as modellhez, és egy ugyanolyan karosszériájú 2022-es autóba szerelte fel. Hardver egyezett. A CAN protokoll nem. Az alkatrészt az ő költségén visszaadták. A javítás az volt, hogy a forrást szoftververzió alapján, nem pedig az alvázkód alapján végezzük.

A BMS firmware a gyártó diagnosztikai eszközéhez zárolva is megérkezhet. A fizikailag ép csomag használhatatlan marad, ha nem tudja integrálni járműve CAN-kötegébe. Kérje meg az inicializálási eljárást a megrendelés előtt, és tesztelje egy egységen.

Az 540 V-tól 800 V-ig terjedő rendszereknél érdeklődjön a szigetelésfigyelésről, a kontaktorvezérlési logikáról és a funkcionális-biztonsági bizonyítékokról, mint például az ISO 6469-1. [Tömeges rendelés ellenőrzési útmutatónk](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) bemutatja, hogyan olvassa el a folyamat bizonyítékait, ha maga az alkatrész nem tudja elmondani a teljes történetet.

## Hol szerezhető be elektromos autóalkatrészek: három útvonal összehasonlítása

Nincs egyetlen jó csatorna minden EV-részhez. A helyes út attól függ, hogy az alkatrész szabályozott szerelvény vagy áru elektronikai alkatrész.

| План подружей | Лучший влач | Форталеза | Ограничник |
|---|---|---|---|
| Прямой адрес Hersteller, Stufe 1 | Моторс, Вексельрихтер, OBC | Lieferung bis zur Fertigungsebene, vor der Treppe | Компромисс на авторынке, а также автомобильный рынок |
| Autorisierter Socialdienst в Китае | Bateria Pacchetto, поставляемая OEM | Rechtsvergleich, gesetzliche Bestimmungen, Exportdokumente. | Недавнее волнение, документальный фильм еще не завершен. |
| Компоненты Piowe Sztukaterii 2 | Contatori, Rele, Kleingeräte, Elektrogeräte. | Baixo custo, Rapido Peças Pequenas számára | Гарантия на сборку |

Általában nem vásárolhat autómárkás motort. Gyakran megvásárolhatja az összeállítást az azt gyártó cégtől, miután írásban megerősítette az alkatrészszámot, a szoftver elérési útját és a jótállási határt. A megkülönböztetés a jogszerűség és a támogatottság szempontjából egyaránt fontos.

### Az ár feltérképezése előtt térképezze fel a gyártót

Kérdezze meg, melyik cég gyártja az akkumulátort, a motort és a beépített töltőt az Ön által támogatott konkrét modellhez. Egy Tier-1, például egy akkumulátor- vagy meghajtógyártó egyenértékű, nem az autóhoz tartozó szerelvényt értékesíthet. Ez egy törvényes út, amikor a dokumentáció elkészült. Az a kereskedő, aki nem tudja megnevezni a készítőt, nem útvonal, csak jelölés.

Kína beszállítói bázisa mögött nagyságrendileg áll. Az első intelligens töltést és akkumulátorcserét bemutató zóna, amely 2024 végén fejeződött be Jiangsuban, csaknem 500 négyzetkilométeren ível át, és mintegy 1300 töltőcölöpön fut, amelyek több mint 500 000 elektromos járművet szolgálnak ki. A hazai flottát kiszolgáló gyárak export minőségű alkatrészeket is kínálnak. A megfelelő partner kiválasztásához még valódi [gyári audit](https://pepveri.com/hu/resources/sourcing-considerations/supplier-verification-factory-audit/factory-capacity-audit-auto-parts/) szükséges.

## Töltési komponensek és OBC: A szabványok piaci változása

A hardver töltése egyszerűnek tűnik, amíg nem ellenőrzi a csatlakozót és a szabályokat. Előfordulhat, hogy az egyik piacon használt Wallbox ellenőrzése meghiúsul egy másik piacon olyan okok miatt, amelyeknek semmi közük az összeszerelés minőségéhez.

- Erősítse meg a csatlakozó szabványát és a bemeneti feszültséget a rendeltetési helyre.
- Kérjen EMC- és megfelelőségi tanúsítványt, ne csak CE-önnyilatkozatot.
- Ellenőrizze az IP-besorolást kültéri vagy garázsba történő telepítés esetén.
- Az OBC esetében a protokollt igazítsa a járműhöz, ne csak a teljesítményt.

Egy forgalmazó egy márkás csatornán keresztül nagyjából 850-1200 jüan közötti OBC-t hasonlított össze a gyári árajánlattal 320-480 jüan minimum 50 egységnél. A gyárban IATF 16949 volt, és be tudta állítani a házat és a CAN protokollt. Az árkülönbség valós volt, de a vevőnek is ellenőriznie kellett ezeket az állításokat. A 800 V-os platformokat és SiC eszközöket támogató helyek ma már gyakoriak a beszállítói katalógusokban. Kezelje ezeket tesztelendő állításokként, ne pedig feltételezendő funkciókként.

Ha karbon vagy kompozit alkatrészeket is vásárol ugyanahhoz a programhoz, a [kompozit gyári útmutató](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) hasonló, a bizonyítékok előtti megközelítést alkalmazza.

## Garancia és szürkepiaci kockázat az elektromos autóalkatrészek Kínából történő beszerzésében

Ez az a költség, amit a vásárlók elfelejtenek. A párhuzamosan exportált jármű gyakran kívül esik a hivatalos garancián a célpiacon. Előfordulhat, hogy az eladó ígérete nem éli túl a helyi forgalmazóval való érintkezést.

Szerezzen be írott kifejezéseket, amelyek megnevezik az alvázszámát és az országot. Ha az eladó nem tudja megadni őket, feltételezze, hogy nincs garancia. Sok importőr tartalékot épít be a leszállási költségekbe, vagy vásárol harmadik féltől származó fedezetet.

A műhely oldala is számít. Európában a szerkezeti akkumulátorcsomag-munkákhoz 3. vagy 4. szintű nagyfeszültségű tanúsítvány szükséges. Az olcsó csomag nem olcsó, ha egyetlen helyi bolt sem alkalmas arra, hogy beszerelje. Mielőtt elkötelezné magát egy modell mellett, ellenőrizze, hogy ki szereli be az alkatrészt, és mit érinthet.

Három kérdés zárja a kört.

- Az eladó garanciája megnevezi az Ön piacát és a VIN-t?
- Van az Ön országában erre a javításra szakképzett műhely?
- Mi történik, ha a modult inicializálni kell, amit az eladó nem tud biztosítani?

## A vásárló elektromos autóalkatrészeinek ellenőrző listája

Futtassa ezt a listát, mielőtt letétet utalna. Minden sor eltávolít egy adott hibát.

- Azonosítsa az alkatrészcsaládot és annak fuvarosztályát.
- Térképezze fel a tényleges gyártót az eladó mögött.
- Az akkumulátorok esetében szerezze be a teljes UN 38.3 jelentést és a DG papírokat.
- Győződjön meg arról, hogy az IATF 16949 lefedi az alkatrészt gyártó helyet.
- Ellenőrizze a szoftver inicializálási útvonalát a VIN-hez és az országhoz.
- Egyezzen meg a protokoll és a modellév, nem csak az alváz kódja.
- Kérje le írásban a garanciális feltételeket, vagy árazza fel a tartalékot.
- Foglaljon az adott rakományhoz minősített szállítmányozót.
- Az egyenleg kifizetése előtt ellenőrizze az első cikket.

Az elektromos járművek alkatrészeinél több árrés áll rendelkezésre, mint sok hagyományos kategóriában. Elveszett a részletekben: hiányzó jelentés, lezárt modul, garancia, amit senki sem vállal. A [beszerzési kockázati útmutató](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/industrial-clusters-markets/auto-parts-sourcing-risks-agent/) a problémák szélesebb körét fedi le, az [ügynökérték-útmutató](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/why-work-with-sourcing-agent/) pedig elmagyarázza, mikor térül meg a helyi segítség.

## Gyakran Ismételt Kérdések

<details>
<summary><strong>1. Importálhatok elektromos autó akkumulátorokat Kínából?</strong></summary>

Igen, de 9. osztályú veszélyes áruként szállítják. Szüksége van egy teljes UN 38.3 vizsgálati jelentésre, a veszélyes árukról szóló helyes nyilatkozatra, a megfelelő csomagolásra és egy lítium-szerelvényekre minősített szállítmányozóra. Soha ne foglaljon akkumulátorcsomagot közönséges rakományként.

</details>

<details>
<summary><strong>2. Miért nem tud egy műhely egyszerűen kicserélni egy rossz cellát egy kínai elektromos autó akkumulátorában?</strong></summary>

A legtöbb modern csomag cella-csomagolást használ szerkezeti ragasztókkal, amelyeket nehéz eltávolítani anélkül, hogy károsítaná a közeli sejteket. Még fizikai javítás után is szüksége van az OEM szoftverre a csomag újraegyensúlyozására és a BMS hibakódok törlésére, különben az autó mozdulatlan marad.

</details>

<details>
<summary><strong>3. Melyek az elektromos járművek három elektromos részei?</strong></summary>

Ezek az akkumulátor, a vontatómotor és az elektromos vezérlőegység, amely magában foglalja az invertert. Sok kínai elektromos autóban az egyik hibája azt jelenti, hogy az egész szerelvényt kicserélik, nem pedig javítják. Ez határozza meg a költségeket és a beszerzési útvonalat is.

</details>

<details>
<summary><strong>4. Mi az UN 38.3, és kinek kell azt biztosítania?</strong></summary>

Ez egy nyolc szállítási tesztből álló készlet lítium cellákhoz és akkumulátorokhoz, T1-től T8-ig számozva. Kérje a cellagyártótól a teljes jelentést, ne az eladó összefoglalóját. A vámhatóság lefoglalhatja a nélküle érkező szállítmányt.

</details>

<details>
<summary><strong>5. A Kínából származó elektromos autóalkatrészekre vonatkozik a garancia?</strong></summary>

Ne feltételezd. A párhuzamosan exportált járművek gyakran a hivatalos garancián kívül esnek a célpiacon. Szerezze be az eladó által írt feltételeket az Ön alvázszámára és országára vonatkozóan. Sok importőr garanciális tartalékot áraz, vagy harmadik féltől vásárol fedezetet.

</details>

<details>
<summary><strong>6. Beszerezhetek elektromos motorokat és invertereket közvetlenül Tier-1 beszállítóktól?</strong></summary>

Gyakran igen, funkcionálisan egyenértékű szerelvényeknél. Megrendelés előtt írásban erősítse meg az alkatrészszámot, a szoftver inicializálási útvonalát, a garanciális határt és a rendeltetési hely-piac megfelelőségét. Általában nem vásárolhat autómárkás egységet, de megvásárolhatja a gyártó szerelvényét.

</details>

<details>
<summary><strong>7. Mi az az OBC, és mit kell ellenőriznem vásárlás előtt?</strong></summary>

A beépített töltő átalakítja az AC bemenetet egyenárammá az akkumulátor számára. Ellenőrizze a bemeneti feszültséget, a névleges teljesítményt, a csatlakozó típusát és a protokoll kompatibilitását járművével. Európa és az Egyesült Államok esetében erősítse meg az Ön piacára vonatkozó EMC- és megfelelőségi tanúsítványokat.

</details>

<details>
<summary><strong>8. Hogyan ellenőrizhetem a kínai elektromos autóalkatrész-beszállítót?</strong></summary>

Térképezze fel, hogy ki gyártja az alkatrészt, ellenőrizze, hogy az IATF 16949 lefedi a gyártási helyet, és ellenőrizze a diagnosztikai és üzembe helyezési hozzáférést. Akkumulátor-összeállítások esetén működjön együtt egy engedéllyel rendelkező kínai szervizpartnerrel, aki nyomon követhető számlákat és exportdokumentumokat tud kiállítani.

</details>

<details>
<summary><strong>9. Olcsóbbak a Kínából származó elektromos autóalkatrészek, mint az eredeti gyártók?</strong></summary>

Általában, de az egységár csak egy blokk leszállási költség. Adjon hozzá veszélyes áruk fuvarozását, megfelelőségi tesztelést, garanciális tartalékot és esetleges utómunkálatokat a szoftverillesztéshez. Modellezze mindezt, mielőtt összehasonlítja az ajánlatot az OEM-árral.

</details>

## Kapcsolódó források
- [HS-osztályozás, vám- és rejtett költségek a szénszálas kompozit autóalkatrészekhez](https://pepveri.com/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/hs-code-carbon-fiber-auto-parts/) – a szabályozott rakományok dokumentumszabályzata.
- [Kínai autóalkatrész-rendelések fizetési feltételei: T/T, L/C, Letéti és kereskedelmi kockázatok](https://pepveri.com/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/payment-terms-china-auto-parts/) – T/T, L/C és letéti szerződés a kínai megrendelésekhez.
- [A Kínából importált autóalkatrészek leszállási költségének kiszámítása](https://pepveri.com/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/landed-cost-auto-parts-import/) – a szabályozott és veszélyes rakomány költsége.
- [Incoterms autóalkatrészek importálásához: EXW, FOB, CIF, DAP és DDP](https://pepveri.com/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/incoterms-for-auto-parts-import/) – veszélyes áruk és speciális áruszállítás.

- [Autóalkatrészek termékfejlesztése és testreszabása: Teljes munkafolyamat](https://pepveri.com/hu/resources/sourcing-considerations/product-development-customization/auto-parts-product-development-workflow/) – az általános út, mielőtt az alkatrész elektromos lesz.
- [Automatikus alkatrészek szerszámozása és öntőformagyártás Kínában](https://pepveri.com/hu/resources/sourcing-considerations/product-development-customization/auto-parts-tooling-mold-making-china/) – az egyedi alkatrészek tulajdonosa és átfutási ideje.
- [Hogyan ellenőrizheti a kínai autóalkatrész-beszállítókat tömeges rendelések előtt](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) – az entitásnak és a helyszíni ellenőrzéseknek továbbra is szüksége van az elektromos járművek alkatrészeire.
- [Az autóalkatrészek kínai piacokról történő beszerzésének általános kockázatai](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/industrial-clusters-markets/auto-parts-sourcing-risks-agent/) – az új importőrök szélesebb körű kockázata.
- [Miért dolgozzon egy kínai autóalkatrész-beszerzési ügynökkel](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/why-work-with-sourcing-agent/) – amikor a helyi segítség megtérül.
- [Kínai autóalkatrész-exportálási adatok és trendek: amit a vásárlóknak tudniuk kell (2026)](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) – merre tart az elektromos járművek hangereje.
- [Gyári kapacitás-ellenőrzés az autóalkatrészekhez](https://pepveri.com/hu/resources/sourcing-considerations/supplier-verification-factory-audit/factory-capacity-audit-auto-parts/) – győződjön meg arról, hogy a vonal ütemesen működik.
- [Hogyan találhatunk megbízható szénszálas kompozitgyárakat](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) – ugyanaz a bizonyíték-első megközelítés a kompozitoknál.
- [OE, OEM, VIN, eredeti és utángyártott autóalkatrészek](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/auto-parts-terms/oe-oem-vin-genuine-aftermarket-parts-difference/) – a címkéket a vásárlók még mindig összekeverik.

## Dolgozzon elektromos járművek beszerzési partnerével

Az elektromos autóalkatrészek Kínából történő beszerzése megjutalmazza azt a vásárlót, aki az ár előtt ellenőrzi a dokumentumokat és a szoftvereket. A Pepveri feltérképezi a valódi gyártót, ellenőrzi az UN 38.3 és az IATF bizonyítékait, lefoglalja a megfelelő fuvart és ellenőrzi az üzembe helyezési útvonalakat a megrendelés kiszállítása előtt. Ha elektromos alkatrészprogramot tervez, beszéljen velünk, mielőtt lefoglalja az első konténert.

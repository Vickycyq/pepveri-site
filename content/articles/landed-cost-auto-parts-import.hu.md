---
title: "A Kínából importált autóalkatrészek leszállási költségének kiszámítása"
description: "Lépésről lépésre leszállt költség képlet a Kínából származó autóalkatrészekhez: vám, 301. szakasz, MPF, HMF, közvetítői díjak, kidolgozott példák és a vevők által hiányolt rejtett költségek."
lead: "Lépésről lépésre leszállt költség képlet a Kínából származó autóalkatrészekhez: vám, 301. szakasz, MPF, HMF, közvetítői díjak, kidolgozott példák és a vevők által hiányolt rejtett költségek."
layout: "article"
category: "sourcing-considerations"
categoryTitle: "Beszerzési szempontok"
url: "/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/landed-cost-auto-parts-import/"
weight: 20
date: "2026-12-11"
draft: false
faqs:
  - q: "Mi az autóalkatrészek importálásának költsége?"
    a: "Ez egy alkatrész teljes költsége, mire megérkezik a raktárba: termék ára, fuvar, biztosítás, vám, tarifák, vámok, közvetítői díjak és helyi szállítás. A szállítói számla csak az első sor."
  - q: "Hogyan számíthatom ki az egységenkénti leszállási költséget?"
    a: "Adjon hozzá minden költségsort a szállítmányhoz, majd ossza el az egységek számával. Tartsa külön sorként a fix díjakat, például a közvetítői díjakat és az MPF-et, így láthatja, hogyan változnak a megrendelés méretével."
  - q: "A vámot FOB vagy CIF értékre számítják?"
    a: "Az Egyesült Államokban a vám alapja a tranzakciós érték, általában a külföldi kikötő FOB-értéke; a fuvarozás és a biztosítás nem szerepel. Az EU és a legtöbb WTO-értékelési ország CIF-alapot használ, így az adóköteles értékbe beletartozik a fuvar és a biztosítás is."
  - q: "Mi az MPF és a HMF?"
    a: "Az MPF az árufeldolgozási díj, a megadott érték 0,3464%-a a törvényben meghatározott minimumon és maximumon belül. A HMF a kikötőfenntartási díj, 0,125%, csak az óceáni szállításokra vonatkozik. Mindkettő az Egyesült Államok szövetségi díja."
  - q: "Hogyan befolyásolja a 301. szakasz az autóalkatrészek leszállási költségeit?"
    a: "Sok kínai eredetű autóalkatrészre a normál HTS-kulcson felül további, a 301. szakasz szerinti vámot kell fizetni. Az adó mértéke a termék besorolásától függ. Árazás előtt mindig ellenőrizze a 10 számjegyű kód aktuális értékét."
  - q: "– Milyen rejtett költségeket felejtenek el az importőrök?"
    a: "Devizaátváltási felárak, átutalási díjak, vámvizsgák, állásidő és visszatartás, terméktesztek, főszezoni felárak, távoli szállítás és a vissza nem téríthető áruk után fizetett vám."
  - q: "Miért csökken az egységenkénti kiszállási költségem, ha többet rendelek?"
    a: "Az olyan fix költségek, mint a közvetítői díjak, a kötvények és az MPF-minimum több egységre oszlanak el. A fuvar is javul a mennyiséggel. Emiatt egy kis próbarendelés darabonként drágának tűnhet."
  - q: "– Kell-e vámügynök ennek kiszámításához?"
    a: "A halmozott tarifákkal rendelkező vagy az informális belépési küszöb feletti értékű küldeményért egy engedéllyel rendelkező bróker megéri a díjat. Ők is megerősíthetik a HTS-kódot és az aktuális árfolyamot."
  - q: "– Mi a leggyakrabban előforduló landing cost hiba?"
    a: "Ha a szállító számlán szereplő árát használja az áruk költségeként. Egy alkatrész árazása a vám, a díjak és a szállítás hozzáadása előtt az egészséges árrést veszteséggé változtathatja anélkül, hogy az értékesítési adatokban figyelmeztetés lenne."
---

Egy forgalmazó egy fékbetétet 5,00 dollárra árazott egy sanghaji gyárból, és a kiskereskedelmi árrését e szám köré állította be. Hat hónappal később azt találta, hogy az alkatrész valójában 7,45 dollár volt. A vám, a kínai vám, a díjak és a teherszállítás 49%-kal nőtt. Minden eladás kisebb volt, mint amilyennek látszott. Árképzési modellt épített a számlára, és mindent figyelmen kívül hagyott, ami utána következett.

Ez az útmutató soronként bemutatja, hogyan számítható ki a Kínából importált autóalkatrészek szállítási költsége. A képlet nem bonyolult. A fegyelem minden sor összegyűjtése és a változók frissítése. Az Incoterms dönti el, hogy ki fizeti az egyes számlákat; ez az útmutató bemutatja, hogyan lehet ezeket összesíteni. Ha először a kifejezésenkénti összehasonlítást szeretné elvégezni, olvassa el [Incoterms útmutatónkat](https://pepveri.com/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/incoterms-for-auto-parts-import/).

## Miért nem az Ön költsége a szállítói árajánlat?

A gyári ár a leszállási költség első sora, nem a teljes. Mire egy alkatrész megérkezik a raktárba, számos egyéb számlát is kifizettek: fuvar, biztosítás, vám, tarifák, szövetségi díjak, bróker, kikötő és teherautó.

A különbség nagyobb, mint amire a legtöbb új importőr számít. Egy publikált példa 1000 egységre 20 dolláros számlaáron 24,42 dollár egységenként egy nem kínai beszállítótól, ami körülbelül 22%-kal a matrica felett van. Ugyanezt az árut Kínából szerezze be a 301. szakasz szerinti vámtarifával, és a végösszeg nagyjából 29,42 dollárra emelkedett, ami 47%-os felár.

Három ok miatt ez fontosabb az autóalkatrészek esetében.

- A HS-kódok szerint az alkatrészek jelentős különbségeket mutatnak, gyakran több százalékponttal.
- A Kínából származó árukra az alapkamat mellett a 301. szakasz szerinti extra tarifa is vonatkozhat.
- Az autóalkatrészek terjedelmesek, így a fuvar- és kikötői díjak valódi pénzt adnak egységenként.

Az a vevő, aki leárazza a számlát, nem egyszerűen kevesebbet keres. Veszteséggel ad el, és csak a negyedév zárásakor látja.

### Az árképzési modellben szereplő szám

Minden árdöntés alapjául használja az egységenkénti földköltséget. Szorozza meg a céltartalékkal, majd adja hozzá a piaci díjakat és a megtérülési tartalékot. Egy 5,00 USD-s számlával és 7,45 USD-s szállítási költséggel rendelkező termék nem képes ugyanazt a kiskereskedelmi árat viselni, mint egy valóban 5,00 USD-ba kerülő termék. A rés nem marginális választás. Ez egy aritmetika, amelyet meg kell tennie, mielőtt a lista életbe lép.

Ennek egyszeri helyesbítése megváltoztatja a forrásszerzés módját. Elkezdi összehasonlítani a beszállítókat a leszállási költségekkel, nem pedig a FOB-árral, és egy olcsó gyár egy magas tarifakóddal nem tűnik olcsónak.

## A Landed Cost Formula, sorról sorra

A munkaképlet egy összeg. Írd le egyszer, és használd minden megrendelésnél.

**Szállítási költség = termékköltség + fuvar + biztosítás + vám + különleges tarifák + szövetségi díjak + kikötői díjak + kötvény + közvetítői díjak + helyi szállítás**

| Складник | Цича Эло Кобра | Набери базу | квадо атерриза |
|---|---|---|---|
| Специализированные продукты | Анбиетера | Валоре ди Фатто | Prima della tua spedizione |
| Фрота Интернационале | Транспортная смазка Транспорт | На портелли, CBM lub кг | Keine Reservierung oder Freiheit |
| Служба безопасности дель аддебито | Регулятор | 0,3–0,5 % рифиути | Я это делаю |
| База Дебер | Автострада Адуанера | Tasa HTS × Tapferkeit imponível | Все антипасто |
| Абшнита 301 | Автострада Адуанера | Tasa × Tapferkeit imponível | Все антипасто |
| МПФ и ХМФ | Автострада Адуанера | Процент Wartości Aggiunto | Все антипасто |
| Порту и манипуляция | Терминал и агент | Фиссо на запросение | Легада |
| Бом и Корредор | Кораджо-люб Фиданцато | Da qui aus oder jährlich | Все антипасто |
| Локальный Энтреги | Транспортный | На запрос | Selon l'autorizzazione |

### Kormányzati díjak a piaci árakkal szemben

Két csoport eltérően viselkedik. A vámot, az MPF-et és a HMF-et szabály határozza meg. Megnézheti őket. A fuvarozási, közvetítői díjak és a fuvarozási díjak szerepelnek. A kereslet, az üzemanyag és az évszak függvényében mozognak. Tartsa őket külön oszlopokban a munkalapon, hogy megtudja, melyik szám változott, amikor az összeg mozog.

Az egyik hasznos fegyelem minden fuvarárajánlat dátumozása. A Freightos 2026 februárjában Ázsia és az Egyesült Államok nyugati partja közötti óceáni árakat 1916 dollár körüli konténerenként, a keleti partot pedig 3457 dollár körüli áron jelentette 2026 februárjában. Egy másik hónapból származó árajánlat nem aktuális bemenet.

### Miért van szükség a Kínából importált autóalkatrészek leszállási költségére egy élő lapra

A tarifák, a fuvardíjak és az árfolyamok mind mozognak. Egy januárban pontos lap márciusra hibás lehet. Tekintse át a vám- és tarifasorokat, amikor egy kormány értesítése módosítja a tarifát, és frissítse a fuvart legalább negyedévente egyszer. A régi bemenetekkel rendelkező modell precíznek tűnik, és rosszabb, mint a modell nélkül.

## 1. lépés: Kezdje a megfelelő szolgálati bázissal

Mielőtt bármit megszorozna, döntse el, melyik számra vonatkozik a vám. Ez az a lépés, amiben a vásárlók leggyakrabban tévednek, és ez változik a piacok között.

Az Egyesült Államokban az importált árukat a tranzakciós érték alapján értékelik, amely az Ön által ténylegesen fizetett ár. A nemzetközi fuvarozás és a biztosítás kizárt. A vám ténylegesen a külföldi kikötőben érvényes FOB érték alapján kerül kiszámításra.

Az Európai Unió és a legtöbb WTO értékelési szabályait követő ország CIF-alapot használ. Ott az adóköteles érték magában foglalja az árut, valamint a fuvart és a biztosítást a határig. Ugyanazon szállítmánynak két piacon eltérő adóalapja lehet.

### Miért változtatja meg az alap a számot

Egy 10 000 dolláros rendelés 1 200 dolláros fuvarral illusztrálja a lényeget. 5%-os kulcs mellett az USA 10 000 dolláros vámszámítása 500 dollárt ad. 11 200 dolláros CIF alapon ugyanez az 5% 560 dollárt ad. A plusz 60 dollárnak semmi köze a termékhez. Ez abból adódik, hogy a piac hogyan határozza meg az értéket.

A tranzakció értéke független felek közötti eladást is feltételez. Ha egy leányvállalattól vásárol, a vámhatóság elutasíthatja a bejelentett értéket, és más módszert alkalmazhat. A [beszállítói ellenőrzési útmutató](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) elmagyarázza, hogyan ellenőrizhető, hogy valójában ki kinek ad el.

### Megjegyzés a kapcsolt felekről

Ha a szállítója és a vásárló cége osztoznak a tulajdonjogon, értesítse brókerét. A vámhatóság megvizsgálja, hogy a kapcsolat befolyásolta-e az árat. Előfordulhat, hogy a bejelentett értéket hasonló értékesítésekkel vagy költségfelhalmozással kell alátámasztania. Ez nem változtatja meg a leszállási költség képletét, de megváltoztathatja azt az értéket, amelyre a vám vonatkozik.

## 2. lépés: Adja hozzá a fuvarozást és a biztosítást

A fuvar az, amit az áru mozgatásáért fizet. A biztosítás védi értéküket útközben.

Kérjen árajánlatot, amely megfelel a valós szállítmánynak. A konténernél kisebb rakomány árát térfogat alapján, gyakran köbméterenként határozzák meg. A tele konténer átalánydíjas plusz felárak. A légi fuvarozás díja felszámítható tömeg szerint történik, amely a tényleges és térfogati tömeg közül a nagyobb.

A biztosítás költsége általában a bejelentett érték 0,3-0,5%-a. Egy 25 000 dolláros küldemény 75 és 125 dollár között lehet. Ez kicsi egy nem biztosított konténer elvesztése mellett.

Egy első vásárló összehasonlított két szállítmányozót, és az olcsóbb tengeri árajánlatot választotta. Nem tartalmazza a célállomás díjait, amelyek később külön 450 dolláros számlaként jelentek meg. A teherszállító vonal 450 dollárral jobban nézett ki az érkezésig. Az összehasonlítás előtt kérdezze meg, hogy az árajánlat tartalmazza-e a származási díjakat, a célállomás díjait és a pótdíjakat.

## 3. lépés: Számítsa ki az autóalkatrészek terhelését

Az ügyelet az alkatrészének HS besorolásával kezdődik. A Harmonizált Rendszer hatjegyű kódokat használ nemzetközi szinten, és helyileg további számjegyeket ad hozzá. Az Egyesült Államokban a 10 számjegyű HTS alcím határozza meg az árfolyamot.

### Alapkamat plusz kínai vámok

Egy kínai eredetű alkatrész esetében a vámsor kétrétegű lehet. Az első a normál HTS-árfolyam. A második a 301. szakasz szerinti további kötelezettség, amely erre a kódexre vonatkozik. Ezek a verem; nem helyettesítik egymást.

Az árak és a listák többször változtak. A cikkben szereplő bármely alakzatot tekintse tervezési példaként, ne idézetként. Az ár beállítása előtt erősítse meg a pontos 10 számjegyű kód aktuális árfolyamát a CBP-vel vagy egy engedéllyel rendelkező brókerrel.

Az osztályozási hibák költségesek. Egy számjegyű hiba kétszámjegyűvel eltolhatja az arányt, és büntetést vonhat maga után. Ha egy alkatrész ésszerűen két kód alá tartozhat, kérjen kötelező érvényű határozatot. Az [Kínai autóalkatrész-exportálási adatok és trendek 2026](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) bemutatja, hogyan definiálják a kategóriákat a kereskedelmi statisztikákban, ami segít a kérdés megfogalmazásában.

### A hibamargó látható legyen

A leszállási költségek egyetlen centire sem pontosak. A fuvarmozgások, a brókerek másként áraznak, és a vámhatóság átértékelheti a szállítmányt. Adjon hozzá egy néhány százalékos kontingencia sort a modellhez, és kövesse nyomon az eltérést a bejegyzés bezárásakor. Ha a becslése folyamatosan alacsony, a rés jelzi, hogy melyik bemenetet becsüli alá. Idővel ez a visszacsatolási hurok gyorsabbá és megbízhatóbbá teszi a Kínából importált autóalkatrészek leszállási költségeinek kiszámítását.

## 4. lépés: Adja hozzá azokat a díjakat, amelyeket nem tud elkerülni

A vámdíjak egyedileg alacsonyak és tartósak. Minden bejegyzés hordozza őket.

- **MPF**, az árufeldolgozási díj: a beírt érték 0,3464%-a, a törvény által előírt padló- és plafonértékkel. A közzétett 2026-os tervezési adatok hivatalos bejegyzésenként 32 és 615 dollár között mozognak.
- **HMF**, a kikötőfenntartási díj: a rakomány értékének 0,125%-a, csak óceáni szállítmányok esetén.
- **ISF fileing**: biztonsági bejelentés óceáni rakományról, gyakran 25 és 50 dollár között.
- **Customs broker**: nagyjából 75-250 dollár normál belépőért.
- **Vámkötvény**: egyszeri kötvény egy szállítmányra vagy egy folyamatos, évi 400 és 600 dollár közötti kötvény.
- **Drayage és helyi szállítás**: kikötőből raktárba szállítás, plusz alváz és lehetséges tárolás.

### Miért büntetik a fix díjak a kis megrendeléseket?

Az MPF-nek van minimuma. Egy brókernek van minimuma. A kötés attól függetlenül létezik, hogy a tartály tele vagy majdnem üres. Kis légi szállítmányokon ezek a fix díjak néhány egységre oszlanak, és uralják az egységenkénti költségeket.

Egy 50 speciális kiegészítőből álló kis rendelés minimális MPF-et és 175 USD közvetítői díjat tartalmazott. Ez a két sor önmagában több dollárt adott minden egységhez. Ugyanezek a díjak egy 2000 darabos konténernél alig regisztrálnak. Ez az oka annak, hogy az első próbarendelés darabonként mindig rosszabbul néz ki, mint egy gyártási sorozat.

## 1. működő példa: 2000 fékbetét az LCL-től

A számok egyértelművé teszik a módszert. Íme egy közzétett példa kerek számokkal: 2000 egység 5,00 USD FOB-ért Sanghajban, konténeres rakománynál kevesebbet szállítottak. A vám 3,4% alap plusz 7,5% 301. szakasz, mindkettő a 10 000 dolláros vámértékre vonatkozik.

| Линия командосов | Ном | Едностка Делл |
|---|---|---|
| Продотто, ФОБ | 10 000,00 американских долларов | 5,00 американских долларов |
| Fletas und Recargas Marítimas LCL | 2.400,00 американских долларов | 1,20 американских доллара |
| Годовая скидка 3,4 % | 340,00 американских долларов | 0,17 американского доллара |
| Программа nauczania 301 del 7,5% | 750,00 американских долларов | 0,38 американского доллара |
| МПФ делло 0,3464 % | 34,64 американских доллара | 0,02 американского доллара |
| Алло ГМФ 0,125 % | 12,50 американских долларов | 0,01 американского доллара |
| Служба безопасности дель аддебито | 120,00 американских долларов | 0,06 американского доллара |
| Ликвидация, ISF és получение бонуса | 550,00 американских долларов | 0,27 американского доллара |
| Транспорт и работа | 700,00 американских долларов | 0,35 американского доллара |
| **Przejdź do kein Ziel** | **14 907,14 $** | **7,45$** |

Egy 5,00 dolláros vételnek látszó alkatrész 7,45 dolláron landol, ami körülbelül 49%-kal a számla felett van. Árazza 5,00 USD-ra, és a teljes hiányt feladja. Figyeljük meg, hogy a fuvar a teljes ár 16%-a, a vám plusz a kínai tarifa pedig további 7%. Egyik sem látható a szállítói árajánlatban.

## 2. működő példa: Kis légi szállítmány

Most csökkentse a sorrendet. Ötven, egyenként 80 dolláros speciális tartozék 4000 dolláros számlát állít ki. A légi szállítás kilónként 6 dollárért 75 kilogrammon 450 dollárba kerül. A biztosítás egységenként 0,50 dollár. Az alapilleték 4,5%, vagyis egységenként 3,60 USD. Az MPF minimum vonatkozik, és a bróker 175 dollárt számít fel. A helyi szállítás 250 dollárt ad hozzá.

A leszállási költség körülbelül 102,23 dollár egységenként, szemben a 80 dolláros termékárral. A százalékok hasonlóak a tengeri példához, de a fix díjak jobban fájnak. Az MPF minimum és a közvetítői díj mindössze 50 egységen landol. Modellezze meg saját rendelési méretét, ne másolja le valaki más egységszámát.

A veszélyes áruk kezelését igénylő áruk esetében adjon hozzá speciális fuvart. Az [Elektromos autóalkatrészek útmutatója](https://pepveri.com/hu/resources/sourcing-considerations/category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china/) ezekre a szállítmányokra vonatkozik.

## A rejtett költségek, amelyek letörik a haszonkulcsot

A képlet lefedi a szabványos vonalakat. Számos egyéb költség később jelenik meg, és könnyen elhagyható.

| Кусто окультизм | Ранго Типико | Quand le überrascht bist |
|---|---|---|
| Розмова о мояда | 1–3 % номинальной ставки в тон | Илошь на Строе с юанями |
| Банковская или кредитная карта | 25-től 50 американских долларов, 1-től 3%-ig | Аль Пагар |
| Prüfung et zusätzliche Ausrüstung. | Этикета от 100 до 300 американских долларов | Когда послание закончилось |
| Проверенная продукция и сертификация. | От 500 до 5 000 долларов, американский SKU pro | Влач импорт |
| Laden Sie es vorübergehend auf | 20-40% от сыра козедура | что делать |
| Entrega dans les Zones éloignées | Этикета от 200 до 800 американских долларов | Когда ты находишься в интерьере |
| Imposto sobre as devoluções | Totalment pago, pas reembolsado | Lorsque nous vous proposons Kunden Produkte abgeben |

A Long Beach-en egy dokumentáció kibocsátása miatt tartott konténer napi 275 dollárba került egy importőrnek négy napon keresztül. Ez 1100 dollár volt egy 6000 dolláros szállítmányon, a pénzt, amit soha nem modellezett. Egy másik megrendelés háromnapos visszatartása egységenként 3 dollárt növelt.

A visszatérések külön figyelmet érdemelnek. A behozatali vámot nem térítik vissza, ha a vásárló visszaküldi az alkatrészt. 15%-os megtérülési arány mellett ez a holtterhelés minden eladott egység valódi költségévé válik. Hajtsa be az árába.

### Újra felhasználható lap elkészítése

Hozzon létre oszlopokat a szállítói cikkszámhoz, egységárhoz, mennyiséghez, HTS-kódhoz, vámtarifához, fuvarhoz, biztosításhoz, vámhoz, MPF-hez, HMF-hez, brókerhez, szállításhoz és egységenkénti végösszeghez. Adjon hozzá egy dátum oszlopot minden jegyzett árfolyamhoz. A végén szorozza meg az egységenkénti végösszeget a mennyiséggel, és ellenőrizze a szállítmányozó számlájával és a beviteli összesítéssel. Ha a két szám nem egyezik, keresse meg a rést, mielőtt meghatározza az árat.

## Gyakran Ismételt Kérdések

<details>
<summary><strong>1. Mennyi az autóalkatrész-importálási költség?</strong></summary>

Ez egy alkatrész teljes költsége, mire megérkezik a raktárba: termék ára, fuvar, biztosítás, vám, tarifák, vámok, közvetítői díjak és helyi szállítás. A szállítói számla csak az első sor.

</details>

<details>
<summary><strong>2. Hogyan számíthatom ki az egységenkénti kiszállási költséget?</strong></summary>

Adjon hozzá minden költségsort a szállítmányhoz, majd ossza el az egységek számával. Tartsa a rögzített díjakat, például a közvetítői díjakat és az MPF-et külön sorokban, így láthatja, hogyan változnak a megrendelés méretével.

</details>

<details>
<summary><strong>3. A vámot FOB vagy CIF értékre számítják?</strong></summary>

Az Egyesült Államokban a vám alapja a tranzakció értéke, általában a külföldi kikötőben érvényes FOB érték; fuvarozás és biztosítás kizárva. Az EU és a legtöbb WTO-értékelési ország CIF-alapot használ, így az adóköteles érték magában foglalja a fuvarozást és a biztosítást.

</details>

<details>
<summary><strong>4. Mi az MPF és HMF?</strong></summary>

Az MPF az árufeldolgozási díj, a megadott érték 0,3464%-a a törvényi minimumon és maximumon belül. A HMF a kikötőfenntartási díj, amely 0,125%, csak az óceáni szállításokra vonatkozik. Mindkettő amerikai szövetségi díj.

</details>

<details>
<summary><strong>5. Hogyan befolyásolja a 301. szakasz az autóalkatrészek leszállási költségeit?</strong></summary>

Sok kínai eredetű autóalkatrészre a normál HTS-kulcson felül további, a 301. szakasz szerinti vámot kell fizetni. Az ár a termék besorolásától függ. Az árazás előtt mindig ellenőrizze a 10 jegyű kód aktuális értékét.

</details>

<details>
<summary><strong>6. Milyen rejtett költségeket felejtenek el az importőrök?</strong></summary>

Valutakonverziós felárak, átutalási díjak, vámvizsgák, állásidő és visszatartás, terméktesztelés, főszezoni felárak, távoli szállítás és illeték a vissza nem téríthető áruk után.

</details>

<details>
<summary><strong>7. Miért csökken az egységenkénti kiszállási költségem, ha többet rendelek?</strong></summary>

Az olyan fix költségek, mint a brókerdíjak, a kötvények és az MPF-minimum, több egység között oszlanak meg. Az áruszállítás is javul a mennyiséggel. Ez az oka annak, hogy egy kis próbarendelés darabonként drágának tűnhet.

</details>

<details>
<summary><strong>8. Kell-e vámügynök ennek kiszámításához?</strong></summary>

A halmozott tarifákkal rendelkező vagy az informális belépési küszöbértéket meghaladó értékű küldemények esetén egy engedéllyel rendelkező közvetítő megéri a díjat. Megerősíthetik a HTS-kódot és az aktuális árfolyamot is.

</details>

<details>
<summary><strong>9. Mi a leggyakoribb hiba a kiszállási költségekkel kapcsolatban?</strong></summary>

A szállító számlán szereplő árának felhasználása áruköltségként. Egy alkatrész árazása a vámok, díjak és a szállítás hozzáadása előtt az egészséges árrést veszteséggé változtathatja, anélkül, hogy az értékesítési adatokban figyelmeztetne.

</details>

## Kapcsolódó források
- [HS-osztályozás, vám- és rejtett költségek szénszálas kompozit autóalkatrészekhez](https://pepveri.com/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/hs-code-carbon-fiber-auto-parts/) – az osztályozás utáni költséglap.
- [Kínai autóalkatrész-rendelések fizetési feltételei: T/T, L/C, Letéti és kereskedelmi kockázatok](https://pepveri.com/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/payment-terms-china-auto-parts/) – a teljes költség fizetés után.

- [Incoterms autóalkatrészek importálásához: EXW, FOB, CIF, DAP és DDP](https://pepveri.com/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/incoterms-for-auto-parts-import/) – ez a kifejezés hozzárendeli az egyes költségsorokat.
- [Elektromos autóalkatrészek beszerzése Kínából: megfelelőség, szállítás és felszerelés](https://pepveri.com/hu/resources/sourcing-considerations/category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china/) – a szabályozott rakomány többletköltsége.
- [Kínai autóalkatrész-exportálási adatok és trendek: amit a vásárlóknak tudniuk kell (2026)](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-export-data-trends/) – kategóriák és osztályozási környezet.
- [A kínai autóalkatrész-beszállítók ellenőrzése tömeges rendelések előtt](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/verify-auto-parts-suppliers-bulk-orders/) – az érték nyilatkozata előtt ellenőrizze, hogy ki kinek ad el.
- [Miért dolgozzon egy kínai autóalkatrész-beszerzési ügynökkel](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/why-work-with-sourcing-agent/) – amikor a helyi segítség megtérül.
- [Gyakori kockázatok az autóalkatrészek kínai piacokról történő beszerzésével kapcsolatban](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/industrial-clusters-markets/auto-parts-sourcing-risks-agent/) – egyéb költségek, amelyek az árajánlat után jelennek meg.
- [Kína autóalkatrész-beszerzési csatornáinak összehasonlítása](https://pepveri.com/hu/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/china-auto-parts-sourcing-channels/) – hogyan alakítják ki az egyes csatornák az árat.
- [Autoalkatrészek termékfejlesztési és testreszabási munkafolyamata](https://pepveri.com/hu/resources/sourcing-considerations/product-development-customization/auto-parts-product-development-workflow/) – az első szállítás előtti költségek.
- [Autóalkatrészek szállítása Kínából: Fuvarozási lehetőségek importőrök számára](https://pepveri.com/hu/resources/sourcing-considerations/incoterms-landed-cost-payment/shipping-auto-parts-from-china/) – hogyan állítja be a mód és a számlázási alap a fuvarvonalat.

## Dolgozzon beszerzési partnerrel

A leszállási költségek kiszámítása nem nehéz. Minden bemenet helyes gyűjtése helyismeretet és aktuális adatokat igényel. Pepveri ellenőrzi a HS besorolást, az aktuális vám- és tarifarétegeket, a fuvarozási kört és a vámkezelés után érkező díjakat. Ha autóalkatrészeket importál Kínából, beszéljen velünk, mielőtt beszállítói árajánlatból árat állít be.

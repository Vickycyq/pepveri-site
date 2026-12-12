---
title: "Hiilikuituauton osien tuotekehityksen työnkulku: 3D-skannaus, muotti, kokoonpano, kovetus"
description: "Seuraa mukautettuja hiilikuituauton osia 3D-skannauksesta CAD-skannaukseen, muottiin, layupiin, autoklaavikovetukseen ja trimmaamiseen. Opi, mitä todisteita on tarkistettava kussakin vaiheessa."
lead: "Seuraa mukautettuja hiilikuituauton osia 3D-skannauksesta CAD-skannaukseen, muottiin, layupiin, autoklaavikovetukseen ja trimmaamiseen. Opi, mitä todisteita on tarkistettava kussakin vaiheessa."
layout: "article"
category: "sourcing-considerations"
categoryTitle: "Hankintanäkökohdat"
url: "/fi/resources/sourcing-considerations/product-development-customization/carbon-fiber-auto-parts-product-development-workflow/"
weight: 30
date: "2026-12-11"
draft: false
faqs:
  - q: "Mikä on mukautetun hiilikuituisen auton osan kehittämisen työnkulku?"
    a: "Se alkaa todellisen ajoneuvon 3D-skannauksesta, skannauksesta CAD-käänteissuunnitteluun, työstömuotin ja tuotantomuotin, prepreg-leikkauksen ja -asettelun, tyhjiöpussituksen ja autoklaavikovettamisen, sitten CNC-leikkauksen, viimeistelyn ja tarkastuksen. Jokainen vaihe tuottaa todisteita, jotka voit tarkistaa ennen seuraavan alkamista."
  - q: "Miksi hiilikuituosat alkavat 3D-skannauksella?"
    a: "Koska auton korilinjaa noudattavaa osaa ei voida suunnitella valokuvista tai toisen merkin näytteestä. Laserskannaus tallentaa todellisen pinnan poistamatta tai poraamatta mitään. Ulkoasennustöissä skannaustarkkuus on yleensä noin 0,1-0,5 mm."
  - q: "Mitä eroa on työmuotilla ja tuotantomuotilla?"
    a: "Työmuotti on master, koneistettu hyväksytystä CAD:sta ja viimeistelty käsin. Tuotantomuotti on valmistettu siitä mestarista, usein hiilikuidusta tai alumiinista, ja se todella muodostaa osat. Kaikki työmuotin pinnassa olevat virheet kopioidaan tuotantomuottiin ja sitten kaikkiin sen valmistamiin osiin."
  - q: "Mikä on ply-kirja ja miksi minun pitäisi pyytää sellaista?"
    a: "Kerroskirja on asetteluohje. Siinä luetellaan jokaisen kerroksen materiaali, kuidun suunta ja sijainti pinossa. Kuitusuunta on se, mistä lujuus tulee, joten kaksi saman näköistä osaa voivat käyttäytyä hyvin eri tavalla, jos kerrokset on asetettu väärässä järjestyksessä. Pyydä nähdäksesi kerroskirja omalta osaltasi."
  - q: "Mitä tapahtuu autoklaavikovetuksen aikana?"
    a: "Pakattu osa suljetaan tyhjiössä ja sijoitetaan autoklaaviin, tyypillisesti noin 120°C ja 6 bar prepregissä. Lämpö ja paine sitovat kerrokset, poistavat tyhjiöt ja asettavat lopullisen muodon ja ominaisuudet. Tyypillinen sykli tallennetaan ja toimitetaan osien mukana."
  - q: "Onko uunikovetus sama kuin autoklaavikäsittely?"
    a: "Ei. Autoklaavissa käytetään sekä painetta että lämpöä, mikä lujittaa laminaattia ja vähentää tyhjiöitä. Uunikovetus pelkällä tyhjiöllä on halvempaa ja sopii hyvin kosmeettisiin tai vähäkuormitettaviin osiin, mutta se ei saavuta samaa kuitutilavuutta tai huokospitoisuutta. Sovita prosessi osan työhön."
  - q: "Kuinka tarkka on hiilikuituosan skannaus CAD:iin?"
    a: "Se riippuu skannerista, osan koosta ja pinnasta sekä käyttötarkoituksesta. Noin 0,1 mm:n kädessä pidettävä skannaus on yleistä jälkimarkkinoiden ulkotöissä; käänteinen suunnittelu vaatii usein 0,05–0,1 mm. Merkittävä luku on poikkeama ominaisuuksissa, joiden on sopia, jotka näkyvät poikkeamakartalla, ei otsikon skannerin spesifikaatiot."
  - q: "Kuinka kauan räätälöityjen hiilikuituosien kehittäminen kestää?"
    a: "Yksinkertainen kosmeettinen pala voi liikkua muutamassa viikossa. Uuden toimivan muotin, useita layout-kokeita ja tallennettua kovettumisjaksoa vaativa osa kestää yleensä kauemmin. Työstö on suurin yksittäinen aikalohko. Pyydä vaiheittainen aikataulu ja näytepäivämäärä jokaisessa portissa."
  - q: "Kuinka voin tarkistaa valmiin hiilikuituosan laadun?"
    a: "Tarkista mitat hyväksytyn CAD:n mukaan, paino kohteeseen, pinnan viimeistely sovitun standardin mukaan ja sopivuus varsinaiseen ajoneuvoon. Pyydä rakenteellisten osien kovettumistiedot ja osa- tai kuponkitesti. Pelkkä visuaalinen kudonta kertoo hyvin vähän alla olevasta laminaatista."
---

Puskuria vasten olevaa jakajaa ei koskaan piirretä valokuvasta. Tehdas skannaa oikean auton ja lukee pinnan suoraan. Siitä skannauksesta tulee malli, mallista tulee muotti ja muotti muokkaa jokaista seuraavaa osaa. Tämä on hiilikuituauton osien tuotekehityksen työnkulku, ja ensimmäisessä vaiheessa tehty virhe kulkee aina valmiiseen kappaleeseen asti.

Useimmat ostajat näkevät vain kiiltävän osan lopussa ja vertaavat kudosta ja hintaa. Todelliset ohjauspisteet istuvat aikaisemmin, portaissa, joita he eivät koskaan näe. Tämä opas käy läpi jokaisen vaiheen ja näyttää, mitä todisteita sinun tulee pyytää ennen kuin maksat seuraavasta.

## Miksi hiilikuitu seuraa eri polkua kuin muovi tai metalli

Tämän oppaan työnkulku ei ole ruiskuvalun muunnelma. Se on erilainen järjestys, koska materiaali käyttäytyy eri tavalla. Muovista kone tekee muodon sekunneissa. Komposiiteissa layup rakentaa lujuutta ja kovetus luo samalla muodon. Et voi tarkastaa valmiita muovattua osaa ja olettaa, että prosessi oli oikea.

Kolme eroa ohjaa kaiken alavirtaan.

- **Kuidun suunta on lujuus.** Sama kangas, joka on asetettu eri kulmaan, antaa eri osan.
- **Muoti on pinta.** Muotin virhe ilmenee jokaisessa siitä tulevassa palassa.
- **Cure asettaa ominaisuudet.** Lämpö, ​​paine ja aika määräävät laminaatin, jonka todella hankit.

| 헤나리 | 라야난・페랑간 | 안다・다팟트・메라크칸・하르・이니. |
|---|---|---|
| 이 형식 | 안다 비사 메라크칸냐 | あなたのとを思いしてしだしい. |
| 엔데드 | 마사라・케세하탄 | Geben Sie는 Faser 및 Sie aus와 Sie Kappen을 포함합니다. |
| 판두안 비스니스 | 카미 아칸 멘기림칸냐 케파다 안다 | 안다・다팟트・메라크칸냐. |
| 비스니스 | 비스니스 | Jika tidak, silakan masuk ke Prozessregister. |

Eräs ostaja kysyi kerran, miksi hiilikupu maksoi viisi kertaa muovinen ja näytti samalta hyllyssä. Vastaus oli portaissa, ei hyllyssä. Työstö viimeisteltiin käsin ja paraneminen kirjattiin. [Prepreg vs wet layup -oppaamme](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/auto-parts-terms/carbon-fiber-auto-parts-prepreg-wet-layup-dry-carbon/) selittää materiaalin taustan.

## Vaihe 1 – 3D-skannaus alkaa oikeasta autosta, ei valokuvasta

Sovitusosan on seurattava vartaloa, jolla se istuu. Valokuvat vääristävät. Toisen tuotemerkin näyte sisältää kyseisen merkin toleranssit. Hiilikuituauton osien tuotekehitystyönkulussa laserskannaus kaappaa todellisen pinnan avaamatta pulttia, poraamatta tai koskematta autoon.

Käyttäjä siirtää skanneria paneelin poikki ja ohjelmisto ompelee pisteet malliksi. Suuressa paneelissa volyymitarkkuus on tärkeämpää kuin otsikon numero. Virhe kasvaa skannauskoon mukaan, joten skanneri, jonka hinta on 0,020 mm plus 0,040 mm per metri, käyttäytyy hyvin eri tavalla kahden metrin konepellillä kuin pienessä kiinnikkeessä.

### Millä tarkkuudella on väliä asennusosalle

Enemmän tarkkuutta ei aina ole parempi. Yhdistä numero työhön.

- Ulkopuolen muotoilu ja vartalosarjat: suunnilleen **0,1 - 0,5 mm** on normaali työskentelyalue.
- Osan käänteinen suunnittelu, jossa on todellisia ominaisuuksia: **0,05 - 0,1 mm**.
- Mittatarkastus ja työkalut: **0,01 - 0,05 mm**.

Kiiltävät tai tummat pinnat tarvitsevat mattapinnan ennen skannausta. Tämä pinnoite lisää paksuutta tuuman tuhannesosissa mitattuna. Löysällä tyylillä se on melua. Tiukalla toleranssilla se ei ole. Kysy, onko tehdas skannattu paljaalle vai pinnoitetulle, ja mitä he tekivät asialle.

Skanneri ja koordinaattimittauskone tekevät erilaisia ​​töitä. Skanneri paljastaa vääntymisen ja palautumisen koko pinnalta. CMM sertifioi muutamat tiukat toleranssiominaisuudet. Eräässä auton ovitutkimuksessa CMM tarvitsi neljä tuntia mittausta ja päivien ohjelmointia 400 ominaisuuteen; skanneri kesti kolmekymmentä minuuttia. Parhaassa asennuksessa käytettiin molempia: skannaa ensin ja sitten mittaa kriittiset pisteet.

## Vaihe 2 – Skannaa CAD:iin muuttaa pisteistä mallin, jonka voit valmistaa

Skannaus on pistepilvi. Se ei ole CAD-tiedosto, josta muottivalmistaja voi leikata terästä. Jonkun on muutettava pinta käyttökelpoiseksi geometriaksi, ja se vaihe ratkaisee kuinka osa valmistetaan.

Mallintaja rakentaa pisteiden päälle pinnan, sitten kiinteän aineen, jossa on seinämän paksuus, kiinnityskohdat ja reunat. Tulosteen tulee olla muodossa, jonka tehdas voi avata, kuten STEP tai IGES. Täällä päätetään luonnosta, purkamisesta ja työkaluista. Muoto, joka näyttää hyvältä autossa, mutta ei voi irrota muotista, on huono malli.

### Poikkeamakartta kertoo totuuden

Pyydä poikkeamakartta. Se näyttää, missä uusi CAD eroaa skannauksesta, yleensä värillisesti. Se on rehellinen ennätys siitä, mitä mallintaja muutti.

Kunnostaja lähetti kuluneen kojelaudan kopioitavaksi. Skanneri toimi noin 0,1 mm, mutta vanha muovi oli painunut 1,5 mm. Mallintaja tasoitti painuman ja rakensi klipsit uudelleen vahingoittumattomalta puolelta. Poikkeamakartta näytti 1,5 mm kasvoissa ja alle 0,2 mm klipsien kohdalla. Maali ei ollut kopio vaurioituneesta osasta. Se oli osa, joka sopi taas kojetauluun.

Jos osan on vastattava alkuperäistä viitettä, [OE-numerooppaamme](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/auto-parts-terms/oe-part-number-sourcing-auto-parts-china/) näyttää, kuinka viittaus kirjoitetaan esittelyyn.

## Vaihe 3 – Työmuotti ja tuotantomuotti eivät ole sama asia

Tämä on vaihe, jonka ostajat ymmärtävät vähiten, ja se, joka aiheuttaa hiljaisimman vaurion hiilikuituisen autonosien tuotekehityksen työnkulussa. CAD:sta koneistettu muotti on työmuotti eli päällikkö. Se leikataan CNC:llä, usein Ureolista tai alumiinista, ja viimeistellään sitten käsin. Jotkut mestarit kestävät päivien jyrsintää; suuret vievät enemmän kuin kymmenen.

Työmuotti ei tee osiasi. Se tekee tuotantomuotin, yleensä hiilikuidusta tai alumiinista, joka itse asiassa muodostaa jokaisen kappaleen ja jonka on kestettävä autoklaavin lämpöä ja painetta liikkumatta.

### Miksi masterin pinta kopioituu jokaiseen osaan

Isännässä oleva virhe ei jää isäntälle. Se siirtyy tuotantomuottiin ja sieltä kaikkiin muotin valmistamiin osiin. Yhdestä naarmusta voi tulla toistuva viiva koko erässä.

Eurooppalainen viritysbrändi hyväksyi näytejakajan ja tilasi sitten viisikymmentä kappaletta. Jokaisella oli sama haalea harjanne lähellä reunaa. Päällikössä oleva työkalun jälki oli kiillotettu päälle, ei poistettu, ja tuotantomuotti kopioi sen. Korjaus oli uusi mestari ja muotti, paljon alkuperäisen työkalutarjouksen yläpuolella.

Pyydä mestari tapaamaan ennen tuotantomuotin valmistusta ja valokuvaa se. Työkalun omistus kuuluu tähän sopimukseen; [työkalujen omistajuusoppaamme](https://pepveri.com/fi/resources/sourcing-considerations/product-development-customization/auto-parts-tooling-mold-making-china/) kattaa tämän puolen.

## Vaihe 4 – Leikkaus ja levitys Muuta kuidun suunta vahvuudeksi

Nyt kankaasta tulee osa. Prepreg, hartsilla esikyllästetty hiilikangas, saapuu pakastettuna ja säilyy pakastimessa, joten hartsi ei reagoi aikaisin. Piirturi leikkaa jokaisen kerroksen muotoon digitaalisesta mallista. Operaattorit laskevat palat muottiin käsin, kerros kerrokselta.

Tämä vaihe vastustaa automaatiota. Henkilö päättää, istuuko jokainen kerros tasaisesti ja onko kudos linjassa. Kaksi osaa voivat käyttää samaa kangasta ja muottia ja silti erota toisistaan, koska kokoonpano oli erilainen.

### Mitä kerroskirja kertoo – ja miksi sitä kannattaa pyytää

Kerroskirja on layup-ohje. Siinä luetellaan kunkin kerroksen materiaali, kuidun suunta ja sijainti pinossa. Tyypillinen sarja saattaa laittaa ensin pintaverhon ulkonäön vuoksi, sitten rakenteelliset kerrokset 0 ja 90 astetta, sitten ydin ja sitten taustakerrokset. Järjestys päättää, missä voimat ovat.

Jos kannatin on suunniteltu kuormille sen pituudelta ja kerrokset asetettiin sen poikki, osa voi näyttää täydelliseltä ja epäonnistua aikaisin. Pyydä kerroskirja omalta osaltasi. Sinun ei tarvitse lukea jokaista riviä. Sinun on tiedettävä, että sellainen on olemassa ja että tehdas noudattaa sitä.

- Kerrosmateriaali ja paino.
- Kuitukulma jokaiselle kerrokselle.
- Sijoitus pinossa.
- Mikä tahansa ydin tai paikallinen vahvistus.

Jos toimittaja ei pysty valmistamaan kerroskirjaa, kokoonpanon päättävät tottumukset, ei suunnittelu.

## Vaihe 5 – Tyhjiöpussitus ja kovetus Aseta ominaisuudet

Layup yksin ei ole osa. Kerrosten tulee tiivistyä, hartsin tulee virrata ja sitoutua, ja pinon tulee kovettua. Tehdas tiivistää laminaatin tyhjiökalvon alla poistaakseen ilman ja ylimääräisen hartsin, jonka jälkeen se menee kovetusastiaan.

Prepregissä autoklaavin lämpötila on yleensä noin 120 °C ja 6 baaria tallennetulla jaksolla. Lämpö aktivoi hartsin; paine tiivistää kerroksia ja ajaa ulos tyhjiä tiloja. Tuloksen tulee pysyä vakaana -40°C - +100°C konepellin alla tai ulkopuolelta.

### Miksi parantumistietue on tärkeämpi kuin todistus

Sertifikaatissa sanotaan, että tehdas omistaa laitteet. Hoitopöytäkirja kertoo, mitä sinulle tapahtui. Pyydä kaaviota syklistä: ramppi ylös, pito, paine ja jäähdytys.

Uunikovetus pelkällä tyhjiöllä on halvempaa ja sopii kosmeettiseen kanteen tai vähäkuormiteiseen koristeluun. Se ei saavuta samaa kuitutilavuutta tai tyhjiöpitoisuutta kuin autoklaavi. Se on kompromissi, ei petos, jos prosessi vastaa osan työtä. Ongelmat alkavat, kun ostaja maksaa autoklaavikovetuksesta ja saa uunissa kovetetut osat ilman kirjaa.

Rata-auton komposiittituki näytti hyvältä, mutta halkeili kiinnityskohdasta kauden sisällä. Ei ollut parannuskaaviota. Laminaatti ei koskaan saavuttanut täyttä tiivistymistä. [Jäljitettävyysoppaamme](https://pepveri.com/fi/resources/sourcing-considerations/supplier-verification-factory-audit/carbon-fiber-material-traceability/) näyttää, kuinka tietueet yhdistävät erän osaan.

## Vaihe 6 – Pura, trimmaa, viimeistele ja tarkasta

Osa tulee ulos muotista karkeasti. Reunat leikataan, porataan reiät, pinnat hiotaan ja kiillotetaan sekä kirkas lakka suojaa UV-säteilyltä. Sitten osa tarkistetaan.

Täällä ostaja voi vihdoin nähdä ja mitata tuloksen ja hyvä osa voi pilata. Aggressiivinen trimmaus leikkaa reunan. Huono kirkas turkki keltainen. Väärin asetettu porausjig siirtää kiinnitysreiän jokaiseen kappaleeseen.

| 헤나리 | 이트、캄 비사 메라크칸냐 | 이니 아다라 지 페르그라이헨 뮤센 | 톰 톰 |
|---|---|---|---|
| 에스카네아르 | 안트르 데아 브뤼켄 | Кобертура, Volumetrisch Präzision | 라야난 페랑간 크리란스, 티베트 로르 |
| 카나엘 | 모델 KRОК 클럽 ИГЕС | 카르테・데・데스비오, 에스페솔・데・프레이데 | 리코스트르트오네 단 아브지히트 |
| 사야아칸메라크칸냐 | 페리크사・켄바리 | Оберфлехлих, 카타르 | Mark-di-ferramentа, копирование после |
| 비스니스 | 코렌스트프 후카라노헤르게슈테르트 앨미네임 | 지카 티다크, 이츠 아칸 테르자디. | 데페이트 마에스트로 나옴 |
| 찬디다 | 비스니스 | 아슈란시・케세하탄 | 비스니스 |
| 파라과이 | 클레미나토-차트 | 카히티-헴-드루크-헴베어라 | 안다 비사 메라크칸냐. |
| 카테인 | erholt を使사용하는 방법 | 다스타게, 페소, 아카바도, 아베메스슨겐. | Bordas desconchadas, bạn biết đấy. |

Trimmaus- ja poraustyöstön osalta [CNC-hankintaoppaamme](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/auto-parts-terms/cnc-machined-auto-parts-sourcing-china/) selittää, miltä hyvä sisäinen ominaisuus näyttää. Ja jos punnitset edelleen hiiltä lasikuitua vastaan, [hiili vs. lasikuitu -vertailu](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/auto-parts-terms/carbon-fiber-vs-fiberglass-auto-parts-differences/) asettaa materiaalipäätöksen ennen prosessipäätöstä.

## Missä työnkulku katkeaa – ja kuinka saada se kiinni

Kolme vikatilaa aiheuttavat eniten huonoja tuloksia. Mikään niistä ei näy valmiissa valokuvassa.

- **Skannauksen perusviiva oli väärä.** Malli rakennettiin valokuvasta, toisen merkin osasta tai skannauksesta, josta puuttui korjattu paneeli. Ota se kiinni kysymällä, mitä skannattiin, ja katsomalla poikkeamakartan.
- **Päävika kopioitiin.** Työmuotin työkalun jälki tai himmeä kiillotus siirtyi tuotantomuottiin. Ota se kiinni tarkastamalla päällikkö ja hyväksymällä ensimmäiset koekuvat, ei vain yksi näyte.
- **Layup tai cure ajautui.** Kerrokset asetettiin tavan mukaan tai kovetuskaaviota ei ole olemassa. Ota se kiinni pyytämällä kerroskirja ja syklitietue lähetyksen mukana.

Hiilipeilikorkkien ostaja sai kolme täydellistä näytettä ja erän, jossa oli kudosvääristymiä puolet kappaleista. Näytteet asetti käsin paras käyttäjä; erä tuli toisesta vuorosta. Korjaus oli kirjoitettu kerroskirja ja ensimmäisen artikkelin tarkistus joka vuorossa.

Mistä hankit muodot, joka suorittaa työnkulun. [Tehdasvalintaoppaamme](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) ja [markkinoiden ja tehtaan vertailu](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/industrial-clusters-markets/carbon-fiber-markets-vs-factories/) selittävät, mikä myymälätyyppi voi suorittaa kunkin vaiheen.

## Kuinka seurata omaa osaa työnkulun kautta

Sinun ei tarvitse olla yhdistelmäinsinööri. Tarvitset luettelon siitä, mitä kysyä jokaisesta portista. Lähetä se ennen ensimmäistä tarjousta, jotta tehdas tietää, että tarkistat.

- **Skannauksessa:** kuinka osa skannattiin, mitä tarkkuutta käytettiin ja poikkeamakartta.
- **CAD:** STEP- tai IGES-tiedosto ja sovittu seinämän paksuus.
- **Toolingissa:** kuvia valmiista mestarista ja tuotantomuotin kokeesta.
- **Laitolla:** kerroskirja puolestasi.
- **Kovussa:** aika-paine-lämpötilaennätys.
- **Maalissa:** mitat, paino, istuvuus oikeaan autoon ja viimeistelystandardi.

| 소르시・테르바이크 | 라야난・단・라야난 | 사도 인터베르 |
|---|---|---|
| 판두안 펭나 | 웨그베슈라이분 | Le Principe de Base 관련 정보 |
| 이니・아다라・하르・얀・바이크. | 토마스・데・테스트의 写真撮影마에스트라 | 지카 테르쟈디 케르사칸 얀 단칼 |
| 안다・다팟트・메라크칸・하르・이니. | 이니・브칸・마사라・베서르. | 라야난・펜바야란 |
| 라야난・페랑간 | 웨룽노테이불, 쟈스타게콘트로르노페소 | 비스니스 |
| 바이크라, 바이크라 | Informieren Sie sich uber die Abmessungen 및 die Anpassung. | Seien Sie vorsichtig, พfreerama Sie ตtail Genehmigung erhalten |

[Tuotekehitystyönkulku](https://pepveri.com/fi/resources/sourcing-considerations/product-development-customization/auto-parts-product-development-workflow/) näyttää kaikkien mukautettujen osien porttien, missä nämä vaiheet sijaitsevat laajemmassa ohjelmassa.

Hiilikuituauton osien tuotekehityksen työnkulussa tietueita pyytävä ostaja saa hyvin erilaisen tuloksen kuin ostaja, joka hyväksyy vain näytteitä. Pidä kysymykset lyhyinä. Kysy heiltä joka vaiheessa. Kirjoita vastaukset muistiin.

## Usein kysytyt kysymykset

<details>
<summary><strong>1. Mikä on mukautetun hiilikuituisen auton osan kehittämisen työnkulku?</strong></summary>

Se alkaa todellisen ajoneuvon 3D-skannauksesta, skannauksesta CAD-käänteissuunnitteluun, työstömuotin ja tuotantomuotin, prepreg-leikkauksen ja asettelun, tyhjiöpussituksen ja autoklaavikovettamisen, sitten CNC-leikkauksen, viimeistelyn ja tarkastuksen. Jokainen vaihe tuottaa todisteita, jotka voit tarkistaa ennen seuraavan alkamista.

</details>

<details>
<summary><strong>2. Miksi hiilikuituosat alkavat 3D-skannauksella?</strong></summary>

Koska auton korilinjaa noudattavaa osaa ei voi suunnitella valokuvista tai toisen merkin mallista. Laserskannaus tallentaa todellisen pinnan poistamatta tai poraamatta mitään. Ulkoasennustöissä skannaustarkkuus on yleensä noin 0,1-0,5 mm.

</details>

<details>
<summary><strong>3. Mitä eroa on työmuotilla ja tuotantomuotilla?</strong></summary>

Työmuotti on mestari, koneistettu hyväksytystä CAD:sta ja viimeistelty käsin. Tuotantomuotti on valmistettu tästä mestarista, usein hiilikuidusta tai alumiinista, ja se todella muodostaa osasi. Kaikki työmuotin pinnassa olevat virheet kopioidaan tuotantomuottiin ja sitten kaikkiin sen valmistamiin osiin.

</details>

<details>
<summary><strong>4. Mikä on kerroskirja ja miksi minun pitäisi pyytää sellaista?</strong></summary>

Ply-kirja on asetteluohje. Siinä luetellaan kunkin kerroksen materiaali, kuidun suunta ja sijainti pinossa. Kuitusuunta on se, mistä lujuus tulee, joten kaksi samannäköistä osaa voivat käyttäytyä hyvin eri tavalla, jos kerrokset asetetaan väärässä järjestyksessä. Pyydä nähdäksesi kerroskirja omalta osaltasi.

</details>

<details>
<summary><strong>5. Mitä tapahtuu autoklaavikovetuksen aikana?</strong></summary>

Ladotettu osa suljetaan tyhjiössä ja asetetaan autoklaaviin, tyypillisesti noin 120°C ja 6 bar prepregissä. Lämpö ja paine sitovat kerrokset, poistavat aukkoja ja asettavat lopullisen muodon ja ominaisuudet. Tyypillinen sykli tallennetaan ja toimitetaan osien kanssa.

</details>

<details>
<summary><strong>6. Onko uunikovetus sama kuin autoklaavikovetus?</strong></summary>

Ei. Autoklaavissa käytetään painetta ja lämpöä, mikä vahvistaa laminaattia ja vähentää tyhjiä paikkoja. Uunikovetus pelkällä tyhjiöllä on halvempaa ja sopii hyvin kosmeettisiin tai vähän kuormitettuihin osiin, mutta se ei saavuta samaa kuitutilavuutta tai huokospitoisuutta. Yhdistä prosessi osan työhön.

</details>

<details>
<summary><strong>7. Kuinka tarkka on hiilikuituosan skannaus CAD:iin?</strong></summary>

Se riippuu skannerista, osan koosta ja pinnasta sekä käytöstä. Noin 0,1 mm:n kädessä pidettävä skannaus on yleistä jälkimarkkinoiden ulkotöissä; käänteinen suunnittelu vaatii usein 0,05 - 0,1 mm. Merkittävä luku on poikkeama ominaisuuksissa, joiden on sopia, ja ne näkyvät poikkeamakartassa, ei otsikon skannerin tiedot.

</details>

<details>
<summary><strong>8. Kuinka kauan mukautetun hiilikuituosan kehittäminen kestää?</strong></summary>

Yksinkertainen kosmeettinen pala voi liikkua muutamassa viikossa. Uuden työmuotin, useita asennuskokeita ja kirjatun kovettumisjakson vaativa osa kestää yleensä kauemmin. Työkalu on suurin yksittäinen aikalohko. Pyydä vaiheittainen aikataulu ja näytepäivämäärä jokaisesta portista.

</details>

<details>
<summary><strong>9. Kuinka tarkistan valmiin hiilikuituosan laadun?</strong></summary>

Tarkista mitat hyväksytyn CAD:n mukaan, paino kohteeseen, pinnan viimeistely sovitun standardin mukaan ja sopivuus todelliseen ajoneuvoon. Rakenneosien osalta pyydä kovettumistodistus ja osa- tai kuponkitesti. Pelkkä visuaalinen kudonta kertoo hyvin vähän alla olevasta laminaatista.

</details>

## Aiheeseen liittyviä resursseja
- [HS-luokitus, tulli- ja piilokustannukset hiilikuitukomposiittiauton osille](https://pepveri.com/fi/resources/sourcing-considerations/incoterms-landed-cost-payment/hs-code-carbon-fiber-auto-parts/) – skannauksesta valmiiseen osaan.
- [Maksuehdot Kiinan autonosien tilauksille: T/T, L/C, Escrow and Trade Risks](https://pepveri.com/fi/resources/sourcing-considerations/incoterms-landed-cost-payment/payment-terms-china-auto-parts/) – T/T, L/C ja escrow Kiinan tilauksille.
- [Kiinasta tuotujen auton osien saapumiskustannusten laskeminen](https://pepveri.com/fi/resources/sourcing-considerations/incoterms-landed-cost-payment/landed-cost-auto-parts-import/) – tullit, maksut ja todelliset yksikkökustannukset.
- [Incoterms autoosien tuontia varten: EXW, FOB, CIF, DAP ja DDP](https://pepveri.com/fi/resources/sourcing-considerations/incoterms-landed-cost-payment/incoterms-for-auto-parts-import/) – EXW, FOB, CIF, DAP ja DDP autonosien tuontia varten.
- [Sähköautojen osien hankinta Kiinasta: vaatimustenmukaisuus, toimitus ja asennus](https://pepveri.com/fi/resources/sourcing-considerations/category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china/) — UN38.3, sähköautojen osien toimitus ja ohjelmistosovitus.

- [Autoosien tuotekehitys ja räätälöinti: Täysi työnkulku](https://pepveri.com/fi/resources/sourcing-considerations/product-development-customization/auto-parts-product-development-workflow/) – jossa nämä vaiheet ovat laajemmassa ohjelmassa.
- [Auton osien työkalut ja muottien valmistus Kiinassa: riskit, toimitusaika ja omistus](https://pepveri.com/fi/resources/sourcing-considerations/product-development-customization/auto-parts-tooling-mold-making-china/) – sopimus työmuotin takana.
- [Hiilikuituiset autonosat: Prepreg, Wet Layup, Dry Carbon – mitä ostajien tulee tietää](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/auto-parts-terms/carbon-fiber-auto-parts-prepreg-wet-layup-dry-carbon/) – mitä nämä kolme prosessia tarkoittavat.
- [Kuinka löytää luotettavia hiilikuitukomposiittitehtaita Kiinasta](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) – kunkin vaiheen suorittavan liikkeen valitseminen.
- [Kiinan hiilikuitu- ja komposiittiautoosien klusterit](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/industrial-clusters-markets/carbon-fiber-auto-parts-clusters/) – missä kerrokset valmistetaan.
- [Hiilikuitumateriaalin jäljitettävyys: kuituerästä valmiiseen osaan](https://pepveri.com/fi/resources/sourcing-considerations/supplier-verification-factory-audit/carbon-fiber-material-traceability/) – kuinka tietueet yhdistävät erän osaan.
- [CNC-koneistetut autonosat: hankinta Kiinasta](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/auto-parts-terms/cnc-machined-auto-parts-sourcing-china/) – trimmaus- ja porausvaihe.
- [Hiilikuitu vs. lasikuitu autonosat: visuaaliset ja laatuerot](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/auto-parts-terms/carbon-fiber-vs-fiberglass-auto-parts-differences/) – päätä materiaali ennen prosessia.
- [Mikä on OE-osanumero ja kuinka sitä käytetään](https://pepveri.com/fi/resources/auto-parts-sourcing-basics/auto-parts-terms/oe-part-number-sourcing-auto-parts-china/) – kirjoita viite esittelyyn.

## Työskentele yhdistelmäkehityskumppanin kanssa

Hiilikuitutarjous on vain numero, kunnes näet työnkulun sen takana. Pepveri seuraa osaa skannauksen, CAD:n, työkalujen, kokoonpanon, kovettamisen ja viimeistelyn kautta ja pyytää todisteita jokaisessa vaiheessa. Puhu meille ennen kuin mestari leikataan. Halvin vaihe ongelman korjaamiseksi on aina ensimmäinen.

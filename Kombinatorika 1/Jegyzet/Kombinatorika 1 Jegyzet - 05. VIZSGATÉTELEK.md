# VIZSGATÉTELEK ÉS BEUGRÓKÉRDÉSEK

Ez a fejezet a *Kombinatorika 1* vizsgakövetelmények alapján foglalja össze a vizsga menetét, sorolja fel tételesen mind a **18 témakört** a jegyzet korábbi szakaszaira mutató közvetlen hivatkozásokkal és a bizonyítási elvárásokkal, végül pedig az összes hivatalos **beugrókérdés-típust** megválaszolja röviden, vizsgakészen.

## A vizsga menete és követelményei

- **Beugrókérdések:** A vizsga néhány rövid, gyorsan megválaszolandó beugrókérdéssel (definíció, tételkimondás, kis számolási vagy példa-feladat) indul. Ha a vizsgázó legfeljebb 10–15 perc alatt nem tud értékelhető helyes választ adni valamelyikre, a vizsga elégtelen (1).
- **Kifejtendő témakör:** Sikeres beugró után a vizsgázó kap egy témakört, amelynek vázlatos kidolgozására 15–20 perc áll rendelkezésre, majd kb. 15–20 percben szóban felel belőle. Semmilyen segédeszköz nem megengedett.
- **Értékelés:** Az elégséges (2) jegy szükséges és elégséges feltétele az **összes** fogalom és tétel pontos ismerete és az összefüggések értése. Jobb érdemjegyhez a témakör tanult **bizonyításait** is általánosan (nem csak konkrét példán) elő kell tudni adni, és mindenhol (ahol értelmes) megfelelő méretű példát kell tudni mutatni, rajzolni.

---

## A vizsgatémakörök

### 1. Bizonyítási módszerek és kombinatorikus alapötletek

- **Kidolgozás a jegyzetben:**
  - [1. A leszámlálás alapelvei](./Kombinatorika%201%20Jegyzet%20-%2001.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#1-a-leszamlalas-alapelvei)
  - [2. Bizonyítási módszerek, a skatulyaelv és a bijekció-elv](./Kombinatorika%201%20Jegyzet%20-%2001.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#2-bizonyitasi-modszerek-a-skatulyaelv-es-a-bijekcio-elv)
- **Követelmény:** Teljes (és erős) indukció, skatulyaelv (egyszerű és általános alak), indirekt bizonyítás, szükséges és elégséges feltételek (megfordítás vs. kontrapozíció); kombinatorikus alapötletek: esetszétválasztás ($+$), *Dobjuk ki a rosszat!* ($-$), egymás utáni független döntések ($\times$), többszöri megszámlálás korrekciója / tehénszabály ($/$), bijekció-elv.

### 2. Kombinatorikus alapfeladatok és kiválasztás ismétléssel

- **Kidolgozás a jegyzetben:**
  - [3. Permutációk és variációk](./Kombinatorika%201%20Jegyzet%20-%2001.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#3-permutaciok-es-variaciok)
  - [4. Kombinációk és a binomiális együtthatók](./Kombinatorika%201%20Jegyzet%20-%2001.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#4-kombinaciok-es-a-binomialis-egyutthatok)
  - [5. Ismétléses kombináció](./Kombinatorika%201%20Jegyzet%20-%2001.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#5-ismetleses-kombinacio) ([Pénzosztás](./Kombinatorika%201%20Jegyzet%20-%2001.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#penzosztas))
- **Követelmény:** Sorbarendezési és kiválasztási problémák (sorrenddel/anélkül, ismétlődéssel/anélkül): $n!$, $\frac{n!}{n_1!\cdots n_k!}$, $\frac{n!}{(n-k)!}$, $n^k$, $\binom{n}{k}$; ismétléses kombináció $\binom{n+k-1}{k}$ és a pénzosztási (gesztenyeosztási) feladat kapcsolata és levezetése pötty–elválasztó bijekcióval (0-t megengedve, illetve legalább 1-et adva: $\binom{k-1}{n-1}$).

### 3. A binomiális tétel, Pascal-háromszög és logikai szita

- **Kidolgozás a jegyzetben:**
  - [6. A Pascal-háromszög és a binomiális tétel](./Kombinatorika%201%20Jegyzet%20-%2001.02.%20I.%20R%C3%89SZ%20-%20Binomi%C3%A1lis%20t%C3%A9tel%20%C3%A9s%20logikai%20szita.md#6-a-pascal-haromszog-es-a-binomialis-tetel)
  - [7. A logikai szita](./Kombinatorika%201%20Jegyzet%20-%2001.02.%20I.%20R%C3%89SZ%20-%20Binomi%C3%A1lis%20t%C3%A9tel%20%C3%A9s%20logikai%20szita.md#7-a-logikai-szita)
  - [8. A logikai szita alkalmazásai](./Kombinatorika%201%20Jegyzet%20-%2001.02.%20I.%20R%C3%89SZ%20-%20Binomi%C3%A1lis%20t%C3%A9tel%20%C3%A9s%20logikai%20szita.md#8-a-logikai-szita-alkalmazasai)
- **Követelmény:** Binomiális tétel bizonyítása; Pascal-háromszög, Pascal-szabály, sorösszegek ($2^n$, váltakozó összeg $0$), különböző sorokat összekapcsoló azonosságok (hokiütő, Vandermonde, $\sum k\binom{n}{k} = n 2^{n-1}$) algebrai és kombinatorikus bizonyítása; logikai szita-formula (bizonyítással) és alkalmazásai (fixpontmentes permutációk, Euler-féle $\varphi$-függvény, $n!$-azonosság).

### 4. Barkochba

- **Kidolgozás a jegyzetben:** [9. Keresési feladatok: a barkochba](./Kombinatorika%201%20Jegyzet%20-%2002.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#9-keresesi-feladatok-a-barkochba)
- **Követelmény:** Adaptív barkochba és előre leírt (nem adaptív) kérdésekkel játszott barkochba: $2^n$ dologból $n$ kérdés elég (kettes számrendszerbeli kódolás / felezés), $n$-nél kevesebb kérdés nem elég (ellenfél-stratégia, illetve a $2^k$ válaszvektor skatulyaelve).

### 5. Gráfok, fokszámok, részgráfok, utak és összefüggőség

- **Kidolgozás a jegyzetben:**
  - [17. Gráfok, egyszerű gráfok, izomorfia](./Kombinatorika%201%20Jegyzet%20-%2003.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#17-grafok-egyszeru-grafok-izomorfia)
  - [18. Fokszám és a kézfogási lemma](./Kombinatorika%201%20Jegyzet%20-%2003.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#18-fokszam-es-a-kezfogasi-lemma)
  - [19. Séták, vonalak, utak, körök](./Kombinatorika%201%20Jegyzet%20-%2003.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#19-setak-vonalak-utak-korok)
  - [20. Összefüggőség és komponensek](./Kombinatorika%201%20Jegyzet%20-%2003.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#20-osszefuggoseg-es-komponensek)
  - [23. Részgráfok és feszítőfák](./Kombinatorika%201%20Jegyzet%20-%2003.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#23-reszgrafok-es-feszitofak)
  - [27. Fokszámsorozatok realizálása](./Kombinatorika%201%20Jegyzet%20-%2003.02.%20III.%20R%C3%89SZ%20-%20Fesz%C3%ADt%C5%91f%C3%A1k%20%C3%A9s%20foksz%C3%A1msorozatok.md#27-fokszamsorozatok-realizalasa) és [28. Egyszerű gráfok fokszámsorozatai](./Kombinatorika%201%20Jegyzet%20-%2003.02.%20III.%20R%C3%89SZ%20-%20Fesz%C3%ADt%C5%91f%C3%A1k%20%C3%A9s%20foksz%C3%A1msorozatok.md#28-egyszeru-grafok-fokszamsorozatai)
- **Követelmény:** Kézfogási lemma ($\sum d(v) = 2e$, páratlan fokú csúcsok száma páros); részgráf, feszített részgráf, feszítő részgráf; fokszámsorozatok realizálása (I. többszörös hurokélekkel, II. többszörös élekkel — bizonyítással; III. egyszerű gráffal — Erdős–Gallai / Havel–Hakimi **bizonyítás nélkül**); séták, vonalak, utak, körök és kapcsolatuk; összefüggőség, komponensek, nem összefüggő gráfok.

### 6. Euler-vonalak és Hamilton-körök

- **Kidolgozás a jegyzetben:**
  - [30. Euler-séták és Euler-körséták](./Kombinatorika%201%20Jegyzet%20-%2003.03.%20III.%20R%C3%89SZ%20-%20Euler-s%C3%A9t%C3%A1k%20%C3%A9s%20Hamilton-k%C3%B6r%C3%B6k.md#30-euler-setak-es-euler-korsetak)
  - [31. Hamilton-utak és Hamilton-körök](./Kombinatorika%201%20Jegyzet%20-%2003.03.%20III.%20R%C3%89SZ%20-%20Euler-s%C3%A9t%C3%A1k%20%C3%A9s%20Hamilton-k%C3%B6r%C3%B6k.md#31-hamilton-utak-es-hamilton-korok)
  - [32. Elégséges feltétel: a Dirac- és az Ore-tétel](./Kombinatorika%201%20Jegyzet%20-%2003.03.%20III.%20R%C3%89SZ%20-%20Euler-s%C3%A9t%C3%A1k%20%C3%A9s%20Hamilton-k%C3%B6r%C3%B6k.md#32-elegseges-feltetel-a-dirac-es-az-ore-tetel)
- **Követelmény:** Euler-vonal (nyílt) és Euler-körvonal (zárt) definíciója; Euler tétele az Euler-körvonal létezéséről (és a nyílt esetről) — **bizonyítással**; Hamilton-út, Hamilton-kör, szükséges feltétel ($c(G - S) \le |S|$ minden $\emptyset \neq S \subsetneq V$-re); Dirac (és Ore) tétele — **bizonyítással**.

### 7. Fák, Prüfer-kód, Cayley-tétel és feszítőfák

- **Kidolgozás a jegyzetben:**
  - [21. Fák és levelek](./Kombinatorika%201%20Jegyzet%20-%2003.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#21-fak-es-levelek), [22. A fák élszáma](./Kombinatorika%201%20Jegyzet%20-%2003.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#22-a-fak-elszama), [23. Részgráfok és feszítőfák](./Kombinatorika%201%20Jegyzet%20-%2003.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#23-reszgrafok-es-feszitofak), [24. A fák ekvivalens jellemzései](./Kombinatorika%201%20Jegyzet%20-%2003.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#24-a-fak-ekvivalens-jellemzesei)
  - [25. Minimális összsúlyú feszítőfa](./Kombinatorika%201%20Jegyzet%20-%2003.02.%20III.%20R%C3%89SZ%20-%20Fesz%C3%ADt%C5%91f%C3%A1k%20%C3%A9s%20foksz%C3%A1msorozatok.md#25-minimalis-osszsulyu-feszitofa)
  - [26. Címkézett fák: a Cayley-tétel és a Prüfer-kód](./Kombinatorika%201%20Jegyzet%20-%2003.02.%20III.%20R%C3%89SZ%20-%20Fesz%C3%ADt%C5%91f%C3%A1k%20%C3%A9s%20foksz%C3%A1msorozatok.md#26-cimkezett-fak-a-cayley-tetel-es-a-prufer-kod)
- **Követelmény:** Fák ekvivalens definíciói, $n$ csúcsú fának $n - 1$ éle van (és legalább két levele $n \ge 2$-re); Prüfer-kód és Cayley tétele ($n^{n-2}$ címkézett fa) — **bizonyítással**; összefüggő gráfnak van feszítőfája; optimista (Kruskal) és pesszimista algoritmus minimális költségű feszítőfára (**bizonyítás nélkül**).

### 8. Síkbarajzolható gráfok, Euler-formula és Kuratowski-tétel

- **Kidolgozás a jegyzetben:**
  - [37. Síkbarajzolható gráfok és tartományaik](./Kombinatorika%201%20Jegyzet%20-%2003.06.%20III.%20R%C3%89SZ%20-%20S%C3%ADkbarajzolhat%C3%B3%20gr%C3%A1fok%20%C3%A9s%20az%20Euler-formula.md#37-sikbarajzolhato-grafok-es-tartomanyaik)
  - [38. Az Euler-formula síkgráfokra](./Kombinatorika%201%20Jegyzet%20-%2003.06.%20III.%20R%C3%89SZ%20-%20S%C3%ADkbarajzolhat%C3%B3%20gr%C3%A1fok%20%C3%A9s%20az%20Euler-formula.md#38-az-euler-formula-sikgrafokra)
  - [39. Élszám-korlátok síkbarajzolható gráfokban](./Kombinatorika%201%20Jegyzet%20-%2003.06.%20III.%20R%C3%89SZ%20-%20S%C3%ADkbarajzolhat%C3%B3%20gr%C3%A1fok%20%C3%A9s%20az%20Euler-formula.md#39-elszam-korlatok-sikbarajzolhato-grafokban)
  - [40. Nem síkbarajzolható gráfok és a Kuratowski-tétel](./Kombinatorika%201%20Jegyzet%20-%2003.07.%20III.%20R%C3%89SZ%20-%20Kuratowski-t%C3%A9tel%2C%20fel%C3%BCletek%20%C3%A9s%20poli%C3%A9derek.md#40-nem-sikbarajzolhato-grafok-es-a-kuratowski-tetel)
  - [41. Gráfok a gömbön és a tóruszon](./Kombinatorika%201%20Jegyzet%20-%2003.07.%20III.%20R%C3%89SZ%20-%20Kuratowski-t%C3%A9tel%2C%20fel%C3%BCletek%20%C3%A9s%20poli%C3%A9derek.md#41-grafok-a-gombon-es-a-toruszon) és [42. Az Euler-féle poliédertétel és a szabályos testek](./Kombinatorika%201%20Jegyzet%20-%2003.07.%20III.%20R%C3%89SZ%20-%20Kuratowski-t%C3%A9tel%2C%20fel%C3%BCletek%20%C3%A9s%20poli%C3%A9derek.md#42-az-euler-fele-poliedertetel-es-a-szabalyos-testek)
- **Követelmény:** Euler-formula ($n - e + t = 2$, nem összefüggőre $c + 1$); $e \le 3n - 6$ (és háromszögmentesre $e \le 2n - 4$), $K_5$ és $K_{3,3}$ nem síkbarajzolható — **bizonyítással**; gömbre (sztereografikus projekció) és tóruszra rajzolás; Kuratowski tétele (**könnyű irány bizonyítással**, a másik irány bizonyítás nélkül).

### 9. Hatszíntétel, ötszíntétel, négyszíntétel és duális gráf

- **Kidolgozás a jegyzetben:**
  - [43. Tartományok színezése és a duális gráf](./Kombinatorika%201%20Jegyzet%20-%2003.08.%20III.%20R%C3%89SZ%20-%20Dualit%C3%A1s%2C%20s%C3%ADkgr%C3%A1fok%20sz%C3%ADnez%C3%A9se%20%C3%A9s%20F%C3%A1ry-t%C3%A9tel.md#43-tartomanyok-szinezese-es-a-dualis-graf)
  - [44. Az öt- és a hatszíntétel, a Fáry-tétel](./Kombinatorika%201%20Jegyzet%20-%2003.08.%20III.%20R%C3%89SZ%20-%20Dualit%C3%A1s%2C%20s%C3%ADkgr%C3%A1fok%20sz%C3%ADnez%C3%A9se%20%C3%A9s%20F%C3%A1ry-t%C3%A9tel.md#44-az-ot-es-a-hatszintetel-a-fary-tetel)
  - [45. A dualitás további kérdései](./Kombinatorika%201%20Jegyzet%20-%2003.08.%20III.%20R%C3%89SZ%20-%20Dualit%C3%A1s%2C%20s%C3%ADkgr%C3%A1fok%20sz%C3%ADnez%C3%A9se%20%C3%A9s%20F%C3%A1ry-t%C3%A9tel.md#45-a-dualitas-tovabbi-kerdesei)
- **Követelmény:** Síkbarajzolható gráf duálisa ($G^*$, térképszínezés $\leftrightarrow$ csúcsszínezés); minden síkgráfban van $\le 5$ fokú csúcs; hatszíntétel és ötszíntétel (**bizonyítással**, Kempe-lánccal); négyszíntétel (**bizonyítás nélkül**).

### 10. Gráfok színezése

- **Kidolgozás a jegyzetben:**
  - [33. Gráfszínezések: csúcsszínezés és kromatikus szám](./Kombinatorika%201%20Jegyzet%20-%2003.04.%20III.%20R%C3%89SZ%20-%20Cs%C3%BAcssz%C3%ADnez%C3%A9s%20%C3%A9s%20kromatikus%20sz%C3%A1m.md#33-grafszinezesek-csucsszinezes-es-kromatikus-szam)
  - [34. A kromatikus szám becslései: klikkszám és mohó színezés](./Kombinatorika%201%20Jegyzet%20-%2003.04.%20III.%20R%C3%89SZ%20-%20Cs%C3%BAcssz%C3%ADnez%C3%A9s%20%C3%A9s%20kromatikus%20sz%C3%A1m.md#34-a-kromatikus-szam-becslesei-klikkszam-es-moho-szinezes)
  - [35. Páros gráfok és a 2-színezhetőség](./Kombinatorika%201%20Jegyzet%20-%2003.05.%20III.%20R%C3%89SZ%20-%20P%C3%A1ros%20gr%C3%A1fok%2C%20bonyolults%C3%A1g%20%C3%A9s%20%C3%A9lsz%C3%ADnez%C3%A9s.md#35-paros-grafok-es-a-2-szinezhetoseg)
  - [36. Számítási bonyolultság és élszínezés](./Kombinatorika%201%20Jegyzet%20-%2003.05.%20III.%20R%C3%89SZ%20-%20P%C3%A1ros%20gr%C3%A1fok%2C%20bonyolults%C3%A1g%20%C3%A9s%20%C3%A9lsz%C3%ADnez%C3%A9s.md#36-szamitasi-bonyolultsag-es-elszinezes)
- **Követelmény:** Csúcs-, él- és tartományszínezés; páros gráfok jellemzése ($\chi(G) \le 2 \iff$ nincs páratlan kör — **bizonyítással**); kromatikus szám $\chi(G)$ és élkromatikus szám $\chi'(G)$; alsó korlátok ($\omega(G) \le \chi(G)$, $\Delta(G) \le \chi'(G)$), felső becslés mohó színezéssel ($\chi(G) \le \Delta(G) + 1$ — **bizonyítással**); Brooks és Vizing tételei (**bizonyítás nélkül**).

### 11. Párosítások

- **Kidolgozás a jegyzetben:**
  - [47. Párosítások: a Hall-, a Frobenius- és a Tutte-tétel](./Kombinatorika%201%20Jegyzet%20-%2003.09.%20III.%20R%C3%89SZ%20-%20Gr%C3%A1fparam%C3%A9terek%20%C3%A9s%20p%C3%A1ros%C3%ADt%C3%A1sok.md#47-parositasok-a-hall-a-frobenius-es-a-tutte-tetel)
  - [48. A deficites Hall-tétel és a Kőnig-tétel](./Kombinatorika%201%20Jegyzet%20-%2003.10.%20III.%20R%C3%89SZ%20-%20Deficites%20Hall-t%C3%A9tel%2C%20K%C5%91nig-t%C3%A9tel%20%C3%A9s%20stabil%20p%C3%A1ros%C3%ADt%C3%A1sok.md#48-a-deficites-hall-tetel-es-a-konig-tetel)
  - [49. Stabil párosítások](./Kombinatorika%201%20Jegyzet%20-%2003.10.%20III.%20R%C3%89SZ%20-%20Deficites%20Hall-t%C3%A9tel%2C%20K%C5%91nig-t%C3%A9tel%20%C3%A9s%20stabil%20p%C3%A1ros%C3%ADt%C3%A1sok.md#49-stabil-parositasok)
- **Követelmény:** Teljes és részleges párosítás tetszőleges gráfban; páros gráf; Frobenius-tétel; Kőnig tétele $r$-reguláris páros gráfokról (és kapcsolata az élkromatikus számmal: $\chi'(G) = \Delta(G)$ páros gráfokban); Hall-feltétel és Hall-tétel — **bizonyítással**; javító utak, majdnem javító utak (= a jegyzetben *javító út kezdemények*), maximális párosítást kereső algoritmus; Tutte-tétel (**triviális irány bizonyítással, nemtriviális irány bizonyítás nélkül**); deficites Hall-tétel; stabil párosítások (Gale–Shapley-algoritmus).

### 12. Gráfparaméterek

- **Kidolgozás a jegyzetben:**
  - [46. Gráfparaméterek: független és lefogó halmazok](./Kombinatorika%201%20Jegyzet%20-%2003.09.%20III.%20R%C3%89SZ%20-%20Gr%C3%A1fparam%C3%A9terek%20%C3%A9s%20p%C3%A1ros%C3%ADt%C3%A1sok.md#46-grafparameterek-fuggetlen-es-lefogo-halmazok)
  - [Kőnig tétele: $\nu = \tau$ páros gráfokban](./Kombinatorika%201%20Jegyzet%20-%2003.10.%20III.%20R%C3%89SZ%20-%20Deficites%20Hall-t%C3%A9tel%2C%20K%C5%91nig-t%C3%A9tel%20%C3%A9s%20stabil%20p%C3%A1ros%C3%ADt%C3%A1sok.md#konig-tetele-paros-grafokban)
- **Követelmény:** Független ponthalmaz, éleket lefogó ponthalmaz (egymás komplementerei!), független élhalmaz (párosítás), pontokat lefedő élhalmaz (pontosan akkor létezik, ha nincs izolált csúcs); $\alpha, \tau, \nu, \rho$ definíciója és a köztük fennálló egyenlőtlenségek ($\nu \le \tau$, $\alpha \le \rho$); Gallai két tétele ($\alpha + \tau = n$, ill. izolált csúcs nélkül $\nu + \rho = n$) — **bizonyítással**; Kőnig tétele ($\nu = \tau$, és izolált csúcs nélkül $\alpha = \rho$ páros gráfokban) — **bizonyítással**.

### 13. Többszörös összefüggőség

- **Kidolgozás a jegyzetben:**
  - [50. Menger tételei](./Kombinatorika%201%20Jegyzet%20-%2004.01.%20IV.%20R%C3%89SZ%20-%20T%C3%B6bbsz%C3%B6r%C3%B6s%20%C3%B6sszef%C3%BCgg%C5%91s%C3%A9g%20%C3%A9s%20Menger%20t%C3%A9telei.md#50-menger-tetelei)
  - [51. Többszörös összefüggőség](./Kombinatorika%201%20Jegyzet%20-%2004.01.%20IV.%20R%C3%89SZ%20-%20T%C3%B6bbsz%C3%B6r%C3%B6s%20%C3%B6sszef%C3%BCgg%C5%91s%C3%A9g%20%C3%A9s%20Menger%20t%C3%A9telei.md#51-tobbszoros-osszefuggoseg)
- **Követelmény:** Menger tétele két pont közötti éldiszjunkt, illetve belső pontjaikban diszjunkt utak maximális számáról (**bizonyítás nélkül**, pontos fogalmak és kimondás!); $k$-szoros csúcs- és élösszefüggőség vs. $\kappa(G)$ és $\kappa'(G)$ definíciója (mi a különbség: $K_n$ és az „legalább $k$” vs. „pontosan $\kappa$”); $\kappa(G) \le \kappa'(G) \le \delta(G)$; útjellemzés (Whitney-tétel Mengerből); kétszeres összefüggőség és bármely két ponton / élen átmenő kör létezése.

### 14. Lineáris rekurziók

- **Kidolgozás a jegyzetben:**
  - [10. A Fibonacci-sorozat](./Kombinatorika%201%20Jegyzet%20-%2002.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#10-a-fibonacci-sorozat)
  - [11. Lineáris rekurziók: a mértani sorozat ötlete](./Kombinatorika%201%20Jegyzet%20-%2002.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#11-linearis-rekurziok-a-mertani-sorozat-otlete)
  - [12. Az általános másodrendű lineáris rekurzió](./Kombinatorika%201%20Jegyzet%20-%2002.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#12-az-altalanos-masodrendu-linearis-rekurzio)
  - [13. A lépcsőmászás feladata](./Kombinatorika%201%20Jegyzet%20-%2002.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#13-a-lepcsomaszas-feladata)
- **Követelmény:** Fibonacci-számok (rekurzió, Binet-féle explicit képlet, azonosságok); állandó együtthatós lineáris rekurziók megoldása mértani sorozatok lineáris kombinációjaként, karakterisztikus egyenlet, többszörös gyökök ($n q^n$, $n^2 q^n$, …); ötletek a rekurzió felállítására (első/utolsó lépés szerinti esetszétválasztás).

### 15. Catalan-számok

- **Kidolgozás a jegyzetben:**
  - [14. Rácsutak és a tükrözési elv](./Kombinatorika%201%20Jegyzet%20-%2002.02.%20II.%20R%C3%89SZ%20-%20R%C3%A1csutak%20%C3%A9s%20a%20Catalan-sz%C3%A1mok.md#14-racsutak-es-a-tukrozesi-elv)
  - [15. A Catalan-számok](./Kombinatorika%201%20Jegyzet%20-%2002.02.%20II.%20R%C3%89SZ%20-%20R%C3%A1csutak%20%C3%A9s%20a%20Catalan-sz%C3%A1mok.md#15-a-catalan-szamok)
  - [16. A Catalan-számok rekurziója és alkalmazásai](./Kombinatorika%201%20Jegyzet%20-%2002.03.%20II.%20R%C3%89SZ%20-%20A%20Catalan-sz%C3%A1mok%20alkalmaz%C3%A1sai%20%C3%A9s%20%C3%B6sszefoglal%C3%A1s.md#16-a-catalan-szamok-rekurzioja-es-alkalmazasai)
- **Követelmény:** Tükrözési elv, „Sor a pénztárnál” kétféle grafikus szemléltetése (rácsút / ferde út), $+1/{-}1$ sorozatok; explicit képlet $C_n = \frac{1}{n+1}\binom{2n}{n}$ levezetése; rekurzió $C_{n+1} = \sum_{k=0}^n C_k C_{n-k}$; nevezetes feladatok (konvex $(n+2)$-szög háromszögelése, helyes zárójelezések, teljes bináris fák, nem metsző húrok — legalább egy példán a rekurzió felírásának bizonyítása).

### 16. Ramsey-tételkör

- **Kidolgozás a jegyzetben:**
  - [52. Ramsey tétele](./Kombinatorika%201%20Jegyzet%20-%2004.02.%20IV.%20R%C3%89SZ%20-%20Ramsey-t%C3%A9telek.md#52-ramsey-tetele)
  - [53. Többszínű Ramsey-tételek és a Schur-tétel](./Kombinatorika%201%20Jegyzet%20-%2004.02.%20IV.%20R%C3%89SZ%20-%20Ramsey-t%C3%A9telek.md#53-tobbszinu-ramsey-tetelek-es-a-schur-tetel)
- **Követelmény:** Ramsey tétele (teljes/üres részgráf és 2-élszínezés alakban); $R(k, \ell)$ definíciója; $R(3, 3) = 6$; $R(k, \ell) \le R(k - 1, \ell) + R(k, \ell - 1)$ és a $\binom{k+\ell-2}{k-1}$ felső becslés — **bizonyítással**; konkrét színezés mint alsó becslés (pl. $R(3, 4) = 9$, $R(4, 4) = 18$); többszínű Ramsey-tételek ($R(3, 3, 3) \le 17$, $R(3, \dots, 3)$ becslés, színösszevonás); Schur tétele ($x + y = z$ egyszínű megoldása) — **bizonyítással**.

### 17. Turán-tételkör

- **Kidolgozás a jegyzetben:**
  - [54. Extremális kérdések: a Mantel-tétel](./Kombinatorika%201%20Jegyzet%20-%2004.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#54-extremalis-kerdesek-a-mantel-tetel)
  - [55. Turán tétele](./Kombinatorika%201%20Jegyzet%20-%2004.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#55-turan-tetele)
- **Követelmény:** Mantel tétele ($e \le \lfloor n^2/4 \rfloor$) és az egyenlőség esete ($K_{\lfloor n/2\rfloor, \lceil n/2\rceil}$) — **bizonyítással**; felső becslés $C_4$-mentes gráfok élszámára; (teljes) $r$-osztályú gráf és a $T(n, r)$ Turán-gráf definíciója; az $r$-osztályú gráfok között $T(n, r)$ élszáma a legnagyobb; Turán tétele kizárt $K_{r+1}$ részgráfra (**bizonyítás nélkül**, bár a jegyzetben a bizonyítás is megtalálható).

### 18. Halmazrendszerek és lineáris algebrai módszer

- **Kidolgozás a jegyzetben:**
  - [56. Halmazrendszerek: a Sperner-tétel és az LYM-egyenlőtlenség](./Kombinatorika%201%20Jegyzet%20-%2004.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#56-halmazrendszerek-a-sperner-tetel-es-az-lym-egyenlotlenseg)
  - [57. A Sperner-tétel második bizonyítása: láncok és párosítások](./Kombinatorika%201%20Jegyzet%20-%2004.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#57-a-sperner-tetel-masodik-bizonyitasa-lancok-es-parositasok)
  - [58. Metsző halmazrendszerek: az Erdős–Ko–Rado-tétel](./Kombinatorika%201%20Jegyzet%20-%2004.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#58-metszo-halmazrendszerek-az-erdos-ko-rado-tetel)
  - [60. Lineáris algebrai bizonyítások](./Kombinatorika%201%20Jegyzet%20-%2004.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#60-linearis-algebrai-bizonyitasok)
- **Követelmény:** Sperner-rendszer definíciója, LYM-egyenlőtlenség és Sperner tétele ($\le \binom{n}{\lfloor n/2 \rfloor}$) — **bizonyítással**; a Sperner-tétel 2. bizonyítása láncfelbontással / párosítással; metsző halmazrendszer és Erdős–Ko–Rado tétele ($k \le n/2 \implies |\mathcal{F}| \le \binom{n-1}{k-1}$, Katona ciklikus bizonyítása); lineáris algebrai bizonyítások kombinatorikus állításokra (pl. Fisher-egyenlőtlenség, páros/páratlan városok).

---

## Beugrókérdés-típusok és kidolgozott válaszaik

Az alábbiakban a hivatalos vizsgakövetelményekben szereplő összes beugrókérdés-típust (eredeti sorszámozásuk megtartásával) rövid, pontos, vizsgakész válasszal közöljük.

### Leszámlálás, binomiális együtthatók, szita, Fibonacci (1–23.)

1. **Hányféleképpen állíthatunk sorba $k$ különböző tárgyat?**
   $k!$-féleképpen (ismétlés nélküli permutáció).
2. **Hányféleképpen állíthatunk sorba $f$ (különböző) fiút és $\ell$ lányt?**
   Ha a lányok is különbözők: $(f + \ell)!$. (Ha csak nemük szerint különböztetjük meg őket: $\binom{f + \ell}{f} = \frac{(f+\ell)!}{f!\,\ell!}$.)
3. **Hányféle sorozatot képezhetünk $n$ db „a”, $m$ db „b” és $k$ db „c” betűből?**
   $\frac{(n + m + k)!}{n!\,m!\,k!}$ (ismétléses permutáció).
4. **Hányféleképpen húzhatunk egy 32 lapos magyar kártyából egymás után 5 lapot?**
   Sorrenddel, visszatevés nélkül: $32 \cdot 31 \cdot 30 \cdot 29 \cdot 28 = \frac{32!}{27!}$. (Ha visszatevéssel: $32^5$; ha sorrend nélkül, visszatevés nélkül: $\binom{32}{5}$.)
5. **Hányféleképpen lehet kitölteni a LOTTÓ szelvényt (90 szám, 5-öt jelölünk meg)?**
   $\binom{90}{5} = \frac{90 \cdot 89 \cdot 88 \cdot 87 \cdot 86}{5!} = 43\,949\,268$.
6. **Hányféle $n$ hosszú sorozatot képezhetünk az „a, b, c, d, e” betűkből?**
   $5^n$ (ismétléses variáció).
7. **Hány olyan $n$ hosszú $0$–$1$ sorozat van, amelyben $k$ db „0” szerepel ($k < n$)?**
   $\binom{n}{k}$ (a $k$ darab nulla helyének kiválasztása az $n$ pozícióból).
8. **Hányféleképpen oszthatunk szét $n$ db egyforma gesztenyét $k$ (különböző) embernek?**
   $\binom{n + k - 1}{k - 1} = \binom{n + k - 1}{n}$ (ismétléses kombináció / pénzosztás).
9. **Hányféleképpen oszthatunk szét $n$ db egyforma gesztenyét $k$ (különböző) embernek, ha mindenki kap legalább egyet ($n \ge k$)?**
   $\binom{n - 1}{k - 1}$.
10. **Definiálja az „$n$ alatt a $t$” binomiális együtthatót!**
    Egy $n$ elemű halmaz $t$ elemű részhalmazainak száma ($0 \le t \le n$): $\binom{n}{t} = \frac{n!}{t!\,(n - t)!}$ (és $t < 0$ vagy $t > n$ esetén $0$).
11. **Definiálja az $n!$-t!**
    $n \ge 1$ egészre $n! = 1 \cdot 2 \cdots n$ (az $n$ elemű halmaz permutációinak száma), és megállapodás szerint $0! = 1$.
12. **Mennyi „8 alatt a 3”?**
    $\binom{8}{3} = \frac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = 56$.
13. **Mennyi „6!”?**
    $6! = 1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 = 720$.
14. **Mondja ki a binomiális tételt!**
    Minden $x, y \in \mathbb{R}$ és $n \in \mathbb{N}$ esetén $(x + y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k$.
15. **Mondjon egy olyan azonosságot a Pascal-háromszög elemeire, amiben különböző sorokból vett elemek szerepelnek!**
    Például a Pascal-szabály: $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$, vagy a hokiütő-azonosság: $\sum_{i=k}^{n} \binom{i}{k} = \binom{n+1}{k+1}$, vagy a Vandermonde-azonosság: $\sum_{i=0}^{k} \binom{m}{i}\binom{n}{k-i} = \binom{m+n}{k}$.
16. **Mennyi a Pascal-háromszög $n$-edik sorában levő elemek összege?**
    $\sum_{k=0}^{n} \binom{n}{k} = 2^n$.
17. **Mennyi a Pascal-háromszög $n$-edik sorában levő elemek váltakozó előjelű összege?**
    $n \ge 1$ esetén $\sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0$ (míg $n = 0$-ra $1$).
18. **Fogalmazza meg a szita-formulát!**
    Ha $A_1, \dots, A_n$ egy véges $A$ alaphalmaz részhalmazai, akkor
    $$\left|A \setminus \bigcup_{i=1}^{n} A_i\right| = |A| - \sum_{i} |A_i| + \sum_{i < j} |A_i \cap A_j| - \dots + (-1)^n \left|\bigcap_{i=1}^{n} A_i\right| = \sum_{I \subseteq [n]} (-1)^{|I|} |A_I|.$$
19. **Fogalmazza meg a skatulya-elvet!**
    Ha $n$ skatulyába $kn$-nél több golyót helyezünk el ($n, k \in \mathbb{Z}^+$), akkor van olyan skatulya, amelybe legalább $k + 1$ golyó kerül. (Speciálisan $k = 1$-re: $n + 1$ golyó $n$ skatulyában $\implies$ van skatulya legalább $2$ golyóval.)
20. **Mondjon egy példát a szita-formula alkalmazására!**
    Fixpontmentes permutációk (kalapprobléma) száma: $D_n = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}$; vagy az Euler-féle $\varphi(n)$ képlete: $\varphi(n) = n\prod_{p \mid n}(1 - \frac{1}{p})$.
21. **Mutasson egy példát a skatulyaelv alkalmazására!**
    Bármely $n + 1$ egész szám között van kettő, amelynek a különbsége osztható $n$-nel (a skatulyák a $0, 1, \dots, n - 1$ maradékok).
22. **Hogyan definiáljuk a Fibonacci-számokat?**
    $F_0 = 0, F_1 = 1$ (vagy $F_1 = 1, F_2 = 1$), és minden $n \ge 0$-ra $F_{n+2} = F_{n+1} + F_n$.
23. **Mondjon egy (a definiáló rekurziótól különböző) azonosságot Fibonacci-számokra!**
    Például $\sum_{i=1}^{n} F_i = F_{n+2} - 1$, vagy $\sum_{i=1}^{n} F_i^2 = F_n F_{n+1}$, vagy Cassini-azonosság: $F_{n-1}F_{n+1} - F_n^2 = (-1)^n$.

### Alapvető gráfelmélet, fák, Euler, Hamilton, síkgráfok, színezés (1–31.)

1. **Milyen összefüggés van egy gráf élszáma és a csúcsok fokszámai között?**
   Kézfogási lemma: $\sum_{v \in V(G)} d(v) = 2|E(G)|$ (minden hurokél $2$-vel járul hozzá a fokszámhoz).
2. **Definiálja az út fogalmát!**
   Olyan véges $v_0, e_1, v_1, \dots, e_k, v_k$ csúcs–él váltakozó sorozat (séta), ahol $e_i$ a $v_{i-1}$ és $v_i$ csúcsokat köti össze, és minden csúcs (így minden él is) **különböző**.
3. **Definiálja a vonal fogalmát!**
   Olyan séta (nyílt élsorozat), amelyben minden **él** legfeljebb egyszer szerepel (csúcs ismétlődhet).
4. **Mikor nevezünk egy gráfot összefüggőnek?**
   Ha bármely két csúcsa között létezik út (a gráfban).
5. **Mi a fa definíciója?**
   Összefüggő, körmentes gráf.
6. **Hány éle van (legalább) egy $n$ csúcsú összefüggő gráfnak?**
   Legalább $n - 1$ éle.
7. **Hány éle van egy $n$ csúcsú fának?**
   Pontosan $n - 1$ éle.
8. **Hány éle van egy $n$ csúcsú teljes gráfnak?**
   $\binom{n}{2} = \frac{n(n-1)}{2}$ éle.
9. **Mi a komponens definíciója?**
   Egy gráf maximális összefüggő részgráfja (az „elérhető úton” ekvivalenciareláció ekvivalenciaosztályai által feszített részgráfok).
10. **Hány éle lehet egy $n$ csúcsú körmentes gráfnak (erdőnek)?**
    Legfeljebb $n - 1$ éle (pontosan $n - c$, ahol $c$ a komponensek száma).
11. **Mi az a feszítő részgráf?**
    Olyan $H \subseteq G$ részgráf, amelynek csúcshalmaza megegyezik az eredeti gráf csúcshalmazával ($V(H) = V(G)$).
12. **Milyen gráfoknak van feszítő fája?**
    Pontosan az **összefüggő** gráfoknak.
13. **Milyen gráfoknak van feszítő útja?**
    A Hamilton-utat tartalmazó gráfoknak (erre nem ismert egyszerű szükséges és elégséges jellemzés; szükséges például az összefüggőség és $c(G - S) \le |S| + 1$).
14. **Mit nevezünk Hamilton-körnek?**
    A gráf minden csúcsán pontosan egyszer áthaladó (feszítő) kört.
15. **Milyen szükséges feltételt ismer Hamilton-kör létezésére?**
    Ha $G$ tartalmaz Hamilton-kört, akkor minden $\emptyset \neq S \subsetneq V(G)$ csúcshalmaz elhagyása után a maradék $G - S$ gráfnak legfeljebb $|S|$ komponense van: $c(G - S) \le |S|$. (Speciálisan $G$ 2-szeresen összefüggő, $\delta(G) \ge 2$.)
16. **Milyen elégséges feltételt ismer Hamilton-kör létezésére?**
    **Dirac tétele:** Ha egy $n \ge 3$ csúcsú egyszerű gráfban minden csúcs foka legalább $n/2$, akkor van Hamilton-köre. (**Ore tétele:** Ha bármely két nem szomszédos csúcs fokszámösszege $\ge n$, akkor van Hamilton-köre.)
17. **Definiálja az Euler-körvonal (zárt Euler-vonal) fogalmát!**
    Olyan zárt vonal (körséta), amely a gráf **minden élét pontosan egyszer** tartalmazza.
18. **Definiálja az Euler-vonal (nyílt Euler-vonal) fogalmát!**
    Olyan (nem feltétlenül zárt) vonal, amely a gráf **minden élét pontosan egyszer** tartalmazza.
19. **Mit mond Euler tétele Euler-körvonal (zárt Euler-vonal) létezéséről?**
    Egy (izolált csúcsoktól eltekintve) összefüggő véges gráfnak pontosan akkor van zárt Euler-vonala, ha minden csúcsának fokszáma páros.
20. **Ismer-e szükséges és elégséges feltételt Euler-körvonal (zárt Euler-vonal) létezéséről?**
    Igen, éppen az előbbi Euler-tétel (összefüggőség az izolált csúcsokat elhagyva, és minden csúcs foka páros). (Nyílt Euler-vonal esetén pontosan $0$ vagy $2$ páratlan fokú csúcs szükséges és elégséges.)
21. **Mikor nevezünk egy gráfot síkbarajzolhatónak?**
    Ha lerajzolható a síkba úgy, hogy csúcsai különböző pontok, élei egyszerű görbék, és semelyik két él nem metszi egymást (legfeljebb közös végpontjukban találkoznak).
22. **Hány éle lehet egy síkbarajzolható $n \ge 3$ csúcsú egyszerű gráfnak?**
    Legfeljebb $3n - 6$ éle. (Háromszögmentes esetben legfeljebb $2n - 4$.)
23. **Mondja ki az Euler-formulát!**
    Összefüggő síkgráf esetén $n - e + t = 2$, ahol $n$ a csúcsok, $e$ az élek, $t$ a tartományok száma (a külső tartományt is beleszámítva). Általában, $c$ komponens esetén $n - e + t = c + 1$.
24. **Mondjon három példát síkba nem rajzolható gráfokra!**
    $K_5$, $K_{3,3}$, és például $K_6$ (vagy a Petersen-gráf, vagy $K_5$ egy élének továbbosztása).
25. **Mi egy gráf továbbosztása (soros bővítése, topologikus izomorfja)?**
    Egy él belső pontjaiba tetszőleges számú 2-fokú csúcs felvétele (az eredeti él helyett út behelyettesítése); két gráf topologikusan izomorf, ha egy közös gráf továbbosztásai.
26. **Mit mond Kuratowski tétele?**
    Egy véges gráf **pontosan akkor** síkbarajzolható, ha nem tartalmaz sem a $K_5$, sem a $K_{3,3}$ gráf továbbosztásával izomorf részgráfot.
27. **Definiálja az élkromatikus szám fogalmát!**
    A $\chi'(G)$ élkromatikus szám a legkisebb olyan $k$, ahány színnel $G$ élei kiszínezhetők úgy, hogy közös végpontú (szomszédos) élek különböző színűek legyenek.
28. **Definiálja a kromatikus szám fogalmát!**
    A $\chi(G)$ kromatikus szám a legkisebb olyan $k$, ahány színnel $G$ csúcsai kiszínezhetők úgy, hogy élen át összekötött (szomszédos) csúcsok különböző színűek legyenek.
29. **Milyen összefüggés van a maximális fokszám és a kromatikus szám között?**
    Minden gráfra $\chi(G) \le \Delta(G) + 1$ (mohó színezés); sőt **Brooks tétele** szerint összefüggő egyszerű gráfra $\chi(G) \le \Delta(G)$, kivéve ha $G$ teljes gráf vagy páratlan kör.
30. **Milyen összefüggés van a maximális fokszám és az élkromatikus szám között?**
    Egyszerű gráfra **Vizing tétele** szerint $\Delta(G) \le \chi'(G) \le \Delta(G) + 1$ (vagyis $\chi'(G)$ csak $\Delta$ vagy $\Delta + 1$ lehet).
31. **Mit tudunk síkbarajzolható gráf kromatikus számáról?**
    Minden síkbarajzolható (hurokélmentes) gráfra $\chi(G) \le 4$ (négyszíntétel; a jegyzetben bizonyítottuk a $\chi(G) \le 6$ hatszín- és a $\chi(G) \le 5$ ötszíntételt).

### Párosítások (9–16.)

9. **Definiálja a (nem feltétlenül teljes) párosítást! Mi köze van ennek valamelyik gráfparaméterhez?**
   A **párosítás** (független élhalmaz) olyan $M \subseteq E(G)$ élhalmaz, amelynek semelyik két éle nem rendelkezik közös végponttal. A maximális elemszámú párosítás mérete éppen $\nu(G)$.
10. **Definiálja a teljes párosítást (tetszőleges gráfban)!**
    Olyan $M$ párosítás, amely a gráf **minden** csúcsát lefedi (vagyis $|M| = |V(G)| / 2$).
11. **Mit mond Frobenius tétele teljes párosításokról?**
    Egy $G(A, B)$ páros gráfban ($|A| = |B|$) pontosan akkor létezik teljes párosítás, ha minden $X \subseteq A$-ra $|N(X)| \ge |X|$.
12. **Mit mond Kőnig tétele $r$-reguláris páros gráfokról (és mi köze ennek az élszínezési számhoz)?**
    Minden $r$-reguláris ($r \ge 1$) páros gráfnak van teljes párosítása. Ebből indukcióval következik, hogy minden $r$-reguláris páros gráf élei $r$ teljes párosításra bonthatók, azaz $\chi'(G) = r$, sőt minden páros gráfra $\chi'(G) = \Delta(G)$.
13. **Mit mond Hall tétele párosításokról páros gráfokban?**
    Egy $G(A, B)$ páros gráfban pontosan akkor van $A$-t fedő párosítás, ha teljesül a **Hall-feltétel**: minden $X \subseteq A$ részhalmazra $|N(X)| \ge |X|$.
14. **Mi az a javító út párosítások témakörében?**
    Egy $M$ párosításra nézve olyan út, amelynek élei felváltva $E \setminus M$-ből és $M$-ből valók (alternáló út), és mindkét végpontja $M$ által fedetlen csúcs. (Az élek cseréjével $M$ mérete 1-gyel nő.)
15. **Mondja ki a deficites Hall-tételt (ha a Hall-feltétel $d$ híján teljesül)!**
    Ha egy $G(A, B)$ páros gráfban minden $X \subseteq A$-ra $|N(X)| \ge |X| - d$ ($d \ge 0$), akkor létezik legalább $|A| - d$ élből álló párosítás (és pontosan akkor létezik ekkora párosítás, ha ez minden $X \subseteq A$-ra fennáll; vagyis $\nu(G) = |A| - \max_{X \subseteq A}(|X| - |N(X)|)$).
16. **Mondja ki Tutte tételét teljes párosítás létezéséről nem (feltétlenül) kétosztályú gráfban!**
    Egy $G$ gráfban pontosan akkor létezik teljes párosítás, ha minden $S \subseteq V(G)$ csúcshalmazra $q(G - S) \le |S|$, ahol $q(G - S)$ a $G - S$ gráf **páratlan** csúcsszámú komponenseinek száma.

### Gráfparaméterek (17–24.)

17. **Mit nevezünk független élhalmaznak, és mit nevezünk párosításnak?**
    A két fogalom **megegyezik**: olyan élhalmaz, amelyben semelyik két élnek nincs közös végpontja.
18. **Mit nevezünk független csúcshalmaznak?**
    Olyan $F \subseteq V(G)$ csúcshalmazt, amelynek semelyik két csúcsát nem köti össze él.
19. **Mit nevezünk (a csúcsokat) lefedő élhalmaznak?**
    Olyan $R \subseteq E(G)$ élhalmazt, amely minden csúcsra illeszkedik legalább egy éllel. (Akkor és csak akkor létezik, ha nincs izolált csúcs.)
20. **Mit nevezünk (az éleket) lefogó csúcshalmaznak?**
    Olyan $L \subseteq V(G)$ csúcshalmazt, amely a gráf minden éléből tartalmaz legalább egy végpontot. (Pontos komplementere a független csúcshalmaznak!)
21. **Milyen kapcsolat van a legnagyobb független ponthalmaz mérete ($\alpha$) és a legkisebb lefedő élhalmaz mérete ($\rho$) között?**
    Izolált csúcs nélküli gráfban mindig $\alpha(G) \le \rho(G)$ (minden független csúcsot külön élnek kell lefednie); páros gráfokban $\alpha(G) = \rho(G)$.
22. **Milyen kapcsolat van a legkisebb lefogó ponthalmaz mérete ($\tau$) és a legnagyobb független élhalmaz mérete ($\nu$) között?**
    Minden gráfban $\nu(G) \le \tau(G)$ (a párosítás minden élét külön lefogó csúcsnak kell lefognia); páros gráfokban Kőnig tétele szerint $\nu(G) = \tau(G)$.
23. **Mondja ki a pontokra vonatkozó Gallai-tételt ($\alpha$ és $\tau$)!**
    Minden $n$ csúcsú gráfban $\alpha(G) + \tau(G) = n$.
24. **Mondja ki az élekre vonatkozó Gallai-tételt ($\nu$ és $\rho$)!**
    Minden izolált csúcs nélküli $n$ csúcsú gráfban $\nu(G) + \rho(G) = n$.

### Többszörös összefüggőség (25–32.)

25. **Mit jelent az, hogy egy gráf $k$-szorosan pontösszefüggő?**
    $|V(G)| \ge k + 1$, és bármely $k$-nál kevesebb (azaz legfeljebb $k - 1$) csúcs elhagyása után a maradék gráf összefüggő marad.
26. **Definiálja a csúcsösszefüggőségi szám ($\kappa$) fogalmát!**
    $\kappa(G)$ a legnagyobb olyan $k \ge 0$ egész, amelyre $G$ $k$-szorosan pontösszefüggő. (Ekvivalensen: nem teljes gráfra a legkisebb elvágó csúcshalmaz mérete; $K_n$-re $\kappa(K_n) = n - 1$.)
27. **Mikor nevezünk $k$-szorosan élösszefüggőnek egy gráfot?**
    Ha bármely $k$-nál kevesebb (legfeljebb $k - 1$) él elhagyása után a gráf összefüggő marad (és $|V(G)| \ge 2$).
28. **Definiálja az élösszefüggőségi szám ($\kappa'$) fogalmát!**
    $\kappa'(G)$ a legnagyobb $k$, amelyre $G$ $k$-szorosan élösszefüggő (vagyis a legkisebb elvágó élhalmaz mérete; $K_1$-re $0$).
29. **Milyen kapcsolat van a $k$-szoros csúcsösszefüggőség és a $k$-szoros élösszefüggőség között?**
    Minden $k$-szorosan csúcsösszefüggő gráf $k$-szorosan élösszefüggő is (megfordítva nem igaz!); azaz $\kappa(G) \le \kappa'(G) \le \delta(G)$.
30. **Mutasson olyan egyszerű gráfot, amelynek minden fokszáma $4$, élösszefüggőségi száma $3$ és pontösszefüggőségi száma $2$!**
    **Nem létezik ilyen gráf!** Ha minden csúcs foka $4$ (páros), akkor bármely $(S, V \setminus S)$ vágásban a kilépő élek száma $e(S, V \setminus S) = \sum_{v \in S} d(v) - 2e(G[S]) = 4|S| - 2e(G[S])$ szükségképpen **páros**, így $\kappa'(G)$ csak páros ($0$, $2$ vagy $4$) lehet — $3$ nem!
31. **Mutasson példát ötszörösen élösszefüggő, de nem háromszorosan csúcsösszefüggő gráfra!**
    Vegyünk két $K_6$ teljes gráfot, és azonosítsuk pontosan két csúcsukat ($u$-t és $v$-t, a közös $uv$ élt egyszer véve; ez egy $10$ csúcsú egyszerű gráf). Az $\{u, v\}$ csúcspár elhagyása széteséshez vezet, tehát $\kappa(G) = 2 < 3$; ugyanakkor minden nemtriviális $(S, \bar{S})$ vágás elvág legalább egy $K_6$-ot, tehát legalább $5$ él keresztezi ($\kappa'(G) = 5$).
32. **Mondja ki Menger tételét két csúcs közötti éldiszjunkt utak számáról!**
    Egy gráf bármely két különböző $u, v$ csúcsa között az éldiszjunkt $u$–$v$ utak maximális száma megegyezik az $u$-t és $v$-t elválasztó élek minimális számával.

### Lineáris rekurziók (33–39.)

33. **Mit nevezünk másodrendű, állandó együtthatós lineáris rekurziónak?**
    Olyan $a_{n+2} = c_1 a_{n+1} + c_2 a_n$ ($n \ge 0$, $c_1, c_2 \in \mathbb{R}$ vagy $\mathbb{C}$ konstansok, $c_2 \neq 0$) típusú összefüggést (homogén esetben).
34. **Mi egy állandó együtthatós lineáris rekurzió karakterisztikus egyenlete?**
    Az $a_{n+k} = c_1 a_{n+k-1} + \dots + c_k a_n$ rekurzióhoz tartozó $q^k - c_1 q^{k-1} - \dots - c_k = 0$ algebrai egyenlet (amelyet az $a_n = q^n$ próba behelyettesítésével kapunk).
35. **Adja meg annak a másodrendű lineáris rekurziónak a megoldását, aminek karakterisztikus gyökei $q_1 = 2$ és $q_2 = 3$, továbbá $a_1 = 1$ és $a_2 = 2$!**
    $a_n = c_1 \cdot 2^n + c_2 \cdot 3^n$-ből $2c_1 + 3c_2 = 1$ és $4c_1 + 9c_2 = 2$, ahonnan $c_2 = 0$, $c_1 = \frac{1}{2}$, tehát $a_n = \frac{1}{2}\cdot 2^n = 2^{n-1}$.
36. **Adja meg annak a másodrendű lineáris rekurziónak a megoldását, aminek karakterisztikus egyenletének $q_1 = q_2 = 2$ kétszeres gyöke, továbbá $a_0 = 2$ és $a_1 = 3$!**
    $a_n = (c_1 + c_2 n)\cdot 2^n$-ből $c_1 = 2$ és $(2 + c_2)\cdot 2 = 3 \implies c_2 = -\frac{1}{2}$, tehát $a_n = \left(2 - \frac{1}{2}n\right)2^n = (4 - n)2^{n-1}$.
37. **Írjon fel olyan lineáris rekurziót, amelynek $a_n = 5 \cdot n \cdot 2^n$ a megoldása!**
    A $q = 2$ kétszeres gyök miatt $(q - 2)^2 = q^2 - 4q + 4 = 0$, így $a_{n+2} = 4a_{n+1} - 4a_n$ ($a_0 = 0$, $a_1 = 10$).
38. **Írjon fel olyan rekurziót, amelynek $a_n = 3 \cdot 2^n + 3 \cdot (-2)^n$ a megoldása!**
    A $q_1 = 2$, $q_2 = -2$ gyökök miatt $(q - 2)(q + 2) = q^2 - 4 = 0$, így $a_{n+2} = 4a_n$ ($a_0 = 6$, $a_1 = 0$).
39. **Lehet-e $a_n = n^3$ állandó együtthatós másodrendű lineáris rekurzió megoldása?**
    **Nem:** másodrendű állandó együtthatós rekurzió megoldásai $c_1 q_1^n + c_2 q_2^n$ vagy $(c_1 + c_2 n)q^n$ alakúak, így polinom megoldás foka legfeljebb $1$ lehet (míg $n^3$-hez legalább negyedrendű rekurzió, $(q - 1)^4 = 0$ szükséges).

### Catalan-számok (40–42.)

40. **Írja le az $n$-edik Catalan-szám ($C_n$) explicit képletét!**
    $C_n = \frac{1}{n + 1}\binom{2n}{n} = \binom{2n}{n} - \binom{2n}{n - 1}$ ($n \ge 0$).
41. **Mondjon egy Catalan-számokra vezető feladatot!**
    Például: $n$ pár nyitó–csukó zárójel helyes elrendezéseinek száma; konvex $(n + 2)$-szög háromszögeléseinek száma; $2n$ fős pénztár-feladat (mindig marad visszajáró); $(0, 0)$-ból $(n, n)$-be vezető, a főátlót át nem lépő rácsutak száma.
42. **Milyen rekurziónak tesznek eleget a Catalan-számok?**
    $C_0 = 1$, és minden $n \ge 0$-ra $C_{n+1} = \sum_{k=0}^{n} C_k C_{n-k} = C_0 C_n + C_1 C_{n-1} + \dots + C_n C_0$.

### Ramsey-tételkör (43–50.)

43. **Fogalmazza meg Ramsey tételét két színre!**
    Minden $k, \ell \ge 1$ egészhez létezik olyan $N$, hogy ha a $K_N$ teljes gráf éleit két színnel (pirossal és kékkel) tetszőlegesen kiszínezzük, akkor biztosan lesz benne piros $K_k$ vagy kék $K_\ell$.
44. **Definiálja az $R(k, \ell)$ Ramsey-számot!**
    Az a legkisebb $N$ pozitív egész, amelyre $K_N$ minden piros–kék élszínezésében van piros $K_k$ vagy kék $K_\ell$.
45. **Mit jelent az, hogy $R(4, 4) = 18$?**
    Azt, hogy (1) $K_{18}$ **minden** 2-élszínezésében van egyszínű $K_4$, és (2) $K_{17}$-nek **létezik** olyan 2-élszínezése (a Paley(17) gráf), amelyben nincs egyszínű $K_4$.
46. **Adjon egy (rekurzív vagy explicit) felső becslést az $R(k, \ell)$ Ramsey-számra!**
    Rekurzív: $R(k, \ell) \le R(k - 1, \ell) + R(k, \ell - 1)$ ($k, \ell \ge 2$). Explicit: $R(k, \ell) \le \binom{k + \ell - 2}{k - 1}$.
47. **Mondja ki Ramsey tételét három színre!**
    Minden $a, b, c \ge 1$ egészhez létezik olyan $N$, hogy $K_N$ éleinek bármely 3-színezésében (pl. piros, kék, zöld) van piros $K_a$, kék $K_b$ vagy zöld $K_c$.
48. **Definiálja az $R(a, b, c)$ Ramsey-számot!**
    A legkisebb olyan $N \in \mathbb{Z}^+$, amelyre $K_N$ minden 3-élszínezése tartalmaz az 1. színből $K_a$-t, a 2. színből $K_b$-t vagy a 3. színből $K_c$-t.
49. **Mit jelent az, hogy $R(3, 3, 3) = 17$?**
    $K_{17}$ minden 3-élszínezésében van egyszínű háromszög, de $K_{16}$-nak létezik egyszínű háromszöget nem tartalmazó 3-élszínezése.
50. **Mondja ki Schur tételét az $x + y = z$ egyenletet kielégítő egyszínű számhármasokról!**
    Minden $r \ge 1$ színeszámhoz létezik olyan $N$ (például $N = R(\underbrace{3, \dots, 3}_{r}) - 1$), hogy $\{1, 2, \dots, N\}$ elemeinek bármely $r$-színezésében léteznek egyszínű $x, y, z$ számok (nem feltétlenül különbözők), amelyekre $x + y = z$.

### Turán-tételkör (51–56.)

51. **Hány éle lehet egy háromszöget nem tartalmazó $n$ csúcsú egyszerű gráfnak? (Mantel tétele)**
    Legfeljebb $\left\lfloor \frac{n^2}{4} \right\rfloor$ éle (egyenlőség pontosan a $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$ teljes páros gráfra áll fenn).
52. **Mit nevezünk $r$-osztályú gráfnak, és mit teljes $r$-osztályú gráfnak?**
    $r$-osztályú, ha csúcshalmaza felbontható $r$ páronként diszjunkt független halmazra (osztályra), azaz osztályon belül nincs él. **Teljes** $r$-osztályú, ha különböző osztályokban lévő bármely két csúcsot összeköt él.
53. **Definiálja a $T(n, r)$ Turán-gráfot!**
    Az az $n$ csúcsú teljes $r$-osztályú gráf, amelyben az $r$ osztály mérete a lehető legegyenletesebb (bármely két osztály elemszáma legfeljebb $1$-gyel tér el, azaz $\lfloor n/r \rfloor$ és $\lceil n/r \rceil$).
54. **Mondja ki Turán tételét $K_{r+1}$-et nem tartalmazó gráf élszámáról!**
    Minden $n$ csúcsú, $K_{r+1}$-mentes egyszerű gráfnak legfeljebb annyi éle van, mint a $T(n, r)$ Turán-gráfnak, és egyenlőség pontosan $G \cong T(n, r)$ esetén teljesül.
55. **Hány éle van a $T(10, 5)$ Turán-gráfnak?**
    Az $5$ osztály mindegyike $2$ elemű, így $e(T(10, 5)) = \binom{10}{2} - 5\binom{2}{2} = 45 - 5 = 40$ (vagy $\binom{5}{2} \cdot 2 \cdot 2 = 40$).
56. **Rajzolja le a $T(11, 4)$ Turán-gráfot!**
    A $11$ csúcsot $4$ osztályba osztjuk $3, 3, 3, 2$ elemszámokkal ($11 = 3 + 3 + 3 + 2$), osztályon belül egyetlen élt sem húzunk be, különböző osztályok között pedig az összes lehetséges élt behúzzuk (összesen $\binom{11}{2} - 3\binom{3}{2} - \binom{2}{2} = 55 - 9 - 1 = 45$ él).

### Halmazrendszerek (57–62.)

57. **Mit nevezünk Sperner-rendszernek?**
    Egy $[n]$ alaphalmaz részhalmazainak olyan $\mathcal{F} \subseteq 2^{[n]}$ családját (antiláncát), amelyben semelyik halmaz nem részhalmaza egy másiknak ($A, B \in \mathcal{F},\ A \neq B \implies A \not\subset B$).
58. **Mondja ki Sperner tételét Sperner-rendszerek maximális méretéről!**
    Egy $n$ elemű alaphalmaz feletti $\mathcal{F}$ Sperner-rendszer mérete legfeljebb $\binom{n}{\lfloor n/2 \rfloor}$.
59. **Mondjon egy példát maximális méretű Sperner-rendszerre páros ($2n$) elemszámú alaphalmaz esetén!**
    Az összes $n$ elemű részhalmaz családja: $\binom{[2n]}{n}$ (mérete $\binom{2n}{n}$, és ez az egyetlen maximális Sperner-rendszer).
60. **Mondjon egy példát maximális méretű Sperner-rendszerre páratlan ($2n + 1$) elemszámú alaphalmaz esetén!**
    Az összes $n$ elemű részhalmaz családja $\binom{[2n+1]}{n}$, vagy az összes $(n + 1)$ elemű részhalmaz családja $\binom{[2n+1]}{n+1}$ (mindkettő mérete $\binom{2n+1}{n} = \binom{2n+1}{n+1}$).
61. **Mit nevezünk metsző halmazrendszernek?**
    Olyan $\mathcal{F}$ halmazrendszert, amelyben bármely két halmaz metszete nemüres: $\forall A, B \in \mathcal{F} : A \cap B \neq \emptyset$.
62. **Mondja ki Erdős–Ko–Rado tételét azonos méretű halmazokat tartalmazó metsző halmazrendszerekről!**
    Ha $1 \le k \le \frac{n}{2}$, és $\mathcal{F} \subseteq \binom{[n]}{k}$ metsző halmazrendszer ($n$ elemű alaphalmaz $k$ elemű részhalmazaiból), akkor $|\mathcal{F}| \le \binom{n - 1}{k - 1}$ (egyenlőség például egy rögzített elemet tartalmazó összes $k$-elemű részhalmazra áll fenn).

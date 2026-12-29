<!-- Generated file, do not edit! Source: Kombinatorika 1/Jegyzet/, regenerate with: make concat -->

# Kombinatorika 1 Tankönyv

### Leszámlálás és gráfelmélet lépésről lépésre — az előadás jegyzetei alapján

**Sziklai Péter előadásai alapján**

---

> *„Számolni nem úgy kell, hogy egyenként végigszámoljuk a dolgokat, hanem úgy, hogy megértjük, hogyan épülnek fel.”*

---

## Előszó

A Kombinatorika 1 előadáshoz nincs hivatalos jegyzet. Ez a könyv **Sziklai Péter** (ELTE TTK, Számítógéptudományi Tanszék) előadásainak kézírásos jegyzeteiből született, és ugyanazt az utat járja be, **ugyanabban a sorrendben**, ahogyan az előadás haladt: a leszámlálás alapelveitől a binomiális együtthatókon, a logikai szitán, a rekurziókon és a Catalan-számokon át a gráfelmélet fejezeteiig (fák, feszítőfák, Prüfer-kód, fokszámsorozatok, Euler-séták, Hamilton-körök, csúcs- és élszínezések, a síkbarajzolható gráfok és az Euler-formula, a gömbre és tóruszra rajzolt gráfok, a szabályos testek, a tartományok színezése és a duális gráf, a független és lefogó csúcs- és élhalmazok, a párosítások: a Hall-, a Frobenius-, a Tutte- és a Kőnig-tétel, a deficites Hall-tétel és a stabil párosítások), majd a negyedik részben a többszörös összefüggőség és Menger tételei (irányított és irányítatlan változatban is), a Ramsey-tételkör (beleértve az alsó és aszimmetrikus becsléseket, a végtelen és a többszínű esetet, valamint a Schur-tételt) és a Turán-tételkör, végül a halmazrendszerek (Sperner, Erdős–Ko–Rado, Bollobás) és a lineáris algebrai módszer. Az anyag felépítése, a tárgyalás rendje, a tételek és bizonyítások az ő előadásait követik; az érdem az övé, az esetleges hibák a feldolgozásból erednek.

A könyv azonban nem csupán a jegyzet letisztázott változata. Az előadáson sok minden szóban hangzik el, vagy csak egy rajz utal rá; itt ezeket a lépéseket kiírtuk. Minden új fogalom előtt igyekeztünk megmutatni, milyen kérdés teszi szükségessé, utána pedig példákon kipróbáltuk.

### A szürke dobozok

Az előadáson nem minden állítás kapott bizonyítást: némelyiket csak tényként mondtuk ki, egy másik bizonyítását házi feladatnak hagytuk, egy harmadiknál pedig elhangzott, hogy „most nem nézzük meg”. Ezeket a bizonyításokat **kiegészítésként** megírtuk, de világosszürke háttérrel elkülönítettük a szöveg többi részétől, például így:

::: kiegeszites
**Kiegészítés.** Az ilyen dobozok tartalma *nem hangzott el* az előadáson. Az ott kimondott tételek bizonyítását, illetve a kimondott tényekhez szükséges hiányzó lépéseket tartalmazzák. Első olvasáskor átugorhatók, de vizsgára készülve érdemes őket is végigolvasni: gyakran éppen ezekben derül ki, *miért* igaz valami.
:::

Ami szürke háttér nélkül szerepel, az az előadás anyaga, legfeljebb részletesebben kifejtve.

### Hogyan használjuk ezt a könyvet?

**Lassan és ceruzával.** A kombinatorikában a legtöbb hiba abból adódik, hogy valamit kétszer vagy egyszer sem számolunk meg. Ezért minden képletet érdemes kis esetekre ($n = 1, 2, 3$) kézzel is ellenőrizni.

**A gyakorlattal együtt.** A feladatokat a *Kombinatorika 1 Gyakorlat Feladatsorok* gyűjtemény tartalmazza, a megoldásokat a *Kombinatorika 1 Gyakorlat Megoldások*. Ez a könyv az elméleti hátteret adja hozzájuk.

### A könyvben használt jelölések

- **Definíció**, **Tétel**, **Állítás**, **Lemma**, **Következmény** — a szokásos értelemben. A definíciókat és a tételeket behúzott blokkban szedtük.
- **Bizonyítás** — végét a $\blacksquare$ jel mutatja.
- $[n] = \{1, 2, \dots, n\}$, továbbá $|A|$ az $A$ véges halmaz elemszáma.
- $n! = 1 \cdot 2 \cdots n$, és megállapodás szerint $0! = 1$.
- $\lceil x \rceil$ az $x$ felső egészrésze (a legkisebb egész, amely $\ge x$), $\lfloor x \rfloor$ az alsó egészrésze.

---

# I. RÉSZ: LESZÁMLÁLÁS

A kombinatorika a véges struktúrák tudománya. Ebben a félévben három nagy területével ismerkedünk meg:

- **leszámlálás**: hányféleképpen lehet valamit megtenni, hány adott tulajdonságú objektum van;
- **gráfelmélet**: pontok és az őket összekötő vonalak rendszereinek vizsgálata;
- **halmazrendszerek**: egy alaphalmaz részhalmazainak családjai.

Az első három rész a leszámlálással és a gráfelmélettel foglalkozik; a negyedik rész végén, a Sperner-, az Erdős–Ko–Rado- és a Bollobás-tételnél jutunk el a halmazrendszerekhez.

Az első rész a leszámlálásról szól. A kérdések egyszerűen hangzanak („hány átlója van egy konvex 100-szögnek?”, „hányféleképpen ülhet le öt házaspár egy kerek asztal köré?”), a válaszhoz azonban rendszerezett gondolkodásra van szükség. Ennek az eszköztárát építjük fel.

## 1. A leszámlálás alapelvei

Minden leszámlálási feladat mögött néhány egészen egyszerű elv áll. Az előadáson ezeket a négy alapművelet jelével foglaltuk össze — érdemes így megjegyezni őket.

### (+) Esetszétválasztás

Ha a megszámlálandó dolgok néhány **diszjunkt** csoportra bonthatók, akkor elég a csoportokat külön-külön megszámolni, és az eredményeket összeadni:
$$A = A_1 \cup A_2 \cup \dots \cup A_k, \quad A_i \cap A_j = \emptyset \ (i \ne j) \implies |A| = |A_1| + |A_2| + \dots + |A_k|.$$

*Példa.* Hány olyan legfeljebb háromjegyű pozitív egész van, amelynek minden jegye páratlan? Válasszuk szét az eseteket a jegyek száma szerint: egyjegyű $5$, kétjegyű $5 \cdot 5 = 25$, háromjegyű $5^3 = 125$ ilyen szám van (a szorzásról lásd alább), összesen $5 + 25 + 125 = 155$. A lényeg az, hogy a csoportok **ne fedjék egymást**, és **együtt mindent lefedjenek**.

### (−) Dobjuk ki a rosszat!

Gyakran könnyebb az *összes* esetet megszámolni, majd levonni belőle a *rosszakat*:
$$|\text{jó}| = |\text{összes}| - |\text{rossz}|.$$

*Példa.* Hány olyan négyjegyű szám van, amelyben előfordul a $7$-es számjegy? Az összes négyjegyű szám $9000$. A „rosszak” azok, amelyekben nincs $7$-es: az első jegy $8$-féle lehet (nem $0$ és nem $7$), a többi $9$-féle, ez $8 \cdot 9^3 = 5832$. A válasz tehát $9000 - 5832 = 3168$. (A $8 \cdot 9^3$ szorzat a következő elvet használta.)

### (×) Független választás

Ha egy objektumot lépésenként választunk ki, és **minden lépésben ugyanannyi lehetőség van, függetlenül attól, hogy korábban mit választottunk**, akkor a lehetőségek száma a lépésenkénti lehetőségszámok szorzata.

*Példa.* Három ingből és négy nadrágból $3 \cdot 4 = 12$-féle öltözék állítható össze.

Figyeljük meg a pontos feltételt: nem az kell, hogy a választások „ne hassanak egymásra”, hanem az, hogy a lehetőségek **száma** ne függjön a korábbi választásoktól. A négyjegyű számos példában az első jegy $8$-féle volt, a második jegy $9$-féle — és ez a $9$ akkor is $9$, ha az első jegy $1$, és akkor is, ha $8$.

### (/) A tehénszabály

> **Tehénszabály.** Ha minden objektumot pontosan ugyanannyiszor, mondjuk $d$-szer számoltunk meg, akkor a kapott számot $d$-vel osztva megkapjuk az objektumok számát.

A név onnan ered, hogy egy legelőn a tehenek számát úgy is meghatározhatjuk, hogy megszámoljuk a lábakat, és elosztjuk $4$-gyel. A lényeges feltétel az, hogy **mindegyik** tehénnek $4$ lába legyen: ha egyeseket kétszer, másokat háromszor számoltunk, akkor az osztás nem segít.

*Példa.* Hány átlója van egy konvex $n$-szögnek? Minden csúcsból $n - 3$ átló indul (önmagához és a két szomszédjához nem húzunk átlót). Ez összesen $n(n-3)$ — de így minden átlót **pontosan kétszer** számoltunk, mindkét végpontjánál egyszer. A tehénszabály szerint az átlók száma
$$\frac{n(n-3)}{2}.$$

## 2. Bizonyítási módszerek, a skatulyaelv és a bijekció-elv

A kombinatorikában a legtöbb állítás egyszerűen hangzik, és kis esetekben könnyen ellenőrizhető. A vizsgán és a könyvben azonban **bizonyítást** várunk: olyan érvelést, amely *minden* esetre működik, nem csak a kipróbáltakra. Mielőtt továbblépnénk, összefoglaljuk azokat az alapvető bizonyítási sémákat, amelyeket a félév során újra és újra használni fogunk.

### Szükséges és elégséges feltétel

A matematikai állítások jelentős része „ha $A$, akkor $B$” alakú; ezt röviden $A \Rightarrow B$-vel jelöljük.

> **Definíció.** Ha $A \Rightarrow B$ igaz, akkor azt mondjuk, hogy
>
> - $B$ **szükséges feltétele** $A$-nak (ha $B$ nem teljesül, $A$ sem teljesülhet);
> - $A$ **elégséges feltétele** $B$-nek (ha $A$ teljesül, abból már következik $B$).
>
> Ha $A \Rightarrow B$ és $B \Rightarrow A$ is igaz, akkor $A$ **szükséges és elégséges feltétele** $B$-nek; ezt így írjuk: $A \iff B$, és így mondjuk: „$B$ **pontosan akkor** teljesül, ha $A$”.

*Példa.* Ha egy egész szám osztható $6$-tal, akkor osztható $3$-mal is. A $3$-mal való oszthatóság tehát **szükséges** feltétele a $6$-tal való oszthatóságnak, de nem elégséges: a $9$ osztható $3$-mal, $6$-tal viszont nem. Ezzel szemben „$n$ páros” szükséges és elégséges feltétele annak, hogy $n^2$ páros legyen.

Vigyázzunk: egy állítás **megfordítása** ($B \Rightarrow A$) nem következik magából az állításból. Ezzel szemben a **kontrapozíciója**, „ha nem $B$, akkor nem $A$”, mindig egyenértékű vele: ha $6 \mid n$-ből következik $3 \mid n$, akkor $3 \nmid n$-ből következik $6 \nmid n$.

A könyv legtöbb fontos tétele „pontosan akkor” alakú (Euler tétele az Euler-körsétáról, a Hall-tétel, a Tutte-tétel…). Ezeket mindig **két irányban** bizonyítjuk: a $\Rightarrow$ irány a feltétel *szükségességét*, a $\Leftarrow$ irány az *elégségességét* mutatja meg. Gyakran az egyik irány könnyű, a másik nehéz. Más tételek csak elégséges feltételt adnak (ilyen lesz Dirac tétele a Hamilton-körökről), és ilyenkor a feltétel nem teljesülése még semmit sem bizonyít.

### Indirekt bizonyítás

Az **indirekt bizonyításban** feltesszük, hogy a bizonyítandó állítás **nem** igaz, és ebből ellentmondásra jutunk. Mivel igaz feltevésből nem következhet ellentmondás, a kiinduló feltevés hamis volt — vagyis az állítás igaz.

> **Tétel (Eukleidész).** Végtelen sok prímszám van.

*Bizonyítás (indirekt).* Tegyük fel, hogy csak véges sok prím van: $p_1, p_2, \dots, p_k$. Tekintsük az
$$N = p_1 p_2 \cdots p_k + 1$$
számot. Mivel $N \ge 2$, van prímosztója, és ez a feltevés szerint valamelyik $p_i$. De $p_i$ osztja a $p_1 \cdots p_k$ szorzatot is, tehát a különbségüket, $1$-et is — ellentmondás. $\blacksquare$

A skatulyaelv bizonyítása (lásd alább) is indirekt, és a gráfelméletben szinte minden „nincs ilyen” vagy „biztosan van ilyen” típusú állítást így bizonyítunk.

### Teljes indukció

Tegyük fel, hogy minden $n \ge 1$ egészre adott egy $P(n)$ állítás, és szeretnénk mindegyiket bizonyítani.

> **A teljes indukció elve.** Ha
>
> 1. $P(1)$ igaz (**kezdő lépés**), és
> 2. minden $n \ge 1$ esetén $P(n)$-ből következik $P(n+1)$ (**indukciós lépés**),
>
> akkor $P(n)$ minden $n \ge 1$-re igaz.

Szemléletesen: ha az első dominó eldől, és minden dominó magával rántja a következőt, akkor mind eldől. A kezdőpont $1$ helyett bármely $n_0$ egész lehet (például $0$).

*Példa.* Minden $n \ge 1$-re
$$1 + 2 + \dots + n = \frac{n(n+1)}{2}.$$
*Bizonyítás.* $n = 1$-re mindkét oldal $1$. Ha az állítás igaz $n$-re, akkor
$$1 + 2 + \dots + n + (n+1) = \frac{n(n+1)}{2} + (n+1) = \frac{(n+1)(n+2)}{2},$$
ami éppen az állítás $n + 1$-re. $\blacksquare$

*Példa (a sík felosztása).* Hány részre osztja a síkot $n$ **általános helyzetű** egyenes (semelyik kettő nem párhuzamos, és semelyik három nem megy át egy ponton)? Jelölje ezt $r_n$; $r_0 = 1$, $r_1 = 2$, $r_2 = 4$, $r_3 = 7$. Ha már $n$ egyenes meg van rajzolva, az $(n+1)$-edik egyenes a többit $n$ különböző pontban metszi, ezek az új egyenest $n + 1$ darabra vágják, és minden darab egy meglevő tartományt kettévág. Tehát $r_{n+1} = r_n + (n+1)$, és az előző példa szerint indukcióval
$$r_n = 1 + (1 + 2 + \dots + n) = 1 + \frac{n(n+1)}{2}.$$
Ez a gondolatmenet — *a mennyiséget az eggyel kisebb esetből fejezzük ki* — a II. részben a rekurziókkal folytatódik.

Gyakran kényelmesebb az **erős** (más néven teljes) indukció: az indukciós lépésben nemcsak $P(n)$-et, hanem az összes $P(1), \dots, P(n)$ állítást feltételezhetjük $P(n+1)$ bizonyításához. Például így látható be, hogy **minden $n \ge 2$ egész felbontható prímek szorzatára**: ha $n$ prím, kész vagyunk; ha nem, akkor $n = ab$, ahol $2 \le a, b < n$, és az indukciós feltevés szerint $a$ is, $b$ is prímek szorzata, tehát $n$ is.

*Egy tanulságos hiba.* „Minden ló egyforma színű.” „Bizonyítás”: egy lóra igaz. Ha $n + 1$ ló közül elhagyjuk az elsőt, a maradék $n$ egyforma színű; ha az utolsót hagyjuk el, a maradék $n$ ismét egyforma színű; a két csoport közös lovai miatt tehát mind az $n + 1$ egyforma színű. — A hiba: az indukciós lépés $n = 1$-ről $n = 2$-re **nem** működik, mert ekkor a két csoportnak nincs közös eleme. Az indukciós lépésnek **minden** $n$-re helyesnek kell lennie.

### A skatulyaelv

Az 1. szakasz elvei *pontos* értéket adtak. A skatulyaelv ezzel szemben *létezést* bizonyít: azt mondja meg, hogy valami biztosan bekövetkezik, de azt nem, hogy hol.

> **Skatulyaelv (egyszerű alak).** Ha $n$ skatulyába $n$-nél több golyót teszünk, akkor lesz olyan skatulya, amelyben egynél több golyó van.

> **Skatulyaelv (általános alak).** Ha $n$ skatulyába $k \cdot n$-nél több golyót teszünk, akkor lesz olyan skatulya, amelyben $k$-nál több, vagyis legalább $k + 1$ golyó van.

Az egyszerű alak a $k = 1$ eset.

::: kiegeszites
**Kiegészítés — a skatulyaelv bizonyítása.** Elég az általános alakot igazolni. Tegyük fel indirekt, hogy minden skatulyában legfeljebb $k$ golyó van. Az esetszétválasztás elve szerint (a golyókat aszerint csoportosítva, hogy melyik skatulyában vannak) a golyók száma ekkor legfeljebb
$$\underbrace{k + k + \dots + k}_{n \text{ darab}} = k \cdot n,$$
ami ellentmond annak, hogy $k \cdot n$-nél több golyó van. $\blacksquare$
:::

*Példa.* Bármely $n + 1$ egész szám között van kettő, amelyek különbsége osztható $n$-nel. Valóban: a skatulyák legyenek az $n$-nel való osztási maradékok ($0, 1, \dots, n-1$), a golyók a számok. Mivel $n + 1 > n$, van két szám azonos maradékkal, és ezek különbsége osztható $n$-nel.

*Példa.* Egy $25$ fős csoportban biztosan van három ember, akik ugyanabban a hónapban születtek: $12$ skatulya (hónap), $25 > 2 \cdot 12$ golyó, tehát valamelyik hónapra legalább $3$ születésnap jut.

### A bijekció-elv

> **Bijekció-elv (kölcsönösen egyértelmű megfeleltetés).** Ha az $A$ és $B$ véges halmazok elemei között van kölcsönösen egyértelmű megfeleltetés (bijekció), akkor $|A| = |B|$.

Ez kézenfekvőnek tűnik, mégis a leszámlálás egyik leghatékonyabb eszköze. Ha egy halmaz elemeit nehéz közvetlenül megszámolni, keressünk egy másik halmazt, amelynek elemei kölcsönösen egyértelműen megfeleltethetők az elsőéinek, és amelyet *könnyű* megszámolni.

*Példa.* Hány részhalmaza van az $[n] = \{1, \dots, n\}$ halmaznak? Feleltessük meg minden $H \subseteq [n]$ részhalmaznak azt a $0$–$1$ sorozatot, amelynek $i$-edik jegye $1$, ha $i \in H$, és $0$, ha $i \notin H$. Például $n = 5$ esetén a $\{2, 3, 5\}$ részhalmaznak a $01101$ sorozat felel meg. Ez kölcsönösen egyértelmű megfeleltetés, a $0$–$1$ sorozatokat pedig a független választás elvével könnyű megszámolni: minden jegy $2$-féle, tehát $2^n$ sorozat van. Így az $[n]$ halmaznak $2^n$ részhalmaza van.

A félév során a bijekció-elv újra és újra előkerül: a Catalan-számoknál (15. szakasz) és a Prüfer-kódnál (26. szakasz) is ez lesz a kulcs.

## 3. Permutációk és variációk

Ebben és a következő két szakaszban a középiskolából ismert alapvető leszámlálási képleteket foglaljuk össze. Az előadáson a képletek elhangzottak, a levezetésük azonban nem; ezeket a szürke dobozokban pótoljuk. Mindegyik az 1. szakasz négy elvének közvetlen alkalmazása.

### Permutációk

> **Ismétlés nélküli permutáció.** $n$ különböző elemet $n!$-féleképpen lehet sorba rendezni.

::: kiegeszites
**Kiegészítés — bizonyítás.** Független választás: az első helyre $n$ elem közül választhatunk, a másodikra a maradék $n - 1$ közül, …, az utolsó helyre $1$ marad. Minden lépésben a lehetőségek *száma* független attól, hogy korábban mit választottunk, ezért a sorrendek száma $n(n-1)\cdots 1 = n!$. $\blacksquare$
:::

> **Ismétléses permutáció.** Ha $n_1$ darab egyforma első típusú, $n_2$ darab egyforma második típusú, …, $n_k$ darab egyforma $k$-adik típusú elemünk van, akkor ezek sorrendjeinek száma
> $$\frac{(n_1 + n_2 + \dots + n_k)!}{n_1!\, n_2! \cdots n_k!}.$$

::: kiegeszites
**Kiegészítés — bizonyítás (tehénszabály).** Legyen $n = n_1 + \dots + n_k$. Különböztessük meg ideiglenesen az egyforma elemeket is (például számozzuk meg őket). Így $n$ különböző elemünk lesz, ezek sorrendjeinek száma $n!$. Ha a számozást töröljük, egy-egy „valódi” sorrendet többször is megkaptunk: annyiszor, ahányféleképpen az első típusú elemek számozását ($n_1!$-féle), a második típusúakét ($n_2!$-féle), … permutálhatjuk. Ez **minden** valódi sorrendre ugyanannyi, nevezetesen $n_1!\, n_2! \cdots n_k!$, tehát a tehénszabály szerint ezzel osztani kell. $\blacksquare$
:::

*Példa.* A KOMBINATORIKA szó $13$ betűből áll: K, O, I, A kétszer-kétszer, M, B, N, T, R egyszer-egyszer. Az anagrammák (betűsorrendek) száma
$$\frac{13!}{2!\,2!\,2!\,2!} = \frac{6\,227\,020\,800}{16} = 389\,188\,800.$$

### Variációk

> **Ismétlés nélküli variáció.** Ha $n$ különböző elemből $k$ darabot ($k \le n$) választunk ki sorba rendezve, akkor a lehetőségek száma
> $$n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}.$$

> **Ismétléses variáció.** Ha $n$-féle elemből választunk $k$-szor egymás után, és ugyanaz az elem többször is választható, akkor a lehetőségek száma $n^k$.

::: kiegeszites
**Kiegészítés — bizonyítás.** Mindkettő a független választás elve. Ismétlés nélkül az első helyre $n$, a másodikra $n - 1$, …, a $k$-adikra $n - k + 1$ lehetőség van, és
$$n(n-1)\cdots(n-k+1) = \frac{n(n-1)\cdots(n-k+1)\cdot(n-k)!}{(n-k)!} = \frac{n!}{(n-k)!}.$$
Ismétléssel mind a $k$ helyre $n$-féle elem kerülhet, ez $n \cdot n \cdots n = n^k$. $\blacksquare$
:::

*Példa.* Egy $20$ fős futóversenyen az első három hely $20 \cdot 19 \cdot 18 = 6840$-féleképpen alakulhat. Egy $4$ jegyű PIN-kód $10^4$-féle lehet.

## 4. Kombinációk és a binomiális együtthatók

Most olyan kiválasztásokat számolunk, amelyekben a **sorrend nem számít**.

> **Kérdés.** Adott $n$ különböző elem. Hányféleképpen választhatunk ki közülük $k$ darabot, ha a kiválasztás sorrendje nem számít? (Más szóval: hány $k$ elemű részhalmaza van egy $n$ elemű halmaznak?)

Az előző szakasz szerint, ha a sorrend számítana, a válasz $n(n-1)\cdots(n-k+1)$ volna. Ebben a számolásban azonban minden $k$ elemű részhalmazt többször is megkaptunk: annyiszor, ahányféleképpen az elemeit sorba lehet rendezni, vagyis **mindegyiket pontosan $k!$-szor**. A tehénszabály szerint tehát a $k$ elemű részhalmazok száma
$$\frac{n(n-1)\cdots(n-k+1)}{k!} = \frac{n!}{(n-k)!\,k!}.$$

> **Definíció (binomiális együttható).** Legyen $0 \le k \le n$ egész. Az
> $$\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$$
> számot **binomiális együtthatónak** nevezzük (olvasd: „$n$ alatt a $k$”). Ez egy $n$ elemű halmaz $k$ elemű részhalmazainak száma.

A név a 6. szakaszban kimondandó binomiális tételből származik. Kényelmes megállapodás, hogy $k < 0$ vagy $k > n$ esetén $\binom{n}{k} = 0$ (ennyi elemű részhalmaz nincs).

Az előadáson a binomiális együtthatók három alapvető tulajdonsága hangzott el.

> **Állítás.** Minden $n \ge 0$ és $0 \le k \le n$ esetén
>
> 1. $\binom{n}{0} = \binom{n}{n} = 1$;
> 2. $\binom{n}{k} = \binom{n}{n-k}$ (szimmetria);
> 3. ha $n \ge 1$ és $1 \le k \le n$, akkor $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ (Pascal-szabály).

::: kiegeszites
**Kiegészítés — bizonyítás.** Mindhárom állítást kétféleképpen is igazoljuk: számolással és „kombinatorikusan”, vagyis annak alapján, hogy mit számol meg a két oldal. A második módszer a fontosabb, mert megmutatja, *miért* igaz az azonosság.

1. *Számolással:* $\frac{n!}{0!\,n!} = 1$. *Kombinatorikusan:* $0$ elemű részhalmaz egy van (az üres halmaz), $n$ elemű is egy (az egész halmaz).

2. *Számolással:* a definícióban $k$ és $n - k$ szerepe szimmetrikus: $\binom{n}{n-k} = \frac{n!}{(n-k)!\,(n-(n-k))!} = \frac{n!}{(n-k)!\,k!}$. *Kombinatorikusan:* a $H \mapsto [n] \setminus H$ megfeleltetés (komplementerképzés) bijekció a $k$ elemű és az $n - k$ elemű részhalmazok között, mert kétszer alkalmazva visszaadja $H$-t. A bijekció-elv szerint a kettő száma egyenlő. Szemléletesen: kiválasztani azt a $k$ elemet, amelyet *elviszünk*, ugyanaz, mint kiválasztani azt az $n - k$-t, amelyet *otthagyunk*.

3. *Kombinatorikusan:* osszuk két csoportba az $[n]$ halmaz $k$ elemű részhalmazait aszerint, hogy tartalmazzák-e az $n$ elemet (esetszétválasztás).
   - Ha **tartalmazzák**, akkor a többi $k - 1$ elemüket az $[n-1]$ halmazból kell választani: ez $\binom{n-1}{k-1}$ lehetőség.
   - Ha **nem tartalmazzák**, akkor mind a $k$ elemük az $[n-1]$ halmazból kerül ki: $\binom{n-1}{k}$ lehetőség.

   A két csoport diszjunkt, és együtt mindent lefed, így $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$. (A $k = n$ esetben a második tag $\binom{n-1}{n} = 0$, ami a megállapodásunkkal összhangban van.)

   *Számolással* ($1 \le k \le n - 1$ esetén): közös nevezőre hozva
   $$\binom{n-1}{k-1} + \binom{n-1}{k} = \frac{(n-1)!}{(k-1)!\,(n-k)!} + \frac{(n-1)!}{k!\,(n-1-k)!} = \frac{(n-1)!\,\big(k + (n-k)\big)}{k!\,(n-k)!} = \frac{n!}{k!\,(n-k)!}. \ \blacksquare$$
:::

## 5. Ismétléses kombináció

> **Kérdés.** Egy fagyizóban $n$-féle fagylalt kapható. Hányféleképpen kérhetünk $k$ gombócot, ha egy fajtából több gombóc is lehet, és a gombócok sorrendje nem számít?

Itt a kiválasztott „elemek” ismétlődhetnek, ezért a $\binom{n}{k}$ képlet nem alkalmazható. Az előadáson egy szép ötlettel oldottuk meg a feladatot, amely a bijekció-elvre épül.

**Az ötlet.** Rendezzük a fajtákat sorba ($1., 2., \dots, n.$ fajta), és egy rendelést írjunk le így: először annyi pöttyöt (●) rajzolunk, ahány gombócot az 1. fajtából kérünk, aztán egy elválasztó vonalat (|), majd annyi pöttyöt, ahány gombócot a 2. fajtából kérünk, aztán újra elválasztót, és így tovább. Például $n = 5$ fajta és $k = 7$ gombóc esetén a
$$\bullet\,\bullet \;|\; \;|\; \bullet\,\bullet\,\bullet \;|\; \bullet \;|\; \bullet$$
jelsorozat azt a rendelést jelenti, amelyben az 1. fajtából $2$, a 2.-ból $0$, a 3.-ból $3$, a 4.-ből és az 5.-ből $1$-$1$ gombócot kérünk.

Minden ilyen jelsorozat **$k$ pöttyből és $n - 1$ elválasztóból** áll ($n$ fajtát $n - 1$ vonal választ el), és megfordítva: minden olyan sorozat, amely $k$ pöttyből és $n - 1$ vonalból áll, pontosan egy rendelést ír le. Ez tehát kölcsönösen egyértelmű megfeleltetés a rendelések és az ilyen jelsorozatok között.

A jelsorozatokat már könnyű megszámolni: összesen $k + n - 1$ hely van, és ezek közül kell kiválasztani azt a $k$-t, ahová pötty kerül (a többi helyre elválasztó jön). A válasz tehát
$$\frac{(k+n-1)!}{k!\,(n-1)!} = \binom{k + n - 1}{k}.$$

> **Tétel (ismétléses kombináció).** Ha $n$-féle elemből $k$ darabot választunk ki úgy, hogy egy elem többször is választható, és a sorrend nem számít, akkor a lehetőségek száma
> $$\binom{n + k - 1}{k}.$$

*Példa.* $4$-féle fagyiból $3$ gombócot $\binom{6}{3} = 20$-féleképpen kérhetünk.

**Másik szemlélet.** Ugyanez a szám adja meg az $x_1 + x_2 + \dots + x_n = k$ egyenlet nemnegatív egész megoldásainak számát is: $x_i$ az $i$-edik fajtából kért gombócok száma.

### Pénzosztás

Ugyanez a feladat sokszor „pénzosztás” alakban jelenik meg.

> **Feladat.** Hányféleképpen oszthatunk szét $k$ egyforma gesztenyét (vagy $k$ darab egyforintost) $n$ különböző ember között?

Egy szétosztást az határoz meg, hogy az $i$-edik ember hány gesztenyét kap, ez legyen $x_i \ge 0$; ekkor $x_1 + \dots + x_n = k$. A szétosztások tehát kölcsönösen egyértelműen megfelelnek az egyenlet nemnegatív egész megoldásainak, és a pöttyös–vonalas jelsorozatoknak is ($k$ pötty a gesztenyék, $n - 1$ vonal választja el az embereket). A válasz tehát ugyanaz, mint a fagylaltnál:
$$\binom{n + k - 1}{k} = \binom{n + k - 1}{n - 1}.$$
A két feladat valójában ugyanaz: a fagylaltfajták helyett emberek, a gombócok helyett gesztenyék szerepelnek. Az **ismétléses kombináció** és a **pénzosztás** két nyelv ugyanarra a leszámlálásra.

> **Feladat.** Hányféleképpen oszthatunk szét $k$ egyforma gesztenyét $n$ ember között úgy, hogy **mindenki kapjon legalább egyet** ($k \ge n$)?

*Első megoldás.* Adjunk előre mindenkinek egy-egy gesztenyét. A maradék $k - n$ gesztenyét már tetszőlegesen oszthatjuk szét, ez az előző feladat szerint
$$\binom{n + (k - n) - 1}{k - n} = \binom{k - 1}{k - n} = \binom{k-1}{n-1}$$
lehetőség. (Az $y_i = x_i - 1$ helyettesítés bijekció az $x_i \ge 1$ és az $y_i \ge 0$ feltételű megoldások között.)

*Második megoldás.* Rakjuk sorba a $k$ gesztenyét. A $k$ gesztenye között $k - 1$ rés van; egy szétosztást úgy kapunk, hogy ezek közül $n - 1$ résbe elválasztót teszünk (az első elválasztó előtti gesztenyék az első emberéi, és így tovább). Mivel két elválasztó nem kerülhet ugyanabba a résbe, és a sor elejére vagy végére sem kerülhet, mindenki legalább egyet kap. A lehetőségek száma $\binom{k-1}{n-1}$.

*Példa.* $10$ gesztenyét $3$ gyerek között $\binom{12}{2} = 66$-féleképpen oszthatunk szét, és ezek közül $\binom{9}{2} = 36$-ban kap mindenki legalább egyet.

## 6. A Pascal-háromszög és a binomiális tétel

### A Pascal-háromszög

Írjuk a binomiális együtthatókat háromszög alakba úgy, hogy az $n$-edik sorba (a számozás $0$-tól indul) a $\binom{n}{0}, \binom{n}{1}, \dots, \binom{n}{n}$ számok kerüljenek:

$$\begin{array}{c} 1 \\ 1\quad 1 \\ 1\quad 2\quad 1 \\ 1\quad 3\quad 3\quad 1 \\ 1\quad 4\quad 6\quad 4\quad 1 \\ 1\quad 5\quad 10\quad 10\quad 5\quad 1 \\ 1\quad 6\quad 15\quad 20\quad 15\quad 6\quad 1 \end{array}$$

Ez a **Pascal-háromszög**. A 4. szakasz állításai itt szemmel láthatók: minden sor $1$-gyel kezdődik és végződik, a sorok szimmetrikusak, és — a Pascal-szabály szerint — minden belső szám a felette álló két szám összege. A háromszöget tehát fentről lefelé, összeadással is fel lehet építeni, faktoriálisok számolása nélkül.

### A binomiális tétel

> **Tétel (binomiális tétel).** Minden $x, y$ valós számra és $n \ge 0$ egészre
> $$(x+y)^n = \sum_{i=0}^{n} \binom{n}{i} x^{n-i} y^i = \binom{n}{0}x^n + \binom{n}{1}x^{n-1}y + \dots + \binom{n}{n}y^n.$$

*Bizonyítás.* Írjuk ki a hatványt szorzatként:
$$(x+y)^n = \underbrace{(x+y)(x+y)\cdots(x+y)}_{n \text{ tényező}}.$$
A zárójeleket felbontva úgy kapunk egy tagot, hogy **mindegyik** tényezőből kiválasztjuk vagy az $x$-et, vagy az $y$-t, és a kiválasztottakat összeszorozzuk. Ha $i$ tényezőből választottuk az $y$-t (és a maradék $n - i$-ből az $x$-et), akkor az $x^{n-i}y^i$ tagot kapjuk. Hányszor kapjuk ezt a tagot? Annyiszor, ahányféleképpen az $n$ tényezőből kiválasztható az az $i$, amelyből $y$-t veszünk — ez $\binom{n}{i}$. Az összevonás után tehát $x^{n-i}y^i$ együtthatója $\binom{n}{i}$. $\blacksquare$

Innen ered a „binomiális együttható” elnevezés: ezek az $(x + y)^n$ kéttagú (binom) kifejezés kifejtésének együtthatói. Például $(x+y)^4 = x^4 + 4x^3y + 6x^2y^2 + 4xy^3 + y^4$ — az együtthatók a Pascal-háromszög 4. sora.

### Következmények: a Pascal-háromszög sorainak összege

A binomiális tételbe konkrét számokat helyettesítve azonosságokat kapunk.

**Az $x = y = 1$ helyettesítés.**
$$\binom{n}{0} + \binom{n}{1} + \dots + \binom{n}{n} = \sum_{i=0}^{n} \binom{n}{i} = (1+1)^n = 2^n.$$
A Pascal-háromszög $n$-edik sorában álló számok összege tehát $2^n$.

::: kiegeszites
**Kiegészítés — kombinatorikus bizonyítás.** A számolás helyett érdemes meggondolni, mit számol meg a két oldal. A jobb oldal, $2^n$, az $[n]$ halmaz összes részhalmazának száma (2. szakasz). A bal oldal ugyanezeket a részhalmazokat számolja meg, csak **elemszám szerint csoportosítva** (esetszétválasztás): $\binom{n}{0}$ darab $0$ elemű, $\binom{n}{1}$ darab $1$ elemű, …, $\binom{n}{n}$ darab $n$ elemű részhalmaz van. A két szám tehát ugyanannak a halmaznak az elemszáma. $\blacksquare$

(A kézírásos jegyzetben szerepel egy kísérlet arra is, hogy az azonosságot a $\frac{n!}{k!\,(n-k)!}$ törtek közvetlen összeadásával igazoljuk. Ez nem vezet egyszerűen célhoz — jó példa arra, hogy a kombinatorikus érvelés sokszor sokkal rövidebb a számolásnál.)
:::

**Az $x = 1$, $y = -1$ helyettesítés.** Ha $n \ge 1$, akkor
$$\binom{n}{0} - \binom{n}{1} + \binom{n}{2} - \binom{n}{3} + \dots + (-1)^n\binom{n}{n} = (1 - 1)^n = 0.$$
A Pascal-háromszög sorainak **váltakozó előjelű összege** tehát $0$ (kivéve a $0$-adik sort, ahol az összeg $1$). Ezt az azonosságot a következő szakaszban, a logikai szita bizonyításában fogjuk használni.

Ha az azonosságban a negatív tagokat átvisszük a másik oldalra, azt kapjuk, hogy
$$\binom{n}{0} + \binom{n}{2} + \binom{n}{4} + \dots = \binom{n}{1} + \binom{n}{3} + \binom{n}{5} + \dots$$
A két oldal összege $2^n$, így mindkét oldal $2^{n-1}$. Kombinatorikusan:

> **Következmény.** Egy $n \ge 1$ elemű alaphalmaznak ugyanannyi páros elemszámú, mint páratlan elemszámú részhalmaza van, nevezetesen mindkettőből $2^{n-1}$.

::: kiegeszites
**Kiegészítés — bijektív bizonyítás.** A következmény számolás nélkül is belátható. Rögzítsük az alaphalmaz egy elemét, mondjuk az $1$-et, és minden $H$ részhalmazhoz rendeljük hozzá azt a $H'$ halmazt, amelyet úgy kapunk, hogy az $1$-et „átbillentjük”: ha $1 \in H$, kivesszük, ha $1 \notin H$, betesszük. Ez a megfeleltetés kétszer alkalmazva visszaadja $H$-t, tehát bijekció; és mivel $|H'| = |H| \pm 1$, a páros elemszámú részhalmazokat éppen a páratlan elemszámúakba viszi. A bijekció-elv szerint a kettő száma egyenlő. $\blacksquare$
:::

**Érdekesség: az $x = 1$, $y = i$ helyettesítés.** Az előadáson elhangzott, hogy érdemes az $(1 + i)^n$ komplex számot is megvizsgálni.

::: kiegeszites
**Kiegészítés — mit ad az $(1+i)^n$?** A binomiális tétel komplex számokra is igaz (a bizonyítás szó szerint ugyanaz). Mivel $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, az
$$(1+i)^n = \sum_{k=0}^{n} \binom{n}{k} i^k$$
összegben a páros $k$-jú tagok valósak, váltakozó előjellel, a páratlanok képzetesek. A valós részeket összevetve
$$\binom{n}{0} - \binom{n}{2} + \binom{n}{4} - \binom{n}{6} + \dots = \operatorname{Re}\,(1+i)^n = 2^{n/2}\cos\frac{n\pi}{4},$$
hiszen $1 + i = \sqrt{2}\,\big(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\big)$, és a Moivre-képlet szerint $(1+i)^n = 2^{n/2}\big(\cos\frac{n\pi}{4} + i \sin\frac{n\pi}{4}\big)$. Például $n = 4$ esetén $1 - 6 + 1 = -4 = (1+i)^4$, hiszen $(1+i)^2 = 2i$.

Ezzel a „minden negyedik” binomiális együttható összege is kiszámolható. Ha az $(1+1)^n$, $(1-1)^n$, $(1+i)^n$, $(1-i)^n$ kifejtéseket összeadjuk, akkor $\binom{n}{k}$ együtthatója $1 + (-1)^k + i^k + (-i)^k$, ami $4$, ha $4 \mid k$, és $0$ egyébként. Ezért $n \ge 1$ esetén
$$\binom{n}{0} + \binom{n}{4} + \binom{n}{8} + \dots = \frac{2^n + 0 + (1+i)^n + (1-i)^n}{4} = \frac{2^n + 2^{n/2+1}\cos\frac{n\pi}{4}}{4}.$$
Ellenőrzés $n = 4$-re: $\binom{4}{0} + \binom{4}{4} = 2$, és a jobb oldal $\frac{16 - 8}{4} = 2$.
:::

### Azonosságok a Pascal-háromszögben

A Pascal-szabály a háromszög **két egymás utáni sorát** kapcsolja össze. Most néhány további azonosságot nézünk meg, amelyekben **különböző sorokból** vett elemek szerepelnek. Mindegyiket kétféleképpen bizonyítjuk:

- **algebrai** úton: számolással, a Pascal-szabállyal, indukcióval vagy a binomiális tétellel;
- **kombinatorikus** úton: megmutatjuk, hogy a két oldal ugyanannak a halmaznak az elemszáma, csak más csoportosításban (kettős leszámlálás).

> **Állítás (hokiütő-azonosság).** Minden $0 \le k \le n$ esetén
> $$\binom{k}{k} + \binom{k+1}{k} + \binom{k+2}{k} + \dots + \binom{n}{k} = \binom{n+1}{k+1}.$$

A Pascal-háromszögben a bal oldal egy ferde sor (átló) mentén lefelé haladó számok összege, a jobb oldal pedig az utolsó tag alatt, a másik irányban álló szám: a kijelölt számok egy hokiütőre emlékeztetnek. Például $k = 2$, $n = 5$ esetén $1 + 3 + 6 + 10 = 20 = \binom{6}{3}$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  num/.style={minimum size=17pt, inner sep=1pt, font=\small},
  shaft/.style={circle, draw=black!80, fill=black!12, thick, minimum size=17pt, inner sep=1pt, font=\small\bfseries},
  blade/.style={circle, draw=black, fill=black!25, very thick, minimum size=18pt, inner sep=1pt, font=\small\bfseries}
]
  \def\dx{0.92}
  \def\dy{0.62}
  \node[num] at (0, 0) {$1$};
  \node[num] at (-0.5*\dx, -\dy) {$1$}; \node[num] at (0.5*\dx, -\dy) {$1$};
  \node[num] at (-1.0*\dx, -2*\dy) {$1$}; \node[num] at (0, -2*\dy) {$2$}; \node[shaft] (s1) at (1.0*\dx, -2*\dy) {$1$};
  \node[num] at (-1.5*\dx, -3*\dy) {$1$}; \node[num] at (-0.5*\dx, -3*\dy) {$3$}; \node[shaft] (s2) at (0.5*\dx, -3*\dy) {$3$}; \node[num] at (1.5*\dx, -3*\dy) {$1$};
  \node[num] at (-2.0*\dx, -4*\dy) {$1$}; \node[num] at (-1.0*\dx, -4*\dy) {$4$}; \node[shaft] (s3) at (0, -4*\dy) {$6$}; \node[num] at (1.0*\dx, -4*\dy) {$4$}; \node[num] at (2.0*\dx, -4*\dy) {$1$};
  \node[num] at (-2.5*\dx, -5*\dy) {$1$}; \node[num] at (-1.5*\dx, -5*\dy) {$5$}; \node[shaft] (s4) at (-0.5*\dx, -5*\dy) {$10$}; \node[num] at (0.5*\dx, -5*\dy) {$10$}; \node[num] at (1.5*\dx, -5*\dy) {$5$}; \node[num] at (2.5*\dx, -5*\dy) {$1$};
  \node[num] at (-3.0*\dx, -6*\dy) {$1$}; \node[num] at (-2.0*\dx, -6*\dy) {$6$}; \node[num] at (-1.0*\dx, -6*\dy) {$15$}; \node[blade] (b) at (0, -6*\dy) {$20$}; \node[num] at (1.0*\dx, -6*\dy) {$15$}; \node[num] at (2.0*\dx, -6*\dy) {$6$}; \node[num] at (3.0*\dx, -6*\dy) {$1$};

  \draw[black!60, thick] (s1) -- (s2) -- (s3) -- (s4) -- (b);
  \node[align=center] at (0, -6*\dy - 0.65) {\footnotesize Hokiütő-azonosság ($k = 2$, $n = 5$): $1 + 3 + 6 + 10 = 20 = \binom{6}{3}$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*Algebrai bizonyítás (indukció $n$ szerint).* $n = k$-ra mindkét oldal $1$. Ha az állítás igaz $n$-re, akkor a Pascal-szabály szerint
$$\sum_{i=k}^{n+1} \binom{i}{k} = \binom{n+1}{k+1} + \binom{n+1}{k} = \binom{n+2}{k+1}. \ \blacksquare$$

*Kombinatorikus bizonyítás.* A jobb oldal az $[n+1]$ halmaz $(k+1)$ elemű részhalmazainak száma. Csoportosítsuk ezeket a **legnagyobb elemük** szerint! Ha a legnagyobb elem $i + 1$ (ahol $k \le i \le n$), akkor a többi $k$ elemet az $[i]$ halmazból kell választani: ez $\binom{i}{k}$ lehetőség. Az esetszétválasztás elve szerint az összeg éppen a bal oldal. $\blacksquare$

> **Állítás (Vandermonde-azonosság).** Minden $m, n, k \ge 0$ esetén
> $$\sum_{i=0}^{k} \binom{m}{i}\binom{n}{k-i} = \binom{m+n}{k}.$$
> Speciálisan ($m = n = k$ esetén, a szimmetriát is felhasználva):
> $$\binom{n}{0}^2 + \binom{n}{1}^2 + \dots + \binom{n}{n}^2 = \binom{2n}{n}.$$

*Kombinatorikus bizonyítás.* Egy osztályba $m$ fiú és $n$ lány jár; hányféleképpen választhatunk ki közülük egy $k$ fős küldöttséget? Közvetlenül $\binom{m+n}{k}$-féleképpen. Csoportosítsuk a küldöttségeket aszerint, hogy hány fiú van bennük: ha $i$ fiú van, akkor őket $\binom{m}{i}$-, a $k - i$ lányt $\binom{n}{k-i}$-féleképpen választhatjuk ki. Összegezve a bal oldalt kapjuk. A speciális esetben $\binom{n}{n-i} = \binom{n}{i}$ miatt a tagok négyzetek. $\blacksquare$

*Algebrai bizonyítás.* Az $(1+x)^{m+n} = (1+x)^m(1+x)^n$ polinomazonosságban hasonlítsuk össze az $x^k$ együtthatóját. A bal oldalon ez a binomiális tétel szerint $\binom{m+n}{k}$. A jobb oldalon az $x^k$ tagot úgy kapjuk, hogy az első tényező $x^i$-es tagját ($\binom{m}{i}x^i$) a második tényező $x^{k-i}$-es tagjával ($\binom{n}{k-i}x^{k-i}$) szorozzuk, és ezt minden $i$-re összeadjuk. $\blacksquare$

> **Állítás.** Minden $n \ge 1$ esetén
> $$1\cdot\binom{n}{1} + 2\cdot\binom{n}{2} + \dots + n\cdot\binom{n}{n} = n\cdot 2^{n-1}.$$

*Kombinatorikus bizonyítás.* Egy $n$ fős társaságból válasszunk ki egy tetszőleges (nemüres) bizottságot, és annak egy elnököt. Ha előbb a bizottságot választjuk ($i$ fős: $\binom{n}{i}$ lehetőség), majd az elnököt ($i$ lehetőség), a bal oldalt kapjuk. Ha előbb az elnököt választjuk ($n$ lehetőség), majd a többi $n - 1$ emberről egyenként eldöntjük, bekerül-e a bizottságba ($2^{n-1}$ lehetőség), a jobb oldalt. $\blacksquare$

*Algebrai bizonyítás.* $i\binom{n}{i} = i\cdot\frac{n!}{i!\,(n-i)!} = n\cdot\frac{(n-1)!}{(i-1)!\,(n-i)!} = n\binom{n-1}{i-1}$, így az összeg $n\sum_{i=1}^{n}\binom{n-1}{i-1} = n \cdot 2^{n-1}$, a Pascal-háromszög $(n-1)$-edik sorának összege szerint. $\blacksquare$

Érdemes megfigyelni, hogy a kombinatorikus bizonyítások mindig ugyanazt a receptet követik: **keresünk egy halmazt, amelyet a jobb oldal megszámol, és megmutatjuk, hogy a bal oldal ugyanezt a halmazt számolja, csak darabokra bontva.**

## 7. A logikai szita

### Egy bevezető példa

Egy $80$ fős évfolyamon a diákok angolul (A), németül (N) és franciául (F) tanulhatnak. Tudjuk, hogy

- angolul $25$, németül $24$, franciául $23$ diák tanul;
- angolul és németül $10$, angolul és franciául $9$, németül és franciául $7$ diák tanul;
- mindhárom nyelvet $1$ diák tanulja.

**Hányan nem tanulnak egyik nyelvet sem?**

Az első ötlet: $80 - 25 - 24 - 23 = 8$. Ez azonban hibás, mert aki két nyelvet tanul, azt kétszer vontuk le. Adjuk tehát vissza a párokat: $8 + 10 + 9 + 7 = 34$. De most meg az, aki mindhárom nyelvet tanulja, háromszor lett levonva és háromszor visszaadva, vagyis egyszer sem vontuk le — pedig le kellene. Vonjuk le tehát még egyszer:
$$80 - (25 + 24 + 23) + (10 + 9 + 7) - 1 = 33.$$

Ellenőrizzük egy Venn-diagrammal! Belülről kifelé haladva: mindhárom nyelvet $1$ diák tanulja; csak angolul és németül $10 - 1 = 9$, csak angolul és franciául $9 - 1 = 8$, csak németül és franciául $7 - 1 = 6$; csak angolul $25 - 9 - 8 - 1 = 7$, csak németül $24 - 9 - 6 - 1 = 8$, csak franciául $23 - 8 - 6 - 1 = 8$. Legalább egy nyelvet tehát $1 + 9 + 8 + 6 + 7 + 8 + 8 = 47$ diák tanul, egyiket sem $80 - 47 = 33$. Egyezik.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.92,
  circ/.style={draw=black!75, thick},
  reg/.style={font=\small\bfseries}
]
  \draw[rounded corners=6pt, draw=black!65, thick, fill=black!3] (-2.85, -2.65) rectangle (2.85, 2.55);
  \node[anchor=north west] at (-2.7, 2.45) {\footnotesize Összesen: $80$};

  \draw[circ, fill=white, fill opacity=0.45] (-0.75, 0.45) circle (1.25);
  \draw[circ, fill=white, fill opacity=0.45] (0.75, 0.45) circle (1.25);
  \draw[circ, fill=white, fill opacity=0.45] (0.0, -0.85) circle (1.25);
  % Redraw outlines crisply above translucent fills
  \draw[circ] (-0.75, 0.45) circle (1.25);
  \draw[circ] (0.75, 0.45) circle (1.25);
  \draw[circ] (0.0, -0.85) circle (1.25);

  \node at (-2.05, 1.65) {\footnotesize $A$ ($25$)};
  \node at (2.05, 1.65) {\footnotesize $N$ ($24$)};
  \node at (0.0, -2.35) {\footnotesize $F$ ($23$)};

  \node[reg] at (-1.21, 0.71) {$7$};
  \node[reg] at (1.21, 0.71) {$8$};
  \node[reg] at (0.0, -1.38) {$8$};
  \node[reg] at (0.0, 0.82) {$9$};
  \node[reg] at (-0.69, -0.38) {$8$};
  \node[reg] at (0.69, -0.38) {$6$};
  \node[reg] at (0.0, 0.01) {$1$};
  \node[reg] at (2.22, -2.18) {$33$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Az eljárás neve **logikai szita** (vagy szitaformula, angolul *inclusion–exclusion*): felváltva vonunk le és adunk hozzá, mintha egy szitán rostálnánk át a halmazt.

### Az általános szitaformula

Legyen $A$ egy véges **alaphalmaz**, és $A_1, A_2, \dots, A_n \subseteq A$ részhalmazai. (A példában $A$ az évfolyam, $A_1, A_2, A_3$ az angolul, németül, illetve franciául tanulók halmaza.) Tegyük fel, hogy ismerjük az $|A|$, $|A_i|$, $|A_i \cap A_j|$, $|A_i \cap A_j \cap A_k|$, … számokat, és azt szeretnénk tudni, hány elem nem tartozik egyik $A_i$-hez sem, vagyis mennyi
$$\big|A \setminus (A_1 \cup A_2 \cup \dots \cup A_n)\big|.$$

> **Tétel (logikai szita).**
> $$\Big|A \setminus \bigcup_{i=1}^{n} A_i\Big| = |A| - \sum_{i} |A_i| + \sum_{i < j} |A_i \cap A_j| - \sum_{i<j<k} |A_i \cap A_j \cap A_k| + \dots + (-1)^n |A_1 \cap A_2 \cap \dots \cap A_n|.$$
> Itt a $\sum_{i<j}$ összeg az összes $\binom{n}{2}$ párra, a $\sum_{i<j<k}$ az összes $\binom{n}{3}$ hármasra fut, és így tovább.

Tömörebben: ha $I \subseteq [n]$ esetén $A_I = \bigcap_{i \in I} A_i$ és $A_\emptyset = A$, akkor
$$\Big|A \setminus \bigcup_{i=1}^{n} A_i\Big| = \sum_{I \subseteq [n]} (-1)^{|I|}\, |A_I|.$$

*Bizonyítás.* A jobb oldal egy összeg, amelyben minden $x \in A$ elemet néhányszor pozitív, néhányszor negatív előjellel számolunk. Azt kell megmutatnunk, hogy minden elemet pontosan annyiszor számolunk, ahányszor kell — az előadás szavaival: **mindenkit „pontosan egyszer”**. Vagyis aki egyik $A_i$-ben sincs benne, azt összesen $1$-szer, aki valamelyikben benne van, azt összesen $0$-szor.

Legyen $x \in A$ tetszőleges, és tegyük fel, hogy $x$ pontosan $t$ darab $A_i$ halmaznak eleme.

- Ha $t = 0$, akkor $x$ csak az $|A|$ tagban szerepel, ott $+1$-gyel. Összesen tehát egyszer számoltuk — helyes.
- Ha $t \ge 1$, akkor $x$ szerepel az $|A|$ tagban ($+1$-szer); a $\sum |A_i|$ összegben annyiszor, ahány halmaznak eleme, vagyis $t = \binom{t}{1}$-szer, negatív előjellel; a $\sum |A_i \cap A_j|$ összegben annyiszor, ahány párnak a metszetében benne van — ez a $t$ halmaz közül választott párok száma, $\binom{t}{2}$ —, pozitív előjellel; és így tovább. Az $x$ elemet tehát összesen
$$\binom{t}{0} - \binom{t}{1} + \binom{t}{2} - \binom{t}{3} + \dots + (-1)^t\binom{t}{t}$$
alkalommal számoltuk, ami a 6. szakasz szerint — a Pascal-háromszög $t$-edik sorának váltakozó előjelű összegeként — $0$, mert $t > 0$. Helyes.

Mivel minden elemet pontosan annyiszor számoltunk, ahányszor kell, az összeg valóban a keresett elemszámot adja. $\blacksquare$

**Megjegyzés.** A tétel ekvivalens a gyakran használt
$$|A_1 \cup \dots \cup A_n| = \sum_i |A_i| - \sum_{i<j} |A_i \cap A_j| + \dots + (-1)^{n+1}|A_1 \cap \dots \cap A_n|$$
alakkal: ez a fenti képletből $|A \setminus \bigcup A_i| = |A| - |\bigcup A_i|$ felhasználásával adódik. Két halmazra ez az ismert $|A_1 \cup A_2| = |A_1| + |A_2| - |A_1 \cap A_2|$ képlet.

## 8. A logikai szita alkalmazásai

A szitaformulát akkor érdemes használni, ha a „rossz” tulajdonságok **metszeteit** könnyű megszámolni, a „jó” elemeket közvetlenül viszont nehéz. Három alkalmazást nézünk meg.

### Első alkalmazás: egy azonosság $n!$-ra

> **Állítás.** Minden $n \ge 1$ esetén
> $$n! = n^n - \binom{n}{1}(n-1)^n + \binom{n}{2}(n-2)^n - \dots + (-1)^n\binom{n}{n}\,0^n = \sum_{j=0}^{n} (-1)^j \binom{n}{j}(n-j)^n.$$

Elsőre meglepő, hogy egy ilyen bonyolult összeg egyszerűen $n!$. Ellenőrizzük kis esetekre: $n = 2$-re $4 - 2 \cdot 1 + 0 = 2$, $n = 3$-ra $27 - 3 \cdot 8 + 3 \cdot 1 - 0 = 6$. A bizonyítás kulcsa, hogy mindkét oldal **ugyanazt** számolja meg.

*Bizonyítás.* Osszunk ki $n$ különböző tárgyat $n$ embernek (minden tárgyat valakinek odaadunk, egy ember több tárgyat is kaphat). Számoljuk meg, hány olyan kiosztás van, amelyben **mindenki kap valamit**.

- *Közvetlenül:* ha $n$ tárgyat $n$ ember között úgy osztunk ki, hogy mindenki kap, akkor mindenki pontosan egyet kap. Ez egy sorba rendezés: $n!$ lehetőség.
- *Szitával:* legyen $A$ az összes kiosztás halmaza; minden tárgy $n$ ember valamelyikéhez kerül, így $|A| = n^n$. Legyen $A_i$ azoknak a kiosztásoknak a halmaza, amelyekben az $i$-edik ember **nem kap semmit**. Ha $I$ egy $j$ elemű embercsoport, akkor $A_I$-ben az $I$-beli emberek semmit sem kapnak, a tárgyak tehát a maradék $n - j$ ember között oszlanak meg: $|A_I| = (n-j)^n$. Mivel $j$ elemű csoport $\binom{n}{j}$ van, a szitaformula szerint a jó kiosztások száma
$$\sum_{j=0}^{n} (-1)^j \binom{n}{j}(n-j)^n.$$

Ugyanazt a mennyiséget kétféleképpen számoltuk meg, így a két eredmény egyenlő. $\blacksquare$

**Megjegyzés.** Ugyanez a számolás $k$ tárgyra azt adja, hogy $k$ különböző tárgyat $n$ embernek úgy, hogy mindenki kapjon, $\sum_{j=0}^{n} (-1)^j \binom{n}{j}(n-j)^k$-féleképpen lehet kiosztani (ennyi $[k] \to [n]$ szürjektív függvény van). Ha $k < n$, ez $0$ — ami szintén egy nem nyilvánvaló azonosság.

### Második alkalmazás: fixpontmentes permutációk

> **A ruhatár-probléma.** Egy színházi előadás után a ruhatáros $n$ kabátot teljesen véletlenszerűen ad vissza $n$ embernek. Hányféleképpen történhet ez úgy, hogy **senki se** a saját kabátját kapja vissza?

Matematikailag: az $[n]$ halmaz $\pi$ permutációit (önmagára vett bijekcióit) vizsgáljuk. Az $i$ pont **fixpontja** $\pi$-nek, ha $\pi(i) = i$ (az $i$-edik ember a saját kabátját kapta). A kérdés: hány **fixpontmentes** permutáció van? Jelöljük ezt $D_n$-nel.

*Megoldás szitával.* Legyen $A$ az összes permutáció halmaza, $|A| = n!$. Legyen $A_i$ azoknak a permutációknak a halmaza, amelyekben $i$ fixpont.

- $|A_i| = (n-1)!$: az $i$ helyben marad, a többi $n - 1$ elem tetszőlegesen permutálható.
- $|A_i \cap A_j| = (n-2)!$: $i$ és $j$ is helyben marad.
- $|A_i \cap A_j \cap A_k| = (n-3)!$, és általában egy $j$ elemű $I$ halmazra $|A_I| = (n-j)!$.

A szitaformula szerint
$$D_n = n! - \binom{n}{1}(n-1)! + \binom{n}{2}(n-2)! - \dots + (-1)^n\binom{n}{n}0!.$$
Mivel $\binom{n}{j}(n-j)! = \frac{n!}{j!\,(n-j)!}(n-j)! = \frac{n!}{j!}$, ez egyszerűbb alakra hozható:

> **Tétel.** Az $[n]$ halmaz fixpontmentes permutációinak száma
> $$D_n = n!\left(\frac{1}{0!} - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \dots + \frac{(-1)^n}{n!}\right) = n!\sum_{j=0}^{n}\frac{(-1)^j}{j!}.$$

Az első néhány érték: $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$. (Például $D_3 = 2$: a $231$ és a $312$ permutáció.)

**Mit mond ez a valószínűségről?** Annak a valószínűsége, hogy véletlen kabátkiosztásnál senki sem kapja a sajátját, $\frac{D_n}{n!}$ — ez éppen a zárójelben álló összeg. Az előadáson elhangzott, hogy ez $n \to \infty$ esetén $\frac{1}{e} \approx 0{,}3679$-hez tart. Meglepő módon tehát a valószínűség gyakorlatilag nem függ attól, hogy $5$ vagy $500$ ember van a ruhatárban.

::: kiegeszites
**Kiegészítés — miért $\frac{1}{e}$?** Az analízisből ismert, hogy az exponenciális függvény hatványsora minden valós $x$-re konvergens, és $e^x = \sum_{j=0}^{\infty} \frac{x^j}{j!}$; speciálisan
$$\frac{1}{e} = e^{-1} = \sum_{j=0}^{\infty} \frac{(-1)^j}{j!}.$$
A $\frac{D_n}{n!}$ szám ennek a sornak az első $n + 1$ tagjából álló részletösszege, tehát valóban $\frac{1}{e}$-hez tart.

Ennél több is igaz: **$D_n$ az $\frac{n!}{e}$ számhoz legközelebbi egész** ($n \ge 1$). Valóban,
$$\frac{n!}{e} - D_n = n!\sum_{j=n+1}^{\infty} \frac{(-1)^j}{j!} = (-1)^{n+1}\left(\frac{1}{n+1} - \frac{1}{(n+1)(n+2)} + \frac{1}{(n+1)(n+2)(n+3)} - \dots\right).$$
A zárójelben egy váltakozó előjelű sor áll, amelynek tagjai abszolút értékben szigorúan csökkenően tartanak $0$-hoz. Az ilyen sor összege (a Leibniz-típusú sorokról tanultak szerint) az első tag és $0$ közé esik, így
$$\left|\frac{n!}{e} - D_n\right| < \frac{1}{n+1} \le \frac{1}{2}.$$
Például $\frac{5!}{e} \approx 44{,}146$, és valóban $D_5 = 44$.
:::

### Harmadik alkalmazás: az Euler-féle $\varphi$ függvény

> **Definíció.** Egy $n \ge 1$ egészre $\varphi(n)$ az $[n] = \{1, \dots, n\}$ halmaz azon elemeinek száma, amelyek **relatív prímek** $n$-hez (vagyis $n$-nel vett legnagyobb közös osztójuk $1$).

Például $\varphi(10) = |\{1, 3, 7, 9\}| = 4$, és $\varphi(p) = p - 1$ minden $p$ prímre. (Az előadáson $f(n)$-nel jelöltük; a $\varphi$ jelölés a számelméletben szokásos.)

**Hogyan számolható ki $\varphi(n)$ általában?** Legyen $n > 1$ prímtényezős felbontása
$$n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_k^{\alpha_k},$$
ahol $p_1, \dots, p_k$ különböző prímek. Egy $m \in [n]$ szám pontosan akkor **nem** relatív prím $n$-hez, ha van közös prímosztójuk, vagyis ha valamelyik $p_i$ osztja $m$-et. Ez tipikus szitahelyzet:

- az alaphalmaz $A = [n]$, $|A| = n$;
- $A_i$ a $p_i$-vel osztható elemek halmaza, $|A_i| = \frac{n}{p_i}$;
- $A_i \cap A_j$ a $p_i p_j$-vel osztható elemek halmaza, $|A_i \cap A_j| = \frac{n}{p_i p_j}$; és így tovább.

A szitaformula szerint
$$\varphi(n) = n - \frac{n}{p_1} - \frac{n}{p_2} - \dots - \frac{n}{p_k} + \frac{n}{p_1p_2} + \frac{n}{p_1p_3} + \dots + \frac{n}{p_{k-1}p_k} - \frac{n}{p_1p_2p_3} - \dots$$
és ez a kifejezés szorzattá alakítható:

> **Tétel.** Ha $n > 1$ különböző prímosztói $p_1, \dots, p_k$, akkor
> $$\varphi(n) = n\left(1 - \frac{1}{p_1}\right)\left(1 - \frac{1}{p_2}\right)\cdots\left(1 - \frac{1}{p_k}\right).$$

Például $\varphi(10) = 10 \cdot \frac{1}{2} \cdot \frac{4}{5} = 4$ és $\varphi(12) = 12 \cdot \frac{1}{2} \cdot \frac{2}{3} = 4$ (valóban: $1, 5, 7, 11$).

::: kiegeszites
**Kiegészítés — a két hiányzó lépés.**

*1. A metszetek elemszáma.* Legyen $I \subseteq [k]$ nemüres, és $d = \prod_{i \in I} p_i$. Egy $m$ szám pontosan akkor osztható minden $p_i$-vel ($i \in I$), ha osztható $d$-vel: az egyik irány nyilvánvaló, a másik a prímfelbontás egyértelműségéből következik, hiszen a $p_i$-k különböző prímek, így mind szerepelnek $m$ prímfelbontásában. Tehát $A_I$ a $d$ többszöröseinek halmaza $[n]$-ben. Mivel $d \mid n$, ezek a $d, 2d, \dots, \frac{n}{d}\cdot d$ számok, vagyis $|A_I| = \frac{n}{d}$.

*2. A szorzattá alakítás.* Bontsuk fel a zárójeleket az
$$n\prod_{i=1}^{k}\left(1 - \frac{1}{p_i}\right)$$
szorzatban! Mint a binomiális tétel bizonyításában, egy tagot úgy kapunk, hogy minden tényezőből vagy az $1$-et, vagy a $-\frac{1}{p_i}$-t választjuk. Ha a második lehetőséget éppen az $I \subseteq [k]$ indexekre választjuk, akkor a kapott tag
$$n \prod_{i \in I}\left(-\frac{1}{p_i}\right) = (-1)^{|I|}\,\frac{n}{\prod_{i\in I} p_i}.$$
Minden $I$ pontosan egyszer fordul elő, így a kifejtés $\sum_{I \subseteq [k]} (-1)^{|I|}\frac{n}{\prod_{i \in I}p_i}$, ami éppen a szitaformula jobb oldala. $\blacksquare$
:::

A következő részben két új témát kezdünk el: a **keresési feladatokat** és a **Fibonacci-számokat**.

## Az I. rész összefoglalása

- **Bizonyítási módszerek:** $A \Rightarrow B$ esetén $B$ szükséges feltétele $A$-nak, $A$ elégséges feltétele $B$-nek; „pontosan akkor” ($\iff$) állításnál két irányt kell bizonyítani. **Indirekt bizonyítás:** a tagadásból ellentmondásra jutunk. **Teljes indukció:** kezdő lépés és indukciós lépés (erős indukcióban az összes kisebb esetet feltételezhetjük).
- A leszámlálás négy alapelve: **esetszétválasztás** (+), **a rossz esetek kidobása** (−), **független választás** (×) és a **tehénszabály** (/). Ezekhez jön a **skatulyaelv** (létezés: $n$ skatulyába $kn$-nél több golyó esetén valahol legalább $k+1$ golyó van) és a **bijekció-elv** (két halmaz azonos elemszámú, ha kölcsönösen egyértelműen megfeleltethetők).
- Képletek: $n!$, $\frac{(n_1 + \dots + n_k)!}{n_1! \cdots n_k!}$, $\frac{n!}{(n-k)!}$, $n^k$, $\binom{n}{k}$, $\binom{n+k-1}{k}$. **Pénzosztás:** $k$ egyforma tárgy $n$ ember között $\binom{n+k-1}{n-1}$-féleképpen, ha mindenki kap legalább egyet, $\binom{k-1}{n-1}$-féleképpen osztható szét.
- A binomiális együtthatók tulajdonságai: szimmetria, Pascal-szabály, $\sum_i \binom{n}{i} = 2^n$, a váltakozó összeg $0$ ($n \ge 1$). Binomiális tétel: $(x+y)^n = \sum_i \binom{n}{i}x^{n-i}y^i$. Különböző sorokat összekötő azonosságok: hokiütő $\sum_{i=k}^{n}\binom{i}{k} = \binom{n+1}{k+1}$, Vandermonde $\sum_i \binom{m}{i}\binom{n}{k-i} = \binom{m+n}{k}$, $\sum_i \binom{n}{i}^2 = \binom{2n}{n}$, valamint $\sum_i i\binom{n}{i} = n2^{n-1}$ — algebrai és kombinatorikus (kettős leszámlálásos) bizonyítással.
- **Logikai szita:** $\big|A \setminus \bigcup A_i\big| = \sum_{I}(-1)^{|I|}|A_I|$. Bizonyítás: mindenkit pontosan egyszer számolunk.
- Alkalmazások: $n! = \sum_j (-1)^j\binom{n}{j}(n-j)^n$; a fixpontmentes permutációk száma $D_n = n!\sum_{j=0}^{n}\frac{(-1)^j}{j!} \approx \frac{n!}{e}$; $\varphi(n) = n\prod_{p \mid n}\left(1 - \frac{1}{p}\right)$.

---

# II. RÉSZ: KERESÉS, REKURZIÓK ÉS CATALAN-SZÁMOK

Ebben a részben két új gondolat jelenik meg. Az egyik a **keresés**: hány kérdés kell ahhoz, hogy egy ismeretlen elemet megtaláljunk? A másik a **rekurzió**: egy sorozat tagjait az előző tagokból fejezzük ki, és ebből próbálunk explicit képletet nyerni. A rész végén a Catalan-számok mindkét eddigi eszköztárat — a bijekció-elvet és a rekurziót — egyszerre használják.

## 9. Keresési feladatok: a barkochba

> **Algoritmikus példa:** [Barkochba és bináris keresés (ellenfél-stratégia)](../../algorithms/barkochba-ordog.html)

A **barkochba** ismert társasjáték: az egyik játékos gondol valamire, a másik eldöntendő (igen/nem) kérdésekkel próbálja kitalálni. (A játék nevét Bar Kochbáról, a Római Birodalom elleni 132–135-ös zsidó felkelés vezetőjéről kapta.) A matematikai változat a **keresési elmélet** egyik alapfeladata.

> **Feladat.** Valaki gondol egy $x \in \{1, 2, \dots, n\}$ számra. Igen/nem kérdéseket tehetünk fel. Legalább hány kérdés kell ahhoz, hogy **a legrosszabb esetben is** biztosan kitaláljuk $x$-et?

Minden kérdés egyenértékű azzal, hogy „$x \in S$?” valamely $S \subseteq [n]$ halmazra: az $S$ azoknak a számoknak a halmaza, amelyekre a válasz „igen” volna. A kérdés tehát úgy is fogalmazható: hány részhalmazra rákérdezve tudjuk biztosan azonosítani $x$-et?

### Egy példa: $n = 100$

Kérdezzünk mindig úgy, hogy a még szóba jövő számok **felét** (amennyire lehet) fedje le a kérdés. Ekkor a szóba jövő számok száma a válaszoktól függetlenül legfeljebb
$$100 \to 50 \to 25 \to 13 \to 7 \to 4 \to 2 \to 1,$$
vagyis $7$ kérdés elég. Kevesebb nem elég, mert $6$ kérdésre legfeljebb $2^6 = 64$-féle válaszsorozat érkezhet, ez pedig nem tud $100$ különböző számot megkülönböztetni. A kettes hatványok:
$$2^1 = 2,\ 2^2 = 4,\ 2^3 = 8,\ 2^4 = 16,\ 2^5 = 32,\ 2^6 = 64,\ 2^7 = 128,$$
és $\log_2 100 \approx 6{,}64$, tehát a válasz $\lceil \log_2 100 \rceil = 7$.

### Kell is ennyi kérdés

> **Tétel.** Az $\{1, \dots, n\}$ halmazból egy elem kitalálásához a legrosszabb esetben legalább $\lceil \log_2 n \rceil$ kérdés kell — akkor is, ha a kérdéseket a korábbi válaszok ismeretében tehetjük fel.

*Bizonyítás (az ördög ellen játszunk).* Képzeljük el, hogy a gondoló játékos egy rosszindulatú **ördög**, aki nem dönti el előre, melyik számra gondol, hanem menet közben válaszol, mindig úgy, hogy a lehető legjobban megnehezítse a dolgunkat. Csalni azonban nem csalhat (vagy ha csal, és rajtakapjuk, veszít): **mindig lennie kell legalább egy olyan számnak, amellyel az eddigi összes válasza összhangban van.** Ha egy ilyen ördög ellen is kitaláljuk a számot $q$ kérdéssel, akkor bármely „becsületes” gondolóval szemben is.

Jelölje $C_j$ azoknak a számoknak a halmazát, amelyek a $j$-edik válasz után még szóba jönnek (amelyekkel az első $j$ válasz összhangban van); $C_0 = [n]$. A következő kérdés a $C_j$ halmazt két részre vágja: azokra, amelyekre a válasz „igen” volna, és azokra, amelyekre „nem”. Az ördög **stratégiája**: mindig úgy válaszol, hogy a még szóba jövő elemek száma a lehető legnagyobb maradjon, vagyis a nagyobbik részt választja. Ezért
$$|C_{j+1}| \ge \frac{|C_j|}{2}, \quad \text{tehát} \quad |C_1| \ge \frac{n}{2},\ |C_2| \ge \frac{n}{4},\ \dots,\ |C_j| \ge \frac{n}{2^j}.$$

Tegyük fel, hogy $q$ kérdés után biztosan tudjuk a választ. Ekkor $|C_q| = 1$, különben két, a válaszokkal egyaránt összhangban levő szám közül nem tudnánk dönteni (és az ördög mindig a másikat mondaná). Így
$$1 = |C_q| \ge \frac{n}{2^q} \implies 2^q \ge n \implies q \ge \log_2 n,$$
és mivel $q$ egész, $q \ge \lceil \log_2 n \rceil$. $\blacksquare$

### Mi van, ha előre le kell írni az összes kérdést?

A felezgetésnél minden kérdés függ a korábbi válaszoktól: a második kérdés attól függ, hogy a gondolt szám az első kérdésben szereplő felbe esett-e. Mi a helyzet, ha az összes kérdést **előre le kell írnunk**, és csak utána kapjuk meg a válaszokat? Meglepő módon ugyanennyi kérdés ekkor is elég — és ez egyúttal általános $n$-re is igazolja a felső becslést.

> **Állítás.** $\lceil \log_2 n \rceil$ kérdés elég, akkor is, ha az összes kérdést előre le kell írnunk.

*Bizonyítás.* Gondolatban csökkentsük a gondolt számot $1$-gyel, így az $A = \{0, 1, \dots, n-1\}$ halmazból kell kitalálnunk egy elemet. Legyen $m = \lceil \log_2 n \rceil$; ekkor $n \le 2^m$, tehát $A$ minden eleme kisebb $2^m$-nél, így felírható a **kettes számrendszerben** $m$ jeggyel (szükség esetén vezető nullákkal kiegészítve). A kérdések:

1. „Az első (legmagasabb helyiértékű) jegye $1$-es?”
2. „A második jegye $1$-es?”
3. …és így tovább az $m$-edik jegyig.

Az $m$ válasz együtt megadja a gondolt szám összes bináris jegyét, vagyis magát a számot. $\blacksquare$

A két eredményt összevetve: **a barkochbában $\lceil \log_2 n \rceil$ kérdés kell és elég**, és ehhez nem is kell alkalmazkodnunk a válaszokhoz.

**Megjegyzés (információelmélet).** Az alsó becslés így is elmondható: $q$ igen/nem válasz összesen legfeljebb $2^q$-féle válaszsorozatot ad. Ha egy kérdezési stratégiát **bináris fával** ábrázolunk — minden csúcsban egy kérdés áll, és a válasz szerint balra vagy jobbra lépünk —, akkor egy $q$ mélységű fának legfeljebb $2^q$ levele van, minden levélhez pedig legfeljebb egy szám tartozhat. Ehhez $2^q \ge n$ kell. Ez az információelmélet alapgondolata: $n$ lehetőség közül egy kiválasztásához $\log_2 n$ bit információ szükséges.

## 10. A Fibonacci-sorozat

> **Definíció (Fibonacci-számok).** Legyen $F_1 = 1$, $F_2 = 1$, és $n \ge 3$ esetén
> $$F_n = F_{n-1} + F_{n-2}. \qquad (*)$$

Az első néhány tag:

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $F_n$ | 1 | 1 | 2 | 3 | 5 | 8 | 13 | 21 | 34 | 55 |

A $(*)$ egyenlőség egy **másodrendű rekurzió**: minden tagot az előző **kettőből** állít elő. Fontos látni, hogy a rekurzió (a „képzési szabály”) önmagában **nem határozza meg** a sorozatot: a $2, 5, 7, 12, 19, \dots$ sorozat is kielégíti. A sorozat egyértelmű megadásához **kezdeti feltétel** is kell — itt $F_1 = F_2 = 1$. Kényelmes a sorozatot visszafelé is kiterjeszteni: a $(*)$ szabály szerint $F_2 = F_1 + F_0$, ezért legyen $F_0 = 0$.

Mivel a sorozatot rekurzió definiálja, a tulajdonságait természetes módon **teljes indukcióval** (2. szakasz) bizonyíthatjuk.

### A Fibonacci-számok összege

> **Feladat.** Mennyi $F_1 + F_2 + \dots + F_k$?

Az első ötlet az lehetne, hogy a tagokat a rekurzió segítségével visszabontjuk $F_1$-re és $F_2$-re, és megszámoljuk, melyik hányszor szerepel. Ez azonban gyorsan áttekinthetetlenné válik. Számoljunk inkább néhány esetet!

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $F_1 + \dots + F_k$ | 1 | 2 | 4 | 7 | 12 | 20 | 33 |
| $F_{k+2}$ | 2 | 3 | 5 | 8 | 13 | 21 | 34 |

A minta szembeötlő.

> **Állítás.** Minden $k \ge 1$ esetén $\displaystyle\sum_{i=1}^{k} F_i = F_{k+2} - 1$.

*Bizonyítás (teljes indukció $k$ szerint).* $k = 1$-re: $F_1 = 1 = 2 - 1 = F_3 - 1$. Tegyük fel, hogy az állítás igaz $k$-ra, és bizonyítsuk $k + 1$-re:
$$F_1 + \dots + F_k + F_{k+1} = (F_{k+2} - 1) + F_{k+1} = (F_{k+1} + F_{k+2}) - 1 = F_{k+3} - 1,$$
ahol az utolsó lépésben a $(*)$ rekurziót használtuk. $\blacksquare$

Figyeljük meg a módszert: **sejtés kis esetekből, majd bizonyítás indukcióval**. Ez a rekurzív sorozatoknál újra és újra bevált stratégia.

### További azonosságok

Ugyanezzel a stratégiával a Fibonacci-számok sok további összefüggése igazolható. Mindegyiket érdemes előbb a táblázaton ellenőrizni.

> **Állítás.** Minden $k \ge 1$ és $n \ge 1$ esetén
>
> 1. $F_1 + F_3 + F_5 + \dots + F_{2k-1} = F_{2k}$ (a páratlan indexű tagok összege);
> 2. $F_1^2 + F_2^2 + \dots + F_k^2 = F_k F_{k+1}$ (a négyzetösszeg);
> 3. $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$ (Cassini-azonosság).

*Bizonyítás.* Mindhárom teljes indukcióval megy.

1. $k = 1$-re $F_1 = 1 = F_2$. Ha az állítás igaz $k$-ra, akkor $F_1 + \dots + F_{2k-1} + F_{2k+1} = F_{2k} + F_{2k+1} = F_{2k+2}$.
2. $k = 1$-re $F_1^2 = 1 = F_1F_2$. Ha igaz $k$-ra, akkor $F_1^2 + \dots + F_{k+1}^2 = F_kF_{k+1} + F_{k+1}^2 = F_{k+1}(F_k + F_{k+1}) = F_{k+1}F_{k+2}$.
3. $n = 1$-re $F_2F_0 - F_1^2 = 0 - 1 = -1$. Ha igaz $n$-re, akkor a rekurziót kétszer használva
$$F_{n+2}F_n - F_{n+1}^2 = (F_{n+1} + F_n)F_n - F_{n+1}^2 = F_n^2 - F_{n+1}(F_{n+1} - F_n) = F_n^2 - F_{n+1}F_{n-1} = -(-1)^n = (-1)^{n+1}. \ \blacksquare$$

A négyzetösszeg-azonosságnak szép geometriai jelentése van: az $1 \times 1$, $1 \times 1$, $2 \times 2$, $3 \times 3$, $5 \times 5$, … négyzeteket egymás mellé illesztve mindig téglalapot kapunk, amelynek oldalai két szomszédos Fibonacci-szám. A Cassini-azonosság szerint pedig két szomszédos Fibonacci-szám relatív prím: ha $d$ osztaná $F_n$-et és $F_{n+1}$-et, akkor a $(-1)^n$-et is osztaná.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.58,
  sq/.style={draw=black!80, thick, fill=black!5}
]
  \draw[sq, fill=black!14] (0, 0) rectangle (1, 1);
  \node at (0.5, 0.5) {\scriptsize $1$};
  \draw[sq, fill=black!8] (0, 1) rectangle (1, 2);
  \node at (0.5, 1.5) {\scriptsize $1$};
  \draw[sq, fill=black!4] (1, 0) rectangle (3, 2);
  \node at (2.0, 1.0) {\footnotesize $2 \times 2$};
  \draw[sq, fill=black!9] (0, 2) rectangle (3, 5);
  \node at (1.5, 3.5) {\footnotesize $3 \times 3$};
  \draw[sq, fill=black!4] (3, 0) rectangle (8, 5);
  \node at (5.5, 2.5) {\small $5 \times 5$};

  \draw[|<->|, >=Stealth, thin] (0, -0.45) -- (8, -0.45) node[midway, below=2pt] {\footnotesize $F_6 = 8$};
  \draw[|<->|, >=Stealth, thin] (8.45, 0) -- (8.45, 5) node[midway, right=2pt] {\footnotesize $F_5 = 5$};
  \node at (4.2, -1.65) {\footnotesize $1^2 + 1^2 + 2^2 + 3^2 + 5^2 = 5 \cdot 8 = F_5 F_6$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — az összeadási képlet.** *Minden $m \ge 1$ és $n \ge 0$ esetén $F_{m+n} = F_mF_{n+1} + F_{m-1}F_n$.*

*Bizonyítás.* Rögzített $n$ mellett erős indukció $m$ szerint. $m = 1$-re $F_{n+1} = F_1F_{n+1} + F_0F_n$, $m = 2$-re $F_{n+2} = F_{n+1} + F_n = F_2F_{n+1} + F_1F_n$. Ha $m \ge 2$, és az állítás igaz $m$-re és $m - 1$-re, akkor összeadva
$$F_{m+1+n} = F_{m+n} + F_{m-1+n} = (F_m + F_{m-1})F_{n+1} + (F_{m-1} + F_{m-2})F_n = F_{m+1}F_{n+1} + F_mF_n. \ \blacksquare$$

Az $m = n$ esetben $F_{2n} = F_n(F_{n+1} + F_{n-1})$, tehát $F_n \mid F_{2n}$. (Általában is igaz, hogy $F_n \mid F_{kn}$.)
:::

### Egy érdekesség

Az egymást követő Fibonacci-számok hányadosa:
$$\frac{F_3}{F_2} = 2,\quad \frac{F_4}{F_3} = 1{,}5,\quad \frac{F_5}{F_4} \approx 1{,}667,\quad \frac{F_6}{F_5} = 1{,}6,\quad \dots,\quad \frac{F_{10}}{F_9} \approx 1{,}6176,\ \dots$$
Úgy tűnik, a hányados egy $1{,}618\ldots$ körüli számhoz tart. Ez az **aranymetszés** aránya; hogy miért, azt a következő szakaszban, az explicit képlet birtokában látjuk be.

## 11. Lineáris rekurziók: a mértani sorozat ötlete

Létezik-e **explicit képlet** $F_n$-re, amelyből a sorozat tagjai az előzők kiszámolása nélkül is megkaphatók?

### Az ötlet

Keressünk olyan **mértani sorozatot**, amely kielégíti a $(*)$ rekurziót! Ha $a_n = q^n$, akkor a $(*)$ feltétel
$$q^n = q^{n-1} + q^{n-2}.$$
A $q = 0$ megoldás érdektelen (a csupa $0$ sorozatot adja). Ha $q \ne 0$, oszthatunk $q^{n-2}$-vel:
$$q^2 = q + 1, \qquad q^2 - q - 1 = 0, \qquad q_{1,2} = \frac{1 \pm \sqrt{5}}{2}.$$
Tehát a
$$\left(\frac{1+\sqrt5}{2}\right)^n \qquad \text{és} \qquad \left(\frac{1-\sqrt5}{2}\right)^n$$
sorozatok kielégítik a $(*)$ rekurziót. Persze egyik sem a Fibonacci-sorozat (nem is egészek). Hogyan lehetne belőlük „kikeverni” a Fibonacci-számokat?

### A megoldások vektorteret alkotnak

Idézzük fel a lineáris algebrából: egy **vektortér** olyan halmaz, amelynek elemei összeadhatók és számmal szorozhatók, a szokásos szabályok szerint (például $\lambda(v_1 + v_2) = \lambda v_1 + \lambda v_2$). A valós számsorozatok vektorteret alkotnak, ha az összeadást és a számmal szorzást tagonként végezzük: $(a_n) + (b_n) = (a_n + b_n)$ és $c\,(a_n) = (c\,a_n)$.

> **Állítás.** A $(*)$ rekurziót kielégítő sorozatok **alteret** alkotnak a sorozatok vektorterében:
>
> 1. ha $(a_n)$ kielégíti $(*)$-ot és $c \in \mathbb{R}$, akkor $(c \cdot a_n)$ is kielégíti;
> 2. ha $(a_n)$ és $(b_n)$ kielégíti $(*)$-ot, akkor $(a_n + b_n)$ is kielégíti.

*Bizonyítás.* 1. Ha $a_n = a_{n-1} + a_{n-2}$, akkor $c\,a_n = c\,(a_{n-1} + a_{n-2}) = c\,a_{n-1} + c\,a_{n-2}$.

2. Ha $a_n = a_{n-1} + a_{n-2}$ és $b_n = b_{n-1} + b_{n-2}$, akkor összeadva
$$a_n + b_n = (a_{n-1} + b_{n-1}) + (a_{n-2} + b_{n-2}). \ \blacksquare$$

Következésképpen az előbb talált két mértani sorozat bármely **lineáris kombinációja**,
$$a_n = \alpha\left(\frac{1+\sqrt5}{2}\right)^n + \beta\left(\frac{1-\sqrt5}{2}\right)^n,$$
is kielégíti a $(*)$ rekurziót, bármilyen $\alpha, \beta$ számokra. Már csak $\alpha$-t és $\beta$-t kell úgy megválasztani, hogy a **kezdeti feltételek** is teljesüljenek. Ehhez a következő egyszerű, de fontos észrevételre van szükség.

::: kiegeszites
**Kiegészítés — Lemma (egyértelműség).** *Ha az $(a_n)_{n \ge 0}$ és $(b_n)_{n \ge 0}$ sorozatok ugyanazt a másodrendű rekurziót elégítik ki — vagyis valamely rögzített $c_1, c_2$ számokkal $n \ge 2$ esetén $a_n = c_1a_{n-1} + c_2a_{n-2}$ és $b_n = c_1b_{n-1} + c_2b_{n-2}$ —, és $a_0 = b_0$, $a_1 = b_1$, akkor $a_n = b_n$ minden $n$-re.*

*Bizonyítás.* Erős teljes indukció $n$ szerint. $n = 0, 1$-re ez a feltétel. Ha $n \ge 2$, és $a_m = b_m$ minden $m < n$-re, akkor
$$a_n = c_1a_{n-1} + c_2a_{n-2} = c_1b_{n-1} + c_2b_{n-2} = b_n. \ \blacksquare$$

Egy másodrendű rekurzió megoldását tehát az első két tagja egyértelműen meghatározza. Ezért ha olyan $\alpha, \beta$-t találunk, amelyekkel a fenti lineáris kombináció az $n = 0$ és $n = 1$ helyen egyezik a Fibonacci-sorozattal, akkor **minden** $n$-re egyezik vele.
:::

### A Binet-képlet

Írjuk fel a feltételeket $n = 0$ és $n = 1$ esetén ($F_0 = 0$, $F_1 = 1$):

- $n = 0$: $\alpha + \beta = F_0 = 0$, tehát $\beta = -\alpha$.
- $n = 1$: $\alpha\cdot\frac{1+\sqrt5}{2} - \alpha\cdot\frac{1-\sqrt5}{2} = \alpha\sqrt5 = F_1 = 1$, tehát $\alpha = \frac{1}{\sqrt5} = \frac{\sqrt5}{5}$.

> **Tétel (Binet-képlet).** Minden $n \ge 0$ esetén
> $$F_n = \frac{1}{\sqrt5}\left[\left(\frac{1+\sqrt5}{2}\right)^n - \left(\frac{1-\sqrt5}{2}\right)^n\right].$$

Meglepő, hogy a jobb oldal — tele irracionális számokkal — mindig egész. Jelölje $\Phi = \frac{1+\sqrt5}{2} \approx 1{,}618$ és $\Psi = \frac{1-\sqrt5}{2} \approx -0{,}618$ a két gyököt. Mivel $|\Psi| < 1$, a $\Psi^n$ tag gyorsan eltűnik, és a Fibonacci-számok lényegében egy mértani sorozat tagjai: $F_n \approx \frac{\Phi^n}{\sqrt5}$.

::: kiegeszites
**Kiegészítés — az aranymetszés.**

*1. $\frac{F_{n+1}}{F_n} \to \Phi$.* A Binet-képlet szerint, $\Phi^n$-nel egyszerűsítve,
$$\frac{F_{n+1}}{F_n} = \frac{\Phi^{n+1} - \Psi^{n+1}}{\Phi^n - \Psi^n} = \Phi\cdot\frac{1 - (\Psi/\Phi)^{n+1}}{1 - (\Psi/\Phi)^n}.$$
Mivel $|\Psi/\Phi| < 1$, a mértani sorozatokról tanultak szerint $(\Psi/\Phi)^n \to 0$, így a tört $1$-hez, a hányados $\Phi$-hez tart.

*2. $F_n$ a $\frac{\Phi^n}{\sqrt5}$ számhoz legközelebbi egész.* Valóban, $\left|F_n - \frac{\Phi^n}{\sqrt5}\right| = \frac{|\Psi|^n}{\sqrt5} \le \frac{1}{\sqrt5} < \frac12$ minden $n \ge 0$-ra. Például $\frac{\Phi^{10}}{\sqrt5} \approx 55{,}004$, és $F_{10} = 55$.
:::

## 12. Az általános másodrendű lineáris rekurzió

A Fibonacci-sorozatnál alkalmazott módszer jóval általánosabban is működik.

> **Definíció.** **Állandó együtthatós, másodrendű lineáris rekurziónak** nevezzük az
> $$a_n = c_1 a_{n-1} + c_2 a_{n-2} \qquad (n \ge 2) \qquad (**)$$
> összefüggést, ahol $c_1, c_2$ adott számok. Ehhez két **kezdeti feltétel** tartozik: $a_0$ és $a_1$ adott.

(Feltesszük, hogy $c_2 \ne 0$; ha $c_2 = 0$, akkor a rekurzió valójában elsőrendű, és a megoldás $n \ge 1$-től egyszerűen mértani sorozat.) Az előző szakasz állítása és bizonyítása szó szerint átvihető: a $(**)$-ot kielégítő sorozatok alteret alkotnak. A lemma szerint pedig minden megoldást egyértelműen meghatároz az $(a_0, a_1)$ pár — szemléletesen: a megoldások altere **kétdimenziós**.

**Az ötlet ugyanaz:** keressünk $(q^n)$ alakú mértani sorozatot, amely kielégíti $(**)$-ot:
$$q^n = c_1 q^{n-1} + c_2 q^{n-2}.$$
Mivel $c_2 \ne 0$, a $q = 0$ nem jó, így $q^{n-2}$-vel oszthatunk:

> **Definíció.** A $(**)$ rekurzió **karakterisztikus egyenlete**
> $$q^2 - c_1 q - c_2 = 0.$$

### Két különböző gyök

> **Tétel.** Ha a karakterisztikus egyenletnek két különböző gyöke van, $q_1 \ne q_2$, akkor a $(**)$ rekurzió minden megoldása
> $$a_n = \alpha\, q_1^n + \beta\, q_2^n$$
> alakú, ahol az $\alpha, \beta$ számokat a kezdeti feltételek egyértelműen meghatározzák.

*Bizonyítás.* A $(q_1^n)$ és a $(q_2^n)$ sorozat kielégíti $(**)$-ot, így — mivel a megoldások alteret alkotnak — tetszőleges $\alpha, \beta$ mellett az $\alpha q_1^n + \beta q_2^n$ sorozat is. Az $n = 0$ és $n = 1$ helyen a kezdeti feltételek:
$$\alpha + \beta = a_0, \qquad \alpha q_1 + \beta q_2 = a_1.$$
Ha ebből a lineáris egyenletrendszerből $\alpha$ és $\beta$ egyértelműen meghatározható, akkor kész vagyunk: a kapott sorozat és $(a_n)$ az első két tagban megegyezik, tehát a lemma szerint minden tagban. $\blacksquare$

::: kiegeszites
**Kiegészítés — az egyenletrendszer megoldása.** Az első egyenlet $q_2$-szeresét a másodikból kivonva $\alpha(q_1 - q_2) = a_1 - a_0q_2$, az első egyenlet $q_1$-szereséből a másodikat kivonva $\beta(q_1 - q_2) = a_0q_1 - a_1$. Mivel $q_1 \ne q_2$, oszthatunk:
$$\alpha = \frac{a_1 - a_0q_2}{q_1 - q_2}, \qquad \beta = \frac{a_0q_1 - a_1}{q_1 - q_2},$$
és ez az egyetlen megoldás. (A lineáris algebra nyelvén: az egyenletrendszer determinánsa $q_2 - q_1 \ne 0$.)

*Komplex gyökök.* Ha a diszkrimináns $c_1^2 + 4c_2 < 0$, akkor a két gyök egymás komplex konjugáltja, $q_2 = \overline{q_1}$. A fenti érvelés szó szerint működik a komplex számok körében is: a megoldás $\alpha q_1^n + \beta q_2^n$, most komplex $\alpha$-val és $\beta$-val. Valós kezdőértékek esetén $\beta = \overline{\alpha}$ adódik, és a két tag összege (egymás konjugáltjai lévén) valós. Például az $a_n = -a_{n-2}$, $a_0 = 0$, $a_1 = 1$ rekurzió karakterisztikus egyenlete $q^2 + 1 = 0$, gyökei $\pm i$, a megoldás $a_n = \frac{i^n - (-i)^n}{2i}$, vagyis a $0, 1, 0, -1, 0, 1, \dots$ periodikus sorozat.
:::

### Kétszeres gyök

Mi a helyzet, ha a karakterisztikus egyenletnek **kétszeres** gyöke van, $q_1 = q_2 = q$? Ez pontosan akkor fordul elő, ha a diszkrimináns $0$, vagyis $c_1^2 + 4c_2 = 0$; ekkor $q = \frac{c_1}{2}$. Ilyenkor a fenti módszer csak **egy** mértani sorozatot ad, $(q^n)$-t, amelynek többszörösei általában nem elégíthetik ki mindkét kezdeti feltételt. Kell egy második, tőle „független” megoldás.

> **Állítás.** Ha a karakterisztikus egyenletnek $q$ kétszeres gyöke, akkor nemcsak a $(q^n)$, hanem az $(n \cdot q^n)$ sorozat is kielégíti a $(**)$ rekurziót.

Az előadáson elhangzott, hogy ez igaz, a bizonyítás házi feladat volt.

::: kiegeszites
**Kiegészítés — bizonyítás.** Azt kell belátnunk, hogy minden $n \ge 2$-re
$$n q^n = c_1 (n-1) q^{n-1} + c_2 (n-2) q^{n-2}.$$
Mivel $q = \frac{c_1}{2} \ne 0$ (hiszen $c_2 \ne 0$ miatt $c_1 \ne 0$), oszthatunk $q^{n-2}$-vel, és átrendezve a bizonyítandó állítás:
$$n q^2 - c_1(n-1)q - c_2(n-2) = 0 \iff n\big(q^2 - c_1q - c_2\big) + \big(c_1 q + 2c_2\big) = 0.$$
Az első zárójel $0$, mert $q$ gyöke a karakterisztikus egyenletnek. A második zárójel:
$$c_1q + 2c_2 = c_1\cdot\frac{c_1}{2} + 2c_2 = \frac{c_1^2 + 4c_2}{2} = 0,$$
mert a diszkrimináns $0$. $\blacksquare$
:::

> **Tétel.** Ha a karakterisztikus egyenletnek $q$ kétszeres gyöke, akkor a $(**)$ rekurzió minden megoldása
> $$a_n = \alpha\, q^n + \beta\, n\, q^n$$
> alakú, ahol $\alpha, \beta$ a kezdeti feltételekből egyértelműen meghatározható.

::: kiegeszites
**Kiegészítés — bizonyítás.** Az állítás és az altér-tulajdonság szerint minden ilyen alakú sorozat megoldás. A kezdeti feltételek: $n = 0$-ra $\alpha = a_0$; $n = 1$-re $(\alpha + \beta)q = a_1$, ahonnan ($q \ne 0$ miatt) $\beta = \frac{a_1}{q} - a_0$. Ezek egyértelműen meghatározott számok, és a lemma szerint a kapott sorozat minden tagban megegyezik $(a_n)$-nel. $\blacksquare$
:::

### Kidolgozott példa

> **Feladat.** Oldjuk meg az $a_n = 4a_{n-1} - 4a_{n-2}$ rekurziót az $a_0 = 2$, $a_1 = 6$ kezdeti feltételekkel!

*Megoldás.* 1. **A karakterisztikus egyenlet felírása:** $q^2 - 4q + 4 = 0$, azaz $(q-2)^2 = 0$. A gyök kétszeres: $q_1 = q_2 = 2$.

2. **Két megoldássorozat:** $(2^n)$ és $(n \cdot 2^n)$, tehát $a_n = \alpha\cdot 2^n + \beta\cdot n\cdot 2^n$.

3. **Kezdeti feltételek:**
   - $n = 0$: $2 = \alpha\cdot 2^0 + \beta\cdot 0\cdot 2^0 = \alpha$, tehát $\alpha = 2$;
   - $n = 1$: $6 = \alpha\cdot 2 + \beta\cdot 1\cdot 2 = 4 + 2\beta$, tehát $\beta = 1$.

4. **Eredmény:** $a_n = 2\cdot 2^n + n\cdot 2^n = (n+2)\cdot 2^n$.

*Ellenőrzés:* a rekurzióból $a_2 = 4\cdot 6 - 4\cdot 2 = 16$, a képletből $a_2 = 4 \cdot 4 = 16$. $\blacksquare$

Még két rövid példa; az elsőben a kezdeti feltételek nem $a_0$-nál kezdődnek.

*Példa.* A karakterisztikus egyenlet gyökei $q_1 = 2$ és $q_2 = 3$, a kezdőértékek $a_1 = 1$, $a_2 = 2$. Ekkor $a_n = \alpha 2^n + \beta 3^n$, és $2\alpha + 3\beta = 1$, $4\alpha + 9\beta = 2$. Az első egyenlet kétszeresét kivonva $3\beta = 0$, tehát $\beta = 0$, $\alpha = \frac12$, és $a_n = 2^{n-1}$. (A rekurzió itt $a_n = 5a_{n-1} - 6a_{n-2}$, és valóban $5 \cdot 2^{n-2} - 6 \cdot 2^{n-3} = 2^{n-3}(10 - 6) = 2^{n-1}$.)

*Példa.* A karakterisztikus egyenletnek $q = 2$ kétszeres gyöke, $a_0 = 2$, $a_1 = 3$. Ekkor $a_n = (\alpha + \beta n)2^n$, ahol $\alpha = a_0 = 2$ és $2(\alpha + \beta) = 3$, tehát $\beta = -\frac12$, és
$$a_n = \left(2 - \frac{n}{2}\right)2^n = (4 - n)\,2^{n-1}.$$

### Magasabb rendű rekurziók

A módszer szó szerint átvihető arra az esetre is, amikor minden tag az előző $k$ tagtól függ.

> **Definíció.** **$k$-adrendű, állandó együtthatós lineáris rekurzió** az
> $$a_n = c_1a_{n-1} + c_2a_{n-2} + \dots + c_ka_{n-k} \qquad (n \ge k)$$
> összefüggés, ahol $c_1, \dots, c_k$ adott számok és $c_k \ne 0$. A sorozatot az $a_0, \dots, a_{k-1}$ kezdőértékek egyértelműen meghatározzák. A rekurzió **karakterisztikus egyenlete**
> $$q^k - c_1q^{k-1} - c_2q^{k-2} - \dots - c_k = 0.$$

A karakterisztikus egyenletet ugyanúgy kapjuk, mint eddig: a $q^n$ mértani sorozatot behelyettesítjük, és $q^{n-k}$-val osztunk. A megoldások most is alteret alkotnak, és ez az altér — az egyértelműségi lemma $k$ kezdőértékes változata szerint — **$k$-dimenziós**. Elég tehát $k$ „független” megoldást találni.

> **Tétel.** Legyenek a karakterisztikus egyenlet (komplex) gyökei $q_1, \dots, q_s$, rendre $m_1, \dots, m_s$ multiplicitással ($m_1 + \dots + m_s = k$). Ekkor a rekurzió minden megoldása
> $$a_n = \sum_{i=1}^{s}\big(\alpha_{i,0} + \alpha_{i,1}n + \alpha_{i,2}n^2 + \dots + \alpha_{i,m_i-1}n^{m_i-1}\big)\,q_i^n$$
> alakú, ahol a $k$ darab $\alpha_{i,j}$ együtthatót a kezdeti feltételek egyértelműen meghatározzák.

Egy $m$-szeres gyök tehát a $q^n, nq^n, \dots, n^{m-1}q^n$ sorozatokat adja; $k = 2$-re ez éppen a két korábbi tétel. Az együtthatók egyértelmű meghatározhatóságát (egy Vandermonde-típusú determináns nemnullaságát) nem bizonyítjuk.

::: kiegeszites
**Kiegészítés — miért megoldás az $n^jq^n$ sorozat?** Legyen $p(x) = x^k - c_1x^{k-1} - \dots - c_k$ a karakterisztikus polinom, és $q$ legalább $m$-szeres gyöke, $0 \le j \le m - 1$. Rögzített $n \ge k$ mellett tekintsük az
$$f(x) = x^{n-k}p(x) = x^n - c_1x^{n-1} - \dots - c_kx^{n-k}$$
polinomot; ennek $q$ szintén legalább $m$-szeres gyöke. Jelölje $D$ az $f \mapsto x f'$ műveletet. Mivel $D(x^t) = t x^t$,
$$D^j f(x) = n^jx^n - c_1(n-1)^jx^{n-1} - \dots - c_k(n-k)^jx^{n-k}.$$
A $D^jf$ polinom az $f, f', \dots, f^{(j)}$ deriváltak $x$-hatványokkal vett kombinációja, és ezek mind eltűnnek $q$-ban, mert $j < m$ (egy $m$-szeres gyök az első $m - 1$ deriváltnak is gyöke). Tehát $D^jf(q) = 0$, ami átrendezve
$$n^jq^n = c_1(n-1)^jq^{n-1} + \dots + c_k(n-k)^jq^{n-k}$$
— vagyis az $a_n = n^jq^n$ sorozat kielégíti a rekurziót. $\blacksquare$
:::

### Visszafelé: rekurzió adott megoldáshoz

A tétel visszafelé is használható: ha ismerjük a megoldás alakját, kiolvashatjuk belőle a karakterisztikus egyenlet gyökeit, és abból a rekurziót.

- $a_n = 5\cdot n\cdot 2^n$: ilyen tag a $2$ kétszeres gyökéből származik, a karakterisztikus egyenlet $(q-2)^2 = q^2 - 4q + 4 = 0$, a rekurzió tehát $a_n = 4a_{n-1} - 4a_{n-2}$.
- $a_n = 3\cdot 2^n + 3\cdot(-2)^n$: a gyökök $2$ és $-2$, az egyenlet $(q-2)(q+2) = q^2 - 4 = 0$, a rekurzió $a_n = 4a_{n-2}$ (ez is másodrendű, csak $c_1 = 0$).
- $a_n = n^3$: ez az $1$ négyszeres gyökéhez tartozó $n^3\cdot 1^n$ tag. Az egyenlet $(q-1)^4 = q^4 - 4q^3 + 6q^2 - 4q + 1 = 0$, a rekurzió $a_n = 4a_{n-1} - 6a_{n-2} + 4a_{n-3} - a_{n-4}$, tehát **negyedrendű**.

> **Állítás.** Az $a_n = n^3$ sorozat nem megoldása semmilyen másodrendű, állandó együtthatós lineáris rekurziónak.

*Bizonyítás (indirekt).* Tegyük fel, hogy minden $n \ge 2$-re $n^3 = c_1(n-1)^3 + c_2(n-2)^3$. Mindkét oldal $n$-nek polinomja, és végtelen sok helyen egyenlők, tehát az együtthatóik is egyenlők. A jobb oldal kifejtve
$$(c_1 + c_2)n^3 - (3c_1 + 6c_2)n^2 + (3c_1 + 12c_2)n - (c_1 + 8c_2).$$
Az $n^3$ és $n^2$ együtthatóiból $c_1 + c_2 = 1$ és $3c_1 + 6c_2 = 0$, ahonnan $c_1 = 2$, $c_2 = -1$. Ekkor azonban az $n$ együtthatója $3 \cdot 2 - 12 = -6 \ne 0$ — ellentmondás. $\blacksquare$

(Más szóval: egy másodrendű rekurzió megoldásaiban a polinomiális szorzó legfeljebb elsőfokú lehet, az $n^3$ ennél „túl gyorsan” változik.)

## 13. A lépcsőmászás feladata

> **Feladat.** Egy $n$ fokú lépcsőn hányféleképpen lehet felmenni, ha minden lépésben $1$ vagy $2$ fokot lépünk?

Ez a feladat jól mutatja a rekurzív gondolkodás menetét, amelyet az előadáson három lépésre bontottunk.

**0. lépés: nevezzük el a keresett mennyiséget.** Jelölje $L_n$ az $n$ fokú lépcsőn való felmenések számát.

**1. lépés: számoljunk ki kis eseteket.**

| $n$ | 1 | 2 | 3 | 4 |
|:-:|:-:|:-:|:-:|:-:|
| $L_n$ | 1 | 2 | 3 | 5 |

Például $n = 3$-ra a lehetőségek: $1+1+1$, $1+2$, $2+1$; $n = 4$-re: $1+1+1+1$, $1+1+2$, $1+2+1$, $2+1+1$, $2+2$.

**2. lépés: keressünk lineáris rekurziót (esetszétválasztással).** Válasszuk szét a felmenéseket aszerint, hogy az **utolsó** lépés $1$ vagy $2$ fokos volt-e. Ha $1$ fokos, akkor előtte az $(n-1)$-edik fokra kellett feljutnunk, ez $L_{n-1}$-féleképpen történhetett. Ha $2$ fokos, akkor előtte az $(n-2)$-edik fokra, ez $L_{n-2}$ lehetőség. A két eset diszjunkt, így $n \ge 3$ esetén
$$L_n = L_{n-1} + L_{n-2}.$$

Ez éppen a Fibonacci-rekurzió! A kezdőértékek: $L_1 = 1 = F_2$ és $L_2 = 2 = F_3$. Mivel a két sorozat ugyanazt a rekurziót elégíti ki, és az első két tagjuk egyezik, a 11. szakasz lemmája szerint (eltolt indexeléssel)
$$L_n = F_{n+1} \quad \text{minden } n \ge 1 \text{ esetén.}$$

### Ötletek a rekurzió felállítására

A lépcsőmászás mintájára sok feladat megoldható. A legfontosabb ötlet mindig ugyanaz: **vizsgáljuk meg, hogyan végződhet (vagy kezdődhet) az objektum, és a maradékot ismerjük fel kisebb, ugyanilyen típusú feladatként.**

*Példa.* Hány olyan $n$ hosszú $0$–$1$ sorozat van, amelyben **nincs két szomszédos $1$-es**? Jelölje ezt $b_n$; $b_1 = 2$ ($0$, $1$), $b_2 = 3$ ($00$, $01$, $10$). Ha a sorozat utolsó jegye $0$, előtte tetszőleges jó $(n-1)$ hosszú sorozat állhat; ha $1$, akkor az utolsó előtti jegy $0$, és előtte tetszőleges jó $(n-2)$ hosszú sorozat áll. Tehát $b_n = b_{n-1} + b_{n-2}$, és a kezdőértékekből $b_n = F_{n+2}$.

*Példa.* Hányféleképpen fedhető le egy $2 \times n$-es tábla $1 \times 2$-es dominókkal? Ha $d_n$ a lefedések száma, akkor a bal szélső oszlopot vagy egy álló dominó fedi (a maradék $2 \times (n-1)$-es), vagy két egymás feletti fekvő dominó (a maradék $2 \times (n-2)$-es). Így $d_n = d_{n-1} + d_{n-2}$, $d_1 = 1$, $d_2 = 2$, tehát $d_n = F_{n+1}$ — a lépcsőmászással azonos feladat ($1$ fok = álló dominó, $2$ fok = két fekvő dominó).

*Példa (nem homogén rekurzió).* A 2. szakaszban a sík felosztásánál az $r_n = r_{n-1} + n$ rekurziót kaptuk. Ez nem az eddigi alakú (van benne egy $n$-től függő tag), de a különbségeket összegezve közvetlenül megoldható.

Az előadáson látott lépéseket kiegészítve a rekurzió felállításának teljes receptje: **(0)** nevezzük el a mennyiséget; **(1)** számoljunk ki kis eseteket; **(2)** esetszétválasztással (az utolsó vagy az első lépés szerint) fejezzük ki a kisebb esetekkel; **(3)** a kezdőértékeket is határozzuk meg; **(4)** oldjuk meg a rekurziót (karakterisztikus egyenlettel), vagy ismerjük fel egy már ismert sorozatként; **(5)** ellenőrizzük a kis eseteken.

## 14. Rácsutak és a tükrözési elv

> **Algoritmikus példa:** [Rácsutak, Tükrözési elv & Folyó-probléma](../../algorithms/racsutak-tukrozes.html)

A Catalan-számok előkészítéseként két, első ránézésre egymástól távoli feladatot vizsgálunk.

### Rácsutak

> **Feladat.** A síkon az $S = (0, 0)$ pontból az $E = (a, b)$ pontba szeretnénk eljutni úgy, hogy minden lépésben $1$-et lépünk **jobbra** vagy $1$-et **felfelé**. Hányféle ilyen útvonal (töröttvonal) van?

> **Állítás.** Az ilyen útvonalak száma $\displaystyle\binom{a+b}{a}$.

::: kiegeszites
**Kiegészítés — bizonyítás.** Minden útvonal pontosan $a$ jobbra és $b$ felfelé lépésből áll, összesen $a + b$ lépésből. Az útvonalat egyértelműen meghatározza, hogy az $a + b$ lépés közül melyik $a$ a jobbra lépés; és minden ilyen kiválasztás pontosan egy útvonalat ad. (Ez bijekció az útvonalak és az $[a+b]$ halmaz $a$ elemű részhalmazai között.) Az útvonalak száma tehát $\binom{a+b}{a}$. Másképp: ez a $J\dots J\,F\dots F$ szó ($a$ darab $J$, $b$ darab $F$) ismétléses permutációinak száma, $\frac{(a+b)!}{a!\,b!}$. $\blacksquare$
:::

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.85,
  gridline/.style={draw=black!25, thin},
  axis/.style={draw=black!60, -{Stealth[scale=0.8]}, thick},
  pathstep/.style={draw=black, very thick, -{Stealth[scale=0.8]}},
  pt/.style={circle, draw=black, fill=black, inner sep=1.8pt}
]
  \draw[gridline] (0, 0) grid (4, 3);
  \draw[axis] (-0.4, 0) -- (4.7, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.4) -- (0, 3.7) node[above] {\footnotesize $y$};

  \foreach \x in {1, 2, 3, 4} {
    \draw (\x, 0.08) -- (\x, -0.08) node[below] {\scriptsize \x};
  }
  \foreach \y in {1, 2, 3} {
    \draw (0.08, \y) -- (-0.08, \y) node[left] {\scriptsize \y};
  }

  \draw[pathstep] (0,0) -- (1,0) node[midway, below=1pt] {\scriptsize $J$};
  \draw[pathstep] (1,0) -- (2,0) node[midway, below=1pt] {\scriptsize $J$};
  \draw[pathstep] (2,0) -- (2,1) node[midway, right=1pt] {\scriptsize $F$};
  \draw[pathstep] (2,1) -- (3,1) node[midway, below=1pt] {\scriptsize $J$};
  \draw[pathstep] (3,1) -- (3,2) node[midway, right=1pt] {\scriptsize $F$};
  \draw[pathstep] (3,2) -- (3,3) node[midway, right=1pt] {\scriptsize $F$};
  \draw[pathstep] (3,3) -- (4,3) node[midway, above=1pt] {\scriptsize $J$};

  \node[pt, label=below left:{\footnotesize $S(0,0)$}] at (0,0) {};
  \node[pt, label=above right:{\footnotesize $E(4,3)$}] at (4,3) {};

  \node[align=center] at (2, -1.15) {\footnotesize Egy rácsút $(0,0)$-ból $(4,3)$-ba: $4$ darab $J$ és $3$ darab $F$ lépés; \\ \footnotesize összesen $\binom{4+3}{4} = 35$ ilyen út van.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Ferde utak a rácson

Egy másik gyakori — a következő szakaszban közvetlenül is használható — rácsútmodellben a lépések iránya átlós.

> **Definíció (Ferde út).** *Ferde lépésnek* nevezzük az $(1, 1)$ vektorral (ferdén felfelé) vagy az $(1, -1)$ vektorral (ferdén lefelé) való lépést. Egy rácspontokon haladó út **ferde út**, ha minden lépése ferde lépés.

Mivel minden ferde lépés pontosan $1$-gyel növeli az $x$-koordinátát, egy $(0, 0)$-ból az $(a, b)$ pontba vezető ferde út szükségképpen pontosan $a$ lépésből áll.

> **Lemma (Ferde utak száma).** Legyenek $a \ge 0$ és $b \in \mathbb{Z}$ egészek. Az origóból az $(a, b)$ pontba vezető ferde utak száma
> $$\binom{a}{(a+b)/2},$$
> ha $a + b$ páros és $|b| \le a$; különben nincs ilyen út.

*Bizonyítás.* Jelölje $f$ a felfelé, $\ell$ a lefelé lépések számát. Mivel minden lépés $1$-gyel növeli az $x$-koordinátát, $f + \ell = a$; az $y$-koordináta felfelé lépéskor $1$-gyel nő, lefelé lépéskor $1$-gyel csökken, így $f - \ell = b$. A két egyenletet összeadva $2f = a + b$, vagyis
$$f = \frac{a + b}{2}.$$
Ez pontosan akkor egész, ha $a + b$ páros, és pontosan akkor esik $0$ és $a$ közé ($0 \le f \le a$, azaz $0 \le \frac{a+b}{2} \le a \iff -a \le b \le a$), ha $|b| \le a$. Ilyenkor az $a$ lépés közül pontosan az a kérdés, melyik $f = \frac{a+b}{2}$ lépés megy ferdén felfelé, tehát az utak száma $\binom{a}{(a+b)/2}$. $\blacksquare$

**Megjegyzés (Binomiális együttható kiterjesztése).** A $|b| \le a$ feltétel szemléletesen azt jelenti, hogy az $(a, b)$ pont az $y = x$ és az $y = -x$ egyenesek közötti, a pozitív $x$-tengelyt tartalmazó szögtartományban fekszik. Ha megállapodunk abban, hogy $\binom{n}{m} = 0$, valahányszor $m < 0$ vagy $m > n$ (összhangban azzal, hogy egy $n$ elemű halmaznak ilyenkor nincs $m$ elemű részhalmaza), akkor a lemma $\binom{a}{(a+b)/2}$ képlete minden olyan esetben igaz, amikor $a + b$ páros.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.68,
  gridline/.style={draw=black!20, thin},
  axis/.style={draw=black!60, -{Stealth[scale=0.8]}, thick},
  cone/.style={draw=black!45, dashed},
  pathstep/.style={draw=black, very thick, -{Stealth[scale=0.8]}},
  pt/.style={circle, draw=black, fill=black, inner sep=1.7pt}
]
  \draw[gridline] (0, -2) grid (6, 4);
  \draw[axis] (-0.4, 0) -- (6.7, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -2.4) -- (0, 4.4) node[above] {\footnotesize $y$};
  \draw[cone] (0,0) -- (4.3, 4.3) node[above right] {\scriptsize $y=x$};
  \draw[cone] (0,0) -- (2.3, -2.3) node[right] {\scriptsize $y=-x$};

  \draw[pathstep] (0,0) -- (1,1);
  \draw[pathstep] (1,1) -- (2,2);
  \draw[pathstep] (2,2) -- (3,1);
  \draw[pathstep] (3,1) -- (4,2);
  \draw[pathstep] (4,2) -- (5,3);
  \draw[pathstep] (5,3) -- (6,2);

  \node[pt, label=below left:{\footnotesize $(0,0)$}] at (0,0) {};
  \node[pt, label=right:{\footnotesize $(6,2)$}] at (6,2) {};

  \node[align=center] at (3.2, -3.5) {\footnotesize Ferde út $(0,0)$-ból $(6,2)$-be: $6$ lépésből $f = \frac{6+2}{2} = 4$ felfelé, \\ \footnotesize $\ell = 2$ lefelé; összesen $\binom{6}{4} = 15$ út.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### A folyó-probléma

> **Feladat.** Egy egyenes folyó ugyanazon partján áll a $B$ pont és az $M$ pont. A $B$-ből az $M$-be kell eljutnunk úgy, hogy közben **érintjük a folyót** (például vizet merítünk belőle). Melyik a legrövidebb útvonal?

Az ötlet a **tükrözés**. Tükrözzük az $M$ pontot a folyó egyenesére; a tükörképe legyen $M'$. Ha $P$ a folyó egy tetszőleges pontja, akkor a tükrözés miatt $|PM| = |PM'|$, így a $B \to P \to M$ útvonal hossza
$$|BP| + |PM| = |BP| + |PM'| \ge |BM'|$$
a háromszög-egyenlőtlenség szerint, egyenlőséggel pontosan akkor, ha $P$ a $BM'$ szakaszon van. A legrövidebb útvonal tehát az, amelyik a folyót a $BM'$ szakasz és a folyó metszéspontjában érinti.

Valójában többet is kaptunk: egy **kölcsönösen egyértelmű megfeleltetést** a folyót érintő $B \to M$ útvonalak és a $B \to M'$ útvonalak között. Egy folyót érintő útvonalnak az **első** érintési pont *utáni* részét tükrözzük a folyóra, így egy $B$-ből $M'$-be vezető útvonalat kapunk; megfordítva, minden $B \to M'$ útvonal keresztezi a folyót (hiszen $B$ és $M'$ a két ellentétes parton van), és ha az első közös pont utáni részét visszatükrözzük, a folyót érintő $B \to M$ útvonalat kapunk. Ez a két művelet egymás inverze. (Megjegyezzük, hogy pontosan ugyanilyen érvényes bijekciót kapunk akkor is, ha az első érintési pont helyett mindenütt az **utolsó** érintési pont utáni részt tükrözzük.) Ez a **tükrözési elv**, és a következő szakaszban rácsutakra alkalmazzuk.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  river/.style={draw=black!70, very thick},
  bank/.style={draw=none, fill=black!6},
  pathopt/.style={draw=black, very thick},
  pathsub/.style={draw=black!50, dashed, thick},
  pathalt/.style={draw=black!40, thick},
  pt/.style={circle, draw=black, fill=black, inner sep=1.8pt}
]
  \fill[bank] (-0.5, -0.15) rectangle (6.5, 0.15);
  \draw[river] (-0.5, 0) -- (6.5, 0) node[right] {\footnotesize folyó ($y=0$)};

  \node[pt, label=above left:{\small $B$}] (B) at (0.8, 2.0) {};
  \node[pt, label=above right:{\small $M$}] (M) at (5.2, 1.6) {};
  \node[pt, label=below right:{\small $M'$ \footnotesize (tükörkép)}] (Mp) at (5.2, -1.6) {};
  \node[pt, label=above:{\footnotesize $P^*$}] (Pstar) at (3.24, 0) {};
  \node[pt, label=above:{\footnotesize $P$}] (Palt) at (1.8, 0) {};

  \draw[draw=black!30, dashed] (M) -- (Mp);
  \draw[pathopt] (B) -- (Pstar) -- (M);
  \draw[pathsub] (Pstar) -- (Mp);
  \draw[pathalt] (B) -- (Palt) -- (M);
  \draw[draw=black!30, dashed] (Palt) -- (Mp);

  \node[align=center] at (3.0, -2.75) {\footnotesize A tükrözési elv: $|BP| + |PM| = |BP| + |PM'| \ge |BM'|$, \\ \footnotesize egyenlőség a $P^*$ metszéspontban áll fenn.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

## 15. A Catalan-számok

A **Catalan-számok** Eugène Charles Catalan belga matematikusról kapták a nevüket. A sorozat első tagjai
$$1, 1, 2, 5, 14, 42, 132, \dots$$
Rengeteg leszámlálási feladat vezet rájuk. Most egy ilyen feladaton keresztül vezetjük be őket, és megmutatjuk, hogyan számolhatók ki: először a tükrözési elvvel, a következő szakaszban pedig — ahol előkerül a rekurziós gondolat is — rekurzióval.

### A pénztár-feladat

> **Feladat.** Egy mozipénztár előtt $2n$ ember áll sorban. A jegy $1$ euróba kerül; $n$ embernél egy $1$ eurós, $n$ embernél egy $2$ eurós érme van. A pénztárban kezdetben **nincs pénz**. A $2$ eurós érmével fizetőknek $1$ eurót vissza kell adni. Hányféle lehet a sorban állók sorrendje (csak azt figyeljük, ki milyen érmével fizet), ha azt szeretnénk, hogy a pénztáros **mindig vissza tudjon adni**?

Ha például az első ember $2$ euróval fizet, akkor nem lehet visszaadni: ez egy rossz sorban állás. Kis esetek: $n = 1$-re csak az $(1, 2)$ sorrend jó; $n = 2$-re az $(1, 1, 2, 2)$ és az $(1, 2, 1, 2)$, tehát $2$ jó sorrend van; $n = 3$-ra $5$.

A feladat sokféle alakban megfogalmazható:

- **$\pm 1$ sorozatok.** Írjunk $+1$-et minden $1$ eurós és $-1$-et minden $2$ eurós fizetőhöz. A pénztárban levő $1$ eurósok száma a sorozat részletösszege. A jó sorrendek tehát éppen azok a sorozatok, amelyek $n$ darab $+1$-ből és $n$ darab $-1$-ből állnak, és **minden kezdőszeletük összege nemnegatív**. Például $n = 5$-re a
$$+\,-\,+\,+\,+\,-\,+\,-\,-\,-$$
sorozat részletösszegei $1, 0, 1, 2, 3, 2, 3, 2, 1, 0$, tehát jó.

- **Helyes zárójelezések.** Ha $+1$ helyett „(”-t, $-1$ helyett „)”-t írunk, a jó sorozatok éppen a helyesen zárójelezett kifejezések $n$ zárójelpárral, például $(\,(\,(\,\dots)\,\dots)\,\dots)$.
- **Rácsutak.** Ezt a változatot érdemes lerajzolni.

### Ábrázoljuk!

Feleltessük meg minden sorrendnek egy rácsutat (töröttvonalat): az $1$ eurós fizető legyen egy **jobbra** lépés, a $2$ eurós egy **felfelé** lépés. Ez kölcsönösen egyértelmű megfeleltetés a sorrendek és a $(0, 0)$-ból az $(n, n)$-be vezető rácsutak között. Ha $j$ ember fizetett már, és közülük $x$ fizetett $1$, $y$ pedig $2$ euróval, akkor az út az $(x, y)$ pontban van, a pénztárban pedig $x - y$ darab $1$ eurós van.

**Mikor rossz egy sorrend?** Pontosan akkor, ha valamikor egy $2$ eurós fizető üres pénztárhoz érkezik, vagyis ha az út valamikor az $y = x$ átló **fölé** lép. Mivel az út rácspontokon halad, ez azt jelenti, hogy az út **rálép az $y = x + 1$ egyenesre**. Ez a **tiltott egyenes**: ha rálépünk, baj van.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  gridline/.style={draw=black!25, thin},
  axis/.style={draw=black!60, -{Stealth[scale=0.8]}, thick},
  diag/.style={draw=black!75, thick},
  forbidden/.style={draw=black!60, dashed, thick},
  goodpath/.style={draw=black, very thick},
  pt/.style={circle, draw=black, fill=black, inner sep=1.8pt}
]
  \fill[black!4] (0,0) -- (4,0) -- (4,4) -- cycle;
  \draw[gridline] (0,0) grid (4,4);
  \draw[axis] (-0.3, 0) -- (4.8, 0) node[right] {\footnotesize $x$ \scriptsize ($1$ eurósok)};
  \draw[axis] (0, -0.3) -- (0, 4.8) node[above] {\footnotesize $y$ \scriptsize ($2$ eurósok)};

  \foreach \i in {1, 2, 3, 4} {
    \draw (\i, 0.08) -- (\i, -0.08) node[below] {\scriptsize \i};
    \draw (0.08, \i) -- (-0.08, \i) node[left] {\scriptsize \i};
  }

  \draw[diag] (-0.2, -0.2) -- (4.5, 4.5) node[right] {\footnotesize $y = x$ \scriptsize (egyenleg $\ge 0$)};
  \draw[forbidden] (-0.2, 0.8) -- (3.8, 4.8) node[above] {\footnotesize $y = x + 1$ \scriptsize (tiltott egyenes)};

  \draw[goodpath] (0,0) -- (1,0) -- (2,0) -- (2,1) -- (3,1) -- (3,2) -- (3,3) -- (4,3) -- (4,4);

  \node[pt, label=below left:{\footnotesize $(0,0)$}] at (0,0) {};
  \node[pt, label=below right:{\footnotesize $(4,4)$}] at (4,4) {};

  \node[align=center] at (2.4, -1.25) {\footnotesize Jó sorrend (Dyck-út): az út végig az $y = x$ átlón vagy alatta halad ($x \ge y$), \\ \footnotesize így elkerüli a tiltott egyenest.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Dobjuk ki a rosszat!

Az összes út száma $\binom{2n}{n}$ (14. szakasz). A jó utak számához meg kell számolnunk a rossz utakat, vagyis azokat, amelyek érintik a tiltott egyenest. Ehhez a tükrözési elvet használjuk.

> **Állítás.** A $(0,0)$-ból $(n, n)$-be vezető, az $y = x + 1$ egyenest érintő rácsutak kölcsönösen egyértelműen megfeleltethetők a $(0, 0)$-ból az $(n-1, n+1)$ pontba vezető rácsutaknak.

*Bizonyítás.* Az $y = x + 1$ egyenesre való tükrözés az $(x, y)$ pontot az $(y - 1, x + 1)$ pontba viszi, és a jobbra lépéseket felfelé lépésekké alakítja, és fordítva. Az $(n, n)$ pont tükörképe $(n-1, n+1)$.

Legyen $P$ egy rossz út, és $T$ az a pont, ahol $P$ **először** érinti a tiltott egyenest. Tükrözzük $P$-nek a $T$ **utáni** részét az egyenesre, a $T$ előtti részt pedig hagyjuk változatlanul. Az így kapott út $(0,0)$-ból indul, és a tükörképbe, $(n-1, n+1)$-be érkezik.

Megfordítva: minden $(0,0) \to (n-1, n+1)$ út érinti a tiltott egyenest. Az $y - x$ különbség ugyanis a $(0,0)$ pontban $0$, a végpontban $2$, és minden lépés $\pm 1$-gyel változtatja, tehát valahol $1$ — ott az út a tiltott egyenesen van. Az első ilyen pont utáni részt visszatükrözve egy $(0,0) \to (n, n)$ rossz utat kapunk.

A két eljárás egymás inverze, mert a tükrözés nem változtat az első érintési ponton és az azt megelőző szakaszon. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.85,
  gridline/.style={draw=black!25, thin},
  axis/.style={draw=black!60, -{Stealth[scale=0.8]}, thick},
  diag/.style={draw=black!40, thin},
  forbidden/.style={draw=black!70, dashed, thick},
  commonpath/.style={draw=black, very thick},
  origtail/.style={draw=black!45, line width=1.4pt},
  refltail/.style={draw=black, very thick, dashed},
  pt/.style={circle, draw=black, fill=black, inner sep=1.8pt},
  hitpt/.style={circle, draw=black, fill=white, very thick, inner sep=2.2pt}
]
  \draw[gridline] (0,0) grid (4,5);
  \draw[axis] (-0.3, 0) -- (4.8, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.3) -- (0, 5.6) node[above] {\footnotesize $y$};

  \foreach \x in {1, 2, 3, 4} {
    \draw (\x, 0.08) -- (\x, -0.08) node[below] {\scriptsize \x};
  }
  \foreach \y in {1, 2, 3, 4, 5} {
    \draw (0.08, \y) -- (-0.08, \y) node[left] {\scriptsize \y};
  }

  \draw[diag] (-0.2, -0.2) -- (4.5, 4.5) node[above right] {\scriptsize $y = x$};
  \draw[forbidden] (-0.3, 0.7) -- (4.3, 5.3) node[above right] {\footnotesize $y = x + 1$ \scriptsize (tiltott egyenes)};

  \draw[commonpath] (0,0) -- (1,0) -- (1,1) -- (1,2);
  \draw[origtail] (1,2) -- (2,2) -- (3,2) -- (3,3) -- (4,3) -- (4,4);
  \draw[refltail] (1,2) -- (1,3) -- (1,4) -- (2,4) -- (2,5) -- (3,5);
  \draw[draw=black!30, dotted, thick] (4,4) -- (3,5);

  \node[pt, label=below left:{\footnotesize $(0,0)$}] at (0,0) {};
  \node[hitpt, label=above left:{\small $T(1,2)$}] at (1,2) {};
  \node[pt, label=below right:{\small $(4,4) = (n,n)$}] at (4,4) {};
  \node[pt] at (3,5) {};
  \node[above] at (2.15, 5.12) {\small $(3,5) = (n-1, n+1)$};

  \node at (2.0, -1.4) {\footnotesize\begin{tabular}{c}
    André tükrözése: az első érintési pont ($T$) utáni szakaszt tükrözve \\
    a végpont az $(n,n)$ célpontból az $(n-1,n+1)$ tükörképbe jut. \\
    \scriptsize (Szürke: eredeti folytatás, fekete szaggatott: tükrözött folytatás)
  \end{tabular}};
\end{tikzpicture}
\end{adjustbox}
\end{center}

A 14. szakasz szerint a $(0, 0) \to (n-1, n+1)$ utak száma $\binom{(n-1)+(n+1)}{n-1} = \binom{2n}{n-1}$. Így a jó utak száma $\binom{2n}{n} - \binom{2n}{n-1}$.

> **Tétel (a Catalan-számok képlete).** A pénztár-feladat jó sorrendjeinek száma — az $n$-edik **Catalan-szám** —
> $$C_n = \binom{2n}{n} - \binom{2n}{n-1} = \frac{1}{n+1}\binom{2n}{n}.$$

::: kiegeszites
**Kiegészítés — a második egyenlőség.** Mivel $(n+1)! = (n+1)\cdot n!$ és $n! = n \cdot (n-1)!$,
$$\binom{2n}{n-1} = \frac{(2n)!}{(n-1)!\,(n+1)!} = \frac{(2n)!}{n!\,n!}\cdot\frac{n}{n+1} = \frac{n}{n+1}\binom{2n}{n},$$
így
$$\binom{2n}{n} - \binom{2n}{n-1} = \left(1 - \frac{n}{n+1}\right)\binom{2n}{n} = \frac{1}{n+1}\binom{2n}{n}. \ \blacksquare$$
:::

Az első néhány érték (megállapodás szerint $C_0 = 1$, ami az üres sornak felel meg):

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| $\binom{2n}{n}$ | 1 | 2 | 6 | 20 | 70 | 252 | 924 | 3432 | 12870 | 48620 |
| $C_n$ | 1 | 1 | 2 | 5 | 14 | 42 | 132 | 429 | 1430 | 4862 |

### Ferde utas levezetés és a tükrözési módszer receptje

A pénztár-feladatot **ferde utakkal** is felírhatjuk, ami sok alkalmazásban még áttekinthetőbb, mert a „pénztár egyenlege” közvetlenül a függőleges $y$-koordináta lesz:

- Ha valaki $1$ euróssal ($10$ forintossal) fizet, lépjünk $(1, 1)$-gyel ferdén felfelé; ha $2$ euróssal ($20$ forintossal), lépjünk $(1, -1)$-gyel ferdén lefelé. Ekkor a jó és rossz sorrendek együttesen az $(0, 0) \to (2n, 0)$ ferde utak ($\binom{2n}{n}$ darab).
- A pénztáros pontosan akkor akad el valamikor, ha az út az $x$-tengely alá megy, vagyis érinti a **tiltott $y = -1$ vízszintes egyenest**.
- A végpont, $(2n, 0)$ tükörképe az $y = -1$ egyenesre a $(2n, -2)$ pont. Egy rossz út utolsó $y = -1$-en lévő $X$ pontja utáni részét tükrözve bijekciót kapunk az $y = -1$-et érintő $(0, 0) \to (2n, 0)$ és az összes $(0, 0) \to (2n, -2)$ ferde út között. A ferde utakról szóló lemma alapján utóbbiak száma $\binom{2n}{(2n-2)/2} = \binom{2n}{n-1}$, így újra $C_n = \binom{2n}{n} - \binom{2n}{n-1}$ adódik.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.72,
  gridline/.style={draw=black!20, thin},
  axis/.style={draw=black!60, -{Stealth[scale=0.8]}, thick},
  forbidden/.style={draw=black!70, dashed, thick},
  commonpath/.style={draw=black, very thick},
  origtail/.style={draw=black!45, line width=1.4pt},
  refltail/.style={draw=black, very thick, dashed},
  pt/.style={circle, draw=black, fill=black, inner sep=1.8pt},
  hitpt/.style={circle, draw=black, fill=white, very thick, inner sep=2.2pt}
]
  \draw[gridline] (0,-3) grid (8,2);
  \draw[axis] (-0.3, 0) -- (8.8, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -3.3) -- (0, 2.5) node[above] {\footnotesize $y$};
  \draw[forbidden] (-0.3, -1) -- (8.6, -1) node[right] {\footnotesize $y = -1$ \scriptsize (tiltott egyenes)};

  % Rossz ut: (0,0)->(1,1)->(2,0)->(3,-1)->(4,0)->(5,-1)->(6,0)->(7,1)->(8,0)
  % Utolso erintes: X=(5,-1)
  \draw[commonpath] (0,0) -- (1,1) -- (2,0) -- (3,-1) -- (4,0) -- (5,-1);
  \draw[origtail] (5,-1) -- (6,0) -- (7,1) -- (8,0);
  \draw[refltail] (5,-1) -- (6,-2) -- (7,-3) -- (8,-2);
  \draw[draw=black!30, dotted, thick] (8,0) -- (8,-2);

  \node[pt, label=above left:{\footnotesize $(0,0)$}] at (0,0) {};
  \node[hitpt, label=below left:{\small $X(5,-1)$}] at (5,-1) {};
  \node[pt, label=above right:{\footnotesize $(2n,0)$}] at (8,0) {};
  \node[pt, label=below right:{\footnotesize $(2n,-2)$}] at (8,-2) {};

  \node[align=center] at (4.0, -4.1) {\footnotesize Ferde utas tükrözés ($n = 4$): az utolsó $X \in \{y = -1\}$ pont utáni rész \\ \footnotesize tükrözése $(2n,-2)$-be visz.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Tipikus példa (Belépés a táncterembe).** Hányféleképpen mehet be $12$ fiú és $14$ lány egy táncterembe (egyesével), ha odabent mindig legalább annyi lány kell legyen, mint fiú? *Mi változik, ha a személyek megkülönböztethetők?*
>
> - **Séta:** Egy belépő fiú jelentsen $(1, 1)$ (ferdén felfelé), egy belépő lány $(1, -1)$ (ferdén lefelé) lépést. A magasság a bent lévő fiúk és lányok számának különbsége, így a $(0, 0)$-ból a $(26, -2)$ pontba jutunk ($26$ lépésből $12$ felfelé). Az összes séta száma $\binom{26}{12}$.
> - **Tiltott egyenes:** A feltétel szerint a magasság soha nem lehet pozitív, vagyis az út nem érintheti az $y = 1$ egyenest.
> - **Számolás:** A $(26, -2)$ végpont tükörképe az $y = 1$ egyenesre $(26, 4)$. A tükrözési elv szerint a rossz séták bijekcióban állnak a $(0, 0) \to (26, 4)$ ferde utakkal, amelyek száma $\binom{26}{(26+4)/2} = \binom{26}{15} = \binom{26}{11}$. A jó fiú–lány belépési sorrendek száma tehát
>   $$\binom{26}{12} - \binom{26}{11}.$$
>   Ha a belépő emberek **megkülönböztethetők**, minden jó fiú–lány mintázatnál a $12$ fiú $12!$-féle, a $14$ lány $14!$-féle sorrendben érkezhet, így a válasz $12! \cdot 14! \cdot \left(\binom{26}{12} - \binom{26}{11}\right)$.

A hasonló feladatok megoldásának **általános háromlépéses receptje** mindig ugyanaz:
1. A feladatot lefordítjuk rácspontokon való sétára.
2. Meghatározzuk a **tiltott egyenest**: azokat a pontokat, ahol a feltétel először sérül (például ha a különbség egyszer $+1$ lesz, mielőtt $+2$ lehetne).
3. A jó séták számát *összes mínusz rossz* alakban kapjuk; a rossz séták száma a kezdőpontból a végpont tiltott egyenesre vett tükörképébe vezető séták száma. (Ha a személyek vagy tárgyak megkülönböztethetők, a végén szorozni kell a belső sorrendek számával.)

## 16. A Catalan-számok rekurziója és alkalmazásai

> **Algoritmikus példa:** [Catalan-rekurzió & bijekciók (háromszögelés, zárójelezés, bináris fa)](../../algorithms/catalan-bijekciok.html)

### Rekurzió

A Catalan-számokra rekurzió is felírható. A kérdés, amely elvezet hozzá: **mikor ürül ki először a pénztár?**

> **Tétel (Catalan-rekurzió).** $C_0 = 1$, és minden $n \ge 1$ esetén
> $$C_n = C_0C_{n-1} + C_1C_{n-2} + C_2C_{n-3} + \dots + C_{n-1}C_0 = \sum_{k=1}^{n} C_{k-1}\,C_{n-k}.$$

*Bizonyítás.* Legyen $n \ge 1$, és tekintsünk egy jó sorrendet. A pénztár kezdetben üres, és a végén is üres (ugyanannyi $1$-es és $2$-es érkezett). Legyen $2k$ ($1 \le k \le n$) az a pillanat, amikor a pénztár az indulás után **először** ürül ki; a rácsúton ez az a pont, ahol az út először tér vissza az $y = x$ átlóra, a $(k, k)$ pont. Válasszuk szét a jó sorrendeket $k$ értéke szerint.

Rögzített $k$ mellett:

- Az **első** fizető $1$ eurós (különben rossz volna a sorrend), a **$2k$-adik** pedig $2$ eurós (különben a pénztár nem ürülne ki éppen ekkor).
- A **közbülső** $2k - 2$ ember alatt a pénztár egyszer sem ürül ki, vagyis mindig van benne legalább az az $1$ euró, amelyet az első ember hozott. Ha ezt az egy eurót „félretesszük”, a közbülső $2k - 2$ ember egy jó sorrendet alkot $k - 1$ darab $1$-essel és $k - 1$ darab $2$-essel; és fordítva, bármely ilyen jó sorrend megfelel. Ez $C_{k-1}$ lehetőség. (A rácsúton: a $(1, 0)$ és a $(k, k-1)$ pont közötti szakasz az $y = x - 1$ egyenesen vagy alatta halad, ami eltolva egy $(k-1)$-es jó út.)
- A $(k, k)$ pont **utáni** $2n - 2k$ ember ismét üres pénztárral kezd, tehát tetszőleges jó sorrendet alkothat $n - k$ párral: $C_{n-k}$ lehetőség.

A független választás elve szerint rögzített $k$ mellett $C_{k-1}\,C_{n-k}$ jó sorrend van, és ezeket $k = 1, \dots, n$-re összeadva kapjuk az állítást. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.85,
  gridline/.style={draw=black!25, thin},
  axis/.style={draw=black!60, -{Stealth[scale=0.8]}, thick},
  diag/.style={draw=black!75, thick},
  pathp/.style={draw=black, very thick},
  pt/.style={circle, draw=black, fill=black, inner sep=1.8pt},
  retpt/.style={circle, draw=black, fill=white, very thick, inner sep=2.2pt}
]
  \fill[black!5] (1,0) rectangle (3,2);
  \fill[black!8] (3,3) rectangle (5,5);

  \draw[gridline] (0,0) grid (5,5);
  \draw[axis] (-0.3, 0) -- (5.8, 0) node[right] {\footnotesize $x$};
  \draw[axis] (0, -0.3) -- (0, 5.8) node[above] {\footnotesize $y$};

  \draw[diag] (-0.2, -0.2) -- (5.6, 5.6) node[above right] {\footnotesize $y = x$};

  \draw[pathp] (0,0) -- (1,0) node[midway, below=1pt] {\scriptsize $J$};
  \draw[pathp] (1,0) -- (2,0) -- (2,1) -- (3,1) -- (3,2);
  \draw[pathp] (3,2) -- (3,3) node[midway, right=1pt] {\scriptsize $F$};
  \draw[pathp] (3,3) -- (4,3) -- (4,4) -- (5,4) -- (5,5);

  \node[pt, label=below left:{\footnotesize $(0,0)$}] at (0,0) {};
  \node[retpt, label=above left:{\footnotesize $(k,k)=(3,3)$}] at (3,3) {};
  \node[pt, label=below right:{\footnotesize $(n,n)=(5,5)$}] at (5,5) {};

  \node at (2.52, 0.48) {\footnotesize $C_{k-1}$};
  \node at (4.52, 3.48) {\footnotesize $C_{n-k}$};

  \node at (2.5, -1.4) {\footnotesize\begin{tabular}{c}
    A Catalan-rekurzió: az első visszatérés az átlóra a $(k,k)$ pontban történik. \\
    A $(1,0)$ és $(k,k-1)$ közötti szakasz egy $k-1$ méretű Dyck-út ($C_{k-1}$ lehetőség), \\
    a $(k,k)$-tól induló hátralévő rész pedig egy $n-k$ méretű Dyck-út ($C_{n-k}$ lehetőség).
  \end{tabular}};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*Ellenőrzés:* $C_3 = C_0C_2 + C_1C_1 + C_2C_0 = 2 + 1 + 2 = 5$, és $C_4 = 5 + 2 + 2 + 5 = 14$.

**Megjegyzés.** Ez a rekurzió nem lineáris, és nem is véges rendű: $C_n$ kiszámolásához az **összes** korábbi tagra szükség van. A 12. szakasz módszere tehát nem alkalmazható rá — a zárt képlethez itt a bijektív (tükrözéses) gondolatmenet vezetett el. A rekurzió viszont arra kiválóan alkalmas, hogy más feladatokról megmutassuk, hogy ugyancsak a Catalan-számokra vezetnek.

::: kiegeszites
**Kiegészítés — Lemma, pozitív részletösszegek és a Catalan-számok eltoltjai.**

1. *Pozitív köztes részletösszegek.* Legyen $n \ge 1$. Azoknak az $a_1, \dots, a_{2n} \in \{+1, -1\}$ sorozatoknak a száma, amelyekre $a_1 + \dots + a_{2n} = 0$, és minden köztes részletösszeg **szigorúan pozitív** ($s_j := a_1 + \dots + a_j > 0$ minden $j = 1, \dots, 2n-1$-re), éppen $C_{n-1}$. Valóban, ekkor szükségszerűen $a_1 = +1$ (különben $s_1 \le 0$) és $a_{2n} = -1$ (különben $s_{2n-1} \le 0$); ezeket elhagyva a maradék $2(n-1)$ hosszú sorozat minden részletösszege eggyel csökken, így pontosan egy nemnegatív részletösszegű sorozatot kapunk (ez éppen a fenti bizonyításban szereplő $C_{k-1}$ szimbolikus alakja).
2. *Alaplemma ($C_n$ felismerése).* Ha a $(t_n)_{n\ge0}$ sorozatra $t_0 = 1$ és minden $n \ge 1$-re $t_n = \sum_{k=1}^{n} t_{k-1}t_{n-k}$, akkor erős teljes indukcióval $t_n = C_n$ minden $n \ge 0$-ra. (A Catalan-rekurzióban minden tag indexének összege $(k-1) + (n-k) = n - 1$.)
3. *Egy indexszel eltolva ($A_n := C_{n-1}$, $n \ge 1$).* A $C_{n-1} = \sum_{k=1}^{n-1} C_{k-1} C_{n-1-k}$ rekurzióban az $i = k$ átnevezéssel ($A_i = C_{i-1}$ és $A_{n-i} = C_{n-1-i}$):
   $$A_1 = 1, \qquad A_n = \sum_{i=1}^{n-1} A_i A_{n-i} \qquad (n \ge 2).$$
   Itt minden tagban az indexek összege $n$. Ha bármely $(X_n)_{n \ge 1}$ sorozat teljesíti ugyanezt a kezdőértéket ($X_1 = 1$) és rekurziót ($X_n = \sum_{i=1}^{n-1} X_i X_{n-i}$), akkor indukcióval $X_n = C_{n-1}$ minden $n \ge 1$-re (például az $n$ tényezős szorzat zárójelezéseinek száma).
4. *Két indexszel eltolva ($B_n := C_{n-2}$, $n \ge 2$).* A $C_{n-2} = \sum_{k=1}^{n-2} C_{k-1} C_{n-2-k}$ rekurzióban a $j = k + 1$ helyettesítéssel ($B_j = C_{j-2} = C_{k-1}$ és $B_{n+1-j} = C_{n-1-j} = C_{n-2-k}$):
   $$B_2 = 1, \qquad B_n = \sum_{j=2}^{n-1} B_j B_{n+1-j} \qquad (n \ge 3).$$
   Itt minden tagban az indexek összege $n + 1$. Ha bármely $(Y_n)_{n \ge 2}$ sorozat teljesíti $Y_2 = 1$-et és ugyanezt a rekurziót ($Y_n = \sum_{j=2}^{n-1} Y_j Y_{n+1-j}$), akkor indukcióval $Y_n = C_{n-2}$ minden $n \ge 2$-re (például a konvex $n$-szög háromszögeléseinek száma). $\blacksquare$
:::

### Alkalmazások

**(A) Sokszögek háromszögelése.** Hányféleképpen bontható fel egy konvex $n$-szög egymást nem metsző átlóival háromszögekre? Jelölje ezt $T_n$.

| $n$ | 3 | 4 | 5 | 6 |
|:-:|:-:|:-:|:-:|:-:|
| $T_n$ | 1 | 2 | 5 | 14 |

(A háromszöget nem kell felbontani; a négyszöget a két átló bármelyike felbontja; az ötszögnél bármelyik csúcsból húzott két átló jó.) Az $1, 2, 5, 14$ sorozat ismerős! A **sejtés**: $T_n = C_{n-2}$. Az előadáson elhangzott, hogy ez rekurzióval bizonyítható.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.75,
  polyedge/.style={draw=black!70, thick},
  diag/.style={draw=black, very thick},
  pt/.style={circle, draw=black, fill=black, inner sep=1.3pt}
]
  \begin{scope}[xshift=-5.0cm]
    \node[pt] (a1) at (90:1.0) {};
    \node[pt] (a2) at (162:1.0) {};
    \node[pt] (a3) at (234:1.0) {};
    \node[pt] (a4) at (306:1.0) {};
    \node[pt] (a5) at (18:1.0) {};
    \draw[polyedge] (a1) -- (a2) -- (a3) -- (a4) -- (a5) -- (a1);
    \draw[diag] (a1) -- (a3);
    \draw[diag] (a1) -- (a4);
    \node at (0, -1.3) {\scriptsize $1$-es csúcsból};
  \end{scope}

  \begin{scope}[xshift=-2.5cm]
    \node[pt] (b1) at (90:1.0) {};
    \node[pt] (b2) at (162:1.0) {};
    \node[pt] (b3) at (234:1.0) {};
    \node[pt] (b4) at (306:1.0) {};
    \node[pt] (b5) at (18:1.0) {};
    \draw[polyedge] (b1) -- (b2) -- (b3) -- (b4) -- (b5) -- (b1);
    \draw[diag] (b2) -- (b4);
    \draw[diag] (b2) -- (b5);
    \node at (0, -1.3) {\scriptsize $2$-es csúcsból};
  \end{scope}

  \begin{scope}[xshift=0cm]
    \node[pt] (c1) at (90:1.0) {};
    \node[pt] (c2) at (162:1.0) {};
    \node[pt] (c3) at (234:1.0) {};
    \node[pt] (c4) at (306:1.0) {};
    \node[pt] (c5) at (18:1.0) {};
    \draw[polyedge] (c1) -- (c2) -- (c3) -- (c4) -- (c5) -- (c1);
    \draw[diag] (c3) -- (c5);
    \draw[diag] (c3) -- (c1);
    \node at (0, -1.3) {\scriptsize $3$-as csúcsból};
  \end{scope}

  \begin{scope}[xshift=2.5cm]
    \node[pt] (d1) at (90:1.0) {};
    \node[pt] (d2) at (162:1.0) {};
    \node[pt] (d3) at (234:1.0) {};
    \node[pt] (d4) at (306:1.0) {};
    \node[pt] (d5) at (18:1.0) {};
    \draw[polyedge] (d1) -- (d2) -- (d3) -- (d4) -- (d5) -- (d1);
    \draw[diag] (d4) -- (d1);
    \draw[diag] (d4) -- (d2);
    \node at (0, -1.3) {\scriptsize $4$-es csúcsból};
  \end{scope}

  \begin{scope}[xshift=5.0cm]
    \node[pt] (e1) at (90:1.0) {};
    \node[pt] (e2) at (162:1.0) {};
    \node[pt] (e3) at (234:1.0) {};
    \node[pt] (e4) at (306:1.0) {};
    \node[pt] (e5) at (18:1.0) {};
    \draw[polyedge] (e1) -- (e2) -- (e3) -- (e4) -- (e5) -- (e1);
    \draw[diag] (e5) -- (e2);
    \draw[diag] (e5) -- (e3);
    \node at (0, -1.3) {\scriptsize $5$-ös csúcsból};
  \end{scope}

  \node[align=center] at (0, -2.0) {\footnotesize $T_5 = C_3 = 5$: egy konvex ötszög mind az $5$ lehetséges háromszögelése \\ \footnotesize (mindegyik $n-3 = 2$ átlót tartalmaz).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — a háromszögelések és a Catalan-számok.**

*Előbb két egyszerű tény.* Egy konvex $n$-szög minden háromszögelésében **$n - 2$ háromszög és $n - 3$ átló** van. A háromszögek szögei együtt pontosan kiadják a sokszög szögeit (minden háromszög csúcsa a sokszög egy csúcsa), így a háromszögek száma $\frac{(n-2)\pi}{\pi} = n - 2$. Ha minden háromszög oldalait összeszámoljuk, $3(n-2)$-t kapunk; ebben a sokszög minden oldala egyszer, minden átló kétszer (a két oldalán levő háromszögnél) szerepel, így ha $d$ az átlók száma, $3(n-2) = n + 2d$, ahonnan $d = n - 3$.

*A rekurzió.* Számozzuk meg a sokszög csúcsait körbe $1$-től $m$-ig ($m \ge 3$). Az $\{1, m\}$ oldal minden háromszögelésben pontosan egy háromszöghöz tartozik; ennek harmadik csúcsa legyen $k$, ahol $2 \le k \le m - 1$. Ez a háromszög a sokszöget két részre vágja: az $1, 2, \dots, k$ csúcsú $k$-szögre és a $k, k+1, \dots, m$ csúcsú $(m-k+1)$-szögre, amelyeket egymástól függetlenül kell háromszögelni. Ha $k = 2$ (vagy $k = m-1$), az egyik rész egyetlen szakasszá fajul; ezt úgy vehetjük figyelembe, hogy megállapodás szerint $T_2 = 1$. Így
$$T_m = \sum_{k=2}^{m-1} T_k\,T_{m-k+1}.$$
Mivel $m - k + 1 = m + 1 - k$, ez a $T_2 = 1$ kezdőértékkel együtt éppen a fenti lemma 4. pontjának rekurziója, tehát $T_n = C_{n-2}$ minden $n \ge 2$-re. $\blacksquare$
:::

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.88,
  poly/.style={draw=black!70, thick},
  base/.style={draw=black, line width=2pt},
  triang/.style={draw=black, very thick, fill=black!10},
  pt/.style={circle, draw=black, fill=black, inner sep=1.8pt}
]
  \coordinate (v1) at (-3.0, -1.0);
  \coordinate (v2) at (-4.0, 0.2);
  \coordinate (vk) at (-0.3, 2.0);
  \coordinate (vm1) at (3.6, 0.3);
  \coordinate (vm) at (2.6, -1.0);

  \draw[triang] (v1) -- (vk) -- (vm) -- (v1);
  \draw[poly] (v1) -- (v2) -- (-2.8, 1.4) -- (vk);
  \path (v2) -- (-2.8, 1.4) node[midway, above left=-1pt] {\scriptsize $\dots$};
  \draw[poly] (vk) -- (2.0, 1.6) -- (vm1) -- (vm);
  \path (2.0, 1.6) -- (vm1) node[midway, above right=-1pt] {\scriptsize $\dots$};
  \draw[base] (v1) -- (vm);

  \node[pt, label=below left:{\small $1$}] at (v1) {};
  \node[pt, label=left:{\small $2$}] at (v2) {};
  \node[pt, label=above:{\small $k$}] at (vk) {};
  \node[pt, label=right:{\small $m-1$}] at (vm1) {};
  \node[pt, label=below right:{\small $m$}] at (vm) {};

  \node[align=center] at (-2.75, 0.3) {\footnotesize $k$-szög \\ \scriptsize ($T_k$ mód)};
  \node[align=center] at (2.35, 0.3) {\footnotesize $(m-k+1)$-szög \\ \scriptsize ($T_{m-k+1}$ mód)};
  \node at (-0.2, -1.35) {\footnotesize kitüntetett $\{1, m\}$ alapél};

  \node at (0, -2.2) {\footnotesize\begin{tabular}{c}
    Rekurzió háromszögelésekre: a rögzített $\{1, m\}$ alapélhez a $k$ csúcsot választva \\
    a sokszög két kisebb sokszögre bomlik: $T_m = \sum_{k=2}^{m-1} T_k T_{m-k+1}$.
  \end{tabular}};
\end{tikzpicture}
\end{adjustbox}
\end{center}

**(B) Szorzatok zárójelezése.** Hányféleképpen zárójelezhető egy $n$ tényezős szorzat, ha a tényezők sorrendje rögzített, és minden lépésben két tényezőt szorzunk össze? Négy tényezőre például
$$((a\cdot b)\cdot c)\cdot d,\quad (a\cdot(b\cdot c))\cdot d,\quad (a\cdot b)\cdot(c\cdot d),\quad a\cdot((b\cdot c)\cdot d),\quad a\cdot(b\cdot(c\cdot d)),$$
ez $5 = C_3$ lehetőség.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.72,
  edge/.style={draw=black!70, thick},
  leaf/.style={inner sep=1pt, font=\scriptsize},
  treenode/.style={circle, draw=black, fill=black, inner sep=1.2pt}
]
  % 1: ((ab)c)d
  \begin{scope}[xshift=-5.2cm]
    \node[treenode] (r) at (0.38, 1.8) {};
    \node[treenode] (n1) at (-0.15, 1.2) {};
    \node[treenode] (n2) at (-0.6, 0.6) {};
    \node[leaf] (a) at (-0.9, 0) {$a$};
    \node[leaf] (b) at (-0.3, 0) {$b$};
    \node[leaf] (c) at (0.3, 0) {$c$};
    \node[leaf] (d) at (0.9, 0) {$d$};
    \draw[edge] (r) -- (n1);
    \draw[edge] (r) -- (d);
    \draw[edge] (n1) -- (n2);
    \draw[edge] (n1) -- (c);
    \draw[edge] (n2) -- (a);
    \draw[edge] (n2) -- (b);
    \node at (0, -0.4) {\scriptsize $((ab)c)d$};
  \end{scope}

  % 2: (a(bc))d
  \begin{scope}[xshift=-2.6cm]
    \node[treenode] (r) at (0.22, 1.8) {};
    \node[treenode] (n1) at (-0.45, 1.2) {};
    \node[treenode] (n2) at (0.0, 0.6) {};
    \node[leaf] (a) at (-0.9, 0) {$a$};
    \node[leaf] (b) at (-0.3, 0) {$b$};
    \node[leaf] (c) at (0.3, 0) {$c$};
    \node[leaf] (d) at (0.9, 0) {$d$};
    \draw[edge] (r) -- (n1);
    \draw[edge] (r) -- (d);
    \draw[edge] (n1) -- (a);
    \draw[edge] (n1) -- (n2);
    \draw[edge] (n2) -- (b);
    \draw[edge] (n2) -- (c);
    \node at (0, -0.4) {\scriptsize $(a(bc))d$};
  \end{scope}

  % 3: (ab)(cd)
  \begin{scope}[xshift=0cm]
    \node[treenode] (r) at (0.0, 1.8) {};
    \node[treenode] (n1) at (-0.6, 1.0) {};
    \node[treenode] (n2) at (0.6, 1.0) {};
    \node[leaf] (a) at (-0.9, 0) {$a$};
    \node[leaf] (b) at (-0.3, 0) {$b$};
    \node[leaf] (c) at (0.3, 0) {$c$};
    \node[leaf] (d) at (0.9, 0) {$d$};
    \draw[edge] (r) -- (n1);
    \draw[edge] (r) -- (n2);
    \draw[edge] (n1) -- (a);
    \draw[edge] (n1) -- (b);
    \draw[edge] (n2) -- (c);
    \draw[edge] (n2) -- (d);
    \node at (0, -0.4) {\scriptsize $(ab)(cd)$};
  \end{scope}

  % 4: a((bc)d)
  \begin{scope}[xshift=2.6cm]
    \node[treenode] (r) at (-0.22, 1.8) {};
    \node[treenode] (n1) at (0.45, 1.2) {};
    \node[treenode] (n2) at (0.0, 0.6) {};
    \node[leaf] (a) at (-0.9, 0) {$a$};
    \node[leaf] (b) at (-0.3, 0) {$b$};
    \node[leaf] (c) at (0.3, 0) {$c$};
    \node[leaf] (d) at (0.9, 0) {$d$};
    \draw[edge] (r) -- (a);
    \draw[edge] (r) -- (n1);
    \draw[edge] (n1) -- (n2);
    \draw[edge] (n1) -- (d);
    \draw[edge] (n2) -- (b);
    \draw[edge] (n2) -- (c);
    \node at (0, -0.4) {\scriptsize $a((bc)d)$};
  \end{scope}

  % 5: a(b(cd))
  \begin{scope}[xshift=5.2cm]
    \node[treenode] (r) at (-0.38, 1.8) {};
    \node[treenode] (n1) at (0.15, 1.2) {};
    \node[treenode] (n2) at (0.6, 0.6) {};
    \node[leaf] (a) at (-0.9, 0) {$a$};
    \node[leaf] (b) at (-0.3, 0) {$b$};
    \node[leaf] (c) at (0.3, 0) {$c$};
    \node[leaf] (d) at (0.9, 0) {$d$};
    \draw[edge] (r) -- (a);
    \draw[edge] (r) -- (n1);
    \draw[edge] (n1) -- (b);
    \draw[edge] (n1) -- (n2);
    \draw[edge] (n2) -- (c);
    \draw[edge] (n2) -- (d);
    \node at (0, -0.4) {\scriptsize $a(b(cd))$};
  \end{scope}

  \node[align=center] at (0, -1.05) {\footnotesize Egy $4$ tényezős szorzat $C_3 = 5$ különböző zárójelezése \\ \footnotesize és a nekik megfelelő bináris fák.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — bizonyítás.** Jelölje $b_n$ egy $n + 1$ tényezős szorzat zárójelezéseinek számát; $b_0 = 1$ (egyetlen tényezőn nincs mit zárójelezni). Egy zárójelezésben az **utolsó** szorzás két részre bontja a szorzatot: az első $i + 1$ és az utolsó $n - i$ tényező szorzatára, ahol $0 \le i \le n - 1$. A két részt egymástól függetlenül kell zárójelezni, így
$$b_n = \sum_{i=0}^{n-1} b_i\,b_{n-1-i} = \sum_{k=1}^{n} b_{k-1}\,b_{n-k}.$$
A lemma szerint $b_n = C_n$; egy $n$ tényezős szorzat tehát $C_{n-1}$-féleképpen zárójelezhető. $\blacksquare$
:::

**(C) $\pm 1$ sorozatok.** Ahogy a 15. szakaszban láttuk, $n$ darab $+1$ és $n$ darab $-1$ olyan sorrendjeinek száma, amelyekben minden kezdőszelet összege nemnegatív, éppen $C_n$ — ez a pénztár-feladat átfogalmazása.

Ezzel a leszámlálás fejezet végére értünk.

## A II. rész összefoglalása

- **Barkochba:** $n$ elem közül egy kitalálásához $\lceil \log_2 n \rceil$ igen/nem kérdés kell és elég. Felső becslés: kettes számrendszer (a kérdések előre leírhatók). Alsó becslés: az ördög a nagyobbik felet választja, így $k$ válasz után még legalább $n/2^k$ lehetőség marad.
- **Fibonacci-számok:** $F_n = F_{n-1} + F_{n-2}$, $F_0 = 0$, $F_1 = 1$; $\sum_{i=1}^k F_i = F_{k+2} - 1$, $\sum_{i=1}^{k} F_{2i-1} = F_{2k}$, $\sum_{i=1}^k F_i^2 = F_kF_{k+1}$, $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$; Binet-képlet: $F_n = \frac{1}{\sqrt5}\big(\Phi^n - \Psi^n\big)$.
- **Lineáris rekurziók:** az $a_n = c_1a_{n-1} + c_2a_{n-2}$ megoldásai kétdimenziós alteret alkotnak. Karakterisztikus egyenlet: $q^2 - c_1q - c_2 = 0$. Két különböző gyök esetén $a_n = \alpha q_1^n + \beta q_2^n$, kétszeres gyök esetén $a_n = \alpha q^n + \beta nq^n$; $\alpha$ és $\beta$ a kezdeti feltételekből adódik. $k$-adrendű rekurziónál egy $m$-szeres $q$ gyök a $q^n, nq^n, \dots, n^{m-1}q^n$ megoldásokat adja. Visszafelé: a megoldás alakjából a gyököket, abból a rekurziót kapjuk (pl. $n^3$ csak negyedrendű rekurziónak lehet megoldása).
- **Rekurzív gondolkodás:** nevezzük el a mennyiséget, számoljunk kis eseteket, keressünk rekurziót esetszétválasztással (lépcsőmászás: $L_n = F_{n+1}$; szomszédos $1$-esek nélküli $0$–$1$ sorozatok: $F_{n+2}$; dominólefedések: $F_{n+1}$).
- **Rácsutak és ferde utak:** jobbra/felfelé $(0,0) \to (a,b)$: $\binom{a+b}{a}$; ferde utak $(1,1)$ és $(1,-1)$ lépésekkel $(0,0) \to (a,b)$-be ($a+b$ páros, $|b|\le a$): $\binom{a}{(a+b)/2}$. **Tükrözési elv:** az első (vagy utolsó) érintés utáni rész tükrözése a tiltott egyenesre bijekció; recept: séta $\to$ tiltott egyenes $\to$ összes mínusz tükörképbe vezető út.
- **Catalan-számok:** $C_n = \binom{2n}{n} - \binom{2n}{n-1} = \frac{1}{n+1}\binom{2n}{n}$ ($C_0=1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862,\dots$), rekurzió: $C_n = \sum_{k=1}^n C_{k-1}C_{n-k}$ (indexösszeg $n-1$). Eltoltak: $A_n = C_{n-1}$ ($A_1=1$, $A_n = \sum_{i=1}^{n-1} A_i A_{n-i}$, indexösszeg $n$) és $B_n = C_{n-2}$ ($B_2=1$, $B_n = \sum_{j=2}^{n-1} B_j B_{n+1-j}$, indexösszeg $n+1$). Ezek számolják a pénztár-feladat jó sorrendjeit, a helyes zárójelezéseket, a konvex $n$-szög háromszögeléseit ($C_{n-2}$) és az $n$ tényezős szorzat zárójelezéseit ($C_{n-1}$).

---

# III. RÉSZ: GRÁFELMÉLET

A gráfelmélet a XX. században fejlődött igazán önálló tudományterületté, és mára a matematika egyik legtöbbet alkalmazott ága: hálózatok, útvonaltervezés, ütemezés, kémiai molekulák szerkezete — mind gráfokkal modellezhető. Ebben a részben az alapfogalmaktól a fák elméletén és a fokszámsorozatok vizsgálatán át az Euler-séták és a Hamilton-körök kérdésén keresztül a gráfszínezésekig (csúcs- és élszínezés, Vizing-tétel) és a síkbarajzolható gráfok elméletéig (Euler-formula, Kuratowski-tétel, gömb és tórusz, szabályos testek, duális gráf, öt- és hatszín-tétel) jutunk el, majd a független és lefogó csúcs- és élhalmazok (Gallai-tételek) után a párosítások elméletével (Hall-, Frobenius-, Tutte-, Kőnig-tétel, deficites Hall-tétel, stabil párosítások) zárunk.

## 17. Gráfok, egyszerű gráfok, izomorfia

> **Algoritmikus példa:** [Gráf-labor: interaktív szerkesztő és tételellenőrző](../../algorithms/graf-labor.html)

Egy gráf pontokból és az őket összekötő vonalakból áll. Rajzoljunk le néhányat:

1. egy háromszög és egy hozzá csatlakozó négyszög;
2. néhány, egymással nem összekötött darab, köztük magányos pontok;
3. olyan rajz, amelyen egy vonal ugyanabba a pontba tér vissza, és két pontot több vonal is összeköt;
4. egy négyzet a két átlójával;
5. egy háromszög, a belsejében egy ponttal, amely mindhárom csúcshoz hozzá van kötve.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \begin{scope}[xshift=-4.6cm]
    \node[pt] (a) at (-1.2, 0) {};
    \node[pt] (b) at (-0.6, 1) {};
    \node[pt] (c) at (0, 0) {};
    \node[pt] (d) at (0.6, 0.7) {};
    \node[pt] (e) at (1.3, 0) {};
    \node[pt] (f) at (0.7, -0.7) {};
    \foreach \p/\q in {a/b, b/c, c/a, c/d, d/e, e/f, f/c} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.35) {\footnotesize 1. háromszög és négyszög};
  \end{scope}
  \begin{scope}[xshift=0cm]
    \node[pt] (a) at (-1.3, 0.9) {};
    \node[pt] (b) at (-0.6, 0.9) {};
    \node[pt] (c) at (-1, -0.3) {};
    \node[pt] (d) at (0.3, 0.1) {};
    \node[pt] (e) at (1.2, 0.6) {};
    \node[pt] (f) at (1.1, -0.5) {};
    \node[pt] (g) at (-0.3, -0.6) {};
    \node[pt] (h) at (0.4, 1) {};
    \foreach \p/\q in {a/b, b/c, d/e, e/f} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.35) {\footnotesize 2. több darab, magányos pontok};
  \end{scope}
  \begin{scope}[xshift=4.6cm]
    \node[pt] (a) at (-1, 0) {};
    \node[pt] (b) at (0.2, 0.5) {};
    \node[pt] (c) at (1, -0.5) {};
    \draw[edge] (b) -- (c);
    \draw[edge] (a) to[bend left=30] (b);
    \draw[edge] (a) to[bend right=30] (b);
    \draw[edge] (a) -- (b);
    \draw[edge] (c) .. controls (1.9, 0.3) and (1.9, -1.3) .. (c);
    \node[align=center] at (0, -1.35) {\footnotesize 3. hurokél, többszörös él};
  \end{scope}
  \begin{scope}[xshift=-2.1cm, yshift=-3.1cm]
    \node[pt] (a) at (-0.8, -0.7) {};
    \node[pt] (b) at (0.8, -0.7) {};
    \node[pt] (c) at (0.8, 0.9) {};
    \node[pt] (d) at (-0.8, 0.9) {};
    \foreach \p/\q in {a/b, b/c, c/d, d/a, a/c, b/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.35) {\footnotesize 4. négyzet két átlóval};
  \end{scope}
  \begin{scope}[xshift=2.1cm, yshift=-3.1cm]
    \node[pt] (a) at (-1.1, -0.7) {};
    \node[pt] (b) at (1.1, -0.7) {};
    \node[pt] (c) at (0, 1.1) {};
    \node[pt] (d) at (0, -0.1) {};
    \foreach \p/\q in {a/b, b/c, c/a, a/d, b/d, c/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.35) {\footnotesize 5. háromszög belső ponttal};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

A 4. és az 5. rajz első ránézésre különbözik, valójában azonban **ugyanazt** a szerkezetet ábrázolja: négy pontot, amelyek közül bármelyik kettő össze van kötve. A gráf tehát nem maga a rajz — a rajz csak egy szemléltetése.

> **Definíció (gráf).** Egy $G = (V, E)$ **gráf** két részből áll: a **csúcsok** (vertices) $V = V(G)$ halmazából és az **élek** (edges) $E = E(G)$ halmazából. Minden élhez hozzá van rendelve két (nem feltétlenül különböző) csúcs, az él **végpontjai**; az $e$ él végpontjai $u$ és $v$ esetén $e = (u, v)$ vagy $e = uv$ jelöléssel élünk.

A csúcsokat általában $v_1, v_2, \dots, v_n$, az éleket $e_1, e_2, \dots, e_m$ jelöli. Ebben a könyvben minden gráf **véges**.

> **Definíció.**
>
> - Egy élt **hurokélnek** nevezünk, ha a két végpontja azonos.
> - Két vagy több élt **többszörös** (párhuzamos) élnek nevezünk, ha ugyanaz a két végpontjuk.
> - Egy gráf **egyszerű**, ha nincs benne sem hurokél, sem többszörös él.

**Az előadás fókuszában az egyszerű gráfok állnak.** A továbbiakban „gráf” alatt egyszerű gráfot értünk, ha mást nem mondunk. (Hurokéleket és többszörös éleket a 27. szakaszban, a fokszámsorozatoknál engedünk meg újra.) Egy egyszerű gráfban egy élt egyértelműen meghatároz a két végpontja, így az éleket a csúcsok kételemű részhalmazainak tekinthetjük. Ebből az is következik, hogy egy $n$ csúcsú egyszerű gráfnak
$$0 \le |E(G)| \le \binom{n}{2}$$
éle lehet; a felső korlátot a **teljes gráf** éri el, amelyben bármely két csúcs össze van kötve. Ez sok: egy $1000$ csúcsú egyszerű gráfnak akár $499\,500$ éle is lehet.

### Izomorfia

> **Definíció (izomorfia).** A $G$ és $H$ egyszerű gráfok **izomorfak**, ha van olyan $f\colon V(G) \to V(H)$ bijekció, amely **éltartó**: bármely $u, v \in V(G)$ esetén
> $$uv \in E(G) \iff f(u)f(v) \in E(H).$$

A szó görög eredetű: *izo* = ugyanaz, *morf* = alak. Az izomorfia a gráfelméletben azt a szerepet tölti be, amit a geometriában az egybevágóság: két egybevágó háromszöget „ugyanolyannak” tekintünk, akárhol is helyezkednek el a síkon, és ugyanígy két izomorf gráfot is, akárhogyan rajzoltuk le őket. A fenti 4. és 5. rajz izomorf gráfokat ábrázol.

*Példa.* Legyen $V = \{a, b, c, d, e\}$, és az élek $ab$, $bc$, $cd$, $de$, $bd$. Lerajzolhatjuk egy ötszög-szerű alakzatként, de úgy is, hogy a csúcsokat egy egyenesre tesszük $a, b, c, d, e$ sorrendben, a szomszédosakat összekötjük, és a $b$-t a $d$-vel egy ívvel. A két rajz ugyanazt a gráfot ábrázolja.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \begin{scope}[xshift=-2.8cm]
    \node[pt, label=below left:{\footnotesize $a$}] (a1) at (-1.1, -0.5) {};
    \node[pt, label=above left:{\footnotesize $b$}] (b1) at (-0.6, 0.3) {};
    \node[pt, label=above:{\footnotesize $c$}] (c1) at (0.0, 1.0) {};
    \node[pt, label=above right:{\footnotesize $d$}] (d1) at (0.6, 0.3) {};
    \node[pt, label=below right:{\footnotesize $e$}] (e1) at (1.1, -0.5) {};
    \draw[edge] (a1) -- (b1) -- (c1) -- (d1) -- (e1);
    \draw[edge] (b1) -- (d1);
  \end{scope}

  \node at (-0.4, 0.25) {$\cong$};

  \begin{scope}[xshift=2.2cm]
    \node[pt, label=below:{\footnotesize $a$}] (a2) at (-1.6, 0) {};
    \node[pt, label=below:{\footnotesize $b$}] (b2) at (-0.8, 0) {};
    \node[pt, label=below:{\footnotesize $c$}] (c2) at (0.0, 0) {};
    \node[pt, label=below:{\footnotesize $d$}] (d2) at (0.8, 0) {};
    \node[pt, label=below:{\footnotesize $e$}] (e2) at (1.6, 0) {};
    \draw[edge] (a2) -- (b2) -- (c2) -- (d2) -- (e2);
    \draw[edge] (b2) to[out=55, in=125] (d2);
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

## 18. Fokszám és a kézfogási lemma

> **Definíció (fokszám).** Egy $v$ csúcs **fokszáma**, $d(v)$ vagy $\deg(v)$, a $v$-re illeszkedő élek száma (hurokél esetén a hurokél kettővel számít).

A gráf csúcsainak legnagyobb fokszámát **maximális fokszámnak**, $\Delta(G)$-nek, a legkisebbet **minimális fokszámnak**, $\delta(G)$-nek nevezzük. Ha minden csúcs foka ugyanannyi, mondjuk $r$, akkor a gráf **$r$-reguláris** ($\delta = \Delta = r$).

> **Tétel (kézfogási lemma).** Minden $G$ gráfban
> $$\sum_{v \in V(G)} \deg(v) = 2\,|E(G)|.$$

*Bizonyítás.* A bal oldali összegben minden élt **pontosan kétszer** számoltunk: egyszer az egyik, egyszer a másik végpontjánál (a hurokélt kétszer ugyanannál a végpontnál). $\blacksquare$

A név onnan ered, hogy ha egy társaságban mindenki megszámolja, hány emberrel fogott kezet, akkor ezeknek a számoknak az összege a kézfogások számának kétszerese.

::: kiegeszites
**Kiegészítés — Következmény.** *Minden gráfban a páratlan fokszámú csúcsok száma páros.*

*Bizonyítás.* A kézfogási lemma szerint a fokszámok összege páros. Ha a páros fokszámúakat elhagyjuk az összegből, az összeg paritása nem változik, tehát a páratlan fokszámok összege is páros. Páratlan sok páratlan szám összege viszont páratlan volna. $\blacksquare$
:::

## 19. Séták, vonalak, utak, körök

Gráfban az élek mentén mozoghatunk. A mozgásnak több változata van aszerint, hogy megengedjük-e az ismétlődést.

> **Definíció (séta).** A $G$ gráfban egy **$k$ hosszú séta** (élsorozat) egy
> $$u_0,\ e_1,\ u_1,\ e_2,\ u_2,\ \dots,\ e_k,\ u_k$$
> sorozat, ahol $u_i \in V(G)$, $e_j \in E(G)$, és $e_j = (u_{j-1}, u_j)$ minden $j$-re. A séta **zárt**, ha a vége ugyanaz, mint az eleje: $u_0 = u_k$.

A sétában bármi ismétlődhet: csúcsok is, élek is. Ezen szigoríthatunk.

> **Definíció.**
>
> - Ha egy sétában minden él különböző (a csúcsok azonban ismétlődhetnek), **vonalnak** nevezzük. A vonal lehet nyitott vagy zárt.
> - Ha egy sétában minden csúcs különböző, **útnak** nevezzük. Ekkor az élek is automatikusan különbözők.
> - Ha egy zárt vonalban (minden éle különböző) a csúcsok — eltekintve az $u_0 = u_k$ egyezéstől — mind különbözők, és $k \ge 1$, **körnek** nevezzük. A kör tehát egy „zárt út”.

Egyszerű gráfban a kör hossza legalább $3$. (Általános gráfban egy hurokél $1$ hosszú, két párhuzamos él $2$ hosszú kört alkot.)

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  thinedge/.style={draw=black!45, thin},
  parr/.style={-{Stealth[scale=0.9]}, draw=red!75!black, very thick},
  num/.style={midway, fill=white, inner sep=1pt, font=\scriptsize}
]
  \begin{scope}[xshift=-2.5cm]
    \node[v] (a) at (-1.6, -0.7) {$a$};
    \node[v] (b) at (-0.8, 0.5) {$b$};
    \node[v] (c) at (0, -0.7) {$c$};
    \node[v] (d) at (0.8, 0.5) {$d$};
    \node[v] (e) at (1.6, -0.7) {$e$};
    \foreach \p/\q in {c/d, b/d, d/e} { \draw[thinedge] (\p) -- (\q); }
    \draw[parr] (a) -- node[num] {1} (b);
    \draw[parr] (b) to[bend left=25] node[num] {2} (c);
    \draw[parr] (c) to[bend left=25] node[num] {3} (b);
    \draw[parr] (b) to[bend left=25] node[num] {4} (d);
    \node[align=center] at (0, -1.84) {\footnotesize \textbf{séta:} $a, b, c, b, d$ \\ \footnotesize (a $bc$ él kétszer szerepel)};
  \end{scope}
  \begin{scope}[xshift=2.5cm]
    \node[v] (a) at (-1.6, -0.7) {$a$};
    \node[v] (b) at (-0.8, 0.5) {$b$};
    \node[v] (c) at (0, -0.7) {$c$};
    \node[v] (d) at (0.8, 0.5) {$d$};
    \node[v] (e) at (1.6, -0.7) {$e$};
    \draw[thinedge] (d) -- (e);
    \draw[parr] (a) -- node[num] {1} (b);
    \draw[parr] (b) -- node[num] {2} (c);
    \draw[parr] (c) -- node[num] {3} (d);
    \draw[parr] (d) -- node[num] {4} (b);
    \node[align=center] at (0, -1.84) {\footnotesize \textbf{vonal:} $a, b, c, d, b$ \\ \footnotesize (él nem ismétlődik, a $b$ csúcs igen)};
  \end{scope}
  \begin{scope}[xshift=-2.5cm, yshift=-3.5cm]
    \node[v] (a) at (-1.6, -0.7) {$a$};
    \node[v] (b) at (-0.8, 0.5) {$b$};
    \node[v] (c) at (0, -0.7) {$c$};
    \node[v] (d) at (0.8, 0.5) {$d$};
    \node[v] (e) at (1.6, -0.7) {$e$};
    \draw[thinedge] (b) -- (d);
    \draw[parr] (a) -- node[num] {1} (b);
    \draw[parr] (b) -- node[num] {2} (c);
    \draw[parr] (c) -- node[num] {3} (d);
    \draw[parr] (d) -- node[num] {4} (e);
    \node[align=center] at (0, -1.84) {\footnotesize \textbf{út:} $a, b, c, d, e$ \\ \footnotesize (csúcs sem ismétlődik)};
  \end{scope}
  \begin{scope}[xshift=2.5cm, yshift=-3.5cm]
    \node[v] (a) at (-1.6, -0.7) {$a$};
    \node[v] (b) at (-0.8, 0.5) {$b$};
    \node[v] (c) at (0, -0.7) {$c$};
    \node[v] (d) at (0.8, 0.5) {$d$};
    \node[v] (e) at (1.6, -0.7) {$e$};
    \foreach \p/\q in {a/b, d/e} { \draw[thinedge] (\p) -- (\q); }
    \draw[parr] (b) -- node[num] {1} (c);
    \draw[parr] (c) -- node[num] {2} (d);
    \draw[parr] (d) -- node[num] {3} (b);
    \node[align=center] at (0, -1.84) {\footnotesize \textbf{kör:} $b, c, d, b$ \\ \footnotesize (zárt, más ismétlődés nincs)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — Lemma (sétából út).** *Ha a $G$ gráfban vezet séta az $u$ csúcsból a $v$ csúcsba, akkor vezet út is.*

*Bizonyítás.* Tekintsük a $u$-ból $v$-be vezető séták közül a **legrövidebbet**: $u = u_0, e_1, u_1, \dots, e_k, u_k = v$. Ha volna benne ismétlődő csúcs, $u_i = u_j$ valamilyen $i < j$-re, akkor az $u_i$ és $u_j$ közötti szakaszt kihagyva ($u_0, \dots, u_i = u_j, e_{j+1}, \dots, u_k$) rövidebb sétát kapnánk $u$-ból $v$-be — ellentmondás. Tehát a legrövidebb séta út. $\blacksquare$

Emiatt az alábbiakban a „van séta $u$ és $v$ között” és a „van út $u$ és $v$ között” kijelentések felcserélhetők.
:::

## 20. Összefüggőség és komponensek

> **Definíció (összefüggő gráf).** A $G$ gráf **összefüggő**, ha bármelyik csúcsából bármelyik csúcsába el lehet jutni, vagyis bármely két csúcsa között vezet út (ekvivalensen: séta).

Ha egy gráf nem összefüggő, akkor természetes módon „darabokra” esik. Ezeket a darabokat két, egymással egyenértékű módon is megfoghatjuk.

> **Definíció (komponens).** A $G$ gráf egy **összefüggő komponense** (röviden komponense) $G$-nek egy olyan összefüggő részgráfja, amelyhez bármely további csúcsot hozzávéve már nem kapnánk összefüggő részgráfot. A komponensek tehát $G$ „maximális összefüggő darabjai”.

(A részgráf fogalmát a 23. szakaszban pontosítjuk; itt elég annyi, hogy a komponens egy csúcshalmaz, az összes köztük futó éllel együtt.)

A komponensek egy **relációval** is leírhatók. Ha $u, v \in V(G)$, akkor írjuk, hogy $u \sim v$ ($u$ relációban áll $v$-vel), ha van köztük séta.

> **Állítás.** A $\sim$ reláció **ekvivalenciareláció** $V(G)$-n.

*Bizonyítás.*

- **Reflexív:** $v \sim v$ minden $v$-re, hiszen a $0$ hosszú $v$ séta $v$-ből $v$-be vezet.
- **Szimmetrikus:** ha $u \sim v$, akkor $v \sim u$, mert egy $u$-ból $v$-be vezető sétát visszafelé bejárva $v$-ből $u$-ba vezető sétát kapunk.
- **Tranzitív:** ha $u \sim v$ és $v \sim w$, akkor $u \sim w$: az $u$-ból $v$-be és a $v$-ből $w$-be vezető sétát egymás után fűzve $u$-ból $w$-be vezető sétát kapunk. $\blacksquare$

(A tranzitivitás bizonyításában látszik, miért kényelmesebb itt sétákkal dolgozni, mint utakkal: két út egymás után fűzve nem feltétlenül út, de két séta egymás után fűzve mindig séta.)

Egy ekvivalenciareláció az alaphalmazt **ekvivalenciaosztályokra** bontja. A $\sim$ reláció osztályai éppen a $G$ összefüggő komponensei.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  set/.style={draw=black!45, dashed, rounded corners=6pt}
]
  \draw[set] (-3.6, -1.1) rectangle (-0.6, 1.2);
  \draw[set] (-0.2, -1.1) rectangle (1.7, 1.2);
  \draw[set] (2.1, -1.1) rectangle (3.3, 1.2);
  \node[v] (a) at (-3.1, 0.6) {$a$};
  \node[v] (b) at (-3.1, -0.6) {$b$};
  \node[v] (c) at (-2, 0) {$c$};
  \node[v] (d) at (-1.1, 0.6) {$d$};
  \node[v] (e) at (0.3, -0.6) {$e$};
  \node[v] (f) at (1.2, -0.6) {$f$};
  \node[v] (g) at (0.75, 0.6) {$g$};
  \node[v] (h) at (2.7, 0) {$h$};
  \foreach \p/\q in {a/b, b/c, a/c, c/d, e/f, f/g} { \draw[edge] (\p) -- (\q); }
  \node[align=center] at (0, -1.99) {\footnotesize Egy gráf három komponense: $\{a, b, c, d\}$, $\{e, f, g\}$, $\{h\}$. \\ \footnotesize Például $a \sim d$ (az $a, c, d$ séta miatt), de $a \not\sim e$.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — miért éppen a komponensek az osztályok?** Legyen $K$ egy ekvivalenciaosztály, és tekintsük a $K$-beli csúcsokat a köztük futó összes éllel.

*$K$ összefüggő.* Ha $u, v \in K$, akkor van köztük $G$-ben séta. Ennek a sétának minden csúcsa $u$-val relációban áll (a séta kezdőszelete odavezet), tehát $K$-ban van; így a séta minden éle is $K$-beli csúcsokat köt össze. A séta tehát a $K$ által meghatározott részgráfban halad.

*$K$ maximális.* Ha egy $w \notin K$ csúcsot hozzávennénk, és az így kapott részgráf összefüggő volna, akkor $w$ és egy $K$-beli csúcs között séta vezetne, vagyis $w$ is $K$-ban volna. Ellentmondás.

Megfordítva, egy összefüggő részgráf csúcsai mind relációban állnak egymással, tehát egyetlen osztályba esnek, és a maximalitás miatt az egész osztályt kitöltik. $\blacksquare$
:::

## 21. Fák és levelek

> **Definíció (fa).** **Fának** nevezzük az összefüggő, körmentes gráfokat.

A fák a „legtakarékosabb” összefüggő gráfok: épp elég élük van ahhoz, hogy összefüggők legyenek. Nézzük meg a kis csúcsszámú fákat (izomorfia erejéig)!

| $n$ | az $n$ csúcsú fák | darab |
|:-:|:--|:-:|
| 1 | egyetlen pont | 1 |
| 2 | egyetlen él | 1 |
| 3 | $3$ csúcsú út | 1 |
| 4 | $4$ csúcsú út; „csillag” (egy csúcs, hozzá $3$ levél) | 2 |
| 5 | $5$ csúcsú út; „villa” (egy $3$ fokú csúcs két levéllel és egy $2$ hosszú ággal); csillag (egy csúcs $4$ levéllel) | 3 |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \begin{scope}[xshift=-3cm]
    \node[pt] (a) at (0, 0) {};
    \node[align=center] at (0, -0.6) {\footnotesize $n = 1$};
  \end{scope}
  \begin{scope}[xshift=-0.6cm]
    \node[pt] (a) at (-0.5, 0) {};
    \node[pt] (b) at (0.5, 0) {};
    \draw[edge] (a) -- (b);
    \node[align=center] at (0, -0.6) {\footnotesize $n = 2$};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[pt] (a) at (-1, 0) {};
    \node[pt] (b) at (0, 0) {};
    \node[pt] (c) at (1, 0) {};
    \foreach \p/\q in {a/b, b/c} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -0.6) {\footnotesize $n = 3$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.85,
  pt/.style={circle, draw=black, fill=black, inner sep=1.4pt},
  edge/.style={draw=black!75, thick}
]
  % n = 4 (2 trees)
  \begin{scope}[xshift=-1.9cm, yshift=0.95cm]
    \node[pt] (p1) at (-0.9, 0) {};
    \node[pt] (p2) at (-0.3, 0) {};
    \node[pt] (p3) at (0.3, 0) {};
    \node[pt] (p4) at (0.9, 0) {};
    \draw[edge] (p1) -- (p2) -- (p3) -- (p4);
    \node at (0, -0.55) {\scriptsize $n = 4$: út};
  \end{scope}

  \begin{scope}[xshift=1.9cm, yshift=0.95cm]
    \node[pt] (c) at (0, 0.1) {};
    \node[pt] (l1) at (90:0.65) {};
    \node[pt] (l2) at (210:0.65) {};
    \node[pt] (l3) at (330:0.65) {};
    \draw[edge] (c) -- (l1) (c) -- (l2) (c) -- (l3);
    \node at (0, -0.65) {\scriptsize $n = 4$: csillag};
  \end{scope}

  % n = 5 (3 trees)
  \begin{scope}[xshift=-3.6cm, yshift=-1.1cm]
    \node[pt] (q1) at (-1.2, 0) {};
    \node[pt] (q2) at (-0.6, 0) {};
    \node[pt] (q3) at (0.0, 0) {};
    \node[pt] (q4) at (0.6, 0) {};
    \node[pt] (q5) at (1.2, 0) {};
    \draw[edge] (q1) -- (q2) -- (q3) -- (q4) -- (q5);
    \node at (0, -0.65) {\scriptsize $n = 5$: út};
  \end{scope}

  \begin{scope}[xshift=0cm, yshift=-1.1cm]
    \node[pt] (f1) at (-0.9, 0.45) {};
    \node[pt] (f2) at (-0.9, -0.45) {};
    \node[pt] (f3) at (-0.25, 0) {};
    \node[pt] (f4) at (0.45, 0) {};
    \node[pt] (f5) at (1.15, 0) {};
    \draw[edge] (f1) -- (f3) (f2) -- (f3) -- (f4) -- (f5);
    \node at (0.1, -0.8) {\scriptsize $n = 5$: „villa”};
  \end{scope}

  \begin{scope}[xshift=3.4cm, yshift=-1.1cm]
    \node[pt] (s) at (0, 0) {};
    \node[pt] (s1) at (45:0.65) {};
    \node[pt] (s2) at (135:0.65) {};
    \node[pt] (s3) at (225:0.65) {};
    \node[pt] (s4) at (315:0.65) {};
    \draw[edge] (s) -- (s1) (s) -- (s2) (s) -- (s3) (s) -- (s4);
    \node at (0, -0.85) {\scriptsize $n = 5$: csillag};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Definíció (levél).** Egy fa **levele** egy $1$ fokú csúcsa.

> **Állítás.** Minden legalább $2$ csúcsú fának van levele.

*Első bizonyítás (sétálással).* Induljunk el egy tetszőleges csúcsból, és sétáljunk a fában úgy, hogy soha nem fordulunk vissza azon az élen, amelyen érkeztünk. Mivel a fa körmentes, egy csúcsba sem érhetünk vissza (különben kört járnánk be), és mivel a fa véges, valahol el kell akadnunk. Ott, ahol elakadtunk, a csúcsnak az érkezési élen kívül nincs más éle: ez $1$ fokú csúcs.

*Második bizonyítás (leghosszabb út).* Tekintsük a fa egyik leghosszabb útját, $u_0, u_1, \dots, u_k$; mivel a fa összefüggő és legalább $2$ csúcsú, van éle, így $k \ge 1$. Állítjuk, hogy $u_0$ levél. Ha $u_0$-nak $u_1$-en kívül volna egy $w$ szomszédja, akkor két eset lehetséges. Ha $w$ nincs az úton, akkor a $w, u_0, u_1, \dots, u_k$ út hosszabb volna — ellentmondás. Ha $w = u_i$ valamilyen $i \ge 2$-re, akkor az $u_0, u_1, \dots, u_i, u_0$ kör volna — ellentmondás a körmentességgel. $\blacksquare$

A második bizonyítás többet is ad: a leghosszabb út **mindkét** végpontja levél, és ezek különbözők ($k \ge 1$). Ugyanezt az első bizonyításból is kiolvashatjuk: ha az első elakadási pontból újra elindulunk, egy másik helyen kell újra elakadnunk.

> **Állítás.** Minden legalább $2$ csúcsú fának van legalább $2$ levele.

## 22. A fák élszáma

> **Kérdés.** Hány éle van egy $n$ csúcsú fának?

A táblázatból sejthető a válasz: az $n$ csúcsú fák mindegyikének $n - 1$ éle van.

> **Tétel.** Minden $n$ csúcsú fának pontosan $n - 1$ éle van.

*Bizonyítás (teljes indukció $n$ szerint).* $n = 1$-re a fának $0$ éle van. Tegyük fel, hogy az állítás igaz az $n$ csúcsú fákra, és legyen $T$ egy $n + 1$ csúcsú fa. Az előző szakasz szerint $T$-nek van levele; **tépjük le** egy levelét, vagyis töröljük a levelet és a hozzá tartozó egyetlen élt. A kapott $T'$ gráf $n$ csúcsú, és fa:

- körmentes, mert $T$ részgráfja, és $T$-ben nincs kör;
- összefüggő, mert bármely két $T'$-beli csúcs között $T$-ben vezető út nem haladhat át a letépett levélen (egy út belső csúcsának legalább $2$ foka van az úton), tehát az út $T'$-ben is megvan.

Az indukciós feltevés szerint $T'$-nek $n - 1$ éle van, így az eredeti $T$-nek $n$. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  pto/.style={circle, draw=black!50, fill=white, inner sep=1.8pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  gone/.style={draw=black!40, thick, dotted},
  arr/.style={-{Stealth[scale=0.9]}, draw=black!75, thick}
]
  \begin{scope}[xshift=-2.7cm]
    \node[pt] (a) at (-1.3, 0.7) {};
    \node[pt] (b) at (-1.3, -0.7) {};
    \node[pt] (c) at (-0.5, 0) {};
    \node[pt] (d) at (0.5, 0) {};
    \node[pt] (e) at (1.3, 0.7) {};
    \node[ptr] (l) at (1.3, -0.7) {};
    \foreach \p/\q in {a/c, b/c, c/d, d/e} { \draw[edge] (\p) -- (\q); }
    \draw[pe] (d) -- (l);
    \node[right=2pt] at (l) {\footnotesize levél};
    \node[align=center] at (0, -1.35) {\footnotesize $T$: $n + 1 = 6$ csúcs, $5$ él};
  \end{scope}
  \draw[arr] (-0.5, 0) -- node[midway, above=2pt] {\footnotesize letépés} (0.7, 0);
  \begin{scope}[xshift=2.7cm]
    \node[pt] (a) at (-1.3, 0.7) {};
    \node[pt] (b) at (-1.3, -0.7) {};
    \node[pt] (c) at (-0.5, 0) {};
    \node[pt] (d) at (0.5, 0) {};
    \node[pt] (e) at (1.3, 0.7) {};
    \node[pto] (l) at (1.3, -0.7) {};
    \foreach \p/\q in {a/c, b/c, c/d, d/e} { \draw[edge] (\p) -- (\q); }
    \draw[gone] (d) -- (l);
    \node[align=center] at (0, -1.35) {\footnotesize $T'$: $n = 5$ csúcs, $4$ él};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

A tétel szerint egy $1000$ csúcsú fának $999$ éle van — szemben egy $1000$ csúcsú egyszerű gráffal, amelynek akár félmillió éle is lehet.

## 23. Részgráfok és feszítőfák

> **Definíció (részgráf).** A $G$ gráf **részgráfja** az a gráf, amelyet $G$-ből néhány csúcs és néhány él törlésével kapunk. (Egy csúcs törlésekor a rá illeszkedő éleket is törölni kell. Semmit sem törölni is szabad, tehát $G$ önmagának is részgráfja.)

Két fontos speciális eset van:

- Ha **csak csúcsokat** törlünk (és velük együtt a belőlük kiinduló éleket), **feszített részgráfot** kapunk: a megmaradt csúcsok között az összes eredeti él megmarad.
- Ha **csak éleket** törlünk, **feszítő részgráfot** kapunk: minden csúcs megmarad.

> **Definíció (feszítőfa).** A $G$ gráf **feszítőfája** egy olyan feszítő részgráfja, amely fa.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pto/.style={circle, draw=black!50, fill=white, inner sep=1.8pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  gone/.style={draw=black!40, thick, dotted}
]
  \begin{scope}[xshift=-2.4cm]
    \node[v] (a) at (-0.8, -0.8) {$a$};
    \node[v] (b) at (0.8, -0.8) {$b$};
    \node[v] (c) at (0.8, 0.4) {$c$};
    \node[v] (d) at (-0.8, 0.4) {$d$};
    \node[v] (e) at (0, 1.3) {$e$};
    \foreach \p/\q in {a/b, b/c, c/d, d/a, a/c, c/e, d/e} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.5) {\footnotesize a $G$ gráf};
  \end{scope}
  \begin{scope}[xshift=2.4cm]
    \node[v] (a) at (-0.8, -0.8) {$a$};
    \node[v] (b) at (0.8, -0.8) {$b$};
    \node[v] (c) at (0.8, 0.4) {$c$};
    \node[v] (d) at (-0.8, 0.4) {$d$};
    \node[pto] (e) at (0, 1.3) {};
    \foreach \p/\q in {a/b, b/c, c/d, d/a, a/c} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {c/e, d/e} { \draw[gone] (\p) -- (\q); }
    \node[align=center] at (0, -1.74) {\footnotesize \textbf{feszített} részgráf \\ \footnotesize (csak az $e$ csúcsot töröltük)};
  \end{scope}
  \begin{scope}[xshift=-2.4cm, yshift=-4cm]
    \node[v] (a) at (-0.8, -0.8) {$a$};
    \node[v] (b) at (0.8, -0.8) {$b$};
    \node[v] (c) at (0.8, 0.4) {$c$};
    \node[v] (d) at (-0.8, 0.4) {$d$};
    \node[v] (e) at (0, 1.3) {$e$};
    \foreach \p/\q in {a/b, b/c, d/a, c/e, d/e} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {c/d, a/c} { \draw[gone] (\p) -- (\q); }
    \node[align=center] at (0, -1.74) {\footnotesize \textbf{feszítő} részgráf \\ \footnotesize (csak éleket töröltünk)};
  \end{scope}
  \begin{scope}[xshift=2.4cm, yshift=-4cm]
    \node[v] (a) at (-0.8, -0.8) {$a$};
    \node[v] (b) at (0.8, -0.8) {$b$};
    \node[v] (c) at (0.8, 0.4) {$c$};
    \node[v] (d) at (-0.8, 0.4) {$d$};
    \node[v] (e) at (0, 1.3) {$e$};
    \foreach \p/\q in {a/b, a/c, c/d, c/e} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {b/c, d/a, d/e} { \draw[gone] (\p) -- (\q); }
    \node[align=center] at (0, -1.74) {\footnotesize \textbf{feszítőfa} \\ \footnotesize (minden csúcs, $n - 1 = 4$ él)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

Egy feszítőfa tehát $G$ összes csúcsát összeköti, a lehető legkevesebb éllel. Nyilván csak összefüggő gráfnak lehet feszítőfája. Megfordítva:

> **Tétel.** Minden összefüggő gráfnak van feszítőfája.

A bizonyításhoz egy egyszerű megfigyelésre van szükség.

> **Állítás.** Ha $G$ összefüggő gráf, és $G$ egy tetszőleges körének tetszőleges élét töröljük, akkor a kapott gráf is összefüggő.

*Bizonyítás.* Legyen a törölt él $e = xy$, amely a $C$ kör része. Bármely két csúcs között $G$-ben vezetett séta. Ha ez a séta nem használta az $e$ élt, akkor a törlés után is megvan. Ha használta, akkor az $e$ él helyett kerülhetünk a kör másik ívén: a $C$ körön az $x$-ből $y$-ba az $e$ él nélkül is el lehet jutni. Így bármely két csúcs között a törlés után is vezet séta. $\blacksquare$

*A tétel bizonyítása (algoritmus).* Legyen $G$ összefüggő. Ismételjük a következő lépést:

1. **Van kör?** Ha nincs, a gráf összefüggő és körmentes — vagyis fa —, és **kész** vagyunk.
2. Ha van, egy tetszőleges kör tetszőleges élét töröljük. Az állítás szerint a gráf összefüggő marad. Térjünk vissza az 1. lépéshez.

Mivel minden lépésben egy élt törlünk, és véges sok él van, az eljárás véget ér. A végén kapott gráf összefüggő, körmentes, és $G$ minden csúcsát tartalmazza (csak éleket töröltünk) — tehát $G$ egy feszítőfája. $\blacksquare$

## 24. A fák ekvivalens jellemzései

A fát úgy definiáltuk, mint összefüggő, körmentes gráfot. Sok más, ezzel egyenértékű definíció is adható; ezek a fák alaptulajdonságai.

> **Tétel (a fák jellemzése).** Egy $n$ csúcsú $G$ (egyszerű) gráfra a következő állítások ekvivalensek:
>
> 1. $G$ fa (összefüggő és körmentes);
> 2. $G$ **minimális összefüggő**: összefüggő, de bármely élét törölve már nem az;
> 3. $G$ **maximális körmentes**: körmentes, de bármely új élt hozzávéve (két nem szomszédos csúcsát összekötve) kör keletkezik;
> 4. $G$ összefüggő, és $n - 1$ éle van;
> 5. $G$ körmentes, és $n - 1$ éle van;
> 6. $G$ bármely két csúcsa között **pontosan egy** út vezet.

**Hány bizonyítás kell?** Hat állítás ekvivalenciájához elvben minden rendezett párra egy-egy implikáció kellene, ez $6 \cdot 5 = 30$ bizonyítás. Ennyi azonban fölösleges: ha az implikációkat egy olyan irányított gráf éleinek tekintjük, amelyben bármely állításból bármelyikbe el lehet jutni, az elég. Egy **csillag** (az 1. állításból mindegyikbe és mindegyikből az 1.-be) $10$, egy **kör** ($1 \Rightarrow 2 \Rightarrow \dots \Rightarrow 6 \Rightarrow 1$) mindössze $6$ bizonyítást igényel.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  arr/.style={-{Stealth[scale=0.9]}, draw=black!75, thick},
  dbl/.style={<->, draw=black!75, thick}
]
  \begin{scope}[xshift=-2.6cm]
    \node[v] (a) at (0, 0) {$1$};
    \node[v] (b) at (0, 1.35) {$2$};
    \node[v] (c) at (1.28, 0.42) {$3$};
    \node[v] (d) at (0.79, -1.09) {$4$};
    \node[v] (e) at (-0.79, -1.09) {$5$};
    \node[v] (f) at (-1.28, 0.42) {$6$};
    \foreach \p in {b, c, d, e, f} { \draw[dbl] (a) -- (\p); }
    \node[align=center] at (0, -2.05) {\footnotesize csillag: $5 \cdot 2 = 10$ implikáció};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[v] (a) at (0, 1.35) {$1$};
    \node[v] (b) at (1.17, 0.67) {$2$};
    \node[v] (c) at (1.17, -0.67) {$3$};
    \node[v] (d) at (0, -1.35) {$4$};
    \node[v] (e) at (-1.17, -0.67) {$5$};
    \node[v] (f) at (-1.17, 0.68) {$6$};
    \foreach \p/\q in {a/b, b/c, c/d, d/e, e/f, f/a} { \draw[arr] (\p) -- (\q); }
    \node[align=center] at (0, -2.05) {\footnotesize kör: $6$ implikáció};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

Az előadáson néhány példát néztünk meg; a többi házi feladat volt.

- **$1 \Rightarrow 4$ és $1 \Rightarrow 5$:** ez a 22. szakasz tétele (egy fának $n - 1$ éle van).
- **$1 \Rightarrow 2$:** legyen $G$ fa, és töröljük egy $e = uv$ élét. Tegyük fel *indirekten*, hogy a gráf összefüggő maradt. Akkor vezetne egy út $u$ és $v$ között $e$ nélkül, és ez az út az $e$ éllel együtt az eredeti gráfban kört alkotna — ellentmondás. Tehát $G - e$ nem összefüggő.

::: kiegeszites
**Kiegészítés — a tétel teljes bizonyítása.** A „csillag” stratégiát követjük: az előadáson látott $1 \Rightarrow 2$, $1 \Rightarrow 4$, $1 \Rightarrow 5$ mellé bebizonyítjuk az $1 \Rightarrow 3$, $1 \Rightarrow 6$ implikációt és a $2, 3, 4, 5, 6 \Rightarrow 1$ megfordításokat.

**Segédállítás.** *Ha egy gráfban két csúcs között két különböző út vezet, akkor a gráfban van kör.*

*Bizonyítás.* Legyen $P = (u = p_0, p_1, \dots, p_k = v)$ és $Q = (u = q_0, q_1, \dots, q_l = v)$ két különböző út. Egyik sem lehet a másik valódi kezdőszelete, mert akkor a hosszabbik út kétszer haladna át $v$-n. Van tehát olyan legkisebb $i$ index, amelyre $p_i = q_i$, de $p_{i+1} \ne q_{i+1}$ (tehát $p_0 = q_0, \dots, p_i = q_i$). Legyen $j > i$ a legkisebb olyan index, amelyre $p_j$ rajta van $Q$-nak a $q_i$ utáni részén — ilyen van, mert $p_k = v = q_l$ —, mondjuk $p_j = q_m$, $m > i$. Ekkor
$$p_i,\ p_{i+1},\ \dots,\ p_j = q_m,\ q_{m-1},\ \dots,\ q_{i+1},\ q_i = p_i$$
kör: a $p_{i+1}, \dots, p_{j-1}$ csúcsok $j$ minimalitása miatt nincsenek rajta $Q$-nak a $q_i$ utáni részén (a $q_i = p_i$ csúccsal pedig azért nem eshetnek egybe, mert $P$ csúcsai különbözők), tehát a kör összes csúcsa — a kezdő- és végpont egyezésétől eltekintve — különböző. A hossza $(j - i) + (m - i) \ge 3$, mert $j - i = m - i = 1$ esetén $p_{i+1} = q_{i+1}$ volna. $\blacksquare$

**$1 \Rightarrow 3$.** Legyen $G$ fa, és $u, v$ két nem szomszédos csúcsa. Mivel $G$ összefüggő, van köztük út; ehhez az új $uv$ élt hozzávéve kör keletkezik.

**$3 \Rightarrow 1$.** Legyen $G$ maximális körmentes; azt kell belátni, hogy összefüggő. Ha nem volna, legyen $u$ és $v$ két különböző komponensbeli csúcs; ezek nem szomszédosak. A feltétel szerint az $uv$ él hozzávételével kör keletkezik, és ennek a körnek tartalmaznia kell az $uv$ élt (hiszen $G$ körmentes). A kör többi része viszont egy $u$ és $v$ közötti út $G$-ben — ellentmondás azzal, hogy különböző komponensben vannak.

**$2 \Rightarrow 1$.** Legyen $G$ minimális összefüggő; azt kell belátni, hogy körmentes. Ha volna benne kör, annak bármely élét törölve a gráf a 23. szakasz állítása szerint összefüggő maradna — ellentmondás a minimalitással.

**$1 \Rightarrow 6$.** Ha $G$ fa, bármely két csúcsa között van út (összefüggő), és a segédállítás szerint nem lehet két különböző (körmentes).

**$6 \Rightarrow 1$.** Ha bármely két csúcs között van út, $G$ összefüggő. Ha volna benne egy $v_0, v_1, \dots, v_k = v_0$ kör, akkor a $v_0$ és $v_1$ csúcs között két különböző út vezetne: a $v_0v_1$ él és a kör többi része ($v_0, v_{k-1}, \dots, v_1$). Tehát $G$ körmentes.

**$4 \Rightarrow 1$.** Legyen $G$ összefüggő és $n - 1$ élű. A 23. szakasz tétele szerint van feszítőfája, $T$; ennek is $n$ csúcsa van, tehát a 22. szakasz szerint $n - 1$ éle. Mivel $T$ éle $G$-nek is éle, és mindkettőnek $n - 1$ éle van, $T = G$, tehát $G$ fa.

**$5 \Rightarrow 1$.** Legyen $G$ körmentes és $n - 1$ élű; azt kell belátni, hogy összefüggő. Legyenek a komponensei $K_1, \dots, K_c$, rendre $n_1, \dots, n_c$ csúccsal. Minden komponens összefüggő és körmentes, tehát fa, így $K_i$-nek $n_i - 1$ éle van. Összesen
$$|E(G)| = \sum_{i=1}^{c}(n_i - 1) = n - c.$$
Mivel $|E(G)| = n - 1$, ebből $c = 1$, vagyis $G$ összefüggő. $\blacksquare$
:::

Az utolsó bizonyítás egy önmagában is fontos képletet adott. A körmentes gráfokat **erdőnek** nevezzük (komponenseik fák).

> **Következmény.** Egy $n$ csúcsú, $c$ komponensű erdőnek pontosan $n - c$ éle van; így egy $n$ csúcsú körmentes gráfnak **legfeljebb $n - 1$** éle van. Egy $n$ csúcsú összefüggő gráfnak pedig **legalább $n - 1$** éle van, mert tartalmaz egy $n - 1$ élű feszítőfát.

## 25. Minimális összsúlyú feszítőfa

> **Algoritmikus példa:** [Minimális feszítőfa: Kruskal vs. Pesszimista algoritmus](../../algorithms/feszitofa-kruskal.html)

> **Feladat.** Adott egy összefüggő $G$ gráf, és minden $e \in E(G)$ élén egy $w(e) \ge 0$ **súly** (például az adott útszakasz megépítésének költsége). Keressünk **minimális összsúlyú feszítőfát**, vagyis olyan $T$ feszítőfát, amelyre a $w(T) = \sum_{e \in E(T)} w(e)$ összsúly a lehető legkisebb!

Gyakorlati példa: néhány várost úgy szeretnénk úthálózattal összekötni, hogy bármelyikből bármelyikbe el lehessen jutni, és az építés a lehető legolcsóbb legyen. A felesleges utak (amelyek kört zárnak be) kidobhatók, tehát az optimális hálózat egy feszítőfa.

Mivel véges sok feszítőfa van, minimális összsúlyú biztosan létezik; a kérdés az, hogyan találjuk meg anélkül, hogy az összeset végignéznénk. Két természetes, **mohó** módszer kínálkozik: egy „optimista” és egy „pesszimista”. (Az optimista módszer **Kruskal-algoritmus** néven ismert.)

### Az optimista algoritmus (Kruskal)

**Lépés:** építsük meg a(z egyik) **legolcsóbb** olyan élt, amely a már megépítettekkel **nem zár be kört**. Ismételjük, amíg lehet.

(Figyelem: nem egyszerűen a legolcsóbb élt építjük meg, hanem a legolcsóbbat a kört nem záró élek közül — a legolcsóbb él ugyanis bezárhat egy kört.)

**Mikor áll le?** Amikor nem tud tovább lépni, mert $G$ minden további éle kört zárna be. Ekkor a megépített $F$ élhalmaz:

- körmentes (ezt minden lépésben megőriztük);
- feszítő (minden csúcsot tartalmaz — az élek nélküli csúcsokat is a gráf részének tekintjük);
- összefüggő. Ha ugyanis nem volna az, akkor — mivel $G$ összefüggő — volna $G$-nek olyan éle, amely $F$ két különböző komponensét köti össze; ez az él nem zárna be kört, tehát az algoritmus még nem állt volna le.

$F$ tehát feszítőfa, és a 22. szakasz szerint az algoritmus pontosan $n - 1$ lépés után áll le. (Így az is mondható: amikor $n - 1$ élünk van, megállunk, mert az $5.$ jellemzés szerint egy $n - 1$ élű körmentes gráf már fa.)

> **Tétel.** Az optimista algoritmus minimális összsúlyú feszítőfát ad.

### A pesszimista algoritmus

**Lépés:** töröljük $G$-ből a(z egyik) **legdrágább** olyan élt, amelynek törlése után a maradék gráf **összefüggő marad**. Ismételjük, amíg lehet.

**Mikor áll le?** Amikor egyik élt sem lehet úgy törölni, hogy a gráf összefüggő maradjon — ekkor a gráf minimális összefüggő, ami a $2.$ jellemzés szerint fa. Mivel csak éleket töröltünk, feszítőfa; és $n - 1$ éle maradt.

> **Tétel.** A pesszimista algoritmus is minimális összsúlyú feszítőfát ad.

A két algoritmus eredménye **nem feltétlenül egyezik meg**: ha egyenlő súlyú élek is vannak, több minimális összsúlyú feszítőfa is lehet, és a két algoritmus különbözőket találhat. (Például egy háromszögben, amelynek mindhárom éle egységnyi súlyú, mindhárom kétélű feszítőfa minimális.) Az összsúlyuk persze egyenlő.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  pe/.style={draw=red!75!black, very thick},
  gone/.style={draw=black!40, thick, dotted}
]
  \begin{scope}[xshift=-2.8cm]
    \node[pt] (a) at (-0.8, -0.5) {};
    \node[pt] (b) at (0.8, -0.5) {};
    \node[pt] (c) at (0, 0.8) {};
    \foreach \p/\q in {a/b, b/c} { \draw[pe] (\p) -- (\q); }
    \draw[gone] (a) -- (c);
    \node[align=center] at (0, -1.05) {\footnotesize $1 + 1 = 2$};
  \end{scope}
  \begin{scope}[xshift=0cm]
    \node[pt] (a) at (-0.8, -0.5) {};
    \node[pt] (b) at (0.8, -0.5) {};
    \node[pt] (c) at (0, 0.8) {};
    \foreach \p/\q in {b/c, a/c} { \draw[pe] (\p) -- (\q); }
    \draw[gone] (a) -- (b);
    \node[align=center] at (0, -1.05) {\footnotesize $1 + 1 = 2$};
  \end{scope}
  \begin{scope}[xshift=2.8cm]
    \node[pt] (a) at (-0.8, -0.5) {};
    \node[pt] (b) at (0.8, -0.5) {};
    \node[pt] (c) at (0, 0.8) {};
    \foreach \p/\q in {a/b, a/c} { \draw[pe] (\p) -- (\q); }
    \draw[gone] (b) -- (c);
    \node[align=center] at (0, -1.05) {\footnotesize $1 + 1 = 2$};
  \end{scope}
  \node[align=center] at (0, -1.75) {\footnotesize Ha minden él súlya $1$, mindhárom feszítőfa minimális.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*Példa.* Legyenek a csúcsok $a, b, c, d$, az élek és súlyaik: $ab$: $1$, $bc$: $2$, $ac$: $3$, $cd$: $4$, $bd$: $5$. Az optimista algoritmus megépíti az $ab$-t, majd a $bc$-t; az $ac$ kört zárna, ezért kimarad; végül megépíti a $cd$-t. Az eredmény $\{ab, bc, cd\}$, összsúlya $7$. A pesszimista algoritmus törli a $bd$-t (a $d$ a $c$-n át továbbra is elérhető), a $cd$-t nem törölheti (a $d$ elszakadna), az $ac$-t viszont igen (az $a$-$b$-$c$ út megmarad); ezután már semmit sem törölhet. Az eredmény ugyanaz a fa.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  gone/.style={draw=black!40, thick, dotted},
  num/.style={midway, fill=white, inner sep=1pt, font=\scriptsize}
]
  \begin{scope}[xshift=-4.6cm]
    \node[v] (a) at (-1.5, 0) {$a$};
    \node[v] (b) at (0, 1.1) {$b$};
    \node[v] (c) at (0, -1.1) {$c$};
    \node[v] (d) at (1.5, 0) {$d$};
    \draw[edge] (a) -- node[num] {$1$} (b);
    \draw[edge] (b) -- node[num] {$2$} (c);
    \draw[edge] (a) -- node[num] {$3$} (c);
    \draw[edge] (c) -- node[num] {$4$} (d);
    \draw[edge] (b) -- node[num] {$5$} (d);
    \node[align=center] at (0, -1.95) {\footnotesize a $G$ gráf és a súlyok};
  \end{scope}
  \begin{scope}[xshift=0cm]
    \node[v] (a) at (-1.5, 0) {$a$};
    \node[v] (b) at (0, 1.1) {$b$};
    \node[v] (c) at (0, -1.1) {$c$};
    \node[v] (d) at (1.5, 0) {$d$};
    \draw[pe] (a) -- node[num] {$1$} (b);
    \draw[pe] (b) -- node[num] {$2$} (c);
    \draw[pe] (c) -- node[num] {$4$} (d);
    \draw[gone] (a) -- node[num] {$3$} (c);
    \draw[gone] (b) -- node[num] {$5$} (d);
    \node[align=center] at (0, -2.19) {\footnotesize optimista: megépíti \\ \footnotesize $ab$, $bc$, $cd$ (ebben a sorrendben)};
  \end{scope}
  \begin{scope}[xshift=4.6cm]
    \node[v] (a) at (-1.5, 0) {$a$};
    \node[v] (b) at (0, 1.1) {$b$};
    \node[v] (c) at (0, -1.1) {$c$};
    \node[v] (d) at (1.5, 0) {$d$};
    \draw[edge] (a) -- node[num] {$1$} (b);
    \draw[edge] (b) -- node[num] {$2$} (c);
    \draw[edge] (c) -- node[num] {$4$} (d);
    \draw[ke] (a) -- node[num] {$3$} (c);
    \draw[ke] (b) -- node[num] {$5$} (d);
    \node[align=center] at (0, -2.19) {\footnotesize pesszimista: törli \\ \footnotesize $bd$, $ac$ (ebben a sorrendben)};
  \end{scope}
  \node[align=center] at (0, -2.95) {\footnotesize Mindkét algoritmus eredménye az $\{ab, bc, cd\}$ fa, összsúlya $1 + 2 + 4 = 7$.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — az optimista algoritmus helyességének bizonyítása.** Legyenek az algoritmus által megépített élek a kiválasztás sorrendjében $e_1, e_2, \dots, e_{n-1}$, és $T = \{e_1, \dots, e_{n-1}\}$. Tegyük fel, hogy $T$ nem minimális összsúlyú. A minimális összsúlyú feszítőfák közül válasszunk egy olyan $T^*$-ot, amely az $e_1, e_2, \dots$ sorozatnak a lehető leghosszabb kezdőszeletét tartalmazza: $e_1, \dots, e_{k-1} \in T^*$, de $e_k \notin T^*$. (Ha $T^*$ mind az $n - 1$ élt tartalmazná, akkor $T^* = T$ volna, hiszen mindkettő $n - 1$ élű.)

Vegyük hozzá $e_k$-t a $T^*$ fához. A $3.$ jellemzés (a $1 \Rightarrow 3$ irány) szerint így egy $C$ kör keletkezik, amely tartalmazza $e_k$-t. A $C$ körnek van olyan $f$ éle, amely nincs $T$-ben (különben $T$-ben kör volna); $f \ne e_k$, tehát $f \in T^*$.

*Állítás: $w(e_k) \le w(f)$.* Amikor az algoritmus a $k$-adik lépésben $e_k$-t választotta, az $e_1, \dots, e_{k-1}$ élek voltak megépítve. Ezekkel $f$ nem zárt volna be kört, hiszen $\{e_1, \dots, e_{k-1}, f\} \subseteq T^*$, és $T^*$ körmentes. Tehát $f$ is választható lett volna, az algoritmus azonban a legolcsóbb választható élt vette, így $w(e_k) \le w(f)$.

Legyen $T' = T^* + e_k - f$. Ez összefüggő (az $f$ él a $C$ kör éle volt, így a 23. szakasz állítása szerint törlése után összefüggő marad), és $n - 1$ éle van, tehát a $4.$ jellemzés szerint feszítőfa. Összsúlya $w(T') = w(T^*) + w(e_k) - w(f) \le w(T^*)$, így $T'$ is minimális összsúlyú. Viszont $T'$ tartalmazza $e_1, \dots, e_k$-t, ami ellentmond $T^*$ választásának. $\blacksquare$

**Kiegészítés — a pesszimista algoritmus helyességének bizonyítása.** Megmutatjuk, hogy az algoritmus futása során végig igaz a következő: *a pillanatnyi $H$ gráf tartalmaz egy minimális összsúlyú feszítőfát* ($G$-ét). Kezdetben ($H = G$) ez nyilvánvaló. Tegyük fel, hogy $H$ tartalmazza a $T^*$ minimális feszítőfát, és az algoritmus a $H$-ból az $e = uv$ élt törli. Ha $e \notin T^*$, akkor $H - e$ is tartalmazza $T^*$-ot. Ha $e \in T^*$:

- A $T^* - e$ gráf két komponensre esik (a $2.$ jellemzés szerint); legyen $X$ az $u$-t, $Y$ a $v$-t tartalmazó komponens csúcshalmaza.
- Mivel $H - e$ összefüggő (az algoritmus csak ilyen élt töröl), van benne $u$-ból $v$-be vezető út. Ez $X$-ből indul és $Y$-ban ér véget, tehát valahol átlép $X$-ből $Y$-ba: van egy $f \ne e$ éle, amelynek egyik vége $X$-ben, másik $Y$-ban van. Ez az út az $e$ éllel együtt kört alkot $H$-ban, amelynek $f$ is éle; így $H - f$ is összefüggő, vagyis $f$ is törölhető lett volna. Az algoritmus a legdrágább törölhető élt választotta, ezért $w(f) \le w(e)$.
- A $T' = T^* - e + f$ gráf összefüggő (az $f$ él összeköti $X$-et és $Y$-t), $n - 1$ élű, tehát feszítőfa, és $w(T') \le w(T^*)$, így minimális. Végül $T' \subseteq H - e$, hiszen $f \in H$ és $f \ne e$.

Az invariáns tehát megmarad. Az algoritmus végén $H$ maga is feszítőfa, és tartalmaz egy minimális összsúlyú $T^*$ feszítőfát; mivel mindkettőnek $n - 1$ éle van, $H = T^*$. $\blacksquare$
:::

## 26. Címkézett fák: a Cayley-tétel és a Prüfer-kód

> **Algoritmikus példa:** [Prüfer-kód oda-vissza animátor & Cayley-tétel](../../algorithms/prufer-kod.html)

Eddig a fákat izomorfia erejéig számoltuk: a 21. szakasz táblázata szerint például $3$ különböző $5$ csúcsú fa van. Most **címkézett** fákat számolunk.

> **Definíció.** Egy $n$ csúcsú **címkézett** (számozott) fa olyan fa, amelynek csúcshalmaza $[n] = \{1, 2, \dots, n\}$. Két címkézett fát akkor tekintünk azonosnak, ha pontosan ugyanazok az éleik.

Számoljuk meg kis $n$-ekre!

- $n = 1, 2$: egyetlen címkézett fa van.
- $n = 3$: a fa egy $3$ csúcsú út, és csak az számít, hogy melyik csúcs van középen: $3$ fa. (Az $1$–$2$–$3$ és a $3$–$2$–$1$ út ugyanaz a fa.)
- $n = 4$: az út $\frac{4!}{2} = 12$-féleképpen címkézhető (a $4!$ sorrendben minden utat kétszer, mindkét irányból számoltunk — tehénszabály); a csillag $4$-féleképpen (csak a középső csúcs címkéje számít). Összesen $16$.
- $n = 5$: út: $\frac{5!}{2} = 60$; villa: a $3$ fokú csúcs $5$-féle, a hozzá kapcsolódó két levél $\binom{4}{2} = 6$-féle, a maradék két csúcs sorrendje a hosszabb ágon $2$-féle, ez $5 \cdot 6 \cdot 2 = 60$; csillag: $5$. Összesen $125$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  s/.style={circle, draw=black, fill=white, minimum size=11pt, inner sep=0pt, font=\scriptsize}
]
  \begin{scope}[xshift=-2.8cm]
    \node[v] (a) at (-0.9, 0) {$1$};
    \node[v] (b) at (0, 0) {$2$};
    \node[v] (c) at (0.9, 0) {$3$};
    \foreach \p/\q in {a/b, b/c} { \draw[edge] (\p) -- (\q); }
  \end{scope}
  \begin{scope}[xshift=0cm]
    \node[v] (a) at (-0.9, 0) {$1$};
    \node[v] (b) at (0, 0) {$3$};
    \node[v] (c) at (0.9, 0) {$2$};
    \foreach \p/\q in {a/b, b/c} { \draw[edge] (\p) -- (\q); }
  \end{scope}
  \begin{scope}[xshift=2.8cm]
    \node[v] (a) at (-0.9, 0) {$2$};
    \node[v] (b) at (0, 0) {$1$};
    \node[v] (c) at (0.9, 0) {$3$};
    \foreach \p/\q in {a/b, b/c} { \draw[edge] (\p) -- (\q); }
  \end{scope}
  \node[align=center] at (0, -0.75) {\footnotesize A $3$ címkézett fa $n = 3$-ra.};
  \foreach \x/\y/\a/\b/\c/\d in {-4.2/-2/1/2/3/4, -2.52/-2/1/2/4/3, -0.84/-2/1/3/2/4,
      0.84/-2/1/3/4/2, 2.52/-2/1/4/2/3, 4.2/-2/1/4/3/2,
      -4.2/-3.55/2/1/3/4, -2.52/-3.55/2/1/4/3, -0.84/-3.55/2/3/1/4,
      0.84/-3.55/2/4/1/3, 2.52/-3.55/3/1/2/4, 4.2/-3.55/3/2/1/4} {
    \begin{scope}[xshift=\x cm, yshift=\y cm]
      \node[s] (v1) at (-0.45, 0.45) {$1$};
      \node[s] (v2) at (0.45, 0.45) {$2$};
      \node[s] (v3) at (0.45, -0.45) {$3$};
      \node[s] (v4) at (-0.45, -0.45) {$4$};
      \draw[edge] (v\a) -- (v\b) -- (v\c) -- (v\d);
    \end{scope}
  }
  \foreach \x/\y/\a/\b/\c/\d in {-2.52/-5.1/1/2/3/4, -0.84/-5.1/2/1/3/4, 0.84/-5.1/3/1/2/4, 2.52/-5.1/4/1/2/3} {
    \begin{scope}[xshift=\x cm, yshift=\y cm]
      \node[s] (v1) at (-0.45, 0.45) {$1$};
      \node[s] (v2) at (0.45, 0.45) {$2$};
      \node[s] (v3) at (0.45, -0.45) {$3$};
      \node[s] (v4) at (-0.45, -0.45) {$4$};
      \foreach \q in {\b, \c, \d} { \draw[pe] (v\a) -- (v\q); }
    \end{scope}
  }
  \node[align=center] at (0, -6.2) {\footnotesize A $16$ címkézett fa $n = 4$-re: $12$ út (fekete) és $4$ csillag (piros).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

A sorozat: $1, 1, 3, 16, 125$ — vagyis $1^{-1}, 2^0, 3^1, 4^2, 5^3$.

> **Tétel (Cayley-tétel).** Az $n$ csúcsú címkézett fák száma $n^{n-2}$.

A bizonyítás ötlete a bijekció-elv: minden címkézett fához kölcsönösen egyértelműen hozzárendelünk egy sorozatot, a **Prüfer-kódját**, amely $n - 2$ hosszú, és minden tagja az $1, \dots, n$ számok valamelyike. Ilyen sorozatból az ismétléses variáció képlete szerint $n^{n-2}$ van.

### A Prüfer-kód

**Kódolás.** Legyen $T$ egy $n \ge 2$ csúcsú címkézett fa. Ismételjük $n - 2$-szer a következő lépést:

> Keressük meg a fa **legkisebb sorszámú levelét**, **jegyezzük fel a szomszédját**, majd **tépjük le** a levelet (töröljük az élével együtt).

Minden lépés után ismét fát kapunk (a 22. szakasz bizonyítása szerint), amelynek eggyel kevesebb csúcsa van; és mivel legalább $2$ csúcsú fának van levele, a lépés mindig végrehajtható. A feljegyzett $n - 2$ szám sorozata a fa **Prüfer-kódja**.

*Példa.* Legyen $n = 9$, és a fa élei:
$$\{1,2\},\quad \{1,6\},\quad \{1,4\},\quad \{1,9\},\quad \{3,5\},\quad \{3,8\},\quad \{3,4\},\quad \{4,7\}.$$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.92,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick}
]
  \node[v] (v1) at (-1.8, 0) {$1$};
  \node[v] (v4) at (0, 0) {$4$};
  \node[v] (v3) at (1.8, 0) {$3$};
  \node[v] (v2) at (-3.1, 0.95) {$2$};
  \node[v] (v6) at (-3.3, 0) {$6$};
  \node[v] (v9) at (-3.1, -0.95) {$9$};
  \node[v] (v7) at (0, -1.2) {$7$};
  \node[v] (v5) at (3.1, 0.75) {$5$};
  \node[v] (v8) at (3.1, -0.75) {$8$};

  \draw[edge] (v1) -- (v2);
  \draw[edge] (v1) -- (v6);
  \draw[edge] (v1) -- (v9);
  \draw[edge] (v1) -- (v4);
  \draw[edge] (v4) -- (v7);
  \draw[edge] (v4) -- (v3);
  \draw[edge] (v3) -- (v5);
  \draw[edge] (v3) -- (v8);
\end{tikzpicture}
\end{adjustbox}
\end{center}

A levelek kezdetben: $2, 5, 6, 7, 8, 9$. Írjuk egy táblázat felső sorába, **mit** tépünk le, az alsóba, **hova** volt kötve:

| levél (mit) | 2 | 5 | 6 | 7 | 8 | 3 | 4 | *1* |
|:--|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| szomszéd (hova) | **1** | **3** | **1** | **4** | **3** | **4** | **1** | *9* |

Lépésről lépésre: a legkisebb levél $2$ (szomszédja $1$); utána $5$ ($3$); $6$ ($1$); $7$ ($4$); $8$ ($3$) — ekkor a $3$-asnak már csak a $4$ a szomszédja, tehát levéllé vált, és a legkisebb levél a $3$ ($4$); ezután a $4$ válik levéllé ($1$). Az $n - 2 = 7$ lépés után a $1$ és a $9$ csúcs marad, a köztük futó éllel. A Prüfer-kód:
$$(1, 3, 1, 4, 3, 4, 1).$$

Megfigyelések:

- Ha az utolsó, $1$–$9$ élt is felírjuk (dőlt betűvel a táblázat végén), a táblázat $n - 1$ oszlopa **éppen a fa éleit** adja.
- Az utolsó oszlop alsó eleme mindig $n$: a legnagyobb sorszámú csúcsot sosem tépjük le, hiszen amíg legalább $3$ csúcs van, a fának legalább $2$ levele van, és ezek közül a legkisebb nem a legnagyobb csúcs. Ezért az utolsó oszlopot nem kell feljegyezni.
- A kódban az $1$ háromszor, a $3$ és a $4$ kétszer szerepel, a levelek ($2, 5, 6, 7, 8, 9$) egyszer sem. A fában $\deg(1) = 4$, $\deg(3) = \deg(4) = 3$, a leveleké $1$.

Az utolsó megfigyelés általános érvényű:

> **Állítás.** Ha a $T$ címkézett fában az $i$ csúcs fokszáma $\deg(i)$, akkor az $i$ szám a $T$ Prüfer-kódjában pontosan $\deg(i) - 1$-szer szerepel.

*Bizonyítás.* Az $i$ szám pontosan akkor kerül be a kódba, amikor egy **szomszédját** tépjük le. Kövessük az $i$ csúcs $\deg(i)$ darab élét az eljárás során. Amíg $i$-nek legalább két éle van, $i$ nem levél, így ha egy élét letépjük, akkor a másik végpontja a letépett levél, és $i$ bekerül a kódba. Az $i$ **utolsó** éle viszont nem ilyen: vagy $i$ maga válik levéllé, és **őt** tépjük le (ekkor a szomszédja kerül a kódba, nem $i$), vagy ez az él az eljárás végén megmaradó él, amely nem kerül a kódba. (Az utolsó él másik végpontját nem téphetjük le $i$ helyett: két szomszédos levél csak a $2$ csúcsú fában van, ott pedig az eljárás már véget ért.) Így $i$ pontosan $\deg(i) - 1$-szer szerepel. $\blacksquare$

Speciálisan: **a levelek pontosan azok a csúcsok, amelyek nem szerepelnek a kódban.**

**Dekódolás.** A kódból a fa visszaállítható. A legkisebb levél az első lépésben éppen a legkisebb olyan szám, amely **nem szerepel a kódban**; a szomszédja a kód első eleme. Ezután a kód első elemét elhagyjuk, a letépett levelet „elhasználtnak” jelöljük, és ugyanígy folytatjuk: mindig a legkisebb olyan, még el nem használt szám a következő levél, amely a **hátralevő** kódban nem szerepel. Végül a két megmaradt, el nem használt csúcsot összekötjük.

A példában a $(1, 3, 1, 4, 3, 4, 1)$ kódból: a kódban nem szereplő legkisebb szám $2$, tehát $2$–$1$ él; a hátralevő kód $(3, 1, 4, 3, 4, 1)$, ebben nem szerepel, és még nem használt: $5, 6, 7, 8, 9$, a legkisebb $5$, tehát $5$–$3$; majd $6$–$1$, $7$–$4$, $8$–$3$; a hátralevő kód ekkor $(4, 1)$, amelyben a $3$ már nem szerepel, tehát $3$–$4$; végül $4$–$1$, és a megmaradt $1, 9$ csúcsot összekötjük. Visszakaptuk az eredeti fát.

Az előadáson a kódolás és a dekódolás alapján rögzítettük: **a számozott $n$ csúcsú fák és az $n - 2$ hosszú Prüfer-kódok kölcsönösen egyértelműen megfeleltethetők egymásnak**; ebből a Cayley-tétel azonnal következik. Azt azonban nem bizonyítottuk, hogy a dekódolás **minden** sorozatból fát (összefüggő, körmentes gráfot) állít elő, és hogy a két eljárás valóban egymás inverze.

::: kiegeszites
**Kiegészítés — a Prüfer-megfeleltetés bijektivitása.** Kényelmesebb általánosabban fogalmazni. Ha $V$ egy legalább $2$ elemű, pozitív egészekből álló véges halmaz, a $V$ csúcshalmazú fák Prüfer-kódját ugyanúgy definiáljuk (legkisebb levél letépése, szomszéd feljegyzése, $|V| - 2$-szer). A fenti állítás és bizonyítása szó szerint érvényes.

**Tétel.** *Ha $|V| = m \ge 2$, akkor minden $(a_1, \dots, a_{m-2}) \in V^{m-2}$ sorozat pontosan egy $V$ csúcshalmazú fának a Prüfer-kódja.*

*Bizonyítás (teljes indukció $m$ szerint).* $m = 2$-re egyetlen fa van (egy él), és egyetlen $0$ hosszú sorozat (az üres). Legyen $m \ge 3$, és tegyük fel, hogy az állítás $m - 1$ elemű csúcshalmazokra igaz.

*Egyértelműség.* Legyen $T$ egy fa, amelynek kódja $(a_1, \dots, a_{m-2})$. Az állítás szerint $T$ levelei pontosan a kódban nem szereplő elemek, így az első lépésben letépett levél $\ell = \min\big(V \setminus \{a_1, \dots, a_{m-2}\}\big)$, és a szomszédja $a_1$. A letépés után kapott $T - \ell$ fa csúcshalmaza $V \setminus \{\ell\}$, és a kódolás innen pontosan úgy folytatódik, mintha $T - \ell$-et kódolnánk, tehát $T - \ell$ kódja $(a_2, \dots, a_{m-2})$. Az indukciós feltevés szerint $T - \ell$-et ez a kód egyértelműen meghatározza, $T$ pedig $T - \ell$-ből az $\ell$–$a_1$ él hozzávételével adódik. Tehát $T$ egyértelmű.

*Létezés.* Legyen $(a_1, \dots, a_{m-2}) \in V^{m-2}$ tetszőleges, és $\ell = \min\big(V \setminus \{a_1, \dots, a_{m-2}\}\big)$; ez létezik, mert a kód $m - 2 < m$ elemet sorol fel. Mivel $\ell$ nem szerepel a kódban, $(a_2, \dots, a_{m-2}) \in (V \setminus \{\ell\})^{m-3}$, így az indukciós feltevés szerint van olyan $T'$ fa a $V \setminus \{\ell\}$ csúcshalmazon, amelynek ez a kódja. Legyen $T$ az a gráf, amelyet $T'$-ből egy új $\ell$–$a_1$ él hozzávételével kapunk ($a_1 \ne \ell$, tehát $a_1 \in V(T')$). $T$ fa: összefüggő, és körmentes, mert az $\ell$ csúcs foka $1$, így nem lehet kör része.

Megmutatjuk, hogy $T$ kódja $(a_1, \dots, a_{m-2})$. Az állítás szerint $T'$ levelei a $(a_2, \dots, a_{m-2})$-ben nem szereplő csúcsok. A $T$ fa egy $\ell$-től különböző $x$ levele $T'$-nek is levele, és $x \ne a_1$ (az $a_1$ foka $T$-ben eggyel nagyobb, mint $T'$-ben, tehát ha $T$-ben $1$ volna, $T'$-ben $0$ — ami egy legalább $2$ csúcsú fában lehetetlen). Így $x$ egyáltalán nem szerepel az $(a_1, \dots, a_{m-2})$ kódban, és $x \ne \ell$, tehát $\ell$ definíciója szerint $x > \ell$. Vagyis $\ell$ a $T$ legkisebb levele: az első lépésben őt tépjük le, feljegyezzük a szomszédját, $a_1$-et, és a $T'$ fa marad, amelynek kódja $(a_2, \dots, a_{m-2})$. $\blacksquare$

A tétel szerint a kódolás bijekció a $V$ csúcshalmazú fák és a $V^{m-2}$ halmaz között. $V = [n]$ esetén ez a Cayley-tétel: az $n$ csúcsú címkézett fák száma $|[n]^{n-2}| = n^{n-2}$.
:::

## 27. Fokszámsorozatok realizálása

> **Kérdés.** Adottak a $d_1 \le d_2 \le \dots \le d_n$ nemnegatív egészek. Létezik-e olyan gráf, amelynek csúcsai $v_1, \dots, v_n$, és $\deg(v_k) = d_k$ minden $k$-ra? (Ha igen, azt mondjuk, hogy a gráf **realizálja** a fokszámsorozatot.)

A válasz attól függ, milyen gráfokat engedünk meg. Három esetet vizsgálunk, egyre szigorúbb feltételekkel.

### I. típus: hurokélek és többszörös élek is megengedettek

> **Állítás.** Pontosan akkor létezik a $d_1, \dots, d_n$ fokszámsorozatú (hurokéleket és többszörös éleket is megengedő) gráf, ha $\sum_{k=1}^{n} d_k$ páros.

*Bizonyítás.* Ha létezik ilyen gráf, a kézfogási lemma szerint a fokszámok összege $2|E|$, tehát páros. Például a $3, 4, 4$ sorozatot semmilyen gráf sem realizálja.

Megfordítva, tegyük fel, hogy az összeg páros. Építsük meg a gráfot három lépésben:

1. **Hurokélekkel elégítjük ki a fokszámigényeket, amennyire lehet:** a $v_k$ csúcsra $\lfloor d_k/2 \rfloor$ hurokélt teszünk. Mivel egy hurokél $2$-vel növeli a fokszámot, ezután minden csúcs fokszáma $d_k$, ha $d_k$ páros, és $d_k - 1$, ha $d_k$ páratlan.
2. **Ami kimaradt:** a páratlan $d_k$-jú csúcsoknak még $1$-$1$ él hiányzik. Mivel a $d_k$-k összege páros, páros sok páratlan $d_k$ van.
3. **Ezeket a csúcsokat kettesével összekötjük** egy-egy éllel.

Az így kapott gráf fokszámsorozata éppen $d_1, \dots, d_n$. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-3.2cm]
    \node[v] (a) at (-1.8, 0) {$v_1$};
    \node[v] (b) at (-0.6, 0) {$v_2$};
    \node[v] (c) at (0.6, 0) {$v_3$};
    \node[v] (d) at (1.8, 0) {$v_4$};
    \draw[edge] (a) .. controls (-2.55, 1.35) and (-1.05, 1.35) .. (a);
    \draw[edge] (b) .. controls (-1.35, 1.35) and (0.15, 1.35) .. (b);
    \draw[edge] (c) .. controls (-0.15, 1.35) and (1.35, 1.35) .. (c);
    \draw[edge] (c) .. controls (-0.15, -1.35) and (1.35, -1.35) .. (c);
    \draw[edge] (d) .. controls (1.05, 1.35) and (2.55, 1.35) .. (d);
    \draw[edge] (d) .. controls (1.05, -1.35) and (2.55, -1.35) .. (d);
    \node[align=center] at (0, -1.7) {\footnotesize 1. hurokélek: a fokok $2, 2, 4, 4$};
  \end{scope}
  \begin{scope}[xshift=3.2cm]
    \node[v] (a) at (-1.8, 0) {$v_1$};
    \node[v] (b) at (-0.6, 0) {$v_2$};
    \node[v] (c) at (0.6, 0) {$v_3$};
    \node[v] (d) at (1.8, 0) {$v_4$};
    \draw[edge] (a) .. controls (-2.55, 1.35) and (-1.05, 1.35) .. (a);
    \draw[edge] (b) .. controls (-1.35, 1.35) and (0.15, 1.35) .. (b);
    \draw[edge] (c) .. controls (-0.15, 1.35) and (1.35, 1.35) .. (c);
    \draw[edge] (c) .. controls (-0.15, -1.35) and (1.35, -1.35) .. (c);
    \draw[edge] (d) .. controls (1.05, 1.35) and (2.55, 1.35) .. (d);
    \draw[edge] (d) .. controls (1.05, -1.35) and (2.55, -1.35) .. (d);
    \draw[pe] (b) .. controls (-0.4, -1.75) and (1.6, -1.75) .. (d);
    \node[align=center] at (0, -1.94) {\footnotesize 2–3. a két páratlan igényű \\ \footnotesize csúcs összekötve: $2, 3, 4, 5$};
  \end{scope}
  \node[align=center] at (0, -3) {\footnotesize Példa: a $2, 3, 4, 5$ fokszámsorozat megvalósítása hurokélekkel.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### II. típus: hurokél nem, többszörös él megengedett

Ha hurokél nem lehet, a feltétel szigorúbb: a legnagyobb fokú csúcs minden éle egy **másik** csúcsban végződik.

> **Állítás.** Pontosan akkor létezik a $d_1 \le \dots \le d_n$ fokszámsorozatú, hurokélmentes (de többszörös éleket megengedő) gráf, ha $\sum_k d_k$ páros, és
> $$d_n \le d_1 + d_2 + \dots + d_{n-1}.$$

*Bizonyítás.* **Szükségesség.** A paritás a kézfogási lemmából következik. A $v_n$ csúcs $d_n$ élének mindegyike egy másik csúcsban végződik, és ott $1$-gyel növeli a fokszámot, így $d_n \le d_1 + \dots + d_{n-1}$.

**Elégségesség.** Két esetet különböztetünk meg.

*(A) Egyenlőség: $d_n = d_1 + \dots + d_{n-1}$.* Kössük össze $v_n$-et minden $v_k$-val ($k < n$) $d_k$ darab párhuzamos éllel. Mindenki pontosan annyi élt kap, amennyit „kér”, és $v_n$ foka $d_1 + \dots + d_{n-1} = d_n$.

*(B) Szigorú egyenlőtlenség: $d_n < d_1 + \dots + d_{n-1}$.* A különbség $(d_1 + \dots + d_{n-1}) - d_n = \sum_k d_k - 2d_n$ páros, tehát legalább $2$. Kössünk össze egy éllel két különböző, $v_1, \dots, v_{n-1}$ közötti csúcsot, amelyeknek még van kielégítetlen fokszámigénye, és csökkentsük mindkettőjük igényét $1$-gyel. Ezzel az $S = \sum_{k<n}(\text{hátralévő igény})$ összeget **$2$-vel csökkentettük**, $d_n$ pedig változatlan maradt. Egyenlőek már? Ha igen, az (A) eset következik a hátralévő igényekkel; ha még nem, tovább csökkentünk. Mivel $S - d_n$ páros, és minden lépésben $2$-vel csökken, egyszer pontosan $0$ lesz.

Miért van mindig két alkalmas csúcs? Amíg $S > d_n$, legalább két $v_1, \dots, v_{n-1}$ közötti csúcsnak van pozitív hátralévő igénye: ha csak egynek, mondjuk $v_i$-nek volna, akkor $S$ az ő hátralévő igénye volna, ami legfeljebb $d_i \le d_n$ — ellentmondás. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  ke/.style={draw=blue!70!black, thick, dashed}
]
  \begin{scope}[xshift=-3cm]
    \node[v] (a) at (-1.4, 0.9) {$v_1$};
    \node[v] (b) at (-1.4, 0) {$v_2$};
    \node[v] (c) at (-1.4, -0.9) {$v_3$};
    \node[vr] (d) at (1, 0) {$v_4$};
    \draw[edge] (a) -- (d);
    \draw[edge] (b) to[bend left=12] (d);
    \draw[edge] (b) to[bend right=12] (d);
    \draw[edge] (c) to[bend left=18] (d);
    \draw[edge] (c) to[bend right=18] (d);
    \draw[edge] (c) -- (d);
    \node[align=center] at (0, -1.75) {\footnotesize (A) $1, 2, 3, 6$: $\ 6 = 1 + 2 + 3$};
  \end{scope}
  \begin{scope}[xshift=3cm]
    \node[v] (a) at (-1.4, 0.9) {$v_1$};
    \node[v] (b) at (-1.4, 0) {$v_2$};
    \node[v] (c) at (-1.4, -0.9) {$v_3$};
    \node[vr] (d) at (1, 0) {$v_4$};
    \foreach \p/\q in {a/d, c/d} { \draw[edge] (\p) -- (\q); }
    \draw[edge] (b) to[bend left=12] (d);
    \draw[edge] (b) to[bend right=12] (d);
    \draw[ke] (b) -- (c);
    \draw[ke] (a) to[bend right=55] (c);
    \node[align=center] at (0, -1.75) {\footnotesize (B) $2, 3, 3, 4$: $\ 4 < 2 + 3 + 3$};
  \end{scope}
  \node[align=center] at (0, -2.99) {\footnotesize (B)-ben előbb a kék (szaggatott) éleket húzzuk be; ezután a hátralévő igények \\ \footnotesize $1, 2, 1$, összegük éppen $4$, innen az (A) eset következik.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

## 28. Egyszerű gráfok fokszámsorozatai

### III. típus: egyszerű gráfok

A legérdekesebb (és legnehezebb) eset az, amikor sem hurokél, sem többszörös él nem lehet.

> **Kérdés.** Mikor létezik a $d_1 \le \dots \le d_n$ fokszámsorozatú **egyszerű** gráf?

A párosság és a $d_n \le d_1 + \dots + d_{n-1}$ feltétel nyilván továbbra is szükséges, de már nem elég. Tekintsük az
$$1, 1, 1, 1, 2, 2, 2, 6, 6, 6$$
sorozatot! Az összeg $28$ páros, és $6 \le 22$, tehát a II. típusú gráf létezik. Egyszerű gráf azonban nem: a három $6$-os fokú csúcs egymás között legfeljebb $2$-$2$ fokszámot tud kielégíteni (egy háromszöget alkothatnak), így mindegyiküktől legalább $4$-$4$, összesen legalább $12$ élnek kell átmennie a „túloldalra”, a kis fokú csúcsokhoz. A túloldal azonban összesen csak $1 + 1 + 1 + 1 + 2 + 2 + 2 = 10$ élt tud fogadni.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  set/.style={draw=black!45, dashed, rounded corners=6pt},
  stub/.style={-{Stealth[scale=0.7]}, draw=red!75!black, thick}
]
  \node[vr] (a) at (-2.9, 1.2) {$6$};
  \node[vr] (b) at (-3.7, 0) {$6$};
  \node[vr] (c) at (-2.9, -1.2) {$6$};
  \foreach \p/\q in {a/b, b/c, a/c} { \draw[edge] (\p) -- (\q); }
  \draw[stub] (a) -- (-1.4, 1.56);
  \draw[stub] (a) -- (-1.4, 1.32);
  \draw[stub] (a) -- (-1.4, 1.08);
  \draw[stub] (a) -- (-1.4, 0.84);
  \draw[stub] (b) -- (-2.2, 0.36);
  \draw[stub] (b) -- (-2.2, 0.12);
  \draw[stub] (b) -- (-2.2, -0.12);
  \draw[stub] (b) -- (-2.2, -0.36);
  \draw[stub] (c) -- (-1.4, -0.84);
  \draw[stub] (c) -- (-1.4, -1.08);
  \draw[stub] (c) -- (-1.4, -1.32);
  \draw[stub] (c) -- (-1.4, -1.56);
  \node[v] (r0) at (3.4, 1.95) {$2$};
  \node[v] (r1) at (3.4, 1.3) {$2$};
  \node[v] (r2) at (3.4, 0.65) {$2$};
  \node[v] (r3) at (3.4, 0) {$1$};
  \node[v] (r4) at (3.4, -0.65) {$1$};
  \node[v] (r5) at (3.4, -1.3) {$1$};
  \node[v] (r6) at (3.4, -1.95) {$1$};
  \draw[set] (2.9, -2.35) rectangle (3.9, 2.35);
  \node at (0.7, 0.55) {\footnotesize legalább $3 \cdot 4 = 12$ él indul,};
  \node at (0.7, 0.1) {\footnotesize de legfeljebb $3 \cdot 2 + 4 \cdot 1 = 10$};
  \node at (0.7, -0.35) {\footnotesize tud megérkezni};
  \node[align=center] at (0, -2.8) {\footnotesize A $6$-os fokú csúcsok egymás között csak $2$-$2$ élt tudnak elhelyezni.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Ez a gondolatmenet általánosítható. Tekintsük a $k$ legnagyobb fokú csúcsot. Ezek egymás között — egyszerű gráfban — legfeljebb $\binom{k}{2}$ élt alkothatnak, ami a fokszámösszegükből legfeljebb $k(k-1)$-et „nyel el”. A maradék $d_n + d_{n-1} + \dots + d_{n-k+1} - k(k-1)$ fokszámnak a kis fokú csúcsokhoz menő élekből kell kijönnie.

> **Tétel (szükséges feltétel).** Ha létezik a $d_1 \le \dots \le d_n$ fokszámsorozatú egyszerű gráf, akkor minden $k = 1, \dots, n$ esetén
> $$d_n + d_{n-1} + \dots + d_{n-k+1} - k(k-1) \le d_1 + d_2 + \dots + d_{n-k}.$$

A fenti példában $k = 3$-ra: $18 - 6 = 12 > 10$, tehát nincs ilyen egyszerű gráf.

Az előadáson elhangzott, hogy a megfordítás „majdnem” igaz, de kell még valami — ezt most nem néztük meg. A pontos feltételt az **Erdős–Gallai-tétel** adja meg. A különbség az, hogy egy kis fokú $v_i$ csúcs nemcsak $d_i$-nél, hanem $k$-nál több élt sem fogadhat a $k$ nagy fokú csúcstól (mindegyiktől legfeljebb egyet), ezért a jobb oldalon $d_i$ helyett $\min(d_i, k)$ áll.

> **Tétel (Erdős–Gallai).** A $d_1 \le d_2 \le \dots \le d_n$ nemnegatív egészekből álló sorozatot pontosan akkor realizálja egyszerű gráf, ha $\sum_k d_k$ páros, és minden $k = 1, \dots, n$ esetén
> $$d_n + d_{n-1} + \dots + d_{n-k+1} \le k(k-1) + \sum_{i=1}^{n-k}\min(d_i, k).$$

::: kiegeszites
**Kiegészítés — az Erdős–Gallai-tétel bizonyítása** (az elégségesség Tripathi, Venugopalan és West gondolatmenete nyomán). A bizonyításban kényelmesebb **csökkenő** sorrendben indexelni: legyen $D_1 \ge D_2 \ge \dots \ge D_n$ (vagyis $D_i = d_{n+1-i}$). A feltétel ekkor: $\sum_i D_i$ páros, és minden $k = 1, \dots, n$ esetén
$$\sum_{i=1}^{k} D_i \le k(k-1) + \sum_{i=k+1}^{n}\min(D_i, k). \qquad (*)$$

**Szükségesség.** Legyen $G$ egy realizáció, $\deg(v_i) = D_i$, és $K = \{v_1, \dots, v_k\}$. A bal oldali összeg a $K$-n belüli éleket kétszer, a $K$-ból kifelé menőket egyszer számolja. A $K$-n belüli élek száma legfeljebb $\binom{k}{2}$, ez legfeljebb $k(k-1)$-et ad. Egy $v_i \notin K$ csúcs legfeljebb $D_i$ élt küldhet $K$-ba, de mivel mindegyik $K$-beli csúcshoz legfeljebb egyet, legfeljebb $k$-t is; így legfeljebb $\min(D_i, k)$-t.

**Elégségesség.** Az él nélküli gráfból indulva, lépésenként építjük fel a realizációt. Közben mindig olyan egyszerű gráfunk van a $v_1, \dots, v_n$ csúcsokon, amelyben $\deg(v_i) \le D_i$ minden $i$-re. A csúcsokat sorban elégítjük ki: legyen $r$ a legkisebb index, amelyre $\deg(v_r) < D_r$, tehát $v_1, \dots, v_{r-1}$ már „kész”. (Ha nincs ilyen $r$, megvan a realizáció.) A $D_r - \deg(v_r)$ számot $v_r$ **hiányának** nevezzük, az utána következő csúcsok halmazát pedig $S = \{v_{r+1}, \dots, v_n\}$ jelöli. Végig ügyelünk arra, hogy **$S$-en belül ne legyen él**; ez kezdetben igaz, és $r$ növelésekor igaz marad, mert $S$ csak szűkül.

Megmutatjuk, hogy amíg $v_r$ hiánya pozitív, addig **csökkenthető úgy, hogy a kész csúcsok foka nem változik**, a többi csúcs foka nem lépi túl az igényét, és $S$-en belül nem keletkezik él. Ebből a tétel következik: véges sok lépés után minden csúcs kész.

Előbb egy észrevétel. Ha $i < r$, akkor $\deg(v_i) = D_i \ge D_r > \deg(v_r)$, vagyis $v_i$-nek több szomszédja van, mint $v_r$-nek. Ezért **van $v_i$-nek olyan $u \ne v_r$ szomszédja, amely nem szomszédja $v_r$-nek** (ha $v_i$ és $v_r$ szomszédosak, egymást mindkét oldalon elhagyva a számok viszonya nem változik). Jelöljük ezt $u_i$-vel. Ha az $u_iv_i$ élt az $u_iv_r$ élre cseréljük, akkor $u_i$ foka nem változik, $v_r$ foka $1$-gyel nő, $v_i$ foka pedig $1$-gyel csökken — ezt a hiányzó egyet kell $v_i$-nek visszaadni. Minden alábbi eset azt feltételezi, hogy az előzők nem állnak fenn.

- **0. eset: van olyan $v_k$, amely nem szomszédja $v_r$-nek, és $\deg(v_k) < D_k$ ($k \ne r$).** Kössük össze $v_r$-rel.
- **1. eset: valamelyik $i < r$-re $v_i$ nem szomszédja $v_r$-nek.** Cseréljük az $u_iv_i$ élt az $u_iv_r$ élre, és húzzuk be a $v_iv_r$ élt is. Ezzel $v_i$ foka helyreáll, $v_r$ foka pedig $2$-vel nő; ez jó, ha $v_r$ hiánya legalább $2$. Ha a hiány csak $1$, akkor $\sum_i D_i$ és $\sum_i \deg(v_i)$ párossága miatt van még egy $v_k$ csúcs, amelyre $\deg(v_k) < D_k$; ez $S$-ben van, és a 0. eset kizárása miatt szomszédja $v_r$-nek (tehát $v_k \ne u_i$). Ekkor a csere mellett a $v_rv_k$ élt is töröljük: $v_r$ foka összesen $1$-gyel nő.
- **2. eset: van olyan $v_k \in S$, amelyre $\deg(v_k) < \min(r, D_k)$.** A 0. eset kizárása miatt $v_k$ szomszédja $v_r$-nek. Mivel $v_k$-nak $r$-nél kevesebb szomszédja van, van olyan $i < r$, hogy $v_i$ nem szomszédja $v_k$-nak. Cseréljük az $u_iv_i$ élt az $u_iv_r$ élre, és húzzuk be a $v_iv_k$ élt ($v_k \ne u_i$, mert $v_k$ szomszédja $v_r$-nek).
- **3. eset: valamely $i < j < r$-re $v_i$ és $v_j$ nem szomszédosak.** Az 1. eset kizárása miatt $v_1, \dots, v_{r-1}$ mind szomszédja $v_r$-nek, tehát $u_i, u_j \in S$. Cseréljük az $u_iv_i$ élt az $u_iv_r$ élre, töröljük az $u_jv_j$ élt, és húzzuk be a $v_iv_j$ élt. Így $v_i$ és $v_j$ foka nem változik, $v_r$ foka $1$-gyel nő, $u_j$ foka $1$-gyel csökken (akkor is, ha $u_i = u_j$).

Minden új él legalább egyik végpontja $v_1, \dots, v_r$ közül való, tehát $S$-en belül valóban nem keletkezik él.

**Ha egyik eset sem áll fenn**, akkor $v_1, \dots, v_r$ páronként szomszédosak (1. és 3. eset). Egy $v_k \in S$ csúcsnak csak $v_1, \dots, v_r$ között lehet szomszédja, ezért $\deg(v_k) \le \min(r, D_k)$, a 2. eset kizárása miatt pedig itt egyenlőség áll. A $v_1, \dots, v_r$ csúcsok fokszámösszege tehát
$$\sum_{i=1}^{r}\deg(v_i) = r(r-1) + \sum_{k=r+1}^{n}\min(D_k, r) \ge \sum_{i=1}^{r} D_i$$
a $k = r$-re felírt $(*)$ feltétel szerint. Ez ellentmond annak, hogy $\deg(v_i) \le D_i$ minden $i$-re és $\deg(v_r) < D_r$. Amíg tehát $v_r$ hiánya pozitív, valamelyik eset mindig fennáll. $\blacksquare$
:::

### A Havel–Hakimi-algoritmus

> **Algoritmikus példa:** [Fokszámsorozatok & Havel–Hakimi-algoritmus](../../algorithms/havel-hakimi.html)

Az Erdős–Gallai-feltétel ellenőrzéséhez $n$ egyenlőtlenséget kell megvizsgálni, és ha teljesülnek, a gráfot még meg is kell találni. Az előadáson egy egyszerű, mohó algoritmust is láttunk, amely mindkét kérdést egyszerre megoldja.

**Havel–Hakimi-algoritmus.** A fokszámigényeket folyamatosan frissítjük, és mindig **monoton növekvő** sorrendbe rendezzük.

1. Vegyük a legnagyobb igényű csúcsot, $d_n$-t, és kössük össze a **közvetlenül előtte álló** $d_n$ darab csúccsal — vagyis a többiek közül a $d_n$ legnagyobb igényűvel. Ezek igénye $1$-gyel csökken, a $v_n$-é $0$ lesz:
$$\dots,\ d_{n-d_n} - 1,\ \dots,\ d_{n-2} - 1,\ d_{n-1} - 1,\ d_n \to 0.$$

2. Rendezzük újra a megmaradt igényeket, és **ismételjük**: újra a legnagyobbat elégítjük ki a közvetlenül előtte állókkal.
3. Ha minden igény $0$-ra csökkent, **kész**: megkaptuk a gráfot. Ha valamelyik lépés nem hajtható végre (nincs elég pozitív igényű csúcs, amellyel a legnagyobbat össze lehetne kötni), akkor **nincs ilyen egyszerű gráf**.

*Példa.* Futtassuk az algoritmust az $1, 1, 1, 2, 2, 2, 3, 3, 3$ sorozatra! Minden sorban a legnagyobb igényt elégítjük ki a közvetlenül előtte állókkal, majd újrarendezünk.

| lépés | igények (növekvő sorrendben) | a legnagyobbat összekötjük… |
|:-:|:--|:--|
| 0 | $1, 1, 1, 2, 2, 2, 3, 3, \mathbf{3}$ | a $3, 3, 2$ igényűekkel |
| 1 | $1, 1, 1, 1, 2, 2, 2, \mathbf{2}$ | a $2, 2$ igényűekkel |
| 2 | $1, 1, 1, 1, 1, 1, \mathbf{2}$ | az $1, 1$ igényűekkel |
| 3 | $0, 0, 1, 1, 1, \mathbf{1}$ | az $1$ igényűvel |
| 4 | $0, 0, 0, 1, \mathbf{1}$ | az $1$ igényűvel |
| 5 | $0, 0, 0, 0$ | **kész!** |

Az algoritmus lefutott, tehát van ilyen egyszerű gráf, és a lépésekben behúzott élek meg is adják.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  num/.style={midway, fill=white, inner sep=1pt, font=\scriptsize}
]
  \node[v] (v3) at (-4.6, 0) {$v_3$};
  \node[v] (v5) at (-3.1, 0) {$v_5$};
  \node[v] (v4) at (1.6, 1) {$v_4$};
  \node[v] (v6) at (1.6, -1) {$v_6$};
  \node[v] (v1) at (3.4, -1) {$v_1$};
  \node[v] (v2) at (3.4, 1) {$v_2$};
  \node[vr] (v8) at (-1.6, 0) {$v_8$};
  \node[vr] (v7) at (0, 1) {$v_7$};
  \node[vr] (v9) at (0, -1) {$v_9$};
  \draw[edge] (v9) -- node[num] {0} (v8);
  \draw[edge] (v9) -- node[num] {0} (v7);
  \draw[edge] (v9) -- node[num] {0} (v6);
  \draw[edge] (v8) -- node[num] {1} (v7);
  \draw[edge] (v8) -- node[num] {1} (v5);
  \draw[edge] (v4) -- node[num] {2} (v7);
  \draw[edge] (v4) -- node[num] {2} (v6);
  \draw[edge] (v5) -- node[num] {3} (v3);
  \draw[edge] (v2) -- node[num] {4} (v1);
  \node[align=center] at (0, -2.24) {\footnotesize Az algoritmus által kapott gráf: az éleken az áll, melyik lépésben húztuk be őket. \\ \footnotesize $v_1, v_2, v_3$ foka $1$, $v_4, v_5, v_6$ foka $2$, $v_7, v_8, v_9$ foka $3$ (pirossal).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*Ellenpélda.* Az $1, 1, 1, 1, 2, 2, 2, 6, 6, 6$ sorozatnál az első lépés után ($6$-ost összekötjük a $6, 6, 2, 2, 2, 1$ igényű csúcsokkal) az igények rendezve $0, 1, 1, 1, 1, 1, 1, 5, 5$. A következő $5$-öst összekötve a $5, 1, 1, 1, 1$ igényűekkel: $0, 0, 0, 0, 0, 1, 1, 4$. Most a $4$-es igényű csúcsot négy másikkal kellene összekötni, de csak két pozitív igényű csúcs maradt: az algoritmus elakad, **nincs ilyen egyszerű gráf** — összhangban azzal, amit korábban láttunk.

Az előadás összegzése szerint ez **jó algoritmus: pont akkor kerül bajba, amikor baj van.** Ezt a következő tétel mondja ki pontosan.

> **Tétel (Havel–Hakimi).** Legyen $d_1 \le \dots \le d_n$, és tegyük fel, hogy $d_n \le n - 1$. A sorozat pontosan akkor realizálható egyszerű gráffal, ha az a sorozat realizálható, amelyet úgy kapunk, hogy $d_n$-t elhagyjuk, és a $d_{n-1}, d_{n-2}, \dots, d_{n-d_n}$ tagokat $1$-gyel csökkentjük. (Ha $d_n > n - 1$, a sorozat nem realizálható, hiszen egy csúcsnak legfeljebb $n - 1$ szomszédja lehet.)

::: kiegeszites
**Kiegészítés — a Havel–Hakimi-tétel bizonyítása.** Legyen $S = \{v_{n-1}, v_{n-2}, \dots, v_{n-d_n}\}$ a $d_n$ darab legnagyobb igényű többi csúcs.

*Ha a csökkentett sorozat realizálható*, vegyünk egy realizációját a $v_1, \dots, v_{n-1}$ csúcsokon, adjunk hozzá egy új $v_n$ csúcsot, és kössük össze az $S$ halmaz elemeivel. Az $S$-beli csúcsok foka $1$-gyel nő, $v_n$ foka $d_n$: ez $d$ realizációja.

*Megfordítva*, tegyük fel, hogy $d$ realizálható. Elég megmutatni, hogy van olyan $G$ realizáció, amelyben $v_n$ szomszédai **pontosan** az $S$ elemei, hiszen ekkor $v_n$-et törölve a csökkentett sorozat realizációját kapjuk. A $d$ realizációi közül válasszunk egy olyan $G$-t, amelyben $|N(v_n) \cap S|$ a lehető legnagyobb ($N(v)$ a $v$ szomszédainak halmaza). Tegyük fel indirekten, hogy $N(v_n) \ne S$. Mivel $|N(v_n)| = d_n = |S|$, van olyan $v_a \in N(v_n) \setminus S$ és $v_b \in S \setminus N(v_n)$. Ekkor $a < b$ (az $S$-en kívüli, $v_n$-től különböző csúcsok indexe kisebb az $S$-belieknél), így $d_a \le d_b$.

Keresünk egy olyan $w$ szomszédját $v_b$-nek, amely nem szomszédja $v_a$-nak, és $w \ne v_a$. A $v_b$ szomszédai közül legfeljebb $d_a - 1$ tartozhat $N(v_a) \cup \{v_a\}$-hoz: $v_a$ szomszédai közül $v_n$ nem szomszédja $v_b$-nek, és ha $v_a$ és $v_b$ szomszédos, akkor $v_b \in N(v_a)$ nem szomszédja önmagának, viszont $v_a \in N(v_b)$ — ez a két hatás kiegyenlíti egymást. Így $v_b$-nek legalább $d_b - (d_a - 1) \ge 1$ alkalmas $w$ szomszédja van; $w \ne v_n$, mert $v_n$ nem szomszédja $v_b$-nek.

Töröljük a $v_nv_a$ és $v_bw$ éleket, és vegyük hozzá a $v_nv_b$ és $v_aw$ éleket (ezek eddig nem voltak élek). Minden fokszám változatlan, tehát ez is realizáció, és benne $|N(v_n) \cap S|$ eggyel nagyobb — ellentmondás $G$ választásával. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  gone/.style={draw=black!40, thick, dotted},
  arr/.style={-{Stealth[scale=0.9]}, draw=black!75, thick}
]
  \begin{scope}[xshift=-2.6cm]
    \node[v] (n) at (-1, 0.8) {$v_n$};
    \node[v] (a) at (1, 0.8) {$v_a$};
    \node[v] (b) at (-1, -0.8) {$v_b$};
    \node[v] (w) at (1, -0.8) {$w$};
    \foreach \p/\q in {n/a, b/w} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {n/b, a/w} { \draw[gone] (\p) -- (\q); }
    \node[align=center] at (0, -1.6) {\footnotesize előtte: $v_nv_a$ és $v_bw$ él};
  \end{scope}
  \draw[arr] (-0.6, 0) -- node[midway, above=2pt] {\footnotesize csere} (0.6, 0);
  \begin{scope}[xshift=2.6cm]
    \node[v] (n) at (-1, 0.8) {$v_n$};
    \node[v] (a) at (1, 0.8) {$v_a$};
    \node[v] (b) at (-1, -0.8) {$v_b$};
    \node[v] (w) at (1, -0.8) {$w$};
    \foreach \p/\q in {n/b, a/w} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {n/a, b/w} { \draw[gone] (\p) -- (\q); }
    \node[align=center] at (0, -1.6) {\footnotesize utána: $v_nv_b$ és $v_aw$ él};
  \end{scope}
  \node[align=center] at (0, -2.3) {\footnotesize Minden csúcsnál egy él eltűnik és egy megjelenik: a fokszámok nem változnak.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

**Miért helyes ebből az algoritmus?** A tétel szerint minden lépésben a sorozat pontosan akkor realizálható, ha a lépés után kapott rövidebb sorozat realizálható. Ha az algoritmus végigfut (minden igény $0$), az utolsó sorozatot az él nélküli gráf realizálja, és visszafelé haladva mindegyiket. Ha elakad, mert a legnagyobb igény nagyobb a többi csúcs számánál, vagy egy igény negatívvá válna (vagyis nincs elég pozitív igényű csúcs), akkor az aktuális sorozat nem realizálható, így — a tétel szerint visszafelé haladva — az eredeti sem.
:::

## 29. Fák fokszámsorozatai és reguláris gráfok

### +1. típus: fák

A 27–28. szakasz három típusa mellé vegyünk fel egy negyediket: mikor realizálja a fokszámsorozatot **fa**?

> **Állítás.** Legyen $n \ge 2$, és $1 \le d_1 \le d_2 \le \dots \le d_n$ egészek. Pontosan akkor létezik olyan fa, amelynek csúcsai $v_1, \dots, v_n$, és $\deg(v_i) = d_i$ minden $i$-re, ha
> $$\sum_{i=1}^{n} d_i = 2(n - 1).$$

*Bizonyítás.* **$\Rightarrow$:** Egy $n$ csúcsú fának $n - 1$ éle van (22. szakasz), így a kézfogási lemma szerint a fokszámok összege $2(n-1)$.

**$\Leftarrow$:** A Prüfer-kódot hívjuk segítségül (26. szakasz). Írjuk fel a következő sorozatot: az $1$-est $(d_1 - 1)$-szer, a $2$-est $(d_2 - 1)$-szer, …, az $n$-et $(d_n - 1)$-szer:
$$\underbrace{1, 1, \dots, 1}_{d_1 - 1},\ \underbrace{2, 2, \dots, 2}_{d_2 - 1},\ \dots,\ \underbrace{n, n, \dots, n}_{d_n - 1}.$$
(Ha $d_i = 1$, az $i$ egyszer sem szerepel.) A sorozat hossza
$$\sum_{i=1}^{n}(d_i - 1) = \Big(\sum_{i=1}^{n} d_i\Big) - n = 2(n - 1) - n = n - 2,$$
és minden tagja az $1, \dots, n$ számok valamelyike: ez tehát **egy Prüfer-kód**. Fejtsük vissza! Kapunk egy $n$ csúcsú címkézett fát, és mivel az $i$ szám a kódban $d_i - 1$-szer szerepel, a 26. szakasz állítása szerint ebben a fában az $i$ csúcs foka éppen $d_i$. $\blacksquare$

> **Megjegyzés.** Ilyen fából sok van: a Prüfer-kód bijektivitása miatt a $\deg(i) = d_i$ ($i = 1, \dots, n$) feltételnek eleget tevő címkézett fák száma annyi, ahányféleképpen a fenti $n - 2$ hosszú sorozat tagjai sorba rendezhetők, vagyis (ismétléses permutáció)
> $$\frac{(n-2)!}{(d_1 - 1)!\,(d_2 - 1)! \cdots (d_n - 1)!}.$$

*Példa.* $n = 4$-re a $\deg(1) = \deg(2) = \deg(3) = 1$, $\deg(4) = 3$ feltételnek $\frac{2!}{0!\,0!\,0!\,2!} = 1$ fa felel meg (a $4$ közepű csillag), a $\deg(1) = \deg(4) = 1$, $\deg(2) = \deg(3) = 2$ feltételnek pedig $\frac{2!}{0!\,1!\,1!\,0!} = 2$ (az $1$–$2$–$3$–$4$ és az $1$–$3$–$2$–$4$ út).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick}
]
  \begin{scope}[xshift=-4.2cm]
    \node[v] (a) at (-0.9, -0.6) {$1$};
    \node[v] (b) at (0.9, -0.6) {$2$};
    \node[v] (c) at (0, 1.1) {$3$};
    \node[v] (d) at (0, 0) {$4$};
    \foreach \p/\q in {a/d, b/d, c/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.4) {\footnotesize fokszámok: $1, 1, 1, 3$};
  \end{scope}
  \begin{scope}[xshift=-0.6cm]
    \node[v] (a) at (-1.35, 0) {$1$};
    \node[v] (b) at (-0.45, 0) {$2$};
    \node[v] (c) at (0.45, 0) {$3$};
    \node[v] (d) at (1.35, 0) {$4$};
    \foreach \p/\q in {a/b, b/c, c/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.4) {\footnotesize fokszámok: $1, 2, 2, 1$};
  \end{scope}
  \begin{scope}[xshift=3.2cm]
    \node[v] (a) at (-1.35, 0) {$1$};
    \node[v] (b) at (-0.45, 0) {$3$};
    \node[v] (c) at (0.45, 0) {$2$};
    \node[v] (d) at (1.35, 0) {$4$};
    \foreach \p/\q in {a/b, b/c, c/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.4) {\footnotesize fokszámok: $1, 2, 2, 1$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — miért kell, hogy minden $d_i \ge 1$?** Az előadáson ez hallgatólagos feltétel volt (a $d_i - 1$ darab ismétlés csak így értelmes), de lényeges: a $0, 2, 2, 2$ sorozatra $\sum d_i = 6 = 2(4 - 1)$, mégsem realizálja fa, hiszen egy legalább $2$ csúcsú fa összefüggő, így nincs $0$ fokú csúcsa. (Ezt a sorozatot egy háromszög és egy izolált csúcs realizálja.)

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick}
]
  \node[v] (a) at (-0.6, 0) {$0$};
  \node[v] (b) at (0.8, -0.5) {$2$};
  \node[v] (c) at (2.2, -0.5) {$2$};
  \node[v] (d) at (1.5, 0.7) {$2$};
  \foreach \p/\q in {b/c, c/d, d/b} { \draw[edge] (\p) -- (\q); }
  \node[align=center] at (0.8, -1.54) {\footnotesize A $0, 2, 2, 2$ sorozatot egy háromszög és egy izolált csúcs \\ \footnotesize realizálja (a csúcsokban a fokszám áll); ez nem fa.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

### Reguláris gráfok

> **Definíció.** Egy gráf **$r$-reguláris**, ha minden csúcsának a foka ugyanaz az $r$ szám. Röviden **reguláris** gráfról beszélünk, ha valamilyen $r$-re $r$-reguláris.

Nézzük az egyszerű reguláris gráfokat kis $r$-ekre!

- **$0$-reguláris:** csupa izolált pont, egyetlen él nélkül.
- **$1$-reguláris:** diszjunkt élek: minden csúcsnak pontosan egy szomszédja van, így a csúcsok párokba rendeződnek.
- **$2$-reguláris:** néhány **diszjunkt kör** uniója.
- **$3$-reguláris:** a csúcsok száma **páros**; ilyen például a **kocka** élhálója ($8$ csúcs, $12$ él), vagy a teljes négypontú gráf.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \begin{scope}[xshift=-4.6cm]
    \node[pt] (a) at (-0.6, 0.6) {};
    \node[pt] (b) at (0.6, 0.6) {};
    \node[pt] (c) at (-0.6, -0.6) {};
    \node[pt] (d) at (0.6, -0.6) {};
    \node[align=center] at (0, -1.5) {\footnotesize $0$-reguláris};
  \end{scope}
  \begin{scope}[xshift=-2.1cm]
    \node[pt] (a) at (-0.5, 0.8) {};
    \node[pt] (b) at (0.5, 0.8) {};
    \node[pt] (c) at (-0.5, 0) {};
    \node[pt] (d) at (0.5, 0) {};
    \node[pt] (e) at (-0.5, -0.8) {};
    \node[pt] (f) at (0.5, -0.8) {};
    \foreach \p/\q in {a/b, c/d, e/f} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.5) {\footnotesize $1$-reguláris};
  \end{scope}
  \begin{scope}[xshift=1.2cm]
    \node[pt] (a) at (-1.4, -0.6) {};
    \node[pt] (b) at (-0.4, -0.6) {};
    \node[pt] (c) at (-0.9, 0.5) {};
    \node[pt] (d) at (0.3, -0.7) {};
    \node[pt] (e) at (1.4, -0.7) {};
    \node[pt] (f) at (1.4, 0.5) {};
    \node[pt] (g) at (0.3, 0.5) {};
    \foreach \p/\q in {a/b, b/c, c/a, d/e, e/f, f/g, g/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.5) {\footnotesize $2$-reguláris: $C_3$ és $C_4$};
  \end{scope}
  \begin{scope}[xshift=-2.1cm, yshift=-3.5cm]
    \node[pt] (a) at (-1.1, -0.8) {};
    \node[pt] (b) at (1.1, -0.8) {};
    \node[pt] (c) at (0, 1.1) {};
    \node[pt] (d) at (0, -0.15) {};
    \foreach \p/\q in {a/b, b/c, c/a, a/d, b/d, c/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.55) {\footnotesize $3$-reguláris: $K_4$};
  \end{scope}
  \begin{scope}[xshift=1.2cm, yshift=-3.5cm]
    \node[pt] (a) at (-1, -1) {};
    \node[pt] (b) at (1, -1) {};
    \node[pt] (c) at (1, 1) {};
    \node[pt] (d) at (-1, 1) {};
    \node[pt] (e) at (-0.45, -0.45) {};
    \node[pt] (g) at (0.45, -0.45) {};
    \node[pt] (h) at (0.45, 0.45) {};
    \node[pt] (k) at (-0.45, 0.45) {};
    \foreach \p/\q in {a/b, b/c, c/d, d/a, e/g, g/h, h/k, k/e, a/e, b/g, c/h, d/k} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.55) {\footnotesize $3$-reguláris: a kocka élhálója};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — a $2$- és $3$-reguláris gráfokról elmondottak bizonyítása.**

*Egy $2$-reguláris egyszerű gráf minden komponense kör.* Induljunk el egy $u_0$ csúcsból, és sétáljunk úgy, hogy soha nem fordulunk vissza azon az élen, amelyen érkeztünk: $u_0, u_1, u_2, \dots$. Ez mindig lehetséges, mert minden csúcsnak $2$ éle van. A gráf véges, így egyszer egy már látott csúcsba érünk; legyen $u_j$ az első ilyen, $u_j = u_i$ ($i < j$). Ha $i \ge 1$ volna, akkor $u_i$-nek három különböző éle lenne: $u_{i-1}u_i$, $u_iu_{i+1}$ és $u_{j-1}u_j$ — ellentmondás. Tehát $u_j = u_0$, és $u_0, u_1, \dots, u_{j-1}, u_0$ kör (egyszerű gráfban $j \ge 3$). Ennek a körnek minden csúcsa már mindkét élét használja, így a kör a gráf egy teljes komponense. A többi komponensre ugyanezt megismételve kapjuk, hogy a gráf diszjunkt körök uniója. Megfordítva, diszjunkt körök uniója nyilván $2$-reguláris.

*Egy $3$-reguláris gráf csúcsainak száma páros.* A kézfogási lemma szerint $3n = 2|E|$, tehát $3n$ páros, így $n$ is páros.

*Minden páros $n \ge 4$-re van $n$ csúcsú, $3$-reguláris egyszerű gráf.* Vegyünk egy $n$ hosszú kört a $v_1, \dots, v_n$ csúcsokon, és kössük még össze a „szemközti” csúcsokat: $v_i$-t $v_{i + n/2}$-vel ($i = 1, \dots, n/2$). Minden csúcs kap egy új élt a két köréle mellé. $n = 4$-re ez a teljes négypontú gráf.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-3.6cm]
    \node[v] (v1) at (0, 1.25) {$1$};
    \node[v] (v2) at (1.25, 0) {$2$};
    \node[v] (v3) at (0, -1.25) {$3$};
    \node[v] (v4) at (-1.25, 0) {$4$};
    \foreach \p/\q in {v1/v2, v2/v3, v3/v4, v4/v1} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {v1/v3, v2/v4} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.9) {\footnotesize $n = 4$};
  \end{scope}
  \begin{scope}[xshift=0cm]
    \node[v] (v1) at (0, 1.25) {$1$};
    \node[v] (v2) at (1.08, 0.62) {$2$};
    \node[v] (v3) at (1.08, -0.62) {$3$};
    \node[v] (v4) at (0, -1.25) {$4$};
    \node[v] (v5) at (-1.08, -0.62) {$5$};
    \node[v] (v6) at (-1.08, 0.63) {$6$};
    \foreach \p/\q in {v1/v2, v2/v3, v3/v4, v4/v5, v5/v6, v6/v1} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {v1/v4, v2/v5, v3/v6} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.9) {\footnotesize $n = 6$};
  \end{scope}
  \begin{scope}[xshift=3.6cm]
    \node[v] (v1) at (0, 1.25) {$1$};
    \node[v] (v2) at (0.88, 0.88) {$2$};
    \node[v] (v3) at (1.25, 0) {$3$};
    \node[v] (v4) at (0.88, -0.88) {$4$};
    \node[v] (v5) at (0, -1.25) {$5$};
    \node[v] (v6) at (-0.88, -0.88) {$6$};
    \node[v] (v7) at (-1.25, 0) {$7$};
    \node[v] (v8) at (-0.88, 0.88) {$8$};
    \foreach \p/\q in {v1/v2, v2/v3, v3/v4, v4/v5, v5/v6, v6/v7, v7/v8, v8/v1} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {v1/v5, v2/v6, v3/v7, v4/v8} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.9) {\footnotesize $n = 8$};
  \end{scope}
  \node[align=center] at (0, -2.5) {\footnotesize Kör (fekete) és a szemközti csúcsokat összekötő élek (piros).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

## 30. Euler-séták és Euler-körséták

> **Algoritmikus példa:** [Euler-körséta & Hierholzer-befűzés](../../algorithms/euler-korseta.html)

A gráfelmélet születését egy **Leonhard Euler** által 1736-ban megoldott feladathoz kötik, a **königsbergi hidak problémájához**. Königsberg városát a Pregel folyó négy részre (két partra és két szigetre) osztotta, és a részeket hét híd kötötte össze. A kérdés: be lehet-e járni a várost úgy, hogy **minden hídon pontosan egyszer** menjünk át?

Modellezzük gráffal: a csúcsok a négy városrész, az élek a hidak. (Ez a gráf nem egyszerű: két városrészt több híd is összeköthet, tehát **többszörös éleket** is megengedünk.) A nagyobbik szigetnek $5$ hídja van, a másik három városrésznek $3$-$3$: a gráf fokszámai $5, 3, 3, 3$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  br/.style={draw=orange!80!black, line width=2.2pt}
]
  \begin{scope}[xshift=-3.2cm]
    \fill[blue!15] (-2.4, -0.95) rectangle (2.4, 0.95);
    \draw[draw=blue!50] (-2.4, 0.95) -- (2.4, 0.95);
    \draw[draw=blue!50] (-2.4, -0.95) -- (2.4, -0.95);
    \draw[draw=black!60, fill=white] (-0.95, 0) ellipse (0.85 and 0.45);
    \draw[draw=black!60, fill=white] (1.45, 0) ellipse (0.7 and 0.45);
    \foreach \x in {-1.3, -0.6, 1.45} {
      \draw[br] (\x, 0.3) -- (\x, 1.15);
      \draw[br] (\x, -0.3) -- (\x, -1.15);
    }
    \draw[br] (-0.25, 0) -- (0.9, 0);
    \node at (-0.95, 0) {\footnotesize N};
    \node at (1.5, 0) {\footnotesize K};
    \node at (0.4, 1.35) {\footnotesize É (északi part)};
    \node at (0.4, -1.35) {\footnotesize D (déli part)};
    \node[align=center] at (0, -2.1) {\footnotesize a hét híd (vázlatosan)};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[v] (n) at (0, 1.3) {É};
    \node[v] (s) at (0, -1.3) {D};
    \node[v] (a) at (-0.9, 0) {N};
    \node[v] (k) at (1.3, 0) {K};
    \draw[edge] (a) to[bend left=22] (n);
    \draw[edge] (a) to[bend right=22] (n);
    \draw[edge] (a) to[bend left=22] (s);
    \draw[edge] (a) to[bend right=22] (s);
    \foreach \p/\q in {a/k, n/k, s/k} { \draw[edge] (\p) -- (\q); }
    \node at (-1.45, 0) {\footnotesize $5$};
    \node at (0.5, 1.45) {\footnotesize $3$};
    \node at (0.5, -1.45) {\footnotesize $3$};
    \node at (1.8, 0) {\footnotesize $3$};
    \node[align=center] at (0, -2.1) {\footnotesize a gráf, a csúcsok mellett a fokszámok};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Definíció.** Legyen $G$ egy gráf.
>
> - **Euler-séta:** olyan séta $G$-ben, amely minden élen **pontosan egyszer** megy át.
> - **Euler-körséta:** olyan Euler-séta, amely **visszaér a kiindulópontjához** (zárt).

Mivel az Euler-séta egyetlen élen sem megy át kétszer, a 19. szakasz szóhasználatával egy **vonal** (az Euler-körséta pedig zárt vonal, *körvonal*), amely ráadásul az összes élt tartalmazza. Szemléletesen: az Euler-séta a gráf lerajzolása **a ceruza felemelése nélkül**, úgy, hogy egyetlen vonalat sem húzunk be kétszer.

Néhány példa:

| gráf | fokszámok | Euler-séta | Euler-körséta |
|:--|:--|:-:|:-:|
| königsbergi hidak | $5, 3, 3, 3$ | nincs | nincs |
| négyzet a két átlójával | $3, 3, 3, 3$ | nincs | nincs |
| ház (négyzet, rajta háromszög alakú tető) | $2, 2, 3, 3, 2$ | van | nincs |
| ház a négyzet két átlójával | $3, 3, 4, 4, 2$ | van | nincs |
| kör | $2, 2, \dots, 2$ | van | van |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  arr/.style={-{Stealth[scale=0.9]}, draw=black!75, thick},
  num/.style={midway, fill=white, inner sep=1pt, font=\scriptsize}
]
  \begin{scope}[xshift=-2.6cm]
    \node[v] (BL) at (-0.9, -0.9) {$3$};
    \node[v] (BR) at (0.9, -0.9) {$3$};
    \node[v] (TR) at (0.9, 0.5) {$3$};
    \node[v] (TL) at (-0.9, 0.5) {$3$};
    \foreach \p/\q in {BL/BR, BR/TR, TR/TL, TL/BL, BL/TR, BR/TL} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.99) {\footnotesize négyzet a két átlójával: \\ \footnotesize négy páratlan fok, nincs Euler-séta};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[v] (BL) at (-0.9, -0.9) {$2$};
    \node[v] (BR) at (0.9, -0.9) {$2$};
    \node[v] (TR) at (0.9, 0.5) {$3$};
    \node[v] (TL) at (-0.9, 0.5) {$3$};
    \node[v] (R) at (0, 1.4) {$2$};
    \draw[arr] (TL) -- node[num] {1} (R);
    \draw[arr] (R) -- node[num] {2} (TR);
    \draw[arr] (TR) -- node[num] {3} (TL);
    \draw[arr] (TL) -- node[num] {4} (BL);
    \draw[arr] (BL) -- node[num] {5} (BR);
    \draw[arr] (BR) -- node[num] {6} (TR);
    \node[align=center] at (0, -1.99) {\footnotesize ház: két páratlan fok, \\ \footnotesize van (nyitott) Euler-séta};
  \end{scope}
  \begin{scope}[xshift=-2.6cm, yshift=-4.6cm]
    \node[v] (BL) at (-0.9, -0.9) {$3$};
    \node[v] (BR) at (0.9, -0.9) {$3$};
    \node[v] (TR) at (0.9, 0.5) {$4$};
    \node[v] (TL) at (-0.9, 0.5) {$4$};
    \node[v] (R) at (0, 1.4) {$2$};
    \draw[arr] (BL) -- node[num] {1} (TL);
    \draw[arr] (TL) -- node[num] {2} (R);
    \draw[arr] (R) -- node[num] {3} (TR);
    \draw[arr] (TR) -- node[num] {4} (TL);
    \draw[arr] (TL) -- node[num, pos=0.25] {5} (BR);
    \draw[arr] (BR) -- node[num] {6} (TR);
    \draw[arr] (TR) -- node[num, pos=0.25] {7} (BL);
    \draw[arr] (BL) -- node[num] {8} (BR);
    \node[align=center] at (0, -1.99) {\footnotesize ház a négyzet két átlójával: \\ \footnotesize két páratlan fok, van Euler-séta};
  \end{scope}
  \begin{scope}[xshift=2.6cm, yshift=-4.6cm]
    \node[v] (v1) at (0, 1.25) {$2$};
    \node[v] (v2) at (1.19, 0.39) {$2$};
    \node[v] (v3) at (0.73, -1.01) {$2$};
    \node[v] (v4) at (-0.73, -1.01) {$2$};
    \node[v] (v5) at (-1.19, 0.39) {$2$};
    \draw[arr] (v1) -- node[num] {1} (v2);
    \draw[arr] (v2) -- node[num] {2} (v3);
    \draw[arr] (v3) -- node[num] {3} (v4);
    \draw[arr] (v4) -- node[num] {4} (v5);
    \draw[arr] (v5) -- node[num] {5} (v1);
    \node[align=center] at (0, -1.99) {\footnotesize kör: minden fok páros, \\ \footnotesize van Euler-körséta};
  \end{scope}
  \node[align=center] at (0, -7.6) {\footnotesize A csúcsokban a fokszám, az éleken a bejárás sorrendje áll.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Tétel (Euler).**
>
> - $G$-ben pontosan akkor van **Euler-körséta**, ha $G$ összefüggő, és **minden csúcs foka páros**.
> - $G$-ben pontosan akkor van **Euler-séta**, ha $G$ összefüggő, és a páratlan fokú csúcsok száma $0$ vagy $2$.

A königsbergi gráfban mind a négy csúcs foka páratlan, tehát a hidakat nem lehet a kívánt módon bejárni.

*Bizonyítás (Euler-körséta).* **$\Rightarrow$:** Az Euler-körséta minden élt bejár, így bármely két csúcs között halad séta: $G$ összefüggő. Valahányszor a körséta áthalad egy csúcson, egy élen **be**megy, egy másikon **ki**jön, és a kiindulópontban is párba állítható az első és az utolsó él. A körséta minden élt pontosan egyszer használ, így minden csúcs fokszáma páros.

**$\Leftarrow$:** Tegyük fel, hogy $G$ összefüggő, és minden fok páros. Előbb egy megfigyelés:

*Ha egy $u$ csúcsból elindulunk, és vonalat építünk (minden lépésben egy még be nem járt élen haladunk tovább), akkor csak a kiindulópontban akadhatunk el.* Ha ugyanis egy $w \ne u$ csúcsba érkezünk, akkor $w$-ben eddig eggyel több élt használtunk el befelé, mint kifelé — páratlan sokat —, és mivel $w$ foka páros, marad még be nem járt éle, amelyen továbbmehetünk. Mivel az élek száma véges, egyszer elakadunk, és ez csak $u$-ban történhet: a vonal zárt, körvonal.

Most nézzük a $G$ **leghosszabb körvonalát**, és tegyük fel indirekten, hogy van olyan éle $G$-nek, amelyet nem járt be. Mivel $G$ összefüggő, van olyan be nem járt él is, amelynek az egyik végpontja, $u$, a körvonalon fekszik. A körvonal minden csúcsnál **páros sok** élt használ, így a be nem járt élek gráfjában is minden fok páros. Induljunk el $u$-ból a be nem járt éleken: a megfigyelés szerint ez a vonal is csak $u$-ban akadhat el, tehát körvonal. Ezt az új körvonalat az $u$ csúcsnál „befűzhetjük” a régibe: a régi körvonalon haladva, amikor $u$-ba érünk, előbb bejárjuk az újat, majd a régin folytatjuk. Így a leghosszabbnál hosszabb körvonalat kaptunk — ellentmondás. Tehát a leghosszabb körvonal minden élt bejár: Euler-körséta. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  arr/.style={-{Stealth[scale=0.9]}, draw=black!75, thick},
  parr/.style={-{Stealth[scale=0.9]}, draw=red!75!black, very thick}
]
  \node[v] (u) at (0, 0) {$u$};
  \node[pt] (a) at (-1, 1) {};
  \node[pt] (b) at (-2.2, 0.8) {};
  \node[pt] (c) at (-2.2, -0.8) {};
  \node[pt] (d) at (-1, -1) {};
  \node[pt] (e) at (1.1, 0.9) {};
  \node[pt] (g) at (2.1, 0) {};
  \node[pt] (h) at (1.1, -0.9) {};
  \foreach \p/\q in {u/a, a/b, b/c, c/d, d/u} { \draw[arr] (\p) -- (\q); }
  \foreach \p/\q in {u/e, e/g, g/h, h/u} { \draw[parr] (\p) -- (\q); }
  \node[align=center] at (0, -2.04) {\footnotesize A régi körvonal (fekete) és a be nem járt éleken talált új (piros) az $u$-nál összefűzve \\ \footnotesize egyetlen, hosszabb körvonalat ad.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — az Euler-sétára vonatkozó rész bizonyítása.**

**$\Rightarrow$:** Az összefüggőség ugyanúgy következik, mint előbb. Ha az Euler-séta zárt, minden fok páros ($0$ páratlan fokú csúcs). Ha nyitott, az $x$ kezdőpontból az $y \ne x$ végpontba vezet, akkor a belső áthaladásokat ugyanúgy párba állíthatjuk, és csak $x$-nél marad egy párosítatlan (az első) és $y$-nál egy párosítatlan (az utolsó) él: pontosan $x$ és $y$ foka páratlan.

**$\Leftarrow$:** Ha nincs páratlan fokú csúcs, az előző rész szerint van Euler-körséta, és ez Euler-séta is. Ha pontosan kettő van, $x$ és $y$, vegyünk hozzá $G$-hez egy új $xy$ élt (ez lehet többszörös él). Az új gráf összefüggő, és minden foka páros, tehát van benne Euler-körséta. Ezt úgy indíthatjuk, hogy az utolsó éle az új $xy$ él legyen; ezt elhagyva $G$ egy $x$-ből $y$-ba vezető Euler-sétáját kapjuk.

*Megjegyzés az izolált csúcsokról.* Szigorúan véve az „összefüggő” feltételt úgy kell érteni, hogy **az élek** egy komponensben vannak: egy izolált csúcs (amelynek foka $0$, páros) nem akadályozza az Euler-körséta létezését, hiszen nincs bejárandó éle. Az izolált csúcsokat tehát a tétel alkalmazása előtt hagyjuk el.
:::

## 31. Hamilton-utak és Hamilton-körök

Az Euler-sétánál minden **élt** pontosan egyszer kellett bejárni. Mi a helyzet, ha minden **csúcsot** szeretnénk pontosan egyszer meglátogatni?

> **Definíció.** Legyen $G$ egy $n$ csúcsú gráf.
>
> - **Hamilton-út:** olyan út $G$-ben, amely a gráf **minden csúcsát** tartalmazza. Ez egy $n - 1$ hosszú út.
> - **Hamilton-kör:** olyan kör $G$-ben, amely a gráf minden csúcsát tartalmazza. Ez egy $n$ hosszú kör.

A 23. szakasz nyelvén: a Hamilton-út egy olyan **feszítő részgráf, amely út** (feszítő út), a Hamilton-kör pedig egy **feszítő kör**. Míg feszítőfája minden összefüggő gráfnak van, feszítő útja csak a Hamilton-utat tartalmazó gráfoknak.

> **Kérdés.** Van-e $G$-ben Hamilton-kör (Hamilton-út)?

Az Euler-séta kérdésére a fokszámok paritása egyszerű és teljes választ adott. A Hamilton-kör kérdése ezzel szemben **NP-teljes probléma**: nem ismerünk rá hatékony algoritmust, és ilyen nem is várható. Ezért be kell érnünk **szükséges** és **elégséges** feltételekkel: olyanokkal, amelyek ha nem teljesülnek, biztosan nincs Hamilton-kör, illetve olyanokkal, amelyek ha teljesülnek, biztosan van.

### Szükséges feltételek

> **Tétel.**
>
> - Ha $G$-ben van **Hamilton-kör**, akkor minden $k \ge 1$-re bármely $k$ csúcsot törölve a gráf **legfeljebb $k$** komponensre esik szét.
> - Ha $G$-ben van **Hamilton-út**, akkor minden $k \ge 1$-re bármely $k$ csúcsot törölve a gráf **legfeljebb $k + 1$** komponensre esik szét.

*Bizonyítás.* Rajzoljuk le a Hamilton-kört: ez a gráf összes csúcsa és néhány éle; a többi él csak „ráadás”.

Gondoljunk a Hamilton-körre úgy, mint egy **nyakláncra**: ha $k$ szemet kiszedünk belőle, legfeljebb $k$ darabra esik. A darabok mindegyike egy-egy út, amely a megmaradt gráfban egyetlen komponensbe tartozik, és a darabok együtt az összes megmaradt csúcsot lefedik. A gráf további élei a darabokat legfeljebb összekapcsolhatják, szétszedni nem tudják, tehát a komponensek száma legfeljebb $k$.

A Hamilton-út egy (nem zárt) **lánc**: ha $k$ szemet kiszedünk belőle, legfeljebb $k + 1$ részre esik. A többi ugyanígy megy. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  pto/.style={circle, draw=black!50, fill=white, inner sep=1.8pt},
  edge/.style={draw=black!75, thick},
  gone/.style={draw=black!40, thick, dotted}
]
  \begin{scope}[xshift=-3cm]
    \node[pt] (v1) at (0, 1.3) {};
    \node[pt] (v2) at (0.84, 1) {};
    \node[pt] (v3) at (1.28, 0.23) {};
    \node[pt] (v4) at (1.13, -0.65) {};
    \node[pt] (v5) at (0.44, -1.22) {};
    \node[pt] (v6) at (-0.44, -1.22) {};
    \node[pt] (v7) at (-1.13, -0.65) {};
    \node[pt] (v8) at (-1.28, 0.23) {};
    \node[pt] (v9) at (-0.84, 1) {};
    \node[ptr] (v1) at (0, 1.3) {};
    \node[ptr] (v4) at (1.13, -0.65) {};
    \node[ptr] (v6) at (-0.44, -1.22) {};
    \foreach \p/\q in {v1/v2, v2/v3, v3/v4, v4/v5, v5/v6, v6/v7, v7/v8, v8/v9, v9/v1} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -2.19) {\footnotesize Hamilton-kör, benne \\ \footnotesize $k = 3$ törlendő csúcs (piros)};
  \end{scope}
  \begin{scope}[xshift=3cm]
    \node[pt] (v2) at (0.84, 1) {};
    \node[pt] (v3) at (1.28, 0.23) {};
    \node[pt] (v5) at (0.44, -1.22) {};
    \node[pt] (v7) at (-1.13, -0.65) {};
    \node[pt] (v8) at (-1.28, 0.23) {};
    \node[pt] (v9) at (-0.84, 1) {};
    \node[pto] (v1) at (0, 1.3) {};
    \node[pto] (v4) at (1.13, -0.65) {};
    \node[pto] (v6) at (-0.44, -1.22) {};
    \foreach \p/\q in {v2/v3, v7/v8, v8/v9} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {v1/v2, v3/v4, v4/v5, v5/v6, v6/v7, v9/v1} { \draw[gone] (\p) -- (\q); }
    \node[align=center] at (0, -2.19) {\footnotesize a törlés után a kör \\ \footnotesize $3$ darabra esik};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — két példa.**

*A feltétel kizárhat Hamilton-kört.* Vegyünk két háromszöget, amelyeknek egy közös csúcsuk van (ez a „pillangó”, $5$ csúcs). A közös csúcsot törölve ($k = 1$) a gráf $2$ komponensre esik, tehát nincs Hamilton-köre. Hamilton-útja viszont van (az egyik háromszög két csúcsán át a közös csúcsba, onnan a másik háromszög két csúcsán át), összhangban azzal, hogy egy csúcs törlésével legfeljebb $1 + 1 = 2$ komponens keletkezik.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pto/.style={circle, draw=black!50, fill=white, inner sep=1.8pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  gone/.style={draw=black!40, thick, dotted}
]
  \begin{scope}[xshift=-2.7cm]
    \node[v] (a) at (-1.5, 0.8) {$a$};
    \node[v] (b) at (-1.5, -0.8) {$b$};
    \node[v] (d) at (1.5, 0.8) {$d$};
    \node[v] (e) at (1.5, -0.8) {$e$};
    \node[vr] (c) at (0, 0) {$c$};
    \foreach \p/\q in {a/b, b/c, c/d, d/e} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {a/c, c/e} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.89) {\footnotesize a pillangó, pirossal egy \\ \footnotesize Hamilton-út: $a, b, c, d, e$};
  \end{scope}
  \begin{scope}[xshift=2.7cm]
    \node[v] (a) at (-1.5, 0.8) {$a$};
    \node[v] (b) at (-1.5, -0.8) {$b$};
    \node[v] (d) at (1.5, 0.8) {$d$};
    \node[v] (e) at (1.5, -0.8) {$e$};
    \node[pto] (c) at (0, 0) {};
    \foreach \p/\q in {a/b, d/e} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {a/c, b/c, c/d, c/e} { \draw[gone] (\p) -- (\q); }
    \node[align=center] at (0, -1.89) {\footnotesize $c$ törlése után $2$ komponens marad, \\ \footnotesize ezért nincs Hamilton-kör};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

*A feltétel nem elégséges.* Ismert, hogy a **Petersen-gráf** ($10$ csúcsú, $3$-reguláris gráf: egy ötszög, egy ötágú csillag, és a megfelelő csúcsaik összekötve) teljesíti a fenti szükséges feltételt, Hamilton-köre mégsincs. A szükséges feltétel teljesülése tehát még nem garantálja a Hamilton-kört.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \foreach \k/\ang/\oang/\iang in {1/90/90/10, 2/18/18/100, 3/-54/-54/22, 4/-126/-126/153, 5/162/162/80} {
    \node[pt, label={[label distance=1pt]\oang:{\footnotesize $o_{\k}$}}] (o\k) at (\ang:1.75) {};
    \node[pt, label={[label distance=0pt]\iang:{\scriptsize $i_{\k}$}}] (i\k) at (\ang:0.85) {};
  }
  \draw[edge] (o1) -- (o2) -- (o3) -- (o4) -- (o5) -- (o1);
  \draw[edge] (i1) -- (i3) -- (i5) -- (i2) -- (i4) -- (i1);
  \foreach \k in {1,...,5} {
    \draw[edge] (o\k) -- (i\k);
  }
  \node at (0, -2.25) {\footnotesize A Petersen-gráf ($10$ csúcs, $15$ él): nincs benne Hamilton-kör.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*Miért nincs a Petersen-gráfban Hamilton-kör?* Legyenek a külső ötszög csúcsai $o_1, \dots, o_5$ (körbe), a belső csillag csúcsai $i_1, \dots, i_5$ (az $i_k$ az $i_{k+2}$-vel és az $i_{k-2}$-vel szomszédos, indexek modulo $5$), és a „küllők” az $o_ki_k$ élek. Tegyük fel, hogy $H$ egy Hamilton-kör. $H$ minden csúcsnál $2$ élt használ a $3$-ból. Egy kör páros sokszor lép át a külső és a belső csúcsok között, és legalább kétszer, így $H$ vagy $2$, vagy $4$ küllőt tartalmaz.

- *$2$ küllő.* A külső ötszögön a két küllős csúcs $1$-$1$, a többi három $2$-$2$ ötszögélt használ $H$-ból, összesen $\frac{2 + 6}{2} = 4$ élt: $H$ külső része egy $5$ csúcsú út, amelynek két végpontja a két küllős csúcs, és ezek az ötszögön **szomszédosak** (a kimaradó él köti össze őket): $o_a, o_{a+1}$. Ugyanígy a belső részen a két küllős csúcs, $i_a$ és $i_{a+1}$ a csillagban szomszédos volna — de $i_a$ szomszédai $i_{a \pm 2}$. Ellentmondás.
- *$4$ küllő.* Legyen $o_1i_1$ a kimaradó küllő (a szimmetria miatt feltehető). A külső részen $o_1$ két, a többi egy-egy ötszögélt használ: $\frac{2 + 4}{2} = 3$ él, köztük $o_5o_1$ és $o_1o_2$; a két kimaradó él nem szomszédos és nem illeszkedik $o_1$-re, tehát $o_2o_3$ és $o_4o_5$, így a harmadik használt él $o_3o_4$. Ugyanígy a belső részen ($i_1$ szomszédai $i_3$ és $i_4$) $H$ az $i_1i_3$, $i_1i_4$ és $i_2i_5$ éleket használja. Ekkor azonban $o_1, o_2, i_2, i_5, o_5, o_1$ egy $5$ hosszú kör $H$-ban — egy Hamilton-kör nem tartalmazhat rövidebb kört. Ellentmondás. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  thinedge/.style={draw=black!45, thin},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed}
]
  \node[v] (o1) at (0, 1.9) {$o_1$};
  \node[v] (o2) at (1.81, 0.59) {$o_2$};
  \node[v] (o3) at (1.12, -1.54) {$o_3$};
  \node[v] (o4) at (-1.12, -1.54) {$o_4$};
  \node[v] (o5) at (-1.81, 0.59) {$o_5$};
  \node[v] (i1) at (0, 0.95) {$i_1$};
  \node[v] (i2) at (0.9, 0.29) {$i_2$};
  \node[v] (i3) at (0.56, -0.77) {$i_3$};
  \node[v] (i4) at (-0.56, -0.77) {$i_4$};
  \node[v] (i5) at (-0.9, 0.29) {$i_5$};
  \foreach \p/\q in {o1/i1, o2/o3, o4/o5, i2/i4, i3/i5} { \draw[thinedge] (\p) -- (\q); }
  \foreach \p/\q in {o1/o2, o2/i2, i2/i5, i5/o5, o5/o1} { \draw[pe] (\p) -- (\q); }
  \foreach \p/\q in {o3/o4, o4/i4, i4/i1, i1/i3, i3/o3} { \draw[ke] (\p) -- (\q); }
  \node[align=center] at (0, -2.54) {\footnotesize A kényszerű élek két külön ötszöget adnak (piros folytonos, illetve kék szaggatott), \\ \footnotesize nem pedig egy $10$ hosszú kört.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

## 32. Elégséges feltétel: a Dirac- és az Ore-tétel

> **Algoritmikus példa:** [Hamilton-kör: Dirac/Ore keresztéles körzárás & Petersen-gráf](../../algorithms/hamilton-dirac-ore.html)

Az elégséges feltételek azt mondják ki, hogy ha egy gráfnak „elég sok” éle van, akkor van Hamilton-köre.

> **Tétel (Dirac-tétel).** Legyen $G$ egy $n \ge 3$ csúcsú egyszerű gráf. Ha minden csúcs foka legalább $\frac{n}{2}$, akkor $G$-ben van Hamilton-kör.

(Az $n \ge 3$ feltétel azért kell, mert egyszerű gráfban a kör hossza legalább $3$: a $2$ csúcsú, egyetlen élből álló gráfban minden fok $1 = \frac{2}{2}$, Hamilton-kör mégsincs.)

*Bizonyítás.* A bizonyítás három lépésből áll. Indirekt tegyük fel, hogy minden fok legalább $\frac{n}{2}$, de **nincs** Hamilton-kör.

**1. lépés: telítés.** Húzzunk be $G$-be további éleket egyenként, amíg csak lehet úgy, hogy még mindig ne legyen Hamilton-kör. A fokszámok közben csak nőnek, így továbbra is mindegyik legalább $\frac{n}{2}$. A teljes gráfban ($n \ge 3$ esetén) van Hamilton-kör, ezért a folyamat előbb megáll. Olyan gráfot kapunk — nevezzük továbbra is $G$-nek —, amelyben

> minden fok legalább $\frac{n}{2}$, nincs Hamilton-kör, de **bármelyik** hiányzó élt behúzva már lenne.

Legyen $x$ és $y$ két nem szomszédos csúcs. Ha az $xy$ élt behúznánk, keletkezne egy Hamilton-kör, és ez szükségképpen használja az $xy$ élt (különben már $G$-ben is meglett volna). Ezt az élt elhagyva $G$-ben egy **Hamilton-utat** kapunk $x$-ből $y$-ba:
$$x = u_1,\ u_2,\ \dots,\ u_n = y.$$

**2. lépés: nincsenek „keresztélek”.** *Állítás:* ha $u_{i+1}$ szomszédja $x$-nek, akkor az előtte álló $u_i$ csúcs **nem** szomszédja $y$-nak.

Ha ugyanis $x u_{i+1}$ és $u_i y$ is él volna, akkor
$$x = u_1,\ u_2,\ \dots,\ u_i,\ y = u_n,\ u_{n-1},\ \dots,\ u_{i+1},\ x$$
Hamilton-kör volna $G$-ben: az úton elmegyünk $u_i$-ig, átugrunk $y$-ba, az úton visszafelé haladunk $u_{i+1}$-ig, és onnan visszaugrunk $x$-be. Ez ellentmondás.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.7pt},
  path/.style={draw=black, very thick},
  skip/.style={draw=black!35, dashed, thick},
  cross/.style={draw=black, very thick, -{Stealth[scale=0.9]}}
]
  \node[pt, label=below:{\footnotesize $x=u_1$}] (u1) at (-3.2, 0) {};
  \node[pt, label=above:{\footnotesize $u_2$}] (u2) at (-2.0, 0) {};
  \node[pt, label=below:{\footnotesize $u_i$}] (ui) at (-0.6, 0) {};
  \node[pt, label=below:{\footnotesize $u_{i+1}$}] (uip) at (0.6, 0) {};
  \node[pt, label=above:{\footnotesize $u_{n-1}$}] (unm) at (2.0, 0) {};
  \node[pt, label=below:{\footnotesize $u_n=y$}] (un) at (3.2, 0) {};

  \draw[path, ->, >=Stealth] (u1) -- (u2);
  \draw[path, dotted] (u2) -- (ui);
  \draw[skip] (ui) -- (uip);
  \draw[path, dotted] (uip) -- (unm);
  \draw[path, <-, >=Stealth] (unm) -- (un);

  \draw[cross] (ui) to[out=-55, in=-125, looseness=1.05] (un);
  \draw[cross] (uip) to[out=125, in=55, looseness=1.05] (u1);

  \node[align=center] at (0, -1.9) {\footnotesize Ha $xu_{i+1}$ és $u_iy$ is él, a szaggatott $u_iu_{i+1}$ él helyett \\ \footnotesize a két keresztéllel $n$ hosszú kört (Hamilton-kört) kapunk.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

**3. lépés: hányan lehetnek $y$ szomszédai?** Az $x$ csúcsnak $\deg(x)$ szomszédja van, mind az $u_2, \dots, u_n$ csúcsok között. Mindegyik szomszéd előtt áll az úton egy csúcs; ezek $\deg(x)$ darab különböző csúcsot adnak az $u_1, \dots, u_{n-1}$ közül, és a 2. lépés szerint egyikük sem szomszédja $y$-nak. Az $y$ szomszédai az $u_1, \dots, u_{n-1}$ csúcsok közül kerülnek ki ($y$ nem szomszédja önmagának), ezért
$$\deg(y) \le (n - 1) - \deg(x), \quad \text{azaz} \quad n - 1 \ge \deg(x) + \deg(y) \ge \frac{n}{2} + \frac{n}{2} = n.$$
Az $n - 1 \ge n$ egyenlőtlenség ellentmondás. $\blacksquare$

**Megjegyzés.** A bizonyításban a fokszámfeltételt csak egyetlen helyen, a 3. lépés végén használtuk, és ott is csak az **összekötetlen** $x$, $y$ csúcsok fokszámösszegére: elég lett volna, hogy $\deg(x) + \deg(y) \ge n$. Valójában tehát egy erősebb tételt bizonyítottunk:

> **Tétel (Ore-tétel).** Legyen $G$ egy $n \ge 3$ csúcsú egyszerű gráf. Ha $G$ bármely két **összekötetlen** $x$, $y$ csúcsára igaz, hogy
> $$\deg(x) + \deg(y) \ge n,$$
> akkor $G$-ben van Hamilton-kör.

A Dirac-tétel ennek speciális esete: ha minden fok legalább $\frac{n}{2}$, akkor bármely két csúcs fokszámösszege legalább $n$.

::: kiegeszites
**Kiegészítés — miért működik a bizonyítás az Ore-feltétellel is?** Egyetlen pontot kell ellenőrizni: hogy az 1. lépésben a telítés megőrzi a feltételt. Ha két csúcs a telített gráfban nincs összekötve, akkor az eredetiben sem volt, így az eredeti gráfban $\deg(x) + \deg(y) \ge n$; a telítés közben a fokszámok csak nőttek, tehát a telített gráfban is $\deg(x) + \deg(y) \ge n$. A 2. és 3. lépés változtatás nélkül érvényes, és a 3. lépés végén az $n - 1 \ge \deg(x) + \deg(y) \ge n$ ellentmondásra jutunk.

*A Dirac-tétel korlátja éles.* Az $\frac{n}{2}$ nem cserélhető kisebbre: ha $n = 2m + 1$ páratlan, vegyünk két $(m+1)$ csúcsú teljes gráfot, amelyeknek egy közös csúcsuk van. Minden fok legalább $m = \frac{n-1}{2}$, de a közös csúcsot törölve a gráf $2$ komponensre esik, így a 31. szakasz szükséges feltétele szerint nincs Hamilton-köre.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  edge/.style={draw=black!75, thick}
]
  \node[pt] (a1) at (-1.1, 1.1) {};
  \node[pt] (a2) at (-2.2, 0) {};
  \node[pt] (a3) at (-1.1, -1.1) {};
  \node[pt] (b1) at (1.1, -1.1) {};
  \node[pt] (b2) at (2.2, 0) {};
  \node[pt] (b3) at (1.1, 1.1) {};
  \node[ptr] (c) at (0, 0) {};
  \foreach \p/\q in {c/a1, c/a2, c/a3, a1/a2, a1/a3, a2/a3} { \draw[edge] (\p) -- (\q); }
  \foreach \p/\q in {c/b1, c/b2, c/b3, b1/b2, b1/b3, b2/b3} { \draw[edge] (\p) -- (\q); }
  \node[align=center] at (0, -1.99) {\footnotesize $m = 3$: két $K_4$ egy közös (piros) csúccsal. $n = 7$, a legkisebb fok $3 = \frac{n - 1}{2}$, \\ \footnotesize és a piros csúcs törlése után a gráf $2$ részre esik.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

## 33. Gráfszínezések: csúcsszínezés és kromatikus szám

Az előző fejezetekben láttuk, hogy míg az Euler-séták és körséták létezése egyszerűen és gyorsan (polinomiális időben) ellenőrizhető a fokszámok paritásából, addig a Hamilton-út és Hamilton-kör létezésének eldöntése számításelméleti szempontból rendkívül nehéz (NP-teljes feladat). Most a gráfelmélet egy újabb, gazdag és gyakorlati szempontból is alapvető területére lépünk: a **gráfszínezésekhez**.

Színezési feladatokkal a mindennapi életben és a számítástudományban is lépten-nyomon találkozunk:

- **Vizsgabeosztás és órarendkészítés:** a kurzusok a csúcsok, és két kurzus közé élt húzunk, ha van közös hallgatójuk. Olyan időpontokat (színeket) kell a vizsgákhoz rendelni, hogy ütköző vizsgák ne essenek azonos időpontra.
- **Frekvenciakiosztás:** a rádióadók vagy mobil adótornyok csúcsok; ha két adó közel van egymáshoz (interferálhatnak), élt húzunk közéjük. Az azonos frekvenciák a színek.
- **Regiszterallokáció a fordítóprogramokban:** a programban szereplő változók közül melyek férnek el a processzor korlátozott számú hardver-regiszterében úgy, hogy az egyszerre élő változók ne ütközzenek.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  edge/.style={draw=black!75, thick},
  c1/.style={rectangle, draw=red!75!black, fill=red!15, thick, inner sep=4pt, font=\footnotesize},
  c2/.style={rectangle, draw=blue!70!black, fill=blue!15, thick, dashed, inner sep=4pt, font=\footnotesize},
  c3/.style={rectangle, draw=black, fill=white, very thick, inner sep=4pt, font=\footnotesize}
]
  \node[c1] (an) at (-2.4, 0.9) {Analízis};
  \node[c1] (ko) at (2.4, 0.9) {Kombinatorika};
  \node[c2] (al) at (-2.4, -0.9) {Algebra};
  \node[c2] (pr) at (0, 1.8) {Programozás};
  \node[c3] (ge) at (0.4, -0.9) {Geometria};
  \foreach \p/\q in {an/al, an/ge, al/ge, ge/ko, ko/pr, an/pr} { \draw[edge] (\p) -- (\q); }
  \node[align=center] at (0, -2.19) {\footnotesize Vizsgabeosztás: az éllel összekötött kurzusoknak van közös hallgatójuk. \\ \footnotesize Három időpont elég: kedd (piros), szerda (kék), péntek (színezetlen).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Első témakörünk a **csúcsok színezése**.

> **Definíció (jó csúcsszínezés).** Egy $G = (V, E)$ gráf $k$ színnel való **jó csúcsszínezése** (vagy reguláris csúcsszínezése) egy olyan
> $$c: V \to \{1, 2, \dots, k\}$$
> leképezés, amelyre bármely $uv \in E$ él esetén
> $$c(u) \ne c(v).$$
> Más szavakkal: semelyik két szomszédos (éllel összekötött) csúcs nem kaphatja ugyanazt a színt.

A természetes kérdés: *hány színre van minimálisan szükségünk egy adott gráf jó kiszínezéséhez?*

> **Definíció (kromatikus szám).** A legkisebb olyan $k$ pozitív egész számot, amelyre a $G$ gráfnak létezik $k$ színnel való jó csúcsszínezése, a $G$ gráf **kromatikus számának** nevezzük, és $\chi(G)$-vel jelöljük (a görög khí betűvel: $\chi$). Ha $\chi(G) \le k$, akkor azt mondjuk, hogy a gráf **$k$-színezhető**.

### Mekkora lehet a kromatikus szám?

Bármely $n$ csúcsú egyszerű gráfra nyilvánvalóan teljesül:
$$1 \le \chi(G) \le n.$$

Nézzük meg a két szélsőértéket:

- **Alsó szélsőérték:** $\chi(G) = 1$ pontosan akkor áll fenn, ha a gráfnak **egyetlen éle sincs** (üres gráf, $E = \emptyset$). Ha ugyanis akár egyetlen $uv$ él is létezik, akkor $u$ és $v$ nem kaphat azonos színt, így legalább $2$ színre van szükség.
- **Felső szélsőérték:** $\chi(G) = n$ pontosan akkor áll fenn, ha $G = K_n$, az $n$ csúcsú **teljes gráf**. A teljes gráfban ugyanis bármely két csúcs össze van kötve, így semelyik kettő nem kaphat azonos színt: mind az $n$ csúcsnak külön színt kell kapnia.

Mi történik, ha egy teljes gráfból elhagyunk egy élt?
Tekintsük például az $5$ csúcsú teljes gráfot, a $K_5$-öt: $n = 5$, és $e = \binom{5}{2} = 10$ éle van. Mint láttuk, $\chi(K_5) = 5$.
Ha elhagyunk belőle egyetlen élt, mondjuk az $uv$ élt: az $u$ és $v$ csúcs között már nem fut él, így ők ketten megkaphatják ugyanazt a színt! A maradék három csúcs viszont továbbra is páronként össze van kötve egymással és $u$-val, $v$-vel is, így nekik három további, egymástól és az $u, v$ színétől is különböző színre van szükségük. Ezzel $K_5 - e$ már kiszínezhető $4$ színnel:
$$\chi(K_5 - e) = 4.$$
Egyetlen él elhagyása tehát $1$-gyel csökkentette a kromatikus számot.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.1,
  v/.style={circle, draw=black, fill=black!10, thick, minimum size=18pt, inner sep=0pt},
  edge/.style={draw=black!70, thick},
  missing/.style={draw=black!40, dashed, thick}
]
  \node[v] (v1) at (90:1.4) {$1$};
  \node[v] (v2) at (162:1.4) {$2$};
  \node[v] (v3) at (234:1.4) {$3$};
  \node[v] (v4) at (306:1.4) {$4$};
  \node[v] (v5) at (18:1.4) {$1$};

  \draw[missing] (v1) -- (v5);
  \draw[edge] (v1) -- (v2);
  \draw[edge] (v1) -- (v3);
  \draw[edge] (v1) -- (v4);
  \draw[edge] (v2) -- (v3);
  \draw[edge] (v2) -- (v4);
  \draw[edge] (v2) -- (v5);
  \draw[edge] (v3) -- (v4);
  \draw[edge] (v3) -- (v5);
  \draw[edge] (v4) -- (v5);

  \node[align=center] at (0, -1.85) {\footnotesize $K_5 - e$: a szaggatott él hiányzik, \\ \footnotesize így a két végpont azonos színt ($1$) kaphat; $\chi = 4$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Egy példa

Vizsgáljuk meg az alábbi példagráfot:

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.05,
  c1/.style={circle, draw=black, fill=white, thick, minimum size=18pt, inner sep=0pt},
  c2/.style={circle, draw=black, fill=black!15, thick, minimum size=18pt, inner sep=0pt},
  c3/.style={circle, draw=black, fill=black!35, thick, minimum size=18pt, inner sep=0pt},
  edge/.style={draw=black!70, thick}
]
  \node[c1] (tl) at (-1.3, 1.2) {$1$};
  \node[c3] (top) at (0.3, 1.8) {$3$};
  \node[c1] (tr) at (1.9, 1.1) {$1$};
  \node[c2] (mid) at (0.3, 0.4) {$2$};
  \node[c2] (fl) at (-2.3, 0.0) {$2$};
  \node[c1] (in) at (-1.0, -0.3) {$1$};
  \node[c1] (bl) at (-1.8, -1.3) {$1$};
  \node[c3] (bot) at (0.3, -1.2) {$3$};

  \draw[edge] (top) -- (tl);
  \draw[edge] (top) -- (mid);
  \draw[edge] (top) -- (tr);
  \draw[edge] (tr) -- (mid);
  \draw[edge] (tl) -- (mid);
  \draw[edge] (tl) -- (fl);
  \draw[edge] (fl) -- (in);
  \draw[edge] (fl) -- (bl);
  \draw[edge] (in) -- (mid);
  \draw[edge] (in) -- (bot);
  \draw[edge] (bl) -- (bot);
  \draw[edge] (mid) -- (bot);

  \node[right=0.4cm of tr] {\begin{tabular}{l}
    $\chi(G) = 3$ \\
    $\omega(G) = 3$ \\
    $\Delta(G) = 5$
  \end{tabular}};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Ebben a gráfban a csúcsokat sikerült $3$ színnel ($1, 2, 3$) jól kiszínezni: semelyik két szomszédos csúcs nem azonos színű. Mivel a gráf tartalmaz háromszöget (például a felső $3$, a középső $2$ és a jobb oldali $1$ csúcs egy $K_3$-at alkot), $2$ szín nem lehet elegendő, tehát a kromatikus szám pontosan $\chi(G) = 3$. A maximális fokszám $\Delta(G) = 5$ (a középső $2$-es színű csúcsnak $5$ szomszédja van), a legnagyobb teljes részgráf mérete pedig $\omega(G) = 3$.

---

## 34. A kromatikus szám becslései: klikkszám és mohó színezés

> **Algoritmikus példa:** [Mohó csúcsszínezés & Brooks-tétel (Lovász-sorrend)](../../algorithms/moho-szines-brooks.html)

Egy tetszőleges gráf kromatikus számának közvetlen kiszámítása nehéz feladat. Szükségünk van olyan könnyen számolható gráftulajdonságokra, amelyek alsó és felső korlátot adnak $\chi(G)$-re.

### Alsó becslés: a klikkszám

> **Definíció (klikk, klikkszám).** Egy $G$ gráf egy részgráfját **klikknek** nevezzük, ha teljes gráf. A $G$-beli legnagyobb klikk csúcsainak számát a gráf **klikkszámának** nevezzük, és $\omega(G)$-vel jelöljük (a görög ómega betűvel: $\omega$).

> **Állítás (alsó korlát a klikkszámmal).** Minden $G$ egyszerű gráfra
> $$\omega(G) \le \chi(G).$$

**Bizonyítás.** Legyen $K$ egy maximális méretű klikk $G$-ben, azaz $|V(K)| = \omega(G)$. Mivel $K$-ban bármely két csúcs össze van kötve éllel, egyetlen jó színezésben sem kaphat semelyik két csúcsa azonos színt. Így már önmagában a $K$ klikk csúcsainak kiszínezéséhez is legalább $\omega(G)$ különböző színre van szükség. Mivel a teljes gráf jó színezése a részgráfján is jó színezést ad, a teljes $G$ gráfhoz is legalább ennyi szín kell: $\chi(G) \ge \omega(G)$. $\blacksquare$

### Felső becslés: mohó színezés és a maximális fokszám

A felső becsléshez a gráf csúcsainak fokszámait hívjuk segítségül.

> **Definíció (maximális fokszám).** A $G$ gráf csúcsainak legnagyobb fokszámát $\Delta(G)$-vel (vagy röviden $\Delta$-val) jelöljük:
> $$\Delta(G) = \max_{v \in V} \deg(v).$$

> **Tétel (felső korlát a maximális fokszámmal).** Minden $G$ egyszerű gráfra
> $$\chi(G) \le \Delta(G) + 1.$$

**Bizonyítás („nem lehet elrontani” — mohó színezés).**
Vegyünk $\Delta(G) + 1$ darab színt: $\{1, 2, \dots, \Delta(G) + 1\}$.
Rendezzük a gráf csúcsait tetszőleges sorrendbe:
$$v_1, v_2, \dots, v_n.$$
Haladjunk sorra a csúcsokon ebben a rögzített sorrendben, és színezzük őket a **mohó elv** szerint: amikor a $v_i$ csúcsra kerül a sor, adjuk neki a rendelkezésre álló színek közül a **legkisebb sorszámút**, amelyet a már korábban kiszínezett szomszédai még nem használnak.

Elakadhat-e ez az eljárás?
A $v_i$ csúcsnak az egész gráfban összesen legfeljebb $\deg(v_i) \le \Delta(G)$ szomszédja van. Ennélfogva a korábban már kiszínezett szomszédainak száma sem lehet több $\Delta(G)$-nél. Ezek a szomszédok legfeljebb $\Delta(G)$ különböző színt használhattak el.
Mivel azonban összesen $\Delta(G) + 1$ szín áll rendelkezésünkre, a szomszédok által „lefoglalt” legfeljebb $\Delta(G)$ szín elkerülése után **legalább egy szín mindig szabadon marad** a $v_i$ csúcs számára!

A mohó algoritmus tehát minden lépésben talál megengedett színt, soha nem akad el, és legfeljebb $\Delta(G) + 1$ szín felhasználásával egy jó csúcsszínezést állít elő. Ebből következik, hogy $\chi(G) \le \Delta(G) + 1$. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=black!15, thick, minimum size=18pt, inner sep=0pt},
  cur/.style={circle, draw=black, fill=white, very thick, minimum size=20pt, inner sep=0pt},
  edge/.style={draw=black!70, thick}
]
  \draw[rounded corners=15pt, fill=black!5, draw=black!30, dashed] (-3.4, -1.5) rectangle (3.4, 1.85);
  \node[cur] (v) at (0, 0.05) {$v$};
  \node[v] (u1) at (-2.2, 0.9) {$c_1$};
  \node[v] (u2) at (-1.0, 1.2) {$c_2$};
  \node[v] (u3) at (0.6, 1.2) {$c_3$};
  \node[v] (u4) at (2.2, 0.8) {$c_k$};
  \node[v] (w1) at (-2.0, -0.8) {};
  \node[v] (w2) at (1.8, -0.8) {};

  \draw[edge] (v) -- (u1);
  \draw[edge] (v) -- (u2);
  \draw[edge] (v) -- (u3);
  \draw[edge] (v) -- (u4);
  \path (u3) -- (u4) node[midway] {$\dots$};

  \node[below=0.15cm of v] {\footnotesize $k \le \deg(v) \le \Delta(G)$};
  \node at (0, 2.2) {\footnotesize már kiszínezett szomszédok ($\le \Delta(G)$ tiltott szín)};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Mikor éri el a felső korlátot a kromatikus szám?

Feltehetjük a kérdést: léteznek-e olyan gráfok, amelyekre a fenti felső korlát pontos, azaz $\chi(G) = \Delta(G) + 1$?
Az előadáson két ilyen családot azonosítottunk:

1. **Teljes gráfok ($K_n$):**
   Minden csúcs foka $n - 1$, így $\Delta(K_n) = n - 1$. Ugyanakkor minden csúcsnak külön szín kell: $\chi(K_n) = n = \Delta(K_n) + 1$.
   Például $K_3$-ra $\Delta = 2$ és $\chi = 3$.

2. **Páratlan körök ($C_{2k+1}$):**
   A kör minden csúcsának foka $2$, így $\Delta(C_{2k+1}) = 2$. Két színnel viszont nem színezhető ki: ha a kör mentén felváltva adnánk a két színt, a páratlanadik lépésben a kezdő és az utolsó csúcs azonos színű lenne, ami éllel van összekötve. Ezért szükség van egy harmadik színre is:
   $$\chi(C_{2k+1}) = 3 = \Delta(C_{2k+1}) + 1.$$
   Ezzel szemben egy páros kör ($C_{2k}$) mindig kiszínezhető $2$ színnel: $\Delta(C_{2k}) = 2$ és $\chi(C_{2k}) = 2$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.85,
  v/.style={circle, draw=black, fill=black!10, thick, minimum size=16pt, inner sep=0pt},
  edge/.style={draw=black!70, thick}
]
  % K_3
  \begin{scope}[xshift=-4.5cm]
    \node[v] (k1) at (90:1.1) {$1$};
    \node[v] (k2) at (210:1.1) {$2$};
    \node[v] (k3) at (330:1.1) {$3$};
    \draw[edge] (k1) -- (k2) -- (k3) -- (k1);
    \node at (0, -1.8) {\footnotesize\begin{tabular}{c} $K_3$ \\ $\Delta=2, \, \chi=3$ \end{tabular}};
  \end{scope}

  % C_5
  \begin{scope}[xshift=0cm]
    \node[v] (c1) at (90:1.1) {$1$};
    \node[v] (c2) at (162:1.1) {$2$};
    \node[v] (c3) at (234:1.1) {$1$};
    \node[v] (c4) at (306:1.1) {$2$};
    \node[v] (c5) at (18:1.1) {$3$};
    \draw[edge] (c1) -- (c2) -- (c3) -- (c4) -- (c5) -- (c1);
    \node at (0, -1.8) {\footnotesize\begin{tabular}{c} $C_5$ \\ $\Delta=2, \, \chi=3$ \end{tabular}};
  \end{scope}

  % C_4
  \begin{scope}[xshift=4.5cm]
    \node[v] (q1) at (45:1.1) {$1$};
    \node[v] (q2) at (135:1.1) {$2$};
    \node[v] (q3) at (225:1.1) {$1$};
    \node[v] (q4) at (315:1.1) {$2$};
    \draw[edge] (q1) -- (q2) -- (q3) -- (q4) -- (q1);
    \node at (0, -1.8) {\footnotesize\begin{tabular}{c} $C_4$ \\ $\Delta=2, \, \chi=2$ \end{tabular}};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

Meglepő és mély tény, hogy ezen a két triviális eseten kívül **nincs más kivétel**! Ezt mondja ki a gráfelmélet egyik klasszikus eredménye:

> **Tétel (Brooks-tétel, 1941).** Ha $G$ összefüggő egyszerű gráf, és $G$ nem teljes gráf ($G \ne K_n$), valamint nem páratlan kör ($G \ne C_{2k+1}$), akkor:
> $$\chi(G) \le \Delta(G).$$

::: kiegeszites
**Kiegészítés — a Brooks-tétel bizonyítása** (Mariusz Zając gondolatmenete nyomán). A mohó színezésnél a csúcsok sorrendje tetszőleges volt, és a legrosszabb esetben $\Delta + 1$ szín kellett. A bizonyítás kulcsa, hogy a sorrendet **a gráf szerkezetéhez igazítva** választjuk meg úgy, hogy egyik csúcs se lássa „maga előtt” mind a $\Delta$ szomszédját különböző színekkel kiszínezve. Legyen $\Delta = \Delta(G)$.

*A kis esetek.* Ha $\Delta \le 2$, akkor az összefüggő $G$ egy út vagy egy kör (a $2$-reguláris gráfokról a 29. szakaszban mondottak szerint). $\Delta = 0$ esetén $G = K_1$, $\Delta = 1$ esetén $G = K_2$ — mindkettő teljes gráf, ezeket kizártuk. $\Delta = 2$ esetén $G$ egy legalább $3$ csúcsú út vagy páros kör (a páratlan kört kizártuk), ezek $2 = \Delta$ színnel színezhetők. A továbbiakban $\Delta \ge 3$.

**Állítás.** *Legyen $d \ge 3$, és $G$ olyan egyszerű gráf, amelyben minden fok legfeljebb $d$, és amely nem tartalmaz $K_{d+1}$ részgráfot. Ekkor $G$ kiszínezhető $d$ színnel.*

Ebből a tétel $d = \Delta$-val következik: ha az összefüggő $G$ tartalmazna egy $K_{\Delta+1}$-et, akkor annak minden csúcsa már a $K_{\Delta+1}$-en belül elérné a $\Delta$ fokot, így nem vezetne belőle ki él, vagyis $G = K_{\Delta+1}$ volna, amit kizártunk.

*Az állítás bizonyítása.* Teljes indukció a csúcsok száma szerint; egy csúcsra nyilvánvaló. Ha $G$ nem összefüggő, a komponensei külön-külön színezhetők az indukciós feltevés szerint, tehát feltehető, hogy $G$ összefüggő. Végig a következő egyszerű **alapelvet** használjuk, amikor a csúcsokat sorban, egyenként színezzük:

*Ha egy csúcs színezésekor van még színezetlen szomszédja, vagy van két azonos színű szomszédja, akkor a szomszédai legfeljebb $d - 1$ színt foglalnak le, tehát jut neki szín a $d$ közül.*

**1. eset: van $d$-nél kisebb fokú $r$ csúcs.** Színezzük a csúcsokat egy $r$ gyökerű feszítőfa szerint, a gyökértől mért (fabeli) távolság csökkenő sorrendjében; $r$ kerül sorra utoljára. Minden $r$-től különböző csúcsnak a fabeli szülője még színezetlen, amikor sorra kerül, ezért az alapelv szerint jut neki szín. Végül $r$-nek összesen is legfeljebb $d - 1$ szomszédja van, így neki is.

**2. eset: $G$ $d$-reguláris.** Ekkor $G$ nem teljes gráf (egy $d$-reguláris teljes gráf éppen $K_{d+1}$), ezért van két nem szomszédos csúcsa. Egy ilyen csúcspár közötti legrövidebb út első három csúcsa legyen $v_1, v_2, v_3$; ekkor $v_1$ és $v_3$ nem szomszédos. Hosszabbítsuk a $v_1v_2v_3$ utat a $v_3$ felőli végén, amíg csak lehet. A kapott $v_1v_2 \dots v_r$ út már nem hosszabbítható, tehát **$v_r$ minden szomszédja az úton van**.

*(A) Az út $G$ minden csúcsát tartalmazza.* A $v_2$ csúcs foka $d \ge 3$, tehát van $v_1$-en és $v_3$-on kívül is szomszédja: egy $v_j$, ahol $j \ge 4$. Kapja $v_1$ és $v_3$ is az $1$-es színt (nem szomszédosak), majd színezzünk ebben a sorrendben:
$$v_4, v_5, \dots, v_{j-1}, \qquad v_r, v_{r-1}, \dots, v_{j+1}, v_j, \qquad v_2.$$
Az első csoportban minden csúcsnak színezetlen még az úton utána következő szomszédja, a második csoportban $v_r, \dots, v_{j+1}$ mindegyikének az úton előtte álló szomszédja, $v_j$-nek pedig a $v_2$ szomszédja. Végül $v_2$-nek van két azonos színű szomszédja, $v_1$ és $v_3$. Az alapelv szerint tehát mindegyik csúcsnak jut szín.

*(B) Az út nem tartalmazza $G$ minden csúcsát.* Legyen $v_j$ a $v_r$ legkisebb indexű szomszédja. Ekkor $C = v_jv_{j+1} \dots v_rv_j$ kör (legalább $d + 1 \ge 4$ csúcsú), és $v_r$ minden szomszédja $C$-n van. A $C$ nem tartalmaz minden csúcsot, és $G$ összefüggő, így $C$ valamelyik csúcsának van $C$-n kívüli szomszédja; $v_r$-nek viszont nincs. A körön körbehaladva ezért találunk két **szomszédos** csúcsot, $u$-t és $u'$-t úgy, hogy $u$-nak van egy $C$-n kívüli $w$ szomszédja, $u'$-nek pedig nincs $C$-n kívüli szomszédja.

A $C$ csúcsainak törlésével kapott gráf az indukciós feltevés szerint kiszínezhető $d$ színnel. Kapja $u'$ a $w$ színét: ez megengedett, mert $u'$ minden szomszédja a még színezetlen $C$-n van. Innen haladjunk végig a körön $u'$-ből az $u$-val **ellentétes** irányba, és sorban színezzük a csúcsokat; így $u$ marad utoljára. Minden $u$ előtti csúcsnak színezetlen még a körön utána következő szomszédja, $u$-nak pedig van két azonos színű szomszédja, $w$ és $u'$. Az alapelv szerint mindegyiknek jut szín. $\blacksquare$
:::

### Színosztályok és független halmazok

Hogyan „kell” elképzelni egy $\chi(G)$ kromatikus számú gráfot?
Egy jó színezésben az azonos színt kapott csúcsok között nem futhat él.

> **Definíció (független csúcshalmaz).** A $G = (V, E)$ gráf egy $U \subseteq V$ részhalmazát **független csúcshalmaznak** nevezzük, ha semelyik két eleme nincs összekötve éllel, azaz a feszített részgráfban nincsenek élek: $E(G[U]) = \emptyset$.

Ha $c: V \to \{1, 2, \dots, k\}$ egy jó színezés, akkor vezessük be az egyes színekhez tartozó csúcshalmazokat:
$$V_i = \{v \in V : c(v) = i\} \qquad (i = 1, 2, \dots, k).$$
Ekkor:

1. $V = V_1 \cup V_2 \cup \dots \cup V_k$, és az osztályok páronként diszjunktak ($V_i \cap V_j = \emptyset$).
2. Minden $V_i$ osztály **független halmaz**: az osztályon belül nem megy él!
3. **Élek kizárólag a különböző színosztályok között futhatnak.**

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  dot/.style={circle, draw=black, fill=black, inner sep=1.2pt},
  edge/.style={draw=black!70, thick}
]
  \draw[thick, fill=black!5] (-2.2, 1.2) ellipse (1.2cm and 0.8cm);
  \node at (-2.2, 2.2) {\textbf{1. színosztály} ($V_1$)};
  \node[dot] (a1) at (-2.6, 1.4) {};
  \node[dot] (a2) at (-1.8, 1.5) {};
  \node[dot] (a3) at (-2.2, 0.9) {};

  \draw[thick, fill=black!5] (2.2, 1.2) ellipse (1.2cm and 0.8cm);
  \node at (2.2, 2.2) {\textbf{2. színosztály} ($V_2$)};
  \node[dot] (b1) at (1.8, 1.4) {};
  \node[dot] (b2) at (2.6, 1.5) {};
  \node[dot] (b3) at (2.2, 0.9) {};

  \draw[thick, fill=black!5] (0, -1.4) ellipse (1.2cm and 0.8cm);
  \node at (0, -2.4) {\textbf{3. színosztály} ($V_3$)};
  \node[dot] (c1) at (-0.4, -1.2) {};
  \node[dot] (c2) at (0.4, -1.2) {};
  \node[dot] (c3) at (0, -1.6) {};

  \draw[edge] (a2) -- (b1);
  \draw[edge] (a3) -- (b1);
  \draw[edge] (a3) -- (c1);
  \draw[edge] (b3) -- (c2);
  \draw[edge] (b3) -- (c3);

  \node at (0, 0.2) {\footnotesize élek csak az osztályok \emph{között} futnak};
\end{tikzpicture}
\end{adjustbox}
\end{center}

A gráf $k$ színnel való jó színezése tehát **teljesen ekvivalens azzal**, hogy a csúcshalmazát $k$ darab diszjunkt független halmaz uniójára bontjuk szét.

---

## 35. Páros gráfok és a 2-színezhetőség

> **Algoritmikus példa:** [Páros gráfok BFS-rétegezése & páratlan kör](../../algorithms/paros-graf-bfs.html)

A színezések legegyszerűbb nemtriviális esete a $2$ színnel való színezhetőség: mikor elég $2$ szín egy gráf kiszínezéséhez?

- Ha $\chi(G) = 1$, a gráfnak egyáltalán nincs éle.
- Ha $\chi(G) = 2$, a csúcsok két független halmazba ($A$ és $B$) oszthatók: $V = A \cup B$, és minden él egy $A$-beli és egy $B$-beli csúcs között fut.

Az ilyen gráfokat már korábban elneveztük:

> **Definíció (páros gráf).** Egy $G = (V, E)$ gráfot **páros gráfnak** (vagy kétosztályú gráfnak, idegen szóval *bipartite graph*) nevezünk, ha a csúcshalmaza felosztható két diszjunkt részre: $V = A \cup B$ ($A \cap B = \emptyset$), úgy, hogy minden $e \in E$ él egyik végpontja $A$-ban, másik végpontja $B$-ben van.

A fenti ekvivalencia alapján:
> Egy éllel rendelkező gráf pontosan akkor páros, ha $\chi(G) = 2$ (általában: $\chi(G) \le 2$).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vb/.style={circle, draw=blue!70!black, fill=blue!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  set/.style={draw=black!45, dashed, rounded corners=6pt}
]
  \draw[set] (-2.6, 0.55) rectangle (2.6, 1.45);
  \draw[set] (-2.6, -1.45) rectangle (2.6, -0.55);
  \node[vr] (a1) at (-1.8, 1) {$1$};
  \node[vr] (a2) at (-0.6, 1) {$1$};
  \node[vr] (a3) at (0.6, 1) {$1$};
  \node[vr] (a4) at (1.8, 1) {$1$};
  \node[vb] (b1) at (-1.2, -1) {$2$};
  \node[vb] (b2) at (0, -1) {$2$};
  \node[vb] (b3) at (1.2, -1) {$2$};
  \foreach \p/\q in {a1/b1, a1/b2, a2/b1, a2/b3, a3/b2, a4/b3, a4/b2} { \draw[edge] (\p) -- (\q); }
  \node at (3, 1) {\footnotesize $A$};
  \node at (3, -1) {\footnotesize $B$};
  \node[align=center] at (0, -1.95) {\footnotesize Páros gráf: minden él $A$ és $B$ között fut, így két szín elég.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Milyen belső szerkezeti tulajdonság dönti el, hogy egy gráf páros-e? Ezt mondja ki a páros gráfok alaptétele:

> **Tétel (a páros gráfok karakterizációja).** Egy $G$ gráf pontosan akkor páros (azaz $\chi(G) \le 2$), ha **minden köre páros hosszúságú** (vagyis $G$-ben nincs páratlan kör).

### A tétel bizonyítása

A tétel kétirányú állítás, mindkét irányt külön kell belátnunk.

**1. Irány ($\implies$): ha a gráf páros, minden köre páros hosszúságú.**
Tegyük fel, hogy $G$ páros, azaz csúcsai $2$ színnel (mondjuk $A$ és $B$ színekkel) jól színezhetők.
Tekintsünk egy tetszőleges $C = (v_1, v_2, \dots, v_k, v_1)$ kört a gráfban.
A kör élei mentén lépkedve a csúcsok színe minden lépésben váltakozik:
$$v_1 \in A \implies v_2 \in B \implies v_3 \in A \implies v_4 \in B \implies \dots$$
Ahhoz, hogy a zárt kör végén visszatérjünk a kiindulási $v_1 \in A$ csúcsba, szükségképpen **páros sok lépést** kellett megtennünk. Ha ugyanis $k$ páratlan lenne, akkor $v_k \in A$ lenne, ám $v_k$ össze van kötve $v_1$-gyel, ami azt jelentené, hogy két szomszédos csúcs azonos osztályba ($A$-ba) esik, ellentmondásban azzal, hogy $G$ páros.
A kör hossza tehát szükségképpen páros.

**2. Irány ($\impliedby$): ha a gráfban nincs páratlan kör, akkor páros.**
A bizonyítást az előadáson ismertetett konstruktív módszerrel végezzük.
Mivel a különböző összefüggőségi komponensek között nem fut él, elég a tételt **összefüggő gráfokra** bizonyítani (nem összefüggő esetben komponensenként végezzük el az eljárást).

Tegyük fel tehát, hogy $G$ összefüggő, és nem tartalmaz páratlan kört.
Válasszunk ki egy tetszőleges $v_0 \in V$ csúcsot kezdőpontnak (gyökérnek).
Minden $u \in V$ csúcs esetén jelölje $d(v_0, u)$ a $v_0$ és $u$ közötti **legrövidebb út hosszát** (távolságát). Mivel a gráf összefüggő, ez a távolság minden csúcsra egy jól definiált egész szám.

Osszuk a csúcsokat két osztályba a $v_0$-tól mért távolságuk **paritása** szerint:
$$A = \{u \in V : d(v_0, u) \text{ páros}\}, \qquad B = \{u \in V : d(v_0, u) \text{ páratlan}\}.$$
Maga a gyökér $d(v_0, v_0) = 0$ miatt $A$-ba kerül.
Nyilvánvalóan $V = A \cup B$ és $A \cap B = \emptyset$, hiszen minden távolság vagy páros, vagy páratlan, de nem lehet egyszerre mindkettő (*„egyik sem kerül bele mindkettő kategóriába”*).

Azt kell belátnunk, hogy **sem $A$-n belül, sem $B$-n belül nem fut él**.
Tegyük fel indirekt, hogy mégis van egy ilyen él!
Tegyük fel, hogy két azonos osztálybeli csúcs van összekötve: létezik egy $e = uv$ él, mondjuk ahol $u, v \in B$ páratlan távolságú csúcsok (az alábbi ábrának megfelelően; az $u, v \in A$ eset teljesen azonos módon tárgyalható).
Mivel $u, v \in B$, mindkét távolság páratlan: $d(v_0, u) = 2k + 1$ és $d(v_0, v) = 2m + 1$. Mivel $u$ és $v$ szomszédosak, távolságaik legfeljebb $1$-gyel térhetnek el egymástól, az azonos paritás miatt pedig szükségképpen $d(v_0, u) = d(v_0, v)$.

Vegyünk egy $P_u$ legrövidebb utat $v_0$-ból $u$-ba, és egy $P_v$ legrövidebb utat $v_0$-ból $v$-be.
Jelölje $w$ a két út **utolsó közös csúcsát** (amely után a két út a végpontokig már nem találkozik; legrosszabb esetben $w = v_0$). Vegyük észre, hogy $w \neq u$ és $w \neq v$, hiszen $d(v_0, u) = d(v_0, v)$ miatt egyik végpont sem előzheti meg a másikat egy legrövidebb úton.
Mivel $P_u$ és $P_v$ legrövidebb utak, a $v_0$-tól $w$-ig tartó részútjuk is legrövidebb út, így $d(v_0, w)$ egyértelmű.

A $w$-ből $u$-ba vezető $P_u$-beli részút, valamint a $w$-ből $v$-be vezető $P_v$-beli részút a $w$ csúcson kívül már diszjunktak (nincs további közös pontjuk), hosszaik pedig:
$$\ell(w \to u) = d(v_0, u) - d(v_0, w), \qquad \ell(w \to v) = d(v_0, v) - d(v_0, w).$$

Fűzzük össze a $w \to u$ utat, az $uv$ élt, és a $v \to w$ utat visszafelé: ez egy egyszerű kört alkot $G$-ben!
Számoljuk ki ennek a körnek a hosszát:
$$\ell(\text{kör}) = \big(d(v_0, u) - d(v_0, w)\big) + \big(d(v_0, v) - d(v_0, w)\big) + 1.$$
Mivel $d(v_0, u)$ és $d(v_0, v)$ paritása megegyezik (mindkettő páratlan, illetve az $A$-beli esetben mindkettő páros), a belőlük levont azonos $d(v_0, w)$ után a két különbség paritása is megegyezik!
Két azonos paritású egész szám összege viszont **mindig páros**:
$$\big(d(v_0, u) - d(v_0, w)\big) + \big(d(v_0, v) - d(v_0, w)\big) \equiv 0 \pmod 2.$$
Ehhez hozzáadva az $uv$ élnek megfelelő $+1$-et, a kör teljes hossza:
$$\ell(\text{kör}) \equiv 0 + 1 = 1 \pmod 2,$$
vagyis a kör **PÁRATLAN HOSSZÚSÁGÚ**!

Ez azonban éles ellentmondás, hiszen feltettük, hogy a gráfban nincs egyetlen páratlan kör sem!
Az indirekt feltevésünk tehát hamis volt: nem létezhet olyan él, amelynek mindkét végpontja $B$-ben van (és hasonlóan nem létezhet olyan él sem, amelynek mindkét végpontja $A$-ban van).
Minden él tehát szükségképpen egy $A$-beli és egy $B$-beli csúcsot köt össze, így $G$ valóban páros gráf, és $\chi(G) \le 2$. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt},
  sq/.style={rectangle, draw=black, fill=black!15, thick, minimum size=15pt, inner sep=0pt},
  tree/.style={draw=black!80, thick},
  bad/.style={draw=black, very thick, dashed}
]
  % Layer 0
  \node[v] (v0) at (0, 2.5) {$v_0$};
  \node[anchor=east] at (-3.7, 2.5) {\footnotesize $d=0$ ($A$, páros)};

  % Layer 1
  \node[sq] (u1) at (-2, 1.2) {$u_1$};
  \node[sq] (u2) at (0, 1.2) {$u_2$};
  \node[sq] (u3) at (2, 1.2) {$u_3$};
  \node[anchor=east] at (-3.7, 1.2) {\footnotesize $d=1$ ($B$, páratlan)};

  % Layer 2
  \node[v] (w1) at (-2.5, -0.2) {$w$};
  \node[v] (x) at (0, -0.2) {};
  \node[v] (y) at (2, -0.2) {};
  \node[anchor=east] at (-3.7, -0.2) {\footnotesize $d=2$ ($A$, páros)};

  % Layer 3
  \node[sq] (u) at (-3.2, -1.5) {$u$};
  \node[sq] (v) at (-1.8, -1.5) {$v$};
  \node[sq] (z) at (1, -1.5) {};
  \node[anchor=east] at (-3.7, -1.5) {\footnotesize $d=3$ ($B$, páratlan)};

  \draw[tree] (v0) -- (u1);
  \draw[tree] (v0) -- (u2);
  \draw[tree] (v0) -- (u3);
  \draw[tree] (u1) -- (w1);
  \draw[tree] (u2) -- (x);
  \draw[tree] (u3) -- (y);
  \draw[tree] (w1) -- (u);
  \draw[tree] (w1) -- (v);
  \draw[tree] (x) -- (z);

  % Dashed edge within layer 3
  \draw[bad] (u) -- (v);
  \node[align=center] at (-0.6, -2.35) {\footnotesize $uv$ él azonos osztályban: páratlan kör keletkezik! ($w \to u \to v \to w$)};
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Következmény (a fák páros gráfok).** Minden fa páros gráf.
> Mivel a fa körmentes gráf, egyetlen kört sem tartalmaz — így speciálisan $0$ darab páratlan köre van. A tétel értelmében tehát minden fa $2$-színezhető.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vb/.style={circle, draw=blue!70!black, fill=blue!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick}
]
  \node[vr] (r) at (0, 1.6) {$1$};
  \node[vr] (c) at (-1.8, -0.4) {$1$};
  \node[vr] (d) at (-0.6, -0.4) {$1$};
  \node[vr] (e) at (1.2, -0.4) {$1$};
  \node[vb] (a) at (-1.2, 0.6) {$2$};
  \node[vb] (b) at (1.2, 0.6) {$2$};
  \node[vb] (f) at (0, 0.6) {$2$};
  \node[vb] (g) at (0.6, -1.4) {$2$};
  \node[vb] (h) at (1.8, -1.4) {$2$};
  \foreach \p/\q in {r/a, r/f, r/b, a/c, a/d, b/e, e/g, e/h} { \draw[edge] (\p) -- (\q); }
  \node[align=center] at (0, -2.1) {\footnotesize Egy fa $2$-színezése: a gyökértől szintenként váltjuk a színt.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

## 36. Számítási bonyolultság és élszínezés

### Emlékeztető és a becslések pontossága

A korábbiakban megállapítottuk a kromatikus szám alapvető korlátait:
$$\omega(G) \le \chi(G) \le \Delta(G) + 1.$$
A bal oldalon a klikkszám áll, a jobb oldalon a mohó színezéssel kapott felső korlát.

Ahogyan Sziklai Péter az előadáson hangsúlyozta: *„Ez a becslés marha rossz: ez a három szám tud nagyon messze lenni egymástól!”*
Vajon garantálja-e egy kis klikkszám, hogy a kromatikus szám is kicsi? A válasz meglepő módon: **nem**. Jan Mycielski 1955-ben konstruált olyan háromszögmentes gráfokat (amelyekben $\omega(G) = 2$), amelyek kromatikus száma tetszőlegesen nagy lehet! A klikkszám és a kromatikus szám között tehát szakadék tátonghat.

::: kiegeszites
**Kiegészítés — Mycielski konstrukciója.** Legyen $G$ egy háromszögmentes gráf a $v_1, \dots, v_n$ csúcsokon, $\chi(G) = k$. Készítsük el az $M(G)$ gráfot: a $v_i$ csúcsok mellé vegyünk fel minden $v_i$-hez egy $u_i$ „árnyékcsúcsot”, és még egy $w$ csúcsot. Az élek:

- $G$ összes éle;
- ha $v_iv_j \in E(G)$, akkor $u_iv_j$ és $u_jv_i$ is él (az árnyék ugyanazokkal a $v$-kkel szomszédos, mint az eredeti);
- $w$ össze van kötve az összes $u_i$-vel.

*$M(G)$ háromszögmentes.* Az $u_i$ csúcsok egymással nem szomszédosak, és $w$-nek csak $u$-szomszédai vannak, így $w$ nincs háromszögben. Egy háromszög tehát legfeljebb egy $u$-csúcsot tartalmaz; ha egyet sem, $G$-beli háromszög volna. Ha pontosan egyet, az $u_iv_jv_l$ alakú, ahol $v_jv_l \in E(G)$ és $v_iv_j, v_iv_l \in E(G)$ — de akkor $v_iv_jv_l$ háromszög volna $G$-ben. Ellentmondás.

*$\chi(M(G)) = k + 1$.* Felső becslés: $G$ egy jó $k$-színezését terjesszük ki úgy, hogy $u_i$ megkapja $v_i$ színét (ez jó, mert $u_i$ szomszédai $v_i$ szomszédai közül kerülnek ki), $w$ pedig egy új, $(k+1)$-edik színt. Alsó becslés: tegyük fel, hogy $M(G)$-nek van jó színezése $k$ színnel, és $w$ színe a $k$-adik szín. Ekkor egyik $u_i$ sem $k$-adik színű. Színezzük át $G$ minden olyan $v_i$ csúcsát, amely $k$-adik színű, az $u_i$ színére. Ez $G$ jó színezése $k - 1$ színnel: egy átszínezett $v_i$ és egy szomszédja, $v_j$ nem lehet azonos színű, mert ha $v_j$-t nem színeztük át, akkor $v_j$ az $u_i$-nek is szomszédja; ha pedig $v_j$-t is átszíneztük, akkor $v_i$ és $v_j$ eredetileg is azonos ($k$-adik) színű szomszédok lettek volna. Ez ellentmond $\chi(G) = k$-nak.

A $K_2$-ből indulva $M(K_2)$ az ötszög ($C_5$, $\chi = 3$), $M(C_5)$ a $11$ csúcsú Grötzsch-gráf ($\chi = 4$), és így tovább: minden $k$-ra van $\chi = k$ kromatikus számú háromszögmentes gráf, miközben $\omega = 2$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vg/.style={circle, draw=black, fill=black!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed}
]
  \begin{scope}[xshift=-3.2cm]
    \node[v] (v1) at (-0.8, -1.2) {$v_1$};
    \node[v] (v2) at (0.8, -1.2) {$v_2$};
    \node[vg] (u1) at (1.3, 0.3) {$u_1$};
    \node[vg] (u2) at (-1.3, 0.3) {$u_2$};
    \node[vr] (w) at (0, 1.4) {$w$};
    \draw[edge] (v1) -- (v2);
    \foreach \p/\q in {u1/v2, u2/v1} { \draw[ke] (\p) -- (\q); }
    \foreach \p/\q in {w/u1, w/u2} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -2.2) {\footnotesize $M(K_2) = C_5$};
  \end{scope}
  \begin{scope}[xshift=2.2cm]
    \node[v] (v1) at (0, 2) {$v_1$};
    \node[v] (v2) at (1.9, 0.62) {$v_2$};
    \node[v] (v3) at (1.18, -1.62) {$v_3$};
    \node[v] (v4) at (-1.18, -1.62) {$v_4$};
    \node[v] (v5) at (-1.9, 0.62) {$v_5$};
    \node[vg] (u1) at (0, 1.05) {$u_1$};
    \node[vg] (u2) at (1, 0.32) {$u_2$};
    \node[vg] (u3) at (0.62, -0.85) {$u_3$};
    \node[vg] (u4) at (-0.62, -0.85) {$u_4$};
    \node[vg] (u5) at (-1, 0.32) {$u_5$};
    \node[vr] (w) at (0, 0) {$w$};
    \foreach \p/\q in {v1/v2, v2/v3, v3/v4, v4/v5, v5/v1} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {u1/v2, u1/v5, u2/v3, u2/v1, u3/v4, u3/v2, u4/v5, u4/v3, u5/v1, u5/v4} { \draw[ke] (\p) -- (\q); }
    \foreach \p/\q in {w/u1, w/u2, w/u3, w/u4, w/u5} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -2.49) {\footnotesize $M(C_5)$: a Grötzsch-gráf \\ \footnotesize ($11$ csúcs, $5 + 10 + 5 = 20$ él)};
  \end{scope}
  \node[align=center] at (0, -3.4) {\footnotesize Fekete: $G$ élei; kék szaggatott: az árnyékok ($u_i$) élei; piros: $w$ élei.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

### Számítási bonyolultság: mi könnyű és mi nehéz?

Gyakorlati szempontból döntő kérdés, hogy algoritmikusan mennyire nehéz eldönteni egy gráf színezhetőségét:

- **$\chi(G) \le 2$ eldöntése: nagyon könnyű.** A 35. szakaszban látott legrövidebb utak paritásán alapuló szélességi keresés (BFS) a gráf éleinek és csúcsainak számával arányos, lineáris időben ($O(|V| + |E|)$ lépésben) vagy kiszínezi a gráfot $2$ színnel, vagy talál egy páratlan kört.
- **$\chi(G) \le 3$ eldöntése: NAGYON NEHÉZ (NP-teljes).** Richard Karp híres 1972-es eredménye szerint már annak eldöntése is NP-teljes, hogy egy tetszőleges gráf kiszínezhető-e $3$ színnel! Nincs rá ismert hatékony (polinomiális idejű) algoritmus.
- **$\chi(G)$ pontos meghatározása: NP-nehéz.** Általános gráfban a kromatikus szám kiszámítása a legnehezebb algoritmikus problémák közé tartozik.

*(Emlékeztető: „NP-teljes: egyet megoldanánk, az összeset megoldanánk.”)*

---

### 2. témakör: Élszínezés

A csúcsok színezése után felmerül a kérdés: mi történik, ha a gráf **éleit** szeretnénk kiszínezni?

> **Definíció (jó élszínezés).** Egy $G = (V, E)$ gráf egy **jó élszínezése** egy olyan
> $$c: E \to \{1, 2, \dots, k\}$$
> leképezés, amelyre bármely két szomszédos (közös csúcsban találkozó) él különböző színt kap:
> $$e_1 \cap e_2 \ne \emptyset \implies c(e_1) \ne c(e_2).$$

> **Definíció (élkromatikus szám).** A legkisebb olyan $k$ pozitív egész számot, amelyre létezik jó $k$-élszínezés, a $G$ gráf **élkromatikus számának** (vagy kromatikus indexének) nevezzük, és $\chi'(G)$-vel vagy $\chi_e(G)$-vel jelöljük.

### Mekkora lehet az élkromatikus szám?

Egy tetszőleges $v \in V$ csúcsból induló élek mindegyike találkozik $v$-ben, tehát páronként szomszédosak. Ennélfogva semelyik kettő nem kaphat azonos színt: mindegyiknek különböző színűnek kell lennie!
Ez azonnal ad egy triviális alsó korlátot:

> **Állítás (alsó korlát az élkromatikus számra).** Minden $G$ gráfra
> $$\chi'(G) \ge \Delta(G).$$

**Bizonyítás.** Válasszunk ki egy maximális fokszámú csúcsot: $\deg(v) = \Delta(G)$. A $v$-be befutó $\Delta(G)$ darab él mindegyikének páronként különböző színt kell kapnia, így a jó élszínezéshez legalább $\Delta(G)$ szín szükséges. $\blacksquare$

### Példák

1. **Egy 8 csúcsú példagráf:**
   Az alább bemutatott gráfban a maximális fokszám $\Delta = 4$. Sikerült az éleket $4$ színnel jól kiszínezni, így $\chi'(G) = 4 = \Delta(G)$.

2. **Az 5-csúcsú kör ($C_5$):**
   A kör minden csúcsának foka $2$, így $\Delta(C_5) = 2$.
   Elég-e $2$ szín az élek színezésére?
   Egy jó élszínezésben az azonos színű élek **független élhalmazt** (párosítást) alkotnak, azaz nem lehet közös csúcsuk. Egy $5$-csúcsú körben a legnagyobb független élhalmaz mérete $\lfloor 5/2 \rfloor = 2$.
   Két színnel tehát legfeljebb $2 \times 2 = 4$ élt tudnánk kiszínezni. Ám a $C_5$ körnek $5$ éle van!
   Ezért $2$ szín semmiképpen sem elegendő: szükség van egy harmadik színre is:
   $$\chi'(C_5) = 3 = \Delta(C_5) + 1.$$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.0,
  v/.style={circle, draw=black, fill=black, inner sep=1.5pt},
  edge/.style={draw=black!70, thick}
]
  \begin{scope}[xshift=-3.5cm]
    \node[v] (n1) at (-1.8, 0) {};
    \node[v] (n2) at (-1.2, 1.0) {};
    \node[v] (n3) at (-1.2, -1.0) {};
    \node[v] (n4) at (0, 1.2) {};
    \node[v] (n5) at (0, -0.8) {};
    \node[v] (n6) at (0.8, 0.4) {};
    \node[v] (n7) at (1.1, 1.4) {};
    \node[v] (n8) at (1.8, 0.4) {};

    \draw[edge] (n1) -- node[above left, inner sep=1pt]{\footnotesize $1$} (n2);
    \draw[edge] (n1) -- node[below left, inner sep=1pt]{\footnotesize $2$} (n3);
    \draw[edge] (n2) -- node[above, inner sep=1pt]{\footnotesize $4$} (n4);
    \draw[edge] (n2) -- node[right, inner sep=1pt]{\footnotesize $2$} (n5);
    \draw[edge] (n3) -- node[below, inner sep=1pt]{\footnotesize $1$} (n5);
    \draw[edge] (n4) -- node[above, inner sep=1pt]{\footnotesize $3$} (n6);
    \draw[edge] (n5) -- node[left, inner sep=1pt]{\footnotesize $4$} (n6);
    \draw[edge] (n4) -- node[above, inner sep=1pt]{\footnotesize $2$} (n7);
    \draw[edge] (n6) -- node[right, inner sep=1pt]{\footnotesize $1$} (n7);
    \draw[edge] (n6) -- node[below, inner sep=1pt]{\footnotesize $2$} (n8);

    \node at (0, -1.85) {\footnotesize\begin{tabular}{c} $\Delta(G) = 4$ \\ $\chi'(G) = 4$ \end{tabular}};
  \end{scope}

  \begin{scope}[xshift=3.5cm]
    \node[v] (c1) at (90:1.3) {};
    \node[v] (c2) at (162:1.3) {};
    \node[v] (c3) at (234:1.3) {};
    \node[v] (c4) at (306:1.3) {};
    \node[v] (c5) at (18:1.3) {};

    \draw[edge] (c1) -- node[above left, inner sep=1pt]{\footnotesize $1$} (c2);
    \draw[edge] (c2) -- node[left, inner sep=1pt]{\footnotesize $2$} (c3);
    \draw[edge] (c3) -- node[below, inner sep=1pt]{\footnotesize $1$} (c4);
    \draw[edge] (c4) -- node[right, inner sep=1pt]{\footnotesize $2$} (c5);
    \draw[edge] (c5) -- node[above right, inner sep=1pt]{\footnotesize $3$} (c1);

    \node at (0, -1.85) {\footnotesize\begin{tabular}{c} $C_5$ \\ $\Delta=2, \, \chi'=3$ \end{tabular}};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Vizing tétele: az élkromatikus szám csodája

> **Algoritmikus példa:** [Élszínezés: Vizing-tétel (Misra–Gries-legyező)](../../algorithms/vizing-elszines.html)

Vajon milyen messze eshet $\chi'(G)$ a maximális fokszámtól?
A válasz a gráfelmélet egyik legszebb és legmeglepőbb tétele:

> **Tétel (Vizing-tétel, 1964).** Minden egyszerű $G$ gráfra:
> $$\Delta(G) \le \chi'(G) \le \Delta(G) + 1.$$

Ez a tétel azt jelenti, hogy egy egyszerű gráf élkromatikus száma **mindössze kétféle értéket vehet fel**: vagy $\Delta(G)$, vagy $\Delta(G) + 1$!
Ennek megfelelően a gráfokat két osztályba soroljuk:

- **1. osztályú gráfok (Class 1):** amelyekre $\chi'(G) = \Delta(G)$. Ide tartoznak például a páros gráfok (Kőnig Dénes tétele szerint minden páros gráf 1. osztályú).
- **2. osztályú gráfok (Class 2):** amelyekre $\chi'(G) = \Delta(G) + 1$. Ide tartoznak a páratlan körök, és általában azok a gráfok, amelyekben túl sok él van ahhoz, hogy $\Delta$ darab független élhalmazba lehessen őket tömöríteni.

::: kiegeszites
**Kiegészítés — Kőnig élszínezési tétele: páros gráfra $\chi'(G) = \Delta(G)$.** Az alsó korlátot már láttuk; azt mutatjuk meg, hogy $\Delta$ szín elég. Az éleket egyenként színezzük, és azt bizonyítjuk, hogy ha egy páros gráfban egy $uv$ él kivételével minden él jól ki van színezve $\Delta$ színnel, akkor (esetleg néhány él átszínezésével) az $uv$ él is kiszínezhető.

Az $u$-nál legfeljebb $\Delta - 1$ színezett él van, így van egy $\alpha$ szín, amely **hiányzik** $u$-nál (nincs ilyen színű él $u$-nál); hasonlóan van egy $v$-nél hiányzó $\beta$ szín. Ha $\alpha$ $v$-nél is hiányzik, az $uv$ élt színezzük $\alpha$-ra. Különben $\alpha \ne \beta$, és $v$-ből indul egy $\alpha$ színű él. Tekintsük azt a $P$ utat, amely $v$-ből indul, és felváltva $\alpha$ és $\beta$ színű éleken halad, ameddig csak lehet. (Mivel minden csúcsnál legfeljebb egy $\alpha$ és egy $\beta$ színű él van, ez az út egyértelmű, és nem tér vissza önmagába: $v$-nél nincs $\beta$-él, amelyen visszaérhetne.)

*Az út nem jut el $u$-hoz.* Legyen $u \in A$, $v \in B$ a két osztály. Az út csúcsai felváltva vannak $B$-ben és $A$-ban: $v \in B$, a második csúcs $A$-ban, a harmadik $B$-ben, … — és minden $A$-beli csúcsba $\alpha$ színű élen érkezünk (a páratlanadik élek $\alpha$ színűek). Az $u$-nál viszont $\alpha$ hiányzik, így $u$-ba nem érkezhetünk.

Cseréljük fel $P$ mentén az $\alpha$ és $\beta$ színeket. A színezés jó marad: $P$ belső csúcsainál a két szín helyet cserél, a végpontjainál pedig az új szín éppen ott hiányzott (különben az út folytatódna). Most $\alpha$ hiányzik $v$-nél, és továbbra is hiányzik $u$-nál (az $u$-t nem érintettük), így az $uv$ élt $\alpha$-ra színezhetjük. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  gone/.style={draw=black!40, thick, dotted},
  num/.style={midway, fill=white, inner sep=1pt, font=\scriptsize}
]
  \begin{scope}[xshift=0cm]
    \node[v] (u) at (-2.6, 0.8) {$u$};
    \node[v] (v) at (-2.6, -0.8) {$v$};
    \node[v] (a) at (-0.9, 0.8) {$a_1$};
    \node[v] (b) at (0.8, -0.8) {$b_1$};
    \node[v] (c) at (2.5, 0.8) {$a_2$};
    \draw[gone] (u) -- node[num] {$?$} (v);
    \draw[pe] (v) -- node[num] {$\alpha$} (a);
    \draw[pe] (b) -- node[num] {$\alpha$} (c);
    \draw[ke] (a) -- node[num] {$\beta$} (b);
    \node[align=center] at (0, -1.5) {\footnotesize előtte: $u$-nál $\alpha$, $v$-nél $\beta$ hiányzik};
  \end{scope}
  \begin{scope}[xshift=0cm, yshift=-3.3cm]
    \node[v] (u) at (-2.6, 0.8) {$u$};
    \node[v] (v) at (-2.6, -0.8) {$v$};
    \node[v] (a) at (-0.9, 0.8) {$a_1$};
    \node[v] (b) at (0.8, -0.8) {$b_1$};
    \node[v] (c) at (2.5, 0.8) {$a_2$};
    \draw[pe] (u) -- node[num] {$\alpha$} (v);
    \draw[pe] (a) -- node[num] {$\alpha$} (b);
    \draw[ke] (v) -- node[num] {$\beta$} (a);
    \draw[ke] (b) -- node[num] {$\beta$} (c);
    \node[align=center] at (0, -1.5) {\footnotesize csere után: $v$-nél is $\alpha$ hiányzik, ezt kapja az $uv$ él};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

> **Megjegyzés a számítási bonyolultságról.** Bár a Vizing-tétel szerint csak két lehetséges érték van, Ian Holyer (1981) bebizonyította, hogy annak eldöntése, hogy egy adott egyszerű gráf 1. vagy 2. osztályú-e, **NP-teljes feladat**! Még 3-reguláris gráfokra is NP-teljes eldönteni, hogy $\chi' = 3$ vagy $\chi' = 4$.

::: kiegeszites
**Kiegészítés — többszörös élek és a Shannon-tétel.**
Ha a gráf nem egyszerű, hanem többszörös éleket is tartalmazhat, a Vizing-tétel ebben a formában már nem érvényes: ha két csúcs között $3$ párhuzamos él fut, akkor még $\chi' = 3 = \Delta$, de ha egy háromszög minden élét megkettőzzük, akkor $\Delta = 4$, ám mind a $6$ él páronként szomszédos, így $\chi' = 6 > \Delta + 1$. Hurokélmentes többszörös élű gráfokra Claude Shannon 1949-es tétele érvényes: $\chi'(G) \le \lfloor \frac{3}{2}\Delta(G) \rfloor$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  num/.style={midway, fill=white, inner sep=1pt, font=\scriptsize}
]
  \begin{scope}[xshift=-2.8cm]
    \node[pt] (a) at (-1.2, 0) {};
    \node[pt] (b) at (1.2, 0) {};
    \draw[pe] (a) to[bend left=40] node[num] {1} (b);
    \draw[edge] (a) -- node[num] {2} (b);
    \draw[ke] (a) to[bend right=40] node[num] {3} (b);
    \node[align=center] at (0, -1.5) {\footnotesize $\Delta = 3$, $\ \chi' = 3$};
  \end{scope}
  \begin{scope}[xshift=2.8cm]
    \node[pt] (a) at (-1.4, -0.8) {};
    \node[pt] (b) at (1.4, -0.8) {};
    \node[pt] (c) at (0, 1.4) {};
    \draw[edge] (a) to[bend left=16] node[num] {1} (b);
    \draw[edge] (a) to[bend right=16] node[num] {2} (b);
    \draw[edge] (b) to[bend left=16] node[num] {3} (c);
    \draw[edge] (b) to[bend right=16] node[num] {4} (c);
    \draw[edge] (c) to[bend left=16] node[num] {5} (a);
    \draw[edge] (c) to[bend right=16] node[num] {6} (a);
    \node[align=center] at (0, -1.5) {\footnotesize $\Delta = 4$, $\ \chi' = 6$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

::: kiegeszites
**Kiegészítés — a Vizing-tétel bizonyítása** (Misra és Gries változata). Legyen $k = \Delta + 1$, és színezzük az éleket egyenként $k$ színnel. Elég megmutatni: ha egy $uv$ él kivételével minden él jól ki van színezve, akkor néhány él átszínezésével $uv$ is kiszínezhető. Mivel minden csúcs foka legfeljebb $\Delta < k$, **minden csúcsnál hiányzik legalább egy szín** (van olyan szín, amilyen színű él nem indul belőle).

*Legyező.* Az $u$ csúcs különböző szomszédainak egy $y_0 = v, y_1, \dots, y_\ell$ sorozatát **legyezőnek** nevezzük, ha minden $1 \le i \le \ell$-re az $uy_i$ él színe hiányzik $y_{i-1}$-nél. Vegyünk egy olyan legyezőt, amely nem hosszabbítható meg.

*Forgatás.* Ha egy $y_0, \dots, y_j$ legyező végén, $y_j$-nél, és $u$-nál is hiányzik ugyanaz a $d$ szín, akkor a legyezőt „elforgathatjuk”: minden $1 \le i \le j$-re az $uy_{i-1}$ él megkapja az $uy_i$ régi színét, az $uy_j$ él pedig a $d$ színt. A színezés jó marad: $y_{i-1}$-nél az új szín a legyező definíciója szerint hiányzott; $u$-nál a színek halmaza csak a $d$-vel bővült, ami ott hiányzott; $y_j$-nél $d$ hiányzott. Így az $uv = uy_0$ él is színt kapott.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  gone/.style={draw=black!40, thick, dotted},
  num/.style={midway, fill=white, inner sep=1pt, font=\scriptsize}
]
  \begin{scope}[xshift=-3.2cm]
    \node[v] (u) at (0, -1.3) {$u$};
    \node[v] (y0) at (-2.4, 0.6) {$y_0$};
    \node[v] (y1) at (-0.8, 1.1) {$y_1$};
    \node[v] (y2) at (0.8, 1.1) {$y_2$};
    \node[v] (y3) at (2.4, 0.6) {$y_3$};
    \draw[gone] (u) -- node[num] {$?$} (y0);
    \draw[edge] (u) -- node[num] {$1$} (y1);
    \draw[edge] (u) -- node[num] {$2$} (y2);
    \draw[edge] (u) -- node[num] {$3$} (y3);
    \node at (-2.4, 1.1) {\scriptsize nincs $1$};
    \node at (-0.8, 1.6) {\scriptsize nincs $2$};
    \node at (0.8, 1.6) {\scriptsize nincs $3$};
    \node at (2.4, 1.1) {\scriptsize nincs $d$};
    \node[align=center] at (0, -2.19) {\footnotesize a legyező: az $uy_i$ él színe \\ \footnotesize hiányzik $y_{i-1}$-nél};
  \end{scope}
  \begin{scope}[xshift=3.2cm]
    \node[v] (u) at (0, -1.3) {$u$};
    \node[v] (y0) at (-2.4, 0.6) {$y_0$};
    \node[v] (y1) at (-0.8, 1.1) {$y_1$};
    \node[v] (y2) at (0.8, 1.1) {$y_2$};
    \node[v] (y3) at (2.4, 0.6) {$y_3$};
    \draw[pe] (u) -- node[num] {$1$} (y0);
    \draw[pe] (u) -- node[num] {$2$} (y1);
    \draw[pe] (u) -- node[num] {$3$} (y2);
    \draw[pe] (u) -- node[num] {$d$} (y3);
    \node[align=center] at (0, -2.19) {\footnotesize forgatás után: minden szín \\ \footnotesize egy hellyel balra lépett};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

*A forgatás előkészítése.* Legyen $c$ egy $u$-nál, $d$ egy $y_\ell$-nél hiányzó szín. Ha $d$ $u$-nál is hiányzik, forgassuk el a teljes legyezőt. Különben van egy $d$ színű $uz$ él. Ha $z$ nem volna a legyezőben, $y_{\ell+1} = z$-vel meghosszabbíthatnánk — tehát $z = y_j$ valamilyen $1 \le j < \ell$-re (ha $j = \ell$ volna, a $d$ nem hiányozna $y_\ell$-nél), és $d$ hiányzik $y_{j-1}$-nél.

A $c$ és $d$ színű élek gráfjában minden csúcs foka legfeljebb $2$, így komponensei utak és körök. Legyen $P$ az $u$-t tartalmazó komponens: mivel $c$ hiányzik $u$-nál, ez egy út, amely $u$-ból az $uy_j$ éllel indul. Cseréljük fel $P$-n a $c$ és $d$ színeket; a színezés jó marad, és ezután $d$ hiányzik $u$-nál. A legyező többi éle ($uy_i$, $i \ne j$) színe nem $c$ (az hiányzik $u$-nál) és nem $d$ (az csak $uy_j$-é volt), és a csere nem változtat azon, hogy egy $c$-től és $d$-től különböző szín hiányzik-e egy csúcsnál. Két eset van.

- *$y_{j-1}$ nincs rajta $P$-n.* Ekkor $y_{j-1}$-nél továbbra is hiányzik $d$, és az $y_0, \dots, y_{j-1}$ legyező érintetlen maradt. Forgassuk el ezt a legyezőt $d$-vel.
- *$y_{j-1}$ rajta van $P$-n.* Mivel $y_{j-1}$-nél hiányzik $d$, ő $P$ végpontja, és $P$ utolsó éle nála $c$ színű volt; a csere után $c$ hiányzik $y_{j-1}$-nél, tehát az $uy_j$ él új színe, $c$, megfelel a legyező feltételének. Az $y_\ell$ nincs $P$-n: ő is egy $c$–$d$ út végpontja (nála $d$ hiányzik), $P$ két végpontja pedig $u$ és $y_{j-1} \ne y_\ell$. Így $d$ továbbra is hiányzik $y_\ell$-nél, és a teljes $y_0, \dots, y_\ell$ legyező forgatható $d$-vel.

Mindkét esetben az $uv$ él színt kapott, és $k = \Delta + 1$ színnél többet nem használtunk. $\blacksquare$

Az egyszerűség lényeges: a legyező csúcsai az $u$ **különböző** szomszédai, és egy $uy_i$ élhez egyértelműen tartozik a végpontja — többszörös éleknél ez nem igaz, és ott a korlát valóban nem érvényes.
:::

---

### 3. témakör: Tartományok színezése

A harmadik természetes kérdés: mi a helyzet a síkbeli térképek, tartományok színezésével?
Ezt a témát egyelőre elhalasztjuk: ahhoz, hogy a tartományok színezéséről beszélni tudjunk, először pontosan meg kell értenünk a **síkbarajzolható gráfok** szerkezetét! A kérdésre a 43–44. szakaszban térünk vissza.

---

## 37. Síkbarajzolható gráfok és tartományaik

A gyakorlatban — például nyomtatott áramköri lapok (PCB) tervezésénél vagy integrált áramkörök huzalozásánál — alapvető követelmény, hogy a vezetőpályák ne keresztezzék egymást a hordozó felületén, mert az rövidzárlatot okozna. Hasonló kérdés merül fel metróhálózatok, vasúti sínek vagy síkbeli térképek ábrázolásakor.

Mikor rajzolható le egy gráf a síkba úgy, hogy az élei ne keresztezzék egymást?

> **Definíció (síkbarajzolható gráf, síkgráf).**
> - Egy $G = (V, E)$ gráf **síkbarajzolható** (vagy planáris), ha lerajzolható a síkba úgy, hogy:
>   1. a csúcsai a sík diszjunkt pontjainak felelnek meg;
>   2. az élei a megfelelő csúcspárokat összekötő folytonos, önmagukat nem metsző síkgörbék (**Jordan-ívek**);
>   3. két különböző él nem metszi egymást, és egyetlen közös pontjuk legfeljebb a közös végpontjuk lehet.
> - Egy ilyen konkrét síkbeli lerajzolást a gráf **síkba ágyazásának** vagy **síkgráfnak** nevezünk.

*A különbség:* a síkbarajzolhatóság a gráf elvont tulajdonsága (lerajzolható-e), míg a síkgráf maga a síkba már lerajzolt alakzat.

### Példa: a $K_4$ síkbarajzolható!

Tekintsük a $4$ csúcsú teljes gráfot, a $K_4$-et.
Ha egy négyzet négy sarkaként rajzoljuk le és behúzzuk az oldalait meg a két átlóját, akkor a két átló a négyzet közepén metszi egymást. Ez a rajz nem síkbeli.
Azonban ez nem a gráf hibája, hanem a lerajzolásé! $K_4$ ugyanis **síkbarajzolható**:

- Az egyik átlót megrajzolhatjuk úgy, hogy a négyzetet kívülről megkerülje;
- vagy lerajzolhatunk egy háromszöget, és a negyedik csúcsot a háromszög belsejébe helyezve összeköthetjük a három sarokcsúccsal.
Mindkét esetben metszésmentes síkrajzot kapunk.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  v/.style={circle, draw=black, fill=black, inner sep=1.8pt},
  edge/.style={draw=black!70, thick}
]
  % Crossing K_4
  \begin{scope}[xshift=-5.0cm]
    \node[v] (a1) at (-0.8, 0.8) {};
    \node[v] (a2) at (0.8, 0.8) {};
    \node[v] (a3) at (0.8, -0.8) {};
    \node[v] (a4) at (-0.8, -0.8) {};
    \draw[edge] (a1) -- (a2) -- (a3) -- (a4) -- (a1);
    \draw[edge] (a1) -- (a3);
    \draw[edge] (a2) -- (a4);
    \node at (0, -1.85) {\footnotesize Rossz rajz (metszés)};
  \end{scope}

  % Curved K_4
  \begin{scope}[xshift=-1.5cm]
    \node[v] (b1) at (-0.8, 0.8) {};
    \node[v] (b2) at (0.8, 0.8) {};
    \node[v] (b3) at (0.8, -0.8) {};
    \node[v] (b4) at (-0.8, -0.8) {};
    \draw[edge] (b1) -- (b2) -- (b3) -- (b4) -- (b1);
    \draw[edge] (b2) -- (b4);
    \draw[edge] (b1) .. controls (-2.3, -1.3) and (-0.8, -2.0) .. (b3);
    \node at (0, -1.85) {\footnotesize Jó síkrajz (ív)};
  \end{scope}

  % Triangle with center
  \begin{scope}[xshift=2.2cm]
    \node[v] (c1) at (90:1.1) {};
    \node[v] (c2) at (210:1.1) {};
    \node[v] (c3) at (330:1.1) {};
    \node[v] (c4) at (0, 0) {};
    \draw[edge] (c1) -- (c2) -- (c3) -- (c1);
    \draw[edge] (c1) -- (c4);
    \draw[edge] (c2) -- (c4);
    \draw[edge] (c3) -- (c4);
    \node at (0, -1.85) {\footnotesize Jó síkrajz (belső csúcs)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Tartományok (lapok)

Amikor egy gráfot lerajzolunk a síkba metszések nélkül, a gráf élei feldarabolják a síkot.

> **Definíció (tartományok).** Amikor egy gráfot lerajzolunk a síkba, az a síkot geometriailag összefüggő nyílt részekre, úgynevezett **tartományokra** (vagy lapokra, angolul *faces*) bontja. A tartományok számát $t$-vel (vagy $f$-fel) jelöljük.

Fontos szem előtt tartani:

- A tartományok közül $t - 1$ darab **korlátos** (belső tartomány).
- Pontosan $1$ darab tartomány **nem korlátos** (ez a gráfot körülvevő, a végtelenbe nyúló **külső tartomány**).
A külső tartomány ugyanolyan teljes jogú tartománya a síkrajznak, mint a belsők!

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=black, inner sep=1.8pt},
  edge/.style={draw=black!70, thick},
  face/.style={circle, draw=black!60, fill=black!5, inner sep=1.5pt, font=\small}
]
  \node[v] (p1) at (-3.0, 0) {};
  \node[v] (p2) at (-0.5, 1.4) {};
  \node[v] (p3) at (-1.2, -0.2) {};
  \node[v] (p4) at (0.4, 0.6) {};
  \node[v] (p5) at (1.2, -1.0) {};
  \node[v] (p6) at (1.8, 0) {};

  \draw[edge] (p1) to[out=50, in=180] (p2);
  \draw[edge] (p2) to[out=0, in=90] (p6);
  \draw[edge] (p6) to[out=270, in=0] (p5);
  \draw[edge] (p5) to[out=190, in=280] (p1);

  \draw[edge] (p3) -- (p2);
  \draw[edge] (p3) to[out=320, in=120] (p5);
  \draw[edge] (p4) -- (p5);
  \draw[edge] (p4) -- (p6);

  \node[face] at (-1.5, 0.6) {$1$};
  \node[face] at (0.2, -0.3) {$2$};
  \node[face] at (1.15, -0.15) {$3$};
  \node[face] at (-2.6, -1.2) {$4$};

  \node[right=0.8cm of p6] {\begin{tabular}{l}
    \textbf{4 tartományra bontja:} \\
    $1, 2, 3$: belső tartományok \\
    $4$: külső (végtelen) tartomány
  \end{tabular}};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

## 38. Az Euler-formula síkgráfokra

> **Algoritmikus példa:** [Síkgráfok: Euler-formula invariánsa (n − e + t = c + 1)](../../algorithms/sikgraf-euler-formula.html)

Ha adott egy összefüggő síkbarajzolt gráf, amelynek $n$ csúcsa, $e$ éle és $t$ tartománya van, mi az összefüggés e három mennyiség között?
Leonhard Euler 1752-ben fedezte fel ezt a csodálatos kapcsolatot a konvex poliéderek csúcsaira, éleire és lapjaira, amely síkgráfokra a következőképpen szól:

> **Tétel (Euler-formula összefüggő síkgráfokra).** Minden összefüggő síkbarajzolt gráfra:
> $$n - e + t = 2.$$

Ez az érték nem függ a gráf formájától, méretétől vagy a rajzolás módjától: **konstans a síkon**, a sík topológiai jellegzetessége (Euler-karakterisztikája).

### A tétel bizonyítása (invariáns módszer)

A bizonyítás az előadáson bemutatott gyönyörű invariáns gondolatot követi: egymás után elhagyjuk a körök éleit, amíg egy fához nem jutunk.

Tekintsük a gráfban az $I = n - e + t$ mennyiséget.
Feltehetjük a kérdést: **van-e köre a gráfnak?**

**1. Eset: a gráfnak van köre.**
Válasszunk ki egy tetszőleges kört, és azon egy tetszőleges $e_0$ élt.
Mivel $e_0$ egy körön fekszik, a kör belsejét és külsejét választja el egymástól, tehát két különböző tartomány közös határán helyezkedik el.
Töröljük ki az $e_0$ élt a síkrajzból!
Mi történik a paraméterekkel?

- A csúcsok száma nem változik: $n' = n$.
- Az élek száma $1$-gyel csökken: $e' = e - 1$.
- Az $e_0$ által elválasztott két tartomány egyetlen közös tartománnyá olvad össze, így a tartományok száma is $1$-gyel csökken: $t' = t - 1$.
- Mivel $e_0$ egy kör éle volt, elhagyása után a végpontjai között a kör maradék ívén továbbra is vezet út, így a gráf **összefüggő marad**!

Nézzük meg, hogyan változott az $n - e + t$ mennyiség:
$$n' - e' + t' = n - (e - 1) + (t - 1) = n - e + 1 + t - 1 = n - e + t.$$
Az $n - e + t$ értéke tehát **egyáltalán nem változott: invariáns maradt**!

**2. Lépés: ismétlés.**
Ismételjük ezt az élbontó lépést mindaddig, amíg a gráfban található kör. Mivel minden lépésben csökken az élek száma, az eljárás véges sok lépésben véget ér.

**3. Befejezés: fához jutottunk.**
Amikor már nincs több kör a gráfban, a megmaradt gráf:

- összefüggő (mert minden lépés megőrizte az összefüggőséget),
- körmentes (mert addig töröltünk, amíg volt kör).
Ez a 21. szakasz definíciója szerint egy **fa** (az eredeti gráf egy feszítőfája)!

Egy $n$ csúcsú fa paramétereit jól ismerjük:

- éleinek száma: $e_{\text{fa}} = n - 1$,
- mivel nincsenek körei, a síkot nem vágja belső részekre, így egyetlen tartománya van: a külső tartomány, azaz $t_{\text{fa}} = 1$.

Számoljuk ki az invariáns értékét a fára:
$$n - e_{\text{fa}} + t_{\text{fa}} = n - (n - 1) + 1 = n - n + 1 + 1 = 2.$$
Mivel minden korábbi lépésben az $n - e + t$ érték változatlan maradt, az eredeti gráfra is pontosan $n - e + t = 2$ kellett hogy teljesüljön! $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=black, inner sep=1.8pt},
  tree/.style={draw=black, very thick},
  del/.style={draw=black!40, dashed, thick}
]
  \node[v] (a) at (-2.0, 0.8) {};
  \node[v] (b) at (-0.8, 1.6) {};
  \node[v] (c) at (0.8, 1.0) {};
  \node[v] (d) at (1.5, 0) {};
  \node[v] (e) at (0.4, -0.8) {};
  \node[v] (f) at (-1.0, -0.8) {};
  \node[v] (g) at (-1.8, -1.4) {};
  \node[v] (h) at (-0.8, -1.5) {};
  \node[v] (mid) at (-0.9, 0.0) {};

  % Spanning tree edges (solid)
  \draw[tree] (a) -- (b);
  \draw[tree] (a) -- (mid);
  \draw[tree] (mid) -- (f);
  \draw[tree] (f) -- (g);
  \draw[tree] (f) -- (h);
  \draw[tree] (mid) -- (e);
  \draw[tree] (e) -- (d);
  \draw[tree] (d) -- (c);

  % Deleted cycle edges (dashed with strikeout)
  \draw[del] (b) -- node[sloped]{\footnotesize $|/|$} (c);
  \draw[del] (a) -- node[sloped]{\footnotesize $|/|$} (f);
  \draw[del] (g) -- node[sloped]{\footnotesize $|/|$} (h);
  \draw[del] (mid) -- node[sloped]{\footnotesize $|/|$} (d);

  \node[right=0.5cm of d] {\begin{tabular}{l}
    \textbf{Invariáns:} $n - e + t$ állandó \\
    Él törlése körből: \\
    $e \to e - 1, \; t \to t - 1$ \\
    Feszítőfánál: \\
    $n - (n-1) + 1 = 2$
  \end{tabular}};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — a bizonyítás két topológiai lépése.** A fenti bizonyítás két helyen használja a síkgörbék egy szemléletesen nyilvánvaló, de mélyen fekvő tulajdonságát, a **Jordan-féle görbetételt**: *a sík minden zárt, önmagát nem metsző görbéje a síkot pontosan két tartományra, egy korlátos belsőre és egy nem korlátos külsőre bontja, és maga a görbe mindkettőnek a határa.*

- *Körél törlése két tartományt egyesít.* A $C$ kör egy Jordan-görbe; az $e_0$ él egyik oldalán a $C$ belsejébe, másik oldalán a külsejébe eső tartomány fekszik, így ezek különbözők. Az $e_0$ törlésével a két tartomány az él mentén egybenyílik, a többi tartomány nem változik.
- *Egy fának egyetlen tartománya van.* Egy fa síkrajzának komplementere összefüggő: egy fa egyetlen levelét (és élét) a rajzból kivéve a tartományok száma nem változik (az él két oldala ugyanabba a tartományba esik, mert az él nem része körnek, így a levél körül „megkerülhető”), és ezt ismételve egyetlen pontig jutunk, amelynek a komplementere nyilván összefüggő.

A Jordan-tétel bizonyítása (különösen tetszőleges folytonos görbékre) a topológia tárgykörébe tartozik; töröttvonalakból álló görbékre elemi úton is bizonyítható. A gráfelméletben feltehetjük, hogy az élek töröttvonalak: minden síkbarajzolt gráf rajza „kiegyenesíthető” töröttvonalasra a topológia megváltoztatása nélkül (sőt a Fáry-tétel szerint egyenes szakaszokra is, lásd a 44. szakaszt).
:::

### Mi van, ha a gráf nem összefüggő?

Mi történik az Euler-formulával, ha a gráf több összefüggőségi komponensből áll?

> **Tétel (Euler-formula általános síkgráfokra).** Ha a $G$ síkgráf $c$ darab összefüggőségi komponensből áll, akkor:
> $$n - e + t = c + 1.$$

**Bizonyítás.**
Jelölje az egyes komponensek csúcsainak, éleinek és tartományainak számát $n_i, e_i, t_i$ ($i = 1, 2, \dots, c$).
Minden komponens önmagában összefüggő síkgráf, így rájuk külön-külön érvényes az Euler-formula:
$$n_i - e_i + t_i = 2 \qquad (i = 1, 2, \dots, c).$$
A teljes gráf csúcsszáma és élszáma egyszerűen a komponensek összege: $n = \sum n_i$ és $e = \sum e_i$.
A tartományoknál azonban figyelembe kell venni: mindegyik komponens belső tartományai függetlenek egymástól ($t_i - 1$ darab belső tartomány komponensenként), de a **külső tartomány közös** az összes komponens számára!
A teljes síkrajz tartományainak száma tehát:
$$t = 1 + \sum_{i=1}^c (t_i - 1) = \sum_{i=1}^c t_i - c + 1.$$
Ebből $\sum t_i = t + c - 1$.
Összegezve az egyes komponensek Euler-formuláit:
$$\sum_{i=1}^c (n_i - e_i + t_i) = n - e + (t + c - 1) = 2c.$$
Átrendezve:
$$n - e + t = 2c - c + 1 = c + 1. \quad \blacksquare$$

Például $c = 2$ komponens esetén:
$$n - e + t = 2 + 1 = 3.$$

::: kiegeszites
**Kiegészítés — egy másik bizonyítás.** A fenti érvelés a „belső tartományok függetlenek” lépésnél kissé elnagyolt: egy komponens akár egy másik komponens valamelyik belső tartományába is rajzolható. Ezt a nehézséget így kerülhetjük meg. Ha $c \ge 2$, akkor van olyan tartomány, amelynek határán két különböző komponens is fekszik (kössük össze a $K_1$ komponens egy pontját egy másik komponens egy pontjával egy egyenes szakasszal; legyen $a$ a szakasz utolsó $K_1$-beli pontja, és $b$ az $a$ utáni első pont, amely a rajzhoz tartozik — ez már egy másik komponensé; az $a$ és $b$ közötti nyílt szakasz nem metszi a rajzot, így egyetlen tartományban halad, amelynek határán $a$ és $b$ is rajta van). Ha $a$ vagy $b$ nem csúcs, hanem egy él belső pontja, a tartományon belül az érintett él mentén elhaladva eljutunk a komponens egy-egy csúcsához; így ebben a tartományban egy új éllel összeköthetjük a két komponenst. Az új él egy tartományon belül halad, két különböző komponenst köt össze, tehát nem zár be kört, és nem vágja ketté a tartományt: $t$ nem változik, $e$ eggyel nő, $c$ eggyel csökken. $c - 1$ ilyen lépés után összefüggő síkgráfot kapunk, amelyre $n - (e + c - 1) + t = 2$, vagyis $n - e + t = c + 1$. $\blacksquare$
:::

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  v/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!70, thick}
]
  % Component 1
  \begin{scope}[xshift=-2.4cm]
    \draw[rounded corners=10pt, fill=black!4, draw=black!25] (-1.6, -1.6) rectangle (1.6, 1.6);
    \node[v] (p1) at (-0.8, 0) {};
    \node[v] (p2) at (-0.3, 0.9) {};
    \node[v] (p3) at (0.8, 0.4) {};
    \node[v] (p4) at (0.2, -0.8) {};
    \node[v] (p5) at (-0.7, -1.1) {};
    \draw[edge] (p1) -- (p2) -- (p3) -- (p4) -- (p1);
    \draw[edge] (p2) -- (p4);
    \draw[edge] (p1) -- (p5);
    \node at (0, -1.9) {\footnotesize $1$. komponens ($n_1, e_1, t_1$)};
  \end{scope}

  % Component 2
  \begin{scope}[xshift=2.4cm]
    \draw[rounded corners=10pt, fill=black!4, draw=black!25] (-1.4, -1.6) rectangle (1.4, 1.6);
    \node[v] (q1) at (-0.6, 0.6) {};
    \node[v] (q2) at (0.6, 0.4) {};
    \node[v] (q3) at (0.2, -0.7) {};
    \node[v] (q4) at (-0.6, -0.5) {};
    \draw[edge] (q1) -- (q2) -- (q3) -- (q4) -- (q1);
    \draw[edge] (q1) -- (q3);
    \node at (0, -1.9) {\footnotesize $2$. komponens ($n_2, e_2, t_2$)};
  \end{scope}

  \node[align=center] at (0, -2.75) {\footnotesize \textbf{Közös külső tartomány:} $t = t_1 + t_2 - 1 \implies n - e + t = c + 1 = 3$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

## 39. Élszám-korlátok síkbarajzolható gráfokban

Hány éle lehet legfeljebb egy síkbarajzolható gráfnak?

Egy tetszőleges $n$ csúcsú egyszerű gráfban akár $\binom{n}{2} \approx \frac{n^2}{2}$ él is lehet. Például $n = 1000$ csúcs esetén ez majdnem **félmillió él**!
Vajon egy síkbarajzolható gráfban is lehet ennyi él?
A válasz meglepő: **nem!** Síkbarajzolható gráfban csak nagyon kevés él lehet: $n = 1000$-re legfeljebb körülbelül **3000 él** fér el a síkban metszések nélkül!

*(Fontos megjegyzés: mindvégig egyszerű gráfokról beszélünk. Hurokélekből vagy többszörös élekből tetszőlegesen sokat be lehetne rajzolni a síkba, de ezeket az egyszerű gráf definíciója tiltja.)*

### A kettős leszámlálás és az élek-tartományok kapcsolata

Ha egy síkgráf le van rajzolva a síkba, számoljuk meg az illeszkedő **$(e, T)$ él-tartomány párok** számát (ahol az $e$ él a $T$ tartomány határán fut).

1. **A tartományok felől számolva:**
   Minden $T$ tartomány határát egy zárt vonal (séta) alkotja. Mivel nincsenek hurokélek és kétszögek (többszörös élek), egy kört tartalmazó gráfban minden tartományt **legalább 3 él** határol.
   Így az illeszkedő párok száma:
   $$\text{párok száma} = \sum_{T} \text{határoló élek száma} \ge 3t.$$
   *(Ha a gráf nem tartalmaz kört, azaz erdő vagy $e < 3$, a tétel állítása az alábbiak szerint közvetlenül is adódik.)*

2. **Az élek felől számolva:**
   Minden él mentén **legfeljebb 2 tartomány** fekszik: az él jobb és bal oldalán lévő tartomány (ha az él egy híd, akkor mindkét oldalról ugyanaz a tartomány határolja, vagyis az adott tartományban $2$-szer számolódik).
   Így az illeszkedő párok száma:
   $$\text{párok száma} \le 2e.$$

A két becslést összevetve kapjuk az alapvető egyenlőtlenséget:
$$3t \le 2e \iff t \le \frac{2}{3}e.$$

### A síkgráfok maximális élszáma

> **Tétel (élszám-korlát egyszerű síkgráfokra).** Minden $n \ge 3$ csúcsú egyszerű síkbarajzolható gráfra:
> $$e \le 3n - 6.$$

**Bizonyítás.**
Elég a tételt összefüggő gráfokra bizonyítani (ha nem összefüggő, új élek behúzásával összefüggővé tehető anélkül, hogy a síkbarajzolhatóság sérülne, és az élszám csak nő).

Ha a gráf körmentes (tehát fa), akkor $e = n - 1$. Ekkor $n \ge 3$ esetén az $e = n - 1 \le 3n - 6$ egyenlőtlenség triviálisan teljesül (hiszen $2n \ge 5$). Hasonlóképpen, ha $e < 3$, $n \ge 3$ mellett $e < 3 \le 3n - 6$ azonnal igaz.

Feltehetjük tehát, hogy a gráf tartalmaz kört (így $e \ge 3$ és legalább két tartománya van).
Az összefüggő síkgráfokra érvényes Euler-formulából fejezzük ki a tartományok számát:
$$n - e + t = 2 \implies t = 2 - n + e.$$
Helyettesítsük ezt be a most igazolt $3t \le 2e$ egyenlőtlenségbe:
$$3(2 - n + e) \le 2e.$$
Bontsuk fel a zárójelet és rendezzük az egyenlőtlenséget:
$$6 - 3n + 3e \le 2e \iff 3e - 2e \le 3n - 6 \iff e \le 3n - 6. \quad \blacksquare$$

> **Következmény (triangulációk).** Egy $n \ge 3$ csúcsú egyszerű síkgráfban pontosan akkor áll fenn az $e = 3n - 6$ egyenlőség, ha a gráf minden tartománya háromszög ($3t = 2e$). Az ilyen gráfokat **maximális síkgráfoknak** vagy **triangulációknak** nevezzük.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \node[pt] (a) at (-2.6, -1.2) {};
  \node[pt] (b) at (2.6, -1.2) {};
  \node[pt] (c) at (0, 2.2) {};
  \node[pt] (d) at (-0.7, -0.2) {};
  \node[pt] (e) at (0.7, -0.2) {};
  \node[pt] (g) at (0, 0.8) {};
  \foreach \p/\q in {a/b, b/c, c/a, d/e, e/g, g/d, a/d, b/e, c/g, a/e, b/g, c/d} { \draw[edge] (\p) -- (\q); }
  \node[align=center] at (0, -2.14) {\footnotesize Trianguláció: $n = 6$, $\ e = 12 = 3 \cdot 6 - 6$, $\ t = 8$, és minden tartomány \\ \footnotesize (a külső is) háromszög.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Következmény (kis fokú csúcs létezése).** Minden egyszerű síkbarajzolható gráfban létezik olyan csúcs, amelynek foka legfeljebb $5$:
> $$\delta(G) \le 5.$$
> **Bizonyítás.** A kézfogási lemma szerint a fokszámok összege $2e$. Felhasználva az élszám-korlátot:
> $$\sum_{v \in V} \deg(v) = 2e \le 2(3n - 6) = 6n - 12 < 6n.$$
> Ha minden csúcs foka legalább $6$ lenne, akkor a fokszámösszeg legalább $6n$ lenne, ami ellentmond a fenti szigorú egyenlőtlenségnek! Legalább egy csúcsnak tehát legfeljebb $5$ fokúnak kell lennie. $\blacksquare$

### Általánosítás: adott bőségű (körhosszúságú) síkgráfok

Mi történik, ha a gráfban nincsenek háromszögek, vagy általában nincsenek rövid körök?

Tegyük fel, hogy a síkgráf tartalmaz kört, és legrövidebb körének hossza — a gráf **bősége** (girth) — legalább $p$ ($p \ge 3$). (Ha a gráf nem összefüggő, a komponensek között új élek behúzásával összefüggővé tehető úgy, hogy új kör ne keletkezzen, az élszám pedig csak nő.)
Ekkor a kapott összefüggő síkgráfban semelyik tartomány határa sem lehet rövidebb $p$-nél, így minden tartományt legalább $p$ él határol:
$$p \cdot t \le 2e.$$
Fejezzük ki ismét $t$-t az Euler-formulából ($t = 2 - n + e$):
$$p(2 - n + e) \le 2e \iff 2p - pn + pe \le 2e.$$
Rendezzük az $e$-s tagokat az egyik oldalra:
$$(p - 2)e \le p(n - 2) \iff e \le \frac{p}{p - 2}(n - 2).$$

*(Megjegyzés: ha a gráf körmentes, azaz erdő, akkor $e \le n - 1$, ami $p \ge 5$ és kis $n$ esetén — például $n = 3$, $e = 2$-re — meghaladhatja a $\frac{p}{p-2}(n-2)$ értéket; a fenti korlát tehát a kör létezését feltételezi.)*

### Speciális eset: háromszögmentes és páros síkgráfok ($p = 4$)

Ha egy $n \ge 3$ csúcsú síkgráf **háromszögmentes**, vagy **páros** (ahol a 35. szakasz szerint minden kör páros, így a legrövidebb kör hossza legalább $4$), és tartalmaz kört, akkor a fenti képletbe $p = 4$-et helyettesíthetünk:
$$e \le \frac{4}{4 - 2}(n - 2) = 2(n - 2) = 2n - 4.$$
Ha pedig a gráf körmentes (erdő), akkor $n \ge 3$ mellett az $e \le n - 1 \le 2n - 4$ egyenlőtlenség eleve teljesül.

> **Tétel (páros és háromszögmentes síkgráfok élszáma).** Minden $n \ge 3$ csúcsú egyszerű háromszögmentes (speciálisan minden páros) síkbarajzolható gráfra:
> $$e \le 2n - 4.$$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \node[pt] (a) at (-1.4, -1.4) {};
  \node[pt] (b) at (1.4, -1.4) {};
  \node[pt] (c) at (1.4, 1.4) {};
  \node[pt] (d) at (-1.4, 1.4) {};
  \node[pt] (e) at (-0.6, -0.6) {};
  \node[pt] (g) at (0.6, -0.6) {};
  \node[pt] (h) at (0.6, 0.6) {};
  \node[pt] (k) at (-0.6, 0.6) {};
  \foreach \p/\q in {a/b, b/c, c/d, d/a, e/g, g/h, h/k, k/e, a/e, b/g, c/h, d/k} { \draw[edge] (\p) -- (\q); }
  \node[align=center] at (0, -2.29) {\footnotesize A kocka gráfja páros síkgráf, és eléri a korlátot: \\ \footnotesize $n = 8$, $\ e = 12 = 2 \cdot 8 - 4$, minden tartománya négyszög.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

## 40. Nem síkbarajzolható gráfok és a Kuratowski-tétel

Az előző szakaszban levezetett élszám-korlátok rendkívül erős eszközt adnak a kezünkbe: segítségükkel bebizonyíthatjuk bizonyos gráfokról, hogy **lehetetlen őket síkba rajzolni**!

### 1. Példa: az 5-csúcsú teljes gráf ($K_5$)

Tekintsük a $K_5$ teljes gráfot:

- csúcsok száma: $n = 5$,
- élek száma: $e = \binom{5}{2} = 10$.

Tegyük fel indirekt, hogy $K_5$ síkbarajzolható! Ekkor teljesülnie kellene az egyszerű síkgráfokra vonatkozó $e \le 3n - 6$ egyenlőtlenségnek:
$$10 \le 3 \cdot 5 - 6 = 15 - 6 = 9.$$
Ez azonban nyilvánvaló képtelenség: $10 \le 9$ nem igaz!
> **Állítás.** A $K_5$ teljes gráf **nem síkbarajzolható**.

### 2. Példa: a „három ház – három kút” gráf ($K_{3,3}$)

Egy klasszikus fejtörő így szól: három háznak és három kútnak szeretnénk gáz-, víz- és villanyvezetéket építeni úgy, hogy minden háztól mindhárom kúthoz fusson vezeték, de a vezetékek sehol se keresztezzék egymást. Lehetséges ez a síkban?
Ez a feladat a $K_{3,3}$ teljes páros gráf síkbarajzolhatóságát kérdezi:

- csúcsok száma: $n = 3 + 3 = 6$,
- élek száma: $e = 3 \times 3 = 9$.

Próbáljuk meg először az általános korlátot:
$$e \le 3n - 6 = 3 \cdot 6 - 6 = 12.$$
Itt $9 \le 12$ teljesül!
**Vigyázat:** attól még, hogy a $3n - 6 \ge e$ feltétel teljesül, a gráf **még nem feltétlenül síkbarajzolható**! (Ez a feltétel csak *szükséges*, de nem elégséges.)

Vegyük észre azonban, hogy $K_{3,3}$ **páros gráf**! A 35. szakasz szerint páros gráfban nincs páratlan kör, így nincs $3$ hosszú kör sem: minden köre legalább $4$ élből áll ($p = 4$).
Alkalmazzuk a páros síkgráfokra érvényes szigorúbb korlátot:
$$e \le 2n - 4.$$
Számoljunk:
$$9 \le 2 \cdot 6 - 4 = 12 - 4 = 8.$$
Ez ellentmondás, hiszen $9 \le 8$ hamis!
> **Állítás.** A $K_{3,3}$ gráf **nem síkbarajzolható** (a három ház – három kút feladat síkban nem oldható meg).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  v/.style={circle, draw=black, fill=black, inner sep=1.8pt},
  edge/.style={draw=black!70, thick}
]
  % K_5
  \begin{scope}[xshift=-4.6cm]
    \foreach \i in {1,...,5} {
      \node[v] (k\i) at ({90 + (\i-1)*72}:1.2) {};
    }
    \foreach \i in {1,...,4} {
      \pgfmathtruncatemacro{\nexti}{\i+1}
      \foreach \j in {\nexti,...,5} {
        \draw[edge] (k\i) -- (k\j);
      }
    }
    \node at (0, -2.05) {\footnotesize\begin{tabular}{c} \textbf{$K_5$} \\ $n=5, \, e=10$ \\ $10 \le 3(5)-6 = 9 \text{ (ellentmondás)}$ \end{tabular}};
  \end{scope}

  % K_{3,3}
  \begin{scope}[xshift=0cm]
    \node[v] (h1) at (-1.0, 1.0) {};
    \node[v] (h2) at (0, 1.0) {};
    \node[v] (h3) at (1.0, 1.0) {};
    \node[v] (w1) at (-1.0, -0.6) {};
    \node[v] (w2) at (0, -0.6) {};
    \node[v] (w3) at (1.0, -0.6) {};
    \foreach \i in {1,2,3} {
      \foreach \j in {1,2,3} {
        \draw[edge] (h\i) -- (w\j);
      }
    }
    \node[above=0.08cm of h2] {\footnotesize 3 ház};
    \node[below=0.08cm of w2] {\footnotesize 3 kút};
    \node at (0, -2.05) {\footnotesize\begin{tabular}{c} \textbf{$K_{3,3}$} \\ $n=6, \, e=9$ \\ $9 \le 2(6)-4 = 8 \text{ (ellentmondás)}$ \end{tabular}};
  \end{scope}

  % Subdivision
  \begin{scope}[xshift=4.6cm]
    \node[v, label=left:{$u$}] (s1) at (-1.2, 0.7) {};
    \node[v, label=right:{$v$}] (s2) at (1.2, 0.7) {};
    \draw[edge] (s1) -- (s2);
    \node[below=0.1cm of s1, xshift=1.2cm] {\footnotesize él: $uv$};

    \node at (0, -0.1) {$\Downarrow$ \footnotesize élfelosztás};

    \node[v, label=left:{$u$}] (t1) at (-1.2, -0.9) {};
    \node[circle, draw=black, fill=white, inner sep=1.8pt, label=above:{$w$}] (t2) at (0, -0.9) {};
    \node[v, label=right:{$v$}] (t3) at (1.2, -0.9) {};
    \draw[edge] (t1) -- (t2) -- (t3);
    \node at (0, -1.6) {\footnotesize soros bővítés ($u-w-v$)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Soros bővítés és topológikus izomorfia

Mi történik, ha egy nem síkbarajzolható gráfban egy élt felosztunk egy új $2$-fokú csúcs beszúrásával?

> **Definíció (élfelosztás, soros bővítés).** Egy $G$ gráf egy $uv$ élének **felosztásán** (vagy soros bővítésén) azt értjük, hogy az $uv$ élt töröljük, bevezetünk egy új $w$ csúcsot, és behúzzuk az $uw$ és $wv$ éleket (azaz az élt egy $2$ hosszú úttal helyettesítjük).
> Két gráf **topologikusan izomorf** (vagy egymással homeomorf), ha mindkettő megkapható egyazon gráfból élek véges sokszori felosztásával.

Nyilvánvaló, hogy egy él megtörése (új $2$-fokú csúcsok elhelyezése az él mentén) nem változtat azon, hogy a gráf lerajzolható-e metszések nélkül: ha az eredeti gráf nem fért el a síkban, a felosztott változat sem fog!

### A Kuratowski-tétel

*„$K_5$ és $K_{3,3}$ a főbűnösök: ha egy gráf nem síkbarajzolható, miattuk van.”*
Kazimierz Kuratowski lengyel matematikus 1930-ban bebizonyította, hogy e két gráfon és felosztásaikon kívül nincs más akadálya a síkbarajzolhatóságnak:

> **Tétel (Kuratowski-tétel, 1930).** Egy tetszőleges $G$ gráf pontosan akkor síkbarajzolható, ha **nem tartalmaz olyan részgráfot**, amely $K_5$-tel vagy $K_{3,3}$-mal topologikusan izomorf (azaz nem tartalmaz felosztott $K_5$-öt vagy felosztott $K_{3,3}$-at).

A tétel két iránya közötti különbség alapvető:

- **$\implies$ (a könnyű irány):** Ha $G$ tartalmaz felosztott $K_5$-öt vagy $K_{3,3}$-at, akkor $G$ nem lehet síkbarajzolható. Ha ugyanis $G$ lerajzolható lenne metszések nélkül, akkor a részgráfja is síkban lenne, és a $2$-fokú osztópontokat „kiegyenesítve” $K_5$ vagy $K_{3,3}$ metszésmentes síkrajzát kapnánk, amiről már beláttuk, hogy lehetetlen!
- **$\impliedby$ (a nehéz irány):** Ha egy gráf nem síkbarajzolható, akkor **szükségképpen tartalmaz** egy felosztott $K_5$ vagy $K_{3,3}$ részgráfot. Ennek bizonyítása jóval mélyebb gráfelméleti és topológiai eszközöket igényel.

*Példa.* A 31. szakaszban látott Petersen-gráf ($n = 10$, $e = 15$) nem síkbarajzolható, pedig az $e \le 3n - 6 = 24$ korlát ezt nem zárja ki. Két élét elhagyva egy felosztott $K_{3,3}$ marad: az egyik osztály $\{i_1, i_5, o_3\}$, a másik $\{i_2, i_3, o_5\}$, a $2$-fokú osztópontok $i_4, o_1, o_2, o_4$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vb/.style={circle, draw=blue!70!black, fill=blue!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  gone/.style={draw=black!40, thick, dotted}
]
  \begin{scope}[xshift=-3cm]
    \node[vr] (i1) at (0, 0.95) {$i_1$};
    \node[vr] (i5) at (-0.9, 0.29) {$i_5$};
    \node[vr] (o3) at (1.12, -1.54) {$o_3$};
    \node[vb] (i2) at (0.9, 0.29) {$i_2$};
    \node[vb] (i3) at (0.56, -0.77) {$i_3$};
    \node[vb] (o5) at (-1.81, 0.59) {$o_5$};
    \node[v] (o1) at (0, 1.9) {$o_1$};
    \node[v] (o2) at (1.81, 0.59) {$o_2$};
    \node[v] (o4) at (-1.12, -1.54) {$o_4$};
    \node[v] (i4) at (-0.56, -0.77) {$i_4$};
    \foreach \p/\q in {o2/o3, o3/o4, o4/o5, o5/o1, i1/i3, i2/i4, i3/i5, i4/i1, i5/i2, o1/i1, o2/i2, o3/i3, o5/i5} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {o1/o2, o4/i4} { \draw[gone] (\p) -- (\q); }
    \node[align=center] at (0, -2.64) {\footnotesize a Petersen-gráf \\ \footnotesize (a két pontozott élt elhagyjuk)};
  \end{scope}
  \begin{scope}[xshift=3cm]
    \node[vr] (i1) at (-2.2, 1.9) {$i_1$};
    \node[vr] (i5) at (0, 1.9) {$i_5$};
    \node[vr] (o3) at (2.2, 1.9) {$o_3$};
    \node[vb] (i2) at (-2.2, -1.7) {$i_2$};
    \node[vb] (i3) at (0, -1.7) {$i_3$};
    \node[vb] (o5) at (2.2, -1.7) {$o_5$};
    \node[v] (i4) at (-2.2, 0.1) {$i_4$};
    \node[v] (o1) at (-1.232, 1.108) {$o_1$};
    \node[v] (o2) at (1.232, 1.108) {$o_2$};
    \node[v] (o4) at (2.2, 0.1) {$o_4$};
    \foreach \p/\q in {i1/i4, i4/i2, i1/i3, i1/o1, o1/o5, i5/i2, i5/i3, i5/o5, o3/i3, o3/o2, o2/i2, o3/o4, o4/o5} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -2.64) {\footnotesize ugyanez átrendezve: \\ \footnotesize felosztott $K_{3,3}$};
  \end{scope}
  \node[align=center] at (0, -3.6) {\footnotesize Mind a $9$ piros–kék pár között út vezet, és ezek belül diszjunktak.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — a Kuratowski-tétel nehéz irányának bizonyítása** (Thomassen gondolatmenete, Diestel tankönyvének felépítésében). A felosztott $K_5$-öt és $K_{3,3}$-at röviden **Kuratowski-részgráfnak** nevezzük. Azt kell belátnunk, hogy *ha $G$-ben nincs Kuratowski-részgráf, akkor $G$ síkbarajzolható*. Egy topológiai tényt bizonyítás nélkül használunk: *egy 2-szeresen összefüggő síkgráf minden tartományát egy kör határolja* (ez a Jordan-féle görbetétel következménye).

**Fogalmak.** Egy gráf **$k$-szorosan összefüggő**, ha legalább $k + 1$ csúcsa van, és bármely $k - 1$ csúcsát törölve összefüggő marad. A $H$ gráf a $G$ **minorja**, ha $G$-ben vannak olyan páronként diszjunkt, összefüggő részgráfot feszítő $V_h$ csúcshalmazok ($h \in V(H)$, ezek az **ágak**), hogy $H$ minden $hh'$ élére fut él $V_h$ és $V_{h'}$ között. (Szemléletesen: $H$ megkapható $G$-ből élek és csúcsok törlésével és élek összehúzásával.) A $G/xy$ jelöli azt a gráfot, amelyet az $xy$ él összehúzásával kapunk: $x$ és $y$ helyére egyetlen új csúcs kerül, amely $x$ és $y$ minden szomszédjával szomszédos (a többszörös éleket egyszeresnek vesszük).

**1. lemma.** *Ha $G$-nek minorja a $K_5$ vagy a $K_{3,3}$, akkor $G$-ben van Kuratowski-részgráf.*

*Bizonyítás.* Legyen $G_0 \subseteq G$ egy minimális részgráf, amelynek még minorja $K_5$ vagy $K_{3,3}$, a $V_h$ ágakkal. A minimalitás miatt minden $V_h$ egy $T_h$ fát feszít, az ágak között a minorhoz szükséges éleken kívül nincs él (mindegyikből pontosan egy), és $T_h$ minden levele ilyen „kifutó” él végpontja. Ha $H = K_{3,3}$, minden ágból $3$ él fut ki; a $T_h$ fában a három kifutási pontot összekötő utak egy közös pontban találkoznak (egy fában bármely három csúcsnak van „mediánja”), így $T_h$-ban van egy csúcs, amelyből három diszjunkt út vezet a kifutási pontokhoz. Ezeket a csúcsokat választva elágazási pontnak felosztott $K_{3,3}$-at kapunk. Ha $H = K_5$, minden ágból $4$ él fut ki. A négy kifutási pontot összekötő minimális $T_h$ fa vagy egy „csillag” (van egy csúcs, amelyből négy — esetleg $0$ hosszú — diszjunkt út vezet a kifutási pontokhoz), vagy két különböző csúcsa van ($G_0$-ban $3$ fokú elágazási pontok), $a$ és $b$, amelyek $T_h$-ban egy úttal kapcsolódnak úgy, hogy két kifutási pont az $a$-hoz, kettő a $b$-hez „tartozik” (ezekhez $T_h$-ban akár $0$ hosszú utakkal). Ha mind az öt ág csillag, a középpontjaik egy felosztott $K_5$ elágazási pontjai. Ha például $T_1$ nem csillag, és az $a$-hoz a $V_2$, $V_3$, a $b$-hez a $V_4$, $V_5$ felé kifutó él tartozik, akkor felosztott $K_{3,3}$-at kapunk az $\{a, V_4, V_5\}$ és $\{b, V_2, V_3\}$ osztályokkal: $a$–$b$ ($T_1$-ben), $a$–$V_2$, $a$–$V_3$, $b$–$V_4$, $b$–$V_5$ (a kifutó élek mentén) és $V_i$–$V_j$ ($i \in \{4, 5\}$, $j \in \{2, 3\}$, az ágak közti élek). Itt minden $V_j$ ágban a három felhasznált kifutási pont mediánja lesz az elágazási pont, mint előbb. $\blacksquare$

**2. lemma.** *Minden legalább $5$ csúcsú, 3-szorosan összefüggő $G$ gráfnak van olyan $xy$ éle, hogy $G/xy$ is 3-szorosan összefüggő.*

*Bizonyítás.* Tegyük fel, hogy nincs ilyen él. Ekkor minden $xy$ élre $G/xy$-ban van legfeljebb két csúcsból álló elvágó halmaz. Ez tartalmazza az összehúzással kapott csúcsot (különben $G$-ben is elvágó volna), így van olyan $z$ csúcs, hogy $\{x, y, z\}$ elvágja $G$-t. Válasszuk az $xy$ élt és a $z$ csúcsot úgy, hogy $G - \{x, y, z\}$ legkisebb komponense, $C$, a lehető legkisebb legyen. A 3-szoros összefüggőség miatt $x$, $y$, $z$ mindegyikének van szomszédja $G - \{x,y,z\}$ minden komponensében (különben két csúcs is elvágna). Legyen $v$ a $z$ egy szomszédja $C$-ben. A $zv$ élhez is van egy $w$, hogy $\{z, v, w\}$ elvágja $G$-t. Mivel $xy$ él, az $\{x, y\} \setminus \{w\}$ csúcsok $G - \{z,v,w\}$ ugyanazon komponensébe esnek; legyen $D$ egy másik komponens. $D$ nem tartalmazza sem $x$-et, sem $y$-t, sem $z$-t. A $v$-nek van szomszédja $D$-ben, és $v$ szomszédai $C \cup \{x, y, z\}$-ben vannak, így $D$ metszi $C$-t; mivel $D$ összefüggő és elkerüli $x$-et, $y$-t, $z$-t, ezért $D \subseteq C$, sőt $v \notin D$ miatt $D \subsetneq C$. Ez ellentmond $C$ minimalitásának. $\blacksquare$

**3. lemma.** *Minden 3-szorosan összefüggő gráf, amelynek sem a $K_5$, sem a $K_{3,3}$ nem minorja, síkbarajzolható.*

*Bizonyítás.* Indukció a csúcsszám szerint. A legkisebb ilyen gráf a $K_4$, amely síkbarajzolható. Legyen $|V(G)| \ge 5$, és a 2. lemma szerint $xy$ egy olyan él, hogy $G/xy$ 3-szorosan összefüggő. $G/xy$ minorjai $G$-nek is minorjai, így az indukciós feltevés szerint $G/xy$ síkbarajzolható; vegyünk egy síkrajzát, és legyen $v$ az összehúzással kapott csúcs. $G/xy - v$ 2-szeresen összefüggő, így a $v$-t tartalmazó tartományát egy $C$ kör határolja, és $v$ minden szomszédja $C$-n van. Legyenek $x_1, \dots, x_k$ az $x$-nek $C$-n fekvő szomszédai (az $y$-on kívüli szomszédai) körüljárási sorrendben, és $P_i$ a $C$ íve $x_i$-től $x_{i+1}$-ig (indexek modulo $k$).

- *Ha $y$ minden ($x$-től különböző) szomszédja ugyanazon a $P_i$ íven van* (a végpontokat is beleértve), akkor $G$ síkbarajzolható: $v$ helyére $x$-et rajzolva, az $x$–$x_j$ éleket megtartva, $y$-t az $xx_i$, $xx_{i+1}$ élek és a $P_i$ ív által határolt területre téve, $y$ összeköthető $x$-szel és a szomszédaival metszés nélkül.
- *Különben* két eset lehetséges. Ha $y$-nak van szomszédja egy $P_i$ ív belsejében és egy azon kívül, akkor ezek, valamint $x_i$ és $x_{i+1}$ váltakozva követik egymást a $C$ körön: $x', y', x'', y''$ (ahol $x', x''$ az $x$, $y', y''$ az $y$ szomszédai). Ha $y$ minden szomszédja $x$-szomszéd, akkor vagy legalább három közös szomszéd van, vagy két, a körön nem egymást követő $x_a$, $x_b$, és ekkor a két $C$-ív mindegyikén van további $x$-szomszéd — megint váltakozó négyest kapunk. Három közös szomszéd ($a, b, c$) esetén $x, y, a, b, c$ egy felosztott $K_5$ elágazási pontjai (az $a, b, c$ közti utak a $C$ ívei). Váltakozó $x', y', x'', y''$ esetén $\{x, y', y''\}$ és $\{y, x', x''\}$ egy felosztott $K_{3,3}$ két osztálya (az $y'$–$x'$, $x'$–$y''$, $y''$–$x''$, $x''$–$y'$ utak a $C$ négy íve). Mindkettő ellentmond a feltevésnek (az 1. lemma megfordítása: egy Kuratowski-részgráf minort is ad). $\blacksquare$

**4. lemma.** *Legyen $G$ olyan gráf, amelyben nincs Kuratowski-részgráf, de bármely új él behúzásával keletkezne („élmaximális”), és legalább $5$ csúcsa van. Ha $G$ nem 3-szorosan összefüggő, akkor van két olyan valódi feszített részgráfja, $G_1$ és $G_2$, hogy $G = G_1 \cup G_2$, $G_1 \cap G_2$ egyetlen él (két szomszédos csúcs), és $G_1$, $G_2$ is élmaximális Kuratowski-részgráf nélküli gráf.*

*Bizonyítás.* $G$ nem teljes (a $K_5$ maga Kuratowski-részgráf), így van egy legfeljebb $2$ elemű $S$ elvágó halmaza; válasszunk minimálisat, és legyen $G_1$, $G_2$ két olyan feszített részgráf, amelyek uniója $G$, közös részük $S$, és $S$ minden csúcsának van szomszédja $G_i - S$ minden komponensében (különben $S$ egy valódi része is elvágna). Egy új $e$ élt behúzva keletkezik egy $K$ Kuratowski-részgráf $G + e$-ben. A $K_5$ és a $K_{3,3}$ 3-szorosan összefüggő, ezért $K$ elágazási pontjait nem választhatja el $S$: mind ugyanabban a $G_i$-ben vannak, mondjuk $G_1$-ben. Így $K$ a $G_2 - S$ részt legfeljebb egyetlen, $S$ két csúcsa közötti útszakasszal érinti.

- Ha $S = \emptyset$, egy $G_1$ és $G_2$ közé húzott él egyetlen körnek sem lehetne része — ellentmondás.
- Ha $S = \{s\}$, kössük össze $s$ egy $G_1$-beli $v_1$ és egy $G_2$-beli $v_2$ szomszédját. A keletkező $K$ a $G_2$ oldalon csak az $s \dots v_2v_1$ szakaszt használhatja; ezt az $sv_1$ élre cserélve $G$-ben is Kuratowski-részgráfot kapnánk — ellentmondás.
- Tehát $S = \{x, y\}$. Ha $xy$ nem volna él, behúzva a keletkező $K$ Kuratowski-részgráf használja az $xy$ élt. Ekkor $K$ nem léphet be $G_2 - S$-be (különben az ottani $x$–$y$ útszakasz az $xy$ éllel együtt két felosztott élet adna az $x$ és $y$ csúcsok között, ami sem $K_5$-ben, sem $K_{3,3}$-ban nem lehetséges), tehát $K \subseteq G_1 + xy$. Így $K$-ban az $xy$ élt egy $G_2$-n átmenő $x$–$y$ útra cserélhetjük (ilyen van, mert $x$-nek és $y$-nak is van szomszédja $G_2 - S$ ugyanazon komponensében), és $G$-ben kapunk Kuratowski-részgráfot — ellentmondás. Tehát $xy \in E(G)$.

Végül ha $G_1$-be húzunk egy új $e$ élt, annak legalább az egyik végpontja $G_1 - S$-ben van (mert $xy$ már él). A $G + e$-ben keletkező $K$ Kuratowski-részgráf elágazási pontjai nem lehetnek $G_2$-ben (különben $K$ a $G_1$-en átmenő, $e$-t tartalmazó $x$–$y$ szakaszt az $xy$ élre cserélve már $G_2 \subseteq G$-ben is Kuratowski-részgráfot adna), tehát mind $G_1$-ben vannak. Így $K$-ban a $G_2$-n átmenő esetleges szakaszt az $xy$ élre cserélve Kuratowski-részgráfot kapunk $G_1 + e$-ben; tehát $G_1$ élmaximális, és ugyanígy $G_2$ is. $\blacksquare$

**A tétel bizonyítása.** Legyen $G$ Kuratowski-részgráf nélküli; húzzunk be új éleket, amíg ez lehetséges anélkül, hogy Kuratowski-részgráf keletkezne. Elég belátni, hogy a kapott élmaximális $G'$ síkbarajzolható; ezt a csúcsszám szerinti indukcióval tesszük. Ha $|V(G')| \le 4$, $G'$ a $K_4$ részgráfja, tehát síkbarajzolható. Ha $G'$ 3-szorosan összefüggő, az 1. lemma szerint nincs $K_5$ vagy $K_{3,3}$ minorja, így a 3. lemma szerint síkbarajzolható. Különben a 4. lemma szerint $G' = G_1 \cup G_2$, ahol $G_1 \cap G_2$ az $xy$ él, és $G_1$, $G_2$ kisebb élmaximális gráfok, tehát az indukciós feltevés szerint síkbarajzolhatók. Rajzoljuk le mindkettőt úgy, hogy az $xy$ él a külső tartomány határán legyen (ez mindig elérhető, lásd a 41. szakaszt), és illesszük a két rajzot össze az $xy$ él mentén: $G'$ síkrajzát kapjuk. $\blacksquare$
:::

::: kiegeszites
**Kiegészítés — Wagner tétele és a Négyszín-tétel.**
Klaus Wagner 1937-ben a Kuratowski-tétel egy rokon megfogalmazását adta: egy gráf pontosan akkor síkbarajzolható, ha nem tartalmaz $K_5$ vagy $K_{3,3}$ **minort** (ahol az élfelosztások helyett élek összehúzása is megengedett).
A síkgráfok elméletének leghíresebb eredménye a **Négyszín-tétel** (Appel és Haken, 1976): minden síkbarajzolható egyszerű gráf csúcsai kiszínezhetők legfeljebb $4$ színnel (azaz $\chi(G) \le 4$). Ezzel a tartományok színezésének kérdése is lezárul: a dualitás elve szerint (43. szakasz) egy síkrajz tartományainak jó színezése megfelel a duális síkgráf csúcsszínezésének, így bármely síkbeli térkép kiszínezhető legfeljebb $4$ színnel úgy, hogy a közös határvonallal rendelkező országok különböző színt kapjanak.
:::

---

## 41. Gráfok a gömbön és a tóruszon

Foglaljuk össze, amit a síkbarajzolható gráfokról eddig tudunk. Összefüggő síkgráfra $n - e + t = 2$ (Euler-formula); ebből egyszerű gráfra, $n \ge 3$ esetén $e \le 3n - 6$; végül a Kuratowski-tétel szerint egy gráf pontosan akkor **nem** síkbarajzolható, ha van benne $K_5$ vagy $K_{3,3}$, vagy ezek valamelyikének soros bővítése (felosztása).

**Mi a helyzet más felületekkel?** Ugyanúgy kérdezhetjük, hogy egy gráf lerajzolható-e metszés nélkül egy gömb vagy egy úszógumi (tórusz) felületére.

### A gömb

> **Tétel.** Egy $G$ gráf pontosan akkor síkbarajzolható, ha a gömbre is lerajzolható (metszés nélkül).

*Bizonyítás.* **$\Rightarrow$ („matrica”).** Egy síkrajz egy korlátos körlapon belül fekszik; ezt a körlapot — mint egy matricát — rásimíthatjuk a gömbre úgy, hogy a rajz semelyik két pontja ne kerüljön egymásra. (Pontosan: az alábbi sztereografikus vetítés megfordításával.)

**$\Leftarrow$ (sztereografikus vetítés).** Tegyük a gömböt a síkra úgy, hogy a **déli pólusában** ($D$) érintse a síkot, és legyen $\text{É}$ az **északi pólus**. A gömb minden $P \ne \text{É}$ pontjához rendeljük hozzá az $\text{É}P$ egyenes és a sík $P'$ metszéspontját.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.1,
  pt/.style={circle, draw=black, fill=black, inner sep=1.4pt}
]
  \draw[thick] (-3.2, 0) -- (3.2, 0) node[right] {\footnotesize sík};
  \draw[thick] (0, 1) circle (1);
  \draw[draw=black!50, dashed] (0, 2) -- (-1, 0);
  \draw[draw=black!50, dashed] (0, 2) -- (2, 0);
  \node[pt, label=above:{\small $\text{É}$}] at (0, 2) {};
  \node[pt, label=below:{\small $D$}] at (0, 0) {};
  \node[pt, label=left:{\small $P$}] at (-0.8, 0.4) {};
  \node[pt, label=below:{\small $P'$}] at (-1, 0) {};
  \node[pt, label=right:{\small $Q$}] at (1, 1) {};
  \node[pt, label=below:{\small $Q'$}] at (2, 0) {};
  \node[align=center] at (0, -1.0) {\footnotesize Sztereografikus vetítés: a gömb $P$ pontjának képe \\ \footnotesize az $\text{É}P$ egyenes és a sík metszéspontja.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Ez a hozzárendelés **kölcsönösen egyértelmű** a gömbfelület $\text{É}$-tól különböző pontjai és a sík pontjai között: minden $P \ne \text{É}$ pontra az $\text{É}P$ egyenes nem párhuzamos a síkkal, tehát metszi, és megfordítva, minden $P'$ síkbeli pontra az $\text{É}P'$ egyenes $\text{É}$-n kívül pontosan egy pontban metszi a gömböt. A leképezés mindkét irányban folytonos, így folytonos görbéket folytonos görbékbe, egymást nem metsző görbéket egymást nem metsző görbékbe visz. Az $\text{É}$ pontnak nincs képe — a sík „végtelen távoli pontjának” felel meg: ha $P \to \text{É}$, akkor $P'$ a végtelenbe tart.

Ha tehát $G$ a gömbre van rajzolva, forgassuk el a gömböt úgy, hogy $\text{É}$ ne essen a rajzra (se csúcsra, se élre); ez lehetséges, mert a rajz nem fedi le a gömböt. A sztereografikus vetítés ekkor $G$ egy síkrajzát adja. $\blacksquare$

Közben a gömbre rajzolt gráfok és a síkba rajzolt gráfok tartományai is megfelelnek egymásnak, egyetlen különbséggel: **az $\text{É}$-t tartalmazó tartományból lesz a végtelen (külső) tartomány.** Ebből egy hasznos következmény adódik.

> **Következmény.** Egy síkgráf bármelyik tartománya „kifordítható” külső tartománnyá: van olyan síkrajz, amelyben éppen ez a tartomány a külső.

*Bizonyítás.* Vetítsük fel a síkrajzot a gömbre, forgassuk el a gömböt úgy, hogy $\text{É}$ a kiszemelt tartomány belsejébe kerüljön, majd vetítsük vissza a síkra. $\blacksquare$

Speciálisan bármelyik él (vagy csúcs) a külső tartomány határára vihető — ezt a Kuratowski-tétel bizonyításában használtuk.

### A tórusz

A tórusz (úszógumi) felületén több hely van: az élek a „fül” körül is megkerülhetik egymást.

> **Állítás.** A $K_5$ lerajzolható a tóruszra, sőt a $K_6$ is (és még a $K_7$ is).

A $K_5$-re ez könnyen látható: a $K_5$-ből egy élt elhagyva síkbarajzolható gráfot kapunk (próbáljuk ki!), ezt a tórusz egy darabjára rajzolva a hiányzó élt a „fül” körül vezethetjük át.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed}
]
  \begin{scope}[xshift=-3.6cm]
    \fill[black!15] (1.75, 2) circle (0.28);
    \fill[black!15] (0.78, -0.25) circle (0.18);
    \draw[draw=black!60] (1.75, 2) circle (0.28);
    \draw[draw=black!60] (0.78, -0.25) circle (0.18);
    \node[v] (a) at (-2.1, -1.1) {$a$};
    \node[v] (b) at (2.1, -1.1) {$b$};
    \node[v] (c) at (0, 0.7) {$c$};
    \node[v] (u) at (0, 2.3) {$u$};
    \node[v] (v) at (0, -0.45) {$v$};
    \foreach \p/\q in {a/b, a/c, b/c, a/u, b/u, c/u, c/v, a/v, b/v} { \draw[edge] (\p) -- (\q); }
    \draw[ke] (u) -- (1.47, 2.03);
    \draw[ke] (0.6, -0.3) -- (v);
    \node at (2.4, 2) {\footnotesize fül};
    \node[align=center] at (0, -2.09) {\footnotesize $K_5 - uv$ a síkban; az $uv$ él az egyik \\ \footnotesize szürke körben belép a fülbe, a másikban kilép};
  \end{scope}
  \begin{scope}[xshift=3.6cm]
    \draw[draw=black!50] (-2.1, -1.4) rectangle (2.1, 2);
    \node[v] (a) at (-1.3, -0.1) {$a$};
    \node[v] (b) at (1.3, -0.1) {$b$};
    \node[v] (c) at (0, 0.55) {$c$};
    \node[v] (u) at (0, 1.5) {$u$};
    \node[v] (v) at (0, -0.9) {$v$};
    \foreach \p/\q in {a/c, b/c, a/u, b/u, c/u, c/v, a/v, b/v} { \draw[edge] (\p) -- (\q); }
    \draw[ke] (u) -- (0, 2);
    \draw[ke] (0, -1.4) -- (v);
    \draw[pe] (a) -- (-2.1, -0.1);
    \draw[pe] (b) -- (2.1, -0.1);
    \node[align=center] at (0, -2.09) {\footnotesize $K_5$ a tóruszon: a szemközti oldalak össze vannak \\ \footnotesize ragasztva; $uv$ (kék) és $ab$ (piros) átlép rajtuk};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

**Feladat.** Síkban és gömbön $n - e + t = 2$, ebből jött ki, hogy $e \le 3n - 6$. Mennyi lesz a tóruszon $n - e + t$, és mit kapunk ebből $e$-re? Ez a szám a **felületre jellemző**: nem függ attól, milyen gráfot rajzoltunk a felületre.

::: kiegeszites
**Kiegészítés — a feladat megoldása.** Képzeljük el a tóruszt egy négyzetként, amelynek szemközti oldalait (az irányítást megtartva) összeragasztottuk. Rajzoljuk fel a négyzet négy csúcsát (ez a ragasztás után egyetlen pont) és két oldalát (a ragasztás után két kör, egy „hosszanti” és egy „keresztirányú”): $n = 1$, $e = 2$, és a négyzet belseje az egyetlen tartomány, $t = 1$. Tehát
$$n - e + t = 1 - 2 + 1 = 0.$$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  parr/.style={-{Stealth[scale=0.9]}, draw=red!75!black, very thick},
  karr/.style={-{Stealth[scale=0.9]}, draw=blue!70!black, thick}
]
  \fill[black!8] (-1.2, -1.2) rectangle (1.2, 1.2);
  \draw[pe] (-1.2, 1.2) -- (1.2, 1.2);
  \draw[pe] (-1.2, -1.2) -- (1.2, -1.2);
  \draw[ke] (-1.2, -1.2) -- (-1.2, 1.2);
  \draw[ke] (1.2, -1.2) -- (1.2, 1.2);
  \draw[parr] (-0.2, 1.2) -- (0.15, 1.2);
  \draw[parr] (-0.2, -1.2) -- (0.15, -1.2);
  \draw[karr] (-1.2, -0.1) -- (-1.2, 0.15);
  \draw[karr] (1.2, -0.1) -- (1.2, 0.15);
  \node[v] (p) at (-1.2, -1.2) {$P$};
  \node[v] (q) at (1.2, -1.2) {$P$};
  \node[v] (r) at (1.2, 1.2) {$P$};
  \node[v] (s) at (-1.2, 1.2) {$P$};
  \node at (0, 1.55) {\footnotesize $e_1$};
  \node at (0, -1.55) {\footnotesize $e_1$};
  \node at (-1.6, 0) {\footnotesize $e_2$};
  \node at (1.6, 0) {\footnotesize $e_2$};
  \node at (0, 0) {\footnotesize $T$};
  \node[align=center] at (0, -2.54) {\footnotesize A négy sarok ugyanaz a $P$ csúcs, az egyforma színű szemközti oldalak ugyanaz az él: \\ \footnotesize $n = 1$, $e = 2$ ($e_1$ és $e_2$), $t = 1$ (a $T$ tartomány).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Általában is igaz, hogy minden olyan tóruszra rajzolt összefüggő gráfra, amelynek minden tartománya egy körlappal egyenértékű (nem „kerüli meg” a fület), $n - e + t = 0$, a többire pedig $n - e + t \ge 0$; ezt az Euler-formula bizonyításához hasonló invariáns-érveléssel lehet igazolni. A $g$ fülű („$g$ lyukú”) felületen a megfelelő szám $2 - 2g$ — ez a felület **Euler-karakterisztikája** (a gömbre $g = 0$, a tóruszra $g = 1$).

*Élszám-korlát.* Egyszerű gráf tóruszra rajzolt képében minden tartományt legalább $3$ él határol, így a 39. szakasz kettős leszámlálása szerint $3t \le 2e$. Az $n - e + t \ge 0$ egyenlőtlenségbe $t \le \frac{2e}{3}$-ot írva $n - e + \frac{2e}{3} \ge 0$, azaz
$$e \le 3n.$$
A $K_7$-nek $n = 7$ csúcsa és $e = 21 = 3 \cdot 7$ éle van: éppen a korlátot éri el (a tóruszra rajzolva $14$ háromszög tartománya van, $7 - 21 + 14 = 0$). A $K_8$-nak viszont $28 > 24$ éle van, tehát **a $K_8$ már nem rajzolható a tóruszra.** (A tóruszra rajzolt gráfok kromatikus száma legfeljebb $7$, és a $K_7$ mutatja, hogy ez éles — Heawood tétele.)

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.1,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick}
]
  \draw[draw=black!50] (0, 0) rectangle (4, 4);
  \foreach \a/\b/\c/\d in {
      0.29/0.29/0.43/0, 0.43/4/0.86/3.14, 0.29/0.29/1.43/2, 0.29/0.29/2/0.86,
      0.86/3.14/1.43/2, 1.43/0/2/0.86, 0.86/3.14/1.43/4, 0.86/3.14/2.57/3.71,
      1.43/2/2/0.86, 1.43/2/2.57/3.71, 1.43/2/3.14/2.57, 2/0.86/2.43/0,
      2.43/4/2.57/3.71, 2/0.86/3.14/2.57, 2/0.86/3.71/1.43, 2.57/3.71/3.14/2.57,
      2.76/0/3.71/1.43, 2.57/3.71/2.76/4, 0/0.19/0.29/0.29, 3.43/0/4/0.19,
      2.57/3.71/3.43/4, 3.14/2.57/3.71/1.43, 0.1/0/0.29/0.29, 0/3.86/0.1/4,
      3.14/2.57/4/3.86, 0/2.86/0.86/3.14, 3.14/2.57/4/2.86, 0/0.86/0.29/0.29,
      3.71/1.43/4/0.86, 0/1.86/0.86/3.14, 3.71/1.43/4/1.86, 0/1.52/1.43/2,
      3.71/1.43/4/1.52} {
    \draw[edge] (\a, \b) -- (\c, \d);
  }
  \node[v] (w1) at (0.29, 0.29) {$1$};
  \node[v] (w2) at (0.86, 3.14) {$2$};
  \node[v] (w3) at (1.43, 2) {$3$};
  \node[v] (w4) at (2, 0.86) {$4$};
  \node[v] (w5) at (2.57, 3.71) {$5$};
  \node[v] (w6) at (3.14, 2.57) {$6$};
  \node[v] (w7) at (3.71, 1.43) {$7$};
  \node[align=center] at (2, -0.94) {\footnotesize A $K_7$ a tóruszon (a négyzet szemközti oldalai össze vannak ragasztva): amelyik él \\ \footnotesize az egyik oldalon kilép, a szemközti oldalon ugyanott folytatódik. Minden tartomány háromszög.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

## 42. Az Euler-féle poliédertétel és a szabályos testek

> **Algoritmikus példa:** [Platóni testek, élszám-korlátok és lap-egyenletrendszer](../../algorithms/poliederek-elszam-korlatok.html)

Euler eredetileg nem síkgráfokra, hanem **testekre** fogalmazta meg a formuláját.

> **Tétel (Euler-féle poliédertétel).** Ha egy konvex, síklapokkal határolt test (konvex poliéder) csúcsainak száma $c$, éleinek száma $\text{é}$, lapjainak száma $l$, akkor
> $$c - \text{é} + l = 2.$$

*Bizonyítás.* Válasszunk egy $O$ pontot a test belsejében, és tegyük a testet egy $O$ középpontú, őt tartalmazó gömbbe. Az $O$-ból kiinduló félegyenesekkel vetítsük ki a test felszínét a gömbre: mivel a test konvex, minden $O$-ból induló félegyenes pontosan egy pontban metszi a felszínét, így ez a vetítés kölcsönösen egyértelmű és folytonos. A test csúcsainak és éleinek képe egy **gömbre rajzolt gráf**, amelynek tartományai a lapok képei. A 41. szakasz szerint ezt (sztereografikus vetítéssel) levetíthetjük a síkra: egy összefüggő síkgráfot kapunk $n = c$ csúccsal, $e = \text{é}$ éllel és $t = l$ tartománnyal. Az Euler-formula szerint $c - \text{é} + l = 2$. $\blacksquare$

A tétel így is olvasható: *a $0$ dimenziós lapok (csúcsok), az $1$ dimenziós lapok (élek) és a $2$ dimenziós lapok száma váltakozó előjellel összeadva $2$.* Itt egy $k$ dimenziós **lap** a test határának egy olyan része, amely egy $k$ dimenziós síkban fekszik: a csúcs egyetlen pont, az él egy szakasz, a lap egy sokszög.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  v/.style={circle, draw=black, fill=black, inner sep=1.5pt},
  edge/.style={draw=black!70, thick}
]
  \begin{scope}[xshift=-3cm]
    \node[v] (a) at (90:1.4) {};
    \node[v] (b) at (210:1.4) {};
    \node[v] (c) at (330:1.4) {};
    \node[v] (d) at (0, 0) {};
    \draw[edge] (a) -- (b) -- (c) -- (a);
    \draw[edge] (a) -- (d);
    \draw[edge] (b) -- (d);
    \draw[edge] (c) -- (d);
    \node at (0, -1.7) {\footnotesize tetraéder: $4 - 6 + 4 = 2$};
  \end{scope}
  \begin{scope}[xshift=3cm]
    \node[v] (p1) at (-1.2, -1.2) {};
    \node[v] (p2) at (1.2, -1.2) {};
    \node[v] (p3) at (1.2, 1.2) {};
    \node[v] (p4) at (-1.2, 1.2) {};
    \node[v] (q1) at (-0.5, -0.5) {};
    \node[v] (q2) at (0.5, -0.5) {};
    \node[v] (q3) at (0.5, 0.5) {};
    \node[v] (q4) at (-0.5, 0.5) {};
    \draw[edge] (p1) -- (p2) -- (p3) -- (p4) -- (p1);
    \draw[edge] (q1) -- (q2) -- (q3) -- (q4) -- (q1);
    \draw[edge] (p1) -- (q1);
    \draw[edge] (p2) -- (q2);
    \draw[edge] (p3) -- (q3);
    \draw[edge] (p4) -- (q4);
    \node at (0, -1.7) {\footnotesize kocka (hexaéder): $8 - 12 + 6 = 2$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Hány szabályos test van?

> **Definíció.** Egy konvex poliéder **szabályos**, ha minden lapja ugyanolyan (egybevágó) szabályos $p$-szög, és minden csúcsában ugyanannyi, $q$ lap (és él) találkozik.

Itt $p \ge 3$ (egy sokszögnek legalább három oldala van) és $q \ge 3$ (egy test csúcsában legalább három lap találkozik).

> **Tétel.** Pontosan öt szabályos test van: a tetraéder, a kocka (hexaéder), az oktaéder, a dodekaéder és az ikozaéder.

*Bizonyítás.* Számoljuk meg kétféleképpen a (lap, él) illeszkedéseket: minden lapnak $p$ éle van, minden él két laphoz tartozik, így $pl = 2\text{é}$. Ugyanígy a (csúcs, él) illeszkedésekből $qc = 2\text{é}$. Ezeket az Euler-féle poliédertételbe helyettesítve:
$$\frac{2\text{é}}{q} - \text{é} + \frac{2\text{é}}{p} = 2 \quad\Longrightarrow\quad \frac{1}{p} + \frac{1}{q} = \frac{1}{2} + \frac{1}{\text{é}} > \frac{1}{2}.$$
Ha $p, q \ge 3$, és mindkettő legalább $4$ volna, akkor $\frac1p + \frac1q \le \frac12$ — tehát valamelyik $3$. Ha $p = 3$, akkor $\frac1q > \frac16$, így $q \in \{3, 4, 5\}$; ha $q = 3$, ugyanígy $p \in \{3, 4, 5\}$. Az öt lehetséges $(p, q)$ pár, és a belőlük számolt $\text{é} = \big(\frac1p + \frac1q - \frac12\big)^{-1}$, $c = \frac{2\text{é}}{q}$, $l = \frac{2\text{é}}{p}$ értékek:

| $(p, q)$ | test | $c$ | $\text{é}$ | $l$ |
|:-:|:--|:-:|:-:|:-:|
| $(3, 3)$ | tetraéder | 4 | 6 | 4 |
| $(4, 3)$ | kocka (hexaéder) | 8 | 12 | 6 |
| $(3, 4)$ | oktaéder | 6 | 12 | 8 |
| $(5, 3)$ | dodekaéder | 20 | 30 | 12 |
| $(3, 5)$ | ikozaéder | 12 | 30 | 20 |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \begin{scope}[xshift=-4.4cm]
    \node[pt] (a0) at (0, 1.9) {};
    \node[pt] (a1) at (-1.65, -0.95) {};
    \node[pt] (a2) at (1.65, -0.95) {};
    \node[pt] (b0) at (0.48, 0.27) {};
    \node[pt] (b1) at (-0.48, 0.27) {};
    \node[pt] (b2) at (0, -0.55) {};
    \foreach \p/\q in {a0/a1, a1/a2, a2/a0, b0/b1, b1/b2, b2/b0, a0/b0, a0/b1, a1/b1, a1/b2, a2/b2, a2/b0} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.99) {\footnotesize oktaéder \\ \footnotesize $6$ csúcs, $12$ él, $8$ lap};
  \end{scope}
  \begin{scope}[xshift=0cm]
    \node[pt] (a0) at (0, 1.9) {};
    \node[pt] (a1) at (-1.81, 0.59) {};
    \node[pt] (a2) at (-1.12, -1.54) {};
    \node[pt] (a3) at (1.12, -1.54) {};
    \node[pt] (a4) at (1.81, 0.59) {};
    \node[pt] (b0) at (0, 1.4) {};
    \node[pt] (b1) at (-1.33, 0.43) {};
    \node[pt] (b2) at (-0.82, -1.13) {};
    \node[pt] (b3) at (0.82, -1.13) {};
    \node[pt] (b4) at (1.33, 0.43) {};
    \node[pt] (c0) at (-0.62, 0.85) {};
    \node[pt] (c1) at (-1, -0.32) {};
    \node[pt] (c2) at (0, -1.05) {};
    \node[pt] (c3) at (1, -0.32) {};
    \node[pt] (c4) at (0.62, 0.85) {};
    \node[pt] (d0) at (-0.32, 0.44) {};
    \node[pt] (d1) at (-0.52, -0.17) {};
    \node[pt] (d2) at (0, -0.55) {};
    \node[pt] (d3) at (0.52, -0.17) {};
    \node[pt] (d4) at (0.32, 0.44) {};
    \foreach \p/\q in {a0/a1, a1/a2, a2/a3, a3/a4, a4/a0} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {d0/d1, d1/d2, d2/d3, d3/d4, d4/d0} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {a0/b0, a1/b1, a2/b2, a3/b3, a4/b4} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {b0/c0, b1/c1, b2/c2, b3/c3, b4/c4, c0/b1, c1/b2, c2/b3, c3/b4, c4/b0} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {c0/d0, c1/d1, c2/d2, c3/d3, c4/d4} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -2.39) {\footnotesize dodekaéder \\ \footnotesize $20$ csúcs, $30$ él, $12$ lap};
  \end{scope}
  \begin{scope}[xshift=4.4cm]
    \node[pt] (a0) at (0, 2.2) {};
    \node[pt] (a1) at (-1.91, -1.1) {};
    \node[pt] (a2) at (1.91, -1.1) {};
    \node[pt] (b0) at (0, 0.88) {};
    \node[pt] (b1) at (-0.76, 0.44) {};
    \node[pt] (b2) at (-0.76, -0.44) {};
    \node[pt] (b3) at (0, -0.88) {};
    \node[pt] (b4) at (0.76, -0.44) {};
    \node[pt] (b5) at (0.76, 0.44) {};
    \node[pt] (c0) at (0.31, 0.18) {};
    \node[pt] (c1) at (-0.31, 0.18) {};
    \node[pt] (c2) at (0, -0.36) {};
    \foreach \p/\q in {a0/a1, a1/a2, a2/a0, c0/c1, c1/c2, c2/c0} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {b0/b1, b1/b2, b2/b3, b3/b4, b4/b5, b5/b0} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {a0/b5, a0/b0, a0/b1, a1/b1, a1/b2, a1/b3, a2/b3, a2/b4, a2/b5} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {c0/b4, c0/b5, c0/b0, c1/b0, c1/b1, c1/b2, c2/b2, c2/b3, c2/b4} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.99) {\footnotesize ikozaéder \\ \footnotesize $12$ csúcs, $30$ él, $20$ lap};
  \end{scope}
  \node[align=center] at (0, -3.35) {\footnotesize A három további szabályos test élgráfja síkba rajzolva (a külső tartomány is egy lap).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Mind az öt test valóban létezik (megszerkeszthető). $\blacksquare$

Figyeljük meg a táblázat szimmetriáját: a $(p, q)$ és a $(q, p)$ pár szerepet cserél, a csúcsok és a lapok száma helyet cserél. A kocka és az oktaéder, illetve a dodekaéder és az ikozaéder egymás **duálisai**, a tetraéder önmaga duálisa — erről a 43. szakaszban a duális gráf kapcsán még lesz szó.

### Magasabb dimenzióban

Az Euler-féle poliédertétel $n$ dimenzióban is érvényes. Az $n$ dimenziós **poliédereket** (politópokat) véges sok, $(n-1)$ dimenziós „sík” (hipersík) által határolt féltér korlátos metszeteként definiálhatjuk; ezeknek $0, 1, \dots, n-1$ dimenziós lapjai vannak. Jelölje $f_k$ a $k$ dimenziós lapok számát.

**Példa: a kockák.** Egy $1$ dimenziós „kocka” egy szakasz. Ha egy egységnyi szakasz a rá merőleges irányban egy egységnyit mozdul, végigsöpör egy négyzetet; ha a négyzet a rá merőleges irányban mozdul el egy egységnyit, egy kockát söpör végig; a kocka egy negyedik, mindháromra merőleges irányban elmozdulva a $4$ dimenziós kockát (tesszeraktot) söpri végig. Egy söprésnél az $n$ dimenziós kocka minden $k$ dimenziós lapja kétszer jelenik meg (a kiinduló és a végső helyzetben), a $(k-1)$ dimenziós lapjai pedig egy-egy új $k$ dimenziós lapot söpörnek végig:
$$f_k(Q_{n+1}) = 2f_k(Q_n) + f_{k-1}(Q_n).$$
Így például a $3$ dimenziós kocka éleinek száma $2 \cdot 4 + 4 = 12$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick},
  ke/.style={draw=blue!70!black, thick, dashed}
]
  \begin{scope}[xshift=-5.2cm]
    \node[pt] (q0) at (-0.5, 0) {};
    \node[pt] (q1) at (0.5, 0) {};
    \draw[ke] (q0) -- (q1);
    \node[align=center] at (0, -1.94) {\footnotesize $1$D: szakasz \\ \footnotesize $2$ csúcs, $1$ él};
  \end{scope}
  \begin{scope}[xshift=-2.7cm]
    \node[pt] (q00) at (-0.55, -0.55) {};
    \node[pt] (q01) at (-0.55, 0.55) {};
    \node[pt] (q10) at (0.55, -0.55) {};
    \node[pt] (q11) at (0.55, 0.55) {};
    \foreach \p/\q in {q00/q10, q01/q11} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {q00/q01, q10/q11} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -1.94) {\footnotesize $2$D: négyzet \\ \footnotesize $4$ csúcs, $4$ él};
  \end{scope}
  \begin{scope}[xshift=0.2cm]
    \node[pt] (q000) at (-0.92, -0.88) {};
    \node[pt] (q001) at (-0.38, -0.42) {};
    \node[pt] (q010) at (-0.92, 0.42) {};
    \node[pt] (q011) at (-0.38, 0.88) {};
    \node[pt] (q100) at (0.38, -0.88) {};
    \node[pt] (q101) at (0.92, -0.42) {};
    \node[pt] (q110) at (0.38, 0.42) {};
    \node[pt] (q111) at (0.92, 0.88) {};
    \foreach \p/\q in {q000/q010, q000/q100, q001/q011, q001/q101, q010/q110, q011/q111, q100/q110, q101/q111} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {q000/q001, q010/q011, q100/q101, q110/q111} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -1.94) {\footnotesize $3$D: kocka \\ \footnotesize $8$ csúcs, $12$ él};
  \end{scope}
  \begin{scope}[xshift=4.3cm]
    \node[pt] (q0000) at (-1.9, -0.66) {};
    \node[pt] (q0001) at (0.05, -1.11) {};
    \node[pt] (q0010) at (-1.35, -0.19) {};
    \node[pt] (q0011) at (0.6, -0.64) {};
    \node[pt] (q0100) at (-1.9, 0.64) {};
    \node[pt] (q0101) at (0.05, 0.19) {};
    \node[pt] (q0110) at (-1.35, 1.11) {};
    \node[pt] (q0111) at (0.6, 0.66) {};
    \node[pt] (q1000) at (-0.6, -0.66) {};
    \node[pt] (q1001) at (1.35, -1.11) {};
    \node[pt] (q1010) at (-0.05, -0.19) {};
    \node[pt] (q1011) at (1.9, -0.64) {};
    \node[pt] (q1100) at (-0.6, 0.64) {};
    \node[pt] (q1101) at (1.35, 0.19) {};
    \node[pt] (q1110) at (-0.05, 1.11) {};
    \node[pt] (q1111) at (1.9, 0.66) {};
    \foreach \p/\q in {q0000/q0010, q0000/q0100, q0000/q1000, q0001/q0011, q0001/q0101, q0001/q1001, q0010/q0110, q0010/q1010, q0011/q0111, q0011/q1011, q0100/q0110, q0100/q1100, q0101/q0111, q0101/q1101, q0110/q1110, q0111/q1111, q1000/q1010, q1000/q1100, q1001/q1011, q1001/q1101, q1010/q1110, q1011/q1111, q1100/q1110, q1101/q1111} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {q0000/q0001, q0010/q0011, q0100/q0101, q0110/q0111, q1000/q1001, q1010/q1011, q1100/q1101, q1110/q1111} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -1.94) {\footnotesize $4$D: tesszerakt \\ \footnotesize $16$ csúcs, $32$ él};
  \end{scope}
  \node[align=center] at (0, -2.9) {\footnotesize Söprés: az előző kocka két példánya (fekete), és a csúcsok által söpört új élek (kék, szaggatott).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

| | csúcs | él | lap | $3$D lap | váltakozó összeg |
|:-:|:-:|:-:|:-:|:-:|:-:|
| $1$D (szakasz) | 2 | | | | $2$ |
| $2$D (négyzet) | 4 | 4 | | | $4 - 4 = 0$ |
| $3$D (kocka) | 8 | 12 | 6 | | $8 - 12 + 6 = 2$ |
| $4$D (tesszerakt) | 16 | 32 | 24 | 8 | $16 - 32 + 24 - 8 = 0$ |

A váltakozó összeg tehát minden dimenzióra jellemző szám: páratlan dimenzióban $2$, páros dimenzióban $0$.

::: kiegeszites
**Kiegészítés — a kockák lapjai és az Euler–Poincaré-tétel.** Az $n$ dimenziós egységkocka $Q_n = [0, 1]^n$. Egy $k$ dimenziós lapját úgy kapjuk, hogy kiválasztjuk, melyik $k$ koordináta „mozoghat szabadon” ($\binom{n}{k}$ lehetőség), a többi $n - k$ koordinátát pedig rögzítjük $0$-ra vagy $1$-re ($2^{n-k}$ lehetőség):
$$f_k(Q_n) = \binom{n}{k}2^{n-k}.$$
(Ez kielégíti a söprési rekurziót a Pascal-szabály szerint.) A váltakozó összeg a binomiális tétellel:
$$\sum_{k=0}^{n-1}(-1)^k\binom{n}{k}2^{n-k} = \sum_{k=0}^{n}(-1)^k\binom{n}{k}2^{n-k} - (-1)^n = (2 - 1)^n - (-1)^n = 1 - (-1)^n.$$

Ugyanezt kapjuk az $n$ dimenziós **szimplexre** (szakasz, háromszög, tetraéder, …), amelynek $n + 1$ csúcsa van, és bármely $k + 1$ csúcsa egy $k$ dimenziós lapot feszít: $f_k = \binom{n+1}{k+1}$, és
$$\sum_{k=0}^{n-1}(-1)^k\binom{n+1}{k+1} = -\sum_{j=1}^{n}(-1)^{j}\binom{n+1}{j} = -\Big[(1 - 1)^{n+1} - 1 - (-1)^{n+1}\Big] = 1 - (-1)^n.$$

Ez nem véletlen: az **Euler–Poincaré-tétel** szerint *minden $n$ dimenziós konvex poliéderre*
$$f_0 - f_1 + f_2 - \dots + (-1)^{n-1}f_{n-1} = 1 - (-1)^n.$$
($n = 3$-ra ez az Euler-féle poliédertétel.) A tételt Schläfli mondta ki 1852-ben, a teljes bizonyítás Poincaré nevéhez fűződik; a bizonyítás az algebrai topológia eszközeit igényli, ezért itt nem tárgyaljuk.
:::

## 43. Tartományok színezése és a duális gráf

> **Algoritmikus példa:** [Duális gráf (G*) & tartományszínezés](../../algorithms/dualis-graf.html)

Most visszatérünk a 36. szakasz végén elhalasztott kérdéshez. Egy síkba rajzolt gráf a síkot tartományokra bontja — gondoljunk egy térképre, ahol a tartományok az országok. Szeretnénk az országokat úgy kiszínezni, hogy a szomszédos országok különböző színűek legyenek.

> **A tartományszínezés feltétele.** A **közös élben** szomszédos tartományok színe különböző.

Csak a közös *élben* való szomszédosság számít: ha két tartománynak csak egy közös *csúcsa* van, kaphatják ugyanazt a színt. Ha ezt is megtiltanánk, egy csúcs körül összefutó $k$ tartománynak (mint egy $k$ szeletre vágott torta szeleteinek) páronként különböző színt kellene kapnia, és így tetszőlegesen sok szín kellhetne.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \fill[red!25] (0, 0) -- (0:1.4) -- (60:1.4) -- cycle;
  \fill[blue!25] (0, 0) -- (60:1.4) -- (120:1.4) -- cycle;
  \fill[red!25] (0, 0) -- (120:1.4) -- (180:1.4) -- cycle;
  \fill[blue!25] (0, 0) -- (180:1.4) -- (240:1.4) -- cycle;
  \fill[red!25] (0, 0) -- (240:1.4) -- (300:1.4) -- cycle;
  \fill[blue!25] (0, 0) -- (300:1.4) -- (360:1.4) -- cycle;
  \draw[edge] (0:1.4) -- (60:1.4) -- (120:1.4) -- (180:1.4) -- (240:1.4) -- (300:1.4) -- cycle;
  \foreach \a in {0, 60, 120, 180, 240, 300} { \draw[edge] (0, 0) -- (\a:1.4); }
  \node at (30:0.85) {\footnotesize $1$};
  \node at (90:0.85) {\footnotesize $2$};
  \node at (150:0.85) {\footnotesize $1$};
  \node at (210:0.85) {\footnotesize $2$};
  \node at (270:0.85) {\footnotesize $1$};
  \node at (330:0.85) {\footnotesize $2$};
  \node[pt] (c) at (0, 0) {};
  \node[align=center] at (0, -1.99) {\footnotesize Hat tartomány egy közös csúcs körül: csak az élben szomszédosaknak \\ \footnotesize kell különbözniük, ezért itt a belső tartományokra két szín is elég.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

(Feltesszük, hogy a gráfban nincs **híd**, vagyis olyan él, amelynek mindkét oldalán ugyanaz a tartomány fekszik — egy ilyen tartomány önmagával volna „szomszédos”, és semmilyen színezés nem volna jó.)

> **Tétel (Négyszín-tétel, Appel és Haken, 1976).** Minden síkba rajzolt (hídmentes) gráf tartományai kiszínezhetők legfeljebb $4$ színnel.

A tétel bizonyításának alapgondolata: megmutatták, hogy minden síkgráf visszavezethető véges sok (az eredeti bizonyításban közel kétezer, ma ismert változatában $633$) „elkerülhetetlen konfiguráció” valamelyikére, és ezek mindegyikét **számítógéppel** ellenőrizték. Ez volt az első jelentős matematikai tétel, amelynek bizonyítása számítógépes ellenőrzést igényelt; emberi erővel végigkövethető bizonyítása ma sem ismert. A kérdést Francis Guthrie vetette fel 1852-ben; Alfred Kempe 1879-es „bizonyításáról” Percy Heawood 1890-ben kimutatta, hogy hibás — de Kempe ötletéből Heawood bebizonyította a gyengébb **ötszín-tételt**: $5$ szín mindig elég. A még gyengébb, $6$ színre vonatkozó állítás könnyű. Mindkettőt bebizonyítjuk a 44. szakaszban.

### A duális gráf

A tartományok színezését a csúcsszínezésre vezetjük vissza.

> **Definíció (duális gráf).** Legyen $G$ egy síkba rajzolt gráf. A **duális gráfját**, $G^*$-ot így készítjük el:
>
> - $G$ minden tartományába egy-egy pontot teszünk: ezek $G^*$ **csúcsai**;
> - $G$ minden $e$ élén keresztül behúzunk egy $e^*$ élt, amely az $e$ két oldalán levő tartományok pontjait köti össze, $e$-t pontosan egyszer metszi, $G$ többi élét pedig nem metszi.
>
> Tehát $G$ csúcsai $\leftrightarrow$ $G^*$ tartományai, $G$ élei $\leftrightarrow$ $G^*$ élei, $G$ tartományai $\leftrightarrow$ $G^*$ csúcsai.

Két tartomány között **annyi** élt húzunk, ahány közös élük van (minden közös élen keresztül egyet), így $G^*$-ban többszörös élek is lehetnek; egy hídon keresztül húzott él hurokél. Az élek behúzhatók úgy, hogy ne messék egymást, ezért **$G^*$ is síkbarajzolható** — sőt a konstrukció rögtön egy síkrajzát adja.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.0,
  v/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  dv/.style={circle, draw=black, fill=white, thick, inner sep=1.8pt},
  edge/.style={draw=black, thick},
  dual/.style={draw=black!55, thick, dashed}
]
  \node[v] (A) at (-1.5, 0) {};
  \node[v] (B) at (1.5, 0) {};
  \node[v] (C) at (0, 2.2) {};
  \draw[edge] (A) -- (B) -- (C) -- (A);
  \node[dv, label=above:{\footnotesize belső}] (I) at (0, 0.75) {};
  \node[dv, label=below:{\footnotesize külső}] (O) at (0, -1.3) {};
  \draw[dual] (I) -- (O);
  \draw[dual] (I) .. controls (-1.6, 1.6) and (-2.9, 0.2) .. (O);
  \draw[dual] (I) .. controls (1.6, 1.6) and (2.9, 0.2) .. (O);
  \node[align=center] at (0, -2.3) {\footnotesize Egy háromszög ($n = 3$, $e = 3$, $t = 2$) duálisa: \\ \footnotesize $2$ csúcs és $3$ párhuzamos él.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Összefüggő $G$ esetén a duális paraméterei $n^* = t$ és $e^* = e$, az Euler-formula szerint pedig $t^* = 2 - n^* + e^* = 2 - t + e = n$: a duálisnak éppen annyi tartománya van, ahány csúcsa $G$-nek. A szabályos testek élgráfjainál: a kocka duálisa az oktaéder (a kocka $6$ lapja az oktaéder $6$ csúcsa), a dodekaéderé az ikozaéder, a tetraéderé önmaga.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  pto/.style={circle, draw=black!50, fill=white, inner sep=1.8pt},
  edge/.style={draw=black!75, thick},
  thinedge/.style={draw=black!45, thin},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-3cm]
    \node[pto] (a) at (-1.4, -1.4) {};
    \node[pto] (b) at (1.4, -1.4) {};
    \node[pto] (c) at (1.4, 1.4) {};
    \node[pto] (d) at (-1.4, 1.4) {};
    \node[pto] (e) at (-0.5, -0.5) {};
    \node[pto] (g) at (0.5, -0.5) {};
    \node[pto] (h) at (0.5, 0.5) {};
    \node[pto] (k) at (-0.5, 0.5) {};
    \foreach \p/\q in {a/b, b/c, c/d, d/a, e/g, g/h, h/k, k/e, a/e, b/g, c/h, d/k} { \draw[thinedge] (\p) -- (\q); }
    \node[ptr] (s) at (0, 0) {};
    \node[ptr] (p) at (0, 0.95) {};
    \node[ptr] (q) at (0.95, 0) {};
    \node[ptr] (r) at (0, -0.95) {};
    \node[ptr] (t) at (-0.95, 0) {};
    \node[ptr] (k) at (0, 2.3) {};
    \foreach \p/\q in {s/p, s/q, s/r, s/t, p/q, q/r, r/t, t/p, p/k} { \draw[pe] (\p) -- (\q); }
    \draw[pe] (t) .. controls (-2.1, 0.2) and (-1.8, 1.8) .. (k);
    \draw[pe] (q) .. controls (2.1, 0.2) and (1.8, 1.8) .. (k);
    \draw[pe] (r) .. controls (0, -2.1) and (1.4, -2.3) .. (2, -1.2) .. controls (2.6, 0) and (2, 2.1) .. (k);
    \node[align=center] at (0, -2.64) {\footnotesize a kocka élgráfja (szürke) \\ \footnotesize és a duálisa (piros)};
  \end{scope}
  \begin{scope}[xshift=3cm]
    \node[pt] (a0) at (0, 1.9) {};
    \node[pt] (a1) at (-1.65, -0.95) {};
    \node[pt] (a2) at (1.65, -0.95) {};
    \node[pt] (b0) at (0.48, 0.27) {};
    \node[pt] (b1) at (-0.48, 0.27) {};
    \node[pt] (b2) at (0, -0.55) {};
    \foreach \p/\q in {a0/a1, a1/a2, a2/a0, b0/b1, b1/b2, b2/b0, a0/b0, a0/b1, a1/b1, a1/b2, a2/b2, a2/b0} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.84) {\footnotesize a duális kiegyenesítve: \\ \footnotesize az oktaéder élgráfja ($6$ csúcs, $12$ él)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

**A kapcsolat a színezéssel.** Két tartomány pontosan akkor szomszédos egy közös élben, ha a nekik megfelelő duális csúcsok össze vannak kötve. Tehát:

> **$G$ tartományainak jó színezése $\iff$ $G^*$ csúcsainak jó színezése.**

A tartományok kiszínezéséhez szükséges színek minimális száma tehát $\chi(G^*)$, és $G^*$ maga is síkbarajzolható gráf. **A tartományszínezés helyett tehát síkbarajzolható gráfok kromatikus számát kell meghatároznunk.** (Megfordítva, minden összefüggő síkgráf egy alkalmas síkgráf duálisa — lásd a 45. szakaszt —, így a négyszín-tétel ekvivalens azzal, hogy *minden síkbarajzolható gráf csúcsai kiszínezhetők $4$ színnel*. A többszörös élek a csúcsszínezésen nem változtatnak, hurokél pedig hídmentes $G$ esetén nincs.)

## 44. Az öt- és a hatszíntétel, a Fáry-tétel

> **Algoritmikus példa:** [Ötszíntétel, Kempe-lánc & Fáry egyenesvonalú rajza](../../algorithms/otszintetel-fary.html)

Emlékeztető: $G$ síkbarajzolható gráf tartományainak színezése a $G^*$ duális gráf csúcsszínezésével egyenértékű, és $G^*$ is síkgráf. A kérdés tehát: **ha $G$ síkbarajzolható, mekkora lehet $\chi(G)$?**
$$G \text{ síkbarajzolható} \implies \chi(G) \le 4 \quad (\text{Négyszín-tétel}), \qquad \text{illetve} \qquad \chi(G) \le 5, \quad \chi(G) \le 6.$$
A négy szín nem csökkenthető: a $K_4$ síkbarajzolható, és $\chi(K_4) = 4$. A bizonyításokban azt használjuk ki, hogy **egy síkbarajzolható gráfnak kevés éle van** (legfeljebb $3n - 6$), **csúcsa viszont tetszőlegesen sok lehet**.

A színezésnél a többszörös élek és a hurokélek nem számítanak (a hurokél színezhetetlenné tenné a gráfot, a párhuzamos élek pedig ugyanazt a feltételt ismétlik), ezért elég **egyszerű** síkbarajzolható gráfokat vizsgálni.

> **Segédtétel.** Minden egyszerű síkbarajzolható gráfnak van legfeljebb $5$ fokú csúcsa.

*Bizonyítás* (lásd a 39. szakaszt is). Indirekt, tegyük fel, hogy minden fok legalább $6$. Ekkor $2e = \sum_{v \in V(G)}\deg(v) \ge 6n$, tehát $e \ge 3n$. Ha $n \ge 3$, ez ellentmond az $e \le 3n - 6$ korlátnak; ha $n \le 2$, minden fok legfeljebb $1$. $\blacksquare$

> **Tétel (hatszín-tétel).** Minden egyszerű síkbarajzolható gráf csúcsai kiszínezhetők $6$ színnel.

*Bizonyítás.* Teljes indukció a csúcsok $n$ száma szerint („$6$ színű ceruzát veszünk”). $n \le 6$-ra nyilvánvaló. Legyen $G$ egy $n$ csúcsú egyszerű síkbarajzolható gráf. A segédtétel szerint van egy $v$ csúcsa, amelyre $\deg(v) \le 5$. **Vágjuk le** $v$-t (töröljük az éleivel együtt). A maradék $n - 1$ csúcsú gráf is egyszerű és síkbarajzolható, így az indukciós feltevés szerint $6$ színnel színezhető. A levágott $v$ még nincs kiszínezve; legfeljebb $5$ szomszédja van, ezek legfeljebb $5$ színt foglalnak, tehát jut neki szín: a hatodik. $\blacksquare$

> **Tétel (ötszín-tétel, Heawood, 1890).** Minden egyszerű síkbarajzolható gráf csúcsai kiszínezhetők $5$ színnel.

*Bizonyítás.* Ugyanúgy indulunk: teljes indukció $n$ szerint, $n \le 5$-re nyilvánvaló. Legyen $v$ egy legfeljebb $5$ fokú csúcs. Ha $\deg(v) \le 4$, a hatszín-tétel bizonyítása szó szerint működik: $v$-t levágva a maradék $5$ színnel színezhető, és $v$ legfeljebb $4$ szomszédja mellett jut neki az ötödik szín.

A baj akkor van, ha $\deg(v) = 5$: ekkor a szomszédai, $u_1, \dots, u_5$ elvben mind az $5$ színt elhasználhatják. Ha $u_1, \dots, u_5$ páronként össze volnának kötve, egy $K_5$ volna a gráfban — ez **lehetetlen**, mert a $K_5$ nem síkbarajzolható, egy síkbarajzolható gráf részgráfja pedig maga is síkbarajzolható. **Van tehát kettő, $x = u_i$ és $y = u_j$, amelyek között nincs él.**

Ebből az $(x, y, v)$ hármasból **élösszehúzással** egy „szupercsúcsot” készítünk: az $xv$ és az $yv$ élt összehúzzuk, vagyis $x$-et és $y$-t „becsúsztatjuk” $v$-be. A három csúcs helyére egyetlen $s$ csúcs kerül, amely $x$, $y$ és $v$ minden (rajtuk kívüli) szomszédjával szomszédos; a keletkező többszörös éleket egyszeresnek vesszük. (Hurokél nem keletkezik, mert $x$ és $y$ nem szomszédosak.) Az összehúzás a síkrajzon az élek mentén is elvégezhető, így a kapott $G'$ gráf **egyszerű, síkbarajzolható**, és $n - 2$ csúcsa van. Az indukciós feltevés szerint $G'$ kiszínezhető $5$ színnel.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  arr/.style={-{Stealth[scale=0.9]}, draw=black!75, thick}
]
  \begin{scope}[xshift=-3cm]
    \node[v] (u2) at (-1.19, 0.39) {$u_2$};
    \node[v] (u4) at (0.73, -1.01) {$u_4$};
    \node[v] (u5) at (1.19, 0.39) {$u_5$};
    \node[v] (v) at (0, 0) {$v$};
    \node[vr] (x) at (0, 1.25) {$x$};
    \node[vr] (y) at (-0.73, -1.01) {$y$};
    \node[pt] (p) at (0.9, 2) {};
    \node[pt] (q) at (-1.7, -1.7) {};
    \foreach \p/\q in {v/u2, v/u4, v/u5, x/p, y/q, x/u5, u4/u5} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {x/v, y/v} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -2.64) {\footnotesize $G$: $\deg(v) = 5$, és $x$, $y$ \\ \footnotesize nem szomszédos};
  \end{scope}
  \draw[arr] (-0.6, 0) -- node[midway, above=2pt] {\footnotesize összehúzás} (0.8, 0);
  \begin{scope}[xshift=3.2cm]
    \node[v] (u2) at (-1.19, 0.39) {$u_2$};
    \node[v] (u4) at (0.73, -1.01) {$u_4$};
    \node[v] (u5) at (1.19, 0.39) {$u_5$};
    \node[vr] (s) at (0, 0) {$s$};
    \node[pt] (p) at (0.9, 2) {};
    \node[pt] (q) at (-1.7, -1.7) {};
    \foreach \p/\q in {s/u2, s/u4, s/u5, s/p, s/q, u4/u5} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -2.64) {\footnotesize $G'$: $x$, $y$ és $v$ helyett egyetlen $s$ csúcs; \\ \footnotesize visszabontáskor $x$ és $y$ is $s$ színét kapja};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

Majd **visszacsináljuk a csúcs-összevonást**: $G$ minden $x$-től, $y$-tól és $v$-től különböző csúcsa megtartja a $G'$-beli színét, $x$ és $y$ pedig megkapja az $s$ színét. Ez jó (részleges) színezés:

- a többi csúcs közti élek $G'$-ben is megvannak;
- $x$ bármely $v$-től különböző szomszédja $G'$-ben $s$-nek is szomszédja volt, tehát más színű, mint $s$, vagyis mint $x$ — és ugyanígy $y$-ra;
- $x$ és $y$ azonos színű, de **nincsenek összekötve**.

Kivéve az $xv$ és az $yv$ élt: $v$-t még nem színeztük ki. De $v$ öt szomszédja között $x$ és $y$ azonos színű, így a szomszédai legfeljebb $4$ színt használnak — **jut neki az ötödik színből!** $\blacksquare$

::: kiegeszites
**Kiegészítés — miért nem működik ugyanez négy színnel?** Négy színnel a gond már egy $4$ fokú csúcsnál jelentkezik (a szomszédai mind a négy színt elhasználhatják), és két nem szomszédos szomszéd sem mindig létezik (a $K_4$-ben például nincs). Kempe 1879-ben az ún. **Kempe-láncokkal** próbálkozott: ha $v$ szomszédai között az $a$ és $c$ színű $u_1$ és $u_3$ nem köthető össze csupa $a$ és $c$ színű csúcson át vezető úttal, akkor az $u_1$-et tartalmazó $\{a, c\}$-színű komponensben a két színt felcserélve $u_1$ is $c$ színű lesz, és $v$-nek felszabadul az $a$; ha pedig összeköthetők, a síkbarajzolhatóság miatt ez a lánc „elzárja” $u_2$-t $u_4$-től a $\{b, d\}$ színekben, és ott lehet cserélni. Ez $4$ fokú csúcsra működik, $5$ fokúra azonban két cserét kellene egyszerre végrehajtani, és ezek elronthatják egymást — ezt a hibát vette észre Heawood. Az ötszín-tételt Heawood éppen Kempe-láncokkal bizonyította; a fenti, élösszehúzásos bizonyítás ennek egy egyszerűbb változata.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vb/.style={circle, draw=blue!70!black, fill=blue!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \node[v] (v) at (0, 0) {$v$};
  \node[vr] (a) at (-1.3, 0) {$u_1$};
  \node[vr] (c) at (1.3, 0) {$u_3$};
  \node[vr] (p) at (-1.6, 1.5) {$a$};
  \node[vr] (m) at (1.6, 1.5) {$a$};
  \node[vr] (q) at (0, 2.1) {$c$};
  \node[vb] (b) at (0, 1.1) {$u_2$};
  \node[vb] (d) at (0, -1.1) {$u_4$};
  \foreach \p/\q in {v/a, v/b, v/c, v/d} { \draw[edge] (\p) -- (\q); }
  \foreach \p/\q in {a/p, p/q, q/m, m/c} { \draw[pe] (\p) -- (\q); }
  \node at (-2, 0) {\footnotesize $a$};
  \node at (2, 0) {\footnotesize $c$};
  \node at (0.6, 1.1) {\footnotesize $b$};
  \node at (0.6, -1.1) {\footnotesize $d$};
  \node[align=center] at (0, -2.14) {\footnotesize Ha $u_1$-et és $u_3$-at $\{a, c\}$-színű lánc köti össze (piros), az a $v$-vel együtt \\ \footnotesize elzárja $u_2$-t $u_4$-től: a $\{b, d\}$-színű csúcsokon át nem érhetők el egymásból.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

### A Fáry-tétel

Az eddigi rajzainkon az élek gyakran görbék voltak. Kiderül, hogy erre egyszerű gráfoknál nincs szükség.

> **Tétel (Fáry István, 1948).** Minden egyszerű síkbarajzolható gráf lerajzolható úgy is, hogy az élei (egyenes) szakaszok legyenek.

Az előadáson a tételt nem bizonyítottuk. Példa: minden szabályos test élgráfja ilyen — a kocka élgráfja például egy négyzetbe rajzolt kisebb négyzet, a csúcsaik összekötve (lásd a 42. szakasz ábráját), a tetraéderé egy háromszög a középpontjával. Ugyanez a gráf görbe élekkel is lerajzolható volna; a tétel szerint azonban mindig van „szép”, egyenes vonalú rajz.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick}
]
  \begin{scope}[xshift=-2.6cm]
    \node[pt] (a) at (-1, -0.8) {};
    \node[pt] (b) at (1, -0.8) {};
    \node[pt] (c) at (1, 0.8) {};
    \node[pt] (d) at (-1, 0.8) {};
    \foreach \p/\q in {a/b, b/c, d/a} { \draw[edge] (\p) -- (\q); }
    \draw[edge] (d) to[bend left=25] (c);
    \draw[edge] (a) to[bend left=20] (c);
    \draw[edge] (d) .. controls (1.6, 2.6) and (2.8, 1) .. (b);
    \node[align=center] at (0, -1.6) {\footnotesize görbe élekkel};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[pt] (a) at (-1.3, -0.8) {};
    \node[pt] (b) at (1.3, -0.8) {};
    \node[pt] (c) at (0, 1.4) {};
    \node[pt] (d) at (0, -0.05) {};
    \foreach \p/\q in {a/b, b/c, c/a, a/d, b/d, c/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.6) {\footnotesize egyenes élekkel};
  \end{scope}
  \node[align=center] at (0, -2.2) {\footnotesize A tetraéder élgráfjának ($K_4$) két síkrajza.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — a Fáry-tétel bizonyítása.** Elég **maximális síkgráfokra** (triangulációkra) bizonyítani, hiszen minden egyszerű síkgráf élek hozzávételével trianguláció részgráfjává tehető, és a kész egyenes vonalú rajzból a hozzávett éleket egyszerűen kitöröljük. Egy legalább $3$ csúcsú trianguláció síkrajzában minden tartomány — a külső is — háromszög. Azt bizonyítjuk teljes indukcióval: *egy trianguláció síkrajza egyenes vonalú rajzzá alakítható úgy, hogy a külső háromszög tetszőleges előre megadott háromszög legyen.*

$n = 3$-ra a gráf egy háromszög, kész. Legyen $n \ge 4$, és legyenek $a, b, c$ a külső háromszög csúcsai. A fokszámösszeg $2e = 6n - 12$; mivel $n \ge 4$-re minden fok legalább $3$, az $a, b, c$ fokszámainak összege legalább $9$, így ha minden más csúcs foka legalább $6$ volna, a fokszámösszeg legalább $6(n - 3) + 9 = 6n - 9$ lenne — ellentmondás. Van tehát egy $a, b, c$-től különböző, $d \le 5$ fokú $v$ csúcs. Egy belső csúcs szomszédai egy $w_1, \dots, w_d$ kört alkotnak ($v$ körül a tartományok háromszögek).

Töröljük $v$-t: egy $d$-szög alakú tartomány keletkezik. Bontsuk fel ezt $d - 3$ átlóval háromszögekre úgy, hogy ne keletkezzen többszörös él: $d = 3$-ra nem kell semmi; $d = 4$-re a két átló közül legfeljebb az egyik lehet már él (ha $w_1w_3$ és $w_2w_4$ is él volna a tartományon kívül, ezek metszenék egymást), a másikat húzzuk be; $d = 5$-re válasszunk egy $w_i$ csúcsot, amely a vele nem szomszédos két $w_j$-vel sincs összekötve, és húzzuk be belőle a két átlót. Ilyen $w_i$ van: a már meglevő $w_jw_l$ „átló-élek” a tartományon kívül futnak, ezért nem metszhetik egymást; egy ötszögnek legfeljebb két egymást nem metsző átlója van, és két ilyen átlónak közös végpontja van, így ezek együtt legfeljebb három $w_j$-t érintenek. Az így kapott $n - 1$ csúcsú trianguláció külső háromszöge ugyanaz, így az indukciós feltevés szerint egyenes vonalúan lerajzolható a megadott külső háromszöggel. Az új átlókat törölve a $w_1, \dots, w_d$ csúcsok egy legfeljebb ötszöget határolnak. Ismert (és elemi geometriai esetszétválasztással igazolható), hogy minden legfeljebb ötszögnek — akár konkáv is — van olyan belső pontja, ahonnan az összes csúcsa „látszik”, vagyis a sokszög belsejében haladó szakasszal köthető össze vele; hatszögekre ez már nem igaz, ezért kellett egy legfeljebb $5$ fokú csúcs. Ide helyezve $v$-t, és összekötve $w_1, \dots, w_d$-vel, a trianguláció egyenes vonalú rajzát kapjuk. $\blacksquare$
:::

## 45. A dualitás további kérdései

**Duális gráfok a természetben.** Síkbeli elektromos áramkörökben (ellenállásokkal, tekercsekkel, kondenzátorokkal) a duális hálózatban a **soros** kapcsolásokból **párhuzamosak** lesznek és fordítva: két tartomány között két párhuzamos él a duálisban két egymás utáni (soros) élnek felel meg. A villamosmérnököknél jól ismert **csillag–delta átalakítás** is lényegében a duális gráf gondolata: egy $3$ fokú csúcs körül álló „csillag” ($K_{1,3}$) duálisa egy háromszög („delta”).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  pto/.style={circle, draw=black!50, fill=white, inner sep=1.8pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-3.3cm]
    \node[pto] (u) at (-1.4, 0.3) {};
    \node[pto] (w) at (1.4, 0.3) {};
    \node[pto] (z) at (0, -1.6) {};
    \foreach \p/\q in {u/w, u/z, z/w} { \draw[edge] (\p) -- (\q); }
    \draw[edge] (u) to[bend left=65] (w);
    \node[ptr] (d) at (0, 0.72) {};
    \node[ptr] (t) at (0, -0.45) {};
    \node[ptr] (o) at (0, 1.9) {};
    \foreach \p/\q in {o/d, d/t} { \draw[pe] (\p) -- (\q); }
    \draw[pe] (t) .. controls (-1.8, -1.1) and (-2.6, 0.9) .. (o);
    \draw[pe] (t) .. controls (1.8, -1.1) and (2.6, 0.9) .. (o);
    \node[align=center] at (0, -2.44) {\footnotesize a két párhuzamos felső él duálisa soros, \\ \footnotesize a két soros alsó élé párhuzamos};
  \end{scope}
  \begin{scope}[xshift=3.3cm]
    \draw[draw=black!45, dashed] (0, 0) circle (1.5);
    \node[pto] (c) at (0, 0) {};
    \node[pto] (x) at (0, 1.5) {};
    \node[pto] (y) at (-1.3, -0.75) {};
    \node[pto] (z) at (1.3, -0.75) {};
    \foreach \p/\q in {c/x, c/y, c/z} { \draw[edge] (\p) -- (\q); }
    \node[ptr] (p) at (0.69, 0.4) {};
    \node[ptr] (q) at (-0.69, 0.4) {};
    \node[ptr] (r) at (0, -0.8) {};
    \foreach \p/\q in {p/q, q/r, r/p} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -2.44) {\footnotesize csillag (fekete) és delta (piros): a csillag \\ \footnotesize három szára a körlapot három részre osztja};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

*Gondolkodjunk el rajta:* a matematika számtalan területén szerepel az, hogy **duális** — a lineáris algebrában a duális tér, a projektív geometriában a pontok és egyenesek szerepcseréje, az optimalizálásban a duális lineáris program. A közös bennük, hogy egy struktúrához egy „tükörképet” rendelünk, amelyben a szerepek felcserélődnek, és kétszer tükrözve visszakapjuk az eredetit.

**Igaz-e, hogy $(G^*)^* = G$?** Tipikusan igaz, de lehetnek trükkök.

::: kiegeszites
**Kiegészítés — mikor igaz, hogy $(G^*)^* = G$?** Ha $G$ összefüggő síkgráf, akkor igen. A $G^*$ minden tartományában pontosan egy $G$-csúcs van: a $G$ egy $u$ csúcsa körül a $G$-élek $e_1, \dots, e_d$ körüljárási sorrendben követik egymást, a nekik megfelelő $e_1^*, \dots, e_d^*$ duális élek pedig egy zárt vonalat alkotnak $u$ körül, amely egy $G^*$-tartományt határol, és ebben $u$ az egyetlen $G$-csúcs. Mivel a 43. szakasz szerint $G^*$-nak éppen $n$ tartománya van, ez kölcsönösen egyértelmű megfeleltetés $G$ csúcsai és $G^*$ tartományai között. Ha tehát $(G^*)^*$ csúcsait éppen $G$ csúcsaiba tesszük, akkor az $e^*$ élen átmenő $(e^*)^*$ él az $e^*$ két oldalán levő $G^*$-tartomány $G$-csúcsait, vagyis $e$ két végpontját köti össze: visszakaptuk $G$-t (egy síkrajzát).

Ha $G$ **nem összefüggő**, a dolog elromlik: $G^*$ mindig összefüggő (bármely két tartomány között átmehetünk a közöttük levő éleken át), így $(G^*)^*$ is az, tehát nem lehet egyenlő $G$-vel. Például két diszjunkt háromszög duálisa egy $3$ csúcsú gráf (a két háromszög belseje és a közös külső tartomány), amelynek duálisa összefüggő.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  ptb/.style={circle, draw=blue!70!black, fill=blue!70!black, inner sep=1.8pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  kes/.style={draw=blue!70!black, thick}
]
  \begin{scope}[xshift=-4.2cm]
    \node[pt] (a) at (-1.5, -0.5) {};
    \node[pt] (b) at (-0.3, -0.5) {};
    \node[pt] (c) at (-0.9, 0.6) {};
    \node[pt] (d) at (0.3, -0.5) {};
    \node[pt] (e) at (1.5, -0.5) {};
    \node[pt] (g) at (0.9, 0.6) {};
    \foreach \p/\q in {a/b, b/c, c/a, d/e, e/g, g/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.3) {\footnotesize $G$: két háromszög};
  \end{scope}
  \begin{scope}[xshift=0cm]
    \node[ptr] (a) at (-1.2, 0) {};
    \node[ptr] (k) at (0, 0) {};
    \node[ptr] (b) at (1.2, 0) {};
    \foreach \p/\q in {a/k, k/b} { \draw[pe] (\p) -- (\q); }
    \draw[pe] (a) to[bend left=45] (k);
    \draw[pe] (a) to[bend right=45] (k);
    \draw[pe] (k) to[bend left=45] (b);
    \draw[pe] (k) to[bend right=45] (b);
    \node[align=center] at (0, -1.54) {\footnotesize $G^*$: a két belső tartomány \\ \footnotesize és a külső; $5$ tartománya van};
  \end{scope}
  \begin{scope}[xshift=4.2cm]
    \node[ptb] (o) at (0, 0) {};
    \node[ptb] (a) at (-1.2, 0.6) {};
    \node[ptb] (b) at (-1.2, -0.6) {};
    \node[ptb] (c) at (1.2, 0.6) {};
    \node[ptb] (d) at (1.2, -0.6) {};
    \foreach \p/\q in {o/a, a/b, b/o, o/c, c/d, d/o} { \draw[kes] (\p) -- (\q); }
    \node[align=center] at (0, -1.54) {\footnotesize $(G^*)^*$: összefüggő, \\ \footnotesize tehát nem $G$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

**Igaz-e, hogy ha $G$ és $H$ izomorf gráfok, akkor $G^*$ és $H^*$ is izomorf?** **Nem!** A duális nem csak a gráftól, hanem a **síkrajztól** is függ: ugyanannak a gráfnak lehetnek lényegesen különböző síkrajzai.

*Ellenpélda.* Legyen $G$ egy $v$ csúcsban összeragasztott két háromszög és egy négyszög (három kör, egyetlen közös csúccsal).

- Ha a három kört egymás mellé rajzoljuk, a tartományok: a két háromszög belseje ($3$-$3$ él), a négyszög belseje ($4$ él) és a külső tartomány, amelyet mind a $10$ él határol.
- Ha az egyik háromszöget a négyszög belsejébe rajzoljuk, a tartományok: két háromszög belseje ($3$-$3$), a négyszög belsejének a háromszögön kívüli része ($4 + 3 = 7$ él) és a külső tartomány ($4 + 3 = 7$ él).

A duális csúcsainak fokszáma a tartományok határoló éleinek száma, így az első duális fokszámai $3, 3, 4, 10$, a másodiké $3, 3, 7, 7$: a két duális nem izomorf, pedig mindkettő ugyanannak a gráfnak a duálisa. (Whitney tétele szerint a 3-szorosan összefüggő síkgráfoknak a gömbön lényegében egyetlen rajzuk van, így ezek duálisa egyértelmű — a fenti $G$-nek viszont elvágó csúcsa van.)

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.88,
  v/.style={circle, draw=black, fill=black, inner sep=1.4pt},
  dv/.style={circle, draw=black, fill=white, thick, inner sep=1.7pt},
  edge/.style={draw=black, thick},
  dual/.style={draw=black!60, thick, dashed},
  flab/.style={font=\scriptsize}
]
  % Balra: egymás melletti rajz (3, 3, 4, 10)
  \begin{scope}[xshift=-3.6cm]
    \node[v, label=below:{\scriptsize $v$}] (v1) at (0, 0) {};
    \coordinate (a1) at (-1.35, -0.35); \coordinate (b1) at (-0.65, -1.25);
    \coordinate (c1) at (-0.55, 1.3);   \coordinate (d1) at (0.55, 1.3);
    \coordinate (e1) at (0.75, -1.05);  \coordinate (f1) at (1.85, -0.15); \coordinate (g1) at (0.95, 0.85);
    \draw[edge] (v1) -- (a1) -- (b1) -- (v1);
    \draw[edge] (v1) -- (c1) -- (d1) -- (v1);
    \draw[edge] (v1) -- (e1) -- (f1) -- (g1) -- (v1);
    \foreach \p in {a1,b1,c1,d1,e1,f1,g1} { \node[v] at (\p) {}; }
    \node[flab] at (-0.75, -0.58) {$3$};
    \node[flab] at (0.0, 0.85) {$3$};
    \node[flab] at (0.92, -0.05) {$4$};
    \node[flab] at (1.55, -1.15) {külső: $10$};

    % Dualis alatta
    \begin{scope}[yshift=-2.85cm]
      \node[dv, label=below:{\scriptsize $10$}] (O1) at (0.1, -0.45) {};
      \node[dv, label=above:{\scriptsize $3$}] (D1a) at (-1.35, 0.55) {};
      \node[dv, label=above:{\scriptsize $3$}] (D1b) at (0.1, 0.75) {};
      \node[dv, label=above:{\scriptsize $4$}] (D1c) at (1.55, 0.55) {};
      \draw[dual] (O1) to[bend left=18] (D1a);
      \draw[dual] (O1) -- (D1a);
      \draw[dual] (O1) to[bend right=18] (D1a);
      \draw[dual] (O1) to[bend left=18] (D1b);
      \draw[dual] (O1) -- (D1b);
      \draw[dual] (O1) to[bend right=18] (D1b);
      \draw[dual] (O1) to[bend left=22] (D1c);
      \draw[dual] (O1) to[bend left=8] (D1c);
      \draw[dual] (O1) to[bend right=8] (D1c);
      \draw[dual] (O1) to[bend right=22] (D1c);
      \node at (0.1, -1.2) {\footnotesize $G_1^*$: fokok $3, 3, 4, 10$};
    \end{scope}
  \end{scope}

  % Jobbra: háromszög a négyszög belsejében (3, 3, 7, 7)
  \begin{scope}[xshift=3.2cm]
    \node[v, label=above:{\scriptsize $v$}] (v2) at (0, 0) {};
    \coordinate (a2) at (-1.35, 0.55); \coordinate (b2) at (-1.35, -0.55);
    \coordinate (e2) at (1.2, -1.25);  \coordinate (f2) at (2.6, 0.0); \coordinate (g2) at (1.2, 1.25);
    \coordinate (c2) at (1.05, 0.42);  \coordinate (d2) at (1.05, -0.42);
    \draw[edge] (v2) -- (a2) -- (b2) -- (v2);
    \draw[edge] (v2) -- (e2) -- (f2) -- (g2) -- (v2);
    \draw[edge] (v2) -- (c2) -- (d2) -- (v2);
    \foreach \p in {a2,b2,e2,f2,g2,c2,d2} { \node[v] at (\p) {}; }
    \node[flab] at (-0.92, 0.0) {$3$};
    \node[flab] at (0.70, 0.0) {$3$};
    \node[flab] at (1.85, 0.0) {$7$};
    \node[flab] at (-0.1, -1.15) {külső: $7$};

    % Dualis alatta
    \begin{scope}[yshift=-2.85cm, xshift=0.5cm]
      \node[dv, label={[label distance=5pt]below:{\scriptsize $3$}}] (D2a) at (-1.65, 0.1) {};
      \node[dv, label={[label distance=5pt]below:{\scriptsize $7$}}] (O2)  at (-0.55, 0.1) {};
      \node[dv, label={[label distance=5pt]below:{\scriptsize $7$}}] (D2c) at (0.55, 0.1) {};
      \node[dv, label={[label distance=5pt]below:{\scriptsize $3$}}] (D2b) at (1.65, 0.1) {};
      \draw[dual] (D2a) to[bend left=24] (O2);
      \draw[dual] (D2a) -- (O2);
      \draw[dual] (D2a) to[bend right=24] (O2);
      \draw[dual] (O2) to[bend left=28] (D2c);
      \draw[dual] (O2) to[bend left=10] (D2c);
      \draw[dual] (O2) to[bend right=10] (D2c);
      \draw[dual] (O2) to[bend right=28] (D2c);
      \draw[dual] (D2c) to[bend left=24] (D2b);
      \draw[dual] (D2c) -- (D2b);
      \draw[dual] (D2c) to[bend right=24] (D2b);
      \node at (0.0, -1.2) {\footnotesize $G_2^*$: fokok $3, 3, 7, 7$};
    \end{scope}
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

## 46. Gráfparaméterek: független és lefogó halmazok

> **Algoritmikus példa:** [Gráfparaméterek (α, τ, ν, ρ) és a Gallai-tételek](../../algorithms/grafparameterek-gallai.html)

Egy **gráfparaméter** egy gráfhoz rendelt szám, amely nem függ a gráf lerajzolásától (izomorf gráfokra ugyanaz). Eddig ezekkel találkoztunk:

| jelölés | jelentés |
|:-:|:--|
| $n = \lvert V(G) \rvert$ | a csúcsok száma |
| $e = \lvert E(G) \rvert$ | az élek száma |
| $\chi$ | a kromatikus szám |
| $\chi_e$ | az élkromatikus szám |
| $\Delta$ | a maximális fokszám |
| $\omega$ | a klikkszám (a legnagyobb teljes részgráf mérete) |
| $k$ | a komponensek száma |

Egy paramétert vagy **megszámolunk** ($n$, $e$, $k$), vagy egy **minimumként, illetve maximumként** definiálunk ($\chi$, $\chi_e$, $\Delta$, $\omega$). A szélsőértékek az érdekesek!

Most **négy új paramétert** vezetünk be.

> **Definíció.** Legyen $G$ egy gráf.
>
> - Egy $U \subseteq V(G)$ csúcshalmaz **független**, ha semelyik két eleme között nincs él. A **független csúcsok maximális száma** $\alpha(G)$.
> - Egy $T \subseteq V(G)$ csúcshalmaz **lefogó**, ha $G$ minden élének legalább egyik végpontja $T$-ben van (a csúcsok „lefogják” az összes élt). A **lefogó csúcsok minimális száma** $\tau(G)$.
> - Egy $M \subseteq E(G)$ élhalmaz **független**, ha semelyik két élének nincs közös csúcsa. Ezt **párosításnak** is nevezzük („Ki kivel hajlandó táncolni?” — egy ember egyszerre csak egy partnerrel táncol). A **független élek maximális száma** $\nu(G)$.
> - Egy $F \subseteq E(G)$ élhalmaz **lefogó** (lefedő), ha $G$ minden csúcsa illeszkedik $F$ valamelyik élére (az élek „lefedik” az összes csúcsot). A **lefogó élek minimális száma** $\rho(G)$.

Egy független csúcshalmaz minden részhalmaza is független, egy párosítás minden része is párosítás; a lefogó halmazoknál fordítva, a bővítés őrzi meg a tulajdonságot. Ezért a független halmazoknál a maximumot, a lefogóknál a minimumot keressük.

**Szóródás: jól van definiálva?** Az $\alpha$, $\tau$, $\nu$ mindig létezik (az üres halmaz független, az összes csúcs lefogó). A $\rho$ viszont csak akkor, ha **nincs $0$ fokú (izolált) csúcs**: egy izolált csúcsot egyetlen él sem fed le, így lefogó élhalmaz nem létezik.

*Példák.* Az ötszögre ($C_5$): $\alpha = 2$, $\tau = 3$, $\nu = 2$, $\rho = 3$. A $3$ levelű csillagra ($K_{1,3}$, $n = 4$): $\alpha = 3$ (a levelek), $\tau = 1$ (a középpont), $\nu = 1$ (bármely két él közös csúcsban, a középpontban találkozik), $\rho = 3$ (minden levélhez kell a saját éle).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-4.2cm, yshift=0cm]
    \node[pt] (p2) at (0.95, 0.31) {};
    \node[pt] (p4) at (-0.59, -0.81) {};
    \node[pt] (p5) at (-0.95, 0.31) {};
    \node[ptr] (p1) at (0, 1) {};
    \node[ptr] (p3) at (0.59, -0.81) {};
    \foreach \p/\q in {p1/p2, p2/p3, p3/p4, p4/p5, p5/p1} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.45) {\footnotesize $\alpha = 2$};
  \end{scope}
  \begin{scope}[xshift=-1.4cm, yshift=0cm]
    \node[pt] (p1) at (0, 1) {};
    \node[pt] (p3) at (0.59, -0.81) {};
    \node[ptr] (p2) at (0.95, 0.31) {};
    \node[ptr] (p4) at (-0.59, -0.81) {};
    \node[ptr] (p5) at (-0.95, 0.31) {};
    \foreach \p/\q in {p1/p2, p2/p3, p3/p4, p4/p5, p5/p1} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.45) {\footnotesize $\tau = 3$};
  \end{scope}
  \begin{scope}[xshift=1.4cm, yshift=0cm]
    \node[pt] (p1) at (0, 1) {};
    \node[pt] (p2) at (0.95, 0.31) {};
    \node[pt] (p3) at (0.59, -0.81) {};
    \node[pt] (p4) at (-0.59, -0.81) {};
    \node[pt] (p5) at (-0.95, 0.31) {};
    \foreach \p/\q in {p2/p3, p4/p5, p5/p1} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {p1/p2, p3/p4} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.45) {\footnotesize $\nu = 2$};
  \end{scope}
  \begin{scope}[xshift=4.2cm, yshift=0cm]
    \node[pt] (p1) at (0, 1) {};
    \node[pt] (p2) at (0.95, 0.31) {};
    \node[pt] (p3) at (0.59, -0.81) {};
    \node[pt] (p4) at (-0.59, -0.81) {};
    \node[pt] (p5) at (-0.95, 0.31) {};
    \foreach \p/\q in {p2/p3, p5/p1} { \draw[edge] (\p) -- (\q); }
    \foreach \p/\q in {p1/p2, p3/p4, p4/p5} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.45) {\footnotesize $\rho = 3$};
  \end{scope}
  \begin{scope}[xshift=-4.2cm, yshift=-3.1cm]
    \node[pt] (p1) at (0, 0) {};
    \node[ptr] (p2) at (0, 1) {};
    \node[ptr] (p3) at (-0.87, -0.5) {};
    \node[ptr] (p4) at (0.87, -0.5) {};
    \foreach \p/\q in {p1/p2, p1/p3, p1/p4} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.45) {\footnotesize $\alpha = 3$};
  \end{scope}
  \begin{scope}[xshift=-1.4cm, yshift=-3.1cm]
    \node[pt] (p2) at (0, 1) {};
    \node[pt] (p3) at (-0.87, -0.5) {};
    \node[pt] (p4) at (0.87, -0.5) {};
    \node[ptr] (p1) at (0, 0) {};
    \foreach \p/\q in {p1/p2, p1/p3, p1/p4} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.45) {\footnotesize $\tau = 1$};
  \end{scope}
  \begin{scope}[xshift=1.4cm, yshift=-3.1cm]
    \node[pt] (p1) at (0, 0) {};
    \node[pt] (p2) at (0, 1) {};
    \node[pt] (p3) at (-0.87, -0.5) {};
    \node[pt] (p4) at (0.87, -0.5) {};
    \foreach \p/\q in {p1/p3, p1/p4} { \draw[edge] (\p) -- (\q); }
    \draw[pe] (p1) -- (p2);
    \node[align=center] at (0, -1.45) {\footnotesize $\nu = 1$};
  \end{scope}
  \begin{scope}[xshift=4.2cm, yshift=-3.1cm]
    \node[pt] (p1) at (0, 0) {};
    \node[pt] (p2) at (0, 1) {};
    \node[pt] (p3) at (-0.87, -0.5) {};
    \node[pt] (p4) at (0.87, -0.5) {};
    \foreach \p/\q in {p1/p2, p1/p3, p1/p4} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.45) {\footnotesize $\rho = 3$};
  \end{scope}
  \node[align=center] at (0, -5.59) {\footnotesize Pirossal egy-egy optimális halmaz: független csúcsok ($\alpha$), lefogó csúcsok ($\tau$), \\ \footnotesize független élek ($\nu$), lefogó élek ($\rho$).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Nyilvánvaló egyenlőtlenségek

> **Állítás.** Minden gráfra $\nu \le \tau$, és ha nincs izolált csúcs, $\alpha \le \rho$.

*Bizonyítás.* **$\nu \le \tau$:** vegyünk $\nu$ független élt. Már ezek lefogásához is $\nu$ csúcs kell, mert egy csúcs a független élek közül legfeljebb egyre illeszkedik — és a többi él lefogásához esetleg további csúcsok. **$\alpha \le \rho$:** vegyünk $\alpha$ független csúcsot. Már ezek lefedéséhez is $\alpha$ él kell, mert egy él a független csúcsok közül legfeljebb egyet fed le (két független csúcs között nincs él) — és a többi csúcshoz esetleg további élek. $\blacksquare$

A bizonyítás könnyű, de érdemes megérteni a mintáját: egy „független” objektum minden elemét a „lefogó” objektum egy-egy *külön* eleme kell, hogy elintézze.

> **Tétel (Gallai-tétel).** Minden $n$ csúcsú gráfra
> $$\alpha + \tau = n,$$
> és ha a gráfban nincs izolált csúcs, akkor
> $$\nu + \rho = n.$$

A tétel bizonyítását a kiegészítésben részletezzük.

::: kiegeszites
**Kiegészítés — a Gallai-tétel bizonyítása.**

**$\alpha + \tau = n$.** *Egy $U$ csúcshalmaz pontosan akkor független, ha a komplementere, $V(G) \setminus U$ lefogó.* Valóban: $U$ független $\iff$ nincs él, amelynek mindkét vége $U$-ban van $\iff$ minden élnek van végpontja $V(G) \setminus U$-ban. A komplementerképzés tehát bijekció a független és a lefogó csúcshalmazok között, és az $|U|$ méretet $n - |U|$-ra változtatja; így a legnagyobb független halmaz komplementere a legkisebb lefogó halmaz: $\tau = n - \alpha$.

**$\nu + \rho \le n$, azaz $\rho \le n - \nu$.** Legyen $M$ egy $\nu$ élű párosítás; ez $2\nu$ csúcsot fed le. A maradék $n - 2\nu$ csúcs mindegyikéhez válasszunk egy rá illeszkedő élt (izolált csúcs nincs, így van ilyen). Az $M$ élei a kiválasztott élekkel együtt lefogó élhalmazt alkotnak, legfeljebb $\nu + (n - 2\nu) = n - \nu$ éllel. Tehát $\rho \le n - \nu$.

**$\nu + \rho \ge n$, azaz $\nu \ge n - \rho$.** Legyen $F$ egy $\rho$ élű lefogó élhalmaz. A minimalitás miatt $F$-ben nincs olyan él, amelynek mindkét végpontját más $F$-beli élek is lefedik (az ilyen él elhagyható volna). Ebből következik, hogy az $F$ élei által alkotott gráfban nincs kör és nincs $3$ hosszú út (ezek középső éle elhagyható volna), tehát $F$ minden komponense egy **csillag** (egy középpont néhány levéllel, esetleg egyetlen él). Az $F$ élei által alkotott gráf $n$ csúcsú (minden csúcsot lefed), körmentes és $\rho$ élű, így a fák élszámáról tanultak szerint (lásd a 24. szakasz $5 \Rightarrow 1$ bizonyítását) $n - \rho$ komponense van. Minden komponensből (csillagból) egy élt választva $n - \rho$ független élt kapunk. Tehát $\nu \ge n - \rho$.

A két egyenlőtlenségből $\nu + \rho = n$. $\blacksquare$

*Megjegyzés.* A Gallai-tétel szerint a két „nyilvánvaló egyenlőtlenség” egymással ekvivalens: $\alpha \le \rho \iff n - \tau \le n - \nu \iff \nu \le \tau$. Hogy mikor áll fenn egyenlőség — például $\nu = \tau$ —, az már mély kérdés: Kőnig Dénes tétele szerint páros gráfokban mindig.
:::

## 47. Párosítások: a Hall-, a Frobenius- és a Tutte-tétel

> **Algoritmikus példa:** [Párosítások: Magyar módszer, Hall- és Kőnig-tétel](../../algorithms/parositas-hall-konig.html)

Az előző szakasz négy paramétere közül most a $\nu(G)$-vel foglalkozunk. Emlékeztetőül: egy $M \subseteq E(G)$ élhalmaz **párosítás**, ha semelyik két élének nincs közös csúcsa, és $\nu(G)$ a legnagyobb párosítás élszáma. A **cél: minél több élt** szeretnénk kiválasztani úgy, hogy az élek páronként diszjunktak legyenek.

> **Definíció.** Legyen $M$ a $G$ gráf egy párosítása.
>
> - Egy csúcs **lefedett** (fedett), ha illeszkedik $M$ valamelyik élére; különben **fedetlen**. Ha $uv \in M$, akkor $u$ és $v$ egymás **párja**.
> - $M$ **maximális párosítás**, ha $|M| = \nu(G)$, vagyis nincs több élű párosítás.
> - $M$ **teljes párosítás**, ha $G$ minden csúcsa lefedett. Ez az „ideális állapot”: ilyenkor $|M| = \frac{n}{2}$, tehát $\nu(G) = \frac{n}{2}$, és ez csak páros $n$-re lehetséges.

Vigyázat: egy párosítás lehet úgy is **bővíthetetlen** (nem vehető hozzá újabb él), hogy nem maximális. Egy $3$ élű úton a középső él bővíthetetlen párosítás, a maximális párosítás viszont a két szélső él.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-2.6cm]
    \node[pt] (a) at (-1.5, 0) {};
    \node[pt] (b) at (-0.5, 0) {};
    \node[pt] (c) at (0.5, 0) {};
    \node[pt] (d) at (1.5, 0) {};
    \draw[pe] (b) -- (c);
    \foreach \p/\q in {a/b, c/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -0.89) {\footnotesize bővíthetetlen, de nem maximális \\ \footnotesize ($1$ él)};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[pt] (a) at (-1.5, 0) {};
    \node[pt] (b) at (-0.5, 0) {};
    \node[pt] (c) at (0.5, 0) {};
    \node[pt] (d) at (1.5, 0) {};
    \foreach \p/\q in {a/b, c/d} { \draw[pe] (\p) -- (\q); }
    \draw[edge] (b) -- (c);
    \node[align=center] at (0, -0.89) {\footnotesize maximális \\ \footnotesize ($2$ él, $\nu = 2$)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Speciális eset: páros gráfok

A legfontosabb speciális eset a **kétosztályú (páros) gráfoké**. Ezt $G(A, B)$-vel jelöljük: a csúcshalmaz $A \cup B$ ($A \cap B = \emptyset$), és minden él egy $A$-beli és egy $B$-beli csúcsot köt össze. Szemléletesen: $A$-ban fiúk, $B$-ben lányok vannak, az élek azt mutatják, ki kivel hajlandó táncolni.

Itt a természetes kérdés az, hogy **van-e $A$-t fedő párosítás**, vagyis olyan, amelyben minden $A$-beli csúcs kap párt. Ha egy $X \subseteq A$ halmazra
$$N(X) = \{\, b \in B : b\text{-nek van szomszédja } X\text{-ben} \,\}$$
az $X$ **szomszédsága** (angolul *neighbourhood*), akkor nyilván szükséges, hogy az $X$ csúcsainak legalább $|X|$ különböző szomszédja legyen.

> **Definíció (Hall-feltétel).** A $G(A, B)$ páros gráf teljesíti a **Hall-feltételt**, ha
> $$\forall X \subseteq A: \quad |N(X)| \ge |X|.$$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!45, thin},
  medge/.style={draw=black, very thick}
]
  \draw[rounded corners=8pt, draw=black!50] (-0.4, 1.6) rectangle (4.4, 2.4);
  \draw[rounded corners=8pt, draw=black!50] (-0.4, -0.4) rectangle (4.4, 0.4);
  \node at (-0.9, 2) {$B$};
  \node at (-0.9, 0) {$A$};
  \foreach \i in {0,1,2,3,4} { \node[pt] (b\i) at (\i, 2) {}; }
  \foreach \i in {0,1,2,3} { \node[pt] (a\i) at (\i + 0.5, 0) {}; }
  \draw[edge] (a0) -- (b1); \draw[edge] (a1) -- (b0); \draw[edge] (a1) -- (b2);
  \draw[edge] (a2) -- (b3); \draw[edge] (a3) -- (b2);
  \draw[medge] (a0) -- (b0); \draw[medge] (a1) -- (b1); \draw[medge] (a2) -- (b2); \draw[medge] (a3) -- (b4);
  \node at (2, -1.0) {\footnotesize Egy $A$-t fedő párosítás (vastag élek) a $G(A, B)$ páros gráfban.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Tétel (Hall-tétel).** A $G(A, B)$ páros gráfban pontosan akkor létezik $A$-t fedő párosítás, ha teljesül a Hall-feltétel.

> **Tétel (Frobenius-tétel).** A $G(A, B)$ páros gráfban pontosan akkor létezik teljes párosítás, ha $|A| = |B|$, és teljesül a Hall-feltétel.

Hogyan lehet egy maximális párosítást ténylegesen **megtalálni**? Erre a kérdésre a Hall-tétel bizonyítása is választ ad: a bizonyítás egy algoritmus.

### A Hall-tétel bizonyítása

**$\Rightarrow$ (a feltétel szükséges).** Legyen $M$ egy $A$-t fedő párosítás és $X \subseteq A$. Az $X$ csúcsaiból induló $|X|$ darab párosításél $B$-beli végpontjai **csupa különbözők** (a párosítás élei diszjunktak), és mindegyikük $N(X)$-ben van. Tehát $|N(X)| \ge |X|$.

**$\Leftarrow$ (a feltétel elégséges).** Tegyük fel, hogy teljesül a Hall-feltétel. Az alábbi algoritmus egy $A$-t fedő párosítást állít elő.

**1. lépés: mohó kezdés.** Mohón keresünk független éleket: amíg van olyan él, amelynek mindkét végpontja fedetlen, hozzávesszük a párosításhoz. Ez egy bővíthetetlen párosítás, de általában **nem optimális**.

Ha ezután egy $u \in A$ csúcs fedetlen maradt, akkor:

- $u$-nak van éle, különben $X = \{u\}$-ra $|N(X)| = 0 < 1$, és sérülne a Hall-feltétel (minden $A$-beli csúcsból indul ki él);
- $u$-nak csak olyan éle lehet, amely **fedett** $B$-beli csúcsba vezet: ha egy fedetlenbe vezetne, azt az élt az 1. lépés kiválasztotta volna.

**2. lépés: javító utak.** Színezzük a párosítás éleit pirosra, a többi élt feketére.

> **Definíció.** **Javító út** az az út, amely egy **fedetlen $A$-beli** csúcsból indul, felváltva „fölfelé” (nem párosításbeli, fekete élen $A$-ból $B$-be) és „lefelé” (párosításbeli, piros élen $B$-ből $A$-ba) halad, és egy **fedetlen $B$-beli** csúcsban ér véget. Ha nem követeljük meg, hogy a végpont fedetlen $B$-beli csúcs legyen, **javító út kezdeményről** (más néven **majdnem javító útról** vagy alternáló útról) beszélünk.

Ha találunk egy javító utat, akkor **javítunk**: az út mentén a fekete éleket pirosra, a piros éleket feketére színezzük. A javító út fekete élei eggyel többen vannak, mint a pirosak (fekete éllel kezdődik és végződik), így a piros élek száma eggyel nő. Az eredmény újra párosítás: az út belső csúcsai továbbra is pontosan egy piros élre illeszkednek, a két végpont pedig (amelyek eddig fedetlenek voltak) most egyre. A korábban fedett csúcsok fedettek maradnak, és a két végpont is fedetté vált.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  black/.style={draw=black, thin},
  red/.style={draw=red!75!black, line width=2.2pt}
]
  \begin{scope}
    \node[pt, label=below:{\footnotesize $u$}] (a0) at (0, 0) {};
    \node[pt] (b0) at (0.8, 1.5) {};
    \node[pt] (a1) at (1.6, 0) {};
    \node[pt] (b1) at (2.4, 1.5) {};
    \node[pt] (a2) at (3.2, 0) {};
    \node[pt, label=above:{\footnotesize $v$}] (b2) at (4.0, 1.5) {};
    \draw[black] (a0) -- (b0); \draw[red] (b0) -- (a1); \draw[black] (a1) -- (b1);
    \draw[red] (b1) -- (a2); \draw[black] (a2) -- (b2);
    \node at (2, -0.9) {\footnotesize javítás előtt: $2$ piros él};
  \end{scope}
  \draw[-{Stealth[scale=1.2]}, thick] (4.7, 0.75) -- (5.5, 0.75);
  \begin{scope}[xshift=6.2cm]
    \node[pt, label=below:{\footnotesize $u$}] (a0) at (0, 0) {};
    \node[pt] (b0) at (0.8, 1.5) {};
    \node[pt] (a1) at (1.6, 0) {};
    \node[pt] (b1) at (2.4, 1.5) {};
    \node[pt] (a2) at (3.2, 0) {};
    \node[pt, label=above:{\footnotesize $v$}] (b2) at (4.0, 1.5) {};
    \draw[red] (a0) -- (b0); \draw[black] (b0) -- (a1); \draw[red] (a1) -- (b1);
    \draw[black] (b1) -- (a2); \draw[red] (a2) -- (b2);
    \node at (2, -0.9) {\footnotesize javítás után: $3$ piros él};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

A 2. lépést addig ismételjük, amíg találunk javító utat. Mivel minden javítás eggyel növeli a párosítás méretét, az eljárás véget ér.

**Ellenőrzés (indirekt).** Tegyük fel, hogy már **nincs több javító út**, de van még egy **fedetlen** $u \in A$ csúcs. Legyen
$$T = \{\, b \in B : b\text{-be el lehet jutni } u\text{-ból javító út kezdeménnyel} \,\}.$$

**Állítás:** $T$ csúcsai mind **fedettek** (van párjuk $A$-ban). Ha volna köztük fedetlen, akkor az $u$-ból oda vezető javító út kezdemény javító út volna — de feltettük, hogy ilyen már nincs.

Legyen $T'$ a $T$-beli csúcsok párjainak halmaza. A párosítás bijekció $T$ és $T'$ között, így $|T'| = |T|$; továbbá $u \notin T'$, hiszen $u$ fedetlen. Nézzük az
$$X = T' \cup \{u\}$$
halmazt.

**Állítás:** $N(T' \cup \{u\}) = T$.

- *Az $u$ szomszédai $T$-ben vannak:* egy $u$-ból induló él maga is egy $1$ élű javító út kezdemény.
- *Egy $v' \in T'$ szomszédai $T$-ben vannak:* legyen $v \in T$ a $v'$ párja. Menjünk $u$-ból $v$-be javító út kezdeménnyel, onnan a piros élen le a $v'$ párjába, majd $v'$-ből egy újabb, fekete élen fel a $v'$ tetszőleges $w$ szomszédjába. Ez is javító út kezdemény (pontosabban: alternáló séta, amelyből alternáló út is kivágható), tehát $w \in T$. (Ha $w = v$, akkor $w \in T$ eleve.)
- *Megfordítva*, $T \subseteq N(X)$: egy $T$-beli csúcsba vezető javító út kezdemény utolsó éle $u$-ból vagy egy $T'$-beli csúcsból indul.

Ekkor viszont
$$|X| = |T'| + 1 = |T| + 1 > |T| = |N(X)|,$$
ami ellentmond a Hall-feltételnek. Tehát ha már nincs javító út, akkor minden $A$-beli csúcs fedett: az algoritmus $A$-t fedő párosítást talált. $\blacksquare$

Az algoritmus akkor is használható, ha a Hall-feltétel nem teljesül: páros gráfban **egy párosítás pontosan akkor maximális, ha nincs hozzá javító út** — ez a maximális párosítás keresésének alapja (magyar módszer, Kőnig Dénes és Egerváry Jenő nyomán). Az egyik irányt már láttuk: ha van javító út, a párosítás növelhető. A másik irány a fenti bizonyításból önmagában csak a Hall-feltétel mellett következik; általában a 48. szakaszban, Kőnig $\nu = \tau$ tételének 1. bizonyításában igazoljuk, ugyanezzel az ábrával: ha nincs javító út, akkor van a párosítással azonos méretű lefogó csúcshalmaz, így nagyobb párosítás nem létezhet.

### A Frobenius-tétel bizonyítása

**$\Rightarrow$.** Egy teljes párosítás bijekciót létesít $A$ és $B$ között, így $|A| = |B|$; és mivel $A$-t is fedi, a Hall-tétel szerint teljesül a Hall-feltétel.

**$\Leftarrow$.** A Hall-tétel szerint van $A$-t fedő párosítás. Ennek $|A|$ éle $|A| = |B|$ különböző $B$-beli csúcsot fed le, vagyis $B$ minden csúcsát: a párosítás teljes. $\blacksquare$

*Megjegyzés: párosítás és mátrixok.* Legyen $|A| = |B| = N$, $A = \{a_1, \dots, a_N\}$, $B = \{b_1, \dots, b_N\}$, és készítsük el az $N \times N$-es **párosítási mátrixot**:
$$m_{ij} = \begin{cases} 1, & \text{ha } (a_i, b_j) \in E(G), \\ 0, & \text{különben.} \end{cases}$$
Egy teljes párosítás minden sorból és minden oszlopból pontosan egy $1$-est választ ki: ez éppen egy **bástyaelhelyezés** — $N$ darab, egymást nem ütő bástya a sakktábla $1$-es mezőin. A determináns kifejtési tagjai $\pm m_{1\sigma(1)} m_{2\sigma(2)} \cdots m_{N\sigma(N)}$ alakúak (ahol $\sigma$ az $\{1, \dots, N\}$ egy permutációja), és egy ilyen tag pontosan akkor nem $0$, ha a $\sigma$ által kijelölt mezőkön mind $1$-es áll. Tehát:

> **Egy $N \times N$-es $0$–$1$ mátrixnak pontosan akkor van nem $0$ kifejtési tagja, ha a hozzá tartozó páros gráfban van teljes párosítás.**

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  thinedge/.style={draw=black!45, thin},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-2.8cm]
    \foreach \t in {-1.05, -0.35, 0.35, 1.05} {
      \draw[thinedge] (\t, -1.05) -- (\t, 1.05);
      \draw[thinedge] (-1.05, \t) -- (1.05, \t);
    }
    \foreach \x/\y in {0/0.7, 0.7/0, -0.7/-0.7} { \draw[pe] (\x, \y) circle (0.27); }
    \foreach \x/\y/\m in {-0.7/0.7/1, 0/0.7/1, 0.7/0.7/0, -0.7/0/0, 0/0/1, 0.7/0/1, -0.7/-0.7/1, 0/-0.7/0, 0.7/-0.7/1} { \node at (\x, \y) {\footnotesize $\m$}; }
    \node at (-1.4, 0.7) {\footnotesize $a_1$};
    \node at (-0.7, 1.35) {\footnotesize $b_1$};
    \node at (-1.4, 0) {\footnotesize $a_2$};
    \node at (0, 1.35) {\footnotesize $b_2$};
    \node at (-1.4, -0.7) {\footnotesize $a_3$};
    \node at (0.7, 1.35) {\footnotesize $b_3$};
    \node[align=center] at (0, -1.99) {\footnotesize a párosítási mátrix és \\ \footnotesize egy bástyaelhelyezés};
  \end{scope}
  \begin{scope}[xshift=2.8cm]
    \node[v] (a1) at (-1.3, -0.9) {$a_1$};
    \node[v] (b1) at (-1.3, 0.9) {$b_1$};
    \node[v] (a2) at (0, -0.9) {$a_2$};
    \node[v] (b2) at (0, 0.9) {$b_2$};
    \node[v] (a3) at (1.3, -0.9) {$a_3$};
    \node[v] (b3) at (1.3, 0.9) {$b_3$};
    \foreach \p/\q in {a1/b2, a2/b3, a3/b1} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {a1/b1, a2/b2, a3/b3} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.99) {\footnotesize ugyanez a páros gráfban: \\ \footnotesize teljes párosítás (piros)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — determináns vagy permanens?** A nem nulla kifejtési tagok előjelesen összeadódva kiolthatják egymást: a csupa $1$-es $2 \times 2$-es mátrix determinánsa $0$, pedig a $K_{2,2}$-ben két teljes párosítás is van. Tehát $\det M \ne 0$-ból következik teljes párosítás létezése, de fordítva nem. Az előjelek nélküli összeg, a **permanens** $\operatorname{per} M = \sum_\sigma \prod_i m_{i\sigma(i)}$ viszont éppen a teljes párosítások **számát** adja meg. (Érdekesség: a determináns gyorsan, Gauss-eliminációval kiszámítható, a permanens kiszámítása viszont nehéz feladat.)

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-2.2cm]
    \node[v] (a1) at (-0.7, -0.6) {$a_1$};
    \node[v] (a2) at (0.7, -0.6) {$a_2$};
    \node[v] (b1) at (-0.7, 0.6) {$b_1$};
    \node[v] (b2) at (0.7, 0.6) {$b_2$};
    \foreach \p/\q in {a1/b1, a2/b2} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {a1/b2, a2/b1} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.4) {\footnotesize a determinánsban: $+1$};
  \end{scope}
  \begin{scope}[xshift=2.2cm]
    \node[v] (a1) at (-0.7, -0.6) {$a_1$};
    \node[v] (a2) at (0.7, -0.6) {$a_2$};
    \node[v] (b1) at (-0.7, 0.6) {$b_1$};
    \node[v] (b2) at (0.7, 0.6) {$b_2$};
    \foreach \p/\q in {a1/b2, a2/b1} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {a1/b1, a2/b2} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.4) {\footnotesize a determinánsban: $-1$};
  \end{scope}
  \node[align=center] at (0, -1.95) {\footnotesize A $K_{2,2}$ két teljes párosítása: a determinánsban kioltják egymást.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

### Általános gráfok teljes párosításai: a Tutte-tétel

> **Algoritmikus példa:** [Tutte-tétel: páratlan komponensek és teljes párosítás](../../algorithms/tutte-tetel.html)

Nem páros gráfokban az „$A$” és „$B$” oldal nem értelmes, mégis meg lehet fogalmazni egy hasonló szükséges és elégséges feltételt. Ha $X \subseteq V(G)$, jelölje
$$c_{\mathrm{ptl}}(X)$$
a $G - X$ gráf (az $X$ csúcsainak és a rájuk illeszkedő éleknek a törlésével kapott gráf) **páratlan csúcsszámú komponenseinek** a számát.

> **Tétel (Tutte-tétel).** A $G$ gráfban pontosan akkor van teljes párosítás, ha
> $$\forall X \subseteq V(G): \quad c_{\mathrm{ptl}}(X) \le |X|.$$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  pt/.style={circle, draw=black, fill=black, inner sep=1.2pt},
  comp/.style={draw=black!60, rounded corners=6pt},
  medge/.style={draw=black, thick}
]
  \draw[comp, fill=black!6] (2.2, 3.0) ellipse (1.6 and 0.55);
  \node at (4.2, 3.0) {$X$};
  \foreach \i/\x in {1/1.2, 2/1.9, 3/2.6, 4/3.2} { \node[pt] (x\i) at (\x, 3.0) {}; }
  % páratlan komponensek
  \draw[comp] (0.0, 0.8) ellipse (0.45 and 0.75);
  \draw[comp] (1.3, 0.8) ellipse (0.45 and 0.75);
  \draw[comp] (2.6, 0.8) ellipse (0.45 and 0.75);
  \node[pt] (p1) at (0.0, 1.3) {}; \node[pt] at (-0.15, 0.7) {}; \node[pt] at (0.15, 0.3) {};
  \node[pt] (p2) at (1.3, 1.3) {};
  \node[pt] (p3) at (2.6, 1.3) {}; \node[pt] at (2.45, 0.7) {}; \node[pt] at (2.75, 0.7) {}; \node[pt] at (2.45, 0.25) {}; \node[pt] at (2.75, 0.25) {};
  \draw[medge] (p1) -- (x1); \draw[medge] (p2) -- (x2); \draw[medge] (p3) -- (x3);
  % páros komponensek
  \draw[comp, dashed] (4.2, 0.8) ellipse (0.45 and 0.75);
  \node[pt] at (4.05, 1.1) {}; \node[pt] at (4.35, 1.1) {}; \node[pt] at (4.05, 0.5) {}; \node[pt] at (4.35, 0.5) {};
  \node[align=left, anchor=west] at (5.0, 1.0) {\footnotesize páratlan csúcsszámú komponensek (folytonos)\\ \footnotesize páros csúcsszámú komponens (szaggatott)};
  \node at (2.4, -0.5) {\footnotesize Minden páratlan komponensből legalább egy párosításél vezet $X$-be.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

**$\Rightarrow$ (a feltétel szükséges).** Legyen $M$ egy teljes párosítás és $X \subseteq V(G)$. Egy teljes párosítás élei háromféle helyen futhatnak: **$X$-en belül**, **egy komponensen belül**, vagy **egy komponens és $X$ között** — két különböző komponens között nem, hiszen $G - X$ különböző komponensei között nincs él. Egy páratlan csúcsszámú komponens csúcsait nem lehet a komponensen belül mind párba állítani, így minden páratlan komponensből **legalább egy párosításél vezet $X$-be**. Ezek az élek csupa különböző $X$-beli csúcsba vezetnek (a párosítás élei diszjunktak), tehát $c_{\mathrm{ptl}}(X) \le |X|$. $\blacksquare$

**$\Leftarrow$.** Ezt az irányt az előadáson nem bizonyítottuk.

::: kiegeszites
**Kiegészítés — a Tutte-tétel elégségességi irányának bizonyítása** (Lovász László gondolatmenete). Mondjuk, hogy $G$ teljesíti a **(T) feltételt**, ha minden $X \subseteq V(G)$-re $c_{\mathrm{ptl}}(X) \le |X|$. Tegyük fel, hogy $G$ teljesíti (T)-t; megmutatjuk, hogy van teljes párosítása.

*Előkészítés.* $X = \emptyset$-ra (T) szerint $G$-nek nincs páratlan csúcsszámú komponense, így $n$ páros. Ha $G$-hez hozzáveszünk egy $e$ élt, (T) teljesül marad: minden $X$-re a $G + e - X$ komponensei a $G - X$ komponenseiből úgy keletkeznek, hogy legfeljebb kettő összeolvad, és két páratlan összeolvadásából páros, egy páratlan és egy páros összeolvadásából páratlan, két páros összeolvadásából páros komponens lesz; a páratlan komponensek száma tehát nem nő. Ha $G$-nek nincs teljes párosítása, adjunk hozzá éleket, ameddig csak lehet úgy, hogy továbbra se legyen teljes párosítás; mivel a $K_n$-nek ($n$ páros) van teljes párosítása, ez egy $G^*$ gráfnál megáll. $G^*$ teljesíti (T)-t, nincs teljes párosítása, de **bármely új él hozzávételével lesz**. Elég tehát megmutatni, hogy ilyen $G^*$ nem létezik; a továbbiakban $G$ helyett $G^*$-ot írunk $G$-nek.

Legyen $U$ azon csúcsok halmaza, amelyek **minden más csúccsal szomszédosak**.

*1. eset: $G - U$ minden komponense teljes gráf.* Ekkor teljes párosítást készítünk. A páros csúcsszámú komponensek csúcsait a komponensen belül párba állítjuk (teljes gráf). Minden páratlan komponensből egy csúcs kivételével ugyanígy járunk el, a kimaradó csúcsot pedig egy-egy **különböző** $U$-beli csúccsal párosítjuk — ez (T) szerint lehetséges ($c_{\mathrm{ptl}}(U) \le |U|$), hiszen $U$ csúcsai mindenkivel szomszédosak. Az $U$-ban megmaradó $|U| - c_{\mathrm{ptl}}(U)$ csúcs száma páros (mert $n$ páros, és $n \equiv |U| + c_{\mathrm{ptl}}(U) \pmod 2$), és $U$ teljes gráfot feszít, így ezek is párba állíthatók. Ez teljes párosítás — ellentmondás.

*2. eset: $G - U$ valamelyik komponense nem teljes gráf.* Egy összefüggő, nem teljes gráfban van két nem szomszédos csúcs, amelyek távolsága $2$; így vannak olyan $a, b, c \notin U$ csúcsok, hogy $ab, bc \in E(G)$, de $ac \notin E(G)$. Mivel $b \notin U$, van olyan $d$ csúcs, hogy $bd \notin E(G)$ ($d \ne a, c$, mert azok $b$ szomszédai). A $G^*$ maximalitása miatt $G + ac$-nek van egy $M_1$, $G + bd$-nek egy $M_2$ teljes párosítása. Nyilván $ac \in M_1$ és $bd \in M_2$ (különben $G$-nek volna teljes párosítása).

Legyen $P$ egy olyan, $G$-ben haladó, **leghosszabb** út, amely $d$-ből indul a $d$-re illeszkedő $M_1$-éllel, és amelynek élei felváltva $M_1$-, illetve $M_2$-beliek. (A $d$-n átmenő $M_1$-él nem $ac$, hiszen $d \ne a, c$, tehát $G$-beli.) Minden csúcsra pontosan egy $M_1$- és egy $M_2$-él illeszkedik, így $P$ csak úgy akadhat el, hogy a következő él $G$-n kívüli ($ac$ vagy $bd$), vagy visszavezet $P$ egy csúcsába — ez utóbbi csak $d$ lehet ($P$ belső csúcsainak mindkét éle már $P$-n van), és ekkor az él $d$ $M_2$-éle, $bd$. Tehát $P$ az $a$, a $c$ vagy a $b$ csúcsban végződik.

- *$P$ a $b$-ben végződik.* Ekkor $P$ utolsó éle $M_1$-beli ($b$ $M_2$-éle a $bd \notin E(G)$). A $C = P + bd$ kör élei felváltva $M_1$- és $M_2$-beliek. Legyen $M = (M_2 \setminus E(C)) \cup (M_1 \cap E(C))$: ez teljes párosítás, és $bd$-t nem tartalmazza (az $C$-n van, de $M_1$-ben nincs), $ac$-t sem ($P \subseteq G$). Tehát $M$ a $G$ teljes párosítása — ellentmondás.
- *$P$ az $a$-ban vagy a $c$-ben végződik*, mondjuk $c$-ben (a két eset szimmetrikus, hiszen $ab$ és $bc$ is él). Ekkor $P$ utolsó éle $M_2$-beli. A $b$ nincs rajta $P$-n: ha rajta volna, csak az $M_1$-élén érhettünk volna oda (az $M_2$-éle nem $G$-beli), és ott $P$-nek véget kellett volna érnie. Így $C = P + cb + bd$ kör, amelyen $M_2$-beli és nem $M_2$-beli élek váltakoznak (a $c$-be érkező $M_2$-élt a $cb$ él, azt a $bd \in M_2$, azt a $d$-ből induló $M_1$-él követi). Legyen $M = (M_2 \setminus E(C)) \cup (E(C) \setminus M_2)$: ez teljes párosítás, és minden éle $G$-beli ($bd \in M_2 \cap E(C)$ kikerült, $cb \in E(G)$). Ellentmondás.

Minden esetben ellentmondásra jutottunk, tehát (T) teljesülése esetén $G$-nek van teljes párosítása. $\blacksquare$
:::

### Reguláris páros gráfok

> **Tétel.** Minden $r$-reguláris ($r \ge 1$) páros gráfban van teljes párosítás.

(Emlékeztetőül: $r$-reguláris, ha minden csúcs foka $r$.)

*Bizonyítás.* Legyen a gráf $G(A, B)$. A Frobenius-tételt alkalmazzuk.

1. **$|A| = |B|$.** Hány éle van a gráfnak? Minden él pontosan egy $A$-beli és egy $B$-beli csúcsra illeszkedik. Az $A$ szemszögéből $|A| \cdot r$ él van, a $B$ szemszögéből $|B| \cdot r$, tehát $|A| \cdot r = |B| \cdot r$, és $r \ge 1$ miatt $|A| = |B|$.
2. **A Hall-feltétel.** Legyen $X \subseteq A$. Az $X$-ből induló élek száma $|X| \cdot r$, és ezek mind $N(X)$-be vezetnek. Az $N(X)$ csúcsaira összesen $|N(X)| \cdot r$ él illeszkedik, ezek között vannak az $X$ és $N(X)$ közötti élek is. Tehát
$$|X| \cdot r = (X \text{ és } N(X) \text{ közötti élek száma}) \le |N(X)| \cdot r,$$
azaz $|X| \le |N(X)|$. $\blacksquare$

(A bizonyítás többszörös élek esetén is működik.)

*Megjegyzés.* Kell, hogy $G$ páros gráf legyen: az ötszög ($C_5$) $2$-reguláris, de nincs benne teljes párosítás (páratlan sok csúcsa van).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  pto/.style={circle, draw=black!50, fill=white, inner sep=1.8pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \node[pt] (v2) at (1.14, 0.37) {};
  \node[pt] (v3) at (0.71, -0.97) {};
  \node[pt] (v4) at (-0.71, -0.97) {};
  \node[pt] (v5) at (-1.14, 0.37) {};
  \node[pto] (v1) at (0, 1.2) {};
  \foreach \p/\q in {v1/v2, v3/v4, v5/v1} { \draw[edge] (\p) -- (\q); }
  \foreach \p/\q in {v2/v3, v4/v5} { \draw[pe] (\p) -- (\q); }
  \node at (0, 1.6) {\footnotesize fedetlen};
  \node[align=center] at (0, -1.55) {\footnotesize A $C_5$ egy maximális párosítása: egy csúcs mindig kimarad.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

**Mi köze ennek a gráfparaméterekhez?** A maximális párosítás élszáma $\nu(G)$, és teljes párosítás pontosan akkor van, ha $\nu(G) = \frac{n}{2}$. A tétel tehát azt mondja, hogy $r$-reguláris páros gráfra ($r \ge 1$) $\nu(G) = \frac{n}{2}$. Egy másik paraméterrel, az élkromatikus számmal is szoros a kapcsolat:

> **Tétel.** Minden $r$-reguláris páros gráfban $\chi_e = r$.

*Bizonyítás.* $\chi_e \ge \Delta = r$ mindig igaz (egy csúcs $r$ éle csupa különböző színt kap). A felső becsléshez élszínezést készítünk; ebben **minden színosztály egy párosítás**. Az előző tétel szerint létezik teljes párosítás: ennek éleit színezzük **pirossal**, és töröljük ki őket. Minden csúcsról pontosan egy él tűnt el, így egy $(r-1)$-reguláris páros gráf marad. Ha $r - 1 \ge 1$, ebben is van teljes párosítás: ennek éleit színezzük a **második** színnel, és így tovább. A harmadik, …, $r$-edik szín után minden él színt kap, és az azonos színű élek páronként diszjunktak. Tehát $\chi_e \le r$. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  se/.style={draw=orange!80!black, very thick, dotted}
]
  \begin{scope}[xshift=-2.6cm]
    \node[v] (a0) at (-1.5, -0.8) {$a_1$};
    \node[v] (b0) at (-1.5, 0.8) {$b_1$};
    \node[v] (a1) at (-0.5, -0.8) {$a_2$};
    \node[v] (b1) at (-0.5, 0.8) {$b_2$};
    \node[v] (a2) at (0.5, -0.8) {$a_3$};
    \node[v] (b2) at (0.5, 0.8) {$b_3$};
    \node[v] (a3) at (1.5, -0.8) {$a_4$};
    \node[v] (b3) at (1.5, 0.8) {$b_4$};
    \foreach \p/\q in {a0/b0, a1/b1, a2/b2, a3/b3} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {a0/b1, a1/b2, a2/b3, a3/b0} { \draw[ke] (\p) -- (\q); }
    \foreach \p/\q in {a0/b2, a1/b3, a2/b0, a3/b1} { \draw[se] (\p) -- (\q); }
    \node[align=center] at (0, -1.5) {\footnotesize a $3$-reguláris gráf $3$ színnel};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[v] (a0) at (-1.5, -0.8) {$a_1$};
    \node[v] (b0) at (-1.5, 0.8) {$b_1$};
    \node[v] (a1) at (-0.5, -0.8) {$a_2$};
    \node[v] (b1) at (-0.5, 0.8) {$b_2$};
    \node[v] (a2) at (0.5, -0.8) {$a_3$};
    \node[v] (b2) at (0.5, 0.8) {$b_3$};
    \node[v] (a3) at (1.5, -0.8) {$a_4$};
    \node[v] (b3) at (1.5, 0.8) {$b_4$};
    \foreach \p/\q in {a0/b0, a1/b1, a2/b2, a3/b3} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.5) {\footnotesize 1. teljes párosítás (piros)};
  \end{scope}
  \begin{scope}[xshift=-2.6cm, yshift=-3.2cm]
    \node[v] (a0) at (-1.5, -0.8) {$a_1$};
    \node[v] (b0) at (-1.5, 0.8) {$b_1$};
    \node[v] (a1) at (-0.5, -0.8) {$a_2$};
    \node[v] (b1) at (-0.5, 0.8) {$b_2$};
    \node[v] (a2) at (0.5, -0.8) {$a_3$};
    \node[v] (b2) at (0.5, 0.8) {$b_3$};
    \node[v] (a3) at (1.5, -0.8) {$a_4$};
    \node[v] (b3) at (1.5, 0.8) {$b_4$};
    \foreach \p/\q in {a0/b1, a1/b2, a2/b3, a3/b0} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -1.5) {\footnotesize 2. teljes párosítás (kék)};
  \end{scope}
  \begin{scope}[xshift=2.6cm, yshift=-3.2cm]
    \node[v] (a0) at (-1.5, -0.8) {$a_1$};
    \node[v] (b0) at (-1.5, 0.8) {$b_1$};
    \node[v] (a1) at (-0.5, -0.8) {$a_2$};
    \node[v] (b1) at (-0.5, 0.8) {$b_2$};
    \node[v] (a2) at (0.5, -0.8) {$a_3$};
    \node[v] (b2) at (0.5, 0.8) {$b_3$};
    \node[v] (a3) at (1.5, -0.8) {$a_4$};
    \node[v] (b3) at (1.5, 0.8) {$b_4$};
    \foreach \p/\q in {a0/b2, a1/b3, a2/b0, a3/b1} { \draw[se] (\p) -- (\q); }
    \node[align=center] at (0, -1.5) {\footnotesize 3. teljes párosítás (narancs)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

Ez Kőnig élszínezési tételének (36. szakasz: páros gráfra $\chi'(G) = \Delta(G)$) a reguláris speciális esete. Egy tetszőleges páros gráf egyébként kiegészíthető $\Delta$-reguláris páros (multi)gráffá, így a fenti bizonyításból a Kőnig-tétel is következik.

## 48. A deficites Hall-tétel és a Kőnig-tétel

> **Algoritmikus példa:** [Magyar módszer, deficites Hall- és Kőnig-tétel (ν = τ)](../../algorithms/parositas-hall-konig.html)

A Hall-tétel megmondja, mikor van $A$-t fedő párosítás. De mi a helyzet, ha a Hall-feltétel **nem** teljesül? Ekkor nincs $A$-t fedő párosítás — de mekkora a legnagyobb? A válasz meglepően pontos: a Hall-feltétel „hiánya” éppen a fedetlenül maradó csúcsok számát adja meg.

> **Definíció.** A $G(A, B)$ páros gráfban egy $X \subseteq A$ halmaz **hiánya** (deficitje) $|X| - |N(X)|$. A gráf hiánya
> $$d = \max_{X \subseteq A}\big(|X| - |N(X)|\big).$$

Mivel $X = \emptyset$-ra a hiány $0$, mindig $d \ge 0$; a Hall-feltétel pontosan azt jelenti, hogy $d = 0$. Ha a Hall-feltétel „$d$ híján” teljesül, vagyis minden $X \subseteq A$-ra $|N(X)| \ge |X| - d$, akkor a következő tétel szerint majdnem teljes a siker: csak $d$ csúcs marad ki.

> **Tétel (deficites Hall-tétel, Kőnig Dénes).** A $G(A, B)$ páros gráfban
> $$\nu(G) = |A| - d = |A| - \max_{X \subseteq A}\big(|X| - |N(X)|\big).$$

*Bizonyítás.* **$\nu \le |A| - d$.** Legyen $X$ egy $d$ hiányú halmaz, és $M$ egy tetszőleges párosítás. Az $X$-nek csak $N(X)$-beli csúcsokkal lehet párja, és ezek a párok különbözők, így $X$-ből legfeljebb $|N(X)|$ csúcs fedett. Legalább $|X| - |N(X)| = d$ csúcsa tehát fedetlen, vagyis $|M| \le |A| - d$.

**$\nu \ge |A| - d$.** Vegyünk hozzá $B$-hez $d$ új csúcsot, és mindegyiket kössük össze $A$ összes csúcsával. Az új $G'$ gráfban minden nemüres $X \subseteq A$-ra
$$|N_{G'}(X)| = |N(X)| + d \ge |X|,$$
mert $d$ a hiányok maximuma. $G'$ tehát teljesíti a Hall-feltételt, így van benne $A$-t fedő $M'$ párosítás. Ennek legfeljebb $d$ éle megy új csúcsba; ezeket elhagyva $G$-nek egy legalább $|A| - d$ élű párosítását kapjuk. $\blacksquare$

*Példa.* Legyen $A = \{a_1, a_2, a_3, a_4\}$, $B = \{b_1, b_2, b_3\}$, és az élek $a_1b_1$, $a_2b_1$, $a_3b_1$, $a_4b_2$, $a_4b_3$. Az $X = \{a_1, a_2, a_3\}$ halmazra $N(X) = \{b_1\}$, a hiány $2$; nagyobb hiány nincs. A tétel szerint $\nu = 4 - 2 = 2$, és valóban: az $a_1b_1$, $a_4b_2$ párosítás maximális.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  set/.style={draw=black!45, dashed, rounded corners=6pt}
]
  \draw[set] (-2.75, -1.35) rectangle (0.75, -0.45);
  \draw[set] (-1.45, 0.45) rectangle (-0.55, 1.35);
  \node[v] (a1) at (-2.3, -0.9) {$a_1$};
  \node[v] (a2) at (-1, -0.9) {$a_2$};
  \node[v] (a3) at (0.3, -0.9) {$a_3$};
  \node[v] (a4) at (2, -0.9) {$a_4$};
  \node[v] (b1) at (-1, 0.9) {$b_1$};
  \node[v] (b2) at (1.4, 0.9) {$b_2$};
  \node[v] (b3) at (2.6, 0.9) {$b_3$};
  \foreach \p/\q in {a1/b1, a4/b2} { \draw[pe] (\p) -- (\q); }
  \foreach \p/\q in {a2/b1, a3/b1, a4/b3} { \draw[edge] (\p) -- (\q); }
  \node at (-3.1, -0.9) {\footnotesize $X$};
  \node at (-2.05, 0.9) {\footnotesize $N(X)$};
  \node at (3.6, 0.9) {\footnotesize $B$};
  \node at (3.6, -0.9) {\footnotesize $A$};
  \node[align=center] at (0.2, -2.24) {\footnotesize Az $X$ három csúcsának összesen egy szomszédja van, ezért közülük kettő fedetlen marad: \\ \footnotesize $\nu = 4 - 2 = 2$ (egy maximális párosítás pirossal).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Kőnig tétele: $\nu = \tau$ páros gráfokban

A 46. szakaszban láttuk, hogy minden gráfban $\nu \le \tau$ és (izolált csúcs nélkül) $\alpha \le \rho$. Általános gráfban itt nem mindig áll fenn egyenlőség: a háromszögben $\nu = 1$, de $\tau = 2$. Páros gráfokban azonban mindkét egyenlőtlenség egyenlőséggel teljesül.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-2.2cm]
    \node[pt] (a) at (-1, -0.6) {};
    \node[pt] (b) at (1, -0.6) {};
    \node[pt] (c) at (0, 1) {};
    \draw[pe] (a) -- (b);
    \foreach \p/\q in {b/c, c/a} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.39) {\footnotesize $\nu = 1$: bármely két élnek \\ \footnotesize van közös csúcsa};
  \end{scope}
  \begin{scope}[xshift=2.2cm]
    \node[pt] (c) at (0, 1) {};
    \node[ptr] (a) at (-1, -0.6) {};
    \node[ptr] (b) at (1, -0.6) {};
    \foreach \p/\q in {a/b, b/c, c/a} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.39) {\footnotesize $\tau = 2$: egy csúcs nem fogja \\ \footnotesize le a szemközti élt};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Tétel (Kőnig Dénes, 1931).** Minden páros gráfban a független élek maximális száma egyenlő az éleket lefogó csúcsok minimális számával:
> $$\nu(G) = \tau(G).$$

*1. bizonyítás (a Hall-tétel bizonyításának ábrájával).* A $\nu \le \tau$ irány minden gráfra igaz, elég tehát egy $\nu$ méretű lefogó csúcshalmazt találni (ez $\tau \le \nu$-t ad).

Tekintsük a $G(A, B)$ páros gráfban a javító utas algoritmus végén kapott maximális, $M$ párosítást (amikor már nincs javító út; az alábbi gondolatmenet egyben azt is igazolja, hogy $|M| = \nu$). Jelölje $U$ az $A$-beli fedetlen csúcsok halmazát, és tekintsük azokat a $B$-beli csúcsokat, amelyekbe $U$-ból javító út kezdeménnyel (alternáló úttal) el lehet jutni — legyen ez a halmaz $B_1$ (ahogy a 47. szakaszban a $T$ halmazt képeztük, csak most $U$ összes csúcsából kiindulva), a belőlük $M$-éleken elérhető $A$-beli párok halmaza pedig $A_1$.

- **$B_1$ minden csúcsának van párja:** ha valamelyik $b \in B_1$ fedetlen volna, akkor egy $U$-beli csúcsból oda vezető javító út kezdemény maga javító út volna, és tovább javíthatnánk a párosítást — ellentmondás azzal, hogy már nincs javító út. Így $|A_1| = |B_1|$.
- Legyen $A_2$ a **többi** fedett $A$-beli csúcs halmaza (vagyis $A \setminus (A_1 \cup U)$). A párosítás $|M|$ éle közül $|A_1| = |B_1|$ él fut $A_1$ és $B_1$ között, a maradék $|M| - |B_1|$ él pedig $A_2$ és $B \setminus B_1$ között.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.5pt},
  nedge/.style={draw=black!45, thin},
  medge/.style={draw=black, very thick},
  cover/.style={draw=red!75!black, thick, rounded corners=6pt}
]
  % B osztaly
  \draw[rounded corners=8pt, draw=black!55] (-0.4, 2.0) rectangle (5.4, 2.8);
  \node at (-0.8, 2.4) {$B$};
  % A osztaly
  \draw[rounded corners=8pt, draw=black!55] (-0.4, -0.4) rectangle (5.4, 0.4);
  \node at (-0.8, 0) {$A$};

  % Fedett csucsok: A2 (balra, 1 db), A1 (kozepen, 3 db)
  \node[pt] (a0) at (0.2, 0) {}; \node[pt] (b0) at (0.2, 2.4) {};
  \node[pt] (a1) at (1.1, 0) {}; \node[pt] (b1) at (1.1, 2.4) {};
  \node[pt] (a2) at (1.9, 0) {}; \node[pt] (b2) at (1.9, 2.4) {};
  \node[pt] (a3) at (2.7, 0) {}; \node[pt] (b3) at (2.7, 2.4) {};

  % Fedetlen A-beliek (U) es tobbi B-beliek
  \node[pt] (u1) at (3.9, 0) {};
  \node[pt] (u2) at (4.7, 0) {};
  \node[pt] (b4) at (3.9, 2.4) {};
  \node[pt] (b5) at (4.9, 2.4) {};

  % Nem parositasi elek (javito ut kezdemenyek)
  \draw[nedge] (u1) -- (b1);
  \draw[nedge] (u1) -- (b2);
  \draw[nedge] (u2) -- (b2);
  \draw[nedge] (a1) -- (b3);

  % Parositasi elek
  \draw[medge] (a0) -- (b0);
  \draw[medge] (a1) -- (b1);
  \draw[medge] (a2) -- (b2);
  \draw[medge] (a3) -- (b3);

  % U korbekeritve
  \draw[rounded corners=5pt, draw=black!65] (3.55, -0.26) rectangle (5.05, 0.26);
  \node at (4.3, -0.75) {\footnotesize $U$ (fedetlenek)};
  \draw[|<->|, >=Stealth, thin] (0.0, -0.55) -- (2.9, -0.55) node[midway, below=3pt] {\footnotesize $|M|$ db párosításbeli él};

  % Piros lefogó halmaz: B1 (B-ben b1..b3) és A2 (A-ban a0)
  \draw[cover] (0.8, 2.12) rectangle (3.0, 2.68);
  \draw[cover] (-0.1, -0.25) rectangle (0.5, 0.25);
  \node[red!75!black] at (1.9, 3.05) {\footnotesize $B_1$};
  \node[red!75!black] at (0.2, 0.65) {\footnotesize $A_2$};

  \node[align=left, anchor=west] at (5.7, 2.4) {\footnotesize $U$-ból jav. út kezdeményekkel\\ \footnotesize elérhető $B$-beliek ($B_1$) — mindnek van párja};
  \node[align=left, anchor=west] at (5.7, 0.0) {\footnotesize A piros keretben jelölt $L = A_2 \cup B_1$ halmaz\\ \footnotesize mérete $|M|$, és lefogó csúcshalmaz};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Vegyük az
$$L = A_2 \cup B_1$$
csúcshalmazt!

- **Mérete pontosan $|M|$:** $A_2$ és $B_1$ diszjunktak, és mindegyik $M$-beli élnek pontosan egyik végpontja van $L$-ben ($A_1$ és $B_1$ között a $B_1$-beli, $A_2$ és $B \setminus B_1$ között az $A_2$-beli), így $|L| = |A_2| + |B_1| = |M|$.
- **$L$ lefogó csúcshalmaz:** egy $ab$ él ($a \in A$, $b \in B$) esetén ha $a \in A_2$, az $a$ pont lefogja. Ha $a \in U \cup A_1$, akkor $a$-ba el lehet jutni $U$-ból (ha $a \in U$, $0$ hosszú úttal; ha $a \in A_1$, a párján át $M$-beli élen). Ha az $ab$ él nem párosításbeli, akkor az utat folytatva $b$-be is eljutunk $U$-ból (ha $b$ már szerepelt az úton, eleve $b \in B_1$; különben a meghosszabbított út vezet $b$-be), tehát $b \in B_1 \subseteq L$; ha pedig $ab \in M$, akkor $a \in A_1$ párja éppen $b \in B_1 \subseteq L$. Tehát minden él legalább egyik végpontja $L$-ben van.

Következésképpen $\tau \le |L| = |M| \le \nu$, és mivel $\nu \le \tau$, kapjuk, hogy $\nu = \tau = |M|$ (vagyis $M$ valóban maximális párosítás, és $\nu = \tau$). $\blacksquare$

*2. bizonyítás (a deficites Hall-tételből).* Legyen $G = G(A, B)$, és $X \subseteq A$ egy maximális, $d$ hiányú halmaz. Legyen $L = (A \setminus X) \cup N(X)$. Egy $ab$ él ($a \in A$, $b \in B$) esetén ha $a \notin X$, akkor $a \in L$; ha $a \in X$, akkor $b \in N(X) \subseteq L$. Tehát
$$\tau \le |L| = |A| - |X| + |N(X)| = |A| - d = \nu,$$
és $\nu \le \tau$ miatt $\nu = \tau$. $\blacksquare$

A Gallai-tétel két egyenletét ($\alpha + \tau = n$ és $\rho + \nu = n$) összevetve azonnal adódik a párja:

> **Következmény.** Ha $G$ izolált csúcs nélküli páros gráf, akkor $\alpha(G) = \rho(G)$: a független csúcsok maximális száma egyenlő a csúcsokat lefedő élek minimális számával.

*Bizonyítás.* Mivel $\alpha + \tau = n$ és $\rho + \nu = n$, valamint a Kőnig-tétel szerint $\tau = \nu$, kapjuk, hogy $\alpha = n - \tau = n - \nu = \rho$. $\blacksquare$

**Mátrixos alak.** A 47. szakasz párosítási mátrixával (most tetszőleges $p \times q$ méretben) Kőnig tétele így szól: *egy $0$–$1$ mátrixban a független (semelyik kettő nem egy sorban vagy oszlopban álló) $1$-esek maximális száma egyenlő azon sorok és oszlopok minimális számával, amelyek együtt az összes $1$-est lefedik.* A sorok és oszlopok a csúcsok, az $1$-esek az élek, a független $1$-esek a párosítás, a lefedő sorok és oszlopok a lefogó csúcshalmaz.

## 49. Stabil párosítások

> **Algoritmikus példa:** [Stabil párosítások: Gale–Shapley (Leányvásár) & blokkoló párok](../../algorithms/stabil-parositas.html)

Eddig a párosításnál csak az számított, hogy két csúcs **összeköthető**-e. A valóságban a résztvevőknek gyakran **preferenciáik** is vannak: nem mindegy, kivel kerülnek párba.

> **Feladat (stabil házasság).** Adott $n$ nő ($X_1, X_2, \dots, X_n$) és $n$ férfi ($Y_1, Y_2, \dots, Y_n$). Mindenkinek van egy szigorú (holtverseny nélküli) **preferencialistája** a másik nem tagjairól: azt, hogy $X_i$ a saját listáján $Y_j$-t előrébb sorolja $Y_k$-nál („preferálja $Y_j$-t $Y_k$-hoz képest”), így jelöljük:
> $$Y_j >_{X_i} Y_k.$$
> Keressünk olyan teljes párosítást, amelyben ez a rendszer stabil!

> **Definíció.** Legyen adott egy teljes párosítás. A párosítás **instabil**, ha van egy olyan „kölcsönös él” (blokkoló pár), amely erősebb preferencia, mint külön-külön a jelenlegi párjuk: vagyis léteznek olyan $(X_i, Y_j)$ és $(X_k, Y_l)$ párok, amelyekre
> $$Y_l >_{X_i} Y_j \quad \text{és} \quad X_i >_{Y_l} X_k.$$
> A párosítás **stabil**, ha nincs ilyen instabilitás.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  match/.style={draw=black, very thick},
  block/.style={draw=black, dashed, thick}
]
  \draw[rounded corners=8pt, draw=black!50] (-0.5, 1.5) rectangle (2.5, 2.3);
  \draw[rounded corners=8pt, draw=black!50] (-0.5, -0.3) rectangle (2.5, 0.5);
  \node[pt, label=above:{\footnotesize $X_i$}] (xi) at (0.3, 1.9) {};
  \node[pt, label=above:{\footnotesize $X_k$}] (xk) at (1.7, 1.9) {};
  \node[pt, label=below:{\footnotesize $Y_j$}] (yj) at (0.3, 0.1) {};
  \node[pt, label=below:{\footnotesize $Y_l$}] (yl) at (1.7, 0.1) {};
  \draw[match] (xi) -- (yj);
  \draw[match] (xk) -- (yl);
  \draw[block] (xi) -- (yl);
  \node[align=left, anchor=west] at (3.0, 1.0) {\footnotesize Instabilitás: $Y_l >_{X_i} Y_j$ és $X_i >_{Y_l} X_k$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Egy ilyen $(X_i, Y_l)$ pár tagjai „otthagynák” a jelenlegi párjukat egymásért, a párosítás tehát nem tartós. Gráfelméleti nyelven: a $K_{n,n}$ teljes páros gráf minden csúcsánál adott a szomszédok egy sorrendje, és olyan teljes párosítást keresünk, amelyhez nincs a fenti értelemben kölcsönösen jobb él. Egyáltalán nem nyilvánvaló, hogy ilyen mindig létezik — a megfelelő „nem kétosztályú” feladatban (szobatárs-probléma) nem is mindig létezik.

> **Tétel (Gale–Shapley, 1962).** Mindig létezik stabil (teljes) párosítás.

A bizonyítás egy algoritmus — a **leányvásár** (más néven **késleltetett elfogadási** vagy **leánykérő**) **algoritmus**:

1. Minden körben (egymás után) minden olyan férfi, akinek még nincs lebegtetett párja, megkéri a saját preferencialistáján az első olyan nőnek a kezét, aki őt még nem utasította vissza.
2. Ha a megkért nőnek még nem volt párja, akkor a kérőt **lebegteti** (ideiglenesen megtartja). Ha már volt lebegtetett párja, akkor a kettő közül a rosszabbat **elutasítja**, a jobbat pedig **lebegteti tovább**.
3. Ha még nincs mindenkinek lebegtetett párja, visszatérünk az 1. lépéshez. Az eljárás akkor ér véget, amikor már mindenkinek van lebegtetett párja — ezek lesznek a végleges házasságok.

*Bizonyítás.* **Véges:** A listák végesek, és minden körben új nőnek a kezét kérik meg a férfiak a saját listájukról; legfeljebb $n^2$ kérés történhet, tehát az algoritmus véget ér.

**Mindenki párt kap:** Egy nő, aki már kapott ajánlatot, a továbbiakban mindig lebegtet valakit (csak jobbra cserél). Ha egy férfit mind az $n$ nő elutasítana, akkor mind az $n$ nőnek volna tőle különböző lebegtetett párja — de csak $n - 1$ másik férfi van, ami ellentmondás. A kapott párosítás tehát teljes.

**Állítás: a kapott párosítás stabil.** *Indirekt bizonyítás.* Tegyük fel, hogy nem stabil: léteznek olyan $(X, Y)$ és $(A, B)$ párok ($X, A$ nők; $Y, B$ férfiak), amelyekre
$$B >_X Y \quad \text{és} \quad X >_B A.$$
Mivel $X >_B A$, a $B$ férfi a listáján $X$-et $A$ előtt kereste fel, tehát **előbb kérte meg $X$-et, mint $A$-t**. Mivel a végén $B$ párja $A$ lett (és nem $X$), egy idő után már nem lebegett $B$ az $X$ nőnél: $X$ elutasította őt, mert jött egy ($X$ szerint) jobb férfi, mint $B$. Mivel $X$ az algoritmus során egyre jobbakat lebegtet, végül úgy fogadta el $Y$-t, hogy
$$Y >_X B.$$
Ez ellentmond a $B >_X Y$ feltevésnek. Nincs tehát instabilitás ebben a rendszerben. $\blacksquare$

*Példa.* Férfiak: $Y_1, Y_2, Y_3$; nők: $X_1, X_2, X_3$. A preferenciák (balról jobbra csökkenő sorrendben):

| | 1. | 2. | 3. |
|:-:|:-:|:-:|:-:|
| $Y_1$ | $X_1$ | $X_2$ | $X_3$ |
| $Y_2$ | $X_1$ | $X_3$ | $X_2$ |
| $Y_3$ | $X_2$ | $X_1$ | $X_3$ |
| $X_1$ | $Y_3$ | $Y_2$ | $Y_1$ |
| $X_2$ | $Y_1$ | $Y_3$ | $Y_2$ |
| $X_3$ | $Y_1$ | $Y_2$ | $Y_3$ |

1. kör: $Y_1$ és $Y_2$ az $X_1$-et, $Y_3$ az $X_2$-t kéri meg. $X_1$ lebegteti $Y_2$-t és elutasítja $Y_1$-et ($Y_2 >_{X_1} Y_1$); $X_2$ lebegteti $Y_3$-at.
2. kör: $Y_1$ az $X_2$-t kéri meg; $X_2$ jobban szereti $Y_1$-et, mint $Y_3$-at ($Y_1 >_{X_2} Y_3$), tehát $Y_1$-et lebegteti tovább, $Y_3$-at elutasítja.
3. kör: $Y_3$ az $X_1$-et kéri meg; $X_1$ jobban szereti $Y_3$-at, mint $Y_2$-t ($Y_3 >_{X_1} Y_2$), ezért $Y_3$-at lebegteti tovább, $Y_2$-t elutasítja.
4. kör: $Y_2$ az $X_3$-at kéri meg, akinek még nincs párja, és $X_3$ lebegteti. Ezzel mindenkinek van lebegtetett párja, így létrejönnek a házasságok.

Az eredmény: $(X_1, Y_3)$, $(X_2, Y_1)$, $(X_3, Y_2)$. Ellenőrizzük: $Y_1$ jobban szeretné $X_1$-et, de $X_1$-nek $Y_3$ az első helyezettje; $Y_2$ is $X_1$-et szeretné, ugyanezért hiába; $Y_3$ az $X_2$-t szeretné, de $X_2$-nek $Y_1$ az első. Nincs instabilitás.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  gone/.style={draw=black!40, thick, dotted}
]
  \begin{scope}[xshift=-2.6cm]
    \node[v] (x1) at (-1.3, 0.8) {$X_1$};
    \node[v] (y1) at (-1.3, -0.8) {$Y_1$};
    \node[v] (x2) at (0, 0.8) {$X_2$};
    \node[v] (y2) at (0, -0.8) {$Y_2$};
    \node[v] (x3) at (1.3, 0.8) {$X_3$};
    \node[v] (y3) at (1.3, -0.8) {$Y_3$};
    \foreach \p/\q in {y2/x1, y3/x2} { \draw[pe] (\p) -- (\q); }
    \draw[gone] (y1) -- (x1);
    \node[align=center] at (0, -1.5) {\footnotesize 1. kör: $X_1$ elutasítja $Y_1$-et};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[v] (x1) at (-1.3, 0.8) {$X_1$};
    \node[v] (y1) at (-1.3, -0.8) {$Y_1$};
    \node[v] (x2) at (0, 0.8) {$X_2$};
    \node[v] (y2) at (0, -0.8) {$Y_2$};
    \node[v] (x3) at (1.3, 0.8) {$X_3$};
    \node[v] (y3) at (1.3, -0.8) {$Y_3$};
    \foreach \p/\q in {y2/x1, y1/x2} { \draw[pe] (\p) -- (\q); }
    \draw[gone] (y3) -- (x2);
    \node[align=center] at (0, -1.5) {\footnotesize 2. kör: $X_2$ elutasítja $Y_3$-at};
  \end{scope}
  \begin{scope}[xshift=-2.6cm, yshift=-3.2cm]
    \node[v] (x1) at (-1.3, 0.8) {$X_1$};
    \node[v] (y1) at (-1.3, -0.8) {$Y_1$};
    \node[v] (x2) at (0, 0.8) {$X_2$};
    \node[v] (y2) at (0, -0.8) {$Y_2$};
    \node[v] (x3) at (1.3, 0.8) {$X_3$};
    \node[v] (y3) at (1.3, -0.8) {$Y_3$};
    \foreach \p/\q in {y3/x1, y1/x2} { \draw[pe] (\p) -- (\q); }
    \draw[gone] (y2) -- (x1);
    \node[align=center] at (0, -1.5) {\footnotesize 3. kör: $X_1$ elutasítja $Y_2$-t};
  \end{scope}
  \begin{scope}[xshift=2.6cm, yshift=-3.2cm]
    \node[v] (x1) at (-1.3, 0.8) {$X_1$};
    \node[v] (y1) at (-1.3, -0.8) {$Y_1$};
    \node[v] (x2) at (0, 0.8) {$X_2$};
    \node[v] (y2) at (0, -0.8) {$Y_2$};
    \node[v] (x3) at (1.3, 0.8) {$X_3$};
    \node[v] (y3) at (1.3, -0.8) {$Y_3$};
    \foreach \p/\q in {y3/x1, y1/x2, y2/x3} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.5) {\footnotesize 4. kör: mindenkinek van párja};
  \end{scope}
  \node[align=center] at (0, -5.5) {\footnotesize Piros: a kör végén lebegtetett kérők; pontozott: a körben elutasított kérő.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Tétel.** A fenti algoritmus **férfi-optimális** ($Y$-optimális) — vagy ha a nők kérnek meg, nő-optimális. Az $Y$-optimalitás azt jelenti, hogy a kapott párosítás minden egyes férfi számára legalább olyan kedvező, mint ami egyáltalán számára kijöhet bármely stabil párosításból. Egyúttal az eredmény **nő-pesszimális** ($X$-pesszimális): minden nő a lehető legrosszabb olyan párt kapja, aki valamely stabil párosításban a párja lehet.

**Megjegyzések (Gale és Shapley, 1962).** A tétel akkor is igaz, ha a gráf nem teljes páros gráf (nem mindenki fogadható el mindenkinek): ekkor a stabil párosítás nem feltétlenül teljes, de mindig létezik. Mire használják? Ilyen elven működnek a valódi párosító piacok: például az USA-ban a kórházak és a rezidensorvosok párosítása, valamint a magyar felsőoktatási felvételi rendszer is egy változatát használja. Shapley és Roth 2012-ben közgazdasági Nobel-emlékdíjat kapott ezekért az eredményekért.

---

## A III. rész összefoglalása

- **Gráf, egyszerű gráf, izomorfia:**
  - *Elmélet:* $G = (V, E)$; hurokél (két azonos végpont), többszörös él (párhuzamos élek). Egyszerű gráf: hurok- és többszörös él nélküli. Izomorfia: olyan $f\colon V(G) \to V(H)$ bijekció a csúcshalmazok között, amely éltartó ($uv \in E(G) \iff f(u)f(v) \in E(H)$). Komplementer gráf: $\overline{G} = (V, \binom{V}{2} \setminus E)$.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Egyszerű gráf élszáma: $0 \le |E(G)| \le \binom{n}{2} = \frac{n(n-1)}{2}$.
    - Komplementer élszáma: $e(G) + e(\overline{G}) = \binom{n}{2}$.
    - Önkomplementer gráf ($G \cong \overline{G}$): $e(G) = \frac{1}{2}\binom{n}{2} = \frac{n(n-1)}{4} \implies n \equiv 0 \text{ vagy } 1 \pmod 4$.
  - *Gyakorlati megközelítés:*
    - *Izomorfia igazolása:* adjunk meg egy explicit $f$ bijekciót a csúcsok között, és ellenőrizzük, hogy a szomszédsági viszonyok éppen megegyeznek.
    - *Izomorfia cáfolata (invariánsok):* keressünk olyan gráftulajdonságot, amelyben a két gráf eltér: csúcsszám ($n$), élszám ($e$), rendezett fokszámsorozat, adott hosszúságú körök száma (pl. van-e benne $C_3$ vagy $C_5$), átmérő, vagy szomszédos csúcspárok fokszámai (pl. fut-e él két 3-fokú csúcs között).
    - *Önkomplementer konstrukció:* $n=4$-re az út ($P_4$), $n=5$-re az ötszög ($C_5$).

- **Kézfogási lemma és fokszámok:**
  - *Elmélet:* $\deg(v)$ a $v$-re illeszkedő élek száma (hurokél kettővel számít). Kézfogási lemma: minden él pontosan két végpontnál járul hozzá a fokszámokhoz.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Kézfogási lemma: $\sum_{v \in V} \deg(v) = 2|E| = 2e$.
    - Paritási következmény: a páratlan fokú csúcsok száma mindig páros: $|\{v \in V : \deg(v) \equiv 1 \pmod 2\}| \equiv 0 \pmod 2$.
    - Átlagfokszám korlátai: $\delta(G) \le \overline{d} = \frac{2e}{n} \le \Delta(G)$.
    - Két diszjunkt halmaz ($A, B$) közötti élek: $\sum_{u \in A} \deg_B(u) = \sum_{v \in B} \deg_A(v) = e(A, B)$.
  - *Gyakorlati megközelítés:*
    - *Létezés cáfolata paritással:* ha egy feladatban megadott fokszámok között páratlan sok páratlan szám szerepel, azonnal kijelenthető, hogy ilyen gráf egyáltalán nem létezik (még többszörös élekkel sem).
    - *Ismeretlen fokszám meghatározása:* ha $n-1$ csúcs foka adott, a fokszámösszeg párossága meghatározza az utolsó csúcs paritását; egyszerű gráfban $0 \le \deg(v) \le n-1$ szűkíti a lehetséges értékeket.
    - *Kétoldali számlálás:* bipartite struktúrákban (pl. csapatok mérkőzései, sakktábla mezői) az éleket a két partíció felől összegezve egyenletet kapunk.

- **Séták, vonalak, utak, körök:**
  - *Elmélet:* Séta (csúcsok, élek ismétlődhetnek), vonal (élek különbözők), út (csúcsok különbözők, így élek is), kör (zárt út, hossza egyszerű gráfban $\ge 3$).
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - $k$ csúcsú út hossza: $k - 1$ él; $k$ csúcsú kör hossza: $k$ él.
    - Távolság-axiómák: $d(u, v) \ge 0$, $d(u, u) = 0$, $d(u, v) = d(v, u)$, és háromszög-egyenlőtlenség: $d(u, w) \le d(u, v) + d(v, w)$.
    - Séta $\implies$ út lemma: ha van séta két csúcs között, akkor létezik legfeljebb olyan hosszú út is (a legrövidebb séta mindig út).
    - Kör létezése: ha minden csúcsra $\deg(v) \ge 2$, akkor a gráfban garantáltan van kör (a leghosszabb út végpontjának minden szomszédja az úton van).
  - *Gyakorlati megközelítés:*
    - *Körmentesség igazolása:* mutassuk meg, hogy leghosszabb út végpontjából nem indulhat visszafelé él (vagy hogy a gráf fa/erdő).
    - *Rövidítés (hurokeltávolítás):* ha egy sétában egy csúcs ismétlődik ($u \dots w \dots w \dots v$), a közbenső kört kivágva rövidebb sétához jutunk; az eljárás végén egyszerű utat kapunk.
    - *Átmérő számítása:* futtassunk BFS-t a csúcsokból, az átmérő a leghosszabb legrövidebb út hossza: $\operatorname{diam}(G) = \max_{u, v} d(u, v)$.

- **Összefüggőség és komponensek:**
  - *Elmélet:* A „van köztük séta” reláció ekvivalenciareláció a csúcshalmazon; az ekvivalenciaosztályok a gráf maximális összefüggő részgráfjai, az összefüggő komponensek (számuk $c$).
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Összefüggő gráf élszáma: $e \ge n - 1$.
    - Nem összefüggő egyszerű gráf ($c \ge 2$) maximális élszáma: $e \le \binom{n-1}{2}$ (a legsűrűbb eset: $K_{n-1}$ és egy izolált csúcs).
    - Összefüggőségi garancia élszámból: ha $e > \binom{n-1}{2}$, akkor $G$ garantáltan összefüggő.
    - Összefüggőségi garancia fokszámból: ha $\forall v \in V: \deg(v) \ge \frac{n-1}{2}$, akkor $G$ összefüggő.
    - Komponensek összegzése: $n = \sum_{i=1}^c n_i$, $e = \sum_{i=1}^c e_i \le \sum_{i=1}^c \binom{n_i}{2}$.
  - *Gyakorlati megközelítés:*
    - *Komponensek szétbontása:* BFS vagy DFS indítása egy tetszőleges pontból; az elért csúcsok alkotnak egy komponenst. Ha maradt fedetlen pont, onnan új bejárást indítunk.
    - *Komplementer trükk:* ha $G$ nem összefüggő ($c \ge 2$), a komplementer gráfja, $\overline{G}$ mindig összefüggő, és átmérője $\operatorname{diam}(\overline{G}) \le 2$ (különböző komponensek csúcsai között közvetlen él fut, azonos komponensbeliekhez egy másik komponens csúcsán át vezet 2 hosszú út).

- **Fa, levelek és ekvivalens jellemzések:**
  - *Elmélet:* Fa = összefüggő, körmentes gráf. Erdő = körmentes gráf (komponensei fák). Levél = 1 fokú csúcs.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Fa élszáma: $e = n - 1$.
    - $c$ komponensű erdő élszáma: $e = n - c$.
    - Levelek száma: minden $n \ge 2$ csúcsú fának van legalább 2 levele: $|\{v : \deg(v) = 1\}| \ge 2$.
    - A fák 6 ekvivalens jellemzése ($n$ csúcsú $G$-re):
      1. $G$ fa (összefüggő és körmentes);
      2. $G$ minimális összefüggő (bármely élét törölve szétesik);
      3. $G$ maximális körmentes (bármely új élt behúzva kör keletkezik);
      4. $G$ összefüggő és $e = n - 1$;
      5. $G$ körmentes és $e = n - 1$;
      6. bármely két csúcsa között pontosan egy út vezet.
    - Belső fokszámok és levelek: $\sum_{v: \deg(v) \ge 3} (\deg(v) - 2) = (\text{levelek száma}) - 2$ (ha $\deg \ge 1$).
  - *Gyakorlati megközelítés:*
    - *Fa igazolása feladatban:* elegendő a fenti 6 tulajdonság közül KETTŐT belátni (pl. körmentes és $e = n - 1$, vagy összefüggő és $e = n - 1$), a többi 4 azonnal következik.
    - *Levélletépéses indukció:* fákra vonatkozó állítások bizonyításának alapeszköze: letépünk egy 1 fokú levelet az élével együtt (a maradék $n-1$ csúcsú fa), alkalmazzuk az indukciós feltevést, majd visszacsatoljuk a levelet.
    - *Fokszám-egyenlet fákra:* ha adott, hogy a fában csak bizonyos fokszámok szerepelnek, a $\sum d_i = 2(n-1)$ és $\sum 1 = n$ egyenletrendszerrel a csúcsszám vagy a levelek száma közvetlenül kiszámítható.

- **Feszítőfa és minimális összsúlyú feszítőfa (MST):**
  - *Elmélet:* Feszítőfa = feszítő részgráf, amely fa (minden csúcsot tartalmaz, $n - 1$ élű). Minden összefüggő gráfnak van. Minimális összsúlyú feszítőfa: $w(T) = \sum_{e \in T} w(e)$ minimális.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Feszítőfa élszáma mindig $e(T) = n - 1$.
    - Törölhető felesleges körélek száma összefüggő gráfban: $e - n + 1$ (ciklomatikus szám / körrang).
    - Vágási tulajdonság (Cut property): bármely $S \subset V$ vágást keresztező legkisebb súlyú él része valamely MST-nek.
    - Körtulajdonság (Cycle property): bármely kör szigorúan legnagyobb súlyú éle nem szerepelhet egyetlen MST-ben sem.
  - *Gyakorlati megközelítés:*
    - *Kruskal-algoritmus (optimista, él-orientált):*
      1. Rendezzük az éleket súly szerint növekvő sorrendbe: $w(e_1) \le w(e_2) \le \dots \le w(e_m)$.
      2. Mohón vegyük be a következő legolcsóbb élt, ha az a már kiválasztottakkal nem zár be kört.
      3. Pontosan $n - 1$ él bevétele után megállunk $\implies$ a kapott feszítőfa garantáltan minimális összsúlyú.
    - *Pesszimista algoritmus (körbontó):*
      1. Keressünk egy kört a gráfban.
      2. Töröljük a kör legdrágább élét (ha a törlés után a gráf összefüggő marad).
      3. Ismételjük, amíg van kör $\implies$ a végén megmaradó $n - 1$ élű gráf MST.
    - *MST-k számlálása:* ha minden élsúly különböző, az MST egyértelmű. Ha egyenlő súlyú élek vannak, a Kruskal-algoritmus azonos súlyú blokkjain belül választható alternatívák számait összeszorozva kapjuk a minimális feszítőfák számát.

- **Cayley-tétel és Prüfer-kód:**
  - *Elmélet:* Címkézett fák $V = [n]$. Prüfer-kód: bijekció az $n$ csúcsú címkézett fák és $[n]^{n-2}$ sorozatok között.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Cayley-tétel: az $n$ csúcsú címkézett fák száma:
      $$T_n = n^{n-2}$$
    - Prüfer-kód hossza: $n - 2$.
    - Fokszám és kód-előfordulás: a $v$ csúcs pontosan $\deg(v) - 1$-szer szerepel a Prüfer-kódban.
    - Levelek a kódban: $\deg(v) = 1 \iff v$ NEM szerepel a Prüfer-kódban.
    - Adott fokszámsorozatú címkézett fák száma (multinomiális együttható):
      $$\frac{(n-2)!}{\prod_{i=1}^n (d_i - 1)!}$$
    - Olyan fák száma, ahol az 1-es csúcs foka $d$: $\binom{n-2}{d-1}(n-1)^{n-2-(d-1)}$; speciálisan ha az 1-es csúcs levél: $(n-1)^{n-2}$.
  - *Gyakorlati megközelítés:*
    - *Fa $\to$ Prüfer-kód kódolás:*
      1. Keresd meg a fa pillanatnyi legkisebb címkéjű levelét.
      2. Írd fel a szomszédját a kódba.
      3. Töröld a levelet az élével együtt.
      4. Ismételd $n - 2$-szer.
    - *Prüfer-kód $\to$ Fa dekódolás:*
      1. Írd fel a még fel nem használt csúcsokat: $\{1, 2, \dots, n\}$.
      2. Keresd meg a legkisebb olyan csúcsot, amely **nem szerepel a hátralévő kódban**.
      3. Kösd össze a kód legelső elemével.
      4. Húzd ki a csúcsot a listából és az első elemet a kódból.
      5. A kód elfogytakor maradó 2 csúcsot kösd össze egy éllel!
    - *Kód alakja:* csupa egyforma szám $(c, c, \dots, c) \implies$ $c$ közepű csillag ($K_{1, n-1}$); csupa különböző szám a kódban $\implies$ útgráf.

- **Fokszámsorozatok realizálása:**
  - *Elmélet:* $d_1 \le d_2 \le \dots \le d_n$ megvalósítható-e gráfként? I. Hurok és többszörös él megengedett; II. Hurokmentes multigráf; III. Egyszerű gráf; +1. Fa.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - I. Típus (multigráf hurokkal): $\sum d_i$ páros.
    - II. Típus (hurokmentes multigráf): $\sum d_i$ páros ÉS $d_n \le \sum_{i=1}^{n-1} d_i$.
    - III. Típus (Erdős–Gallai-tétel egyszerű gráfra, csökkenő $D_1 \ge \dots \ge D_n$ sorrendre): $\sum D_i$ páros ÉS minden $1 \le k \le n$-re:
      $$\sum_{i=1}^k D_i \le k(k-1) + \sum_{i=k+1}^n \min(D_i, k)$$
    - +1. Típus (Fa, $d_i \ge 1$): pontosan akkor realizálható fával, ha $\sum_{i=1}^n d_i = 2(n-1)$.
  - *Gyakorlati megközelítés:*
    - *Havel–Hakimi algoritmus (lépésről lépésre egyszerű gráfra):*
      1. Rendezzük a fokszámigényeket csökkenő sorrendbe: $(D_1, D_2, \dots, D_n)$.
      2. Hagyjuk el a legnagyobb $D_1 = \Delta$ elemet.
      3. Vonjunk le 1-et a rákövetkező $\Delta$ darab legfelső tagból: $(D_2 - 1, D_3 - 1, \dots, D_{\Delta+1} - 1, D_{\Delta+2}, \dots)$.
      4. Rendezzük újra csökkenőbe a kapott sorozatot.
      5. Ismételjük: ha csupa 0-hoz érünk $\implies$ REALIZÁLHATÓ (a behúzott élek adják a konstrukciót). Ha negatív tag keletkezne vagy nincs elég elem a levonáshoz $\implies$ NEM REALIZÁLHATÓ.
    - *Gyors ellenőrzések egyszerű gráfra:* $\Delta \le n - 1$; ha van $n-1$ fokú csúcs, mellette nem állhat 0 fokú; a kézfogási összeg páros.

- **Reguláris gráfok:**
  - *Elmélet:* Minden csúcs foka azonos: $\forall v \in V: \deg(v) = r$ ($r$-reguláris gráf).
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Élszám: $e = \frac{n \cdot r}{2} \implies n \cdot r = 2e$ páros.
    - Páratlan fokszám paritása: ha $r$ páratlan, akkor a csúcsszám $n$ szükségképpen páros (pl. 3-reguláris gráfnak páros sok csúcsa van).
    - Egyszerű gráfban: $0 \le r \le n - 1$.
    - Komplementer: $r$-reguláris egyszerű gráf komplementere $(n - 1 - r)$-reguláris.
  - *Gyakorlati megközelítés:*
    - *Szerkezet kis $r$-ekre:*
      - $r=0$: üres gráf (csupa izolált pont).
      - $r=1$: diszjunkt független élek uniója (teljes párosítás, $n$ páros).
      - $r=2$: diszjunkt körök uniója ($C_{k_1} \cup C_{k_2} \dots$).
      - $r=3$ (köbös gráf): páros $n$; konstrukció: $n$ hosszú kör szemközti/átellenes húrokkal ($v_i$ összekötve $v_{i+n/2}$-vel).
    - *Létezési feladatok:* adott $n$ és $r$ esetén ha $n \cdot r$ páros és $r \le n - 1$, mindig létezik $r$-reguláris egyszerű gráf.

- **Euler-séta és Euler-körséta:**
  - *Elmélet:* Euler-séta: minden élen pontosan egyszer áthaladó vonal. Euler-körséta: zárt Euler-séta (visszatér a kiindulópontjába).
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Euler-körséta létezése $\iff$ a gráf összefüggő (az izolált pontoktól eltekintve) ÉS minden csúcs foka páros:
      $$\forall v \in V: \deg(v) \equiv 0 \pmod 2$$
    - Nyílt Euler-séta létezése $\iff$ a gráf összefüggő ÉS a páratlan fokú csúcsok száma pontosan 2:
      $$|\{v \in V : \deg(v) \text{ páratlan}\}| = 2$$
      (A séta az egyik páratlan csúcsból indul és a másikban végződik).
    - Éllefedés vonalakkal: ha egy összefüggő gráfban $2k$ páratlan fokú csúcs van ($k \ge 1$), az élek minimálisan $k$ darab élidegen vonallal fedhetők le.
  - *Gyakorlati megközelítés:*
    - *Eldöntési algoritmus:* hagyjuk el az izolált csúcsokat; ellenőrizzük az összefüggőséget; számoljuk meg a páratlan fokú csúcsokat ($0 \implies$ zárt Euler-körséta; $2 \implies$ nyílt Euler-séta; egyébként nincs).
    - *Hierholzer-algoritmus konstrukcióhoz:* induljunk el tetszőleges pontból és járjunk be egy kört a még szabad éleken; ha maradt be nem járt él, a meglévő kör egy érintett csúcsából indítsunk újabb körvonalat a maradék éleken, és fűzzük be az eredetibe.

- **Hamilton-út és Hamilton-kör (szükséges feltételek):**
  - *Elmélet:* Hamilton-út: minden csúcsot pontosan egyszer tartalmazó út ($n - 1$ él). Hamilton-kör: minden csúcsot tartalmazó kör ($n$ él). Eldöntése NP-teljes feladat.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Vágási feltétel Hamilton-körre: bármely nemüres $S \subset V$ csúcshalmazra a $G - S$ gráf komponenseinek száma:
      $$c(G - S) \le |S|$$
    - Vágási feltétel Hamilton-útra: bármely $S \subset V$ csúcshalmazra:
      $$c(G - S) \le |S| + 1$$
    - Páros gráfban ($G(A, B)$):
      - van Hamilton-kör $\implies |A| = |B|$;
      - van Hamilton-út $\implies ||A| - |B|| \le 1$.
  - *Gyakorlati megközelítés (Cáfolati receptek):*
    - *Csúcstörléses cáfolat ($S$ megadása):* keressünk egy olyan $S$ csúcshalmazt (pl. elvágó csúcsok, csillagközepek), amelynek elhagyásával a megmaradó komponensek száma meghaladja $|S|$-et (útnál $|S|+1$-et) $\implies$ NEM lehet Hamilton-kör/út.
    - *Fokszámkényszeres cáfolat (2-fokú csúcsok):* Hamilton-körben minden csúcsból pontosan 2 él szerepel. Ha egy csúcs foka 2, mindkét éle kötelező. Ha ezáltal egy másik csúcshoz már 3 kötelező él futna be, vagy a kötelező élek egy $n$-nél rövidebb kört zárnak be $\implies$ NEM lehet Hamilton-kör.
    - *Petersen-gráf cáfolata:* külső ötszög és belső csillag közötti küllők számlálása paritással (a feltételezett Hamilton-kör nem tartalmazhat 5 hosszú kört részgráfként).

- **Hamilton-kör elégséges feltételei (Dirac és Ore):**
  - *Elmélet:* Ha a gráf csúcsainak foka elég nagy, a gráfban garantáltan létezik Hamilton-kör.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Ore-tétel ($n \ge 3$, egyszerű gráf): ha bármely két **nem szomszédos** $u, v$ csúcspárra:
      $$\deg(u) + \deg(v) \ge n \implies G\text{-ben van Hamilton-kör.}$$
    - Dirac-tétel ($n \ge 3$, egyszerű gráf): ha minden csúcsra:
      $$\deg(v) \ge \frac{n}{2} \implies G\text{-ben van Hamilton-kör.}$$
      (A Dirac-tétel az Ore-tétel speciális esete, mert $\deg(u) + \deg(v) \ge \frac{n}{2} + \frac{n}{2} = n$).
    - Élszám alapú elégséges feltétel ($n \ge 3$, egyszerű gráf): ha $e > \binom{n-1}{2} + 1 \implies G$-ben van Hamilton-kör.
  - *Gyakorlati megközelítés:*
    - *Elégségesség ellenőrzése:* nézzük meg a minimális fokszámot: ha $\delta(G) \ge n/2$, Dirac azonnal adja a választ. Ha van kisebb fokú csúcs, de minden nem szomszédos pár fokszámösszege $\ge n$, az Ore-tétel alkalmazható.
    - *Típushiba elkerülése:* Dirac és Ore CSAK ELÉGSÉGES feltételek! Ha nem teljesülnek, abból NEM következik, hogy nincs Hamilton-kör (pl. a $C_n$ körgráf sem teljesíti $n \ge 5$-re, mégis van benne Hamilton-kör). Cáfolathoz a szükséges feltételeket kell használni!

- **Csúcsszínezés és kromatikus szám:**
  - *Elmélet:* Jó csúcsszínezés: $uv \in E \implies c(u) \ne c(v)$. Kromatikus szám: $\chi(G)$ a minimális színszám. A színosztályok diszjunkt független csúcshalmazok: $V = \bigcup_{i=1}^k V_i$.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Alapvető szendvics-korlát:
      $$\omega(G) \le \chi(G) \le \Delta(G) + 1$$
      (Alsó korlát a klikkszám $\omega(G)$, felső korlát a mohó színezés).
    - Független számból adódó alsó korlát:
      $$\chi(G) \ge \frac{n}{\alpha(G)}$$
    - Brooks-tétel: ha $G$ összefüggő egyszerű gráf, és $G \ne K_n$, valamint $G \ne C_{2k+1}$:
      $$\chi(G) \le \Delta(G)$$
    - Nevezetes értékek: $\chi(K_n) = n$; $\chi(C_{2k+1}) = 3$; $\chi(C_{2k}) = 2$; $\chi(\text{fa}) = 2$ ($n \ge 2$).
  - *Gyakorlati megközelítés:*
    - *$\chi(G)$ meghatározása (alsó és felső becslés illesztése):*
      1. **Alsó korlát ($\chi \ge k$):** mutassunk $K_k$ teljes részgráfot ($\omega \ge k$), VAGY páratlan kört ($k=3$), VAGY alkalmazzuk a $\chi \ge \lceil n/\alpha(G) \rceil$ összefüggést.
      2. **Felső korlát ($\chi \le k$):** készítsünk konkrét jó színezést $k$ színnel (adjuk meg a független színosztályokat).
      3. Ha a két szám egybeesik, a kromatikus szám bizonyítottan $k$.
    - *Mohó színezés heurisztika:* csökkenő fokszám szerinti sorrendben színezve a mohó algoritmus a gyakorlatban gyakran $\Delta + 1$-nél jóval kevesebb színt használ.

- **Páros gráfok és 2-színezhetőség:**
  - *Elmélet:* $G$ páros (kétosztályú) $\iff \chi(G) \le 2 \iff V = A \cup B$ és minden él $A$ és $B$ között fut.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Páros gráfok karakterizációja: $G$ páros $\iff$ $G$-ben nincs páratlan kör (minden köre páros hosszúságú).
    - Maximális élszám egyszerű páros gráfban:
      $$e \le |A| \cdot |B| \le \lfloor n^2 / 4 \rfloor$$
      (Mantel-tétel, 54. szakasz: háromszögmentes gráfra is ez a korlát; egyenlőség a kiegyensúlyozott $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$ teljes páros gráfra áll fenn).
    - Speciálisan: minden fa páros gráf; minden páros gráf háromszögmentes ($\omega \le 2$).
  - *Gyakorlati megközelítés:*
    - *BFS rétegezés (2-színezés előállítása és páratlan kör detektálása):*
      1. Válasszunk ki egy $v_0$ gyökeret, és osszuk rétegekre a csúcsokat a távolságuk szerint: $L_i = \{u : d(v_0, u) = i\}$.
      2. Legyen $A = \bigcup L_{\text{páros}}$ és $B = \bigcup L_{\text{páratlan}}$.
      3. Ha fut él rétegen belül ($u, v \in L_i$) $\implies$ a legközelebbi közös őssel páratlan kör keletkezik $\implies$ a gráf NEM páros!
      4. Ha minden él szomszédos rétegek között fut $\implies$ a gráf PÁROS, és $(A, B)$ a jó 2-színezés.
    - *Párosság cáfolata:* mutassunk rá egyetlen páratlan körre (háromszög, ötszög stb.).

- **Számítási bonyolultság a színezésben:**
  - *Elmélet:* Mely színezési problémák oldhatók meg gyorsan (polinomiális időben), és melyek számítástudományi szempontból nehezek?
  - *Kötelező osztályozás & tételek:*
    - $\chi(G) \le 2$ eldöntése: $\mathcal{O}(n + e)$ lineáris idő (BFS-sel) $\implies \mathbf{P}$.
    - $\chi(G) \le 3$ eldöntése: **NP-teljes** (Karp, 1972).
    - $\chi(G) \le k$ eldöntése ($k \ge 3$ rögzített): **NP-teljes**.
    - Kromatikus szám $\chi(G)$ pontos értéke: **NP-nehéz**.
    - Élszínezési osztály eldöntése ($\chi' = \Delta$ vs $\Delta + 1$): **NP-teljes** (Holyer, 1981), még 3-reguláris gráfokra is.
  - *Gyakorlati megközelítés:*
    - 2-színezhetőségre mindig adható hatékony, egzakt algoritmus (BFS).
    - $k \ge 3$-színezhetőség esetén általános algoritmus helyett struktúratulajdonságokra (klikk, független szám, Brooks-tétel, mohó heurisztika) kell támaszkodni.

- **Élszínezés és élkromatikus szám (Vizing és Kőnig):**
  - *Elmélet:* Jó élszínezés: közös csúcsú élek különböző színűek. Élkromatikus szám: $\chi'(G)$ vagy $\chi_e(G)$. Az azonos színű élek független élhalmazt (párosítást) alkotnak.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Triviális alsó korlát: $\chi'(G) \ge \Delta(G)$.
    - Vizing-tétel (egyszerű gráfra):
      $$\Delta(G) \le \chi'(G) \le \Delta(G) + 1$$
      (1. osztály: $\chi' = \Delta$; 2. osztály: $\chi' = \Delta + 1$).
    - Kőnig élszínezési tétele: minden páros gráf 1. osztályú:
      $$G \text{ páros} \implies \chi'(G) = \Delta(G)$$
    - Páratlan kör: $\chi'(C_{2k+1}) = 3 = \Delta + 1$ (2. osztályú).
    - Teljes gráfok: $\chi'(K_{2n}) = 2n - 1 = \Delta$ (1. osztály); $\chi'(K_{2n+1}) = 2n + 1 = \Delta + 1$ (2. osztály).
    - Túlzsúfoltsági korlát (páratlan $n$-re): ha $e > \Delta \cdot \frac{n-1}{2} \implies \chi'(G) = \Delta + 1$.
  - *Gyakorlati megközelítés:*
    - *Élszínezési feladatok menete:*
      1. Állapítsuk meg $\Delta(G)$-t. A válasz kizárólag $\Delta$ vagy $\Delta + 1$ lehet!
      2. Ha a gráf páros $\implies$ azonnal $\chi' = \Delta$ (Kőnig).
      3. Ha $n$ páratlan és $e > \Delta \lfloor n/2 \rfloor \implies$ azonnal $\chi' = \Delta + 1$ (2. osztály).
      4. Ha 1. osztályú, bontsuk fel az élhalmazt $\Delta$ darab független párosításra.
    - *Körmérkőzéses bajnokság fordulói:* $n$ csapat mérkőzéseinek fordulókba osztása megegyezik a $K_n$ élszínezésével (páros $n$-re $n-1$ forduló, páratlan $n$-re $n$ forduló).

- **Síkbarajzolható gráfok és tartományaik:**
  - *Elmélet:* Metszésmentes síkrajz Jordan-ívekkel. A síkrajz $t$ darab tartományra (lapra) osztja a síkot ($t - 1$ belső, 1 külső végtelen tartomány).
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Tartományok száma: $t \ge 1$.
    - Él-tartomány kettős leszámlálás:
      $$\sum_{T} \deg(T) = 2e$$
      (ahol $\deg(T)$ a tartományt határoló zárt séta élszáma; a híd él mindkét oldalról ugyanazt a tartományt határolja, így 2-vel számít).
    - Ha van kör és a gráf egyszerű: $\forall T: \deg(T) \ge 3 \implies 3t \le 2e \iff t \le \frac{2}{3}e$.
  - *Gyakorlati megközelítés:*
    - *Síkrajz megadása:* konkrét koordinátákkal vagy síkbeli elrendezéssel mutassuk be a metszésmentességet (pl. $K_4$-nél a negyedik pont a háromszög belsejében).
    - *Külső tartomány felcserélhetősége:* sztereografikus vetítéssel bármelyik belső tartomány "kifordítható" külső tartománnyá anélkül, hogy a tartománystruktúra megváltozna.

- **Euler-formula síkgráfokra:**
  - *Elmélet:* Összefüggő síkbarajzolt gráfban a csúcsok, élek és tartományok topológiai összefüggése invariáns a gráf alakjára.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Összefüggő síkgráfra ($c = 1$):
      $$n - e + t = 2$$
    - Általános, $c$ komponensű síkgráfra:
      $$n - e + t = c + 1$$
    - Invariáns lépés: körél törlésekor $e \to e - 1$ és $t \to t - 1$, így $n - e + t$ állandó marad; feszítőfára $n - (n - 1) + 1 = 2$.
  - *Gyakorlati megközelítés:*
    - *Hiányzó paraméter meghatározása:* $n$ és $e$ ismeretében (pl. fokszámokból) a tartományok száma közvetlenül adódik: $t = e - n + 2$.
    - *Tartományméretek egyenletrendszere:* ha a gráfban csak $k$-szög és $l$-szög tartományok vannak ($t_k$ és $t_l$), akkor a $\begin{cases} t_k + t_l = t = e - n + 2 \\ k \cdot t_k + l \cdot t_l = 2e \end{cases}$ lineáris egyenletrendszer megoldásával megkapjuk az egyes laptípusok darabszámát.

- **Élszám-korlátok síkbarajzolható gráfokban:**
  - *Elmélet:* A kettős leszámlálás és az Euler-formula együtteséből felső korlát adódik az egyszerű síkgráfok élszámára.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Általános egyszerű síkgráf ($n \ge 3$):
      $$e \le 3n - 6$$
      (Egyenlőség pontosan a triangulációkban áll fenn: $e = 3n - 6$ és $t = 2n - 4$).
    - Kört tartalmazó, legalább $p \ge 3$ bőségű síkgráf (minden kör hossza $\ge p$):
      $$e \le \frac{p}{p - 2}(n - 2)$$
    - Háromszögmentes és páros síkgráf ($p = 4$, $n \ge 3$):
      $$e \le 2n - 4$$
      (Egyenlőség $n \ge 4$ esetén négyszögelésben: $e = 2n - 4$ és $t = n - 2$).
    - Minimális fokszám korlát: minden egyszerű síkgráfban létezik legfeljebb 5 fokú csúcs:
      $$\delta(G) \le 5$$
      (Bizonyítás: ha $\delta \ge 6$ lenne, akkor $2e = \sum \deg \ge 6n \implies e \ge 3n > 3n - 6$, ellentmondás).
    - Háromszögmentes síkgráfban: $\delta(G) \le 3$ (mivel $2e \le 4n - 8 < 4n$).
  - *Gyakorlati megközelítés:*
    - *Nem-síkbarajzolhatóság azonnali élszám-cáfolata:*
      - ha $n \ge 3$ és $e > 3n - 6 \implies$ a gráf NEM síkbarajzolható.
      - ha a gráf páros (vagy háromszögmentes) és $e > 2n - 4 \implies$ a gráf NEM síkbarajzolható.
    - *Átlagfokszám korlát:* síkgráfban az átlagos fokszám szigorúan 6 alatti: $\overline{d} = \frac{2e}{n} < 6$.

- **Nem síkbarajzolható gráfok és Kuratowski-tétel:**
  - *Elmélet:* A síkbarajzolhatóság két fundamentális akadálya a $K_5$ és a $K_{3,3}$. Soros bővítés (élfelosztás): $uv$ él helyére $u - w - v$ út beszúrása; ez a síkbeliséget nem változtatja meg.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - $K_5$: $n = 5, e = 10 \implies 10 \le 3(5) - 6 = 9$ (ellentmondás $\implies K_5$ nem síkgráf).
    - $K_{3,3}$: páros, $n = 6, e = 9 \implies 9 \le 2(6) - 4 = 8$ (ellentmondás $\implies K_{3,3}$ nem síkgráf).
    - Kuratowski-tétel: $G$ síkbarajzolható $\iff$ nem tartalmaz olyan részgráfot, amely $K_5$-tel vagy $K_{3,3}$-mal topologikusan izomorf (felosztott $K_5$ vagy $K_{3,3}$).
    - Wagner-tétel (minorkarakterizáció): $G$ síkbarajzolható $\iff$ sem $K_5$, sem $K_{3,3}$ nem minorja $G$-nek.
  - *Gyakorlati megközelítés:*
    - *Kuratowski-részgráf keresése feladatokban:*
      1. Ha $e \le 3n - 6$, az élszám-korlát nem dönt.
      2. *Felosztott $K_{3,3}$ keresése:* keressünk 6 csúcsot két hármas csoportban: $A = \{a_1, a_2, a_3\}$ és $B = \{b_1, b_2, b_3\}$, és keressünk közöttük 9 belsőleg diszjunkt utat minden $(a_i, b_j)$ párra.
      3. *Felosztott $K_5$ keresése:* keressünk 5 kulcscsúcsot, amelyek között mind a 10 párra csúcsdiszjunkt út fut.
      4. Klasszikus ZH-példa: a Petersen-gráf ($n=10, e=15 \le 24$) nem síkbarajzolható, mert felosztott $K_{3,3}$-at tartalmaz.

- **Gráfok a gömbön és a tóruszon:**
  - *Elmélet:* Gömbre metszés nélkül rajzolható $\iff$ síkbarajzolható (sztereografikus vetítés és inverze). Tórusz = úszógumi felület (1 lyukú zárt felület, $g = 1$). A $g$-fülű felület Euler-karakterisztikája: $\chi(S_g) = 2 - 2g$.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Gömb és sík: $n - e + t = 2 \implies e \le 3n - 6$.
    - Tórusz Euler-formulája (cellás felbontásra):
      $$n - e + t = 0$$
    - Élszám-korlát tóruszon egyszerű gráfra ($3t \le 2e \implies t \le \frac{2}{3}e$ behelyettesítésével):
      $$n - e + \frac{2}{3}e \ge 0 \iff e \le 3n$$
    - Teljes gráfok tóruszon: $K_5, K_6, K_7$ lerajzolható tóruszra! ($K_7$-re $n=7, e=21 = 3 \cdot 7$, pontosan eléri a korlátot).
    - $K_8$ már NEM rajzolható a tóruszra ($e = 28 > 3 \cdot 8 = 24$).
    - Heawood-tétel tóruszra: a tóruszra rajzolható gráfok kromatikus száma legfeljebb 7 ($\chi(G) \le 7$, és $K_7$ miatt ez éles).
  - *Gyakorlati megközelítés:*
    - *Tórusz szemléltetése síkon:* egy négyzet szemközti oldalainak azonosításával (felső-alsó és jobb-bal élek összeragasztása). A négyzet szélén kilépő él a szemközti oldalon lép be.
    - *Felületi élszám-korlát levezetése:* tetszőleges felületre írjuk fel az $n - e + t = \chi(S)$ összefüggést, majd a $3t \le 2e$ (vagy bőség esetén $pt \le 2e$) korlátot behelyettesítve határozzuk meg az élszám maximumát.

- **Euler-féle poliédertétel és a szabályos testek:**
  - *Elmélet:* Konvex poliéder gömbre és síkra vetítve egy összefüggő síkgráfot ad. $c$: csúcsok száma, $\text{é}$: élek száma, $l$: lapok (tartományok) száma.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Euler-féle poliédertétel:
      $$c - \text{é} + l = 2$$
    - Szabályos testek alapegyenlete (minden lap $p$-szög, minden csúcsban $q$ lap találkozik: $pl = 2\text{é}$ és $qc = 2\text{é}$):
      $$\frac{1}{p} + \frac{1}{q} = \frac{1}{2} + \frac{1}{\text{é}} > \frac{1}{2} \qquad (p \ge 3, q \ge 3)$$
    - Az 5 Platóni szabályos test:
      - Tetraéder: $(p, q) = (3, 3) \implies c = 4, \text{é} = 6, l = 4$
      - Kocka (hexaéder): $(p, q) = (4, 3) \implies c = 8, \text{é} = 12, l = 6$
      - Oktaéder: $(p, q) = (3, 4) \implies c = 6, \text{é} = 12, l = 8$
      - Dodekaéder: $(p, q) = (5, 3) \implies c = 20, \text{é} = 30, l = 12$
      - Ikozaéder: $(p, q) = (3, 5) \implies c = 12, \text{é} = 30, l = 20$
    - Euler–Poincaré-tétel $n$-dimenziós konvex politópra:
      $$\sum_{k=0}^{n-1} (-1)^k f_k = 1 - (-1)^n$$
    - $n$-dimenziós kocka ($Q_n$) $k$-dimenziós lapjainak száma: $f_k(Q_n) = \binom{n}{k}2^{n-k}$.
  - *Gyakorlati megközelítés:*
    - *Poliéder-feladatok kettős leszámlálással:* írjuk fel a $\sum k \cdot l_k = 2\text{é}$ és $\sum m \cdot c_m = 2\text{é}$ összefüggéseket a különböző laptípusokra és csúcsfokokra, majd helyettesítsünk a $c - \text{é} + l = 2$ képletbe (pl. csonkított ikozaéder / futball-labda ötszögeinek és hatszögeinek száma).

- **Tartományszínezés és a duális gráf:**
  - *Elmélet:* Élben szomszédos tartományok különböző színűek. Duális gráf ($G^*$): minden tartományba csúcsot teszünk; a határoló éleken át duális éleket húzunk.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Duális paraméterei összefüggő síkgráfra:
      $$n^* = t, \quad e^* = e, \quad t^* = n$$
    - Duális csúcs foka: $\deg_{G^*}(T) = \deg(T)$ (a tartomány határának élszáma).
    - Dualitás tétele:
      $$G \text{ tartományszínezése} \iff G^* \text{ csúcsszínezése}$$
      A szükséges színek minimális száma pontosan $\chi(G^*)$.
    - Kétszeres dualitás: összefüggő síkgráfra $(G^*)^* \cong G$ (ön-duálisnak azt a gráfot nevezzük, amelyre $G^* \cong G$).
    - Szabályos testek duálisai: Kocka $\leftrightarrow$ Oktaéder; Dodekaéder $\leftrightarrow$ Ikozaéder; Tetraéder $\leftrightarrow$ Tetraéder (ön-duális).
  - *Gyakorlati megközelítés:*
    - *Duális megrajzolása:* tegyünk egy csúcsot minden tartományba (a külsőbe is); minden határoló élen keresztül húzzunk egy élet a két szomszédos tartomány csúcsa közé. Hídból hurokél lesz; több közös határéből többszörös él lesz.
    - *Rajzfüggőség:* nem 3-szorosan összefüggő gráf esetén a duális izomorfia-típusa függhet a síkrajztól!

- **Síkgráfok színezése (Négyszín-, Ötszín- és Hatszíntétel, Fáry-tétel):**
  - *Elmélet:* Síkbarajzolható gráfok csúcsainak és tartományainak színezése.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Négyszín-tétel (Appel–Haken, 1976): minden egyszerű síkgráfra $\chi(G) \le 4$.
    - Ötszín-tétel (Heawood, 1890): minden egyszerű síkgráfra $\chi(G) \le 5$.
    - Hatszíntétel: minden egyszerű síkgráfra $\chi(G) \le 6$.
    - Fáry-tétel (1948): minden egyszerű síkgráf lerajzolható egyenes szakaszokkal is.
    - Grötzsch-tétel: minden háromszögmentes síkbarajzolható gráfra $\chi(G) \le 3$.
  - *Gyakorlati megközelítés:*
    - *Hatszíntétel bizonyítási algoritmusa (levágás):* keressünk egy $\deg(v) \le 5$ csúcsot (létezik, mert $\delta \le 5$), töröljük az éleivel, színezzük a maradékot 6 színnel, majd visszatéve a szomszédai legfeljebb 5 színt foglalnak le $\implies$ marad szabad szín $v$-nek.
    - *Ötszín-tétel bizonyítási algoritmusa (összehúzás):* $\deg(v) = 5$ esetén a szomszédai között van két nem szomszédos ($x, y$, mert $K_5$ nem síkgráf); húzzuk össze $x$-et és $y$-t $v$-be, színezzük az $n-2$ csúcsú síkgráfot 5 színnel, majd szétnyitáskor $x$ és $y$ azonos színt kap $\implies v$ szomszédai legfeljebb 4 színt foglalnak, jut neki az 5. szín.

- **Gráfparaméterek: független és lefogó halmazok (Gallai-tételek):**
  - *Elmélet:* $\alpha(G)$: független csúcsok max. száma; $\tau(G)$: lefogó csúcsok min. száma; $\nu(G)$: független élek (párosítás) max. száma; $\rho(G)$: lefogó élek min. száma (izolált pont nélkül).
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Nyilvánvaló korlátok:
      $$\nu(G) \le \tau(G) \quad \text{és} \quad \alpha(G) \le \rho(G)$$
    - Gallai-tétel csúcsokra:
      $$\alpha(G) + \tau(G) = n$$
      (ugyanis $U \subseteq V$ független $\iff V \setminus U$ lefogó csúcshalmaz).
    - Gallai-tétel élekre (ha nincs izolált csúcs):
      $$\nu(G) + \rho(G) = n$$
    - Kőnig-tétel páros gráfokra: $\nu(G) = \tau(G)$ és $\alpha(G) = \rho(G)$.
    - Nevezetes értékek:
      - $K_n$ ($n \ge 2$): $\alpha = 1, \tau = n - 1, \nu = \lfloor n/2 \rfloor, \rho = \lceil n/2 \rceil$.
      - $C_n$ ($n \ge 3$): $\alpha = \lfloor n/2 \rfloor, \tau = \lceil n/2 \rceil, \nu = \lfloor n/2 \rfloor, \rho = \lceil n/2 \rceil$.
      - $K_{a, b}$ ($1 \le a \le b$): $\alpha = b, \tau = a, \nu = a, \rho = b$.
  - *Gyakorlati megközelítés:*
    - *Négy paraméter meghatározása:* elegendő kettőt kiszámítani (egyet a csúcs-, egyet az élparaméterek közül, pl. $\alpha$-t és $\nu$-t), a másik kettő a Gallai-azonosságokból ($\tau = n - \alpha$ és $\rho = n - \nu$) azonnal adódik.
    - *$\alpha(G)$ kiszámítása klikkfedéssel:* ha a gráf csúcsai lefedhetők $k$ darab diszjunkt klikkel, akkor $\alpha(G) \le k$. Ha sikerül $k$ elemű független csúcshalmazt találni, akkor $\alpha(G) = k$.

- **Párosítások (Hall-, Frobenius-, Tutte- és Kőnig-tétel):**
  - *Elmélet:* Párosítás: $M \subseteq E$ független élhalmaz. Maximális párosítás ($|M| = \nu(G)$); teljes párosítás ($|M| = n/2$, minden csúcs fedett).
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Kőnig párosítási tétele: páros gráfban a maximális párosítás mérete egyenlő a minimális lefogó csúcshalmaz méretével:
      $$\nu(G) = \tau(G)$$
    - Hall-feltétel és Hall-tétel: $G(A, B)$ páros gráfban létezik $A$-t fedő párosítás $\iff$
      $$\forall X \subseteq A: \quad |N(X)| \ge |X|$$
    - Frobenius-tétel: $G(A, B)$-ben létezik teljes párosítás $\iff$
      $$|A| = |B| \quad \text{ÉS} \quad \forall X \subseteq A: |N(X)| \ge |X|$$
    - Tutte-tétel (általános gráfra): $G$-ben létezik teljes párosítás $\iff$
      $$\forall S \subseteq V(G): \quad c_{\mathrm{ptl}}(G - S) \le |S|$$
      (ahol $c_{\mathrm{ptl}}(G - S)$ a páratlan csúcsszámú komponensek száma).
    - Reguláris páros gráfok tétele: minden $r$-reguláris ($r \ge 1$) páros gráfban van teljes párosítás ($\nu = n/2$), és élkromatikus száma $\chi'(G) = r$.
    - Mátrixos bástyaelhelyezés: a $0$–$1$ párosítási mátrixban van nem-nulla szorzat a kifejtésben $\iff$ van teljes párosítás; a teljes párosítások száma $\operatorname{per}(M)$.
  - *Gyakorlati megközelítés:*
    - *Javító utas algoritmus (magyar módszer):*
      1. Induljunk egy mohó párosításból (piros élek).
      2. Ha van fedetlen $u \in A$ csúcs, keressünk alternáló utat (fekete-piros-fekete... éleken) egy fedetlen $v \in B$ csúcsba.
      3. Ha találunk, felcseréljük a piros és fekete éleket az út mentén $\implies$ a párosítás mérete 1-gyel nő.
      4. Egy párosítás pontosan akkor maximális, ha NEM létezik hozzá javító út!
    - *Hall-feltétel cáfolata:* ha nincs $A$-t fedő párosítás, mutassunk egy szűk keresztmetszetet: egy konkrét $X \subseteq A$ részhalmazt, amelyre $|N(X)| < |X|$ (pl. 3 embernek csak 2 közös ismerőse van).
    - *Tutte-feltétel cáfolata:* mutassunk olyan $S \subseteq V$ csúcshalmazt, amelynek elhagyásával több páratlan komponens keletkezik, mint $|S|$ (pl. páratlan csúcsszámú gráfra $S = \emptyset$ esetén $c_{\mathrm{ptl}} \ge 1 > 0$).

- **Deficites Hall-tétel és Kőnig-tétel:**
  - *Elmélet:* Az $X \subseteq A$ hiánya $|X| - |N(X)|$; a gráf hiánya $d = \max_{X \subseteq A}(|X| - |N(X)|) \ge 0$. Ha a Hall-feltétel $d$ híján teljesül, legfeljebb $d$ csúcs marad fedetlen.
  - *Kötelező (egyenlőtlenségek) & képletek:*
    - Deficites Hall-tétel: $\nu(G) = |A| - \max_{X \subseteq A}\big(|X| - |N(X)|\big)$.
    - Kőnig-tétel: páros gráfban $\nu = \tau$; lefogó halmazként közvetlenül adódik a Hall-bizonyítás javító utas ábrájából $L = A_2 \cup B_1$, illetve a deficites Hall-tételből $(A \setminus X) \cup N(X)$ a maximális hiányú $X$-re. Izolált csúcs nélküli páros gráfban $\alpha = \rho$.
  - *Gyakorlati megközelítés:*
    - *Maximalitás igazolása:* egy $k$ élű párosítás mellé mutassunk egy $k$ elemű lefogó csúcshalmazt (vagy egy $|A| - k$ hiányú $X$ halmazt) — ez bizonyítja, hogy nagyobb párosítás nincs.

- **Stabil párosítások:**
  - *Elmélet:* $n$ nő ($X_1,\dots,X_n$), $n$ férfi ($Y_1,\dots,Y_n$), szigorú preferencialisták ($Y_j >_{X_i} Y_k$). Instabilitás (blokkoló pár / kölcsönös él): $(X_i, Y_j)$ és $(X_k, Y_l)$ párokra $Y_l >_{X_i} Y_j$ és $X_i >_{Y_l} X_k$. Stabil: nincs ilyen instabilitás.
  - *Kötelező tétel:* Gale–Shapley (1962): stabil teljes párosítás mindig létezik; a leányvásár / késleltetett elfogadási (leánykérő) algoritmus legfeljebb $n^2$ kérés után stabil párosítást ad, amely **férfi-optimális** ($Y$-optimális) és **nő-pesszimális** ($X$-pesszimális).
  - *Gyakorlati megközelítés:* futtassuk az algoritmust körönként (a pár nélküli férfiak a listájuk következő nőjét kérik meg, a nők a jobb ajánlatot lebegtetik tovább), majd ellenőrizzük, hogy egyik férfi által jobban kedvelt nőnél sem áll előbbre a kérő a nő jelenlegi párjánál.

---

# IV. RÉSZ: ÖSSZEFÜGGŐSÉG, EXTREMÁLIS GRÁFELMÉLET ÉS HALMAZRENDSZEREK

Az eddigi kérdések többsége **létezési** kérdés volt: van-e a gráfban Euler-körséta, Hamilton-kör, teljes párosítás? Ebben a részben **mennyiségi** kérdéseket teszünk fel. Mennyire „erősen” összefüggő egy gráf: hány csúcs vagy él kiesését bírja ki? Mekkorának kell lennie egy gráfnak ahhoz, hogy biztosan legyen benne egy adott alakzat (Ramsey), és legfeljebb hány éle lehet, ha nincs benne (Turán)? Végül egy alaphalmaz részhalmazaiból álló családokat vizsgálunk: legfeljebb hány tagjuk lehet, ha a tagok bizonyos módon viszonyulnak egymáshoz (Sperner, Erdős–Ko–Rado, Bollobás)? Ezek az **extremális kombinatorika** kérdései. A bizonyításokban a korábbi eszközök — skatulyaelv, kettős leszámlálás, indukció, a Hall-tétel — mind visszatérnek, a végén pedig egy új eszköz, a lineáris algebra is megjelenik.

Az első témakörünk a **többszörös összefüggőség**. Ezt az előadás rendjét követve **Menger tételeivel** kezdjük, mert ezek adják majd a legfontosabb eszközt ahhoz, hogy a többszörös összefüggőséget utakkal jellemezzük.

## 50. Menger tételei

Képzeljünk el egy számítógép-hálózatot vagy úthálózatot — egy $G$ gráfot —, amelyben egy $s$ csúcsból egy másik $t$ csúcsba ($s \ne t \in V(G)$) szeretnénk **üzenetet** juttatni. Kétféle helyzetet vizsgálhatunk: a gráf lehet **irányítatlan** (kétirányú kapcsolatok) vagy **irányított** (az éleken csak a nyíl irányában lehet üzenetet továbbítani).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!65, thick}
]
  \draw[draw=black!60, thick] (0, 0) ellipse (3.1 and 1.25);
  \node at (-2.7, 1.0) {$G$};
  \node[pt, label=below:{\footnotesize $s$}] (s) at (-2.0, -0.1) {};
  \node[pt] (a1) at (-0.9, 0.55) {};
  \node[pt] (a2) at (-0.9, -0.35) {};
  \node[pt] (b1) at (-0.1, 0.85) {};
  \node[pt] (b2) at (-0.1, 0.05) {};
  \node[pt] (b3) at (-0.1, -0.75) {};
  \node[pt] (c1) at (1.1, 0.45) {};
  \node[pt] (c2) at (1.1, -0.45) {};
  \node[pt, label=below:{\footnotesize $t$}] (t) at (2.0, -0.1) {};
  \draw[edge] (s) -- (a1) -- (b1);
  \draw[edge] (a1) -- (b2);
  \draw[edge] (s) -- (a2) -- (b2);
  \draw[edge] (a2) -- (b3);
  \draw[edge] (c1) -- (t);
  \draw[edge] (c2) -- (t);
  \draw[edge] (c1) -- (0.7, 0.75);
  \draw[edge] (c2) -- (0.7, -0.75);
  \draw[edge, dashed, draw=black!40] (b1) -- (c1);
  \draw[edge, dashed, draw=black!40] (b2) -- (c1);
  \draw[edge, dashed, draw=black!40] (b3) -- (c2);
  \draw[-{Stealth[scale=1.1]}, thick] (-2.0, -1.75) -- (2.0, -1.75) node[midway, below=2pt] {\footnotesize üzenet};
  \node at (-2.3, -1.75) {$s$};
  \node at (2.3, -1.75) {$t$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Tegyük fel, hogy egy **ellenség** meg akarja akadályozni az üzenet célba érését. Attól függően, hogy mit támad az ellenség, két alapvető kérdést kapunk:

- **Ha az ellenség a csúcsokon van** (csomópontokat tud megsemmisíteni): hány olyan úton küldhetünk egyszerre üzenetet, amelyek közbenső csomópontjai nem fedik egymást (**csúcsdiszjunkt** utak), és legalább hány csúcs elhagyásával tudja az ellenség az összes $s$-$t$ utat elvágni?
- **Ha az ellenség az éleken van** (vezetékeket tud elvágni): hány közös él nélküli (**éldiszjunkt**) $s$-$t$ út van, és legalább hány él elvágásával tudja az ellenség az összes $s$-$t$ utat leállítani?

Pontosan rögzítjük a fogalmakat.

> **Definíció.** Legyen $G$ irányítatlan vagy irányított gráf, és $s \ne t \in V(G)$. Az $s$-ből $t$-be menő (irányítatlan, illetve irányított) utak
>
> - **éldiszjunktak**, ha páronként nincs közös élük;
> - **(belsőleg) csúcsdiszjunktak** (pontdiszjunktak), ha páronként nincs közös csúcsuk az $s$ és $t$ végpontokon kívül.
>
> Az $s$-ből $t$-be menő összes utat **lefogó** (más szóval $s$-et és $t$-t **elválasztó**)
>
> - **élhalmaz** egy olyan $F \subseteq E(G)$, amely minden $s$-ből $t$-be menő útból tartalmaz legalább egy élt (azaz $G - F$-ben nincs $s$-$t$ út);
> - **csúcshalmaz** egy olyan $X \subseteq V(G) \setminus \{s, t\}$, amely minden $s$-ből $t$-be menő útból tartalmaz legalább egy belső csúcsot (azaz $G - X$-ben nincs $s$-$t$ út).

A „csúcsdiszjunkt / éldiszjunkt” és az „irányítatlan / irányított” választás egymástól függetlenül kombinálható, így Menger tételének valójában **négy változata** van:

| | irányítatlan gráf | irányított gráf |
|:-:|:--|:--|
| **csúcsdiszjunkt** | belsőleg csúcsdiszjunkt $s$-$t$ utak vs. lefogó csúcsok | belsőleg csúcsdiszjunkt irányított $s$-$t$ utak vs. lefogó csúcsok |
| **éldiszjunkt** | éldiszjunkt $s$-$t$ utak vs. lefogó élek | éldiszjunkt irányított $s$-$t$ utak vs. lefogó élek |

Tekintsük tehát minden változatban a következő két számot:

1. az $s$-ből $t$-be menő (csúcs-, illetve éldiszjunkt, irányítatlan vagy irányított) utak **maximális száma**;
2. az $s$-ből $t$-be menő összes (irányítatlan vagy irányított) utat lefogó csúcsok, illetve élek **minimális száma**.

**A kérdés: mi a két érték közötti kapcsolat?**

*Megjegyzés — az egyik irány nyilvánvaló!* Ha van $k$ páronként éldiszjunkt (illetve belsőleg csúcsdiszjunkt) $s$-$t$ út, akkor bármely lefogó élhalmaznak (illetve csúcshalmaznak) mind a $k$ útból tartalmaznia kell legalább egy elemet. Mivel az utak diszjunktak, ezek a lefogó elemek páronként különbözők — tehát a lefogó halmaz elemszáma **legalább $k$**. Így mindig teljesül a $\max \le \min$ egyenlőtlenség.

Menger tétele azt mondja ki, hogy ennél több igaz: a két érték **mindig egyenlő**.

> **Tétel (Menger, élváltozat — irányítatlan és irányított gráfra).** Legyen $G$ irányítatlan vagy irányított gráf, és $s \ne t \in V(G)$ két csúcsa. Ekkor az $s$-ből $t$-be menő páronként **éldiszjunkt** (irányítatlan, illetve irányított) utak **maximális száma** egyenlő az $s$-ből $t$-be menő összes utat lefogó **élek minimális számával**.

> **Tétel (Menger, pontváltozat — irányítatlan és irányított gráfra).** Legyen $G$ irányítatlan vagy irányított gráf, és $s \ne t \in V(G)$ két olyan csúcsa, amelyek között **nincs közvetlen él** ($st \notin E(G)$, illetve irányított esetben $s \to t \notin E(G)$). Ekkor az $s$-ből $t$-be menő páronként belsőleg **csúcsdiszjunkt** (irányítatlan, illetve irányított) utak **maximális száma** egyenlő az $s$-ből $t$-be menő összes utat lefogó ($s$-től és $t$-től különböző) **csúcsok minimális számával**.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  thinedge/.style={draw=black!45, thin},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  se/.style={draw=orange!80!black, very thick, dotted}
]
  \begin{scope}[xshift=-3.2cm]
    \node[v] (s) at (-2.6, 0) {$s$};
    \node[v] (a) at (-1.5, 1.1) {$a$};
    \node[v] (b) at (-1.5, 0) {$b$};
    \node[v] (c) at (-1.5, -1.1) {$c$};
    \node[v] (d) at (1.5, 1.1) {$d$};
    \node[v] (e) at (1.5, 0) {$e$};
    \node[v] (g) at (1.5, -1.1) {$f$};
    \node[v] (t) at (2.6, 0) {$t$};
    \node[vr] (m) at (0, 0.6) {$m$};
    \node[vr] (n) at (0, -0.6) {$n$};
    \foreach \p/\q in {s/b, b/m, b/n, m/e, n/e, e/t} { \draw[thinedge] (\p) -- (\q); }
    \foreach \p/\q in {s/a, a/m, m/d, d/t} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {s/c, c/n, n/g, g/t} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -2.04) {\footnotesize $2$ csúcsdiszjunkt út; \\ \footnotesize az $\{m, n\}$ csúcshalmaz minden utat lefog};
  \end{scope}
  \begin{scope}[xshift=3.2cm]
    \node[v] (s) at (-2.6, 0) {$s$};
    \node[v] (a) at (-1.5, 1.1) {$a$};
    \node[v] (b) at (-1.5, 0) {$b$};
    \node[v] (c) at (-1.5, -1.1) {$c$};
    \node[v] (d) at (1.5, 1.1) {$d$};
    \node[v] (e) at (1.5, 0) {$e$};
    \node[v] (g) at (1.5, -1.1) {$f$};
    \node[v] (t) at (2.6, 0) {$t$};
    \node[v] (m) at (0, 0.6) {$m$};
    \node[v] (n) at (0, -0.6) {$n$};
    \foreach \p/\q in {s/a, a/m, m/d, d/t} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {s/c, c/n, n/g, g/t} { \draw[ke] (\p) -- (\q); }
    \foreach \p/\q in {s/b, b/m, m/e, e/t} { \draw[se] (\p) -- (\q); }
    \foreach \p/\q in {b/n, n/e} { \draw[thinedge] (\p) -- (\q); }
    \node[align=center] at (0, -2.04) {\footnotesize $3$ éldiszjunkt út; \\ \footnotesize az $\{sa, sb, sc\}$ élhalmaz minden utat lefog};
  \end{scope}
  \node[align=center] at (0, -2.85) {\footnotesize Példa: ugyanabban a gráfban a pontváltozat közös értéke $2$, az élváltozaté $3$.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*(Miért kell a pontváltozatban kizárni a közvetlen $st$ — irányítottan $s \to t$ — élet? Mert egy közvetlen élet semmilyen közbenső csúcs törlésével nem lehet lefogni; magát $s$-et vagy $t$-t pedig nyilván nem engedhetjük törölni, hiszen akkor egyetlen csúcs minden utat lefogna, miközben akár sok belsőleg diszjunkt út is lehet. Irányított gráfban a fordított irányú $t \to s$ él természetesen megengedett, az nem akadályozza az állítást.)*

A tételeket az előadáson nem bizonyítottuk.

::: kiegeszites
**Kiegészítés — kapcsolat Kőnig tételével.** Érdemes észrevenni, hogy Kőnig tétele a páros gráfok párosításairól (48. szakasz: $\nu = \tau$) Menger tételének pontváltozatából származtatható speciális esetként. Ha egy $G(A, B)$ páros gráfhoz hozzáveszünk egy $s$ csúcsot, amelyet $A$ összes csúcsával, és egy $t$ csúcsot, amelyet $B$ összes csúcsával összekötünk — irányított változatban az éleket $s \to A \to B \to t$ irányba tájolva —, akkor az $s$-től $t$-be menő belsőleg csúcsdiszjunkt utak éppen a $G$-beli független éleknek (párosításoknak), az utakat lefogó csúcshalmazok pedig éppen a $G$ éleit lefogó csúcshalmazoknak felelnek meg. (A többszörös él nélküli $G$-ben $s$ és $t$ között nincs közvetlen él, így Menger ponttétele alkalmazható.)

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  arr/.style={-{Stealth[scale=0.9]}, draw=black!75, thick},
  parr/.style={-{Stealth[scale=0.9]}, draw=red!75!black, very thick}
]
  \node[v] (s) at (-3.3, 0) {$s$};
  \node[v] (t) at (3.3, 0) {$t$};
  \node[v] (a1) at (-1.3, 1.1) {$a_1$};
  \node[v] (a2) at (-1.3, 0) {$a_2$};
  \node[v] (b2) at (1.3, 0) {$b_2$};
  \node[v] (b3) at (1.3, -1.1) {$b_3$};
  \node[vr] (a3) at (-1.3, -1.1) {$a_3$};
  \node[vr] (b1) at (1.3, 1.1) {$b_1$};
  \foreach \p/\q in {s/a2, a2/b1, a3/b3, b3/t} { \draw[arr] (\p) -- (\q); }
  \foreach \p/\q in {s/a1, a1/b1, b1/t, s/a3, a3/b2, b2/t} { \draw[parr] (\p) -- (\q); }
  \node at (-1.3, 1.65) {\footnotesize $A$};
  \node at (1.3, 1.65) {\footnotesize $B$};
  \node[align=center] at (0, -2.19) {\footnotesize A két csúcsdiszjunkt $s$-$t$ út (piros) az $\{a_1b_1, a_3b_2\}$ párosításnak, \\ \footnotesize a lefogó $\{a_3, b_1\}$ csúcshalmaz (piros csúcsok) a $G$ egy lefogó csúcshalmazának felel meg.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

## 51. Többszörös összefüggőség

Az összefüggőség egyszerű tulajdonsága csak annyit mond, hogy bármely két csúcs között van út — de nem méri, mennyire **stabil** ez az összefüggőség. Egy fa például bármely élét törölve szétesik (24. szakasz), és ha nem egyetlen élből áll, bármely nem levél csúcsát törölve is. Egy kör már kibírja egy tetszőleges csúcs vagy él kiesését, de kettőét már nem feltétlenül. Ezt a különbséget tesszük pontossá.

Ha $X \subseteq V(G)$, akkor $G - X$ a $G$-ből az $X$ csúcsainak (és a rájuk illeszkedő éleknek) a törlésével kapott gráf; ha $F \subseteq E(G)$, akkor $G - F$ az $F$ éleinek törlésével kapott gráf.

> **Definíció (többszörös csúcsösszefüggőség).** Legyen $k \ge 1$. A $G$ gráf **$k$-szorosan (csúcs- vagy pont)összefüggő**, ha legalább $k + 1$ csúcsa van, és **bármely** $k - 1$ csúcsát törölve összefüggő marad.

*Megjegyzés ($k = 1$).* Az $1$-szeres csúcsösszefüggőség $0$ csúcs törlését jelenti, vagyis az eddigi közönséges **összefüggőség** fogalmát adja (legalább $2$ csúcsú gráfokra).

Miért szükséges a legalább $k + 1$ csúcs kikötése? Két okból is. Egyrészt a teljes gráfokból ($K_n$) akárhány csúcsot törlünk, teljes gráf marad (nem esik szét), így kikötés nélkül $K_n$ minden $k$-ra $k$-szorosan összefüggő lenne — ehelyett legfeljebb $(n-1)$-szeresen az. Másrészt azért elég a definícióban „**bármely** $k - 1$ csúcs” törlését mondani a „legfeljebb $k - 1$ csúcs” helyett: ha legalább $k + 1$ csúcs van, akkor bármilyen $m < k - 1$ csúcs törlése után is marad legalább két csúcs, így ha a gráf szétesett volna, egyetlen komponenst sem ürítve ki tovább törölhetnénk $(k - 1) - m$ csúcsot, és a gráf továbbra is szétesett maradna.

> **Definíció (többszörös élösszefüggőség).** Legyen $k \ge 1$. A $G$ gráf **$k$-szorosan élösszefüggő**, ha legalább $2$ csúcsa van, és **bárhogy** törlünk belőle legfeljebb $k - 1$ élt, összefüggő marad.

*Megjegyzés ($k = 1$).* Az $1$-szeres élösszefüggőség itt is az eddigi közönséges összefüggőséget jelenti (legalább $2$ csúcsra). Az éleknél azért mondunk „**legfeljebb** $k - 1$ élt”, mert egy kevés élű összefüggő gráfban (például a $K_2$-ben) nem is feltétlenül van $k - 1$ él, így már kevesebb él törlésével is széteshet.

### Példák: egyszeresen és kétszeresen összefüggő gráfok, elvágó él

Nézzünk meg három tanulságos rajzot! Az alábbi ábrákon a kis körök egy-egy összefüggő (sűrű, például $K_3$ vagy nagyobb teljes) részgráfot jelölnek, amelyek több éllel kapcsolódnak a középső csúcsokhoz.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.9,
  pt/.style={circle, draw=black, fill=black, inner sep=1.4pt},
  spt/.style={circle, draw=black, fill=black, inner sep=1.0pt},
  blob/.style={draw=black!75, thick, fill=black!4},
  edge/.style={draw=black!70, thin}
]
  % Balra: 1-szeresen csucsosszefuggo, 3-szorosan elosszefuggo
  \begin{scope}
    \node[pt] (c) at (0, 0) {};
    \foreach \ang/\name in {150/A, 30/B, 270/C} {
      \coordinate (ctr\name) at (\ang:1.55);
      \draw[blob] (ctr\name) circle (0.58);
      \path (ctr\name) ++(\ang+90:0.25) node[spt] (p1\name) {};
      \path (ctr\name) ++(\ang-90:0.25) node[spt] (p2\name) {};
      \path (ctr\name) ++(\ang:0.25) node[spt] (p3\name) {};
      \draw[edge] (p1\name) -- (p2\name) -- (p3\name) -- (p1\name);
      \draw[edge] (c) -- (p1\name);
      \draw[edge] (c) -- (p2\name);
      \draw[edge] (c) -- (p3\name);
    }
    \node[align=center] at (0, -2.55) {\footnotesize csak $1$-szeresen pontösszefüggő\\ \footnotesize (de $3$-szorosan élösszefüggő)};
  \end{scope}

  % Jobbra: 2-szeresen csucsosszefuggo
  \begin{scope}[xshift=6.0cm]
    \node[pt] (c1) at (0, 0.38) {};
    \node[pt] (c2) at (0, -0.38) {};
    \foreach \x/\y/\ang/\name in {-1.85/1.1/150/TL, 1.85/1.1/30/TR, -1.85/-1.1/210/BL, 1.85/-1.1/330/BR} {
      \coordinate (q\name) at (\x, \y);
      \draw[blob] (q\name) circle (0.55);
      \path (q\name) ++(\ang+90:0.23) node[spt] (q1\name) {};
      \path (q\name) ++(\ang-90:0.23) node[spt] (q2\name) {};
      \path (q\name) ++(\ang:0.24) node[spt] (q3\name) {};
      \draw[edge] (q1\name) -- (q2\name) -- (q3\name) -- (q1\name);
      \draw[edge] (c1) -- (q1\name);
      \draw[edge] (c1) -- (q2\name);
      \draw[edge] (c1) -- (q3\name);
      \draw[edge] (c2) -- (q1\name);
      \draw[edge] (c2) -- (q2\name);
      \draw[edge] (c2) -- (q3\name);
    }
    \node[align=center] at (0, -2.55) {\footnotesize $2$-szeresen pontösszefüggő\\ \footnotesize (a két középső csúcs törlésével esik szét)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

- **Bal oldali ábra:** A három háromszögből (három $K_3$-ból, vagy általánosabban három sűrű komponensből) álló gráf mindegyik része $3$ éllel kapcsolódik a középső csúcshoz. Legalább $3$ él kell ahhoz, hogy elvágjuk (így $3$-szorosan élösszefüggő, $\kappa' = 3$), de az **egyetlen középső csúcs** törlésével $3$ darabra esik szét — ezért **csak $1$-szeresen csúcsösszefüggő** ($\kappa = 1$).
- **Jobb oldali ábra:** Ha $4$ komponenst **két** középső csúcshoz kötünk hozzá (mindkettőhöz $3$-$3$ éllel), akkor bármely **egy** csúcs törlése után a gráf összefüggő marad (ha az egyik középsőt töröljük, a másik továbbra is összeköti mind a négy részt; ha az egyik háromszögből törlünk egy csúcsot, a maradék kettő is összeköttetésben marad). A **két** középső csúcs együttes törlésével azonban a gráf $4$ részre esik szét, tehát pontosan **$2$-szeresen csúcsösszefüggő** ($\kappa = 2$).

Mi történik akkor, ha a gráfban van egy **elvágó él** (más szóval **híd**)?

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.4pt},
  blob/.style={draw=black!75, thick, fill=black!4},
  edge/.style={draw=black!70, thin}
]
  \draw[blob] (-1.5, 0) circle (0.62);
  \draw[blob] (1.5, 0) circle (0.62);
  \draw[edge] (-1.85, 0.25) -- (-1.35, -0.25);
  \draw[edge] (-1.75, -0.3) -- (-1.3, 0.3);
  \draw[edge] (-1.55, 0.35) -- (-1.55, -0.35);
  \draw[edge] (1.35, 0.3) -- (1.8, -0.2);
  \draw[edge] (1.35, -0.25) -- (1.85, 0.25);
  \draw[edge] (1.6, 0.35) -- (1.6, -0.35);
  \node[pt] (u) at (-1.12, 0) {};
  \node[pt] (v) at (1.12, 0) {};
  \draw[draw=black, very thick] (u) -- (v) node[midway, above=2pt] {\footnotesize elvágó él (híd)};
\end{tikzpicture}
\end{adjustbox}
\end{center}

- Ez a gráf egyetlen él (a híd) elhagyásával szétesik, tehát **nem $2$-szeresen élösszefüggő**!
- Ebből következően **nem lehet $2$-szeresen csúcsösszefüggő sem**: ha legalább $3$ csúcsa van, akkor a híd valamelyik végpontjának oldalán van legalább még egy csúcs, így az a végpont elvágó csúcs (ha pedig csak $2$ csúcsa van, akkor nincs meg a $k + 1 = 3$ csúcs).
- **Fordítva viszont nem igaz!** Attól, hogy egy gráf *nem* $2$-szeresen csúcsösszefüggő (van elvágó csúcsa), még nyugodtan lehet $2$-szeresen (sőt sokszorosan) élösszefüggő — épp ezt mutatta az első ábra!

### Következmények és az összefüggőségi számok ($\kappa$, $\kappa'$)

A definíciókból és a fenti megfigyelésekből azonnal adódnak a következő kapcsolatok:

> **Következmények.**
>
> 1. Ha $G$ $k$-szorosan csúcsösszefüggő, akkor minden $1 \le k' \le k$-ra $k'$-szeresen csúcsösszefüggő is.
> 2. Ha $G$ $k$-szorosan élösszefüggő, akkor minden $1 \le k' \le k$-ra $k'$-szeresen élösszefüggő is.
> 3. Ha $G$ $k$-szorosan csúcsösszefüggő, akkor $k$-szorosan élösszefüggő is. (**A csúcsösszefüggőség erősebb!**)

Most már egyetlen számmal is mérhetjük egy gráf összefüggőségének erősségét.

> **Definíció ($\kappa$ és $\kappa'$).**
>
> - A $G$ gráf **(csúcs- vagy pont)összefüggőségi száma**, $\kappa(G)$ (olvasd: *kappa*), a legnagyobb olyan $k$, amelyre $G$ $k$-szorosan csúcsösszefüggő (ha $G$ nem összefüggő vagy csak $1$ csúcsa van, akkor $\kappa(G) = 0$).
> - A $G$ gráf **élösszefüggőségi száma**, $\kappa'(G)$ (a szakirodalomban néhol $\lambda(G)$), a legnagyobb olyan $k$, amelyre $G$ $k$-szorosan élösszefüggő (ha $G$ nem összefüggő vagy csak $1$ csúcsa van, akkor $\kappa'(G) = 0$).

**Mi a különbség a két fogalom között?** A „$k$-szorosan összefüggő” egy **tulajdonság** (egy adott gráfra vagy teljesül, vagy nem); a $\kappa(G)$ pedig egy **szám**. A kettő kapcsolata (a fenti 1. következmény miatt): $G$ pontosan akkor $k$-szorosan csúcsösszefüggő, ha $\kappa(G) \ge k$. Ugyanígy: $G$ pontosan akkor $k$-szorosan élösszefüggő, ha $\kappa'(G) \ge k$.

A teljes gráfra $\kappa(K_n) = n - 1$ (és $\kappa'(K_n) = n - 1$). Minden **nem teljes** gráfban viszont van két nem szomszédos csúcs, és a többi csúcsot elhagyva a gráf szétesik; ilyenkor
$$\kappa(G) = \min\{\, |X| : X \subseteq V(G),\ G - X \text{ nem összefüggő} \,\},$$
vagyis a legkisebb **elvágó csúcshalmaz** mérete. Hasonlóan, ha $G$-nek legalább $2$ csúcsa van, $\kappa'(G)$ a legkisebb **elvágó élhalmaz** mérete. Egy olyan csúcsot, amelynek elhagyásával a gráf szétesik, **elvágó csúcsnak**, egy olyan élt, amelynek elhagyásával szétesik, **hídnak** (elvágó élnek) nevezünk. Így egy legalább $3$ csúcsú összefüggő gráf pontosan akkor $2$-szeresen csúcsösszefüggő, ha nincs elvágó csúcsa, és pontosan akkor $2$-szeresen élösszefüggő, ha nincs hídja.

A 3. következmény („a csúcsösszefüggőség erősebb”) számszerű alakja:

> **Tétel (Whitney-egyenlőtlenség).** Minden gráfra
> $$\kappa'(G) \ge \kappa(G), \qquad \text{sőt} \qquad \kappa(G) \le \kappa'(G) \le \delta(G),$$
> ahol $\delta(G)$ a gráf minimális fokszáma.

A két szám között a különbség **tetszőlegesen nagy** lehet (a fordított irány tehát nagyon nem igaz). *Példa:* ragasszunk össze két $K_6$-ot egyetlen közös csúcsban. A közös csúcs elvágó csúcs, tehát $\kappa = 1$. Az élösszefüggőség viszont $5$: ha egy élhalmaz törlése után a gráf szétesik, akkor valamelyik $K_6$ csúcsai két nemüres részre ($a$ és $6 - a$ csúcsra) esnek szét (ha egyik sem esne szét, a közös csúcs miatt mindkettő ugyanabba a részbe kerülne), és ehhez a $K_6$-ból legalább $a(6 - a) \ge 5$ élt kellett törölni. A gráf tehát $5$-szörösen élösszefüggő, de még $2$-szeresen sem csúcsösszefüggő.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  edge/.style={draw=black!75, thick}
]
  \node[pt] (a1) at (-0.6, 1.04) {};
  \node[pt] (a2) at (-1.8, 1.04) {};
  \node[pt] (a3) at (-2.4, 0) {};
  \node[pt] (a4) at (-1.8, -1.04) {};
  \node[pt] (a5) at (-0.6, -1.04) {};
  \node[pt] (b1) at (0.6, -1.04) {};
  \node[pt] (b2) at (1.8, -1.04) {};
  \node[pt] (b3) at (2.4, 0) {};
  \node[pt] (b4) at (1.8, 1.04) {};
  \node[pt] (b5) at (0.6, 1.04) {};
  \node[ptr] (c) at (0, 0) {};
  \foreach \p/\q in {c/a1, c/a2, c/a3, c/a4, c/a5, a1/a2, a1/a3, a1/a4, a1/a5, a2/a3, a2/a4, a2/a5, a3/a4, a3/a5, a4/a5} { \draw[edge] (\p) -- (\q); }
  \foreach \p/\q in {c/b1, c/b2, c/b3, c/b4, c/b5, b1/b2, b1/b3, b1/b4, b1/b5, b2/b3, b2/b4, b2/b5, b3/b4, b3/b5, b4/b5} { \draw[edge] (\p) -- (\q); }
  \node[align=center] at (0, -1.89) {\footnotesize Két $K_6$ egy közös csúccsal: a piros csúcs törlése szétvágja \\ \footnotesize a gráfot ($\kappa = 1$), de ehhez élből legalább $5$ kell ($\kappa' = 5$).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*További példák:*

| gráf | $\kappa$ | $\kappa'$ | $\delta$ |
|:--|:-:|:-:|:-:|
| fa ($n \ge 2$) | $1$ | $1$ | $1$ |
| kör, $C_n$ | $2$ | $2$ | $2$ |
| teljes gráf, $K_n$ | $n - 1$ | $n - 1$ | $n - 1$ |
| teljes páros gráf, $K_{a,b}$ ($a \le b$) | $a$ | $a$ | $a$ |
| két háromszög egy közös csúccsal | $1$ | $2$ | $2$ |
| két $K_6$ egy közös csúccsal | $1$ | $5$ | $5$ |

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  ptr/.style={circle, draw=red!75!black, fill=red!75!black, inner sep=2.4pt},
  edge/.style={draw=black!75, thick}
]
  \begin{scope}[xshift=-4.6cm]
    \node[pt] (a) at (-0.9, 0.6) {};
    \node[pt] (b) at (-0.9, -0.6) {};
    \node[pt] (c) at (-0.2, 0) {};
    \node[pt] (d) at (0.7, 0) {};
    \node[pt] (e) at (1, 0.8) {};
    \node[pt] (g) at (1, -0.8) {};
    \foreach \p/\q in {a/c, b/c, c/d, d/e, d/g} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.69) {\footnotesize fa \\ \footnotesize $\kappa = \kappa' = 1$};
  \end{scope}
  \begin{scope}[xshift=-1.7cm]
    \node[pt] (v1) at (0, 1) {};
    \node[pt] (v2) at (0.87, 0.5) {};
    \node[pt] (v3) at (0.87, -0.5) {};
    \node[pt] (v4) at (0, -1) {};
    \node[pt] (v5) at (-0.87, -0.5) {};
    \node[pt] (v6) at (-0.87, 0.5) {};
    \foreach \p/\q in {v1/v2, v2/v3, v3/v4, v4/v5, v5/v6, v6/v1} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.69) {\footnotesize $C_6$ \\ \footnotesize $\kappa = \kappa' = 2$};
  \end{scope}
  \begin{scope}[xshift=1.2cm]
    \node[pt] (a) at (-0.8, -0.8) {};
    \node[pt] (b) at (0.8, -0.8) {};
    \node[pt] (c) at (0.8, 0.8) {};
    \node[pt] (d) at (-0.8, 0.8) {};
    \foreach \p/\q in {a/b, b/c, c/d, d/a, a/c, b/d} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.69) {\footnotesize $K_4$ \\ \footnotesize $\kappa = \kappa' = 3$};
  \end{scope}
  \begin{scope}[xshift=4cm]
    \node[pt] (a) at (-0.5, 0.8) {};
    \node[pt] (b) at (0.5, 0.8) {};
    \node[pt] (c) at (-1, -0.8) {};
    \node[pt] (d) at (0, -0.8) {};
    \node[pt] (e) at (1, -0.8) {};
    \foreach \p/\q in {a/c, a/d, a/e, b/c, b/d, b/e} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.69) {\footnotesize $K_{2,3}$ \\ \footnotesize $\kappa = \kappa' = 2$};
  \end{scope}
  \begin{scope}[xshift=6.9cm]
    \node[pt] (a) at (-1, 0.7) {};
    \node[pt] (b) at (-1, -0.7) {};
    \node[pt] (d) at (1, 0.7) {};
    \node[pt] (e) at (1, -0.7) {};
    \node[ptr] (c) at (0, 0) {};
    \foreach \p/\q in {a/b, b/c, c/a, c/d, d/e, e/c} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.69) {\footnotesize két háromszög \\ \footnotesize $\kappa = 1$, $\ \kappa' = 2$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — a $\kappa(G) \le \kappa'(G) \le \delta(G)$ egyenlőtlenség bizonyítása.**

**$\kappa' \le \delta$:** Ha $n = 1$ vagy $G$ nem összefüggő, $\kappa' = 0 \le \delta$. Különben ha $v$ egy minimális fokú csúcs, akkor a rá illeszkedő $\delta$ élt elhagyva $v$ izolált lesz, így a gráf szétesik.

**$\kappa \le \kappa'$:** Ha $G$ teljes gráf, $\kappa = \kappa' = n - 1$. Egyébként legyen $F$ egy legkisebb elvágó élhalmaz ($|F| = \kappa'$), és legyen $S$ a $G - F$ egyik komponensének csúcshalmaza; a minimalitás miatt $F$ éppen az $S$ és $V \setminus S$ közötti élek halmaza. Ha $S$ minden csúcsa $V \setminus S$ minden csúcsával szomszédos, akkor $|F| = |S| \cdot |V \setminus S| \ge n - 1 \ge \kappa$. Különben van egy $s \in S$ és egy $t \notin S$ nem szomszédos csúcspár. Válasszunk minden $F$-beli élnek egy végpontját: ha az él $s$-re illeszkedik, a másik végpontját (ez nem $t$, hiszen $st$ nem él), különben az $S$-beli végpontját. A kiválasztott csúcsok $X$ halmazára $|X| \le |F|$ és $s, t \notin X$. Minden $s$-ből $t$-be vezető út valahol átlép $S$-ből $V \setminus S$-be egy $F$-beli élen, és ennek az élnek a kiválasztott végpontja rajta van az úton. Tehát $G - X$-ben $s$ és $t$ között nincs út, vagyis $\kappa \le |X| \le \kappa'$. $\blacksquare$
:::

::: kiegeszites
**Kiegészítés — egy tanulságos buktató: páros fokú gráfok élvágásai.** Létezik-e olyan egyszerű gráf, amelynek **minden** fokszáma $4$, élösszefüggőségi száma $3$ és pontösszefüggőségi száma $2$? Meglepő módon **nem**. Ha minden fokszám páros, akkor minden $S \subseteq V$ halmazra a kézfogási lemma szerint
$$\sum_{v \in S}\deg(v) = 2\,e(S) + e(S, V \setminus S),$$
ahol $e(S)$ az $S$-en belüli, $e(S, V \setminus S)$ az $S$-ből kifutó élek száma. A bal oldal páros, így $e(S, V \setminus S)$ is páros. Minden elvágó élhalmaz tartalmaz egy ilyen „$S$ és a komplementere közötti” élhalmazt, a legkisebb pedig éppen ilyen, tehát **páros fokú gráfban $\kappa'$ páros**. Egy $4$-reguláris gráfban így $\kappa' \in \{0, 2, 4\}$.

Ha a fokszámokra csak alsó korlátot írunk elő ($\delta \ge 4$), a kívánt viselkedés már előállítható. Vegyünk két $K_5$-öt, $a_1, \dots, a_5$ és $b_1, \dots, b_5$ csúcsokkal, és kössük össze őket az $a_1b_1$, $a_1b_2$, $a_2b_3$ élekkel. A minimális fokszám $4$. A három összekötő él elvágó élhalmaz, és kisebb nincs (egy $K_5$ kettévágásához legalább $4$ él kell), tehát $\kappa' = 3$. Az $\{a_1, a_2\}$ csúcsok elhagyása szétvágja a gráfot, egyetlen csúcsé nem, tehát $\kappa = 2$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick}
]
  \node[vr] (a1) at (-1.31, 0.79) {$a_1$};
  \node[vr] (a2) at (-1.31, -0.79) {$a_2$};
  \node[v] (a3) at (-2.82, -1.28) {$a_3$};
  \node[v] (a4) at (-3.75, 0) {$a_4$};
  \node[v] (a5) at (-2.82, 1.28) {$a_5$};
  \node[v] (b1) at (1.98, 1.28) {$b_1$};
  \node[v] (b2) at (1.05, 0) {$b_2$};
  \node[v] (b3) at (1.98, -1.28) {$b_3$};
  \node[v] (b4) at (3.49, -0.79) {$b_4$};
  \node[v] (b5) at (3.49, 0.79) {$b_5$};
  \foreach \p/\q in {a1/a2, a1/a3, a1/a4, a1/a5, a2/a3, a2/a4, a2/a5, a3/a4, a3/a5, a4/a5} { \draw[edge] (\p) -- (\q); }
  \foreach \p/\q in {b1/b2, b1/b3, b1/b4, b1/b5, b2/b3, b2/b4, b2/b5, b3/b4, b3/b5, b4/b5} { \draw[edge] (\p) -- (\q); }
  \foreach \p/\q in {a1/b1, a1/b2, a2/b3} { \draw[pe] (\p) -- (\q); }
  \node[align=center] at (0, -2.24) {\footnotesize A három piros él elhagyása szétvágja a gráfot ($\kappa' = 3$), \\ \footnotesize de ehhez a két piros csúcs, $a_1$ és $a_2$ törlése is elég ($\kappa = 2$).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

:::

### A többszörös összefüggőség útjellemzése

Most érünk el a két téma találkozásához: Menger tételéből azonnal megkapjuk a $k$-szoros csúcs- és élösszefüggőség jellemzését diszjunkt utakkal.

> **Tétel (a többszörös összefüggőség útjellemzése).**
>
> 1. (Whitney) Egy $G$ gráf pontosan akkor **$k$-szorosan csúcsösszefüggő**, ha legalább $k + 1$ csúcsa van, és **bármely** két különböző csúcsa között létezik $k$ páronként belsőleg **csúcsdiszjunkt** út.
> 2. Egy legalább $2$ csúcsú $G$ gráf pontosan akkor **$k$-szorosan élösszefüggő**, ha **bármely** két különböző csúcsa között létezik $k$ páronként **éldiszjunkt** út.

*Bizonyítás (Menger tételéből).*

**A 2. állítás:** Ha bármely két csúcs között van $k$ éldiszjunkt út, és elhagyunk legfeljebb $k - 1$ élt, akkor bármely két csúcs között legalább egy út sértetlen marad: a gráf összefüggő. Megfordítva, ha $G$ $k$-szorosan élösszefüggő, akkor legfeljebb $k - 1$ él törlésével semmilyen $s \ne t$ csúcspár nem választható el, tehát minden $s$-t és $t$-t elválasztó élhalmaz legalább $k$ elemű, és Menger tételének élváltozata szerint van $k$ éldiszjunkt $s$-$t$ út. $\blacksquare$

**Az 1. állítás:** A $\Leftarrow$ irány ugyanígy adódik: ha bármely két csúcs között van $k$ belsőleg csúcsdiszjunkt út, és törlünk $k - 1$ csúcsot, akkor a megmaradó (legalább két) csúcs bármelyik két eleme között legalább egy út érintetlen marad, így $G$ összefüggő marad. A $\Rightarrow$ irány **nem szomszédos** $s, t$ csúcspárokra közvetlenül következik Menger tételének pontváltozatából: $k - 1$ csúcs törlése nem választja el őket, tehát minden elválasztó csúcshalmaz legalább $k$ elemű. A szomszédos csúcspárok esetét a kiegészítésben igazoljuk.

::: kiegeszites
**Kiegészítés — az 1. állítás szomszédos csúcspárokra.** Tegyük fel, hogy $G$ $k$-szorosan csúcsösszefüggő ($|V(G)| \ge k + 1$), és $s, t \in V(G)$ szomszédosak ($st \in E(G)$). Hagyjuk el a közvetlen $st$ élet; legyen $G' = G - st$. Azt állítjuk, hogy $G'$-ben semmilyen $X \subseteq V(G) \setminus \{s, t\}$, $|X| \le k - 2$ csúcshalmaz nem választhatja el $s$-et és $t$-t.

Ha ugyanis $G' - X$-ben nem volna $s$-$t$ út, akkor $s$ és $t$ a $G' - X$ gráf két különböző komponensében, $C_s$-ben és $C_t$-ben lenne (és $G - X$-ben csak az $st$ él kötné össze ezt a két részt). Mivel $|V(G) \setminus X| \ge (k + 1) - (k - 2) = 3$, a két rész közül legalább az egyikben — mondjuk $C_s$-ben — van egy $s$-től (és $t$-től) különböző $w$ csúcs. Ekkor azonban az $X \cup \{s\}$ csúcshalmaz mérete legfeljebb $k - 1$, és $G - (X \cup \{s\})$-ben nincs út $w$ és $t$ között — ellentmondás azzal, hogy $G$ $k$-szorosan csúcsösszefüggő.

Tehát $G'$-ben $s$ és $t$ nem szomszédosak (ha $G$-ben többszörös élek is megengedettek, és $s$ és $t$ között több közvetlen él fut, akkor a $G'$-t az összes $st$-él törlésével képezzük; az érvelés erre is változatlanul érvényes), és elválasztó csúcshalmazuk mérete legalább $k - 1$. Menger tételének pontváltozata szerint $G'$-ben van $k - 1$ belsőleg csúcsdiszjunkt $s$-$t$ út; ezekhez egy közvetlen $st$ élet hozzávéve $k$ belsőleg csúcsdiszjunkt utat kapunk $G$-ben. $\blacksquare$
:::

### Kétszeres összefüggőség és körök

A $k = 2$ eset különösen szemléletes, mert két belsőleg csúcsdiszjunkt $s$-$t$ út együtt egy **kört** alkot.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  gone/.style={draw=black!40, thick, dotted}
]
  \node[v] (s) at (-2.2, 0) {$s$};
  \node[v] (t) at (2.2, 0) {$t$};
  \node[pt] (a) at (-1.2, 0.9) {};
  \node[pt] (b) at (0, 1.1) {};
  \node[pt] (c) at (1.2, 0.9) {};
  \node[pt] (d) at (-0.8, -0.9) {};
  \node[pt] (e) at (0.8, -0.9) {};
  \foreach \p/\q in {s/a, a/b, b/c, c/t} { \draw[pe] (\p) -- (\q); }
  \foreach \p/\q in {s/d, d/e, e/t} { \draw[ke] (\p) -- (\q); }
  \foreach \p/\q in {a/d, b/e} { \draw[gone] (\p) -- (\q); }
  \node[align=center] at (0, -1.6) {\footnotesize Két belsőleg csúcsdiszjunkt $s$-$t$ út együtt egy kör.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Tétel.** Legyen $G$ legalább $3$ csúcsú egyszerű gráf. A következők ekvivalensek:
>
> 1. $G$ $2$-szeresen (csúcs)összefüggő;
> 2. $G$ bármely két csúcsán átmegy egy közös kör;
> 3. $G$-ben nincs izolált csúcs, és bármely két élén átmegy egy közös kör.

::: kiegeszites
**Kiegészítés — bizonyítás.** **$1 \Rightarrow 2$:** Whitney fenti tétele szerint bármely két csúcs között van két belsőleg csúcsdiszjunkt út, ezek együtt kört alkotnak.

**$2 \Rightarrow 1$:** A gráf összefüggő (bármely két csúcs egy körön, tehát egy úton van). Hagyjunk el egy $w$ csúcsot, és legyen $u, v$ két másik csúcs. A közös körük két, belsőleg diszjunkt $u$-$v$ útra bomlik, és $w$ ezek közül legfeljebb az egyiken van; a másik út $G - w$-ben is megvan. Tehát $G - w$ összefüggő.

**$1 \Rightarrow 3$:** Legyen $e$ és $f$ két él. Osszuk fel mindkettőt egy-egy új csúccsal, $x$-szel és $y$-nal (soros bővítés). A kapott $G'$ gráf is $2$-szeresen összefüggő: ha $x$-et hagyjuk el, $G - e$ egy felosztása marad ($f$-en az $y$ csúccsal), amely összefüggő, mert $\kappa' \ge \kappa \ge 2$ miatt $G$-ben nincs híd; ha egy régi $w$ csúcsot, akkor $G - w$ egy felosztását kapjuk, amelyhez $x$ és $y$ legalább egy éllel kapcsolódik. Az $1 \Rightarrow 2$ irány szerint $x$ és $y$ rajta van $G'$ egy közös körén. Ez a kör $x$-en áthaladva az $e$ mindkét felét használja, $y$-on áthaladva az $f$ mindkét felét; a felosztást visszacsinálva egy $G$-beli kört kapunk, amely $e$-n és $f$-en is átmegy.

**$3 \Rightarrow 2$:** Mivel $n \ge 3$ és nincs izolált csúcs, legalább két él van, így a feltétel szerint minden él rajta van egy körön; ezért minden csúcs foka legalább $2$. Két csúcs, $u$ és $v$ esetén válasszunk tehát egy $u$-ra illeszkedő $e$ és egy $v$-re illeszkedő $f \ne e$ élt. Az $e$-n és $f$-en átmenő kör $u$-n és $v$-n is átmegy. $\blacksquare$
:::

Hasonlóan: egy összefüggő gráf pontosan akkor $2$-szeresen **élösszefüggő**, ha minden éle rajta van egy körön (nincs hídja), és ez pontosan akkor teljesül, ha bármely két csúcsa rajta van egy közös **zárt vonalon** (a két éldiszjunkt út egymás után fűzve zárt vonal, de csúcsok ismétlődhetnek benne).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  arr/.style={-{Stealth[scale=0.9]}, draw=black!75, thick},
  num/.style={midway, fill=white, inner sep=1pt, font=\scriptsize}
]
  \node[v] (u) at (-1.6, 0.8) {$u$};
  \node[v] (b) at (-1.6, -0.8) {};
  \node[v] (d) at (1.6, 0.8) {};
  \node[v] (v) at (1.6, -0.8) {$v$};
  \node[vr] (c) at (0, 0) {};
  \draw[arr] (u) -- node[num] {1} (c);
  \draw[arr] (c) -- node[num] {2} (d);
  \draw[arr] (d) -- node[num] {3} (v);
  \draw[arr] (v) -- node[num] {4} (c);
  \draw[arr] (c) -- node[num] {5} (b);
  \draw[arr] (b) -- node[num] {6} (u);
  \node[align=center] at (0, -1.94) {\footnotesize Nincs híd, ezért $u$ és $v$ közös zárt vonalon van (a számok a bejárás sorrendjét mutatják), \\ \footnotesize de közös körön nincs: a vonal a piros elvágó csúcson kétszer halad át.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

## 52. Ramsey tétele

> **Algoritmikus példa:** [Ramsey-számok (K₅, K₈, Paley(17)) & Schur-tétel](../../algorithms/ramsey-schur.html)

> **Feladat (Fazekas Tünde *Ramsey tételéről* című anyagának bevezető példája nyomán).** Igaz-e, hogy egy $6$ fős társaságban biztosan van $3$ ember, akik mind jóban vannak egymással ($3$ fős **klikk**), vagy $3$, akik páronként nem kedvelik egymást ($3$-as **antiklikk**)? (Feltesszük, hogy a kedvelés – nem kedvelés kölcsönös.)

Fogalmazzuk át gráfokra: a csúcsok a társaság $6$ tagja, az élek a kedvelési viszonyok. Egy $3$ fős klikk egy háromszög ($\triangle$) a $G$ gráfban, egy $3$-as antiklikk pedig három független csúcs — vagyis egy háromszög a $\overline{G}$ komplementer gráfban. Így szimmetrikusabb a megfogalmazás, ha a $K_6$ teljes gráf összes élét **két színnel színezzük**: **pirosra** az eredeti éleket (kedvelés), **kékre** a nem-éleket (nem kedvelés). A kérdés ekkor: **lesz-e biztosan piros vagy kék háromszög?**

*Igen.* Válasszunk egy tetszőleges csúcsot. Ebből $5$ él indul, két színnel színezve; a skatulyaelv szerint legalább $3$ azonos színű, mondjuk piros. Tekintsük az ezekkel elért $3$ csúcsot:

- ha közöttük van legalább egy piros él, akkor az a kiinduló csúccsal együtt **piros háromszöget** alkot;
- ha közöttük nincs piros él, akkor mind a három összekötő él kék, tehát **kék háromszöget** kapunk. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pto/.style={circle, draw=black!50, fill=white, inner sep=1.8pt},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  gone/.style={draw=black!40, thick, dotted}
]
  \begin{scope}[xshift=-4.5cm]
    \node[v] (v) at (0, -1.2) {$v$};
    \node[v] (a) at (-1.2, 0.6) {$a$};
    \node[v] (b) at (0, 1.1) {$b$};
    \node[v] (c) at (1.2, 0.6) {$c$};
    \foreach \p/\q in {v/a, v/b, v/c} { \draw[pe] (\p) -- (\q); }
    \node[pto] (x) at (-1.4, -0.7) {};
    \node[pto] (y) at (1.4, -0.7) {};
    \foreach \p/\q in {v/x, v/y} { \draw[gone] (\p) -- (\q); }
    \node[align=center] at (0, -1.85) {\footnotesize legalább $3$ piros él indul $v$-ből};
  \end{scope}
  \begin{scope}[xshift=0cm]
    \node[v] (v) at (0, -1.2) {$v$};
    \node[v] (a) at (-1.2, 0.6) {$a$};
    \node[v] (b) at (0, 1.1) {$b$};
    \node[v] (c) at (1.2, 0.6) {$c$};
    \foreach \p/\q in {v/a, v/b, v/c, a/b} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -2.09) {\footnotesize ha $a, b, c$ között van piros él: \\ \footnotesize piros háromszög ($v, a, b$)};
  \end{scope}
  \begin{scope}[xshift=4.5cm]
    \node[v] (v) at (0, -1.2) {$v$};
    \node[v] (a) at (-1.2, 0.6) {$a$};
    \node[v] (b) at (0, 1.1) {$b$};
    \node[v] (c) at (1.2, 0.6) {$c$};
    \foreach \p/\q in {v/a, v/b, v/c} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {a/b, b/c, c/a} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -2.09) {\footnotesize ha nincs piros él: \\ \footnotesize kék háromszög ($a, b, c$)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

Mivel $K_6 \subset K_7 \subset K_8 \subset \dots$, az állítás automatikusan igaz minden $n \ge 6$ csúcsú teljes gráfra is. **$K_5$-ben azonban még nem igaz:** a $K_5$ éleit színezzük úgy, hogy egy ötszög ($C_5$) élei legyenek pirosak, az átlók (egy ötágú csillag élei) pedig kékek. Mindkét színosztály egy-egy ötszög, így nincs egyszínű háromszög (a piros kör komplementere ugyanilyen ötszög).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=1.0,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  red/.style={draw=red!75!black, very thick},
  blue/.style={draw=blue!70!black, thick, dashed}
]
  \foreach \i in {0,1,2,3,4} { \coordinate (p\i) at (90 + 72*\i:1.4); }
  \draw[red] (p0) -- (p1) -- (p2) -- (p3) -- (p4) -- (p0);
  \draw[blue] (p0) -- (p2) -- (p4) -- (p1) -- (p3) -- (p0);
  \foreach \i in {0,1,2,3,4} { \node[pt] at (p\i) {}; }
  \node[align=center] at (0, -2.05) {\footnotesize A $K_5$ egyszínű háromszög nélküli színezése: \\ \footnotesize piros (folytonos) ötszög, kék (szaggatott) csillag.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Általánosítás és a Ramsey-számok

Természetes általánosítás: adott $k$-hoz milyen $n$-re igaz, hogy a $K_n$ éleit tetszőlegesen két színnel (pirosra és kékre) színezve lesz egyszínű (minden éle piros vagy minden éle kék) $k$ csúcsú teljes részgráf? Sőt általánosabban, eltérő méreteket is előírhatunk a két színnek:

> **Tétel (Ramsey, 1930).** Minden $k, l \ge 1$ egészhez van olyan $n$, hogy bármely $n$ csúcsú egyszerű gráfban van $k$ csúcsú teljes részgráf ($K_k$) vagy $l$ csúcsú üres részgráf ($l$ független csúcs).
>
> Ekvivalens alak: a $K_n$ éleit akárhogyan színezzük pirosra és kékre, lesz **piros $K_k$** vagy **kék $K_l$**.

Első pillantásra nem nyilvánvaló, hogy egyáltalán **létezik** ilyen $n$. Ha például megpróbáljuk ugyanazt a közvetlen felezést, mint $K_6$-nál: egy csúcsból $n - 1$ él indul, így valamelyik színből legalább $\lceil \frac{n-1}{2} \rceil$ megy egy részhalmazba — de egyetlen lépésben e csúcsok között még nem garantált az egyszínű $K_k$ vagy $K_l$. Annyi biztos, hogy ha egy adott $n$-re igaz az állítás, akkor minden $\ge n$ csúcsszámra is igaz lesz (hiszen a nagyobb teljes gráf tartalmazza a $K_n$-et). Ezért érdemes a legkisebb jó csúcsszámot keresni.

> **Definíció (Ramsey-szám).** Az $R(k, l)$ **Ramsey-szám** a legkisebb olyan $n$, amelyre a $K_n$ éleinek bármely piros–kék színezésében van piros $K_k$ vagy kék $K_l$.

Az $R(k, l) = n$ állítás tehát két dolgot jelent: (1) $K_n$ **minden** piros–kék színezésében van piros $K_k$ vagy kék $K_l$ ($R(k, l) \le n$), és (2) $K_{n-1}$-nek **van** olyan színezése, amelyben egyik sincs ($R(k, l) > n - 1$). Egyetlen konkrét színezés tehát mindig csak **alsó becslést** adhat; felső becsléshez minden színezést le kell fedni.

**Egyszerű tulajdonságok és kis értékek:**

- $R(k, l) = R(l, k)$, mert a két szín szerepe szimmetrikus.
- $R(2, l) = l$ és $R(k, 2) = k$: a $K_l$ egy színezésében vagy van legalább egy piros él (ez már egy piros $K_2$), vagy nincs piros él — ekkor viszont mind a $\binom{l}{2}$ él kék, tehát az egész gráf egy kék $K_l$. Az $n = l - 1$ csúcson a csupa kék színezésben egyik sincs. *(Megállapodás szerint $R(1, l) = 1$, hiszen egy csúcs már $K_1$.)*
- Az előző feladat éppen azt mutatta meg, hogy $R(3, 3) = 6$.

### Bevezető példa a felső becslésre: $R(3, 4) \le 10$ és $R(3, 4) \le 9$

Vegyük észre, hogy $R(3, 3) = 6 = 3 + 3 = R(2, 3) + R(3, 2)$. Ez felveti a kérdést: igaz-e általában az $R(k, l) \le R(k-1, l) + R(k, l-1)$ becslés? Próbáljuk ki először $R(3, 4)$-re! Ha a képlet igaz, akkor
$$R(3, 4) \le R(2, 4) + R(3, 3) = 4 + 6 = 10.$$

**Igazoljuk közvetlenül, hogy $R(3, 4) \le 10$!** Tekintsük $K_{10}$ egy tetszőleges piros–kék színezését, és válasszunk ki egy „**kedvenc csúcsot**”. Ebből $9$ él indul ki. Az alábbi két eset egyikének teljesülnie kell:

- **I. eset: a kedvenc csúcsból $< R(2, 4) = 4$ (azaz legfeljebb $3$) piros él indul.**
  Ekkor a maradék (kék éllel elért) oldalon legalább $9 - 3 = 6 = R(3, 3)$ csúcs van. (A legfeljebb $3$ piros szomszédból itt nem jutnánk $K_4$-ig, ha nincs közöttük piros él — a másik oldalon viszont elég csúcs van!) Ezen a legalább $6$ kék szomszédban $R(3, 3) = 6$ miatt vagy van piros $K_3$ ($\checkmark$), vagy van kék $\triangle$, amely a kedvenc csúccsal együtt **kék $K_4$-et** alkot ($\checkmark$).
- **II. eset: a kedvenc csúcsból legalább $4$ piros él indul.**
  Ha e legalább $4$ csúcs között van piros él, az a kedvenc csúccsal **piros $K_3$-at** ad ($\checkmark$). Ha nincs közöttük piros él, akkor mind a négy (vagy több) csúcs között csupa kék él fut, tehát van **kék $K_4$** ($\checkmark$).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  set/.style={draw=black!45, dashed, rounded corners=6pt}
]
  \begin{scope}[xshift=-3.2cm]
    \node[v] (v) at (0, -1.4) {$v$};
    \draw[set] (-2.6, 0.2) rectangle (-0.7, 1.4);
    \draw[set] (-0.4, 0.2) rectangle (2.6, 1.4);
    \node[pt] (a1) at (-2.2, 0.5) {};
    \node[pt] (a2) at (-1.65, 0.5) {};
    \node[pt] (a3) at (-1.1, 0.5) {};
    \node[pt] (b0) at (0, 0.5) {};
    \node[pt] (b1) at (0.44, 0.5) {};
    \node[pt] (b2) at (0.88, 0.5) {};
    \node[pt] (b3) at (1.32, 0.5) {};
    \node[pt] (b4) at (1.76, 0.5) {};
    \node[pt] (b5) at (2.2, 0.5) {};
    \foreach \p/\q in {v/a1, v/a2, v/a3} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {v/b0, v/b1, v/b2, v/b3, v/b4, v/b5} { \draw[ke] (\p) -- (\q); }
    \node at (-1.65, 1.05) {\footnotesize $\le 3$ csúcs};
    \node at (1.1, 1.05) {\footnotesize $\ge 6 = R(3, 3)$ csúcs};
    \node[align=center] at (0, -2.34) {\footnotesize I. eset: a kék szomszédok között piros $K_3$ \\ \footnotesize vagy kék $K_3$ van; ez utóbbi $v$-vel kék $K_4$};
  \end{scope}
  \begin{scope}[xshift=3.2cm]
    \node[v] (v) at (0, -1.4) {$v$};
    \node[v] (a) at (-1.5, 0.3) {$a$};
    \node[v] (b) at (-0.5, 1.1) {$b$};
    \node[v] (c) at (0.5, 1.1) {$c$};
    \node[v] (d) at (1.5, 0.3) {$d$};
    \foreach \p/\q in {v/a, v/b, v/c, v/d} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {a/b, a/c, a/d, b/c, b/d, c/d} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -2.34) {\footnotesize II. eset: ha $a, b, c, d$ között nincs \\ \footnotesize piros él, akkor kék $K_4$-et alkotnak};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

Ez bizonyítja, hogy $10$ csúcsra biztosan teljesül, de **lehet, hogy kevesebb is elég**. Nézzük meg $n = 9$-re!

> **Állítás.** $R(3, 4) \le 9$.

*Bizonyítás.* Tekintsük $K_9$ egy tetszőleges piros–kék színezését. Ha van olyan csúcs, amelyből $\ge 4$ piros él indul, az a II. eset szerint kész ($\checkmark$); ha pedig van olyan, amelyből $\le 2$ piros él indul, akkor abból legalább $8 - 2 = 6$ kék él indul, ami az I. eset szerint kész ($\checkmark$).

Mivel *bármely* csúcs kinevezhető kedvenc csúcsnak, csak akkor maradhatna el a piros $K_3$ és a kék $K_4$, ha **minden** csúcsból pontosan $3$ piros (és $5$ kék) él indulna ki. Ekkor azonban a piros élek gráfjában $9$ csúcs mindegyikének foka $3$ volna, így a fokszámösszeg $9 \cdot 3 = 27$ — páratlan! Ez ellentmond a kézfogási lemmának. Tehát $n = 9$ is elég. $\blacksquare$

*(Feladat: $n = 8$-ra már nem igaz — ezt lentebb a $K_8$ egy színezésével, majd az $R(4, 4) > 17$ alsó becslésből is belátjuk.)*

### Az Erdős–Szekeres-egyenlőtlenség és a binomiális felső becslés

Most lássuk ugyanezt a gondolatmenetet általánosan!

> **Tétel (Erdős–Szekeres-egyenlőtlenség).** Minden $k, l \ge 3$ esetén (illetve $k, l \ge 2$-re is, ha $R(1, \cdot) = 1$)
> $$R(k, l) \le R(k - 1, l) + R(k, l - 1).$$

*Bizonyítás.* Legyen $n = R(k - 1, l) + R(k, l - 1)$, és színezzük a $K_n$ éleit tetszőlegesen pirosra és kékre. Válasszunk ki egy kedvenc csúcsot; ennek $n - 1$ szomszédja van.

- **I. eset:** a kedvenc csúcsból legfeljebb $R(k - 1, l) - 1$ piros él indul. Ekkor legalább
  $$(n - 1) - \big(R(k - 1, l) - 1\big) = n - R(k - 1, l) = R(k, l - 1)$$
  kék él indul belőle. A kék szomszédok legalább $R(k, l - 1)$ elemű halmazában az $R(k, l - 1)$ definíciója szerint vagy van piros $K_k$ ($\checkmark$), vagy van kék $K_{l-1}$, amelyhez a kedvenc csúcsot hozzávéve kék $K_l$-t kapunk ($\checkmark$).
- **II. eset:** a kedvenc csúcsból legalább $R(k - 1, l)$ piros él indul. E piros szomszédok között az $R(k - 1, l)$ definíciója szerint vagy van piros $K_{k-1}$ — amely a kedvenc csúccsal együtt piros $K_k$-t ad ($\checkmark$) —, vagy van kék $K_l$ ($\checkmark$). $\blacksquare$

Ez a tétel egyúttal **Ramsey tételének bizonyítását is adja**, $k + l$ szerinti teljes indukcióval. A bizonyítás ugyanis csak annyit használt, hogy a két kisebb Ramsey-szám, $R(k - 1, l)$ és $R(k, l - 1)$ létezik — ez az indukciós feltevés —, és ebből megkaptuk, hogy $R(k, l)$ is létezik; a kezdő esetek ($R(1, l) = R(k, 1) = 1$, $R(2, l) = l$, $R(k, 2) = k$) pedig közvetlenül láthatók. Ha az $R(k, l)$-re kapott rekurzív felső korlátokat táblázatba foglaljuk ($k, l \ge 2$), a táblázatban éppen **az 1-esek nélküli Pascal-háromszög** jelenik meg (minden mező a felette és a tőle balra álló mező összege):

| $k \backslash l$ | $2$ | $3$ | $4$ | $5$ |
|:-:|:-:|:-:|:-:|:-:|
| **$2$** | $2$ | $3$ | $4$ | $5$ |
| **$3$** | $3$ | $6$ | $10$ | $15$ |
| **$4$** | $4$ | $10$ | $20$ | |
| **$5$** | $5$ | $15$ | | |

Így a felső becslés explicit binomiális alakra hozható:

> **Következmény (Erdős–Szekeres).** Minden $k, l \ge 2$ esetén (sőt $k, l \ge 1$-re is)
> $$R(k, l) \le \binom{k + l - 2}{k - 1}.$$
> Speciálisan ($k = l$), minden $k \ge 3$-ra
> $$R(k, k) \le \binom{2k - 2}{k - 1} < 2^{2k - 2} \approx 4^k,$$
> továbbá magára a középső binomiális együtthatóra $\frac{2^{2k - 2}}{2k - 2} < \binom{2k - 2}{k - 1} < 2^{2k - 2}$ teljesül.

*Bizonyítás.* Teljes indukció $k + l$ szerint. Az alapeset ($k = 2$, $l$ tetszőleges, illetve $l = 2$, $k$ tetszőleges) teljesül: $R(2, l) = l = \binom{l}{1}$ és $R(k, 2) = k = \binom{k}{k-1}$. Az indukciós lépésben az Erdős–Szekeres-egyenlőtlenséget és a Pascal-azonosságot ($\binom{N}{K-1} + \binom{N}{K} = \binom{N+1}{K}$) használva:
$$R(k, l) \le R(k - 1, l) + R(k, l - 1) \le \binom{k + l - 3}{k - 2} + \binom{k + l - 3}{k - 1} = \binom{k + l - 2}{k - 1}.$$
Speciálisan $k = l$ esetén $\binom{2k-2}{k-1}$ a Pascal-háromszög $(2k-2)$-edik sorának legnagyobb (középső) eleme. A sor összes elemének összege $2^{2k-2}$. Mivel $k \ge 3$-ra a két szélső $1$-es összege $\binom{2k-2}{0} + \binom{2k-2}{2k-2} = 2 < \binom{2k-2}{k-1}$, a középső elem kisebb a sor összegénél ($2^{2k-2} = \frac{1}{4}\cdot 4^k < 4^k$), ugyanakkor a maradék $2k - 3$ tag mindegyike legfeljebb $\binom{2k-2}{k-1}$, tehát
$$2^{2k-2} = 2 + \sum_{j=1}^{2k-3}\binom{2k-2}{j} < \big(1 + (2k-3)\big)\binom{2k-2}{k-1} = (2k-2)\binom{2k-2}{k-1},$$
vagyis $\frac{2^{2k-2}}{2k-2} < \binom{2k-2}{k-1}$. $\blacksquare$

### Alsó becslés $R(k, k)$-ra: Erdős tétele

Felső becslésünk már van ($\sim 4^k$). Tudunk-e **alsó becslést** adni $R(k, k)$-ra? Nagy $n$-ekre konkrét „jó” (egyszínű $K_k$-mentes) színezést konstruálni nem járható út. Erdős Pál 1947-ben ehelyett **megszámolta**, hány rossz színezés létezhet legfeljebb!

> **Tétel (Erdős, 1947).** Minden $k \ge 2$ esetén
> $$R(k, k) > 2^{\frac{k - 1}{2}}$$
> (egész kitevővel $R(k, k) > 2^{\lfloor \frac{k-1}{2} \rfloor}$, pontosabban pedig $R(k, k) \ge \lfloor 2^{\frac{k-1}{2}} \rfloor + 1 > 2^{\frac{k-1}{2}}$).

*Bizonyítás.* $k = 2$-re $R(2, 2) = 2 > \sqrt{2}$ nyilvánvaló. Legyen tehát $k \ge 3$. Rögzítsünk egy $n \ge 1$ csúcsszámot, és számoljuk meg a $K_n$ két színnel való színezéseit:

- A $K_n$ összes két színnel (pirossal és kékkel) való színezésének száma:
  $$2^{\binom{n}{2}}.$$
- Hány olyan („rossz”) színezés van, amelyben **létezik** egyszínű $K_k$?
  1. Válasszuk ki a $k$ csúcsú „kis klikket” $\binom{n}{k}$-féleképpen.
  2. E kis klikk $\binom{k}{2}$ darab éle mind azonos színű legyen: ehhez $2$ szín közül választhatunk.
  3. A maradék („nagy klikk mínusz kis klikk”) $\binom{n}{2} - \binom{k}{2}$ darab él színe tetszőleges lehet: $2^{\binom{n}{2} - \binom{k}{2}}$-féleképpen.
  Egy színezésben több egyszínű $K_k$ is lehet, így az összes rossz színezés számára ez egy (túlszámoló, „durva”) felső becslést ad:
  $$(\text{egyszínű } K_k\text{-t tartalmazó színezések száma}) \le 2 \cdot \binom{n}{k} \cdot 2^{\binom{n}{2} - \binom{k}{2}}.$$

Ha ez a szám **szigorúan kisebb** az összes színezés számánál, azaz
$$2 \cdot \binom{n}{k} \cdot 2^{\binom{n}{2} - \binom{k}{2}} < 2^{\binom{n}{2}},$$
akkor marad olyan színezése $K_n$-nek, amelyben **nincs** egyszínű $K_k$, vagyis $R(k, k) > n$.

Becsüljük felül $\binom{n}{k}$-t ($k \ge 3$ és $n \ge 1$ esetén szigorúan; $n < k$-ra pedig $0 < \frac{n^k}{k!}$):
$$\binom{n}{k} = \frac{n(n-1)\cdots(n-k+1)}{k!} < \frac{n^k}{k!}.$$
Elég tehát, ha $n$-re teljesül:
$$\frac{n^k}{k!} \cdot 2 \cdot 2^{\binom{n}{2} - \binom{k}{2}} \le 2^{\binom{n}{2}} \iff \frac{2 \cdot n^k}{k! \cdot 2^{\binom{k}{2}}} \le 1.$$
Válasszuk $n = \big\lfloor 2^{\frac{k-1}{2}} \big\rfloor$-nek! Ekkor $n^k \le \big(2^{\frac{k-1}{2}}\big)^k = 2^{\frac{k(k-1)}{2}} = 2^{\binom{k}{2}}$, ezért a $2^{\binom{k}{2}}$ tényező kiesik, és
$$\frac{2 \cdot n^k}{k! \cdot 2^{\binom{k}{2}}} \le \frac{2}{k!} < 1 \qquad (k \ge 3\text{-tól igaz!}).$$
Tehát $n = \lfloor 2^{\frac{k-1}{2}} \rfloor$-re létezik egyszínű $K_k$-mentes színezés, vagyis $R(k, k) \ge \lfloor 2^{\frac{k-1}{2}} \rfloor + 1 > 2^{\frac{k-1}{2}}$. $\blacksquare$

Az alsó és a felső becslést összevetve ($k \ge 3$):
$$2^{\lfloor \frac{k-1}{2} \rfloor} < R(k, k) \le \binom{2k-2}{k-1} < 2^{2k-2},$$
vagyis a növekedési rendet tekintve lényegében
$$(\sqrt{2})^k < R(k, k) < 4^k.$$
Az alsó korlát $\sqrt{2}$-es alapja lényegében azóta sem javult. A felső korlát $4$-es alapja azonban javult: $4$ helyett újabb eredmények alapján kisebb alap is igaz (kb. $3{,}8^k$; az előadáson említett nagyságrend: „kb. $3{,}5$”).

### Aszimmetrikus Ramsey-számok ($R(s, t)$) és pontos értékek

Ha $s$ kicsi rögzített szám, és $t$ nő, az Erdős–Szekeres-becslés polinomot ad $t$-ben:

- $s = 3$-ra: $R(3, t) \le \binom{3 + t - 2}{2} = \frac{(t + 1)t}{2} < t^2$ (ha $t \ge 2$).
- $s = 4$-re: $R(4, t) \le \binom{4 + t - 2}{3} = \frac{(t + 2)(t + 1)t}{6} < t^3$ (ha $t \ge 2$).
- Általánosan: $R(s, t)$ felső korlátja egy $(s - 1)$-edfokú polinom $t$-ben, azaz $R(s, t) \lesssim t^{s - 1}$ ($O(t^{s-1})$).

Az igazi nagyságrendek meghatározásában komoly áttörések születtek:

- $s = 3$-ra: **Ajtai–Komlós–Szemerédi** (felső korlát) és **Kim** (alsó korlát) eredményei szerint a $t^2$ nagyságrend $\frac{t^2}{\log t}$-re javítható ($R(3, t) = \Theta\big(\frac{t^2}{\log t}\big)$).
- $s = 4$-re: **Mattheus és Verstraete** alsó korlátja $\approx \frac{t^3}{\log^4 t}$ ($R(4, t) = \Omega\big(\frac{t^3}{\log^4 t}\big)$).
- $s \ge 5$-re: **Bradač** (Domagoj Bradač) ért el áttörést az aszimmetrikus alsó korlátokban.

A kis Ramsey-számok ismert **pontos értékei**:

| $k \backslash l$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|:-:|:-:|:-:|:-:|:-:|:-:|
| **$2$** | $2$ | $3$ | $4$ | $5$ | $6$ |
| **$3$** | $3$ | $6$ | $9$ | $14$ | $18$ |
| **$4$** | $4$ | $9$ | $18$ | | |

Kiemelendő, hogy $R(3, 6) = 18$-at magyar matematikus, **Kéry Gerzson** (1964; a jegyzetben „Kéri Gerzson” alakban is) határozta meg. *(Az $R(5, 5)$ értékét ma sem ismerjük, csak azt tudjuk, hogy $43$ és $46$ közé esik. Erdős Pál egy híres mondása szerint ha egy földönkívüli hatalom az $R(5, 5)$ kiszámítását követelné tőlünk, a Föld összes számítógépét és matematikusát rá kellene állítani; ha az $R(6, 6)$-ot, inkább a támadásra kellene felkészülni.)*

### Alsó becslések és konkrét színezések: $R(4, 4) = 18$ és $R(3, 4) = 9$

**1. $R(4, 4) = 18$ és a Paley-gráf.** A felső korláthoz csak a már igazolt $R(3, 4) \le 9$ becslés kell: $R(4, 4) \le R(3, 4) + R(4, 3) \le 9 + 9 = 18$. Hogy $17$ csúcs még nem elég, azt a $17$-csúcsú **Paley-gráf** mutatja:

- A csúcsok a $\bmod\ 17$ maradékosztályok ($\{0, 1, \dots, 16\}$).
- Két csúcs között akkor van **piros** él, ha a különbségük **kvadratikus maradék** modulo $17$ (különben kék az él).
- Miért jól definiált (irányítatlan) a színezés? Mert modulo $17$ a $-1 \equiv 16 = 4^2$ maga is kvadratikus maradék! Így ha $a - b$ kvadratikus maradék, akkor $b - a = -(a - b) \equiv 4^2 (a - b)$ is az.

*(Megjegyzés: az előadáson e téma kapcsán **Nagy Zoltán Lóránt** is említésre került. A Paley-gráfban sem piros $K_4$, sem kék $K_4$ nincs, így $R(4, 4) > 17$, tehát $R(4, 4) = 18$.)*

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  pt1/.style={draw=red!75!black, thin},
  pt2/.style={draw=blue!70!black, thin}
]
  \begin{scope}[xshift=-2.9cm]
    \foreach \i in {0, 1, ..., 16} {
      \foreach \s in {1, 2, 4, 8} {
        \draw[pt1] ({90 - 360/17*\i}:2) -- ({90 - 360/17*(\i + \s)}:2);
      }
    }
    \foreach \i in {0, 1, ..., 16} { \node[pt] at ({90 - 360/17*\i}:2) {}; }
    \foreach \i in {0, 1, ..., 16} { \node at ({90 - 360/17*\i}:2.3) {\scriptsize $\i$}; }
    \node[align=center] at (0, -2.99) {\footnotesize piros élek: a különbség \\ \footnotesize $\pm 1, \pm 2, \pm 4, \pm 8$};
  \end{scope}
  \begin{scope}[xshift=2.9cm]
    \foreach \i in {0, 1, ..., 16} {
      \foreach \s in {3, 5, 6, 7} {
        \draw[pt2] ({90 - 360/17*\i}:2) -- ({90 - 360/17*(\i + \s)}:2);
      }
    }
    \foreach \i in {0, 1, ..., 16} { \node[pt] at ({90 - 360/17*\i}:2) {}; }
    \foreach \i in {0, 1, ..., 16} { \node at ({90 - 360/17*\i}:2.3) {\scriptsize $\i$}; }
    \node[align=center] at (0, -2.99) {\footnotesize kék élek: a különbség \\ \footnotesize $\pm 3, \pm 5, \pm 6, \pm 7$};
  \end{scope}
  \node[align=center] at (0, -3.95) {\footnotesize A $17$ csúcsú Paley-gráf és a komplementere: egyikben sincs $K_4$.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: kiegeszites
**Kiegészítés — miért nincs egyszínű $K_4$ a $17$-csúcsú Paley-gráfban?** A nemnulla kvadratikus maradékok halmaza modulo $17$:
$$Q = \{1, 2, 4, 8, 9, 13, 15, 16\}$$
(hiszen $(\pm 1)^2 \equiv 1$, $(\pm 2)^2 \equiv 4$, $(\pm 3)^2 \equiv 9$, $(\pm 4)^2 \equiv 16$, $(\pm 5)^2 \equiv 8$, $(\pm 6)^2 \equiv 2$, $(\pm 7)^2 \equiv 15$, $(\pm 8)^2 \equiv 13 \pmod{17}$), a nemmaradékok pedig $N = \{3, 5, 6, 7, 10, 11, 12, 14\}$. Ha minden csúcsot megszorzunk egy kvadratikus nemmaradékkal (például $3$-mal), a különbségek $Q$-ból $N$-be és $N$-ből $Q$-ba kerülnek, vagyis a gráf izomorf a komplementerével. Elég tehát megmutatni, hogy **piros $K_4$ nincs**.

Tegyük fel indirekt, hogy $\{x_1, x_2, x_3, x_4\}$ piros $K_4$. Minden csúcsból kivonhatjuk $x_1$-et (az eltolás nem változtatja a különbségeket), így feltehető, hogy $x_1 = 0$, ekkor pedig $x_2, x_3, x_4 \in Q$. Ezután minden csúcsot megszorozhatunk $x_2^{-1}$-gyel (ami szintén $Q$-beli, így a szorzás megőrzi a $Q$-beliséget), tehát feltehető, hogy $x_2 = 1$. Ekkor $x_3, x_4 \in Q \setminus \{1\}$ olyan elemek, amelyekre $x_3 - 1 \in Q$, $x_4 - 1 \in Q$, és $x_4 - x_3 \in Q$. Ellenőrizve a $Q \setminus \{1\} = \{2, 4, 8, 9, 13, 15, 16\}$ elemeit, csak háromra igaz, hogy eggyel kisebb társuk is $Q$-ban van:
$$2 - 1 = 1 \in Q, \qquad 9 - 1 = 8 \in Q, \qquad 16 - 1 = 15 \in Q$$
(a többire $3, 7, 12, 14 \in N$). Tehát $x_3, x_4 \in \{2, 9, 16\}$. Ám e három szám bármely kettőjének különbsége modulo $17$ a $\{3, 7, 10, 14\} \subseteq N$ halmazba esik ($9 - 2 = 7$, $16 - 9 = 7$, $16 - 2 = 14$), így $x_4 - x_3 \notin Q$ — ellentmondás. $\blacksquare$
:::

**2. $R(3, 4) = 9$ alsó korlátja kétféleképpen.**

- **Konstruktívan ($K_8$ színezése):** A $K_8$ csúcsait számozzuk körbe $0, 1, \dots, 7$-tel, és kössük össze $i$-t $j$-vel **piros** éllel, ha a nyolcszög oldaláról vagy hosszú (fő) átlójáról van szó — vagyis $j - i \equiv \pm 1$ vagy $4 \pmod 8$ —, a többi él legyen kék. Piros háromszög nincs (két különböző piros szomszéd különbsége modulo $8$ csak $\pm 2$ vagy $\pm 3$ lehet — egyik sem piros). Kék $K_4$ sincs, mert az $\{0, \dots, 7\}$ halmaznak csak két olyan $4$ elemű részhalmaza van, amelyben semelyik két elem nem szomszédos a körön: $\{0, 2, 4, 6\}$ és $\{1, 3, 5, 7\}$, és mindkettőben van $4$ különbségű, azaz piros pár. Tehát $R(3, 4) > 8$.
- **Közvetve, a Paley-gráfból:** A $17$ csúcsú Paley-gráf szerint $R(4, 4) \ge 18$ (ehhez az $R(3, 4)$ értékét nem használtuk). Ezért $18 \le R(4, 4) \le R(3, 4) + R(4, 3) = 2\,R(3, 4)$, vagyis $R(3, 4) \ge 9$. Az $R(3, 4) \le 9$ becsléssel együtt tehát ismét $R(3, 4) = 9$ adódik.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed}
]
  \begin{scope}[xshift=-2.7cm]
    \node[v] (p1) at (0, 1.6) {$0$};
    \node[v] (p2) at (1.13, 1.13) {$1$};
    \node[v] (p3) at (1.6, 0) {$2$};
    \node[v] (p4) at (1.13, -1.13) {$3$};
    \node[v] (p5) at (0, -1.6) {$4$};
    \node[v] (p6) at (-1.13, -1.13) {$5$};
    \node[v] (p7) at (-1.6, 0) {$6$};
    \node[v] (p8) at (-1.13, 1.13) {$7$};
    \foreach \p/\q in {p1/p2, p2/p3, p3/p4, p4/p5, p5/p6, p6/p7, p7/p8, p8/p1, p1/p5, p2/p6, p3/p7, p4/p8} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -2.49) {\footnotesize piros: különbség $\pm 1$ vagy $4$ \\ \footnotesize nincs piros $K_3$};
  \end{scope}
  \begin{scope}[xshift=2.7cm]
    \node[v] (p1) at (0, 1.6) {$0$};
    \node[v] (p2) at (1.13, 1.13) {$1$};
    \node[v] (p3) at (1.6, 0) {$2$};
    \node[v] (p4) at (1.13, -1.13) {$3$};
    \node[v] (p5) at (0, -1.6) {$4$};
    \node[v] (p6) at (-1.13, -1.13) {$5$};
    \node[v] (p7) at (-1.6, 0) {$6$};
    \node[v] (p8) at (-1.13, 1.13) {$7$};
    \foreach \p/\q in {p1/p3, p2/p4, p3/p5, p4/p6, p5/p7, p6/p8, p7/p1, p8/p2, p1/p4, p2/p5, p3/p6, p4/p7, p5/p8, p6/p1, p7/p2, p8/p3} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -2.49) {\footnotesize kék: különbség $\pm 2$ vagy $\pm 3$ \\ \footnotesize nincs kék $K_4$};
  \end{scope}
  \node[align=center] at (0, -3.35) {\footnotesize A $K_8$ színezése a két színre szétválasztva.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### Végtelen Ramsey-tétel és gráf-Ramsey

**Végtelen sok csúcsú teljes gráfra.** Mi történik, ha egy megszámlálhatóan végtelen teljes gráf ($K_\infty$) éleit színezzük pirosra és kékre?

> **Tétel (végtelen Ramsey-tétel).** Ha a $K_\infty$ teljes gráf éleit két színnel (pirossal és kékkel) színezzük, akkor van benne **végtelen** egyszínű teljes részgráf.

*Bizonyítás (a „kedvenc csúcs” módszerével).* Válasszunk egy kedvenc $v_1$ csúcsot. Ebből végtelen sok él indul ki, így valamelyik színből biztosan végtelen sok indul — legyen ez például a piros. Jelölje $A_1$ azokat a csúcsokat, amelyekbe $v_1$-ből piros él vezet ($|A_1| = \infty$).

Most $A_1$-ből válasszunk egy újabb kedvenc $v_2 \in A_1$ csúcsot. Ebből $A_1$ többi csúcsába ismét végtelen sok él indul, így valamelyik színből (például a kékből) végtelen sok; legyen ezek végpontjainak halmaza $A_2 \subset A_1$ ($|A_2| = \infty$). Folytassuk ezt minden $i \ge 1$-re: kapunk egy $v_1, v_2, v_3, \dots$ csúcssorozatot és egymásba skatulyázott végtelen halmazokat ($A_1 \supset A_2 \supset A_3 \supset \dots$) úgy, hogy minden $i$-re a $v_i$-ből $A_i$ összes csúcsába vezető él azonos színű ($P$ vagy $K$).

Mivel minden $j > i$ esetén $v_j \in A_i$, a $v_i v_j$ él színe csak az $i$ csúcstól függ (például ha $v_1$-nél piros volt, $v_2$-nél kék, akkor $v_2 v_3$ kék, de $v_1 v_3$ biztos piros, mert $v_3 \in A_2 \subset A_1$, és $v_1$-ből $A_1$-be csak piros él megy). Minden $v_i$ csúcshoz rendeljünk hozzá egy $P$ vagy $K$ betűt aszerint, milyen színű élek indulnak belőle előre. Mivel végtelen sok $v_i$ csúcsunk van és csak $2$ szín, a skatulyaelv végtelen változata szerint valamelyik szín — legyen mondjuk a $P$ — végtelen sokszor előfordul. A $P$ betűt viselő végtelen sok $v_i$ csúcs között minden él piros, tehát egy **végtelen piros teljes részgráfot** alkotnak. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed}
]
  \draw[draw=black!55] (1.2, 0) ellipse (3.6 and 1.6);
  \draw[draw=black!55] (2, 0) ellipse (2.6 and 1.15);
  \draw[draw=black!55] (2.8, 0) ellipse (1.6 and 0.7);
  \node[v] (v1) at (-3.6, 0) {$v_1$};
  \node[v] (v2) at (-1.5, 0) {$v_2$};
  \node[v] (v3) at (0.2, 0) {$v_3$};
  \node[v] (v4) at (2, 0) {$v_4$};
  \draw[pe] (v1) -- (v2);
  \draw[ke] (v2) -- (v3);
  \draw[pe] (v3) -- (v4);
  \draw[pe] (v1) to[bend left=28] (v3);
  \draw[pe] (v1) to[bend left=36] (v4);
  \draw[ke] (v2) to[bend right=28] (v4);
  \node at (2.9, 0) {\footnotesize $\dots$};
  \node at (1.2, -1.38) {\footnotesize $A_1$};
  \node at (2, -0.93) {\footnotesize $A_2$};
  \node at (3.4, -0.3) {\footnotesize $A_3$};
  \node[align=center] at (0, -2.44) {\footnotesize Minden $v_i$-ből egyetlen színű él megy előre: $v_1$ betűje $P$, $v_2$-é $K$, $v_3$-é $P$. \\ \footnotesize A $P$ betűs csúcsok ($v_1, v_3, \dots$) között minden él piros.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*(Ezzel a területtel — a végtelen Ramsey-gráfokkal — kiemelten **Komjáth Péter** foglalkozott.)*

**Gráf-Ramsey.** Általánosíthatjuk a kérdést úgy is, hogy a kiindulási gráf nem feltétlenül teljes gráf, és/vagy a keresett egyszínű részgráfok nem teljes gráfok ($K_k, K_l$), hanem tetszőleges $G_1, G_2$ gráfok — például keressünk $5$-hosszú piros vagy $5$-hosszú kék kört ($R(C_5, C_5)$), vagy vizsgáljuk, milyen nem teljes $F$ gráfok színezésében kényszeríthető ki egy adott $H$ egyszínű másolata ($F \to (H, H)$).

## 53. Többszínű Ramsey-tételek és a Schur-tétel

Mi történik, ha nem két, hanem $s \ge 3$ színnel színezzük a teljes gráf éleit?

> **Definíció.** Az $R(k_1, k_2, \dots, k_s)$ **többszínű Ramsey-szám** a legkisebb olyan $n$, amelyre a $K_n$ éleit tetszőlegesen színezve $s$ színnel valamely $i \in \{1, \dots, s\}$-re lesz $k_i$ darab csúcs, amelyek közötti összes él $i$-edik színű (vagyis van **$i$-edik színű $K_{k_i}$**). Speciálisan $R(a, b, c)$ a legkisebb $n$, amelyre a $K_n$ bármely piros–kék–sárga színezésében van piros $K_a$, kék $K_b$ vagy sárga $K_c$.

*(Hogy ilyen $n$ valóban létezik — s így a legkisebb ilyen $n$ is jól definiált —, azt mindjárt a színösszevonás módszerével igazoljuk. Először azonban nézzük meg a csupa háromszögre vonatkozó konkrét felső becsléseket!)*

### Csupa háromszög: $R(3, 3, 3) \le 17$ és az általános $t$-színű eset

> **Állítás.** $R(3, 3, 3) \le 17$: a $K_{17}$ éleinek bármely háromszínezésében (piros–kék–sárga) van egyszínű háromszög.

*Bizonyítás.* Válasszunk egy kedvenc csúcsot; ebből $16$ él indul. Mivel $16 > 3 \cdot 5$, a skatulyaelv szerint valamelyik színből, mondjuk pirosból, legalább $6$ él indul ki. Tekintsük az ezekkel elért legalább $6$ csúcsot:

- ha közöttük van piros él, akkor az a kedvenc csúccsal **piros háromszöget** ad;
- ha nincs közöttük piros él, akkor ez a legalább $6$ csúcs csak két színnel (kékkel és sárgával) van színezve, és mivel $R(3, 3) = 6$, biztosan van köztük kék vagy sárga háromszög. $\blacksquare$

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed},
  se/.style={draw=orange!80!black, very thick, dotted},
  set/.style={draw=black!45, dashed, rounded corners=6pt}
]
  \draw[set] (-3.9, 0.2) rectangle (-0.9, 1.3);
  \draw[set] (-0.5, 0.2) rectangle (1.5, 1.3);
  \draw[set] (1.9, 0.2) rectangle (3.9, 1.3);
  \node[v] (v) at (0, -1.5) {$v$};
  \node[pt] (a0) at (-3.65, 0.45) {};
  \node[pt] (a1) at (-3.15, 0.45) {};
  \node[pt] (a2) at (-2.65, 0.45) {};
  \node[pt] (a3) at (-2.15, 0.45) {};
  \node[pt] (a4) at (-1.65, 0.45) {};
  \node[pt] (a5) at (-1.15, 0.45) {};
  \node[pt] (b0) at (-0.3, 0.45) {};
  \node[pt] (b1) at (0.1, 0.45) {};
  \node[pt] (b2) at (0.5, 0.45) {};
  \node[pt] (b3) at (0.9, 0.45) {};
  \node[pt] (b4) at (1.3, 0.45) {};
  \node[pt] (c0) at (2.1, 0.45) {};
  \node[pt] (c1) at (2.5, 0.45) {};
  \node[pt] (c2) at (2.9, 0.45) {};
  \node[pt] (c3) at (3.3, 0.45) {};
  \node[pt] (c4) at (3.7, 0.45) {};
  \foreach \p/\q in {v/a0, v/a1, v/a2, v/a3, v/a4, v/a5} { \draw[pe] (\p) -- (\q); }
  \foreach \p/\q in {v/b0, v/b1, v/b2, v/b3, v/b4} { \draw[ke] (\p) -- (\q); }
  \foreach \p/\q in {v/c0, v/c1, v/c2, v/c3, v/c4} { \draw[se] (\p) -- (\q); }
  \node at (-2.4, 0.95) {\footnotesize $\ge 6 = R(3, 3)$ csúcs};
  \node at (0.5, 0.95) {\footnotesize kék};
  \node at (2.9, 0.95) {\footnotesize sárga};
  \node[align=center] at (0, -2.44) {\footnotesize A $16$ él egyik színből (itt a pirosból) legalább $6$-ot tartalmaz. A hat végpont között vagy van \\ \footnotesize piros él (piros háromszög $v$-vel), vagy csak két szín marad, és $R(3, 3) = 6$ alkalmazható.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*(Ismert, hogy valójában $R(3, 3, 3) = 17$, vagyis $16$ csúcson még létezik egyszínű háromszög nélküli háromszínezés — Greenwood és Gleason, 1955.)*

A bizonyítás közvetlenül általánosítható $t$ színre. Jelölje $R_t = R(\underbrace{3, 3, \dots, 3}_{t\text{ db}})$ a $t$ színű esetet ($R_1 = 3$, $R_2 = 6$).

> **Tétel.** Minden $t \ge 2$ esetén
> $$R(\underbrace{3, 3, \dots, 3}_{t\text{ db}}) \le t\big(R(\underbrace{3, 3, \dots, 3}_{t-1\text{ db}}) - 1\big) + 1 + 1 = t \cdot R(\underbrace{3, 3, \dots, 3}_{t-1\text{ db}}) - t + 2.$$

*Bizonyítás.* Legyen az átláthatóság kedvéért $m = R_{t-1}$, és induljunk ki $n = t(m - 1) + 1 + 1$ csúcsból. Válasszunk egy kedvenc csúcsot (ez az egyik $+1$), amelyből így $t(m - 1) + 1$ él indul ki. Osszuk a szomszédait $t$ „kupacba” aszerint, milyen színű él vezet beléjük a kedvenc csúcsból. A skatulyaelv szerint valamelyik kupacban (mondjuk az első színűben) legalább $m = R_{t-1}$ csúcs van (mert $t(m - 1)$ csúccsal még nem, de $+1$-gyel már igen).

Ha ebben a legalább $R_{t-1}$ csúcsú kupacban van az első színű él, az a kedvenc csúccsal együtt az első színű háromszöget ad. Ha nincs ilyen él, akkor a kupac élei csak a maradék $t - 1$ színt viselik, így $m = R_{t-1}$ definíciója szerint biztosan van benne egyszínű háromszög a többi szín valamelyikéből. $\blacksquare$

> **Következmény.** Minden $t \ge 1$ esetén
> $$R(\underbrace{3, 3, \dots, 3}_{t\text{ db}}) \le 1 + \lfloor e \cdot t! \rfloor.$$

Az előadáson ezt a következményt bizonyítás nélkül mondtuk ki.

::: kiegeszites
**Kiegészítés — a $1 + \lfloor e \cdot t! \rfloor$ korlát levezetése.** Legyen $a_t = R_t - 1$; ekkor $a_t \le t\,a_{t-1} + 1$ és $a_1 = 2$. $t!$-sal osztva $\frac{a_t}{t!} \le \frac{a_{t-1}}{(t-1)!} + \frac{1}{t!}$, és mivel $\frac{a_1}{1!} = 2 = \frac{1}{0!} + \frac{1}{1!}$,
$$\frac{a_t}{t!} \le \sum_{j=0}^{t}\frac{1}{j!} < e.$$
A $t!\sum_{j=0}^{t}\frac{1}{j!}$ egész szám, és kisebb $e \cdot t!$-nál, tehát legfeljebb $\lfloor e \cdot t! \rfloor$. Így $R_t = a_t + 1 \le 1 + \lfloor e \cdot t! \rfloor$. $\blacksquare$

*(Ugyanez a $\sum \frac{1}{j!}$ összeg jelent meg a fixpontmentes permutációknál, a 8. szakaszban. Ellenőrzés: $1 + \lfloor 2e \rfloor = 6$, $1 + \lfloor 6e \rfloor = 17$, és $t = 4$-re a korlát $66$.)*
:::

### A többszínű Ramsey-tétel igazolása: színösszevonás

Miért értelmes egyáltalán $R(k_1, k_2, \dots, k_s)$ tetszőleges $k_1, \dots, k_s$-re — vagyis miért létezik mindig ilyen véges $n$?

> **Tétel (többszínű Ramsey-tétel).** Az $R(k_1, k_2, \dots, k_s)$ szám minden $s \ge 1$ és $k_1, \dots, k_s \ge 1$ esetén véges, és minden $s \ge 3$-ra
> $$R(k_1, k_2, k_3, \dots, k_s) \le R\big(R(k_1, k_2), k_3, \dots, k_s\big).$$

*Bizonyítás (színösszevonás — a színek száma szerinti teljes indukció).* Az $s = 2$ esetre már tudjuk, hogy a Ramsey-szám létezik és véges ($s = 1$-re pedig $R(k_1) = k_1$). Tegyük fel, hogy $(s - 1)$ színre már értelmes a Ramsey-szám, és vonjuk össze az első két színt (**piros + kék = lila**): így $s - 1$ színt kapunk (a lila, valamint a $3., \dots, s$-edik szín). Legyen $\ell = R(k_1, k_2)$, és vegyünk
$$n = R(\ell, k_3, \dots, k_s) = R\big(R(k_1, k_2), k_3, \dots, k_s\big)$$
csúcsot. A $K_n$ bármely $s$-színezését $(s-1)$-színezésnek tekintve (piros és kék helyett lilával) az indukciós feltevés szerint vagy valamely $i \ge 3$-ra van $i$-edik színű $K_{k_i}$, vagy van egy $\ell = R(k_1, k_2)$ csúcsú **lila** teljes részgráf. Ez utóbbi élei az eredeti színezésben csak pirosak vagy kékek lehetnek, így $R(k_1, k_2)$ definíciója szerint biztosan tartalmaz $k_1$ csúcsú piros vagy $k_2$ csúcsú kék teljes részgráfot. $\blacksquare$

### Felső becslések általános többszínű Ramsey-számokra

Két módszert láttunk, és mindkettő általánosan használható:

- **Színösszevonás:** néhány színt egynek tekintünk, például $R(k_1, k_2, k_3) \le R\big(k_1, R(k_2, k_3)\big)$.
- **A háromszöges bizonyítás lemásolása:** egy $v$ csúcs éleit színenként szétválogatva, ugyanúgy, mint két színnél, kapjuk, hogy
$$R(k_1, \dots, k_s) \le \sum_{i=1}^{s} R(k_1, \dots, k_{i-1}, k_i - 1, k_{i+1}, \dots, k_s) - s + 2.$$
Valóban: ha $N$ a jobb oldal, akkor $v$-ből $N - 1 = \sum_i \big(R(\dots, k_i - 1, \dots) - 1\big) + 1$ él indul, így valamelyik $i$-edik színből legalább $R(\dots, k_i - 1, \dots)$; ezek végpontjai között van $j$-edik színű $K_{k_j}$ valamely $j \ne i$-re, vagy $i$-edik színű $K_{k_i - 1}$, amely $v$-vel $K_{k_i}$-t ad. $s = 2$-re ez az előző szakasz tétele.

*Példa.* $R(3, 3, 4)$-re a második módszer — felhasználva, hogy $R(2, b, c) = R(b, c)$ (az első színből egyetlen él már $K_2$) — azt adja, hogy
$$R(3, 3, 4) \le R(2, 3, 4) + R(3, 2, 4) + R(3, 3, 3) - 1 = 9 + 9 + 17 - 1 = 34,$$
míg az első két szín összevonása csak $R(3,3,4) \le R(6, 4) \le \binom{8}{3} = 56$-ot ad.

### Schur tétele

Ramsey tételének egy meglepő számelméleti alkalmazása:

> **Tétel (Schur, 1916).** Minden $t \ge 1$ esetén van olyan $n$, hogy az $\{1, 2, \dots, n\}$ számokat akárhogyan színezzük $t$ színnel, lesz három (nem feltétlenül különböző) **egyszínű** $x, y, z$ szám, amelyre $x + y = z$. Ehhez $n \ge R_t - 1$ elég, így például $n \ge \lfloor e \cdot t! \rfloor$.

*Bizonyítás.* Legyen $n = R_t - 1$, és színezzük az $[n]$ számait $t$ színnel. Tekintsük a $K_{n+1}$ teljes gráfot az $1, 2, \dots, n+1$ csúcsokon, és az $\{i, j\}$ élt színezzük az $|i - j| \in [n]$ szám színére. Mivel $n + 1 = R_t$, van egyszínű háromszög, mondjuk az $i < j < k$ csúcsokon. Legyen
$$x = j - i, \qquad y = k - j, \qquad z = k - i.$$
Ezek a háromszög három élének színét viselik, tehát egyszínűek, és $x + y = z$. $\blacksquare$

*Példa.* Két színre $R_2 - 1 = 5$: az $\{1, \dots, 5\}$ bármely kétszínezésében van egyszínű megoldás. Az $\{1, 2, 3, 4\}$ viszont kiszínezhető jól: az $\{1, 4\}$ legyen piros, a $\{2, 3\}$ kék ($1 + 1 = 2$, $1 + 3 = 4$, $2 + 2 = 4$ mind vegyes színű). Az $5$ tehát a legkisebb jó $n$ két színre.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vb/.style={circle, draw=blue!70!black, fill=blue!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed}
]
  \begin{scope}[xshift=-2.8cm]
    \node[vr] (n1) at (-1.35, 0) {$1$};
    \node[vr] (n4) at (1.35, 0) {$4$};
    \node[vb] (n2) at (-0.45, 0) {$2$};
    \node[vb] (n3) at (0.45, 0) {$3$};
    \node[align=center] at (0, -0.75) {\footnotesize az $\{1, 2, 3, 4\}$ jó színezése};
  \end{scope}
  \begin{scope}[xshift=2.4cm]
    \node[v] (p1) at (0, 1.4) {$1$};
    \node[v] (p2) at (1.33, 0.43) {$2$};
    \node[v] (p3) at (0.82, -1.13) {$3$};
    \node[v] (p4) at (-0.82, -1.13) {$4$};
    \node[v] (p5) at (-1.33, 0.43) {$5$};
    \foreach \p/\q in {p1/p2, p2/p3, p3/p4, p4/p5, p1/p5} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {p1/p3, p2/p4, p3/p5, p1/p4, p2/p5} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -2.04) {\footnotesize a $K_5$ megfelelő színezése: az $\{i, j\}$ él \\ \footnotesize színe az $|i - j|$ szám színe};
  \end{scope}
  \node[align=center] at (0, -3) {\footnotesize Piros: a különbség $1$ vagy $4$; kék: $2$ vagy $3$. Nincs egyszínű háromszög, így egyszínű $x + y = z$ sincs.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

## 54. Extremális kérdések: a Mantel-tétel

A Ramsey-tétel azt mondja, hogy elég nagy gráfban (vagy a komplementerében) **mindig** van nagy teljes részgráf. Most egy rokon, de másfajta kérdést teszünk fel: adottak a $H_1, H_2, \dots$ **tiltott részgráfok**; legfeljebb **hány éle lehet** egy $n$ csúcsú egyszerű gráfnak, ha egyiket sem tartalmazza? (Hasonló kérdéssel már találkoztunk a fáknál, ahol a kör volt a tiltott részgráf, és a maximum $n - 1$ volt.) Az ilyen kérdéseket **extremális gráfelméleti** (Turán-típusú) kérdéseknek nevezzük, a maximális élszámot pedig $\mathrm{ex}(n, H)$-val jelöljük — azt vizsgáljuk, milyen ez a maximum a teljes gráf $\binom{n}{2} \approx \frac{1}{2}n^2$ élszámához képest. Az első és legegyszerűbb eset: a tiltott részgráf a háromszög ($\triangle$).

Egy háromszögmentes gráfra természetes példa a páros gráf; közülük páros $n$ esetén a $K_{n/2, n/2}$ teljes páros gráfnak $(n/2)^2 = \frac{n^2}{4}$ éle van (általánosan a $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$-nek $\lfloor n/2 \rfloor \cdot \lceil n/2 \rceil = \lfloor n^2/4 \rfloor$ éle van), és háromszög biztosan nincs benne. Kiderül, hogy ennél több él nem lehet, és az egyenlőség is lényegében csak ekkor áll fenn.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vb/.style={circle, draw=blue!70!black, fill=blue!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick}
]
  \begin{scope}[xshift=-2.6cm]
    \node[vr] (x0) at (-0.9, 0.8) {};
    \node[vr] (x1) at (0, 0.8) {};
    \node[vr] (x2) at (0.9, 0.8) {};
    \node[vb] (y0) at (-0.9, -0.8) {};
    \node[vb] (y1) at (0, -0.8) {};
    \node[vb] (y2) at (0.9, -0.8) {};
    \foreach \p/\q in {x0/y0, x0/y1, x0/y2, x1/y0, x1/y1, x1/y2, x2/y0, x2/y1, x2/y2} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.69) {\footnotesize $n = 6$: $K_{3,3}$ \\ \footnotesize $3 \cdot 3 = 9 = \frac{6^2}{4}$ él};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[vr] (x0) at (-0.9, 0.8) {};
    \node[vr] (x1) at (0, 0.8) {};
    \node[vr] (x2) at (0.9, 0.8) {};
    \node[vb] (y0) at (-1.35, -0.8) {};
    \node[vb] (y1) at (-0.45, -0.8) {};
    \node[vb] (y2) at (0.45, -0.8) {};
    \node[vb] (y3) at (1.35, -0.8) {};
    \foreach \p/\q in {x0/y0, x0/y1, x0/y2, x0/y3, x1/y0, x1/y1, x1/y2, x1/y3, x2/y0, x2/y1, x2/y2, x2/y3} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.69) {\footnotesize $n = 7$: $K_{3,4}$ \\ \footnotesize $3 \cdot 4 = 12 = \lfloor \frac{7^2}{4} \rfloor$ él};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Tétel (Mantel, 1907).** Ha egy $n$ csúcsú egyszerű $G$ gráf nem tartalmaz háromszöget ($\triangle$), akkor élszáma
> $$|E(G)| \le \frac{n^2}{4}$$
> (mivel $|E(G)|$ egész, $|E(G)| \le \left\lfloor \dfrac{n^2}{4} \right\rfloor$). Páros $n$ esetén egyenlőség pontosan a $K_{n/2, n/2}$ teljes páros gráfra áll fenn (általános $n$-re a $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$-re).

A bizonyítás előtt emlékeztetünk a **számtani és négyzetes közép közötti egyenlőtlenségre** ($\mathrm{Sz} \le \mathrm{N}$): bármely $a_1, \dots, a_n \ge 0$ számokra
$$\frac{\sum_{i=1}^n a_i}{n} \le \sqrt{\frac{\sum_{i=1}^n a_i^2}{n}},$$
ahonnan négyzetre emelve és $n$-nel szorozva, illetve osztva:
$$\left(\sum_{i=1}^n a_i\right)^2 \le n \sum_{i=1}^n a_i^2, \qquad \frac{1}{n}\left(\sum_{i=1}^n a_i\right)^2 \le \sum_{i=1}^n a_i^2. \qquad (*)$$
Egyenlőség pontosan akkor áll fenn, ha az $a_i$ számok mind egyenlők.

*Bizonyítás.* Legyen $G$ egy $n$ csúcsú, $e = |E(G)|$ élű gráf, amelyben nincs háromszög. Ha két $x \ne y$ csúcs össze van kötve egy éllel, akkor **nincs közös szomszédjuk** (egy közös szomszéd $x$-szel és $y$-nal háromszöget alkotna), tehát a szomszédaik száma együtt legfeljebb $n$:
$$\deg(x) + \deg(y) \le n \qquad \text{minden } xy \in E(G) \text{ élre.}$$
Annyi ilyen egyenlőtlenségünk van, ahány él ($e$ darab). Adjuk össze ezeket az összes $xy \in E(G)$ élre! A jobb oldalon $e \cdot n$ áll. A bal oldalon minden egyes $x \in V(G)$ csúcs $\deg(x)$ foka pontosan annyiszor fordul elő, ahány él illeszkedik $x$-re, vagyis $\deg(x)$-szer! Így a bal oldal összege $\sum_{x \in V(G)} \deg(x)^2$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  pe/.style={draw=red!75!black, very thick},
  gone/.style={draw=black!40, thick, dotted},
  set/.style={draw=black!45, dashed, rounded corners=6pt}
]
  \draw[set] (-3.6, -0.95) rectangle (-1.8, 0.95);
  \draw[set] (1.6, -0.95) rectangle (3.2, 0.95);
  \node[v] (x) at (-0.7, 0) {$x$};
  \node[v] (y) at (0.7, 0) {$y$};
  \node[pt] (a) at (-2.6, 0.6) {};
  \node[pt] (b) at (-2.6, 0) {};
  \node[pt] (c) at (-2.6, -0.6) {};
  \node[pt] (d) at (2.4, 0.5) {};
  \node[pt] (e) at (2.4, -0.5) {};
  \foreach \p/\q in {x/a, x/b, x/c, y/d, y/e} { \draw[edge] (\p) -- (\q); }
  \draw[pe] (x) -- (y);
  \draw[gone] (a) to[bend left=22] (y);
  \node at (-2.7, 1.25) {\footnotesize $N(x) \setminus \{y\}$};
  \node at (2.4, 1.25) {\footnotesize $N(y) \setminus \{x\}$};
  \node[align=center] at (0, -1.89) {\footnotesize Ha $xy$ él, a két szomszédhalmaz diszjunkt: a pontozott él már háromszöget hozna létre. \\ \footnotesize Ezért $\deg(x) + \deg(y) \le n$.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Alkalmazzuk most a $(*)$ számtani–négyzetes közép egyenlőtlenséget az $a_x = \deg(x)$ számokra, és használjuk a kézfogási lemmát ($\sum_{x \in V(G)} \deg(x) = 2e$):
$$\frac{1}{n}(2e)^2 = \frac{1}{n}\left(\sum_{x \in V(G)} \deg(x)\right)^2 \le \sum_{x \in V(G)} \deg(x)^2 \le e \cdot n.$$
Ebből ($e = 0$ esetén az állítás triviális, $e > 0$ esetén pedig $e$-vel osztva)
$$\frac{4e^2}{n} \le e \cdot n \implies 4e^2 \le e n^2 \implies e \le \frac{n^2}{4}.$$
Mivel $e$ egész, $e \le \lfloor n^2/4 \rfloor$.

*Mikor áll fenn egyenlőség ($e = n^2/4$, azaz $n$ páros)?* Ha $e = n^2/4 > 0$, akkor a fenti lánc mindkét egyenlőtlenségében egyenlőségnek kell teljesülnie:

1. A számtani–négyzetes közép egyenlőtlenségnél csak akkor van egyenlőség, ha **minden csúcs foka egyenlő**.
2. Az élekre felírt összegezésnél csak akkor van egyenlőség, ha minden $xy \in E(G)$ élre $\deg(x) + \deg(y) = n$.

Mivel van legalább egy él (hiszen $e = n^2/4 \ge 1$) és minden fok egyenlő, szükségképpen **minden $v \in V(G)$ csúcsra $\deg(v) = \frac{n}{2}$**. Válasszunk egy tetszőleges $xy \in E(G)$ élt. Ekkor $x$-nek $y$-on kívül még $\frac{n}{2} - 1 = \frac{n-2}{2}$ szomszédja van, és $y$-nak $x$-en kívül szintén $\frac{n-2}{2}$ szomszédja van. Mivel nincs háromszög, ez a két szomszédhalmaz diszjunkt (és egyik sem tartalmazza $x$-et vagy $y$-t), elemszámuk összege pedig
$$1 + \frac{n-2}{2} + 1 + \frac{n-2}{2} = \frac{n}{2} + \frac{n}{2} = n,$$
tehát felosztják $V(G)$-t két $\frac{n}{2}$ méretű osztályra: $X = \{x\} \cup \big(N(y) \setminus \{x\}\big)$ és $Y = \{y\} \cup \big(N(x) \setminus \{y\}\big)$. Az $Y$-beli csúcsok között nem lehet él, mert mindegyikük szomszédja $x$-nek (háromszög volna); ugyanígy az $X$-beli csúcsok között sem lehet él, mert mindegyikük szomszédja $y$-nak. Így minden csúcsnak csak a másik $\frac{n}{2}$ elemű osztályba futhat éle; mivel pedig minden fok $\frac{n}{2}$, az összes lehetséges keresztél be van húzva, tehát $G = K_{n/2, n/2}$. $\blacksquare$

::: kiegeszites
**Kiegészítés — a páratlan $n$ eset és egy másik bizonyítás.** A Mantel-tétel és az egyenlőségi feltétel általános $n$-re (páratlan $n$-re is) gyorsan látható egy maximális fokú csúcsból indulva. Legyen $v$ egy maximális, $\Delta$ fokú csúcsa a háromszögmentes $G$ gráfnak, és $N(v)$ a szomszédainak halmaza. Az $N(v)$ csúcsai között nincs él (különben $v$-vel háromszöget alkotnának). Legyen $A = V \setminus N(v)$; ekkor $|A| = n - \Delta$, és mivel $N(v)$ független, minden élnek van végpontja $A$-ban, így
$$e(G) \le \sum_{a \in A} \deg(a) \le (n - \Delta)\,\Delta \le \left\lfloor \frac{n^2}{4} \right\rfloor.$$
Ha $e(G) = \lfloor n^2/4 \rfloor$, akkor az első egyenlőtlenség miatt $A$-n belül sincs él (különben egy élt kétszer számoltunk volna), a második miatt minden $a \in A$ foka $\Delta = |N(v)|$, tehát $G = K_{n-\Delta, \Delta}$; végül $(n - \Delta)\Delta = \lfloor n^2/4 \rfloor$ csak $\Delta \in \{\lfloor n/2 \rfloor, \lceil n/2 \rceil\}$ esetén teljesül, így $G = K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$. $\blacksquare$
:::

### Négy hosszú kört nem tartalmazó gráfok

A háromszög ($\triangle$) kétféleképpen is természetesen általánosítható: egyrészt mint a $3$ hosszú kör ($C_3$), másrészt mint a $3$ csúcsú teljes gráf ($K_3$). Ennek megfelelően két irányban mehetünk tovább: tilthatjuk például a $C_4$-et ($4$ hosszú kört), vagy általánosabban a $K_r$ teljes gráfokat. Előbb nézzük a $C_4$ esetét! Itt a kép gyökeresen megváltozik: a teljes páros gráf már tele van négyszögekkel, és kiderül, hogy a $C_4$-mentes gráfoknak nagyságrendileg kevesebb élük lehet.

> **Tétel.** Ha egy $n$ csúcsú egyszerű $G$ gráf nem tartalmaz $C_4$-et ($4$ hosszú kört) részgráfként, akkor élszáma
> $$|E(G)| \le \frac{n}{4}\left(1 + \sqrt{4n - 3}\right) \approx \frac{n^{3/2}}{2}.$$

*Bizonyítás (cseresznye-számlálás).* Számoljuk meg a **cseresznyéket**: az olyan élpárokat, amelyeknek egy csúcsuk közös (vagyis az olyan $(x, \{u, v\})$ elrendezéseket, ahol $u \ne v$ az $x$ csúcs két szomszédja). Számoljuk össze a cseresznyék számát kétféleképpen!

1. **Csúcsokként számolva:** egy $x \in V(G)$ csúcsnál pontosan $\binom{\deg(x)}{2}$ cseresznye található (ennyiféleképpen választható ki két szomszédja). A cseresznyék száma tehát pontosan
   $$\sum_{x \in V(G)} \binom{\deg(x)}{2}.$$
2. **Csúcspáronként számolva:** négyszögmentes gráfban egy $\{u, v\}$ csúcspárnak **legfeljebb egy** közös szomszédja lehet — ha ugyanis két különböző $x$ és $x'$ is szomszédja volna $u$-nak és $v$-nek is, akkor $u\,x\,v\,x'$ egy $4$ hosszú kör volna. Így minden csúcspárhoz legfeljebb egy cseresznye tartozik, tehát a cseresznyék száma legfeljebb $\binom{n}{2}$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick},
  ke/.style={draw=blue!70!black, thick, dashed}
]
  \begin{scope}[xshift=-2.6cm]
    \node[v] (x) at (0, 0.9) {$x$};
    \node[v] (u) at (-1, -0.6) {$u$};
    \node[v] (v) at (1, -0.6) {$v$};
    \foreach \p/\q in {x/u, x/v} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.3) {\footnotesize egy cseresznye: $(x, \{u, v\})$};
  \end{scope}
  \begin{scope}[xshift=2.6cm]
    \node[v] (x) at (0, 0.9) {$x$};
    \node[v] (u) at (-1.1, 0) {$u$};
    \node[v] (v) at (1.1, 0) {$v$};
    \node[v] (y) at (0, -0.9) {$x'$};
    \foreach \p/\q in {x/u, x/v} { \draw[pe] (\p) -- (\q); }
    \foreach \p/\q in {y/u, y/v} { \draw[ke] (\p) -- (\q); }
    \node[align=center] at (0, -1.74) {\footnotesize két cseresznye ugyanazon az $\{u, v\}$ páron: \\ \footnotesize az $u\,x\,v\,x'$ négyszög};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

A kettőt összevetve:
$$\sum_{x \in V(G)} \binom{\deg(x)}{2} \le \binom{n}{2}.$$
Szorozzuk meg mindkét oldalt $2$-vel:
$$\sum_{x \in V(G)} \big(\deg(x)^2 - \deg(x)\big) \le n(n - 1), \qquad \sum_{x \in V(G)} \deg(x)^2 - \sum_{x \in V(G)} \deg(x) \le n(n - 1).$$
A kézfogási lemma szerint $\sum_{x \in V(G)} \deg(x) = 2e$ (ahol $e = |E(G)|$), a számtani–négyzetes közép egyenlőtlenség $(*)$ szerint pedig $\sum_{x \in V(G)} \deg(x)^2 \ge \frac{1}{n}\left(\sum_{x \in V(G)} \deg(x)\right)^2 = \frac{1}{n}(2e)^2$. Így
$$\frac{1}{n}(2e)^2 - 2e \le \sum_{x \in V(G)} \deg(x)^2 - 2e \le n(n - 1),$$
ahonnan $n$-nel szorozva és rendezve egy $e$-ben másodfokú egyenlőtlenséget kapunk:
$$4e^2 - 2ne - n^2(n - 1) \le 0.$$
A másodfokú egyenlőtlenségből $e$ nem lehet nagyobb a nagyobbik gyöknél:
$$e \le \frac{2n + \sqrt{4n^2 + 16n^2(n - 1)}}{8} = \frac{n}{4}\left(1 + \sqrt{4n - 3}\right). \ \blacksquare$$

*Mikor áll fenn egyenlőség?* Egyenlőség előfordulhat (például bizonyos projektív síkokból szerkesztett gráfokra), de nehéz ilyen konstrukciót adni — a nagyságrend mindenesetre pontos, vannak $C_4$-mentes gráfok körülbelül $\frac12 n^{3/2}$ éllel (szemben a háromszögmentes gráfok $\frac14 n^2$-ével).

## 55. Turán tétele

> **Algoritmikus példa:** [Turán tétele és a Turán-gráf T(n, r)](../../algorithms/turan-tetel.html)

Most térjünk át a másik általánosításra: a $K_3$ helyett a $K_{r+1}$ teljes részgráfot tiltjuk meg. Turán Pál 1941-ben válaszolta meg a kérdést: hány éle lehet egy $n$ csúcsú gráfnak, ha nem tartalmaz $K_{r+1}$-et? Ehhez a páros gráfok általánosítására van szükség.

> **Definíció.**
>
> - Egy gráf **$r$ osztályú** (vagy $r$-osztályú), ha a csúcshalmaza felbontható $r$ (esetleg üres) diszjunkt **osztályra** úgy, hogy az osztályokon belül nincs él. (Ekvivalensen: $\chi(G) \le r$, azaz $G$ csúcsszínezhető $r$ színnel; a $2$ osztályú gráfok éppen a páros gráfok.)
> - Egy $r$ osztályú gráf **teljes $r$ osztályú**, ha bármely két **különböző** osztályba tartozó csúcs között be van húzva az él.
> - A **Turán-gráf**, $T(n, r)$, az az $n$ csúcsú teljes $r$ osztályú gráf, amelyben az osztályok mérete a lehető legkiegyenlítettebb: $n$-et $r$-rel maradékosan osztjuk, és a maradékot $1$-esével elosztjuk az osztályok között, így minden osztály mérete $\lfloor n/r \rfloor$ vagy $\lceil n/r \rceil$.

A $T(n, r)$ Turán-gráf **nem tartalmaz $K_{r+1}$-et**: egy $K_{r+1}$ teljes részgráf csúcsai között minden pár össze volna kötve, így az osztályokon belül nem futhat él, vagyis a $K_{r+1}$ minden csúcsának különböző osztályba kellene esnie — de csak $r$ darab osztály van!

A $T(n, r)$ élszáma: ha az osztályok mérete $n_1, \dots, n_r$, akkor
$$e\big(T(n, r)\big) = \binom{n}{2} - \sum_{i=1}^{r}\binom{n_i}{2},$$
hiszen a teljes gráfból éppen az osztályokon belüli éleket hagyjuk el.

*Példák.* A $T(n, 2)$ éppen a $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$, a Mantel-tétel ($r = 2$) extremális gráfja. A $T(10, 5)$ öt kételemű osztályból áll: élszáma $\binom{10}{2} - 5 \cdot 1 = 45 - 5 = 40$. A $T(11, 4)$ osztályai $3, 3, 3, 2$ eleműek: élszáma $\binom{11}{2} - 3\binom{3}{2} - \binom{2}{2} = 55 - 9 - 1 = 45$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  thinedge2/.style={draw=black!60, thin}
]
  \node[pt] (c00) at (0.4, 1.75) {};
  \node[pt] (c01) at (-0.4, 1.75) {};
  \node[pt] (c10) at (1.79, 0.16) {};
  \node[pt] (c11) at (1.54, 0.93) {};
  \node[pt] (c20) at (0.7, -1.66) {};
  \node[pt] (c21) at (1.36, -1.18) {};
  \node[pt] (c30) at (-1.36, -1.18) {};
  \node[pt] (c31) at (-0.7, -1.66) {};
  \node[pt] (c40) at (-1.54, 0.93) {};
  \node[pt] (c41) at (-1.79, 0.16) {};
  \foreach \p/\q in {c00/c10, c00/c11, c01/c10, c01/c11, c00/c20, c00/c21, c01/c20, c01/c21, c00/c30, c00/c31, c01/c30, c01/c31, c00/c40, c00/c41, c01/c40, c01/c41} { \draw[thinedge2] (\p) -- (\q); }
  \foreach \p/\q in {c10/c20, c10/c21, c11/c20, c11/c21, c10/c30, c10/c31, c11/c30, c11/c31, c10/c40, c10/c41, c11/c40, c11/c41} { \draw[thinedge2] (\p) -- (\q); }
  \foreach \p/\q in {c20/c30, c20/c31, c21/c30, c21/c31, c20/c40, c20/c41, c21/c40, c21/c41} { \draw[thinedge2] (\p) -- (\q); }
  \foreach \p/\q in {c30/c40, c30/c41, c31/c40, c31/c41} { \draw[thinedge2] (\p) -- (\q); }
  \draw[draw=red!75!black, dashed] (0, 1.76) circle (0.58);
  \draw[draw=red!75!black, dashed] (1.67, 0.54) circle (0.58);
  \draw[draw=red!75!black, dashed] (1.03, -1.42) circle (0.58);
  \draw[draw=red!75!black, dashed] (-1.03, -1.42) circle (0.58);
  \draw[draw=red!75!black, dashed] (-1.67, 0.54) circle (0.58);
  \node[align=center] at (0, -2.74) {\footnotesize A $T(10, 5)$: öt kételemű osztály (piros körök), az osztályokon belül nincs él, \\ \footnotesize két különböző osztály között minden él be van húzva ($40$ él).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.8,
  pt/.style={circle, draw=black, fill=black, inner sep=1.6pt},
  edge/.style={draw=black!30, thin},
  cls/.style={draw=black!70, thick, rounded corners=8pt}
]
  \coordinate (a1) at (-1.2, 3.0);
  \coordinate (a2) at (0, 3.0);
  \coordinate (a3) at (1.2, 3.0);
  \coordinate (b1) at (3.0, 1.2);
  \coordinate (b2) at (3.0, 0);
  \coordinate (b3) at (3.0, -1.2);
  \coordinate (c1) at (-1.2, -3.0);
  \coordinate (c2) at (0, -3.0);
  \coordinate (c3) at (1.2, -3.0);
  \coordinate (d1) at (-3.0, 0.6);
  \coordinate (d2) at (-3.0, -0.6);
  \foreach \x in {a1,a2,a3} { \foreach \y in {b1,b2,b3,c1,c2,c3,d1,d2} { \draw[edge] (\x) -- (\y); } }
  \foreach \x in {b1,b2,b3} { \foreach \y in {c1,c2,c3,d1,d2} { \draw[edge] (\x) -- (\y); } }
  \foreach \x in {c1,c2,c3} { \foreach \y in {d1,d2} { \draw[edge] (\x) -- (\y); } }
  \draw[cls] (-1.65, 2.6) rectangle (1.65, 3.4);
  \draw[cls] (2.6, -1.65) rectangle (3.4, 1.65);
  \draw[cls] (-1.65, -3.4) rectangle (1.65, -2.6);
  \draw[cls] (-3.4, -1.05) rectangle (-2.6, 1.05);
  \foreach \p in {a1,a2,a3,b1,b2,b3,c1,c2,c3,d1,d2} { \node[pt] at (\p) {}; }
  \node[align=center] at (0, -4.25) {\footnotesize A $T(11, 4)$ Turán-gráf: osztályok mérete $3, 3, 3, 2$; \\ \footnotesize minden különböző osztálybeli pár össze van kötve ($45$ él).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

> **Tétel (Turán, 1941).** Ha $G$ egy $n$ csúcsú, $K_{r+1}$-mentes egyszerű gráf, akkor élszáma
> $$|E(G)| \le |E\big(T(n, r)\big)|,$$
> és egyenlőség csak a $T(n, r)$ Turán-gráfra áll fenn. Speciálisan $|E(G)| \le \left(1 - \dfrac{1}{r}\right)\dfrac{n^2}{2}$.

*Megjegyzés.* Az $r = 2$ eset a Mantel-tétel. A bizonyítás két részből áll: (1) belátni, hogy az extremális $K_{r+1}$-mentes gráf szükségszerűen $r$ osztályú — ezt az előadáson nem bizonyítottuk —; (2) ha már tudjuk, hogy $G$ $r$ osztályú, megmutatni, hogy élszáma legfeljebb $|E(T(n, r))|$. Ezt a második lépést az alábbi állításban igazoljuk.

> **Állítás.** Az $n$ csúcsú $r$ osztályú gráfok közül a $T(n, r)$ Turán-gráfnak van a legtöbb éle (és az egyetlen maximális élszámú ilyen gráf a $T(n, r)$).

*Bizonyítás.* Maximalizáljuk egy $n$ csúcsú, $r$ osztályú $G$ gráf élszámát!

- Bárhogy osztottuk szét a csúcsokat az $r$ osztály között, két különböző osztály közötti minden lehetséges élt be kell húzni (különben új élt behúzva $r$ osztályú gráf maradna, több éllel). Tehát $G$ teljes $r$ osztályú.
- Tegyük fel, hogy van két olyan osztály, amelyek mérete $n_1$ és $n_2$, és legalább $2$-vel eltérnek, vagyis $n_2 \ge n_1 + 2$. **Állítás: megéri áttenni egy csúcsot a nagyobb ($n_2$ méretű) osztályból a kisebb ($n_1$ méretű) osztályba** (a többi $r - 2$ osztály és az ő feléjük futó élek nem változnak, hiszen a teljes $r$ osztályú gráfban az áthelyezett csúcs továbbra is minden másik osztály összes csúcsával össze van kötve). Csak az e két osztály egymás közötti éleiben lesz változás:
  - eddig $n_1 \cdot n_2$ darab él volt a két osztály között;
  - áthelyezés után $(n_1 + 1)(n_2 - 1) = n_1 n_2 + (n_2 - n_1) - 1$ darab él van.

Mivel $n_2 \ge n_1 + 2$, fennáll, hogy $n_2 - n_1 \ge 2$, tehát $(n_2 - n_1) - 1 \ge 1$, vagyis az élszám **legalább eggyel nőtt**.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  vr/.style={circle, draw=red!75!black, fill=red!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  vb/.style={circle, draw=blue!70!black, fill=blue!20, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  edge/.style={draw=black!75, thick},
  arr/.style={-{Stealth[scale=0.9]}, draw=black!75, thick}
]
  \begin{scope}[xshift=-2.7cm]
    \node[vr] (x0) at (-0.4, 0.8) {};
    \node[vr] (x1) at (0.4, 0.8) {};
    \node[vb] (y0) at (-1.2, -0.8) {};
    \node[vb] (y1) at (-0.4, -0.8) {};
    \node[vb] (y2) at (0.4, -0.8) {};
    \node[vb] (y3) at (1.2, -0.8) {};
    \foreach \p/\q in {x0/y0, x0/y1, x0/y2, x0/y3, x1/y0, x1/y1, x1/y2, x1/y3} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.69) {\footnotesize $n_1 = 2$, $n_2 = 4$: \\ \footnotesize $2 \cdot 4 = 8$ él};
  \end{scope}
  \draw[arr] (-0.6, 0) -- (0.6, 0);
  \begin{scope}[xshift=2.7cm]
    \node[vr] (x0) at (-0.8, 0.8) {};
    \node[vr] (x1) at (0, 0.8) {};
    \node[vr] (x2) at (0.8, 0.8) {};
    \node[vb] (y0) at (-0.8, -0.8) {};
    \node[vb] (y1) at (0, -0.8) {};
    \node[vb] (y2) at (0.8, -0.8) {};
    \foreach \p/\q in {x0/y0, x0/y1, x0/y2, x1/y0, x1/y1, x1/y2, x2/y0, x2/y1, x2/y2} { \draw[edge] (\p) -- (\q); }
    \node[align=center] at (0, -1.69) {\footnotesize egy csúcsot áttéve $3$ és $3$: \\ \footnotesize $3 \cdot 3 = 9$ él};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

Ezt ismételve elérhető, hogy az osztályok közötti méretkülönbség legfeljebb $1$ legyen, miközben az élszám minden lépésben szigorúan nő — ez a kiegyenlített osztályelosztás pedig éppen a $T(n, r)$ Turán-gráf. $\blacksquare$

::: kiegeszites
**Kiegészítés — a Turán-tétel felső korlátjának teljes bizonyítása** (a fenti kétlépéses gondolatmenet helyett közvetlenül, indukcióval $n$ szerint, $r$ rögzített). Ha $n \le r$, akkor $T(n, r) = K_n$, és nincs mit bizonyítani. Legyen $n > r$, és $G$ egy $K_{r+1}$-mentes, $n$ csúcsú gráf **maximális** élszámmal. Ekkor $G$ tartalmaz $K_r$-et: $G$ nem teljes (hiszen $n \ge r + 1$), és bármely új élt hozzávéve keletkezne egy $K_{r+1}$, amelyből az új él egyik végpontját elhagyva egy $G$-beli $K_r$ marad.

Legyen $Q$ egy $K_r$ csúcshalmaza. A $G$ éleit három csoportba osztjuk:

- a $Q$-n belül $\binom{r}{2}$ él van;
- egy $Q$-n kívüli csúcs legfeljebb $r - 1$ $Q$-beli csúccsal szomszédos (különben $K_{r+1}$ volna), így a $Q$ és a többi csúcs között legfeljebb $(n - r)(r - 1)$ él van;
- a $G - Q$ gráf $n - r$ csúcsú és $K_{r+1}$-mentes, így az indukciós feltevés szerint legfeljebb $e\big(T(n - r, r)\big)$ éle van.

Összesen $e(G) \le \binom{r}{2} + (n - r)(r - 1) + e\big(T(n-r, r)\big)$. Ez éppen $e\big(T(n, r)\big)$: ha a $T(n - r, r)$ minden osztályához egy új csúcsot adunk, a $T(n, r)$-et kapjuk, és az új élek: az $r$ új csúcs közötti $\binom{r}{2}$ él, valamint minden régi csúcsból $r - 1$ él a másik osztályba került új csúcsokhoz.

A $(1 - \frac1r)\frac{n^2}{2}$ korlát: a $\sum_i \binom{n_i}{2}$ összeg $\sum_i n_i = n$ mellett akkor a legkisebb, ha minden $n_i = \frac{n}{r}$ (konvexitás), így $e\big(T(n,r)\big) \le \binom{n}{2} - r\binom{n/r}{2} = \frac{n^2}{2}\left(1 - \frac{1}{r}\right)$. $\blacksquare$
:::

A tétel ellenőrzéseképpen: $n = 11$, $r = 4$ esetén $\left(1 - \frac14\right)\frac{121}{2} = 45{,}375$, és valóban $e\big(T(11, 4)\big) = 45$.

## 56. Halmazrendszerek: a Sperner-tétel és az LYM-egyenlőtlenség

> **Algoritmikus példa:** [Boole-háló, Sperner-tétel & LYM-egyenlőtlenség](../../algorithms/sperner-boole-halo.html)

Az utolsó szakaszokban a gráfok helyett **halmazrendszerekkel** (**hipergráfokkal**) foglalkozunk — ez a gráfok természetes általánosítása. Legyen $V = \{1, 2, \dots, n\} = [n]$ az alaphalmaz (képzeljük el egy város $n$ lakosának), és legyen $\mathcal{F} = \{C_1, C_2, \dots, C_m\}$ ($C_i \subseteq V$) egy részhalmazokból álló család (**halmazrendszer**; a $C_i$ halmazokat tekinthetjük **kluboknak** vagy **hiperéleknek**). Ha minden $C_i$ kételemű, éppen egy gráf élhalmazát kapjuk.

A fő kérdés: **adott városban bizonyos feltételek mellett legfeljebb hány klub alakítható?** Ha semmilyen feltétel nincs, akkor $V$-nek összesen $2^n$ részhalmaza van, így $|\mathcal{F}| = m \le 2^n$. Az alábbiakban azt vizsgáljuk, hogyan csökken ez a korlát, ha a klubokra valamilyen megszorítást teszünk.

> **Definíció (Sperner-rendszer).** Az $\mathcal{F} = \{C_1, C_2, \dots, C_m\}$ halmazrendszer **Sperner-rendszer** (antilánc), ha egyik tagja sem tartalmazza a másikat (egyik klub sem része egy másiknak): bármely két különböző $i \ne j$ esetén $C_i \not\subseteq C_j$.

*Példa.* Ha a klubok **azonos létszámúak** ($|C_i| = k$ minden $i$-re), akkor biztosan egyik sem tartalmazza a másikat; ekkor az $[n]$ **összes $k$ elemű részhalmaza** Sperner-rendszert alkot, $\binom{n}{k}$ taggal. Ez $k = \lfloor n/2 \rfloor$ esetén a legnagyobb: a Pascal-háromszög sorai közepén állnak a legnagyobb binomiális együtthatók.

> **Tétel (Sperner, 1928).** Ha $\mathcal{F} = \{C_1, \dots, C_m\}$ az $[n]$ részhalmazaiból álló Sperner-rendszer, akkor
> $$m = |\mathcal{F}| \le \binom{n}{\lfloor n/2 \rfloor}.$$
> Egyenlőség pontosan akkor áll fenn, ha $\mathcal{F}$ az $[n]$ összes $\lfloor n/2 \rfloor$ elemű részhalmazából áll, vagy (páratlan $n$ esetén) az összes $\lceil n/2 \rceil$ elemű részhalmazából.

Például **páros, $2k$ elemű** alaphalmaz esetén a maximális méretű Sperner-rendszer az összes $k$ elemű részhalmaz családja ($\binom{2k}{k}$ taggal), **páratlan, $2k + 1$ elemű** alaphalmaz esetén pedig az összes $k$ elemű vagy az összes $k + 1$ elemű részhalmaz családja ($\binom{2k+1}{k} = \binom{2k+1}{k+1}$ taggal). (Az egyenlőségi állítást az előadáson tényként mondtuk ki, nem bizonyítottuk.)

Az első bizonyítás egy erősebb egyenlőtlenségen alapul, amely a különböző méretű tagokat „súlyozva” számolja.

> **Tétel (LYM-egyenlőtlenség; Lubell, Yamamoto, Meshalkin).** Ha $\mathcal{F} = \{C_1, \dots, C_m\}$ az $[n]$ részhalmazaiból álló Sperner-rendszer, akkor
> $$\sum_{i=1}^{m} \frac{1}{\binom{n}{|C_i|}} \le 1.$$

*Bizonyítás (permutációs módszerrel).* Sorakoztassuk fel a város $n$ lakosát ($V$ elemeit) egy sorba! $V$ olyan sorba rendezéseit számoljuk, amelyeknél valamely $i \in \{1, \dots, m\}$-re a sor első $|C_i|$ tagja éppen a $C_i$ klub tagjaiból áll (azaz a sor elején egy klub tagjai állnak).

- *Permutációnként:* ha $C_i$ rögzített, egy sorrendben egyértelmű, hogy a sor elején $C_i$ áll-e. A **Sperner-tulajdonság** ($C_i \not\subseteq C_j$ minden $i \ne j$-re) miatt egy ilyen sorbaállás **legfeljebb egy** $i$ indexre fordulhat elő: ha ugyanabban a sorban az első $|C_i|$ elem $C_i$-t, az első $|C_j|$ elem pedig $C_j$-t adná ki, akkor a rövidebb halmaz része volna a hosszabbnak. Így egyetlen permutációt sem számoltunk kétszer, vagyis az ilyen sorbaállások száma legfeljebb az összes sorbaállás száma, $n!$.
- *Klubonként:* egy konkrét $i$-hez hány olyan sorrend tartozik, amely $C_i$ elemeivel kezdődik? Az első $|C_i|$ helyen $C_i$ elemei állnak tetszőleges sorrendben ($|C_i|!$ lehetőség), a fennmaradó $n - |C_i|$ helyen pedig a többi lakos ($(n - |C_i|)!$ lehetőség). Így az összes jó sorrend száma $\sum_{i=1}^m |C_i|!\,(n - |C_i|)!$.

Összevetve:
$$\sum_{i=1}^{m} |C_i|!\,(n - |C_i|)! \le n!.$$
Mindkét oldalt $n!$-sal elosztva:
$$\frac{\sum_{i=1}^m |C_i|!\,(n - |C_i|)!}{n!} = \sum_{i=1}^{m} \frac{|C_i|!\,(n - |C_i|)!}{n!} = \sum_{i=1}^{m} \frac{1}{\binom{n}{|C_i|}} \le 1. \ \blacksquare$$

*A Sperner-tétel bizonyítása az LYM-egyenlőtlenségből.* Legyen $\mathcal{F} = \{C_1, \dots, C_m\}$ Sperner-rendszer. A Pascal-háromszög egy sorában a középső elem(ek) a legnagyobb(ak), így minden $k$-ra $\binom{n}{k} \le \binom{n}{\lfloor n/2 \rfloor}$, ezért a reciprokoknál az irány megfordul:
$$1 \ge \sum_{i=1}^{m} \frac{1}{\binom{n}{|C_i|}} \ge \sum_{i=1}^{m} \frac{1}{\binom{n}{\lfloor n/2 \rfloor}} = m \cdot \frac{1}{\binom{n}{\lfloor n/2 \rfloor}},$$
ahonnan $\binom{n}{\lfloor n/2 \rfloor} \ge m$. $\blacksquare$

Az LYM-egyenlőtlenség ennél többet is mond: ha egy Sperner-rendszerben vannak „szélső” (nagyon kicsi vagy nagyon nagy) tagok, azok a kis $\binom{n}{|C_i|}$ nevező miatt sokkal többet „fogyasztanak” a rendelkezésre álló $1$-ből, mint a középsők.

## 57. A Sperner-tétel második bizonyítása: láncok és párosítások

A Sperner-tétel második bizonyításához bevezetőként nézzünk egy klasszikus számelméleti feladatot, amelyben a **láncokra bontás** gondolata tiszta formában jelenik meg.

> **Feladat.** A $\{1, 2, \dots, 2n\}$ halmazból legfeljebb hány szám választható ki úgy, hogy semelyik kettő közül egyik se ossza a másikat?

*Megoldás.* $n$ szám könnyen kiválasztható: például a $\{n + 1, n + 2, \dots, 2n\}$ számok közül egyik sem oszthatja a másikat, hiszen a legkisebb többszörös is legalább $2(n + 1) > 2n$.

Skatulyaelvvel igazoljuk, hogy $n$-nél több nem választható. Írjuk fel az $1, 2, \dots, 2n$ számok mindegyikét $(2k - 1) \cdot 2^t$ alakban, ahol $2k - 1$ páratlan és $t \ge 0$ egész (azaz válasszuk le a szám legnagyobb $2$-hatvány osztóját). Csoportosítsuk a számokat a páratlan részük ($a = 2k - 1$) szerint oszlopokba (láncokba):

$$\begin{array}{cccc}
a = 1: & a = 3: & \cdots & a = 2n - 1: \\[4pt]
1 = 1 \cdot 2^0 & 3 = 3 \cdot 2^0 & & 2n - 1 \\
2 = 1 \cdot 2^1 & 6 = 3 \cdot 2^1 & & \\
4 = 1 \cdot 2^2 & 12 = 3 \cdot 2^2 & & \\
\vdots & \vdots & &
\end{array}$$

Egy csoporton (láncon) belül bármely két szám közül a kisebb biztosan osztja a nagyobbat, ezért **minden láncból legfeljebb egy szám** választható ki. Mivel $1$ és $2n$ között pontosan **$n$ darab páratlan szám** van ($1, 3, 5, \dots, 2n - 1$), pontosan $n$ darab láncunk van — és mindegyikből legfeljebb $1$-et választhatunk, tehát összesen legfeljebb $n$ szám választható ki. $\blacksquare$

### Láncfelbontás a Boole-hálón

Ugyanezt a láncokra bontó ötletet alkalmazzuk most a $V = \{1, 2, \dots, n\}$ halmaz összesen $2^n$ darab részhalmazára (az úgynevezett **Boole-hálóra**)!

> **Definíció.** Egy $A_1 \subset A_2 \subset \dots \subset A_t$ halmazsorozatot **láncnak** nevezünk.

A kulcsmegfigyelés: **egy Sperner-rendszer minden láncból legfeljebb egy tagot tartalmazhat**, hiszen a lánc bármely két tagja közül az egyik része a másiknak. Ha tehát a $V$ összes részhalmazát fel tudjuk bontani $\binom{n}{\lfloor n/2 \rfloor}$ darab láncra (amelyek lefedik az összes részhalmazt), akkor a Sperner-tétel azonnal következik.

> **Tétel.** A $V = \{1, 2, \dots, n\}$ halmaz összes $2^n$ részhalmaza felosztható legfeljebb $\binom{n}{\lfloor n/2 \rfloor}$ darab diszjunkt láncra (valójában pontosan ennyire).

*Bizonyítás (a Hall-tétellel).* Készítsünk gráfot a $V$ részhalmazaiból! A gráfnak $n + 1$ **szintje** van: a $0$-adik szinten az üres halmaz ($\binom{n}{0} = 1$ darab), az $1$. szinten az egyeleműek ($\binom{n}{1}$), és általában az $i$-edik szinten az $i$ elemű részhalmazok találhatók ($\binom{n}{i}$ darab), egészen az $n$-edik szintig ($V$, $\binom{n}{n} = 1$ darab). Két szomszédos szint ($i$-edik szinten $A$, $(i+1)$-edik szinten $B$) között pontosan akkor húzunk be élt, ha $B \supset A$.

Tekintsük a két szomszédos szint közötti páros gráfot, és keressünk benne **a kisebbik (vagy egyenlő) szintet fedő párosítást**:

- *Az alsó félben ($i < n/2$):* az $i$-edik szint kisebb (vagy egyenlő) méretű, mint az $(i+1)$-edik. Azt állítjuk, hogy a Hall-tétel szerint létezik az $i$-edik szintet fedő párosítás. Legyen ugyanis $X$ az $i$-edik szint egy tetszőleges részhalmaza, és $N(X)$ a szomszédainak halmaza az $(i+1)$-edik szinten. Számoljuk össze az $X$ és $N(X)$ közötti éleket kétféleképpen:
  - *felfelé:* $X$ minden $i$ elemű halmaza $(n - i)$ darab $(i+1)$-elemű részhalmazba bővíthető, tehát az élek száma $|X| \cdot (n - i)$;
  - *lefelé:* $N(X)$ minden $(i+1)$ elemű halmazának pontosan $i + 1$ darab $i$ elemű részhalmaza van (amelyekből legfeljebb ennyi eshet $X$-be), így az élek száma legfeljebb $|N(X)| \cdot (i + 1)$.

  Tehát
  $$|X| \cdot (n - i) \le |N(X)| \cdot (i + 1), \qquad |N(X)| \ge |X| \cdot \frac{n - i}{i + 1} \ge |X|,$$
  hiszen az alsó félben voltunk ($i < n/2$, vagyis $i \le \frac{n-1}{2}$, így $i + 1 \le n - i$, azaz $\frac{n - i}{i + 1} \ge 1$). A Hall-feltétel teljesül, tehát létezik az $i$-edik szintet fedő párosítás felfelé. (Páratlan $n$ esetén $i = \lfloor n/2 \rfloor$ is ide tartozik: a két középső, $\lfloor n/2 \rfloor$-edik és $\lceil n/2 \rceil$-edik szint azonos méretű, ezért a köztük kapott párosítás **mindkét** szintet lefedi.)
- *A felső félben ($i > \lceil n/2 \rceil$, azaz az $(i-1)$-edik és $i$-edik szint között):* szimmetriából (komplementerképzéssel, $A \mapsto V \setminus A$, amely az $i$-edik szintet az $(n - i)$-edikre viszi, ahol $n - i < n/2$) ugyanígy létezik az $i$-edik szintet fedő párosítás lefelé, a nagyobbik szint irányába.

Most **csak a párosítások éleit nézzük** (minden szomszédos szintpár között vegyük az egy-egy kiválasztott párosítást)! Ebben a részgráfban minden csúcsból **legfeljebb két él indul** (legfeljebb egy felfelé és legfeljebb egy lefelé, hiszen két különböző párosításból jöhet rá él), és mivel az élek csak szomszédos szintek között felfelé haladnak, a gráf komponensei **láncokra bomlanak**.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=white, thick, inner sep=1.8pt},
  match/.style={draw=blue!70!black, very thick},
  singleton/.style={draw=red!75!black, thick, rounded corners=2pt}
]
  % Boole-halo szintek n=4-re: 1, 4, 6, 4, 1
  % 0. szint
  \node[pt] (l0) at (0, 0) {};
  % 1. szint (4 pont)
  \node[pt] (l1a) at (-1.8, 1.0) {};
  \node[pt] (l1b) at (-0.6, 1.0) {};
  \node[pt] (l1c) at (0.6, 1.0) {};
  \node[pt] (l1d) at (1.8, 1.0) {};
  % 2. szint (6 pont: 2 szelso egyelemu lanc + 4 kozepso)
  \node[pt] (l2s1) at (-3.0, 2.0) {};
  \node[pt] (l2a) at (-1.8, 2.0) {};
  \node[pt] (l2b) at (-0.6, 2.0) {};
  \node[pt] (l2c) at (0.6, 2.0) {};
  \node[pt] (l2d) at (1.8, 2.0) {};
  \node[pt] (l2s2) at (3.0, 2.0) {};
  % 3. szint (4 pont)
  \node[pt] (l3a) at (-1.8, 3.0) {};
  \node[pt] (l3b) at (-0.6, 3.0) {};
  \node[pt] (l3c) at (0.6, 3.0) {};
  \node[pt] (l3d) at (1.8, 3.0) {};
  % 4. szint
  \node[pt] (l4) at (0, 4.0) {};

  % Parositas elei (lancok)
  \draw[match] (l0) -- (l1a) -- (l2a) -- (l3a) -- (l4);
  \draw[match] (l1b) -- (l2b) -- (l3b);
  \draw[match] (l1c) -- (l2c) -- (l3c);
  \draw[match] (l1d) -- (l2d) -- (l3d);

  % Egyelemu lancok bekeretezve a kozepso szinten
  \draw[singleton] (-3.25, 1.75) rectangle (-2.75, 2.25);
  \draw[singleton] (2.75, 1.75) rectangle (3.25, 2.25);

  % Szintmeretek jobbra
  \node[right, font=\scriptsize] at (3.6, 0) {$1$};
  \node[right, font=\scriptsize] at (3.6, 1.0) {$4$};
  \node[right, font=\scriptsize] at (3.6, 2.0) {$6$};
  \node[right, font=\scriptsize] at (3.6, 3.0) {$4$};
  \node[right, font=\scriptsize] at (3.6, 4.0) {$1$};

  \node[align=center] at (0, -0.7) {\footnotesize A Boole-háló ($n = 4$) párosításokkal kapott láncfelbontása: \\ \footnotesize minden lánc tartalmaz egy csúcsot a középső szinten (két lánc egyelemű).};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Hány lánc van így?

- A középső ($\lfloor n/2 \rfloor$-edik) szintig **bárhonnan el tudunk jutni** a láncokon haladva: a középső szint alatti minden csúcsnak van párja felfelé, a fölötte levő minden csúcsnak pedig van párja lefelé (páratlan $n$ esetén az $\lceil n/2 \rceil$-edik szint minden csúcsának is az azonos méretű $\lfloor n/2 \rfloor$-edik szinten). Így minden lánc eléri a középső szintet (a láncok egy része pedig csupán $1$ darab pont a középső szinten).
- Egy lánc egy szintből **legfeljebb egy** csúcsot tartalmazhat, így az előző ponttal együtt a középső szintből **pontosan egy** csúcsot tartalmaz.

Következésképpen a láncok száma pontosan a középső szint mérete, vagyis $\binom{n}{\lfloor n/2 \rfloor}$! Mivel pedig a Sperner-rendszer minden láncból legfeljebb egy halmazt tartalmazhat, $|\mathcal{F}| \le \binom{n}{\lfloor n/2 \rfloor}$. $\blacksquare$

## 58. Metsző halmazrendszerek: az Erdős–Ko–Rado-tétel

> **Algoritmikus példa:** [Erdős–Ko–Rado-tétel: Katona ciklikus módszere](../../algorithms/katona-ekr.html)

A Sperner-rendszereknél a tiltott viszony a tartalmazás volt. Most egy másik természetes megszorítást vizsgálunk: egy $n$ lakosú városban ($V = \{1, 2, \dots, n\}$) szeretnénk $m$ darab klubot ($\mathcal{F} = \{C_1, \dots, C_m\}$) alakítani úgy, hogy **bármely két klubnak kell legyen közös tagja**!

> **Definíció.** Az $\mathcal{F} = \{C_1, \dots, C_m\}$ halmazrendszer **metsző halmazrendszer**, ha bármely két tagjának van közös eleme: $C_i \cap C_j \ne \emptyset$ minden $i, j$-re.

Ha a klubok létszámára nincs megkötés (azaz $\forall |C_i| = k$ nem követelmény), akkor akár $m = 2^{n-1}$ klub is alakítható — például kiválasztunk egy lakost, aki minden klubnak tagja. Ennél több pedig a skatulyaelv miatt nem lehet: a $2^n$ darab részhalmazt $2^n / 2 = 2^{n-1}$ darab $\{A, V \setminus A\}$ komplementerpárba rendezhetjük (egy részhalmaz és a komplementere nem metszik egymást), és egy metsző rendszer minden párból legfeljebb $1$ darabot tartalmazhat.

Érdekesebb a kérdés, ha adott $k$ esetén **csak pontosan $k$ tagú klubokat** lehet alakítani, vagyis $\forall |C_i| = k$ (**$k$-uniform halmazrendszer**). Ha a $k \le \frac{n}{2}$ feltételt elhagyjuk, azaz $k > \frac{n}{2}$ is megengedett, akkor bármely két $k$ elemű részhalmaz biztosan metszi egymást, így az összes $\binom{n}{k}$ darab $k$ elemű halmaz jó: $m \le \binom{n}{k}$. Ha viszont $k \le \frac{n}{2}$, akkor a természetes konstrukció az, hogy $1$ darab elemet kiválasztunk, aki mindegyik klubban benne van (**csillag**): ennek $\binom{n-1}{k-1}$ tagja van. Kiderül, hogy ennél jobb nincs!

> **Tétel (Erdős–Ko–Rado, 1961).** Ha $1 \le k \le \dfrac{n}{2}$, és $\mathcal{F} = \{C_1, \dots, C_m\}$ az $[n]$ halmaz $k$ elemű részhalmazaiból álló metsző halmazrendszer, akkor
> $$m = |\mathcal{F}| \le \binom{n-1}{k-1}.$$
> ($k = 0$ esetén $\emptyset \cap \emptyset = \emptyset$, így $\mathcal{F} = \emptyset$ és $|\mathcal{F}| = 0$.)

*Bizonyítás (Katona Gyula ciklikus módszere).* Tekintsük a $V = \{1, \dots, n\}$ halmaz elemeinek (a város $n$ emberének) az összes **ciklikus sorrendjét** (körbeültetését egy kerekasztal körül); ezek száma $(n - 1)!$. Számoljuk meg kétféleképpen azokat az $(\sigma, C_i)$ párokat, ahol $\sigma$ egy ciklikus sorrend, $C_i \in \mathcal{F}$, és ebben a ciklikus sorrendben $C_i$ tagjai **egymás mellett ülnek** (azaz $C_i$ egy $k$ hosszú **ív** a körön)!

- **Klubonként számolva:** egy rögzített $C_i \in \mathcal{F}$ klub tagjai hány ciklikus sorrendben ülnek egymás mellett? A $C_i$ klub tagjai egymás közt $k!$-féleképpen ülhetnek le az íven, a maradék $n - k$ ember pedig a kör többi helyén $(n - k)!$-féleképpen rendezhető el (a körbeültetésnél az egymás mellett ülő $C_i$-blokkot rögzített kezdőpontnak tekintve). Így minden klubhoz $k!\,(n - k)!$ jó ciklikus sorrend tartozik, tehát az összes jó $(\sigma, C_i)$ pár száma pontosan
  $$m \cdot k!\,(n - k)!.$$
- **Ciklikus sorrendenként számolva ($*$):** állítjuk, hogy egy rögzített ciklikus sorrendben **legfeljebb $k$** darab egymás mellett ülő $\mathcal{F}$-beli $C_i$ klub lehet!

  Valóban: ha egyetlen ilyen klub sincs a körön, akkor $0 \le k$, készen vagyunk. Különben legyen egy rögzített $I \in \mathcal{F}$ klub a körön az $1., 2., \dots, k.$ helyen. Minden más jó $C_j \in \mathcal{F}$ ívnek metszenie kell $I$-t (nem lehet diszjunkt tőle), tehát vagy a $2., 3., \dots, k.$ helyek valamelyikén kezdődik, vagy az $1., 2., \dots, k - 1.$ helyek valamelyikén végződik. Ez látszólag $2(k - 1)$ lehetőséget adna, de párosítsuk őket! Minden $i = 1, \dots, k - 1$-re nézzük az $i$-edik helyen **végződő** ívet és az $(i + 1)$-edik helyen **kezdődő** ívet: ez a két ív együtt $2k$ egymást követő helyet fed le, és mivel $2k \le n$, ez a két ív **diszjunkt** (nem metszi egymást)! Így az ilyen párok mindegyikéből legfeljebb az **egyik** ív lehet $\mathcal{F}$-ben! A $k - 1$ párból legfeljebb $k - 1$ ív jön, meg maga a rögzített $I$ ($+1$), tehát együtt **legfeljebb $k$** darab klub ülhet egymás mellett egy körön.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.92,
  pt/.style={circle, draw=black, fill=white, thick, minimum size=14pt, inner sep=0pt, font=\scriptsize}
]
  \draw[draw=black!25, thick] (0, 0) circle (1.8);
  \foreach \j in {1,...,9} {
    \pgfmathsetmacro{\ang}{90 - (\j - 1) * 40}
    \node[pt] (c\j) at (\ang:1.8) {$\j$};
  }
  % I = {1,2,3}
  \draw[draw=black, very thick] (98:2.15) arc (98:2:2.15);
  \node at (50:2.45) {\footnotesize $I$};
  % Diszjunkt pár i = 2-re: {9,1,2} és {3,4,5}
  \draw[draw=red!75!black, very thick, dashed] (138:1.42) arc (138:42:1.42);
  \draw[draw=blue!70!black, very thick] (18:1.42) arc (18:-78:1.42);
  \node[align=center, red!75!black] at (108:0.75) {\scriptsize $i=2$-n \\[-2pt] \scriptsize végződő};
  \node[align=center, blue!70!black] at (-30:0.72) {\scriptsize $3$-on \\[-2pt] \scriptsize kezdődő};

  \node[align=center] at (0, -2.45) {\footnotesize Katona párosítása ($n = 9$, $k = 3$, $i = 2$): az $i$-edik helyen végződő és az $(i+1)$-ediken \\ \footnotesize kezdődő ív együtt $2k \le n$ helyet fed le, tehát diszjunktak.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Összevetve a két leszámlálást:
$$(n - 1)! \cdot k \ge m \cdot k!\,(n - k)!,$$
ahonnan osztással:
$$m \le \frac{(n - 1)!\,k}{k!\,(n - k)!} = \frac{(n - 1)!}{(k - 1)!\,(n - k)!} = \binom{n - 1}{k - 1}. \ \blacksquare$$

($k < n/2$ esetén a csillagok az egyetlen maximális rendszerek; $n = 4$, $k = 2$ esetén viszont a korlátot ($\binom{3}{1} = 3$) a $\{12, 13, 14\}$ csillag mellett a $\{12, 13, 23\}$ „háromszög” is eléri.)

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  v/.style={circle, draw=black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\footnotesize},
  pe/.style={draw=red!75!black, very thick}
]
  \begin{scope}[xshift=-2.4cm]
    \node[v] (a) at (-0.8, 0.8) {$1$};
    \node[v] (b) at (0.8, 0.8) {$2$};
    \node[v] (c) at (0.8, -0.8) {$3$};
    \node[v] (d) at (-0.8, -0.8) {$4$};
    \foreach \p/\q in {a/b, a/c, a/d} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.4) {\footnotesize csillag: $\{12, 13, 14\}$};
  \end{scope}
  \begin{scope}[xshift=2.4cm]
    \node[v] (a) at (-0.8, 0.8) {$1$};
    \node[v] (b) at (0.8, 0.8) {$2$};
    \node[v] (c) at (0.8, -0.8) {$3$};
    \node[v] (d) at (-0.8, -0.8) {$4$};
    \foreach \p/\q in {a/b, b/c, a/c} { \draw[pe] (\p) -- (\q); }
    \node[align=center] at (0, -1.4) {\footnotesize háromszög: $\{12, 13, 23\}$};
  \end{scope}
  \node[align=center] at (0, -2.29) {\footnotesize A kételemű klubok az $\{1, 2, 3, 4\}$ csúcshalmazú gráf élei: metsző rendszerben \\ \footnotesize bármely két élnek van közös csúcsa.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

## 59. Keresztben metsző halmazrendszerek: Bollobás tétele

Az Erdős–Ko–Rado-tételben egyetlen halmazrendszer tagjai metszették egymást. Most **két** halmazrendszert vizsgálunk egyszerre, amelyek tagjai párba vannak állítva, és **keresztben** metszik egymást.

Legyen $V$ egy $n$ elemű alaphalmaz, valamint adott két $m$ tagú halmazcsalád:
$$\mathcal{A} = \{A_1, A_2, \dots, A_m\}, \qquad \mathcal{B} = \{B_1, B_2, \dots, B_m\} \qquad (A_i, B_i \subseteq V).$$
Tegyük fel, hogy

- **minden $i$-re** $A_i \cap B_i = \emptyset$, és
- **minden $i \ne j$-re** $A_i \cap B_j \ne \emptyset$

(azaz minden $i$-re az egyik család $i$-edik tagja diszjunkt a saját párjától, de metszi a másik család minden más tagját). Ekkor a halmazpárok számára a LYM-egyenlőtlenséghez hasonló gyönyörű egyenlőtlenség teljesül.

> **Tétel (Bollobás, 1965).** Ha az $\mathcal{A} = \{A_1, \dots, A_m\}$ és $\mathcal{B} = \{B_1, \dots, B_m\}$ halmazrendszerekre minden $i$-re $A_i \cap B_i = \emptyset$ és minden $i \ne j$-re $A_i \cap B_j \ne \emptyset$, akkor
> $$\sum_{i=1}^{m} \frac{1}{\binom{|A_i| + |B_i|}{|A_i|}} \le 1.$$

*Megjegyzés (az uniform eset).* Ha minden $i$-re $|A_i| = r$ és $|B_i| = s$, akkor minden összeadandó azonos, így
$$\sum_{i=1}^{m} \frac{1}{\binom{r + s}{r}} = m \cdot \frac{1}{\binom{r + s}{r}} \le 1 \implies m \le \binom{r + s}{r}.$$
Ez becslést ad az ilyen halmazpárok számára — és ez a korlát éles: egy $r + s$ elemű alaphalmaz összes $r$ elemű $A_i$ részhalmaza a $B_i = V \setminus A_i$ komplementerével pontosan $\binom{r+s}{r}$ ilyen párt alkot.

*Bizonyítás (permutációs módszerrel).* Nézzük a $V$ halmaz összesen $n!$ darab sorbaállását (permutációját)! Számoljuk meg kétféleképpen azokat a $(\pi, i)$ párokat, ahol $\pi$ egy sorbaállás, $1 \le i \le m$, és $\pi$-ben **$A_i$ minden eleme megelőzi $B_i$ minden elemét**.

- **Sorbaállásonként számolva ($*$):** állítjuk, hogy minden egyes sorbaállásban **legfeljebb egy** olyan $i$ index lehet, amelyre $A_i$ minden eleme megelőzi $B_i$ minden elemét.

  Tegyük fel ugyanis indirekt, hogy egy rögzített sorbaállásban két különböző indexre, $i \ne j$-re is teljesül: $A_i$ minden eleme megelőzi $B_i$ minden elemét, **és** $A_j$ minden eleme is megelőzi $B_j$ minden elemét. A keresztben metsző feltétel szerint
  - $A_i \cap B_j \ne \emptyset$, tehát van egy olyan elem — mondjuk $b$ —, amely benne van $A_i$-ben és $B_j$-ben is ($b \in A_i \cap B_j$);
  - $A_j \cap B_i \ne \emptyset$, tehát van egy olyan elem — mondjuk $a$ —, amely benne van $A_j$-ben és $B_i$-ben is ($a \in A_j \cap B_i$).

  Mivel $b \in A_i$ és $a \in B_i$, az $i$-edik pár tulajdonsága szerint **$b$ előbb van a sorban, mint $a$**. Másrészt viszont $a \in A_j$ és $b \in B_j$, így a $j$-edik pár tulajdonsága miatt **$a$-nak kellene megelőznie $b$-t** — ellentmondás!

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  pt/.style={circle, draw=black, fill=black!15, inner sep=1.4pt},
  ai/.style={circle, draw=red!75!black, fill=red!30, thick, inner sep=1.8pt},
  bi/.style={circle, draw=blue!70!black, fill=blue!25, thick, inner sep=1.8pt}
]
  \draw[draw=black!30, thick] (-4.5, 0) -- (4.5, 0);
  \node[pt] at (-4.0, 0) {};
  \node[ai] at (-3.2, 0) {};
  \node[ai, label=above:{\footnotesize $b \in A_i \cap B_j$}] (b) at (-2.1, 0) {};
  \node[pt] at (-1.1, 0) {};
  \node[ai] at (-0.2, 0) {};
  \node[pt] at (0.8, 0) {};
  \node[bi] at (1.7, 0) {};
  \node[bi, label=above:{\footnotesize $a \in A_j \cap B_i$}] (a) at (2.7, 0) {};
  \node[pt] at (3.6, 0) {};
  \node[bi] at (4.2, 0) {};

  \draw[red!75!black, thick] (-3.4, -0.3) -- (-3.4, -0.45) -- (0.0, -0.45) -- (0.0, -0.3);
  \node[red!75!black] at (-1.7, -0.78) {\footnotesize $A_i$ elemei elöl};
  \draw[blue!70!black, thick] (1.5, -0.3) -- (1.5, -0.45) -- (4.35, -0.45) -- (4.35, -0.3);
  \node[blue!70!black] at (2.925, -0.78) {\footnotesize $B_i$ elemei hátul};
\end{tikzpicture}
\end{adjustbox}
\end{center}

  Így minden sorbaállásban legfeljebb egy ilyen pár lehet, azaz a $(\pi, i)$ párok száma legfeljebb $n! \cdot 1$.

- **Indexenként ($i$-nként) számolva:** egy rögzített $i$ esetén $A_i \cap B_i = \emptyset$, ezért $A_i \cup B_i$ mérete pontosan $|A_i| + |B_i|$. Hány sorbaállásban előzi meg $A_i$ minden eleme $B_i$ minden elemét?
  - Válasszuk ki a sor $n$ helyéből azt az $|A_i| + |B_i|$ darab helyet, ahová $A_i \cup B_i$ elemei kerülnek — ez $\binom{n}{|A_i| + |B_i|}$-féleképpen tehető meg.
  - E kiválasztott helyek közül az első $|A_i|$ helyre kerülnek $A_i$ elemei ($|A_i|!$ egymás közti sorrend), a hátsó $|B_i|$ helyre pedig $B_i$ elemei ($|B_i|!$ egymás közti sorrend).
  - A többi $n - (|A_i| + |B_i|)$ elem a maradék helyekre $\big(n - |A_i| - |B_i|\big)!$-féleképpen kerülhet.

Összevetve a két leszámlálást:
$$n! \ge \sum_{i=1}^{m} \binom{n}{|A_i| + |B_i|} \cdot |A_i|! \cdot |B_i|! \cdot \big(n - |A_i| - |B_i|\big)! = \sum_{i=1}^{m} \frac{n!}{\big(n - |A_i| - |B_i|\big)!\,(|A_i| + |B_i|)!} \cdot |A_i|!\,|B_i|!\,\big(n - |A_i| - |B_i|\big)!.$$
Egyszerűsítve $(n - |A_i| - |B_i|)!$-sal és mindkét oldalt $n!$-sal elosztva:
$$1 \ge \sum_{i=1}^{m} \frac{|A_i|!\,|B_i|!}{(|A_i| + |B_i|)!} = \sum_{i=1}^{m} \frac{1}{\binom{|A_i| + |B_i|}{|A_i|}}. \ \blacksquare$$

## 60. Lineáris algebrai bizonyítások

A 11. szakaszban már láttuk, hogy a lineáris algebra a kombinatorikában is hasznos: a rekurzió megoldásai alteret alkottak, és a dimenzió megmondta, hány szabad paraméter van. Most egy másik, nagyon erős alkalmazást mutatunk be: a **dimenzióérvet**.

**A módszer.** Ha egy halmazrendszer minden tagjához hozzá tudunk rendelni egy vektort egy $n$ dimenziós vektortérben úgy, hogy ezek a vektorok **lineárisan függetlenek** legyenek, akkor a rendszernek **legfeljebb $n$ tagja** van — hiszen egy $n$ dimenziós térben legfeljebb $n$ lineárisan független vektor van.

Egy $A \subseteq [n]$ halmaz **karakterisztikus vektora** az a $v_A \in \{0,1\}^n$ vektor, amelynek $i$-edik koordinátája $1$, ha $i \in A$, és $0$ különben (ez a 2. szakasz $0$–$1$ sorozata). A skaláris szorzat kombinatorikai jelentése:
$$v_A \cdot v_B = \sum_{i=1}^{n} (v_A)_i (v_B)_i = |A \cap B|.$$

> **Tétel („páratlan város”).** Egy városban $n$ lakos klubokat alapít, a következő szabályokkal: minden klubnak **páratlan** sok tagja van, és bármely két különböző klubnak **páros** sok közös tagja. Ekkor legfeljebb $n$ klub lehet.

*Bizonyítás.* Dolgozzunk a kételemű $\mathbb{Z}_2 = \{0, 1\}$ test fölött (modulo $2$ számolunk). Legyenek a klubok $A_1, \dots, A_m \subseteq [n]$, karakterisztikus vektoraik $v_1, \dots, v_m \in \mathbb{Z}_2^n$. A feltételek szerint modulo $2$
$$v_i \cdot v_i = |A_i| \equiv 1, \qquad v_i \cdot v_j = |A_i \cap A_j| \equiv 0 \quad (i \ne j).$$
Tegyük fel, hogy $\lambda_1v_1 + \dots + \lambda_mv_m = 0$ valamely $\lambda_i \in \mathbb{Z}_2$ együtthatókkal. Szorozzuk meg skalárisan $v_j$-vel: a bal oldalon csak a $j$-edik tag marad, $\lambda_j \cdot 1 = 0$, tehát $\lambda_j = 0$. Ez minden $j$-re igaz, így a vektorok lineárisan függetlenek a $\mathbb{Z}_2^n$ $n$ dimenziós vektortérben, és ezért $m \le n$. $\blacksquare$

A korlát éles: az $n$ darab egyelemű klub megfelel a szabályoknak. A tétel tisztán kombinatorikus megfogalmazású, mégsem ismert rá egyszerű, lineáris algebra nélküli bizonyítás. Hogy a paritási feltétel lényeges, mutatja a „páros város”: ha minden klub mérete **páros** és minden metszet páros, akkor akár $2^{\lfloor n/2 \rfloor}$ klub is lehet (osszuk a lakosokat párokba, és minden klub párok uniója legyen).

> **Tétel (Fisher-egyenlőtlenség, általánosított alak).** Legyen $n \ge 1$, $\lambda \ge 1$, és $A_1, \dots, A_m \subseteq [n]$ különböző halmazok, amelyek közül bármely kettőnek **pontosan $\lambda$** közös eleme van. Ekkor $m \le n$.

*Bizonyítás.* $m = 1$ esetén $1 \le n$ triviális. Ha $m \ge 2$, akkor a valós számok fölött dolgozunk, a $v_i$ karakterisztikus vektorokkal. Tegyük fel, hogy $\sum_i c_iv_i = 0$. Ennek önmagával vett skaláris szorzata
$$0 = \Big|\sum_i c_iv_i\Big|^2 = \sum_i c_i^2|A_i| + \sum_{i \ne j} c_ic_j\lambda = \lambda\Big(\sum_i c_i\Big)^2 + \sum_i c_i^2\big(|A_i| - \lambda\big).$$
Minden $|A_i| \ge \lambda$ (hiszen $A_i$-nek egy másik halmazzal van egy $\lambda$ elemű metszete), és **legfeljebb egy** $i$-re lehet $|A_i| = \lambda$: ha két ilyen volna, mindkettő a $\lambda$ elemű közös részükkel egyezne, tehát egyenlők volnának. Így az összeg minden tagja nemnegatív, tehát mind $0$: $\sum_i c_i = 0$, és $c_i = 0$ minden olyan $i$-re, amelyre $|A_i| > \lambda$. Ha van egy $i_0$ index, amelyre $|A_{i_0}| = \lambda$, akkor a többi $c_i$ nulla volta miatt $c_{i_0} = \sum_i c_i = 0$. Tehát minden $c_i = 0$: a vektorok lineárisan függetlenek $\mathbb{R}^n$-ben, és $m \le n$. $\blacksquare$

A két bizonyítás közös gondolata: a kombinatorikus feltételek (méretek, metszetek) a **skaláris szorzatokról** szólnak, a skaláris szorzatokból pedig a lineáris függetlenség kiolvasható.

## A IV. rész összefoglalása

- **Menger-tételek:** irányított és irányítatlan gráfokban is igaz (mind él-, mind belsőleg csúcsdiszjunkt változatban, utóbbinál a két végpont közötti közvetlen él hiányában), hogy két csúcs közötti diszjunkt utak maximális száma egyenlő az összes ilyen utat lefogó élek, illetve belső csúcsok minimális számával ($\max \le \min$ nyilvánvaló, az egyenlőség Menger tétele).
- **Többszörös összefüggőség:** $G$ $k$-szorosan csúcsösszefüggő, ha legalább $k+1$ csúcsú, és bármely $k - 1$ csúcs törlése után összefüggő marad; $k$-szorosan élösszefüggő, ha legalább $2$ csúcsú, és legfeljebb $k - 1$ él törlése után összefüggő marad ($k = 1$ mindkettőnél a közönséges összefüggőség). $\kappa(G)$ és $\kappa'(G)$ a legnagyobb ilyen $k$ (nem teljes gráfra: a legkisebb elvágó csúcs-, illetve élhalmaz mérete). A csúcsösszefüggőség erősebb: $\kappa \le \kappa' \le \delta$ (**Whitney**), fordítva nem igaz (pl. három $K_4$ egy közös csúccsal: $\kappa = 1$, $\kappa' = 3$, vagy két $K_6$ egy közös csúccsal: $\kappa = 1$, $\kappa' = 5$; híd megléte kizárja a $2$-él- és a $2$-csúcsösszefüggőséget is). Páros fokú gráfban $\kappa'$ páros. Menger tételéből: $k$-szorosan élösszefüggő $\iff$ bármely két csúcs között $k$ éldiszjunkt út; $k$-szorosan csúcsösszefüggő $\iff$ legalább $k+1$ csúcsú és bármely két csúcs között $k$ belsőleg csúcsdiszjunkt út. $n \ge 3$-ra: $2$-szeresen összefüggő $\iff$ bármely két csúcs (bármely két él) közös körön van.
- **Ramsey:** $R(k, l)$ a legkisebb $n$, amelyre a $K_n$ bármely kétszínezésében van piros $K_k$ vagy kék $K_l$. $R(3,3) = 6$, $R(3,4) = 9$ ($K_8$ színezése, ill. a Paley-gráfból $18 \le R(4,4) \le 2 R(3,4)$), $R(3,6) = 18$ (Kéry Gerzson), $R(4,4) = 18$ (alsó korlát: $17$-csúcsú Paley-gráf). Felső becslés: $R(k,l) \le R(k-1,l) + R(k,l-1) \le \binom{k+l-2}{k-1}$. Erdős alsó becslése: $R(k, k) > 2^{\frac{k-1}{2}}$, összességében $(\sqrt{2})^k < R(k, k) < 4^k$. Aszimmetrikus eset: $R(3, t) < t^2$ (Ajtai–Komlós–Szemerédi és Kim: $\Theta(t^2 / \log t)$), $R(4, t) < t^3$ (Mattheus–Verstraete: $\Omega(t^3 / \log^4 t)$), $R(s, t) \lesssim t^{s-1}$ ($s \ge 5$: Bradač). Végtelen Ramsey-tétel ($K_\infty$, Komjáth Péter) és gráf-Ramsey ($F \to (H, H)$). Egy konkrét színezés csak alsó becslést ad.
- **Többszínű Ramsey:** $R(k_1,\dots,k_s)$ létezése színösszevonással: $R(k_1, k_2, \dots, k_s) \le R\big(R(k_1, k_2), k_3, \dots, k_s\big)$. $R(3,3,3) = 17$; $R_t \le t(R_{t-1} - 1) + 2 = t R_{t-1} - t + 2$, $R_t \le 1 + \lfloor e \cdot t! \rfloor$ (az előadáson biz. nélkül). Általános felső becslés: $R(k_1, \dots, k_s) \le \sum_i R(\dots, k_i - 1, \dots) - s + 2$. **Schur:** $[n]$ bármely $t$-színezésében van egyszínű $x + y = z$, ha $n \ge R_t - 1$.
- **Mantel:** háromszögmentes gráfnak legfeljebb $\lfloor n^2/4 \rfloor$ éle van (bizonyítás: $\deg(x)+\deg(y)\le n$ összegezve és $\mathrm{Sz} \le \mathrm{N}$), egyenlőség csak $K_{\lfloor n/2 \rfloor, \lceil n/2 \rceil}$-re. $C_4$-mentes gráfnak legfeljebb $\frac{n}{4}(1 + \sqrt{4n-3})$ éle van (cseresznyék kettős leszámlálása).
- **Turán:** $T(n, r)$ a kiegyenlített teljes $r$ osztályú gráf, $e(T(n,r)) = \binom{n}{2} - \sum_i \binom{n_i}{2} \le (1 - \frac1r)\frac{n^2}{2}$; az $r$ osztályú gráfok között ennek a legtöbb az éle. Turán tétele: $K_{r+1}$-mentes $n$ csúcsú gráfnak legfeljebb $e(T(n,r))$ éle van. $e(T(10,5)) = 40$, $e(T(11,4)) = 45$.
- **Sperner:** Sperner-rendszer (egyik tag sem része a másiknak) legfeljebb $\binom{n}{\lfloor n/2 \rfloor}$ tagú; LYM: $\sum_{A \in \mathcal{F}} 1/\binom{n}{|A|} \le 1$ (bizonyítás: permutációk). Második bizonyítás (előtte: $\{1, \dots, 2n\}$-ből legfeljebb $n$ osztásmentes szám választható ki $(2k-1)\cdot 2^t$ láncokkal): a részhalmazok $\binom{n}{\lfloor n/2 \rfloor}$ láncra bonthatók a Boole-hálón (Hall-tétel a szomszédos szintek között).
- **Erdős–Ko–Rado:** $k \le n/2$ esetén egy $k$ elemű halmazokból álló metsző rendszer legfeljebb $\binom{n-1}{k-1}$ tagú (Katona ciklikus bizonyítása); éles a csillagra. Tetszőleges méretű tagokra a korlát $2^{n-1}$, $k > n/2$-re $\binom{n}{k}$.
- **Bollobás tétele (keresztben metsző halmazrendszerek):** ha $A_i \cap B_i = \emptyset$ és $A_i \cap B_j \ne \emptyset$ ($i \ne j$), akkor $\sum_{i=1}^m 1/\binom{|A_i|+|B_i|}{|A_i|} \le 1$ (permutációs bizonyítás); uniform esetben ($|A_i|=r, |B_i|=s$) $m \le \binom{r+s}{r}$.
- **Lineáris algebrai módszer:** független vektorok száma legfeljebb a dimenzió. Páratlan város: páratlan méretű klubok páros metszetekkel — legfeljebb $n$ klub ($\mathbb{Z}_2$ fölött). Fisher: ha bármely két halmaz metszete pontosan $\lambda \ge 1$ elemű, legfeljebb $n$ halmaz van.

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
  - [1. A leszámlálás alapelvei](./01.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#1-a-leszamlalas-alapelvei)
  - [2. Bizonyítási módszerek, a skatulyaelv és a bijekció-elv](./01.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#2-bizonyitasi-modszerek-a-skatulyaelv-es-a-bijekcio-elv)
- **Követelmény:** Teljes (és erős) indukció, skatulyaelv (egyszerű és általános alak), indirekt bizonyítás, szükséges és elégséges feltételek (megfordítás vs. kontrapozíció); kombinatorikus alapötletek: esetszétválasztás ($+$), *Dobjuk ki a rosszat!* ($-$), egymás utáni független döntések ($\times$), többszöri megszámlálás korrekciója / tehénszabály ($/$), bijekció-elv.

### 2. Kombinatorikus alapfeladatok és kiválasztás ismétléssel

- **Kidolgozás a jegyzetben:**
  - [3. Permutációk és variációk](./01.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#3-permutaciok-es-variaciok)
  - [4. Kombinációk és a binomiális együtthatók](./01.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#4-kombinaciok-es-a-binomialis-egyutthatok)
  - [5. Ismétléses kombináció](./01.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#5-ismetleses-kombinacio) ([Pénzosztás](./01.01.%20I.%20R%C3%89SZ%20-%20Alapelvek%20%C3%A9s%20alapvet%C5%91%20lesz%C3%A1ml%C3%A1l%C3%A1sok.md#penzosztas))
- **Követelmény:** Sorbarendezési és kiválasztási problémák (sorrenddel/anélkül, ismétlődéssel/anélkül): $n!$, $\frac{n!}{n_1!\cdots n_k!}$, $\frac{n!}{(n-k)!}$, $n^k$, $\binom{n}{k}$; ismétléses kombináció $\binom{n+k-1}{k}$ és a pénzosztási (gesztenyeosztási) feladat kapcsolata és levezetése pötty–elválasztó bijekcióval (0-t megengedve, illetve legalább 1-et adva: $\binom{k-1}{n-1}$).

### 3. A binomiális tétel, Pascal-háromszög és logikai szita

- **Kidolgozás a jegyzetben:**
  - [6. A Pascal-háromszög és a binomiális tétel](./01.02.%20I.%20R%C3%89SZ%20-%20Binomi%C3%A1lis%20t%C3%A9tel%20%C3%A9s%20logikai%20szita.md#6-a-pascal-haromszog-es-a-binomialis-tetel)
  - [7. A logikai szita](./01.02.%20I.%20R%C3%89SZ%20-%20Binomi%C3%A1lis%20t%C3%A9tel%20%C3%A9s%20logikai%20szita.md#7-a-logikai-szita)
  - [8. A logikai szita alkalmazásai](./01.02.%20I.%20R%C3%89SZ%20-%20Binomi%C3%A1lis%20t%C3%A9tel%20%C3%A9s%20logikai%20szita.md#8-a-logikai-szita-alkalmazasai)
- **Követelmény:** Binomiális tétel bizonyítása; Pascal-háromszög, Pascal-szabály, sorösszegek ($2^n$, váltakozó összeg $0$), különböző sorokat összekapcsoló azonosságok (hokiütő, Vandermonde, $\sum k\binom{n}{k} = n 2^{n-1}$) algebrai és kombinatorikus bizonyítása; logikai szita-formula (bizonyítással) és alkalmazásai (fixpontmentes permutációk, Euler-féle $\varphi$-függvény, $n!$-azonosság).

### 4. Barkochba

- **Kidolgozás a jegyzetben:** [9. Keresési feladatok: a barkochba](./02.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#9-keresesi-feladatok-a-barkochba)
- **Követelmény:** Adaptív barkochba és előre leírt (nem adaptív) kérdésekkel játszott barkochba: $2^n$ dologból $n$ kérdés elég (kettes számrendszerbeli kódolás / felezés), $n$-nél kevesebb kérdés nem elég (ellenfél-stratégia, illetve a $2^k$ válaszvektor skatulyaelve).

### 5. Gráfok, fokszámok, részgráfok, utak és összefüggőség

- **Kidolgozás a jegyzetben:**
  - [17. Gráfok, egyszerű gráfok, izomorfia](./03.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#17-grafok-egyszeru-grafok-izomorfia)
  - [18. Fokszám és a kézfogási lemma](./03.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#18-fokszam-es-a-kezfogasi-lemma)
  - [19. Séták, vonalak, utak, körök](./03.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#19-setak-vonalak-utak-korok)
  - [20. Összefüggőség és komponensek](./03.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#20-osszefuggoseg-es-komponensek)
  - [23. Részgráfok és feszítőfák](./03.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#23-reszgrafok-es-feszitofak)
  - [27. Fokszámsorozatok realizálása](./03.02.%20III.%20R%C3%89SZ%20-%20Fesz%C3%ADt%C5%91f%C3%A1k%20%C3%A9s%20foksz%C3%A1msorozatok.md#27-fokszamsorozatok-realizalasa) és [28. Egyszerű gráfok fokszámsorozatai](./03.02.%20III.%20R%C3%89SZ%20-%20Fesz%C3%ADt%C5%91f%C3%A1k%20%C3%A9s%20foksz%C3%A1msorozatok.md#28-egyszeru-grafok-fokszamsorozatai)
- **Követelmény:** Kézfogási lemma ($\sum d(v) = 2e$, páratlan fokú csúcsok száma páros); részgráf, feszített részgráf, feszítő részgráf; fokszámsorozatok realizálása (I. többszörös hurokélekkel, II. többszörös élekkel — bizonyítással; III. egyszerű gráffal — Erdős–Gallai / Havel–Hakimi **bizonyítás nélkül**); séták, vonalak, utak, körök és kapcsolatuk; összefüggőség, komponensek, nem összefüggő gráfok.

### 6. Euler-vonalak és Hamilton-körök

- **Kidolgozás a jegyzetben:**
  - [30. Euler-séták és Euler-körséták](./03.03.%20III.%20R%C3%89SZ%20-%20Euler-s%C3%A9t%C3%A1k%20%C3%A9s%20Hamilton-k%C3%B6r%C3%B6k.md#30-euler-setak-es-euler-korsetak)
  - [31. Hamilton-utak és Hamilton-körök](./03.03.%20III.%20R%C3%89SZ%20-%20Euler-s%C3%A9t%C3%A1k%20%C3%A9s%20Hamilton-k%C3%B6r%C3%B6k.md#31-hamilton-utak-es-hamilton-korok)
  - [32. Elégséges feltétel: a Dirac- és az Ore-tétel](./03.03.%20III.%20R%C3%89SZ%20-%20Euler-s%C3%A9t%C3%A1k%20%C3%A9s%20Hamilton-k%C3%B6r%C3%B6k.md#32-elegseges-feltetel-a-dirac-es-az-ore-tetel)
- **Követelmény:** Euler-vonal (nyílt) és Euler-körvonal (zárt) definíciója; Euler tétele az Euler-körvonal létezéséről (és a nyílt esetről) — **bizonyítással**; Hamilton-út, Hamilton-kör, szükséges feltétel ($c(G - S) \le |S|$ minden $\emptyset \neq S \subsetneq V$-re); Dirac (és Ore) tétele — **bizonyítással**.

### 7. Fák, Prüfer-kód, Cayley-tétel és feszítőfák

- **Kidolgozás a jegyzetben:**
  - [21. Fák és levelek](./03.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#21-fak-es-levelek), [22. A fák élszáma](./03.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#22-a-fak-elszama), [23. Részgráfok és feszítőfák](./03.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#23-reszgrafok-es-feszitofak), [24. A fák ekvivalens jellemzései](./03.01.%20III.%20R%C3%89SZ%20-%20Alapfogalmak%2C%20f%C3%A1k%20%C3%A9s%20fesz%C3%ADt%C5%91f%C3%A1k.md#24-a-fak-ekvivalens-jellemzesei)
  - [25. Minimális összsúlyú feszítőfa](./03.02.%20III.%20R%C3%89SZ%20-%20Fesz%C3%ADt%C5%91f%C3%A1k%20%C3%A9s%20foksz%C3%A1msorozatok.md#25-minimalis-osszsulyu-feszitofa)
  - [26. Címkézett fák: a Cayley-tétel és a Prüfer-kód](./03.02.%20III.%20R%C3%89SZ%20-%20Fesz%C3%ADt%C5%91f%C3%A1k%20%C3%A9s%20foksz%C3%A1msorozatok.md#26-cimkezett-fak-a-cayley-tetel-es-a-prufer-kod)
- **Követelmény:** Fák ekvivalens definíciói, $n$ csúcsú fának $n - 1$ éle van (és legalább két levele $n \ge 2$-re); Prüfer-kód és Cayley tétele ($n^{n-2}$ címkézett fa) — **bizonyítással**; összefüggő gráfnak van feszítőfája; optimista (Kruskal) és pesszimista algoritmus minimális költségű feszítőfára (**bizonyítás nélkül**).

### 8. Síkbarajzolható gráfok, Euler-formula és Kuratowski-tétel

- **Kidolgozás a jegyzetben:**
  - [37. Síkbarajzolható gráfok és tartományaik](./03.06.%20III.%20R%C3%89SZ%20-%20S%C3%ADkbarajzolhat%C3%B3%20gr%C3%A1fok%20%C3%A9s%20az%20Euler-formula.md#37-sikbarajzolhato-grafok-es-tartomanyaik)
  - [38. Az Euler-formula síkgráfokra](./03.06.%20III.%20R%C3%89SZ%20-%20S%C3%ADkbarajzolhat%C3%B3%20gr%C3%A1fok%20%C3%A9s%20az%20Euler-formula.md#38-az-euler-formula-sikgrafokra)
  - [39. Élszám-korlátok síkbarajzolható gráfokban](./03.06.%20III.%20R%C3%89SZ%20-%20S%C3%ADkbarajzolhat%C3%B3%20gr%C3%A1fok%20%C3%A9s%20az%20Euler-formula.md#39-elszam-korlatok-sikbarajzolhato-grafokban)
  - [40. Nem síkbarajzolható gráfok és a Kuratowski-tétel](./03.07.%20III.%20R%C3%89SZ%20-%20Kuratowski-t%C3%A9tel%2C%20fel%C3%BCletek%20%C3%A9s%20poli%C3%A9derek.md#40-nem-sikbarajzolhato-grafok-es-a-kuratowski-tetel)
  - [41. Gráfok a gömbön és a tóruszon](./03.07.%20III.%20R%C3%89SZ%20-%20Kuratowski-t%C3%A9tel%2C%20fel%C3%BCletek%20%C3%A9s%20poli%C3%A9derek.md#41-grafok-a-gombon-es-a-toruszon) és [42. Az Euler-féle poliédertétel és a szabályos testek](./03.07.%20III.%20R%C3%89SZ%20-%20Kuratowski-t%C3%A9tel%2C%20fel%C3%BCletek%20%C3%A9s%20poli%C3%A9derek.md#42-az-euler-fele-poliedertetel-es-a-szabalyos-testek)
- **Követelmény:** Euler-formula ($n - e + t = 2$, nem összefüggőre $c + 1$); $e \le 3n - 6$ (és háromszögmentesre $e \le 2n - 4$), $K_5$ és $K_{3,3}$ nem síkbarajzolható — **bizonyítással**; gömbre (sztereografikus projekció) és tóruszra rajzolás; Kuratowski tétele (**könnyű irány bizonyítással**, a másik irány bizonyítás nélkül).

### 9. Hatszíntétel, ötszíntétel, négyszíntétel és duális gráf

- **Kidolgozás a jegyzetben:**
  - [43. Tartományok színezése és a duális gráf](./03.08.%20III.%20R%C3%89SZ%20-%20Dualit%C3%A1s%2C%20s%C3%ADkgr%C3%A1fok%20sz%C3%ADnez%C3%A9se%20%C3%A9s%20F%C3%A1ry-t%C3%A9tel.md#43-tartomanyok-szinezese-es-a-dualis-graf)
  - [44. Az öt- és a hatszíntétel, a Fáry-tétel](./03.08.%20III.%20R%C3%89SZ%20-%20Dualit%C3%A1s%2C%20s%C3%ADkgr%C3%A1fok%20sz%C3%ADnez%C3%A9se%20%C3%A9s%20F%C3%A1ry-t%C3%A9tel.md#44-az-ot-es-a-hatszintetel-a-fary-tetel)
  - [45. A dualitás további kérdései](./03.08.%20III.%20R%C3%89SZ%20-%20Dualit%C3%A1s%2C%20s%C3%ADkgr%C3%A1fok%20sz%C3%ADnez%C3%A9se%20%C3%A9s%20F%C3%A1ry-t%C3%A9tel.md#45-a-dualitas-tovabbi-kerdesei)
- **Követelmény:** Síkbarajzolható gráf duálisa ($G^*$, térképszínezés $\leftrightarrow$ csúcsszínezés); minden síkgráfban van $\le 5$ fokú csúcs; hatszíntétel és ötszíntétel (**bizonyítással**, Kempe-lánccal); négyszíntétel (**bizonyítás nélkül**).

### 10. Gráfok színezése

- **Kidolgozás a jegyzetben:**
  - [33. Gráfszínezések: csúcsszínezés és kromatikus szám](./03.04.%20III.%20R%C3%89SZ%20-%20Cs%C3%BAcssz%C3%ADnez%C3%A9s%20%C3%A9s%20kromatikus%20sz%C3%A1m.md#33-grafszinezesek-csucsszinezes-es-kromatikus-szam)
  - [34. A kromatikus szám becslései: klikkszám és mohó színezés](./03.04.%20III.%20R%C3%89SZ%20-%20Cs%C3%BAcssz%C3%ADnez%C3%A9s%20%C3%A9s%20kromatikus%20sz%C3%A1m.md#34-a-kromatikus-szam-becslesei-klikkszam-es-moho-szinezes)
  - [35. Páros gráfok és a 2-színezhetőség](./03.05.%20III.%20R%C3%89SZ%20-%20P%C3%A1ros%20gr%C3%A1fok%2C%20bonyolults%C3%A1g%20%C3%A9s%20%C3%A9lsz%C3%ADnez%C3%A9s.md#35-paros-grafok-es-a-2-szinezhetoseg)
  - [36. Számítási bonyolultság és élszínezés](./03.05.%20III.%20R%C3%89SZ%20-%20P%C3%A1ros%20gr%C3%A1fok%2C%20bonyolults%C3%A1g%20%C3%A9s%20%C3%A9lsz%C3%ADnez%C3%A9s.md#36-szamitasi-bonyolultsag-es-elszinezes)
- **Követelmény:** Csúcs-, él- és tartományszínezés; páros gráfok jellemzése ($\chi(G) \le 2 \iff$ nincs páratlan kör — **bizonyítással**); kromatikus szám $\chi(G)$ és élkromatikus szám $\chi'(G)$; alsó korlátok ($\omega(G) \le \chi(G)$, $\Delta(G) \le \chi'(G)$), felső becslés mohó színezéssel ($\chi(G) \le \Delta(G) + 1$ — **bizonyítással**); Brooks és Vizing tételei (**bizonyítás nélkül**).

### 11. Párosítások

- **Kidolgozás a jegyzetben:**
  - [47. Párosítások: a Hall-, a Frobenius- és a Tutte-tétel](./03.09.%20III.%20R%C3%89SZ%20-%20Gr%C3%A1fparam%C3%A9terek%20%C3%A9s%20p%C3%A1ros%C3%ADt%C3%A1sok.md#47-parositasok-a-hall-a-frobenius-es-a-tutte-tetel)
  - [48. A deficites Hall-tétel és a Kőnig-tétel](./03.10.%20III.%20R%C3%89SZ%20-%20Deficites%20Hall-t%C3%A9tel%2C%20K%C5%91nig-t%C3%A9tel%20%C3%A9s%20stabil%20p%C3%A1ros%C3%ADt%C3%A1sok.md#48-a-deficites-hall-tetel-es-a-konig-tetel)
  - [49. Stabil párosítások](./03.10.%20III.%20R%C3%89SZ%20-%20Deficites%20Hall-t%C3%A9tel%2C%20K%C5%91nig-t%C3%A9tel%20%C3%A9s%20stabil%20p%C3%A1ros%C3%ADt%C3%A1sok.md#49-stabil-parositasok)
- **Követelmény:** Teljes és részleges párosítás tetszőleges gráfban; páros gráf; Frobenius-tétel; Kőnig tétele $r$-reguláris páros gráfokról (és kapcsolata az élkromatikus számmal: $\chi'(G) = \Delta(G)$ páros gráfokban); Hall-feltétel és Hall-tétel — **bizonyítással**; javító utak, majdnem javító utak (= a jegyzetben *javító út kezdemények*), maximális párosítást kereső algoritmus; Tutte-tétel (**triviális irány bizonyítással, nemtriviális irány bizonyítás nélkül**); deficites Hall-tétel; stabil párosítások (Gale–Shapley-algoritmus).

### 12. Gráfparaméterek

- **Kidolgozás a jegyzetben:**
  - [46. Gráfparaméterek: független és lefogó halmazok](./03.09.%20III.%20R%C3%89SZ%20-%20Gr%C3%A1fparam%C3%A9terek%20%C3%A9s%20p%C3%A1ros%C3%ADt%C3%A1sok.md#46-grafparameterek-fuggetlen-es-lefogo-halmazok)
  - [Kőnig tétele: $\nu = \tau$ páros gráfokban](./03.10.%20III.%20R%C3%89SZ%20-%20Deficites%20Hall-t%C3%A9tel%2C%20K%C5%91nig-t%C3%A9tel%20%C3%A9s%20stabil%20p%C3%A1ros%C3%ADt%C3%A1sok.md#konig-tetele-paros-grafokban)
- **Követelmény:** Független ponthalmaz, éleket lefogó ponthalmaz (egymás komplementerei!), független élhalmaz (párosítás), pontokat lefedő élhalmaz (pontosan akkor létezik, ha nincs izolált csúcs); $\alpha, \tau, \nu, \rho$ definíciója és a köztük fennálló egyenlőtlenségek ($\nu \le \tau$, $\alpha \le \rho$); Gallai két tétele ($\alpha + \tau = n$, ill. izolált csúcs nélkül $\nu + \rho = n$) — **bizonyítással**; Kőnig tétele ($\nu = \tau$, és izolált csúcs nélkül $\alpha = \rho$ páros gráfokban) — **bizonyítással**.

### 13. Többszörös összefüggőség

- **Kidolgozás a jegyzetben:**
  - [50. Menger tételei](./04.01.%20IV.%20R%C3%89SZ%20-%20T%C3%B6bbsz%C3%B6r%C3%B6s%20%C3%B6sszef%C3%BCgg%C5%91s%C3%A9g%20%C3%A9s%20Menger%20t%C3%A9telei.md#50-menger-tetelei)
  - [51. Többszörös összefüggőség](./04.01.%20IV.%20R%C3%89SZ%20-%20T%C3%B6bbsz%C3%B6r%C3%B6s%20%C3%B6sszef%C3%BCgg%C5%91s%C3%A9g%20%C3%A9s%20Menger%20t%C3%A9telei.md#51-tobbszoros-osszefuggoseg)
- **Követelmény:** Menger tétele két pont közötti éldiszjunkt, illetve belső pontjaikban diszjunkt utak maximális számáról (**bizonyítás nélkül**, pontos fogalmak és kimondás!); $k$-szoros csúcs- és élösszefüggőség vs. $\kappa(G)$ és $\kappa'(G)$ definíciója (mi a különbség: $K_n$ és az „legalább $k$” vs. „pontosan $\kappa$”); $\kappa(G) \le \kappa'(G) \le \delta(G)$; útjellemzés (Whitney-tétel Mengerből); kétszeres összefüggőség és bármely két ponton / élen átmenő kör létezése.

### 14. Lineáris rekurziók

- **Kidolgozás a jegyzetben:**
  - [10. A Fibonacci-sorozat](./02.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#10-a-fibonacci-sorozat)
  - [11. Lineáris rekurziók: a mértani sorozat ötlete](./02.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#11-linearis-rekurziok-a-mertani-sorozat-otlete)
  - [12. Az általános másodrendű lineáris rekurzió](./02.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#12-az-altalanos-masodrendu-linearis-rekurzio)
  - [13. A lépcsőmászás feladata](./02.01.%20II.%20R%C3%89SZ%20-%20Keres%C3%A9s%20%C3%A9s%20line%C3%A1ris%20rekurzi%C3%B3k.md#13-a-lepcsomaszas-feladata)
- **Követelmény:** Fibonacci-számok (rekurzió, Binet-féle explicit képlet, azonosságok); állandó együtthatós lineáris rekurziók megoldása mértani sorozatok lineáris kombinációjaként, karakterisztikus egyenlet, többszörös gyökök ($n q^n$, $n^2 q^n$, …); ötletek a rekurzió felállítására (első/utolsó lépés szerinti esetszétválasztás).

### 15. Catalan-számok

- **Kidolgozás a jegyzetben:**
  - [14. Rácsutak és a tükrözési elv](./02.02.%20II.%20R%C3%89SZ%20-%20R%C3%A1csutak%20%C3%A9s%20a%20Catalan-sz%C3%A1mok.md#14-racsutak-es-a-tukrozesi-elv)
  - [15. A Catalan-számok](./02.02.%20II.%20R%C3%89SZ%20-%20R%C3%A1csutak%20%C3%A9s%20a%20Catalan-sz%C3%A1mok.md#15-a-catalan-szamok)
  - [16. A Catalan-számok rekurziója és alkalmazásai](./02.03.%20II.%20R%C3%89SZ%20-%20A%20Catalan-sz%C3%A1mok%20alkalmaz%C3%A1sai%20%C3%A9s%20%C3%B6sszefoglal%C3%A1s.md#16-a-catalan-szamok-rekurzioja-es-alkalmazasai)
- **Követelmény:** Tükrözési elv, „Sor a pénztárnál” kétféle grafikus szemléltetése (rácsút / ferde út), $+1/{-}1$ sorozatok; explicit képlet $C_n = \frac{1}{n+1}\binom{2n}{n}$ levezetése; rekurzió $C_{n+1} = \sum_{k=0}^n C_k C_{n-k}$; nevezetes feladatok (konvex $(n+2)$-szög háromszögelése, helyes zárójelezések, teljes bináris fák, nem metsző húrok — legalább egy példán a rekurzió felírásának bizonyítása).

### 16. Ramsey-tételkör

- **Kidolgozás a jegyzetben:**
  - [52. Ramsey tétele](./04.02.%20IV.%20R%C3%89SZ%20-%20Ramsey-t%C3%A9telek.md#52-ramsey-tetele)
  - [53. Többszínű Ramsey-tételek és a Schur-tétel](./04.02.%20IV.%20R%C3%89SZ%20-%20Ramsey-t%C3%A9telek.md#53-tobbszinu-ramsey-tetelek-es-a-schur-tetel)
- **Követelmény:** Ramsey tétele (teljes/üres részgráf és 2-élszínezés alakban); $R(k, \ell)$ definíciója; $R(3, 3) = 6$; $R(k, \ell) \le R(k - 1, \ell) + R(k, \ell - 1)$ és a $\binom{k+\ell-2}{k-1}$ felső becslés — **bizonyítással**; konkrét színezés mint alsó becslés (pl. $R(3, 4) = 9$, $R(4, 4) = 18$); többszínű Ramsey-tételek ($R(3, 3, 3) \le 17$, $R(3, \dots, 3)$ becslés, színösszevonás); Schur tétele ($x + y = z$ egyszínű megoldása) — **bizonyítással**.

### 17. Turán-tételkör

- **Kidolgozás a jegyzetben:**
  - [54. Extremális kérdések: a Mantel-tétel](./04.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#54-extremalis-kerdesek-a-mantel-tetel)
  - [55. Turán tétele](./04.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#55-turan-tetele)
- **Követelmény:** Mantel tétele ($e \le \lfloor n^2/4 \rfloor$) és az egyenlőség esete ($K_{\lfloor n/2\rfloor, \lceil n/2\rceil}$) — **bizonyítással**; felső becslés $C_4$-mentes gráfok élszámára; (teljes) $r$-osztályú gráf és a $T(n, r)$ Turán-gráf definíciója; az $r$-osztályú gráfok között $T(n, r)$ élszáma a legnagyobb; Turán tétele kizárt $K_{r+1}$ részgráfra (**bizonyítás nélkül**, bár a jegyzetben a bizonyítás is megtalálható).

### 18. Halmazrendszerek és lineáris algebrai módszer

- **Kidolgozás a jegyzetben:**
  - [56. Halmazrendszerek: a Sperner-tétel és az LYM-egyenlőtlenség](./04.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#56-halmazrendszerek-a-sperner-tetel-es-az-lym-egyenlotlenseg)
  - [57. A Sperner-tétel második bizonyítása: láncok és párosítások](./04.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#57-a-sperner-tetel-masodik-bizonyitasa-lancok-es-parositasok)
  - [58. Metsző halmazrendszerek: az Erdős–Ko–Rado-tétel](./04.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#58-metszo-halmazrendszerek-az-erdos-ko-rado-tetel)
  - [60. Lineáris algebrai bizonyítások](./04.03.%20IV.%20R%C3%89SZ%20-%20Extrem%C3%A1lis%20gr%C3%A1felm%C3%A9let%20%C3%A9s%20halmazrendszerek.md#60-linearis-algebrai-bizonyitasok)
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

# Algebra és számelmélet – 2. ZH (2025 intenzív) – megoldások

### Bsc Algebra és Számelmélet gyakorlat (intenzív) · Második zárthelyi dolgozat (2025. december 5.)

Alapfogalmak és tételek a feladatsorhoz:

- **Viète-formulák és szimmetrikus kifejezések:** Az $x^3 + bx^2 + px + q$ polinom gyökeire $\alpha_1 + \alpha_2 + \alpha_3 = -b$, továbbá minden gyök kielégíti az $\alpha_i^3 = -b\alpha_i^2 - p\alpha_i - q$ összefüggést.
- **Irreducibilitás $\mathbb{Q}$ fölött és Gauss-lemma:** Egy egész együtthatós főpolinom pontosan akkor irreducibilis $\mathbb{Q}[x]$-ben, ha nem bontható fel két alacsonyabb fokú egész együtthatós polinom szorzatára $\mathbb{Z}[x]$-ben.
- **Kínai maradéktétel (CRT) és Euler–Fermat-tétel:** Tízes számrendszerbeli utolsó három számjegy a modulo $1000 = 8 \cdot 125$ maradék; ha $\lnko(a, m) = 1$, akkor $a^{\varphi(m)} \equiv 1 \pmod m$.
- **Centralizátor az $S_n$ csoportban és primitív gyökök:** Két permutáció felcserélhetősége a konjugálási szabállyal ($\pi(ab)\pi^{-1} = (\pi(a)\pi(b))$) vizsgálható; $c$ pontosan akkor primitív gyök modulo $p$, ha $\operatorname{ord}_p(c) = p - 1$.
- **Számelméleti függvények:** Az osztók számát adó $d(n) = \prod p_i^{\alpha_i} \mapsto \prod (\alpha_i + 1)$ függvény multiplikatív.
- **Determinánsok és körosztási polinomok:** Bidiagonális + utolsó soros (Frobenius-kísérő) determináns kifejtése indukcióval vagy oszlopműveletekkel; $\Phi_n(x) = \prod_{(k,n)=1} (x - \zeta_n^k)$.

---

## 1. feladat

**(5+5 pont)**

a) Legyenek az $x^3 + px + q$ polinom gyökei $\alpha_1, \alpha_2, \alpha_3$. Számítsuk ki az $\alpha_1^3 + \alpha_2^3 + \alpha_3^3$ összeget.

b) Legyen $p$ és $q$ két különböző prímszám. Igazoljuk, hogy az $x^4 + x^3 + p^2 q^2$ polinom irreducibilis $\mathbb{Q}$ fölött.

**Megoldás.**

**a) A gyökök köbeinek összege:**
$$\mathbf{\alpha_1^3 + \alpha_2^3 + \alpha_3^3 = -3q}.$$

*Levezetés (1. módszer — a gyöktulajdonság közvetlen felhasználásával):*
1. A Viète-formulák szerint az $x^3 + 0\cdot x^2 + px + q$ polinom gyökeinek összege (az $x^2$-es együttható ellentettje):
   $$\alpha_1 + \alpha_2 + \alpha_3 = 0.$$
2. Mivel $\alpha_1, \alpha_2, \alpha_3$ gyökei a polinomnak, mindegyikükre ($i \in \{1, 2, 3\}$) fennáll:
   $$\alpha_i^3 + p\alpha_i + q = 0 \implies \alpha_i^3 = -p\alpha_i - q.$$
3. Adjuk össze ezt a három egyenletet $i = 1, 2, 3$-ra:
   $$\alpha_1^3 + \alpha_2^3 + \alpha_3^3 = -p(\alpha_1 + \alpha_2 + \alpha_3) - 3q = -p \cdot 0 - 3q = -3q.$$

*(2. módszer — algebrai azonossággal):*
Ismeretes az
$$\alpha_1^3 + \alpha_2^3 + \alpha_3^3 - 3\alpha_1\alpha_2\alpha_3 = (\alpha_1 + \alpha_2 + \alpha_3)\bigl(\alpha_1^2 + \alpha_2^2 + \alpha_3^2 - \alpha_1\alpha_2 - \alpha_2\alpha_3 - \alpha_3\alpha_1\bigr)$$
azonosság. Mivel Viète-formulákból $\alpha_1 + \alpha_2 + \alpha_3 = 0$ és $\alpha_1\alpha_2\alpha_3 = -q$, azonnal adódik:
$$\alpha_1^3 + \alpha_2^3 + \alpha_3^3 = 3\alpha_1\alpha_2\alpha_3 = -3q.$$

---

**b) A $f(x) = x^4 + x^3 + p^2 q^2$ polinom irreducibilis $\mathbb{Q}$ fölött.**

*Bizonyítás:*
Mivel $f(x) \in \mathbb{Z}[x]$ főpolinom (főegyütthatója $1$), a **Gauss-lemma** alapján $f$ pontosan akkor irreducibilis $\mathbb{Q}$ fölött, ha nem bontható fel két alacsonyabb (azaz legalább első-) fokú egész együtthatós polinom szorzatára $\mathbb{Z}[x]$-ben. Ha létezne nemtriviális felbontása $\mathbb{Z}[x]$-ben, akkor a fokszámok összege $4$ lévén az alábbi két eset valamelyikének kellene teljesülnie:

1. **1. eset: elsőfokú $\times$ harmadfokú felbontás (racionális / egész gyök létezése).**
   Ha $f$-nek lenne elsőfokú tényezője $\mathbb{Z}[x]$-ben, akkor lenne egész (racionális) gyöke is. Vizsgáljuk azonban $f(x)$ értékét az egész számokon (sőt minden valós $x$-en):
   - Ha $x \ge 0$, akkor $x^4 + x^3 \ge 0$, így $f(x) \ge p^2 q^2 > 0$.
   - Ha $x \le -1$ egész, akkor $x^4 + x^3 = x^3(x + 1) \ge 0$ (mivel $x^3 < 0$ és $x + 1 \le 0$), így ismét $f(x) \ge p^2 q^2 > 0$.
   *(Még a $(-1, 0)$ nyílt intervallumon is $|x^3| < 1 < p^2 q^2$, így $f(x) > 0$ minden $x \in \mathbb{R}$-re!)*
   Tehát $f$-nek nincs valós (így egész vagy racionális) gyöke, vagyis nincs elsőfokú tényezője.

2. **2. eset: másodfokú $\times$ másodfokú felbontás.**
   Tegyük fel indirekt, hogy léteznek $a, b, c, d \in \mathbb{Z}$ egészek, amelyekre:
   $$x^4 + x^3 + p^2 q^2 = (x^2 + ax + b)(x^2 + cx + d).$$
   *(A két főegyüttható választása $(1, 1)$-re szorítkozhat, hiszen $-1$-szeresüket véve is ugyanazt a szorzatot kapjuk.)*
   Fejtsük ki a jobb oldalt és hasonlítsuk össze az együtthatókat:
   $$\begin{aligned}
   x^3: &\quad a + c = 1, \\
   x^2: &\quad ac + b + d = 0, \\
   x^1: &\quad ad + bc = 0, \\
   x^0: &\quad bd = p^2 q^2.
   \end{aligned}$$
   Elemezzük a rendszert:
   - Mivel $bd = p^2 q^2 \neq 0$, egyik $b, d$ sem lehet $0$. Ebből következik, hogy $a \neq 0$ és $c \neq 0$ is (ha pl. $a = 0$ volna, akkor $a + c = 1$ miatt $c = 1$, és $ad + bc = 0$-ból $b = 0$ adódna, ami ellentmondás).
   - Az $a + c = 1$ egyenletből $\lnko(a, c) = 1$.
   - Az $ad = -bc$ egyenlőségben $a \mid bc$ és $\lnko(a, c) = 1$, ezért $a \mid b$. Létezik tehát olyan $k \in \mathbb{Z} \setminus \{0\}$ egész szám, amelyre:
     $$b = ka.$$
     Ezt $ad = -bc$-be írva $ad = -kac$, amiből ($a \neq 0$-val egyszerűsítve):
     $$d = -kc.$$
   - Helyettesítsük be $b = ka$-t és $d = -kc$-t a maradék két egyenletbe:
     - $ac + ka - kc = 0 \implies ac = k(c - a)$,
     - $bd = (ka)(-kc) = -k^2 ac = p^2 q^2$.
   - Az első összefüggést a másodikba írva:
     $$k^3 (a - c) = p^2 q^2.$$
     Ez azt jelenti, hogy $k^3 \mid p^2 q^2$. Mivel azonban $p$ és $q$ különböző prímszámok, a $p^2 q^2$ szám prímtényezős felbontásában minden prím kitevője $2$ (nem osztható egyik prím köbével sem), így egyetlen köbszám osztója a $\pm 1$:
     $$k \in \{1, -1\}.$$
   - Ekkor $k^2 = 1$, így $-k^2 ac = p^2 q^2$ miatt $ac = -p^2 q^2 < 0$, továbbá $ac = k(c - a)$ miatt:
     $$|a - c| = |ac| = p^2 q^2.$$
   - Mivel $a + c = 1$ és $ac < 0$, az $a$ és $c$ számok ellentétes előjelűek. Jelölje $m = \max(a, c)$ a pozitívabb tagot; ekkor $m \ge 2$ egész, a másik tag pedig $1 - m \le -1$. Ezzel:
     $$|a - c| = m - (1 - m) = 2m - 1, \qquad |ac| = m(m - 1).$$
     Az $|a - c| = |ac|$ egyenlőség tehát az
     $$m(m - 1) = 2m - 1 \iff m^2 - 3m + 1 = 0$$
     egyenletre vezet. Ennek diszkriminánsa $\Delta = 3^2 - 4 \cdot 1 \cdot 1 = 5$, ami nem négyzetszám, így az egyenletnek nincs egész megoldása (sőt $m(m-1) = p^2 q^2 \ge 2^2 \cdot 3^2 = 36$ miatt $m \ge 7$, ahonnan $m^2 - 3m + 1 > 0$). Ellentmondás!

Mivel sem elsőfokú $\times$ harmadfokú, sem másodfokú $\times$ másodfokú felbontás nem létezik $\mathbb{Z}[x]$-ben, a $x^4 + x^3 + p^2 q^2$ polinom irreducibilis $\mathbb{Q}$ fölött. $\blacksquare$

::: elmelet
**Elméleti háttér — Newton–Girard és az irreducibilitás bizonyítása.**
- Szimmetrikus hatványösszegek ($\sum \alpha_i^k$) kiszámításakor a gyöktulajdonság ($\alpha_i^3 = -p\alpha_i - q$) azonnali fokcsökkentést ad, elkerülve a hosszadalmas kifejtést.
- Ha egy polinomnak nincs gyöke (pl. $f(x) > 0$ minden $x \in \mathbb{R}$-re), negyedfokú esetben már csak a két másodfokú tényezőre való szorzattá alakítást kell kizárni. Az együtthatók összehasonlítása után a prímtényezős oszthatóság ($k^3 \mid p^2 q^2$) és a paritás/nagyságrendi becslés szokott gyors ellentmondásra vezetni.
:::

---

## 2. feladat

Határozzuk meg $614^{4302}$ utolsó három számjegyét (tízes számrendszerben).

**Megoldás.**

**Az utolsó három számjegy: $\mathbf{496}$.**

*Levezetés:*
Egy pozitív egész szám utolsó három számjegye a tízes számrendszerben a $1000$-rel való osztási maradékával egyezik meg. Mivel $1000 = 8 \cdot 125$ és $\lnko(8, 125) = 1$, a kínai maradéktételt alkalmazzuk: meghatározzuk a hatvány maradékát modulo $8$ és modulo $125$.

1. **Modulo $8$:**
   Mivel $614$ páros ($2 \mid 614$) és a kitevő $4302 \ge 3$, a hatvány biztosan osztható $2^3 = 8$-cal:
   $$614^{4302} = (2 \cdot 307)^{4302} = 2^{4302} \cdot 307^{4302} \equiv 0 \pmod 8.$$

2. **Modulo $125$:**
   Redukáljuk az alapot modulo $125$: mivel $5 \cdot 125 = 625$, ezért
   $$614 = 625 - 11 \equiv -11 \pmod{125}.$$
   Mivel $5 \nmid 614$, teljesül $\lnko(614, 125) = 1$, így alkalmazható az Euler–Fermat-tétel:
   $$\varphi(125) = 125 \left(1 - \frac{1}{5}\right) = 100 \implies (-11)^{100} \equiv 1 \pmod{125}.$$
   A kitevőt modulo $100$ redukálva ($4302 = 43 \cdot 100 + 2 \equiv 2 \pmod{100}$):
   $$614^{4302} \equiv (-11)^{4302} \equiv \bigl((-11)^{100}\bigr)^{43} \cdot (-11)^2 \equiv 1^{43} \cdot 121 = 121 \pmod{125}.$$

3. **Egyesítés a kínai maradéktétellel modulo $1000$:**
   Olyan $X \in \{0, 1, \dots, 999\}$ számot keresünk, amelyre:
   $$\begin{cases} X \equiv 0 \pmod 8, \\ X \equiv 121 \pmod{125}. \end{cases}$$
   A második kongruenciából $X = 121 + 125k$ valamely $k \in \{0, 1, \dots, 7\}$ egészre. Írjuk be ezt az első kongruenciába:
   $$121 + 125k \equiv 0 \pmod 8.$$
   Mivel $121 = 15 \cdot 8 + 1 \equiv 1 \pmod 8$ és $125 = 15 \cdot 8 + 5 \equiv 5 \pmod 8$:
   $$1 + 5k \equiv 0 \pmod 8 \iff 5k \equiv -1 \equiv 7 \pmod 8.$$
   Szorozzuk meg mindkét oldalt $5$-tel (hiszen $5 \cdot 5 = 25 \equiv 1 \pmod 8$):
   $$k \equiv 35 \equiv 3 \pmod 8.$$
   Így $k = 3$, tehát:
   $$X = 121 + 3 \cdot 125 = 121 + 375 = 496.$$

*Ellenőrzés:* $496 = 8 \cdot 62 \equiv 0 \pmod 8$, és $496 - 121 = 375 = 3 \cdot 125 \implies 496 \equiv 121 \pmod{125}$. ✓

Tehát $614^{4302} \equiv 496 \pmod{1000}$, vagyis az utolsó három számjegy **496**.

::: elmelet
**Elméleti háttér — nagy hatványok maradéka összetett modulusnál.**
Ha a modulus és az alap nem relatív prímek (itt $\lnko(614, 1000) = 2 \neq 1$), az Euler–Fermat-tétel közvetlenül nem alkalmazható modulo $1000$. A modulust prímhatványokra bontva ($1000 = 8 \cdot 125$) azonban:
- a $2$-hatvány modulusnál a páros alap magas hatványa egyszerűen $0$-vá válik;
- az $5$-hatvány modulusnál pedig $\lnko(614, 125) = 1$, így az Euler–Fermat-tétel és a $\varphi(5^3) = 100$-as redukció gond nélkül működik.
:::

---

## 3. feladat

**(5+5 pont)**

a) Hány olyan eleme van az $S_{100}$ permutációcsoportnak, ami felcserélhető az $(12)$ permutációval?

b) Tegyük fel, hogy $c^{16} \not\equiv \pm 1 \pmod{97}$ és $c^{24} \not\equiv \pm 1 \pmod{97}$, de $c \not\equiv 0 \pmod{97}$. Lássuk be, hogy $c$ primitív gyök modulo $97$.

**Megoldás.**

**a) A $(12)$ permutációval felcserélhető elemek száma az $S_{100}$ csoportban:**
$$\mathbf{2 \cdot 98!}.$$

*Levezetés:*
Legyen $\tau = (12) \in S_{100}$. Egy $\pi \in S_{100}$ permutáció pontosan akkor cserélhető fel $\tau$-val, ha
$$\pi \tau = \tau \pi \iff \pi \tau \pi^{-1} = \tau.$$
A permutációcsoportokban érvényes konjugálási szabály szerint tetszőleges $\pi \in S_{100}$-ra:
$$\pi (1\;2) \pi^{-1} = (\pi(1)\; \pi(2)).$$
*(Valóban: $\pi\tau\pi^{-1}$ a $\pi(1)$-et $\pi(\tau(1)) = \pi(2)$-be, a $\pi(2)$-t $\pi(\tau(2)) = \pi(1)$-be viszi, míg minden más $y \notin \{\pi(1), \pi(2)\}$ elemet helyben hagy, hiszen $\pi^{-1}(y) \notin \{1, 2\}$.)*

Ez a transzpozíció pontosan akkor egyezik meg az $(1\;2)$ transzpozícióval, ha a $\{\pi(1), \pi(2)\}$ kételemű halmaz megegyezik az $\{1, 2\}$ halmazzal. Így $\pi$ értékeire $1$-en és $2$-n pontosan két lehetőség van:
1. $\pi(1) = 1$ és $\pi(2) = 2$, vagy
2. $\pi(1) = 2$ és $\pi(2) = 1$.

Mindkét esetben a maradék $\{3, 4, \dots, 100\}$ elemekből álló $98$-elemű halmaz elemeit $\pi$ tetszőlegesen képezheti le önmagára, ami $98!$ lehetőség. *(Vagyis a centralizátor pontosan az $\langle (12) \rangle \times \operatorname{Sym}(\{3, \dots, 100\})$ részcsoport.)*

Összesen tehát $2 \cdot 98!$ ilyen permutáció létezik.

*(Megjegyzés a pálya-stabilizátor tétellel: $S_{100}$ konjugálással hat a transzpozíciókon; a $(12)$ pályája az összes $\binom{100}{2}$ darab transzpozíció, így a centralizátor mérete $\frac{|S_{100}|}{\binom{100}{2}} = \frac{100!}{100 \cdot 99 / 2} = 2 \cdot 98!$.)*

---

**b) $c$ primitív gyök modulo $97$.**

*Bizonyítás:*
1. Először állapítsuk meg, hogy $97$ prímszám (mivel $\sqrt{97} < 10$, elég a $2, 3, 5, 7$ prímekkel ellenőrizni: egyik sem osztja $97$-et).
2. Mivel $c \not\equiv 0 \pmod{97}$, a kis Fermat-tétel értelmében:
   $$c^{96} \equiv 1 \pmod{97}.$$
3. Jelölje $k = \operatorname{ord}_{97}(c)$ a $c$ elem multiplikatív rendjét modulo $97$ (a legkisebb pozitív egész, amelyre $c^k \equiv 1 \pmod{97}$). Ismeretes, hogy $c^m \equiv 1 \pmod{97} \iff k \mid m$, így különösen:
   $$k \mid 96.$$
   $c$ pontosan akkor primitív gyök modulo $97$, ha $k = 96$.
4. Bontsuk prímtényezőkre $96$-ot:
   $$96 = 32 \cdot 3 = 2^5 \cdot 3.$$
   Ha $k < 96$ egy valódi osztója lenne $96$-nak, akkor $k$-ban vagy a $2$-es prím kitevője lenne legfeljebb $4$ (ekkor $k \mid 2^4 \cdot 3 = 48$), vagy a $3$-as prím kitevője lenne $0$ (ekkor $k \mid 2^5 = 32$). Más szóval $96$ minden valódi osztója osztója a $32$-nek vagy a $48$-nak.
5. Ellenőrizzük, hogy $k$ osztja-e $32$-t vagy $48$-at:
   - Tegyük fel, hogy $c^{32} \equiv 1 \pmod{97}$. Ekkor $(c^{16})^2 \equiv 1 \pmod{97}$, vagyis $c^{16}$ gyöke az $x^2 - 1 \equiv (x - 1)(x + 1) \equiv 0 \pmod{97}$ kongruenciának. Mivel $97$ **prímszám**, a szorzat pontosan akkor osztható $97$-tel, ha valamelyik tényezője osztható $97$-tel, azaz $x \equiv \pm 1 \pmod{97}$. A feltétel szerint azonban $c^{16} \not\equiv \pm 1 \pmod{97}$, így $c^{32} \not\equiv 1 \pmod{97}$, tehát:
     $$k \nmid 32.$$
   - Hasonlóan, ha $c^{48} \equiv 1 \pmod{97}$ lenne, akkor $(c^{24})^2 \equiv 1 \pmod{97}$, amiből a $97$ prímszámsága miatt $c^{24} \equiv \pm 1 \pmod{97}$ következne, ellentmondva a feltételnek. Tehát $c^{48} \not\equiv 1 \pmod{97}$, azaz:
     $$k \nmid 48.$$

Mivel $k \mid 96$, de $k \nmid 32$ és $k \nmid 48$, $k$ nem lehet $96$-nak valódi osztója, így szükségszerűen $k = 96$. Következésképpen $c$ primitív gyök modulo $97$. $\blacksquare$

::: elmelet
**Elméleti háttér — primitív gyökök rendkritériuma.**
Egy $p$ prímszám esetén a $c \not\equiv 0 \pmod p$ maradékosztály pontosan akkor primitív gyök modulo $p$, ha minden $q \mid (p - 1)$ prímosztóra teljesül, hogy $c^{(p-1)/q} \not\equiv 1 \pmod p$. Itt $p - 1 = 96$ prímosztói a $2$ és a $3$, így pontosan a $c^{48} \not\equiv 1$ és $c^{32} \not\equiv 1 \pmod{97}$ feltételeket kell igazolni — amit a $c^{24}, c^{16} \not\equiv \pm 1$ kikötés garantál.
:::

---

## 4. feladat

Hány háromjegyű $n$ pozitív egészre teljesül, hogy $3d(3n) = 4d(n)$? Itt $d$ az osztók számát jelöli.

**Megoldás.**

**A feltételt teljesítő háromjegyű pozitív egészek száma: $\mathbf{66}$.**

*Levezetés:*
1. **A $3$-as prímhatvány leválasztása:**
   Írjuk fel tetszőleges $n \ge 1$ pozitív egészet
   $$n = 3^k \cdot m$$
   alakban, ahol $k \ge 0$ egész szám, $m \ge 1$ pedig nem osztható $3$-mal ($\lnko(3, m) = 1$).
2. **A multiplikativitás alkalmazása:**
   Mivel az osztók számát megadó $d$ számelméleti függvény multiplikatív, és $\lnko(3^k, m) = \lnko(3^{k+1}, m) = 1$:
   $$d(n) = d(3^k)\, d(m) = (k + 1)\, d(m),$$
   $$d(3n) = d(3^{k+1} m) = d(3^{k+1})\, d(m) = (k + 2)\, d(m).$$
3. **A $k$ kitevő meghatározása:**
   Helyettesítsük be ezeket a $3 d(3n) = 4 d(n)$ egyenletbe:
   $$3(k + 2)\, d(m) = 4(k + 1)\, d(m).$$
   Mivel $m \ge 1$, biztosan $d(m) \ge 1 > 0$, ezért oszthatunk $d(m)$-mel:
   $$3k + 6 = 4k + 4 \iff k = 2.$$
   Az egyenlet tehát pontosan akkor teljesül, ha $n$ pontosan a $3^2 = 9$-cel osztható, de $27$-tel nem, vagyis:
   $$n = 9m, \qquad \text{ahol } m \in \mathbb{N}^+ \text{ és } 3 \nmid m.$$
4. **A háromjegyű megoldások összeszámlálása:**
   $n = 9m$ pontosan akkor háromjegyű, ha $100 \le 9m \le 999$:
   $$\frac{100}{9} \le m \le 111 \iff 12 \le m \le 111$$
   *(mivel $9 \cdot 11 = 99 < 100$ és $9 \cdot 12 = 108 \ge 100$, illetve $9 \cdot 111 = 999$)*.
   - A $[12, 111]$ intervallumban összesen $111 - 12 + 1 = 100$ egész szám található.
   - Ezek közül azok a számok oszthatók $3$-mal, amelyek $12 = 3 \cdot 4$-től $111 = 3 \cdot 37$-ig eső $3$-as többszörösök; ezek száma:
     $$37 - 4 + 1 = 34.$$
   - A fennmaradó ($3$-mal nem osztható) $m$ értékek száma így:
     $$100 - 34 = 66.$$

Tehát pontosan **$66$** olyan háromjegyű $n$ pozitív egész létezik, amelyre $3d(3n) = 4d(n)$.

*(Ellenőrzés: pl. $m = 12$ kiesik, $m = 13 \implies n = 117 = 3^2 \cdot 13$, ahol $d(117) = 3 \cdot 2 = 6$, $d(351) = 4 \cdot 2 = 8$, és $3 \cdot 8 = 24 = 4 \cdot 6$ ✓.)*

::: elmelet
**Elméleti háttér — a $d(n)$ osztószám-függvény és a prímhatvány-leválasztás.**
Ha egy összefüggésben $d(cn)$ és $d(n)$ aránya szerepel (itt $c = 3$), érdemes leválasztani az $n$-ben szereplő $c$-vel közös prímtényezőket. A multiplikativitás ($d(ab) = d(a)d(b)$, ha $\lnko(a, b) = 1$) miatt az $m$ relatív prím részhez tartozó $d(m)$ tényező mindkét oldalon azonos, így kiejthető, és a feltétel kizárólag a leválasztott prím kitevőjére ad egyenletet.
:::

---

## 5. feladat

Számítsuk ki az alábbi determinánst:
$$\begin{vmatrix}
x & -1 & 0 & \cdots & 0 \\
0 & x & -1 & \ddots & \vdots \\
\vdots & \ddots & \ddots & \ddots & 0 \\
0 & \cdots & 0 & x & -1 \\
a_n & a_{n-1} & \cdots & a_2 & x + a_1
\end{vmatrix}.$$

**Megoldás.**

**A determináns értéke ($n \times n$-es mátrix esetén):**
$$\mathbf{D_n = x^n + a_1 x^{n-1} + a_2 x^{n-2} + \dots + a_{n-1} x + a_n}.$$

*Levezetés (1. módszer — az első oszlop szerinti kifejtés és teljes indukció $n$-re):*
Jelölje $D_n(a_1, \dots, a_n)$ a feladatbeli $n \times n$-es determinánst (a mátrix mérete $n \times n$, hiszen az utolsó sorban az $a_n, a_{n-1}, \dots, a_2, x + a_1$ elemek száma $n$).

1. **Alapesetek:**
   - $n = 1$ esetén: $D_1 = |x + a_1| = x + a_1$.
   - $n = 2$ esetén:
     $$D_2 = \begin{vmatrix} x & -1 \\ a_2 & x + a_1 \end{vmatrix} = x(x + a_1) - (-1)a_2 = x^2 + a_1 x + a_2.$$
     Mindkettő megegyezik a kívánt képlettel.

2. **Indukciós lépés ($n \ge 2$):**
   Tegyük fel, hogy minden $(n - 1) \times (n - 1)$-es ilyen alakú determinánsra teljesül az állítás:
   $$D_{n-1}(a_1, \dots, a_{n-1}) = x^{n-1} + a_1 x^{n-2} + \dots + a_{n-2} x + a_{n-1}.$$
   Fejtsük ki $D_n$-t az **első oszlop** szerint! Az első oszlopban kizárólag két nem nulla elem van: az $(1, 1)$-helyen álló $x$, és az $(n, 1)$-helyen álló $a_n$.
   - Az $(1, 1)$-elemhez tartozó előjeles aldetermináns:
     $$(-1)^{1+1} \cdot x \cdot D_{n-1}(a_1, \dots, a_{n-1}) = x \cdot (x^{n-1} + a_1 x^{n-2} + \dots + a_{n-1}),$$
     hiszen az $1$. sor és az $1$. oszlop elhagyásával pontosan az $(n-1) \times (n-1)$-es, $a_1, \dots, a_{n-1}$ paraméterű azonos szerkezetű determinánst kapjuk.
   - Az $(n, 1)$-elemhez tartozó előjeles aldetermináns (az $n$. sor és az $1$. oszlop elhagyásával):
     $$(-1)^{n+1} \cdot a_n \cdot \begin{vmatrix}
     -1 & 0 & \cdots & 0 \\
     x & -1 & \ddots & \vdots \\
     0 & x & \ddots & 0 \\
     \vdots & \ddots & \ddots & -1
     \end{vmatrix}_{(n-1)\times(n-1)}.$$
     A kapott $(n - 1) \times (n - 1)$-es mátrix **alsó háromszögmátrix**, amelynek főátlóján csupa $-1$ áll, így a determinánsa $(-1)^{n-1}$. Ezzel a második tag értéke:
     $$(-1)^{n+1} \cdot a_n \cdot (-1)^{n-1} = (-1)^{2n} a_n = a_n.$$
   Összeadva a két járulékot:
   $$D_n = x(x^{n-1} + a_1 x^{n-2} + \dots + a_{n-1}) + a_n = x^n + a_1 x^{n-1} + \dots + a_{n-1} x + a_n.$$
   Teljes indukcióval az állítás minden $n \ge 1$-re igaz. $\blacksquare$

*(2. módszer — oszlopműveletekkel, indukció nélkül):*
Adjuk hozzá jobbról balra haladva rendre a következő oszlop $x$-szeresét az előzőhöz ($O_{k} \leftarrow O_{k} + x O_{k+1}$, $k = n - 1, n - 2, \dots, 1$-re):
- $O_{n-1} \leftarrow O_{n-1} + x O_n$: az $(n-1)$-edik oszlopban az $x$ helyett $x + x(-1) = 0$ lesz, alatta pedig $a_2 + x(x + a_1) = x^2 + a_1 x + a_2$.
- Általánosan, a $k$-adik lépésben a főátlóbeli $x$ elemet kinullázza a $(k+1)$-edik oszlop $-1$-ese, az utolsó sorban pedig a Horner-elrendezés szerint $a_{n-k+1} + x(\dots)$ képződik.
- Az eljárás végén a mátrix főátlójában az első $n - 1$ helyen $0$ áll, fölötte csupa $-1$, az első oszlopban pedig egyedül az $(n, 1)$-helyen marad nem nulla elem, pontosan az $x^n + a_1 x^{n-1} + \dots + a_n$ polinom. Az első oszlop szerinti kifejtéssel ismét azonnal adódik a determináns értéke.

::: elmelet
**Elméleti háttér — Frobenius-féle kísérőmátrix.**
A vizsgált determináns pontosan a
$$C = \begin{pmatrix}
0 & 1 & 0 & \cdots & 0 \\
0 & 0 & 1 & \ddots & \vdots \\
\vdots & \ddots & \ddots & \ddots & 0 \\
0 & \cdots & 0 & 0 & 1 \\
-a_n & -a_{n-1} & \cdots & -a_2 & -a_1
\end{pmatrix}$$
**kísérőmátrix** $\det(xI - C)$ karakterisztikus polinomja. Ez mutatja meg, hogy minden főpolinom előáll valamely mátrix karakterisztikus polinomjaként.
:::

---

## 6. feladat

Legyen $n > 1$ páratlan szám és $\Phi_n$ az $n$-edik körosztási polinom. Bizonyítsuk be, hogy
$$\Phi_n(x)\Phi_n(-x) = \Phi_n(x^2).$$

**Megoldás.**

*1. bizonyítás (a primitív egységgyökök segítségével):*
1. Az $n$-edik körosztási polinom gyöktényezős alakja a $\mathbb{C}[x]$ gyűrűben:
   $$\Phi_n(x) = \prod_{\substack{1 \le k \le n \\ \lnko(k, n) = 1}} (x - \zeta_n^k),$$
   ahol $\zeta_n = e^{2\pi i / n}$, a polinom fokszáma pedig $\deg \Phi_n = \varphi(n)$.
2. Mivel $n > 1$ páratlan szám, legalább egy $p \ge 3$ páratlan prímosztóval rendelkezik ($n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$, $p_i \ge 3$, $\alpha_i \ge 1$). Ezért
   $$\varphi(n) = \prod_{i=1}^r p_i^{\alpha_i - 1}(p_i - 1)$$
   **páros** szám (minden $p_i - 1$ tényező páros, és van legalább egy ilyen tényező).
3. Helyettesítsünk $-x$-et $\Phi_n$-be, és emeljük ki minden gyöktényezőből a $-1$-et:
   $$\Phi_n(-x) = \prod_{\substack{1 \le k \le n \\ \lnko(k, n) = 1}} (-x - \zeta_n^k) = (-1)^{\varphi(n)} \prod_{\substack{1 \le k \le n \\ \lnko(k, n) = 1}} (x + \zeta_n^k) = \prod_{\substack{1 \le k \le n \\ \lnko(k, n) = 1}} (x + \zeta_n^k),$$
   mivel $\varphi(n)$ páros, tehát $(-1)^{\varphi(n)} = 1$.
4. Szorozzuk össze a két polinomot tényezőnként:
   $$\Phi_n(x)\Phi_n(-x) = \prod_{\substack{1 \le k \le n \\ \lnko(k, n) = 1}} (x - \zeta_n^k)(x + \zeta_n^k) = \prod_{\substack{1 \le k \le n \\ \lnko(k, n) = 1}} \bigl(x^2 - (\zeta_n^k)^2\bigr) = \prod_{\substack{1 \le k \le n \\ \lnko(k, n) = 1}} (x^2 - \zeta_n^{2k}).$$
5. Mivel $n$ páratlan, $\lnko(2, n) = 1$. Ebből következik, hogy ha $k$ végigfut a modulo $n$ redukált maradékrendszeren ($\{k \in \{1, \dots, n\} : \lnko(k, n) = 1\}$), akkor a $2k \pmod n$ maradékok is pontosan ugyanezt a redukált maradékrendszert adják (hiszen a $k \mapsto 2k \pmod n$ leképezés bijekció a modulo $n$ relatív prím maradékosztályok halmazán, és $\zeta_n^{2k}$ csak $2k$ modulo $n$ maradékától függ).
   Így a $\zeta_n^{2k}$ számok pontosan a primitív $n$-edik egységgyökök, mindegyik pontosan egyszer, vagyis:
   $$\prod_{\substack{1 \le k \le n \\ \lnko(k, n) = 1}} (x^2 - \zeta_n^{2k}) = \prod_{\substack{1 \le j \le n \\ \lnko(j, n) = 1}} (x^2 - \zeta_n^j) = \Phi_n(x^2). \quad \blacksquare$$

*(2. bizonyítás — teljes indukcióval $n$-re az $x^n - 1 = \prod_{d \mid n} \Phi_d(x)$ azonosságból):*
Tudjuk, hogy minden $m \ge 1$-re $x^m - 1 = \prod_{d \mid m} \Phi_d(x)$. Páratlan $n$-re $(-x)^n - 1 = -(x^n + 1)$, így:
$$(x^2)^n - 1 = x^{2n} - 1 = (x^n - 1)(x^n + 1) = -(x^n - 1)\bigl((-x)^n - 1\bigr).$$
Fejtsük ki mindkét oldalt körosztási polinomokra:
$$\prod_{d \mid n} \Phi_d(x^2) = -\prod_{d \mid n} \Phi_d(x)\Phi_d(-x).$$
Mivel $d = 1$-re $\Phi_1(x) = x - 1$, ezért $\Phi_1(x)\Phi_1(-x) = (x - 1)(-x - 1) = -(x^2 - 1) = -\Phi_1(x^2)$, tehát a $d = 1$-es tényező és a mínuszjel mindkét oldalon megegyezik (és $\mathbb{Q}[x]$-ben nem nulla):
$$\prod_{\substack{d \mid n \\ d > 1}} \Phi_d(x^2) = \prod_{\substack{d \mid n \\ d > 1}} \Phi_d(x)\Phi_d(-x).$$
Páratlan $n$ minden $d > 1$ osztója maga is $1$-nél nagyobb páratlan szám. Ha teljes indukcióval feltesszük, hogy az állítás igaz minden $1 < d < n$ osztóra ($d \mid n$), akkor ezeket a tényezőket a $\mathbb{Q}[x]$ integritási tartományban elhagyhatjuk (osztva velük), amiből közvetlenül adódik $\Phi_n(x^2) = \Phi_n(x)\Phi_n(-x)$. $\blacksquare$

::: elmelet
**Elméleti háttér — a $\Phi_{2n}$ és $\Phi_n$ körosztási polinomok kapcsolata.**
Páratlan $n \ge 1$-re valójában $\Phi_{2n}(x) = \Phi_n(-x)$ (mert ha $\zeta$ primitív $n$-edik egységgyök, akkor $-\zeta$ primitív $2n$-edik egységgyök, és $n = 1$-nél $\Phi_2(x) = x + 1 = -\Phi_1(-x)$, míg $n > 1$-nél $\varphi(n)$ párossága miatt az előjel $+1$). A $2n$ osztói az $\{d, 2d : d \mid n\}$ számok, ezért $x^{2n} - 1 = \prod_{d \mid n} \Phi_d(x)\Phi_{2d}(x)$, amiből már $\Phi_n(x^2) = \Phi_n(x)\Phi_{2n}(x) = \Phi_n(x)\Phi_n(-x)$ is közvetlenül látszik.
:::

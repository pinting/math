# Algebra és számelmélet – 13. feladatsor – megoldások

Alapfogalmak és tételek a feladatsorhoz:

- **Viète-formulák:** Egy $P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0$ ($a_n \neq 0$) polinom $x_1, \dots, x_n$ gyökeire az elemi szimmetrikus polinomok:
  $$e_1 = \sum_{i} x_i = -\frac{a_{n-1}}{a_n}, \qquad e_2 = \sum_{i < j} x_i x_j = \frac{a_{n-2}}{a_n}, \qquad \dots, \qquad e_k = (-1)^k \frac{a_{n-k}}{a_n}, \qquad e_n = x_1 \cdots x_n = (-1)^n \frac{a_0}{a_n}.$$
- **Lagrange-interpoláció:** Adott páronként különböző $x_0, \dots, x_n$ alappontokhoz tartozó $i$-edik Lagrange-alappolinom:
  $$\ell_i(x) = \prod_{\substack{j = 0 \\ j \neq i}}^n \frac{x - x_j}{x_i - x_j},$$
  amelyre $\ell_i(x_i) = 1$ és $\ell_i(x_j) = 0$ ($j \neq i$). Az egyetlen legfeljebb $n$-edfokú $p(x)$ polinom, amelyre $p(x_i) = y_i$, a $p(x) = \sum_{i=0}^n y_i \ell_i(x)$ polinom.
- **Egységgyökök és rend:** Az $n$-edik egységgyökök $E_n = \{e^{2\pi i k / n} \mid k = 0, \dots, n - 1\}$ csoportot alkotnak. Egy $z \in \mathbb{C}$ szám rendje ($o(z)$) a legkisebb olyan $t \ge 1$ pozitív egész, amelyre $z^t = 1$ (ha van ilyen). A primitív $n$-edik egységgyökök száma $\varphi(n)$, és $o(\varepsilon^k) = \frac{n}{\operatorname{lnko}(n, k)}$, ha $o(\varepsilon) = n$.
- **Körosztási polinomok:** $\Phi_n(x) = \prod_{\substack{1 \le k \le n \\ (k, n) = 1}} (x - e^{2\pi i k / n}) \in \mathbb{Z}[x]$, foka $\varphi(n)$, és $x^n - 1 = \prod_{d \mid n} \Phi_d(x)$.

---

## 1. feladat

Legyenek $x_1$ és $x_2$ az $x^2 - 5x + 3 = 0$ egyenlet gyökei. A gyökök tényleges kiszámítása nélkül határozzuk meg az $x_1^2 + x_2^2$, valamint az $\frac{1}{x_1} + \frac{1}{x_2}$ kifejezések értékét.

**Megoldás.**

**$x_1^2 + x_2^2 = 19$ és $\dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{5}{3}$.**

A Viète-formulák szerint az $x^2 - 5x + 3 = 0$ másodfokú egyenlet gyökeire:
$$x_1 + x_2 = -\frac{-5}{1} = 5, \qquad x_1 x_2 = \frac{3}{1} = 3.$$
*(Mivel $x_1 x_2 = 3 \neq 0$, egyik gyök sem nulla, tehát a reciprokok értelmezettek.)*

1. **A négyzetösszeg kiszámítása:**
   $$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 5^2 - 2 \cdot 3 = 25 - 6 = \mathbf{19}.$$

2. **A reciprokok összegének kiszámítása:**
   $$\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \mathbf{\frac{5}{3}}. \ \blacksquare$$

---

## 2. feladat

Tekintsük a $2x^3 - 4x^2 + 7x - 1 = 0$ polinomot, melynek komplex gyökei $x_1, x_2, x_3$. Számítsuk ki az $x_1^2 + x_2^2 + x_3^2$, illetve az $x_1^3 + x_2^3 + x_3^3$ összegeket.

**Megoldás.**

**$x_1^2 + x_2^2 + x_3^2 = -3$ és $x_1^3 + x_2^3 + x_3^3 = -\dfrac{23}{2}$.**

Osszuk el az egyenletet a főegyütthatóval ($2$-vel), így a normált alak: $x^3 - 2x^2 + \frac{7}{2}x - \frac{1}{2} = 0$. A Viète-formulák szerint:
$$e_1 = x_1 + x_2 + x_3 = 2, \qquad e_2 = x_1 x_2 + x_1 x_3 + x_2 x_3 = \frac{7}{2}, \qquad e_3 = x_1 x_2 x_3 = \frac{1}{2}.$$

1. **A négyzetösszeg ($p_2 = x_1^2 + x_2^2 + x_3^2$):**
   $$p_2 = (x_1 + x_2 + x_3)^2 - 2(x_1 x_2 + x_1 x_3 + x_2 x_3) = e_1^2 - 2e_2 = 2^2 - 2 \cdot \frac{7}{2} = 4 - 7 = \mathbf{-3}.$$
   *(Figyeljük meg, hogy a valós gyökök mellett a négyzetösszeg nem lehetne negatív — itt két gyök nem valós komplex szám.)*

2. **A köbösszeg ($p_3 = x_1^3 + x_2^3 + x_3^3$):**
   **1. módszer (a gyökök behelyettesítésével):** Mivel $x_i$ gyöke a $2x^3 - 4x^2 + 7x - 1 = 0$ egyenletnek, minden $i = 1, 2, 3$-ra fennáll:
   $$x_i^3 = 2x_i^2 - \frac{7}{2}x_i + \frac{1}{2}.$$
   Összegezzük ezt $i = 1, 2, 3$-ra:
   $$p_3 = 2p_2 - \frac{7}{2}p_1 + \frac{3}{2} = 2(-3) - \frac{7}{2}\cdot 2 + \frac{3}{2} = -6 - 7 + \frac{3}{2} = \mathbf{-\frac{23}{2}}.$$

   **2. módszer (Newton-azonossággal):** $p_3 = e_1 p_2 - e_2 p_1 + 3 e_3 = 2(-3) - \frac{7}{2} \cdot 2 + 3 \cdot \frac{1}{2} = -6 - 7 + \frac{3}{2} = -\frac{23}{2}$. $\blacksquare$

::: elmelet
**Elméleti háttér — hatványösszegek számítása polinom együtthatóiból.** A $p_k = \sum x_i^k$ hatványösszegekre bármely fokszámnál két gyors út létezik: vagy a **Newton-azonosságokat** alkalmazzuk ($p_1 = e_1$, $p_2 = e_1 p_1 - 2e_2$, $p_3 = e_1 p_2 - e_2 p_1 + 3e_3$), vagy a polinom saját egyenletéből fejezzük ki a legmagasabb hatványt és összegezzük a gyökökre (ez különösen előnyös, ha magasabb $p_k$ értékét keressük).
:::

---

## 3. feladat

A gyökök és együtthatók összefüggése alapján számítsuk ki az $n$-edik egységgyökök összegét, négyzetösszegét és szorzatát.

**Megoldás.**

Az $n$-edik egységgyökök ($n \ge 1$) az
$$x^n - 1 = 0$$
polinomegyenlet gyökei: $x_1, x_2, \dots, x_n$. Alkalmazzuk a Viète-formulákat!

1. **Az összeg ($e_1 = \sum_{j=1}^n x_j$):**
   - Ha $n = 1$, a polinom $x - 1$, az egyetlen gyök az $1$, így az összeg **$1$**.
   - Ha $n \ge 2$, az $x^{n-1}$ együtthatója $0$, ezért
     $$x_1 + x_2 + \dots + x_n = -a_{n-1} = \mathbf{0}.$$

2. **A négyzetösszeg ($\sum_{j=1}^n x_j^2 = e_1^2 - 2e_2$):**
   - Ha $n = 1$, a négyzetösszeg $1^2 = \mathbf{1}$.
   - Ha $n = 2$, a polinom $x^2 - 1$ ($e_1 = 0$, $e_2 = -1$), így $e_1^2 - 2e_2 = 0 - 2(-1) = \mathbf{2}$ (valóban $1^2 + (-1)^2 = 2$).
   - Ha $n \ge 3$, akkor az $x^{n-1}$ és az $x^{n-2}$ együtthatója is $0$, tehát $e_1 = 0$ és $e_2 = 0$, így a négyzetösszeg:
     $$\sum_{j=1}^{n} x_j^2 = e_1^2 - 2e_2 = \mathbf{0}.$$

3. **A szorzat ($e_n = \prod_{j=1}^n x_j$):**
   A konstans tag $a_0 = -1$ minden $n \ge 1$-re, ezért a Viète-formula szerint:
   $$\prod_{j=1}^{n} x_j = (-1)^n a_0 = (-1)^n (-1) = \mathbf{(-1)^{n+1}} = \begin{cases} \mathbf{+1}, & \text{ha } n \text{ páratlan,} \\ \mathbf{-1}, & \text{ha } n \text{ páros.} \end{cases} \ \blacksquare$$

*(Ellenőrzés: páratlan $n$-re minden nem valós egységgyök a konjugáltjával alkotott párban $1$ szorzatot ad, és egyedül az $1$ valós gyök marad; páros $n$-re még a $-1$ is szerepel köztük, így a szorzat $-1$.)*

---

## 4. feladat

Határozzuk meg a valós $m$ paraméter értékét úgy, hogy az $x^3 - 6x^2 + 11x + m = 0$ egyenlet gyökei egy számtani sorozat egymást követő tagjai legyenek. Melyek ekkor a polinom gyökei?

**Megoldás.**

**$m = -6$, és a polinom gyökei $1$, $2$ és $3$.**

Jelöljük a számtani sorozat egymást követő három tagját szimmetrikusan:
$$x_1 = a - d, \qquad x_2 = a, \qquad x_3 = a + d.$$
*(Mivel az együtthatók valósak és a gyökök egy számtani sorozat tagjai, $a, d \in \mathbb{R}$, vagy még általánosabban $\mathbb{C}$-ben is azonos a számolás.)*

Írjuk fel a Viète-formulákat az $x^3 - 6x^2 + 11x + m = 0$ egyenletre:

1. **A gyökök összege ($e_1 = 6$):**
   $$(a - d) + a + (a + d) = 3a = 6 \implies a = 2.$$
   Tehát a középső gyök biztosan $2$, a gyökök pedig $2 - d,\ 2,\ 2 + d$.

2. **A páronkénti szorzatok összege ($e_2 = 11$):**
   $$(2 - d)\cdot 2 + 2\cdot (2 + d) + (2 - d)(2 + d) = 11,$$
   $$(4 - 2d) + (4 + 2d) + (4 - d^2) = 11 \implies 12 - d^2 = 11 \implies d^2 = 1 \implies d = \pm 1.$$
   Mindkét előjel ugyanazt a három gyököt adja: **$\{1, 2, 3\}$**.

3. **A gyökök szorzata ($e_3 = -m$):**
   $$-m = 1 \cdot 2 \cdot 3 = 6 \implies \mathbf{m = -6}.$$

*(Ellenőrzés: $(x - 1)(x - 2)(x - 3) = x^3 - 6x^2 + 11x - 6$. ✓)* $\blacksquare$

---

## 5. feladat

Keressük meg a valós $p$ és $q$ paraméterek értékét, ha tudjuk, hogy az $x^4 - 4x^3 + 5x^2 + px + q = 0$ egyenletnek van két olyan gyöke, amelyek összege $2$, és szorzata $3$.

**Megoldás.**

**$p = -2$ és $q = -6$.**

Jelöljük a negyedfokú egyenlet négy (komplex) gyökét $x_1, x_2, x_3, x_4$-gyel úgy, hogy $x_1 + x_2 = 2$ és $x_1 x_2 = 3$. Jelölje $s = x_3 + x_4$ a másik két gyök összegét és $r = x_3 x_4$ a szorzatát.

Használjuk a Viète-formulákat (vagy szorzatba írást: a polinom $(x^2 - 2x + 3)(x^2 - sx + r)$ alakú):

1. **Az $x^3$ együtthatója alapján ($x_1 + x_2 + x_3 + x_4 = 4$):**
   $$2 + s = 4 \implies s = 2.$$

2. **Az $x^2$ együtthatója alapján ($e_2 = 5$):**
   $$e_2 = x_1 x_2 + x_3 x_4 + (x_1 + x_2)(x_3 + x_4) = 3 + r + 2 \cdot 2 = 7 + r = 5 \implies r = -2.$$

Így a polinom egyértelműen felírható két másodfokú tényező szorzataként:
$$(x^2 - 2x + 3)(x^2 - 2x - 2) = x^4 - 2x^3 - 2x^2 - 2x^3 + 4x^2 + 4x + 3x^2 - 6x - 6 = x^4 - 4x^3 + 5x^2 - 2x - 6.$$

Az együtthatókat összehasonlítva:
$$\mathbf{p = -2}, \qquad \mathbf{q = -6}.$$
*(A négy gyök valóban létezik $\mathbb{C}$-ben: $x_{1,2} = 1 \pm i\sqrt{2}$ — összegük $2$, szorzatuk $3$ — és $x_{3,4} = 1 \pm \sqrt{3}$.)* $\blacksquare$

---

## 6. feladat

Írjunk fel egy olyan harmadfokú, $1$ főegyütthatós polinomot, amelynek gyökei az $x^3 - 2x^2 + x - 3 = 0$ egyenlet gyökeinek négyzetei.

**Megoldás.**

**A keresett polinom: $Q(x) = x^3 - 2x^2 - 11x - 9$.**

Legyenek az $x^3 - 2x^2 + x - 3 = 0$ egyenlet gyökei $a, b, c$. A Viète-formulák szerint:
$$e_1 = a + b + c = 2, \qquad e_2 = ab + ac + bc = 1, \qquad e_3 = abc = 3.$$

A keresett normált harmadfokú $Q(x) = x^3 - E_1 x^2 + E_2 x - E_3$ polinom gyökei $a^2, b^2, c^2$, így az új elemi szimmetrikus kifejezések:

1. **$E_1 = a^2 + b^2 + c^2$:**
   $$E_1 = (a + b + c)^2 - 2(ab + ac + bc) = e_1^2 - 2e_2 = 2^2 - 2\cdot 1 = 2.$$

2. **$E_2 = a^2 b^2 + a^2 c^2 + b^2 c^2$:**
   $$E_2 = (ab + ac + bc)^2 - 2\big(a^2 bc + ab^2 c + abc^2\big) = e_2^2 - 2 e_3 (a + b + c) = e_2^2 - 2 e_1 e_3 = 1^2 - 2\cdot 2\cdot 3 = -11.$$

3. **$E_3 = a^2 b^2 c^2$:**
   $$E_3 = (abc)^2 = e_3^2 = 3^2 = 9.$$

Behelyettesítve a keresett polinom:
$$Q(x) = x^3 - 2x^2 - 11x - 9.$$

*(Alternatív módszer gyöktranszformációval: az $x^3 + x = 2x^2 + 3$, azaz $x(x^2 + 1) = 2x^2 + 3$ egyenletet négyzetre emelve $x^2(x^2 + 1)^2 = (2x^2 + 3)^2$, és $y = x^2$-et helyettesítve: $y(y^2 + 2y + 1) = 4y^2 + 12y + 9 \implies y^3 - 2y^2 - 11y - 9 = 0$. ✓)* $\blacksquare$

---

## 7. feladat

Határozzuk meg a Lagrange-féle interpolációs módszerrel azt a legfeljebb másodfokú polinomot, amely áthalad a $P_1(-1, -1)$, $P_2(1, 1)$ és $P_3(2, 8)$ pontokon.

**Megoldás.**

**A keresett polinom: $p(x) = 2x^2 + x - 2$.**

Az alappontok $x_1 = -1$, $x_2 = 1$, $x_3 = 2$, a hozzájuk tartozó értékek $y_1 = -1$, $y_2 = 1$, $y_3 = 8$. Írjuk fel a három Lagrange-alappolinomot:

- $$\ell_1(x) = \frac{(x - 1)(x - 2)}{(-1 - 1)(-1 - 2)} = \frac{x^2 - 3x + 2}{6},$$
- $$\ell_2(x) = \frac{(x + 1)(x - 2)}{(1 + 1)(1 - 2)} = -\frac{x^2 - x - 2}{2},$$
- $$\ell_3(x) = \frac{(x + 1)(x - 1)}{(2 + 1)(2 - 1)} = \frac{x^2 - 1}{3}.$$

A Lagrange-interpolációs képlet szerint:
$$p(x) = (-1)\cdot \frac{x^2 - 3x + 2}{6} + 1\cdot\left(-\frac{x^2 - x - 2}{2}\right) + 8\cdot \frac{x^2 - 1}{3}.$$
Hozzuk közös nevezőre ($6$-ra):
$$p(x) = \frac{-(x^2 - 3x + 2) - 3(x^2 - x - 2) + 16(x^2 - 1)}{6} = \frac{(-1 - 3 + 16)x^2 + (3 + 3)x + (-2 + 6 - 16)}{6} = \frac{12x^2 + 6x - 12}{6} = \mathbf{2x^2 + x - 2}.$$

*(Ellenőrzés: $p(-1) = 2 - 1 - 2 = -1$, $p(1) = 2 + 1 - 2 = 1$, $p(2) = 8 + 2 - 2 = 8$. ✓)* $\blacksquare$

---

## 8. feladat

Írjuk fel a Lagrange-féle alappolinomokat az $x_0 = 0$, $x_1 = 2$, $x_2 = 3$ alappontokhoz. Ezek segítségével adjunk meg egy olyan polinomot, amelyre $p(0) = 4$, $p(2) = 0$ és $p(3) = 1$.

**Megoldás.**

A három alappont $x_0 = 0$, $x_1 = 2$, $x_2 = 3$. A Lagrange-féle alappolinomok:

- $$\ell_0(x) = \frac{(x - 2)(x - 3)}{(0 - 2)(0 - 3)} = \frac{(x - 2)(x - 3)}{6} = \frac{1}{6}x^2 - \frac{5}{6}x + 1,$$
- $$\ell_1(x) = \frac{(x - 0)(x - 3)}{(2 - 0)(2 - 3)} = -\frac{x(x - 3)}{2} = -\frac{1}{2}x^2 + \frac{3}{2}x,$$
- $$\ell_2(x) = \frac{(x - 0)(x - 2)}{(3 - 0)(3 - 2)} = \frac{x(x - 2)}{3} = \frac{1}{3}x^2 - \frac{2}{3}x.$$

Ezek segítségével a feltételeknek eleget tevő (egyetlen legfeljebb másodfokú) polinom:
$$p(x) = 4\,\ell_0(x) + 0\,\ell_1(x) + 1\,\ell_2(x) = \frac{2}{3}(x - 2)(x - 3) + \frac{1}{3}x(x - 2) = \frac{(x - 2)(2x - 6 + x)}{3} = (x - 2)^2 = \mathbf{x^2 - 4x + 4}.$$

*(Ellenőrzés: $p(0) = 4$, $p(2) = 0$, $p(3) = 1$. ✓)* $\blacksquare$

---

## 9. feladat

Határozzuk meg a következő komplex számok rendjét: $-i$, $\frac{1 - i}{\sqrt{2}}$, $\cos\left(\frac{2\pi}{3}\right) + i\sin\left(\frac{2\pi}{3}\right)$, $e^{i\pi/6}$, $e^{i\sqrt{5}}$. Melyek ezek közül egységgyökök? Amelyik igen, az hányadik primitív egységgyök?

**Megoldás.**

Egy $z \in \mathbb{C}$ szám pontosan akkor egységgyök, ha rendje véges, és ekkor $z$ éppen primitív $o(z)$-adik egységgyök.

1. **$z_1 = -i = e^{-i\pi/2} = e^{2\pi i \cdot \frac{3}{4}}$:**
   $(-i)^1 = -i$, $(-i)^2 = -1$, $(-i)^3 = i$, $(-i)^4 = 1$.
   Tehát **$o(-i) = 4$**, egységgyök, mégpedig **primitív $4$-edik egységgyök**.

2. **$z_2 = \dfrac{1 - i}{\sqrt{2}} = \cos\left(-\dfrac{\pi}{4}\right) + i\sin\left(-\dfrac{\pi}{4}\right) = e^{-i\pi/4} = e^{2\pi i \cdot \frac{7}{8}}$:**
   $z_2^k = e^{-i k\pi/4} = 1 \iff \frac{k}{8} \in \mathbb{Z} \iff 8 \mid k$.
   Tehát **$o\left(\frac{1 - i}{\sqrt{2}}\right) = 8$**, egységgyök, mégpedig **primitív $8$-adik egységgyök**.

3. **$z_3 = \cos\left(\dfrac{2\pi}{3}\right) + i\sin\left(\dfrac{2\pi}{3}\right) = e^{2\pi i / 3}$:**
   $z_3^k = e^{2\pi i k / 3} = 1 \iff 3 \mid k$.
   Tehát **$o(z_3) = 3$**, egységgyök, mégpedig **primitív $3$-adik egységgyök**.

4. **$z_4 = e^{i\pi/6} = e^{2\pi i / 12}$:**
   $z_4^k = e^{2\pi i k / 12} = 1 \iff 12 \mid k$.
   Tehát **$o(e^{i\pi/6}) = 12$**, egységgyök, mégpedig **primitív $12$-edik egységgyök**.

5. **$z_5 = e^{i\sqrt{5}}$:**
   Ha létezne olyan $k \ge 1$ pozitív egész, amelyre $(e^{i\sqrt{5}})^k = e^{i k \sqrt{5}} = 1$, akkor $k\sqrt{5} = 2\pi m$ teljesülne valamely $m \in \mathbb{Z}^+$ egészre, ahonnan $\pi = \frac{k\sqrt{5}}{2m}$ adódna. Ez lehetetlen, mert $\pi$ transzcendens szám, míg $\frac{k\sqrt{5}}{2m}$ algebrai. (Így egyetlen pozitív hatványa sem egyenlő $1$-gyel.)
   Tehát **$e^{i\sqrt{5}}$ rendje végtelen**, és **nem egységgyök**. $\blacksquare$

---

## 10. feladat

Ha $\varepsilon$ egy primitív $60$-adik egységgyök, mennyi a rendje az $\varepsilon^{12}$, az $\varepsilon^{15}$ és az $i\varepsilon^2$ számoknak?

**Megoldás.**

**$o(\varepsilon^{12}) = 5$, $o(\varepsilon^{15}) = 4$, és $o(i\varepsilon^2) = 60$.**

Mivel $\varepsilon$ primitív $60$-adik egységgyök, a 11. feladatban is bizonyítandó $o(\varepsilon^k) = \frac{n}{\operatorname{lnko}(n, k)}$ képlet szerint:

1. **$o(\varepsilon^{12}) = \dfrac{60}{\operatorname{lnko}(60, 12)} = \dfrac{60}{12} = \mathbf{5}$.**
   *(Közvetlenül: $(\varepsilon^{12})^k = \varepsilon^{12k} = 1 \iff 60 \mid 12k \iff 5 \mid k$.)*

2. **$o(\varepsilon^{15}) = \dfrac{60}{\operatorname{lnko}(60, 15)} = \dfrac{60}{15} = \mathbf{4}$.**
   *(Közvetlenül: $(\varepsilon^{15})^k = \varepsilon^{15k} = 1 \iff 60 \mid 15k \iff 4 \mid k$.)*

3. **$o(i\varepsilon^2) = \mathbf{60}$ (függetlenül attól, melyik primitív $60$-adik egységgyök az $\varepsilon$!):**
   - *Közvetlen számolással:* Keressük a legkisebb olyan $k \ge 1$ pozitív egészet, amelyre $(i\varepsilon^2)^k = i^k \varepsilon^{2k} = 1$. Emeljük mindkét oldalt a $4$-edik hatványra ($i^4 = 1$):
     $$\varepsilon^{8k} = 1 \implies 60 \mid 8k \implies 15 \mid 2k \implies 15 \mid k.$$
     Írjuk tehát $k = 15m$ ($m \ge 1$). Ekkor, mivel $\varepsilon^{30} = -1$ (ugyanis $o(\varepsilon^{30}) = 60/30 = 2$) és $i^{15} = (i^4)^3 i^3 = -i$:
     $$(i\varepsilon^2)^{15m} = i^{15m} (\varepsilon^{30})^m = (-i)^m (-1)^m = i^m.$$
     Ez pontosan akkor egyenlő $1$-gyel, ha $4 \mid m$. A legkisebb ilyen pozitív $m$ a $4$, így a legkisebb jó $k$ a $15 \cdot 4 = \mathbf{60}$!
   - *(Másik út exponensekkel: ha $\varepsilon = e^{2\pi i r / 60}$, ahol $\operatorname{lnko}(r, 60) = 1$, akkor $i = e^{2\pi i \cdot 15 / 60}$, így $i\varepsilon^2 = e^{2\pi i (15 + 2r)/60}$. Mivel $3 \mid 15, 3 \nmid 2r$; $5 \mid 15, 5 \nmid 2r$; és $15$ páratlan, $2r$ páros, tehát $15 + 2r$ páratlan — így $\operatorname{lnko}(15 + 2r, 60) = 1$, tehát $i\varepsilon^2$ mindig primitív $60$-adik egységgyök.)* $\blacksquare$

---

## 11. feladat

Legyen $\varepsilon$ egy primitív $n$-edik egységgyök, és legyen $k$ egy tetszőleges pozitív egész szám. Bizonyítsuk be, hogy az $\varepsilon^k$ komplex szám rendjére az alábbi összefüggés érvényes:
$$o(\varepsilon^k) = \frac{n}{(n, k)},$$
ahol $(n, k)$ az $n$ és a $k$ számok legnagyobb közös osztóját jelöli.

**Megoldás.**

Mivel $\varepsilon$ primitív $n$-edik egységgyök, $o(\varepsilon) = n$, és így bármely $m \in \mathbb{Z}$ egészre:
$$\varepsilon^m = 1 \quad \Longleftrightarrow \quad n \mid m.$$
*(Valóban: ha $n \mid m$, akkor $m = nq$, így $\varepsilon^m = (\varepsilon^n)^q = 1$; fordítva, $m$-et maradékosan osztva $n$-nel $m = nq + r$ ($0 \le r < n$), $\varepsilon^m = \varepsilon^r = 1$, és $n$ minimalitása miatt $r = 0$.)*

Vizsgáljuk most az $(\varepsilon^k)^t = 1$ ($t \ge 1$) egyenletet:
$$(\varepsilon^k)^t = \varepsilon^{kt} = 1 \quad \Longleftrightarrow \quad n \mid kt.$$
Legyen $d = (n, k) = \operatorname{lnko}(n, k)$, és írjuk fel $n = d \cdot n_1$, $k = d \cdot k_1$, ahol $(n_1, k_1) = 1$. Ekkor:
$$n \mid kt \quad \Longleftrightarrow \quad d \cdot n_1 \mid d \cdot k_1 t \quad \Longleftrightarrow \quad n_1 \mid k_1 t.$$
Mivel $(n_1, k_1) = 1$, az euklideszi lemma szerint $n_1 \mid k_1 t \iff n_1 \mid t$. A legkisebb olyan $t \ge 1$ pozitív egész pedig, amely osztható $n_1$-gyel, éppen maga $t = n_1 = \frac{n}{(n, k)}$. Tehát:
$$o(\varepsilon^k) = \frac{n}{(n, k)}. \ \blacksquare$$

---

## 12. feladat

Bizonyítsuk be, hogy ha egy $\varepsilon \in \mathbb{C}$ számra $\varepsilon^k = -1$ teljesül valamely pozitív egész $k$-ra, akkor $\varepsilon$ rendje véges és biztosan páros.

**Megoldás.**

Emeljük négyzetre az $\varepsilon^k = -1$ egyenlet mindkét oldalát:
$$\varepsilon^{2k} = (\varepsilon^k)^2 = (-1)^2 = 1.$$
Mivel $2k \ge 2$ pozitív egész és $\varepsilon^{2k} = 1$, létezik olyan pozitív kitevő, amelyre $\varepsilon$ hatványa $1$, tehát $\varepsilon$ **rendje véges** ($o(\varepsilon) \le 2k$).

Jelölje $t = o(\varepsilon)$ az $\varepsilon$ rendjét! Ekkor a rend alaptulajdonsága szerint $t \mid 2k$. Tegyük fel indirekt, hogy $t$ **páratlan**. Ekkor $\operatorname{lnko}(t, 2) = 1$, ezért $t \mid 2k$-ból következik, hogy $t \mid k$, azaz $k = t \cdot q$ valamely pozitív egész $q$-ra. Ebből viszont:
$$\varepsilon^k = (\varepsilon^t)^q = 1^q = 1,$$
ami **ellentmond** az $\varepsilon^k = -1$ feltételnek!

Tehát $t = o(\varepsilon)$ véges és szükségképpen páros. $\blacksquare$

---

## 13. feladat

Ha $\varepsilon$ rendje egy $k$ páratlan szám, mennyi lesz a $-\varepsilon$ rendje?

**Megoldás.**

**A $-\varepsilon$ rendje $2k$.**

Mivel $o(\varepsilon) = k$, teljesül, hogy $\varepsilon^k = 1$, és minden $1 \le m < k$ pozitív egészre $\varepsilon^m \neq 1$ (valamint általánosan $\varepsilon^m = 1 \iff k \mid m$).

Számoljuk ki $(-\varepsilon)^m$-et egy $m \ge 1$ pozitív egészre:
$$(-\varepsilon)^m = (-1)^m \varepsilon^m.$$
Mivel $(-\varepsilon)^{2k} = (-1)^{2k} (\varepsilon^k)^2 = 1 \cdot 1^2 = 1$, a $-\varepsilon$ rendje osztója $2k$-nak. Ha $(-\varepsilon)^m = 1$, akkor négyzetre emelve:
$$\varepsilon^{2m} = \big((-1)^m \varepsilon^m\big)^2 = 1^2 = 1 \implies k \mid 2m.$$
Mivel $k$ **páratlan**, $\operatorname{lnko}(k, 2) = 1$, ezért $k \mid m$.

A legkisebb $k$-val osztható pozitív egészek az $m = k, 2k, \dots$ számok:
- $m = k$ esetén (mivel $k$ páratlan): $(-\varepsilon)^k = (-1)^k \varepsilon^k = (-1) \cdot 1 = -1 \neq 1$.
- $m = 2k$ esetén: $(-\varepsilon)^{2k} = 1$.

Tehát a legkisebb pozitív kitevő, amelyre $(-\varepsilon)^m = 1$, a **$2k$**, vagyis $o(-\varepsilon) = 2k$. $\blacksquare$

---

## 14. feladat

Keressük meg a $15$-ödik és a $20$-adik egységgyökök közös elemeit. Melyik egységgyökcsoportot alkotják a közös elemek?

**Megoldás.**

**A közös elemek pontosan az $5$-ödik egységgyökök ($E_5 = \{e^{2\pi i k / 5} \mid k = 0, 1, 2, 3, 4\}$), tehát az $5$-ödik egységgyökök csoportját alkotják.**

Egy $z \in \mathbb{C}$ szám pontosan akkor közös eleme $E_{15}$-nek és $E_{20}$-nak, ha egyszerre teljesül:
$$z^{15} = 1 \qquad \text{és} \qquad z^{20} = 1.$$
- Ha $z^5 = 1$ (vagyis $z$ ötödik egységgyök), akkor $z^{15} = (z^5)^3 = 1$ és $z^{20} = (z^5)^4 = 1$, így $z$ mindkét csoportban benne van.
- Megfordítva: ha $z^{15} = 1$ és $z^{20} = 1$, akkor
  $$z^5 = z^{20 - 15} = \frac{z^{20}}{z^{15}} = \frac{1}{1} = 1,$$
  vagyis $z$ szükségképpen $5$-ödik egységgyök! *(Általánosabban, mivel $\operatorname{lnko}(15, 20) = 5$, Bézout-tétel miatt $5 = 15u + 20v$ valamely $u, v \in \mathbb{Z}$-re — itt $u = -1, v = 1$ —, tehát $z^5 = (z^{15})^u (z^{20})^v = 1$.)*

A közös elemek halmaza tehát $E_{15} \cap E_{20} = E_5$, az **$5$-ödik egységgyökök csoportja**. $\blacksquare$

---

## 15. feladat

Szorozzuk össze a $8$-adik egységgyököket a $12$-edik egységgyökökkel az összes lehetséges módon. Melyik halmazt kapjuk eredményül?

**Megoldás.**

**A kapott halmaz a $24$-edik egységgyökök halmaza ($E_{24}$, mivel $\operatorname{lkkt}(8, 12) = 24$).**

Jelölje $E_8 \cdot E_{12} = \{a \cdot b \mid a \in E_8,\ b \in E_{12}\}$ a lehetséges szorzatok halmazát. Bizonyítsuk be a kétirányú tartalmazást $E_8 \cdot E_{12} = E_{24}$-re:

1. **($E_8 \cdot E_{12} \subseteq E_{24}$):**
   Legyen $a \in E_8$ és $b \in E_{12}$, azaz $a^8 = 1$ és $b^{12} = 1$. Mivel $\operatorname{lkkt}(8, 12) = 24$, emeljük az $ab$ szorzatot a $24$-edik hatványra:
   $$(ab)^{24} = a^{24} b^{24} = (a^8)^3 (b^{12})^2 = 1^3 \cdot 1^2 = 1.$$
   Tehát minden szorzat $24$-edik egységgyök.

2. **($E_{24} \subseteq E_8 \cdot E_{12}$):**
   Legyen $z = e^{2\pi i k / 24} \in E_{24}$ tetszőleges $24$-edik egységgyök. Vegyük észre, hogy
   $$\frac{1}{24} = \frac{3 - 2}{24} = \frac{1}{8} - \frac{1}{12} \qquad \text{(vagyis } \frac{k}{24} = \frac{k}{8} + \frac{-k}{12}\text{)}.$$
   Ezért
   $$z = e^{2\pi i \frac{k}{24}} = e^{2\pi i \frac{k}{8}} \cdot e^{2\pi i \frac{-k}{12}}.$$
   Itt $a = e^{2\pi i k / 8} \in E_8$ (mert $a^8 = e^{2\pi i k} = 1$) és $b = e^{2\pi i (-k)/12} \in E_{12}$ (mert $b^{12} = e^{-2\pi i k} = 1$). Tehát minden $24$-edik egységgyök előáll egy $8$-adik és egy $12$-edik egységgyök szorzataként.

Így $E_8 \cdot E_{12} = E_{24}$. $\blacksquare$

---

## 16. feladat

Legyenek $m$ és $n$ pozitív egészek. Mik $x^n = 1$ és $x^m = 1$ közös gyökei? Igazoljuk, hogy egy $m$-edik és egy $n$-edik egységgyök szorzata $mn$-edik egységgyök. Milyen $(m, n)$ párokra lesz egy primitív $n$-edik és egy primitív $m$-edik egységgyök szorzata primitív $mn$-edik egységgyök? Hozzuk ki ebből, hogy az Euler-függvény multiplikatív.

**Megoldás.**

### 1. Az $x^n = 1$ és $x^m = 1$ egyenletek közös gyökei

**A közös gyökök pontosan a $d = \operatorname{lnko}(m, n)$-edik egységgyökök ($E_d$).**
- Ha $z^d = 1$, akkor mivel $d \mid n$ és $d \mid m$, azonnal $z^n = (z^d)^{n/d} = 1$ és $z^m = (z^d)^{m/d} = 1$.
- Megfordítva, ha $z^n = 1$ és $z^m = 1$, akkor a Bézout-tétel szerint léteznek $u, v \in \mathbb{Z}$ egészek, amelyekre $d = u n + v m$, ezért
  $$z^d = z^{un + vm} = (z^n)^u (z^m)^v = 1^u \cdot 1^v = 1.$$

### 2. Egy $m$-edik és egy $n$-edik egységgyök szorzata

Ha $\alpha^n = 1$ és $\beta^m = 1$, akkor
$$(\alpha\beta)^{mn} = \alpha^{mn} \beta^{mn} = (\alpha^n)^m (\beta^m)^n = 1^m \cdot 1^n = 1,$$
tehát $\alpha\beta$ valóban $mn$-edik egységgyök.

### 3. Mikor primitív $mn$-edik egységgyök $\alpha\beta$?

Legyen $\alpha$ primitív $n$-edik egységgyök ($o(\alpha) = n$) és $\beta$ primitív $m$-edik egységgyök ($o(\beta) = m$). Állítjuk, hogy $\alpha\beta$ pontosan akkor primitív $mn$-edik egységgyök, ha **$\operatorname{lnko}(m, n) = 1$**!

- **Ha $\operatorname{lnko}(m, n) = d > 1$:** Legyen $L = \operatorname{lkkt}(m, n) = \frac{mn}{d} < mn$. Ekkor $m \mid L$ és $n \mid L$, így
  $$(\alpha\beta)^L = \alpha^L \beta^L = 1 \cdot 1 = 1,$$
  vagyis $o(\alpha\beta) \le L < mn$, tehát $\alpha\beta$ **soha nem lehet** primitív $mn$-edik egységgyök!
- **Ha $\operatorname{lnko}(m, n) = 1$:** Tegyük fel, hogy $(\alpha\beta)^t = 1$ valamely $t \ge 1$-re. Emeljük $m$-edik hatványra:
  $$1 = (\alpha\beta)^{mt} = \alpha^{mt} (\beta^m)^t = \alpha^{mt} \implies n \mid mt.$$
  Mivel $\operatorname{lnko}(m, n) = 1$, ebből $n \mid t$. Hasonlóan $n$-edik hatványra emelve $\beta^{nt} = 1 \implies m \mid nt \implies m \mid t$. Mivel $\operatorname{lnko}(m, n) = 1$ és $n \mid t$ valamint $m \mid t$, szükségképpen $mn \mid t$. Másrészt $(\alpha\beta)^{mn} = 1$, tehát $o(\alpha\beta) = mn$, azaz $\alpha\beta$ **mindig primitív $mn$-edik egységgyök**!

### 4. Az Euler-függvény multiplikativitása

Legyen $\operatorname{lnko}(m, n) = 1$. Jelölje $E_k^*$ a primitív $k$-adik egységgyökök halmazát (tudjuk, hogy $|E_k^*| = \varphi(k)$). Tekintsük a
$$f \colon E_n^* \times E_m^* \to E_{mn}^*, \qquad f(\alpha, \beta) = \alpha\beta$$
leképezést! Az előző pont szerint $f$ jóldefiniált (képe valóban $E_{mn}^*$-ba esik). Mutassuk meg, hogy $f$ **bijekció**:

- **Injektivitás:** Ha $\alpha_1\beta_1 = \alpha_2\beta_2$ ($\alpha_1, \alpha_2 \in E_n^*$, $\beta_1, \beta_2 \in E_m^*$), akkor átrendezve
  $$\frac{\alpha_1}{\alpha_2} = \frac{\beta_2}{\beta_1}.$$
  A bal oldal $n$-edik egységgyök (mivel $(\alpha_1/\alpha_2)^n = 1/1 = 1$), a jobb oldal $m$-edik egységgyök. Az 1. pont szerint tehát közös értékük $\operatorname{lnko}(m, n) = 1$-edik egységgyök, azaz $\frac{\alpha_1}{\alpha_2} = \frac{\beta_2}{\beta_1} = 1$, amiből $\alpha_1 = \alpha_2$ és $\beta_1 = \beta_2$.
- **Szürjektivitás:** Legyen $\gamma \in E_{mn}^*$ tetszőleges primitív $mn$-edik egységgyök. Mivel $\operatorname{lnko}(m, n) = 1$, léteznek $u, v \in \mathbb{Z}$ számok, amelyekre $u m + v n = 1$. Így
  $$\gamma = \gamma^{um + vn} = \underbrace{\gamma^{um}}_{\alpha} \cdot \underbrace{\gamma^{vn}}_{\beta}.$$
  Itt a 11. feladat képletével (mivel $\operatorname{lnko}(mn, um) = m \cdot \operatorname{lnko}(n, u) = m$, hiszen $um \equiv 1 \pmod n \implies \operatorname{lnko}(n, u) = 1$):
  $$o(\alpha) = o(\gamma^{um}) = \frac{mn}{\operatorname{lnko}(mn, um)} = \frac{mn}{m} = n, \qquad o(\beta) = o(\gamma^{vn}) = \frac{mn}{\operatorname{lnko}(mn, vn)} = \frac{mn}{n} = m,$$
  vagyis $\alpha \in E_n^*$ és $\beta \in E_m^*$, és $f(\alpha, \beta) = \gamma$.

Mivel $f$ bijekció az $E_n^* \times E_m^*$ és az $E_{mn}^*$ véges halmazok között, elemszámuk egyenlő:
$$\varphi(mn) = |E_{mn}^*| = |E_n^* \times E_m^*| = |E_n^*| \cdot |E_m^*| = \varphi(n)\,\varphi(m). \ \blacksquare$$

---

## 17. feladat

Számítsuk ki a $\Phi_{15}(x)$ és a $\Phi_{20}(x)$ körosztási polinomokat.

**Megoldás.**

**$\Phi_{15}(x) = x^8 - x^7 + x^5 - x^4 + x^3 - x + 1$, és $\Phi_{20}(x) = x^8 - x^6 + x^4 - x^2 + 1$.**

Használjuk az $x^n - 1 = \prod_{d \mid n} \Phi_d(x)$ faktorizációs tételt!

### 1. $\Phi_{15}(x)$ kiszámítása

A $15$ osztói: $1, 3, 5, 15$, tehát $x^{15} - 1 = \Phi_1(x)\Phi_3(x)\Phi_5(x)\Phi_{15}(x)$. Mivel $x^3 - 1 = \Phi_1(x)\Phi_3(x)$ és $x^5 - 1 = \Phi_1(x)\Phi_5(x)$, kapjuk:
$$\Phi_{15}(x) = \frac{x^{15} - 1}{\Phi_1(x)\Phi_3(x)\Phi_5(x)} = \frac{(x^{15} - 1)(x - 1)}{(x^3 - 1)(x^5 - 1)} = \frac{x^{15} - 1}{x^5 - 1} \cdot \frac{x - 1}{x^3 - 1} = \frac{x^{10} + x^5 + 1}{x^2 + x + 1}.$$
Végezzük el a polinomosztást (vagy egyszerűsítsük $(x^{15} - 1)/(x^3 - 1) = x^{12} + x^9 + x^6 + x^3 + 1$-et $\Phi_5(x) = x^4 + x^3 + x^2 + x + 1$-gyel):
$$(x^{10} + x^5 + 1) : (x^2 + x + 1) = \mathbf{x^8 - x^7 + x^5 - x^4 + x^3 - x + 1}.$$
*(Ellenőrzés szorzással: $(x^2 + x + 1)(x^8 - x^7 + x^5 - x^4 + x^3 - x + 1) = (x^{10} - x^9 + x^7 - x^6 + x^5 - x^3 + x^2) + (x^9 - x^8 + x^6 - x^5 + x^4 - x^2 + x) + (x^8 - x^7 + x^5 - x^4 + x^3 - x + 1) = x^{10} + x^5 + 1$. ✓ Fokszám: $\varphi(15) = 2 \cdot 4 = 8$. ✓)*

### 2. $\Phi_{20}(x)$ kiszámítása

A $20$ osztói: $1, 2, 4, 5, 10, 20$. Vegyük észre, hogy $1, 2, 5, 10$ pontosan a $10$ osztói, $x^{10} - 1 = \Phi_1\Phi_2\Phi_5\Phi_{10}$, így:
$$\Phi_{20}(x) = \frac{x^{20} - 1}{(x^{10} - 1)\,\Phi_4(x)} = \frac{x^{10} + 1}{x^2 + 1}$$
(mivel $\Phi_4(x) = \frac{x^4 - 1}{x^2 - 1} = x^2 + 1$). Helyettesítsük be $u = x^2$-et a mértani összegbe:
$$\frac{u^5 + 1}{u + 1} = u^4 - u^3 + u^2 - u + 1.$$
Visszahelyettesítve $u = x^2$-et:
$$\Phi_{20}(x) = \mathbf{x^8 - x^6 + x^4 - x^2 + 1}.$$
*(Fokszám: $\varphi(20) = \varphi(4)\varphi(5) = 2 \cdot 4 = 8$. ✓)* $\blacksquare$

---

## 18. feladat

A körosztási polinomok együtthatóinak segítségével határozzuk meg a $10$-edik és a $15$-ödik primitív egységgyökök összegét és szorzatát.

**Megoldás.**

**Mind a $10$-edik, mind a $15$-ödik primitív egységgyökök összege $1$, és szorzata is $1$.**

Mivel a $\Phi_n(x)$ körosztási polinom normált, $\varphi(n)$-edfokú polinom, amelynek gyökei **pontosan** a primitív $n$-edik egységgyökök, a Viète-formulák közvetlenül megadják a gyökök összegét és szorzatát:
$$\Phi_n(x) = x^{\varphi(n)} + c_{\varphi(n)-1} x^{\varphi(n)-1} + \dots + c_0 \implies \sum_{\text{prim. } n\text{-edik}} \zeta = -c_{\varphi(n)-1}, \qquad \prod_{\text{prim. } n\text{-edik}} \zeta = (-1)^{\varphi(n)} c_0.$$

1. **A $10$-edik primitív egységgyökök ($\varphi(10) = 4$):**
   Számítsuk ki $\Phi_{10}(x)$-et:
   $$\Phi_{10}(x) = \frac{x^{10} - 1}{\Phi_1(x)\Phi_2(x)\Phi_5(x)} = \frac{x^{10} - 1}{(x^5 - 1)(x + 1)} = \frac{x^5 + 1}{x + 1} = x^4 - x^3 + x^2 - x + 1.$$
   Az együtthatókból: $c_3 = -1$ és $c_0 = 1$, így
   - **összegük:** $-c_3 = -(-1) = \mathbf{1}$;
   - **szorzatuk:** $(-1)^4 c_0 = 1 \cdot 1 = \mathbf{1}$.

2. **A $15$-ödik primitív egységgyökök ($\varphi(15) = 8$):**
   A 17. feladatban meghatároztuk:
   $$\Phi_{15}(x) = x^8 - x^7 + x^5 - x^4 + x^3 - x + 1.$$
   Az együtthatókból: $c_7 = -1$ és $c_0 = 1$, így
   - **összegük:** $-c_7 = -(-1) = \mathbf{1}$;
   - **szorzatuk:** $(-1)^8 c_0 = 1 \cdot 1 = \mathbf{1}$. $\blacksquare$

::: elmelet
**Elméleti háttér — a primitív egységgyökök összege és a Möbius-függvény.** Általánosan igaz, hogy minden $n \ge 1$-re a primitív $n$-edik egységgyökök összege éppen a $\mu(n)$ Möbius-függvény értéke: $\sum_{\operatorname{lnko}(k, n)=1} e^{2\pi i k/n} = \mu(n)$! Valóban, $10 = 2 \cdot 5 \implies \mu(10) = (-1)^2 = 1$, és $15 = 3 \cdot 5 \implies \mu(15) = (-1)^2 = 1$. A szorzat pedig minden $n \ge 3$-ra $+1$ (mert $n \ge 3$-ra $\varphi(n)$ páros és a nem valós gyökök konjugált párokba rendezhetők, vagy $\Phi_n(0) = 1$ miatt $(-1)^{\varphi(n)} \cdot 1 = 1$).
:::

---

## 19. feladat

Igazoljuk, hogy ha $p$ egy prímszám és $k \ge 1$ egész, akkor $\Phi_{p^k}(x) = \Phi_p(x^{p^{k-1}})$.

**Megoldás.**

**1. bizonyítás (a faktorizációs tétellel):**
Mivel $p$ prím, a $p^k$ pozitív osztói pontosan $1, p, p^2, \dots, p^{k-1}, p^k$. Az $x^n - 1 = \prod_{d \mid n} \Phi_d(x)$ faktorizációs tétel szerint:
$$x^{p^k} - 1 = \underbrace{\Big(\prod_{j=0}^{k-1} \Phi_{p^j}(x)\Big)}_{x^{p^{k-1}} - 1} \cdot \Phi_{p^k}(x).$$
Tehát
$$\Phi_{p^k}(x) = \frac{x^{p^k} - 1}{x^{p^{k-1}} - 1} = \frac{\big(x^{p^{k-1}}\big)^p - 1}{x^{p^{k-1}} - 1}.$$
Másrészt $k = 1$-re $\Phi_p(y) = \frac{y^p - 1}{y - 1} = y^{p-1} + y^{p-2} + \dots + y + 1$. Ide $y = x^{p^{k-1}}$-t behelyettesítve pontosan a fenti kifejezést kapjuk:
$$\Phi_{p^k}(x) = \Phi_p\left(x^{p^{k-1}}\right) = x^{(p-1)p^{k-1}} + x^{(p-2)p^{k-1}} + \dots + x^{p^{k-1}} + 1.$$

**2. bizonyítás (a gyökök összehasonlításával):**
Mind a $\Phi_{p^k}(x)$, mind a $\Phi_p\big(x^{p^{k-1}}\big)$ polinom normált, és fokuk megegyezik: $\deg \Phi_{p^k} = \varphi(p^k) = p^{k-1}(p - 1) = \deg \Phi_p\big(x^{p^{k-1}}\big)$. Ezért elég megmutatni, hogy gyökeik megegyeznek (és $\Phi_p(x^{p^{k-1}})$-nek nincs többszörös gyöke):

Egy $z \in \mathbb{C}$ szám pontosan akkor gyöke $\Phi_p\big(x^{p^{k-1}}\big)$-nek, ha $w = z^{p^{k-1}}$ primitív $p$-edik egységgyök, vagyis $w^p = 1$ és $w \neq 1$. Ez pedig azt jelenti, hogy
$$z^{p^k} = 1 \qquad \text{és} \qquad z^{p^{k-1}} \neq 1.$$
Mivel $p$ prím, a $p^k$ maximális valódi osztója pontosan $p^{k-1}$, tehát $z$ rendje pontosan akkor $p^k$, ha $z^{p^k} = 1$, de $z^{p^{k-1}} \neq 1$ — vagyis pontosan akkor, ha $z$ primitív $p^k$-adik egységgyök (ami $\Phi_{p^k}(x)$ gyöke)! A két polinom gyökei tehát ugyanazok a $p^{k-1}(p - 1)$ különböző számok, így a két normált polinom megegyezik. $\blacksquare$

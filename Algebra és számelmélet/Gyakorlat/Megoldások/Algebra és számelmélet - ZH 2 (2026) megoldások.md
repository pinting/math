# Algebra és számelmélet – 2. ZH (2026) – megoldások

### Algebra és számelmélet · Második zárthelyi (2026)

Alapfogalmak és tételek a feladatsorhoz:

- **Kínai maradéktétel és diofantikus egyenletek:** szimultán kongruenciarendszer páronként relatív prím modulusokkal, kiterjesztett euklideszi algoritmus és az $ax + by = c$ egyenlet általános megoldása.
- **Gyűrűk direkt szorzata:** gyűrűaxiómák, nullosztók ($R \times S$ mindig tartalmaz nullosztót, ha $R, S \neq \{0\}$), egységelem és kommutativitás komponensenkénti jellemzése.
- **Determinánsok és lineáris függetlenség:** komplex mátrix determinánsának kifejtése (Laplace-tétel), $\det A \neq 0 \iff$ az oszlopvektorok lineárisan függetlenek.
- **Polinomok $\mathbb{Q}$ fölött:** Schönemann–Eisenstein-kritérium lineáris eltolással ($x \mapsto x - 1$), maradékos osztás $x^2 + 4$-gyel.
- **Hatványkongruenciák és Möbius-inverzió:** kis Fermat-tétel és kitevő-invertálás modulo $p - 1$, von Mangoldt-függvény ($\Lambda(n) = -\sum_{d\mid n} \mu(d)\log d$) és a Möbius-megfordítás multiplikatív alakja.

---

## 1. feladat

A Mikulás szaloncukrokat tesz a gyerekek cipőjébe, ha ötösével osztja szét $2$ marad ki, hatosával $3$, hetesével pedig $4$. Legalább hány szaloncukor van a Mikulás puttonyában?

**Megoldás.**

**A Mikulás puttonyában legalább $\mathbf{207}$ szaloncukor van.**

*Levezetés:*
Jelölje $x \in \mathbb{N}^+$ a szaloncukrok számát! A feladat feltételei a következő szimultán kongruenciarendszert adják:
$$\begin{cases}
x \equiv 2 \pmod 5, \\
x \equiv 3 \pmod 6, \\
x \equiv 4 \pmod 7.
\end{cases}$$

**1. módszer (közös hiány észrevételével):**
Vegyük észre, hogy mindhárom kongruenciában a maradék pontosan $3$-mal kisebb a modulusnál:
$$2 \equiv -3 \pmod 5, \qquad 3 \equiv -3 \pmod 6, \qquad 4 \equiv -3 \pmod 7.$$
Így a rendszer ekvivalens a következővel:
$$5 \mid (x + 3), \qquad 6 \mid (x + 3), \qquad 7 \mid (x + 3).$$
Mivel az $5$, $6$ és $7$ modulusok páronként relatív prímek ($\lnko(5, 6) = \lnko(5, 7) = \lnko(6, 7) = 1$), az $x + 3$ szám pontosan akkor osztható mindhárommal, ha osztható a legkisebb közös többszörösükkel, vagyis a szorzatukkal:
$$\lkkt(5, 6, 7) = 5 \cdot 6 \cdot 7 = 210 \mid (x + 3).$$
Következésképpen
$$x \equiv -3 \equiv 207 \pmod{210},$$
azaz a pozitív megoldások $x = 207 + 210k$ ($k \in \mathbb{N}_0$). A legkisebb pozitív megoldás ($k = 0$): **$x = 207$**.

**2. módszer (a kínai maradéktétel konstrukciós képletével):**
Legyen $M = 5 \cdot 6 \cdot 7 = 210$, a segédmodulusok $M_1 = 42$, $M_2 = 35$, $M_3 = 30$. Keressük meg az $M_i M_i^* \equiv 1 \pmod{m_i}$ inverzeket:
- $42 M_1^* \equiv 2 M_1^* \equiv 1 \pmod 5 \implies M_1^* = 3$,
- $35 M_2^* \equiv 5 M_2^* \equiv -M_2^* \equiv 1 \pmod 6 \implies M_2^* = 5$,
- $30 M_3^* \equiv 2 M_3^* \equiv 1 \pmod 7 \implies M_3^* = 4$.

Így
$$x \equiv 2 \cdot 42 \cdot 3 + 3 \cdot 35 \cdot 5 + 4 \cdot 30 \cdot 4 = 252 + 525 + 480 = 1257 = 5 \cdot 210 + 207 \equiv 207 \pmod{210}.$$

*Ellenőrzés:* $207 = 41 \cdot 5 + 2$, $207 = 34 \cdot 6 + 3$, $207 = 29 \cdot 7 + 4$ ✓.

::: elmelet
**Elméleti háttér — a kínai maradéktétel és az állandó hiány trükkje.**
Ha az $x \equiv a_i \pmod{m_i}$ rendszerben a modulusok páronként relatív prímek, akkor a kínai maradéktétel szerint a megoldás egyértelmű modulo $M = \prod m_i$. Amikor minden $i$-re $m_i - a_i = c$ ugyanaz a konstans, a rendszer azonnal az $x \equiv -c \pmod M$ egyetlen kongruenciára redukálódik, így elkerülhető a hosszú inverzkeresés.
:::

---

## 2. feladat

Legyenek $R \neq \{0\}$ és $S \neq \{0\}$ tetszőleges gyűrűk. Az $R \times S = \{(r, s) : r \in R,\, s \in S\}$ halmazon a műveleteket pontonként végezzük, azaz tetszőleges $r_0, r_1 \in R$ és $s_0, s_1 \in S$-re
$$(r_0, s_0) + (r_1, s_1) \stackrel{\text{def.}}{=} (r_0 + r_1,\, s_0 + s_1), \qquad (r_0, s_0) \cdot (r_1, s_1) \stackrel{\text{def.}}{=} (r_0 r_1,\, s_0 s_1).$$
Igazoljuk, hogy $(R \times S, +, \cdot)$ nem nullosztómentes gyűrű, pontosan akkor egységelemes, illetve kommutatív, ha megfelelően $R$ és $S$ egységelemes, kommutatív.

**Megoldás.**

Jelölje $0_R$ az $R$, illetve $0_S$ az $S$ gyűrű nullelemét. Mivel a $+$ és $\cdot$ műveletek koordinátánként $R$-ben, illetve $S$-ben zártak, mindkét művelet jól definiált belső művelet $R \times S$-en.

### 1. $(R \times S, +, \cdot)$ gyűrű

Ellenőrizzük a gyűrűaxiómákat tetszőleges $(r_0, s_0), (r_1, s_1), (r_2, s_2) \in R \times S$ elemekre:
- **Az összeadás asszociatív:**
  $$\bigl((r_0, s_0) + (r_1, s_1)\bigr) + (r_2, s_2) = \bigl((r_0 + r_1) + r_2,\, (s_0 + s_1) + s_2\bigr) = \bigl(r_0 + (r_1 + r_2),\, s_0 + (s_1 + s_2)\bigr) = (r_0, s_0) + \bigl((r_1, s_1) + (r_2, s_2)\bigr),$$
  hiszen az összeadás asszociatív $R$-ben és $S$-ben is.
- **Az összeadás kommutatív:**
  $$(r_0, s_0) + (r_1, s_1) = (r_0 + r_1,\, s_0 + s_1) = (r_1 + r_0,\, s_1 + s_0) = (r_1, s_1) + (r_0, s_0).$$
- **Nullelem:** Az $(0_R, 0_S) \in R \times S$ elem nullelem, mert
  $$(r_0, s_0) + (0_R, 0_S) = (r_0 + 0_R,\, s_0 + 0_S) = (r_0, s_0).$$
- **Ellentett:** Minden $(r_0, s_0) \in R \times S$ elem ellentettje $(-r_0, -s_0) \in R \times S$, hiszen
  $$(r_0, s_0) + (-r_0, -s_0) = (r_0 + (-r_0),\, s_0 + (-s_0)) = (0_R, 0_S).$$
  Így $(R \times S, +)$ Abel-csoport.
- **A szorzás asszociatív:**
  $$\bigl((r_0, s_0) \cdot (r_1, s_1)\bigr) \cdot (r_2, s_2) = \bigl((r_0 r_1) r_2,\, (s_0 s_1) s_2\bigr) = \bigl(r_0 (r_1 r_2),\, s_0 (s_1 s_2)\bigr) = (r_0, s_0) \cdot \bigl((r_1, s_1) \cdot (r_2, s_2)\bigr).$$
- **Bal- és jobboldali disztributivitás:**
  $$\begin{aligned}
  (r_0, s_0) \cdot \bigl((r_1, s_1) + (r_2, s_2)\bigr) &= \bigl(r_0(r_1 + r_2),\, s_0(s_1 + s_2)\bigr) = (r_0 r_1 + r_0 r_2,\, s_0 s_1 + s_0 s_2) \\
  &= (r_0, s_0)(r_1, s_1) + (r_0, s_0)(r_2, s_2), \\
  \bigl((r_1, s_1) + (r_2, s_2)\bigr) \cdot (r_0, s_0) &= \bigl((r_1 + r_2)r_0,\, (s_1 + s_2)s_0\bigr) = (r_1 r_0 + r_2 r_0,\, s_1 s_0 + s_2 s_0) \\
  &= (r_1, s_1)(r_0, s_0) + (r_2, s_2)(r_0, s_0).
  \end{aligned}$$

Tehát $(R \times S, +, \cdot)$ valóban **gyűrű**.

### 2. $(R \times S, +, \cdot)$ nem nullosztómentes

Mivel $R \neq \{0_R\}$ és $S \neq \{0_S\}$, léteznek $r \in R \setminus \{0_R\}$ és $s \in S \setminus \{0_S\}$ nemnulla elemek. Tekintsük az $(r, 0_S)$ és $(0_R, s)$ elemeket $R \times S$-ben:
- $(r, 0_S) \neq (0_R, 0_S)$ (mivel $r \neq 0_R$),
- $(0_R, s) \neq (0_R, 0_S)$ (mivel $s \neq 0_S$),
- ugyanakkor a szorzatuk:
  $$(r, 0_S) \cdot (0_R, s) = (r \cdot 0_R,\, 0_S \cdot s) = (0_R, 0_S).$$
Két nemnulla elem szorzata tehát a nullelem, így $R \times S$ **nem nullosztómentes**.

### 3. Egységelem létezése

Állítás: $R \times S$ pontosan akkor egységelemes, ha $R$ és $S$ is egységelemes.
- **$(\Leftarrow)$** Ha $1_R \in R$ és $1_S \in S$ egységelemek, akkor $(1_R, 1_S) \in R \times S$ egységelem $R \times S$-ben, mert minden $(r, s) \in R \times S$-re
  $$(r, s)(1_R, 1_S) = (r \cdot 1_R,\, s \cdot 1_S) = (r, s) = (1_R \cdot r,\, 1_S \cdot s) = (1_R, 1_S)(r, s).$$
- **$(\Rightarrow)$** Tegyük fel, hogy $(e_R, e_S) \in R \times S$ egységelem. Ekkor tetszőleges $r \in R$ és $s \in S$ esetén
  $$(r, s) = (r, s)(e_R, e_S) = (r e_R,\, s e_S) \quad\text{és}\quad (r, s) = (e_R, e_S)(r, s) = (e_R r,\, e_S s).$$
  A rendezett párok egyenlőségéből komponensenként $r e_R = e_R r = r$ minden $r \in R$-re és $s e_S = e_S s = s$ minden $s \in S$-re. Tehát $e_R$ egységelem $R$-ben és $e_S$ egységelem $S$-ben. *(Mivel $R \neq \{0\}, S \neq \{0\}$, ha a definíció megköveteli az $1 \neq 0$ feltételt, az is automatikusan teljesül mindkét irányban.)*

### 4. Kommutativitás

Állítás: $R \times S$ pontosan akkor kommutatív, ha $R$ és $S$ is kommutatív.
- **$(\Leftarrow)$** Ha $R$ és $S$ kommutatív, akkor tetszőleges $(r_0, s_0), (r_1, s_1) \in R \times S$-re
  $$(r_0, s_0)(r_1, s_1) = (r_0 r_1,\, s_0 s_1) = (r_1 r_0,\, s_1 s_0) = (r_1, s_1)(r_0, s_0).$$
- **$(\Rightarrow)$** Ha $R \times S$ kommutatív, akkor tetszőleges $r_0, r_1 \in R$ és $s_0, s_1 \in S$ esetén
  $$(r_0 r_1,\, s_0 s_1) = (r_0, s_0)(r_1, s_1) = (r_1, s_1)(r_0, s_0) = (r_1 r_0,\, s_1 s_0).$$
  Komponensenként $r_0 r_1 = r_1 r_0$ ($\forall r_0, r_1 \in R$) és $s_0 s_1 = s_1 s_0$ ($\forall s_0, s_1 \in S$), tehát $R$ és $S$ is kommutatív. $\blacksquare$

::: elmelet
**Elméleti háttér — gyűrűk direkt szorzata és a kínai maradéktétel.**
A direkt szorzat a gyűrűk egyik legalapvetőbb konstrukciója: a kínai maradéktétel gyűrűelméleti megfogalmazása például éppen az, hogy $\lnko(m, n) = 1$ esetén $\mathbb{Z}_{mn} \cong \mathbb{Z}_m \times \mathbb{Z}_n$. A feladat egyben azt is megmutatja, hogy két nemtriviális test (vagy integritástartomány) direkt szorzata sosem test és sosem integritástartomány, hiszen a $(1, 0) \cdot (0, 1) = (0, 0)$ szorzat mindig nullosztót ad!
:::

---

## 3. feladat

a) (6 pont) Számoljuk ki az alábbi determináns értékét:
$$\begin{vmatrix}
i & 1 + 2i & 0 & 0 \\
2 & 1 + i & 0 & 1 + 3i \\
0 & 3 & 2 + i & 0 \\
0 & 0 & i & 3 + i
\end{vmatrix}.$$

b) (4 pont) Függetlenek-e az oszlopok?

**Megoldás.**

**a) A determináns értéke: $\mathbf{-3 - 39i}$.**

*Levezetés:*
Jelölje $A$ a mátrixot. A harmadik oszlopban két nulla is szerepel, ezért fejtsük ki $\det A$-t a **3. oszlop** szerint (Laplace-féle kifejtési tétel):
- Az $a_{3,3} = 2 + i$ elem előjele $(-1)^{3+3} = +1$,
- az $a_{4,3} = i$ elem előjele $(-1)^{4+3} = -1$.

Így:
$$\det A = (2 + i) \underbrace{\begin{vmatrix}
i & 1 + 2i & 0 \\
2 & 1 + i & 1 + 3i \\
0 & 0 & 3 + i
\end{vmatrix}}_{D_1} - i \underbrace{\begin{vmatrix}
i & 1 + 2i & 0 \\
2 & 1 + i & 1 + 3i \\
0 & 3 & 0
\end{vmatrix}}_{D_2}.$$

1. **A $D_1$ determináns kiszámítása:**
   Fejtsük ki $D_1$-et a 3. sora szerint (egyetlen nemnulla eleme a $3 + i$ a $(3,3)$ pozícióban, előjele $(-1)^{3+3} = +1$):
   $$D_1 = (3 + i) \begin{vmatrix} i & 1 + 2i \\ 2 & 1 + i \end{vmatrix}.$$
   A $2 \times 2$-es determináns értéke:
   $$\begin{vmatrix} i & 1 + 2i \\ 2 & 1 + i \end{vmatrix} = i(1 + i) - 2(1 + 2i) = (i - 1) - (2 + 4i) = -3 - 3i.$$
   Ezt szorozva $(3 + i)$-vel:
   $$D_1 = (3 + i)(-3 - 3i) = -9 - 9i - 3i - 3i^2 = -9 - 12i + 3 = -6 - 12i.$$
   Ezért az első tag:
   $$(2 + i) D_1 = (2 + i)(-6 - 12i) = -12 - 24i - 6i - 12i^2 = -12 - 30i + 12 = -30i.$$

2. **A $D_2$ determináns kiszámítása:**
   Fejtsük ki $D_2$-t a 3. sora szerint (egyetlen nemnulla eleme a $3$ a $(3,2)$ pozícióban, előjele $(-1)^{3+2} = -1$):
   $$D_2 = -3 \begin{vmatrix} i & 0 \\ 2 & 1 + 3i \end{vmatrix} = -3 \cdot i(1 + 3i) = -3(i + 3i^2) = -3(-3 + i) = 9 - 3i.$$
   Ezért a második tag:
   $$-i D_2 = -i(9 - 3i) = -9i + 3i^2 = -3 - 9i.$$

3. **A két tag összege:**
   $$\det A = -30i + (-3 - 9i) = \mathbf{-3 - 39i}.$$

---

**b) Igen, a mátrix oszlopai lineárisan függetlenek.**

*Indoklás:*
Egy négyzetes ($4 \times 4$-es) mátrix oszlopvektorai pontosan akkor lineárisan függetlenek (itt $\mathbb{C}^4$-ben, $\mathbb{C}$ fölött), ha a mátrix determinánsa nem nulla. Mivel
$$\det A = -3 - 39i \neq 0,$$
az $A$ mátrix reguláris, így a $4$ oszlopvektor **lineárisan független**.

::: elmelet
**Elméleti háttér — Laplace-kifejtés és regularitási ekvivalenciák.**
Determinánsszámításnál mindig a legtöbb nullát tartalmazó sor vagy oszlop mentén érdemes kifejteni (itt a 3. oszlop, majd a két $3 \times 3$-as aldetermináns 3. sora egyetlen lépésben $2 \times 2$-esekre redukálta a feladatot). Egy $A \in K^{n \times n}$ mátrixra ekvivalens: $\det A \neq 0 \iff A$ invertálható $\iff \operatorname{rg}(A) = n \iff A$ oszlopai (ill. sorai) lineárisan függetlenek $K^n$-ben.
:::

---

## 4. feladat

a) (5 pont) Mi a $13x + 21y = 50$ diofantikus egyenlet összes megoldása?

b) (5 pont) Igazoljuk a következő azonosságot:
$$\Lambda(n) = -\sum_{d \mid n} \mu(d) \log d.$$

**Megoldás.**

**a) Az összes egész megoldás:**
$$\mathbf{x = -1 + 21k, \qquad y = 3 - 13k \qquad (k \in \mathbb{Z}).}$$

*Levezetés:*
1. **Megoldhatóság és kiterjesztett euklideszi algoritmus:**
   Számítsuk ki $\lnko(13, 21)$-et az euklideszi algoritmussal:
   $$\begin{aligned}
   21 &= 1 \cdot 13 + 8, \\
   13 &= 1 \cdot 8 + 5, \\
   8  &= 1 \cdot 5 + 3, \\
   5  &= 1 \cdot 3 + 2, \\
   3  &= 1 \cdot 2 + 1, \\
   2  &= 2 \cdot 1 + 0.
   \end{aligned}$$
   Így $\lnko(13, 21) = 1$, és mivel $1 \mid 50$, az egyenletnek van egész megoldása.

2. **Bézout-előállítás (visszahelyettesítés):**
   $$\begin{aligned}
   1 &= 3 - 2 = 3 - (5 - 3) = 2 \cdot 3 - 5 \\
     &= 2(8 - 5) - 5 = 2 \cdot 8 - 3 \cdot 5 \\
     &= 2 \cdot 8 - 3(13 - 8) = 5 \cdot 8 - 3 \cdot 13 \\
     &= 5(21 - 13) - 3 \cdot 13 = 5 \cdot 21 - 8 \cdot 13.
   \end{aligned}$$
   Tehát $13 \cdot (-8) + 21 \cdot 5 = 1$.

3. **Partikuláris és általános megoldás:**
   Szorozzuk meg a Bézout-egyenlőséget $50$-nel:
   $$13 \cdot (-400) + 21 \cdot 250 = 50,$$
   így $(x_0, y_0) = (-400, 250)$ egy partikuláris megoldás. Mivel $\lnko(13, 21) = 1$, a $13(x - x_0) = -21(y - y_0)$ egyenletből $21 \mid (x - x_0)$, tehát az összes megoldás:
   $$x = -400 + 21t, \qquad y = 250 - 13t \qquad (t \in \mathbb{Z}).$$
   Egyszerűbb alakot kapunk a $t = 19 + k$ ($k \in \mathbb{Z}$) eltolással (mivel $-400 + 19 \cdot 21 = -400 + 399 = -1$ és $250 - 19 \cdot 13 = 250 - 247 = 3$):
   $$x = -1 + 21k, \qquad y = 3 - 13k \qquad (k \in \mathbb{Z}).$$

*Ellenőrzés:* $13(-1 + 21k) + 21(3 - 13k) = -13 + 63 + (273 - 273)k = 50$ ✓.

---

**b) A von Mangoldt-azonosság bizonyítása:**

Emlékezzünk a **von Mangoldt-függvény** definíciójára:
$$\Lambda(n) = \begin{cases}
\log p, & \text{ha } n = p^\alpha \text{ ($p$ prím, $\alpha \ge 1$)}, \\
0, & \text{egyébként.}
\end{cases}$$

1. **Összegzési azonosság ($\sum_{d \mid n} \Lambda(d) = \log n$):**
   - Ha $n = 1$, akkor $\sum_{d \mid 1} \Lambda(d) = \Lambda(1) = 0 = \log 1$.
   - Ha $n > 1$, írjuk fel $n$ prímtényezős felbontását: $n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_r^{\alpha_r}$ ($p_i$ különböző prímek, $\alpha_i \ge 1$). Az $n$ osztói közül $\Lambda(d)$ pontosan a $d = p_i^j$ ($1 \le i \le r$, $1 \le j \le \alpha_i$) prímhatvány-osztókon nemnulla, ahol értéke $\log p_i$. Ezért:
     $$\sum_{d \mid n} \Lambda(d) = \sum_{i=1}^{r} \sum_{j=1}^{\alpha_i} \Lambda(p_i^j) = \sum_{i=1}^{r} \alpha_i \log p_i = \log\!\left(\prod_{i=1}^{r} p_i^{\alpha_i}\right) = \log n.$$

2. **Möbius-féle megfordítási formula alkalmazása:**
   A $g(n) = \log n = \sum_{d \mid n} \Lambda(d)$ összefüggésre alkalmazva a Möbius-inverziót, minden $n \ge 1$-re:
   $$\Lambda(n) = \sum_{d \mid n} \mu(d) \log\!\left(\frac{n}{d}\right) = \sum_{d \mid n} \mu(d) (\log n - \log d) = \log n \sum_{d \mid n} \mu(d) - \sum_{d \mid n} \mu(d) \log d.$$

3. **Az első tag eltűnése minden $n \ge 1$-re:**
   - Ha $n > 1$, akkor a Möbius-függvény alaptulajdonsága szerint $\sum_{d \mid n} \mu(d) = 0$, így az első tag $0$.
   - Ha $n = 1$, akkor $\log 1 = 0$, tehát az első tag szintén $0$ (és $\Lambda(1) = 0 = -\mu(1)\log 1$).

Következésképpen minden $n \in \mathbb{N}^+$ esetén:
$$\Lambda(n) = -\sum_{d \mid n} \mu(d) \log d. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — a $\Lambda = \mu * \log$ konvolúció és a Dirichlet-sorok.**
Dirichlet-konvolúcióval az első lépés röviden $\Lambda * \mathbf{1} = \log$, amiből $\mu$-vel konvolválva $\Lambda = \mu * \log$. A $\log n \sum_{d\mid n}\mu(d) = \log n \cdot \varepsilon(n)$ tag azért tűnik el minden $n$-re, mert $\varepsilon(n)$ csak $n = 1$-re nemnulla, de éppen ott $\log 1 = 0$! Ezt az azonosságot a prímszámtétel elemi bizonyításában és a $-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$ sor kezelésénél is alapvetően használják.
:::

---

## 5. feladat

a) (6 pont) Bizonyítsuk, hogy az $f(x) = x^4 + 4x^3 - 4x^2 - x + 11$ polinom irreducibilis $\mathbb{Q}$ fölött.

b) (4 pont) Milyen maradékot ad $f(x)$ az $x^2 + 4$ polinommal osztva $\mathbb{Q}$ fölött?

**Megoldás.**

**a) $f(x)$ irreducibilis $\mathbb{Q}$ fölött.**

*1. bizonyítás (Schönemann–Eisenstein-kritérium $x \mapsto x - 1$ eltolással):*
Egy $f(x) \in \mathbb{Q}[x]$ polinom pontosan akkor irreducibilis $\mathbb{Q}$ fölött, ha az $x \mapsto x - 1$ lineáris helyettesítéssel kapott $g(x) = f(x - 1)$ polinom irreducibilis $\mathbb{Q}$ fölött (mert $f = uv \iff f(x-1) = u(x-1)v(x-1)$ fokszámtartóan).

Számítsuk ki $g(x) = f(x - 1)$-et:
$$\begin{aligned}
g(x) &= (x - 1)^4 + 4(x - 1)^3 - 4(x - 1)^2 - (x - 1) + 11 \\
     &= (x^4 - 4x^3 + 6x^2 - 4x + 1) + (4x^3 - 12x^2 + 12x - 4) + (-4x^2 + 8x - 4) + (-x + 1) + 11 \\
     &= x^4 + 0 \cdot x^3 - 10x^2 + 15x + 5 \\
     &= x^4 - 10x^2 + 15x + 5.
\end{aligned}$$
*(Az $x^3$-os tag eltűnése a $4/4 = 1$-es eltolás miatt természetesen megkönnyíti a számolást!)*

Alkalmazzuk $g(x) = a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0 \in \mathbb{Z}[x]$-re a **Schönemann–Eisenstein-kritériumot** a $p = 5$ prímszámmal:
- $5 \nmid a_4 = 1$,
- $5 \mid a_3 = 0$, $5 \mid a_2 = -10$, $5 \mid a_1 = 15$, $5 \mid a_0 = 5$,
- $5^2 = 25 \nmid a_0 = 5$.

A Schönemann–Eisenstein-kritérium szerint $g(x)$ irreducibilis $\mathbb{Q}$ fölött, következésképpen $f(x) = g(x + 1)$ is **irreducibilis $\mathbb{Q}$ fölött**. $\blacksquare$

*(2. bizonyítás — redukció modulo $2$:*
$f(x) \in \mathbb{Z}[x]$ főpolinom, amely modulo $2$ az $\overline{f}(x) = x^4 + x + 1 \in \mathbb{F}_2[x]$ polinomra redukálódik.
- Nincs gyöke $\mathbb{F}_2$-ben: $\overline{f}(0) = 1$, $\overline{f}(1) = 1 + 1 + 1 = 1 \neq 0$, tehát nincs elsőfokú tényezője.
- $\mathbb{F}_2[x]$-ben az egyetlen irreducibilis másodfokú polinom az $x^2 + x + 1$, amelynek négyzete $(x^2 + x + 1)^2 = x^4 + x^2 + 1 \neq \overline{f}(x)$ $\mathbb{F}_2$-ben.
Így $\overline{f}(x)$ irreducibilis $\mathbb{F}_2[x]$-ben, amiből következik, hogy $f(x)$ irreducibilis $\mathbb{Q}[x]$-ben.)*

---

**b) A keresett osztási maradék: $\mathbf{-17x + 43}$.**

*1. módszer (polinomosztás):*
Osszuk el $f(x) = x^4 + 4x^3 - 4x^2 - x + 11$-et $x^2 + 4$-gyel lépésről lépésre:
1. $x^4 : x^2 = x^2$. Kivonva $x^2(x^2 + 4) = x^4 + 4x^2$-et: marad $4x^3 - 8x^2 - x + 11$.
2. $4x^3 : x^2 = 4x$. Kivonva $4x(x^2 + 4) = 4x^3 + 16x$-et: marad $-8x^2 - 17x + 11$.
3. $(-8x^2) : x^2 = -8$. Kivonva $-8(x^2 + 4) = -8x^2 - 32$-t: marad $-17x + 43$.

Így:
$$x^4 + 4x^3 - 4x^2 - x + 11 = (x^2 + 4)(x^2 + 4x - 8) + (-17x + 43).$$
Mivel $\deg(-17x + 43) = 1 < 2 = \deg(x^2 + 4)$, a maradék egyértelműen $-17x + 43$.

*2. módszer (polinomkongruenciával vagy $x = 2i$ behelyettesítéssel):*
Modulo $x^2 + 4$ teljesül $x^2 \equiv -4$, amiből $x^3 \equiv -4x$ és $x^4 \equiv (-4)^2 = 16$:
$$f(x) \equiv 16 + 4(-4x) - 4(-4) - x + 11 = 16 - 16x + 16 - x + 11 = -17x + 43 \pmod{x^2 + 4}.$$
*(Vagy $f(2i) = 16 - 32i + 16 - 2i + 11 = 43 - 34i = a(2i) + b \implies a = -17, b = 43$ ✓.)*

::: elmelet
**Elméleti háttér — az $x \mapsto x - c$ eltolás megtalálása.**
Ha egy $x^4 + a_3 x^3 + \dots$ főpolinomnál Eisenstein-eltolást keresünk, az egyik leggyorsabb próba az $x^3$-os tag kioltása ($x \mapsto x - \frac{a_3}{4}$, itt $x \mapsto x - 1$), illetve a kis prímek szerinti redukció ($\bmod\ 2, 3, 5$). Itt ráadásul $f(x) \equiv (x + 1)^4 \pmod 5$ — pontosan ezért változtatta $x \mapsto x - 1$ az összes nem főegyütthatót $5$-tel oszthatóvá!
:::

---

## 6. feladat

Adjuk meg a $-8x^{25} \equiv 5 \pmod{17}$ kongruencia megoldását.

**Megoldás.**

**A kongruencia egyetlen megoldása modulo $17$: $\mathbf{x \equiv 7 \pmod{17}}$** (azaz $x = 7 + 17k$, $k \in \mathbb{Z}$).

*Levezetés:*
1. **Szabaduljunk meg az $x^{25}$ együtthatójától:**
   Mivel $17$ prímszám és $2 \cdot (-8) = -16 \equiv 1 \pmod{17}$, szorozzuk meg a kongruencia mindkét oldalát $2$-vel (ez ekvivalens átalakítás, hiszen $\lnko(2, 17) = 1$):
   $$x^{25} \equiv 2 \cdot 5 = 10 \pmod{17}.$$

2. **A kitevő redukálása a kis Fermat-tétellel:**
   Mivel $10 \not\equiv 0 \pmod{17}$, bármely megoldásra $x \not\equiv 0 \pmod{17}$, azaz $\lnko(x, 17) = 1$. A kis Fermat-tétel értelmében $x^{16} \equiv 1 \pmod{17}$, így:
   $$x^{25} = x^{16} \cdot x^9 \equiv x^9 \pmod{17}.$$
   A kongruencia tehát ekvivalens az
   $$x^9 \equiv 10 \pmod{17}$$
   kongruenciával.

3. **A $9$-edik hatvány invertálása modulo $16$:**
   Mivel $\lnko(9, 16) = 1$, a $9$-nek létezik multiplikatív inverze modulo $16$: éppen önmaga, hiszen
   $$9 \cdot 9 = 81 = 5 \cdot 16 + 1 \equiv 1 \pmod{16}.$$
   Emeljük a kongruencia mindkét oldalát a $9$-edik hatványra (ez az $x \not\equiv 0 \pmod{17}$ elemeken ekvivalens átalakítás, mert a $9$-edik hatványozás bijekció $\mathbb{Z}_{17}^\times$-en):
   $$(x^9)^9 \equiv 10^9 \pmod{17}.$$
   A bal oldal a kis Fermat-tétel miatt:
   $$x^{81} = (x^{16})^5 \cdot x \equiv 1^5 \cdot x = x \pmod{17}.$$

4. **$10^9 \bmod 17$ kiszámítása ismételt négyzetre emeléssel:**
   $$\begin{aligned}
   10^2 &= 100 = 5 \cdot 17 + 15 \equiv -2 \pmod{17}, \\
   10^4 &\equiv (-2)^2 = 4 \pmod{17}, \\
   10^8 &\equiv 4^2 = 16 \equiv -1 \pmod{17}, \\
   10^9 &= 10^8 \cdot 10 \equiv (-1) \cdot 10 = -10 \equiv 7 \pmod{17}.
   \end{aligned}$$
   Tehát $x \equiv 7 \pmod{17}$.

*Ellenőrzés:*
$7^2 = 49 \equiv -2 \pmod{17}$, $7^4 \equiv 4$, $7^8 \equiv -1$, így $7^{25} \equiv 7^9 = 7^8 \cdot 7 \equiv -7 \equiv 10 \pmod{17}$, és $-8 \cdot 10 = -80 = -5 \cdot 17 + 5 \equiv 5 \pmod{17}$ ✓.

::: elmelet
**Elméleti háttér — az $x^k \equiv a \pmod p$ binom kongruencia, amikor $\lnko(k, p - 1) = 1$.**
Ha $p$ prím és $\lnko(k, p - 1) = 1$, akkor az $x \mapsto x^k$ leképezés bijekció $\mathbb{Z}_p^\times$-en (éppen ez az RSA-titkosítás matematikai magja is!): az inverz leképezést az $x \mapsto x^d$ adja, ahol $kd \equiv 1 \pmod{p - 1}$. Így minden $a \not\equiv 0 \pmod p$ esetén pontosan egy megoldás van modulo $p$, mégpedig $x \equiv a^d \pmod p$ — primitív gyök keresésére nincs is szükség!
:::

---

## 7. feladat

Legyenek $f, g : \mathbb{N} \to \mathbb{C}$ számelméleti függvények, $f(n), g(n) > 0$ minden $n$ természetes számra. Lássuk be, hogy
$$g(n) = \prod_{d \mid n} f(d) \iff f(n) = \prod_{d \mid n} g(d)^{\mu(n/d)}.$$

**Megoldás.**

*(Itt a számelméleti függvényeknél szokásos módon $\mathbb{N} = \{1, 2, 3, \dots\}$ a pozitív egészek halmaza.)*

### 1. bizonyítás (logaritmizálással és az additív Möbius-inverzióval)

Mivel $f(n) > 0$ és $g(n) > 0$ minden $n \in \mathbb{N}$-re, $f(n)$ és $g(n)$ pozitív valós számok, ezért mindkettőnek jól definiált a természetes logaritmusa. Definiáljuk az
$$F(n) = \log f(n), \qquad G(n) = \log g(n) \qquad (n \in \mathbb{N})$$
valós értékű számelméleti függvényeket!

Mivel a $\log : (0, +\infty) \to \mathbb{R}$ függvény szigorúan monoton bijekció (inverze az $\exp$), és teljesülnek a $\log(ab) = \log a + \log b$ és $\log(a^c) = c\log a$ azonosságok ($a, b > 0$, $c \in \mathbb{R}$), minden $n \in \mathbb{N}$-re fennállnak az alábbi ekvivalenciák:
$$g(n) = \prod_{d \mid n} f(d) \iff \log g(n) = \sum_{d \mid n} \log f(d) \iff G(n) = \sum_{d \mid n} F(d),$$
valamint
$$f(n) = \prod_{d \mid n} g(d)^{\mu(n/d)} \iff \log f(n) = \sum_{d \mid n} \mu\!\left(\frac{n}{d}\right) \log g(d) \iff F(n) = \sum_{d \mid n} \mu\!\left(\frac{n}{d}\right) G(d).$$

Az additív **Möbius-féle megfordítási tétel** szerint pontosan akkor teljesül $G(n) = \sum_{d \mid n} F(d)$ minden $n \in \mathbb{N}$-re, ha $F(n) = \sum_{d \mid n} \mu\!\left(\frac{n}{d}\right) G(d)$ minden $n \in \mathbb{N}$-re. Ezzel a kívánt ekvivalenciát beláttuk. $\blacksquare$

### 2. bizonyítás (közvetlen számolás a $\sum_{k \mid m} \mu(k) = \varepsilon(m)$ azonossággal)

Az ekvivalencia az additív tétel idézése nélkül, közvetlenül is igazolható az
$$\sum_{k \mid m} \mu(k) = \varepsilon(m) = \begin{cases} 1, & \text{ha } m = 1, \\ 0, & \text{ha } m > 1 \end{cases}$$
alapazonossággal:

- **$(\Rightarrow)$** Ha $g(d) = \prod_{t \mid d} f(t)$ minden $d$-re, akkor helyettesítsük be a jobb oldalba:
  $$\prod_{d \mid n} g(d)^{\mu(n/d)} = \prod_{d \mid n} \left(\prod_{t \mid d} f(t)\right)^{\mu(n/d)} = \prod_{t \mid n} \prod_{\substack{d \mid n \\ t \mid d}} f(t)^{\mu(n/d)}.$$
  Rögzített $t \mid n$ mellett írjuk a $d$ osztót $d = n/k$ alakban; ekkor $t \mid d \iff t \mid \frac{n}{k} \iff k \mid \frac{n}{t}$, tehát a belső szorzatban $f(t)$ kitevője pontosan $\sum_{k \mid (n/t)} \mu(k) = \varepsilon\!\left(\frac{n}{t}\right)$:
  $$\prod_{d \mid n} g(d)^{\mu(n/d)} = \prod_{t \mid n} f(t)^{\sum_{k \mid (n/t)} \mu(k)} = \prod_{t \mid n} f(t)^{\varepsilon(n/t)} = f(n)^1 \cdot \prod_{\substack{t \mid n \\ t < n}} f(t)^0 = f(n).$$

- **$(\Leftarrow)$** Megfordítva, ha $f(d) = \prod_{t \mid d} g(t)^{\mu(d/t)}$ minden $d$-re, akkor:
  $$\prod_{d \mid n} f(d) = \prod_{d \mid n} \prod_{t \mid d} g(t)^{\mu(d/t)} = \prod_{t \mid n} g(t)^{\sum_{\substack{d \mid n \\ t \mid d}} \mu(d/t)}.$$
  Az $m = d/t$ helyettesítéssel $d \mid n$ és $t \mid d$ pontosan akkor teljesül, ha $m \mid \frac{n}{t}$, így a kitevő ismét $\sum_{m \mid (n/t)} \mu(m) = \varepsilon\!\left(\frac{n}{t}\right)$, ahonnan:
  $$\prod_{d \mid n} f(d) = \prod_{t \mid n} g(t)^{\varepsilon(n/t)} = g(n). \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — a multiplikatív Möbius-inverzió alkalmazása a körosztási polinomokra.**
A feladatban szereplő $f(n), g(n) > 0$ feltétel biztosítja, hogy a logaritmizálás gond nélkül elvégezhető (valós logaritmussal, többértékűség nélkül). Maga a 2. (közvetlen) bizonyítás azonban tetszőleges kommutatív csoportban (pl. a racionális függvények multiplikatív csoportjában) is működik — ennek híres alkalmazása a körosztási polinomok zárt képlete:
$$x^n - 1 = \prod_{d \mid n} \Phi_d(x) \iff \Phi_n(x) = \prod_{d \mid n} \left(x^d - 1\right)^{\mu(n/d)}.$$
:::

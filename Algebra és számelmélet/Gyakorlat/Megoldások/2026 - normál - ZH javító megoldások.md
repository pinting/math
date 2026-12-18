# 2026 - normál - ZH javító megoldások

Alapfogalmak és tételek a feladatsorhoz:

- **Teljes indukció és kongruenciák:** oszthatósági állítások bizonyítása indukcióval, illetve a $12^2 = 144 \equiv 11 \pmod{133}$ kongruencia közvetlen alkalmazásával.
- **Komplex mátrixok determinánsa és inverze:** Laplace-féle kifejtési tétel és Gauss–Jordan-elimináció $[A \mid I] \to [I \mid A^{-1}]$ a komplex test ($\mathbb{C}$) fölött.
- **Egységgyökök rendje és csoportaxiómák:** az $n$-edik egységgyökök $\varepsilon_k = e^{2\pi i k/n}$ rendje $\frac{n}{\lnko(n, k)}$; az $5$-ödik egységgyökök ciklikus csoportot alkotnak a komplex szorzásra nézve.
- **Kínai maradéktétel (CRT):** relatív prím modulusokra bontott kongruenciarendszer egyértelmű megoldhatósága modulo $pq$.
- **Polinomok gyökmultiplicitása és Viète-formulák:** többszörös gyök meghatározása ismételt Horner-elrendezéssel; a gyökök négyzet- és reciprokösszege az elemi szimmetrikus polinomok segítségével.
- **Kvadratikus reciprocitás:** Gauss kvadratikus reciprocitási tétele a $\left(\frac{3}{p}\right)$ Legendre-szimbólum meghatározására a $p \bmod 12$ maradékosztályok szerint.
- **Dirichlet-konvolúció és Möbius-függvény:** $(g * h)(n) = \sum_{d \mid n} g(d)h(n/d)$, az $\varepsilon$ egységelem, a $\sum_{d \mid n} \mu(d) = \varepsilon(n)$ alapazonosság és a teljes multiplikativitás.

---

## 1. feladat

Igazoljuk, hogy minden $n \ge 1$ természetes számra
$$133 \mid 11^{n+1} + 12^{2n-1}.$$

**Megoldás.**

### 1. módszer (teljes indukcióval)

Jelölje $A_n = 11^{n+1} + 12^{2n-1}$ minden $n \ge 1$ esetén.

- **Alapeset ($n = 1$):**
  $$A_1 = 11^{1+1} + 12^{2 \cdot 1 - 1} = 11^2 + 12^1 = 121 + 12 = 133,$$
  amely nyilvánvalóan osztható $133$-mal ✓.

- **Indukciós feltevés:** tegyük fel, hogy valamely $n \ge 1$ egész számra $133 \mid A_n = 11^{n+1} + 12^{2n-1}$.

- **Indukciós lépés ($n \to n + 1$):**
  Írjuk fel $A_{n+1}$-et és emeljünk ki belőle $11 \cdot A_n$-t:
  $$\begin{aligned}
  A_{n+1} &= 11^{n+2} + 12^{2n+1} \\
          &= 11 \cdot 11^{n+1} + 12^2 \cdot 12^{2n-1} \\
          &= 11 \cdot 11^{n+1} + 144 \cdot 12^{2n-1} \\
          &= 11\bigl(11^{n+1} + 12^{2n-1}\bigr) + (144 - 11) \cdot 12^{2n-1} \\
          &= 11 \cdot A_n + 133 \cdot 12^{2n-1}.
  \end{aligned}$$
  Az indukciós feltevés miatt $133 \mid A_n$, így $133 \mid 11 A_n$, a második tag pedig nyilvánvalóan többszöröse $133$-nak ($133 \mid 133 \cdot 12^{2n-1}$). Ezért az összegük, $A_{n+1}$ is osztható $133$-mal.

A teljes indukció elve szerint $133 \mid 11^{n+1} + 12^{2n-1}$ minden $n \ge 1$ természetes számra fennáll. $\blacksquare$

### 2. módszer (közvetlenül kongruenciákkal)

Vegyük észre, hogy $12^2 = 144 = 133 + 11$, azaz
$$12^2 \equiv 11 \pmod{133}.$$
Ezt felhasználva minden $n \ge 1$-re:
$$\begin{aligned}
11^{n+1} + 12^{2n-1} &= 11^2 \cdot 11^{n-1} + 12 \cdot \bigl(12^2\bigr)^{n-1} \\
&\equiv 121 \cdot 11^{n-1} + 12 \cdot 11^{n-1} \\
&= (121 + 12) \cdot 11^{n-1} = 133 \cdot 11^{n-1} \equiv 0 \pmod{133}.
\end{aligned}$$
Tehát $133 \mid 11^{n+1} + 12^{2n-1}$ minden $n \ge 1$-re. $\blacksquare$

::: elmelet
**Elméleti háttér — az $a^{n+1} + (a + 1)^{2n-1}$ típusú oszthatóság.** Az állítás egy általános család speciális esete ($a = 11$): minden $a \in \mathbb{Z}$ és $n \ge 1$ esetén
$$(a^2 + a + 1) \mid a^{n+1} + (a + 1)^{2n-1},$$
hiszen $(a + 1)^2 = (a^2 + a + 1) + a \equiv a \pmod{a^2 + a + 1}$, amiből
$$a^{n+1} + (a + 1)^{2n-1} \equiv a^2 \cdot a^{n-1} + (a + 1) \cdot a^{n-1} = (a^2 + a + 1) a^{n-1} \equiv 0 \pmod{a^2 + a + 1}.$$
Itt $a = 11$, és valóban $11^2 + 11 + 1 = 121 + 11 + 1 = 133$ (megjegyzés: $133 = 7 \cdot 19$).
:::

---

## 2. feladat

Mi a következő mátrix determinánsa, illetve inverze?
$$\begin{pmatrix}
1 & i & -1 \\
-i & 2 & i \\
1 & -i & 0
\end{pmatrix}$$

**Megoldás.**

**A mátrix determinánsa $\det A = \mathbf{1}$, inverze pedig:**
$$A^{-1} = \begin{pmatrix}
-1 & i & 1 \\
i & 1 & 0 \\
-3 & 2i & 1
\end{pmatrix}.$$

Jelölje $A$ a megadott $3 \times 3$-as komplex mátrixot.

### 1. A determináns kiszámítása

A harmadik oszlop tartalmaz egy $0$ elemet, ezért fejtsük ki $\det A$-t a **3. oszlop** szerint (Laplace-féle kifejtési tétel):

- Az $a_{1,3} = -1$ elem előjele $(-1)^{1+3} = +1$,
- az $a_{2,3} = i$ elem előjele $(-1)^{2+3} = -1$,
- az $a_{3,3} = 0$ elem nem ad járulékot.

Így:
$$\begin{aligned}
\det A &= (-1) \cdot \begin{vmatrix} -i & 2 \\ 1 & -i \end{vmatrix} - i \cdot \begin{vmatrix} 1 & i \\ 1 & -i \end{vmatrix} \\
&= (-1) \cdot \bigl((-i)(-i) - 2 \cdot 1\bigr) - i \cdot \bigl(1 \cdot (-i) - i \cdot 1\bigr) \\
&= (-1) \cdot (-1 - 2) - i \cdot (-2i) \\
&= 3 + 2i^2 = 3 - 2 = 1.
\end{aligned}$$
Mivel $\det A = 1 \neq 0$, a mátrix invertálható!

### 2. Az inverz mátrix kiszámítása (Gauss–Jordan-eliminációval)

Írjuk fel az $[A \mid I]$ kibővített mátrixot, és elemi sorműveletekkel alakítsuk $[I \mid A^{-1}]$ alakra:
$$\left(\begin{array}{ccc|ccc}
1 & i & -1 & 1 & 0 & 0 \\
-i & 2 & i & 0 & 1 & 0 \\
1 & -i & 0 & 0 & 0 & 1
\end{array}\right)$$

1. **Nullázzuk az 1. oszlop elemeit az 1. sor alatt:**

   - $R_2 \leftarrow R_2 + i R_1$: $(-i + i,\; 2 + i^2,\; i - i \mid i,\; 1,\; 0) = (0,\; 1,\; 0 \mid i,\; 1,\; 0)$,
   - $R_3 \leftarrow R_3 - R_1$: $(1 - 1,\; -i - i,\; 0 - (-1) \mid -1,\; 0,\; 1) = (0,\; -2i,\; 1 \mid -1,\; 0,\; 1)$.

   $$\left(\begin{array}{ccc|ccc}
   1 & i & -1 & 1 & 0 & 0 \\
   0 & 1 & 0 & i & 1 & 0 \\
   0 & -2i & 1 & -1 & 0 & 1
   \end{array}\right)$$

2. **Nullázzuk a 2. oszlopot a 2. sor kivételével:**

   - $R_3 \leftarrow R_3 + 2i R_2$: $(0,\; -2i + 2i,\; 1 \mid -1 + 2i^2,\; 2i,\; 1) = (0,\; 0,\; 1 \mid -3,\; 2i,\; 1)$,
   - $R_1 \leftarrow R_1 - i R_2$: $(1,\; i - i,\; -1 \mid 1 - i^2,\; -i,\; 0) = (1,\; 0,\; -1 \mid 2,\; -i,\; 0)$.

   $$\left(\begin{array}{ccc|ccc}
   1 & 0 & -1 & 2 & -i & 0 \\
   0 & 1 & 0 & i & 1 & 0 \\
   0 & 0 & 1 & -3 & 2i & 1
   \end{array}\right)$$

3. **Nullázzuk a 3. oszlopot a 3. sor felett:**

   - $R_1 \leftarrow R_1 + R_3$: $(1,\; 0,\; 0 \mid 2 - 3,\; -i + 2i,\; 0 + 1) = (1,\; 0,\; 0 \mid -1,\; i,\; 1)$.

   $$\left(\begin{array}{ccc|ccc}
   1 & 0 & 0 & -1 & i & 1 \\
   0 & 1 & 0 & i & 1 & 0 \\
   0 & 0 & 1 & -3 & 2i & 1
   \end{array}\right)$$

Leolvasható az inverz mátrix:
$$A^{-1} = \begin{pmatrix}
-1 & i & 1 \\
i & 1 & 0 \\
-3 & 2i & 1
\end{pmatrix}.$$

*Ellenőrzés ($A \cdot A^{-1} = I$):*
$$\begin{pmatrix}
1 & i & -1 \\
-i & 2 & i \\
1 & -i & 0
\end{pmatrix}
\begin{pmatrix}
-1 & i & 1 \\
i & 1 & 0 \\
-3 & 2i & 1
\end{pmatrix}
=
\begin{pmatrix}
-1 + i^2 + 3 & i + i - 2i & 1 + 0 - 1 \\
i + 2i - 3i & -i^2 + 2 + 2i^2 & -i + 0 + i \\
-1 - i^2 + 0 & i - i + 0 & 1 + 0 + 0
\end{pmatrix}
=
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{pmatrix} \ \checkmark.$$

::: elmelet
**Elméleti háttér — az elimináció és a determináns kapcsolata.** Figyeljük meg, hogy a Gauss–Jordan-elimináció során csak „egy sor skalárszorosát hozzáadjuk egy másik sorhoz” típusú lépéseket végeztünk — ezek nem változtatják meg a determinánst! A bal oldalon az 1. lépés után már a főátlón $(1, 1, 1)$ felső háromszögmátrix jelent meg (egy lépésben megmutatva, hogy $\det A = 1 \cdot 1 \cdot 1 = 1$), és mivel $\det A = 1$ egység a $\mathbb{Z}[i]$ Gauss-egészek gyűrűjében, az inverz mátrix elemei is mind Gauss-egészek (nincs nevezőben semmi)!
:::

---

## 3. feladat

A $20$-adik egységgyökök közül melyeknek lesz pontosan $5$ a rendje? Bizonyítsuk be, hogy ezek halmaza és az $1$ komplex szorzásra nézve csoportot alkot.

**Megoldás.**

**A $20$-adik egységgyökök közül pontosan $4$ elem rendje $5$, mégpedig:**
$$\varepsilon_4 = e^{\frac{2\pi i}{5}}, \qquad \varepsilon_8 = e^{\frac{4\pi i}{5}}, \qquad \varepsilon_{12} = e^{\frac{6\pi i}{5}}, \qquad \varepsilon_{16} = e^{\frac{8\pi i}{5}}$$
*(trigonometrikus alakban $\cos\frac{2m\pi}{5} + i\sin\frac{2m\pi}{5}$, ahol $m \in \{1, 2, 3, 4\}$).*

### 1. Az $5$-ödrendű $20$-adik egységgyökök meghatározása

A $20$-adik egységgyökök (a $z^{20} = 1$ egyenlet megoldásai $\mathbb{C}$-ben):
$$\varepsilon_k = e^{\frac{2\pi i k}{20}} = \cos\frac{2\pi k}{20} + i\sin\frac{2\pi k}{20}, \qquad k = 0, 1, \dots, 19.$$
Egy $\varepsilon_k$ egységgyök **rendje** az a legkisebb $d \in \mathbb{N}^+$ pozitív egész szám, amelyre $\varepsilon_k^d = 1$. Mivel
$$\varepsilon_k^d = e^{\frac{2\pi i k d}{20}} = 1 \iff 20 \mid kd \iff \frac{20}{\lnko(20, k)} \;\Big|\; d,$$
a $\varepsilon_k$ egységgyök rendje pontosan
$$\operatorname{ord}(\varepsilon_k) = \frac{20}{\lnko(20, k)}.$$

Azokat a $k \in \{0, 1, \dots, 19\}$ indexeket keressük, amelyekre $\operatorname{ord}(\varepsilon_k) = 5$:
$$\frac{20}{\lnko(20, k)} = 5 \iff \lnko(20, k) = 4.$$
Ebből $4 \mid k$, így $k = 4m$ alakú, ahol $m \in \{0, 1, 2, 3, 4\}$. Behelyettesítve:
$$\lnko(20, 4m) = 4 \cdot \lnko(5, m) = 4 \iff \lnko(5, m) = 1.$$
Az $m \in \{0, 1, 2, 3, 4\}$ számok közül pontosan az $m \in \{1, 2, 3, 4\}$ értékek relatív prímek $5$-höz (ugyanis $m = 0$-ra $\lnko(5, 0) = 5 \neq 1$, ami $\varepsilon_0 = 1$-et adja, amelynek rendje $1$). Így a keresett indexek $k = 4, 8, 12, 16$, a megfelelő $20$-adik egységgyökök pedig:
$$\begin{aligned}
\varepsilon_4  &= e^{\frac{2\pi i \cdot 4}{20}}  = e^{\frac{2\pi i}{5}} = \cos\frac{2\pi}{5} + i\sin\frac{2\pi}{5}, \\
\varepsilon_8  &= e^{\frac{2\pi i \cdot 8}{20}}  = e^{\frac{4\pi i}{5}} = \cos\frac{4\pi}{5} + i\sin\frac{4\pi}{5}, \\
\varepsilon_{12} &= e^{\frac{2\pi i \cdot 12}{20}} = e^{\frac{6\pi i}{5}} = \cos\frac{6\pi}{5} + i\sin\frac{6\pi}{5}, \\
\varepsilon_{16} &= e^{\frac{2\pi i \cdot 16}{20}} = e^{\frac{8\pi i}{5}} = \cos\frac{8\pi}{5} + i\sin\frac{8\pi}{5}.
\end{aligned}$$
*(Ezek éppen a primitív $5$-ödik egységgyökök, számuk $\varphi(5) = 4$.)*

### 2. Annak bizonyítása, hogy $H = \{1, \varepsilon_4, \varepsilon_8, \varepsilon_{12}, \varepsilon_{16}\}$ csoport a komplex szorzásra nézve

Jelölje $\omega = \varepsilon_4 = e^{2\pi i / 5}$. Ekkor $\omega^5 = 1$, és
$$H = \{1, \omega, \omega^2, \omega^3, \omega^4\} = \{z \in \mathbb{C} : z^5 = 1\}.$$
Ellenőrizzük a csoportaxiómákat a $(H, \cdot)$ struktúrára:

1. **Zártság (belső művelet):** tetszőleges $\omega^a, \omega^b \in H$ ($a, b \in \{0, 1, 2, 3, 4\}$) esetén
   $$\omega^a \cdot \omega^b = \omega^{a+b} = \omega^r \in H,$$
   ahol $r \in \{0, 1, 2, 3, 4\}$ az $a + b$ összeg $5$-tel való osztási maradéka (hiszen $a + b = 5q + r \implies \omega^{a+b} = (\omega^5)^q \omega^r = 1^q \omega^r = \omega^r$).
   *(Alternatív indoklás: ha $z^5 = 1$ és $w^5 = 1$, akkor $(zw)^5 = z^5 w^5 = 1 \cdot 1 = 1$, így $zw \in H$.)*

2. **Asszociativitás:** a komplex számok szorzása asszociatív $\mathbb{C}$-ben, így a $H \subset \mathbb{C}$ részhalmazon is tetszőleges $z_1, z_2, z_3 \in H$-ra $(z_1 z_2) z_3 = z_1 (z_2 z_3)$.

3. **Egységelem (neutrális elem):** $1 = \omega^0 \in H$, és minden $z \in H$-ra $1 \cdot z = z \cdot 1 = z$.

4. **Inverz elem:**

   - Az $1$ elem inverze önmaga ($1 \in H$, $1 \cdot 1 = 1$).
   - Minden $\omega^a \in H$ ($a \in \{1, 2, 3, 4\}$) elem inverze $\omega^{5-a} \in H$, mivel $5 - a \in \{1, 2, 3, 4\}$ és
     $$\omega^a \cdot \omega^{5-a} = \omega^{5-a} \cdot \omega^a = \omega^5 = 1.$$
   *(Tehát konkrétan $\omega^{-1} = \omega^4$, $(\omega^2)^{-1} = \omega^3$, $(\omega^3)^{-1} = \omega^2$, $(\omega^4)^{-1} = \omega$.)*

Mind a négy csoportaxióma teljesül, így $(H, \cdot)$ valóban **csoport** (sőt kommutatív, $5$-ödrendű ciklikus csoport). $\blacksquare$

::: elmelet
**Elméleti háttér — az egységgyökök ciklikus csoportja és részcsoportjai.** A $20$-adik egységgyökök a komplex szorzásra nézve a $20$-adrendű ciklikus csoportot alkotják ($U_{20} \cong \mathbb{Z}_{20}$). Minden $d \mid n$ osztóra pontosan $\varphi(d)$ darab $d$-edrendű $n$-edik egységgyök van, és minden $d \mid n$-re pontosan egy $d$-edrendű részcsoport létezik: éppen a $d$-edik egységgyökök $U_d$ csoportja. Mivel itt $d = 5$ prímszám, $U_5$ minden $1$-től különböző elemének rendje pontosan $5$ (nincs valódi köztes osztó), ezért $U_5$ pontosan az $5$-ödrendű elemekből és az $1$-ből áll! (Összetett $d$-re, például $d = 4$-re a $4$-edrendű elemek + $1$, azaz $\{1, i, -i\}$ már **nem** alkotna csoportot, mert $i \cdot i = -1$ hiányozna belőle!)
:::

---

## 4. feladat

Lássuk be, hogy ha $p, q$ két különböző páratlan prímszám, akkor az $x(x - 1) \equiv 0 \pmod{pq}$ kongruenciának pontosan négy különböző maradékosztály a megoldása modulo $pq$.

**Megoldás.**

Mivel $p$ és $q$ különböző prímszámok, relatív prímek egymáshoz: $\lnko(p, q) = 1$. Ezért egy egész szám pontosan akkor osztható $pq$-val, ha $p$-vel is és $q$-val is osztható:
$$x(x - 1) \equiv 0 \pmod{pq} \iff \begin{cases}
x(x - 1) \equiv 0 \pmod p, \\
x(x - 1) \equiv 0 \pmod q.
\end{cases}$$

Vizsgáljuk meg külön a két kongruenciát!

- Mivel $p$ prímszám (Eukleidész lemmája / $\mathbb{Z}_p$ nullosztómentessége szerint):
  $$p \mid x(x - 1) \iff p \mid x \quad\text{vagy}\quad p \mid (x - 1) \iff x \equiv 0 \pmod p \quad\text{vagy}\quad x \equiv 1 \pmod p.$$
  Mivel $p \ge 3$ (már $p \ge 2$ is elég), $0 \not\equiv 1 \pmod p$, tehát ez pontosan **két különböző** maradékosztály modulo $p$.
- Teljesen hasonlóan, mivel $q$ prímszám:
  $$x(x - 1) \equiv 0 \pmod q \iff x \equiv 0 \pmod q \quad\text{vagy}\quad x \equiv 1 \pmod q,$$
  ami pontosan **két különböző** maradékosztály modulo $q$.

Az eredeti kongruencia tehát ekvivalens azzal, hogy $x$ kielégíti az alábbi $2 \cdot 2 = 4$ szimultán kongruenciarendszer valamelyikét:
$$\text{(I)}\;\begin{cases} x \equiv 0 \pmod p \\ x \equiv 0 \pmod q \end{cases} \qquad
\text{(II)}\;\begin{cases} x \equiv 1 \pmod p \\ x \equiv 1 \pmod q \end{cases} \qquad
\text{(III)}\;\begin{cases} x \equiv 0 \pmod p \\ x \equiv 1 \pmod q \end{cases} \qquad
\text{(IV)}\;\begin{cases} x \equiv 1 \pmod p \\ x \equiv 0 \pmod q \end{cases}$$

1. **Létezés és egyértelműség rendszerenként:**
   Mivel $\lnko(p, q) = 1$, a **kínai maradéktétel** szerint a fenti négy kongruenciarendszer mindegyikének **pontosan egy** maradékosztály a megoldása modulo $pq$. *(Az (I) rendszer megoldása $x \equiv 0 \pmod{pq}$, a (II) rendszeré $x \equiv 1 \pmod{pq}$; a (III) és (IV) rendszerek egy-egy nemtriviális megoldást adnak.)*

2. **A négy megoldás páronként különböző modulo $pq$:**
   Ha két megoldás, $x_1$ és $x_2$ ugyanabba a maradékosztályba esne modulo $pq$ (azaz $pq \mid x_1 - x_2$), akkor egyrészt $p \mid x_1 - x_2$, másrészt $q \mid x_1 - x_2$, vagyis $x_1 \equiv x_2 \pmod p$ **és** $x_1 \equiv x_2 \pmod q$ is teljesülne. Ekkor viszont $x_1$ és $x_2$ ugyanannak a rendszernek a megoldása a négy közül (hiszen $0 \not\equiv 1 \pmod p$ és $0 \not\equiv 1 \pmod q$).

Következésképpen a négy rendszer négy páronként különböző maradékosztályt szolgáltat, és minden megoldás valamelyik rendszerből származik. Tehát az $x(x - 1) \equiv 0 \pmod{pq}$ kongruenciának valóban **pontosan négy** különböző maradékosztály a megoldása modulo $pq$. $\blacksquare$

::: elmelet
**Elméleti háttér — polinomkongruenciák gyökszáma és idempotens elemek $\mathbb{Z}_{pq}$-ban.** Míg prím modulus (vagy általában test) fölött egy $d$-edfokú polinomnak legfeljebb $d$ gyöke lehet (Lagrange tétele), összetett modulus esetén ez sérülhet: itt a másodfokú $x^2 - x \equiv 0 \pmod{pq}$ kongruenciának $4 > 2$ gyöke van! A kínai maradéktétel gyűrűelméleti alakja, $\mathbb{Z}_{pq} \cong \mathbb{Z}_p \times \mathbb{Z}_q$ azonnal megmagyarázza ezt: az $x^2 = x$ egyenlet (az úgynevezett **idempotens** elemek) megoldásai $\mathbb{Z}_p \times \mathbb{Z}_q$-ban pontosan a $(0,0)$, $(1,1)$, $(0,1)$ és $(1,0)$ párok! Ha $up + vq = 1$ Bézout-előállítás, akkor a négy megoldás konkrétan $0$, $1$, $up$ és $vq$ modulo $pq$. (Az is látszik a bizonyításból, hogy a tétel akkor is igaz, ha az egyik prím a $2$.)
:::

---

## 5. feladat

(5 pont) Hányszoros gyöke az $f(x) = x^5 + 5x^4 + 4x^3 - 16x^2 - 32x - 16$ polinomnak a $-2$?

(5 pont) Határozzuk meg $f(x)$ gyökeinek négyzet- és reciprokösszegét.

**Megoldás.**

**1. A $-2$ pontosan $\mathbf{3}$-szoros gyöke az $f(x)$ polinomnak.**  
**2. A gyökök (multiplicitással vett) négyzetösszege $\mathbf{17}$, reciprokösszege pedig $\mathbf{-2}$.**

### 1. A $-2$ gyök multiplicitása (ismételt Horner-elrendezéssel)

Alkalmazzuk a Horner-elrendezést többször egymás után a $c = -2$ helyen az $f(x) = x^5 + 5x^4 + 4x^3 - 16x^2 - 32x - 16$ polinomra! (Minden lépésben az $(x + 2)$-vel való osztás hányadosát és maradékát kapjuk.)

| $c = -2$ | $x^5$ | $x^4$ | $x^3$ | $x^2$ | $x^1$ | $x^0$ | Maradék |
|---|---:|---:|---:|---:|---:|---:|---|
| $f(x)$ | $1$ | $5$ | $4$ | $-16$ | $-32$ | $-16$ | — |
| 1. osztás ($q_1$) | $1$ | $3$ | $-2$ | $-12$ | $-8$ | $\mathbf{0}$ | $f(-2) = 0$ ✓ |
| 2. osztás ($q_2$) | $1$ | $1$ | $-4$ | $-4$ | $\mathbf{0}$ | | $q_1(-2) = 0$ ✓ |
| 3. osztás ($q_3$) | $1$ | $-1$ | $-2$ | $\mathbf{0}$ | | | $q_2(-2) = 0$ ✓ |
| 4. osztás | $1$ | $-3$ | $\mathbf{4}$ | | | | $q_3(-2) = 4 \neq 0$ ✗ |

A számolás lépésenként:

- **1. sor:** $1$; $5 - 2\cdot 1 = 3$; $4 - 2\cdot 3 = -2$; $-16 - 2\cdot(-2) = -12$; $-32 - 2\cdot(-12) = -8$; $-16 - 2\cdot(-8) = 0$.  
  Így $f(x) = (x + 2)(x^4 + 3x^3 - 2x^2 - 12x - 8)$.
- **2. sor:** $1$; $3 - 2\cdot 1 = 1$; $-2 - 2\cdot 1 = -4$; $-12 - 2\cdot(-4) = -4$; $-8 - 2\cdot(-4) = 0$.  
  Így $f(x) = (x + 2)^2(x^3 + x^2 - 4x - 4)$.
- **3. sor:** $1$; $1 - 2\cdot 1 = -1$; $-4 - 2\cdot(-1) = -2$; $-4 - 2\cdot(-2) = 0$.  
  Így $f(x) = (x + 2)^3(x^2 - x - 2)$.
- **4. sor:** a $q_3(x) = x^2 - x - 2$ hányadospolinom helyettesítési értéke $x = -2$-nél:
  $$q_3(-2) = (-2)^2 - (-2) - 2 = 4 + 2 - 2 = 4 \neq 0.$$

Tehát $(x + 2)^3 \mid f(x)$, de $(x + 2)^4 \nmid f(x)$, vagyis a $-2$ **pontosan $3$-szoros gyöke** $f(x)$-nek!

### 2. A gyökök négyzet- és reciprokösszege

Jelölje $x_1, x_2, x_3, x_4, x_5$ az $f(x)$ polinom öt gyökét (multiplicitással együtt).

**1. módszer (Viète-formulákkal):**
Az $f(x) = x^5 + a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0$ főpolinom együtthatói:
$$a_4 = 5, \qquad a_3 = 4, \qquad a_2 = -16, \qquad a_1 = -32, \qquad a_0 = -16.$$
A Viète-formulák szerint az elemi szimmetrikus polinomok értékei:
$$\begin{aligned}
e_1 &= \sum_{i=1}^5 x_i = -a_4 = -5, \\
e_2 &= \sum_{1 \le i < j \le 5} x_i x_j = a_3 = 4, \\
e_4 &= \sum_{1 \le i < j < k < \ell \le 5} x_i x_j x_k x_\ell = a_1 = -32, \\
e_5 &= x_1 x_2 x_3 x_4 x_5 = -a_0 = 16.
\end{aligned}$$
*(Mivel $e_5 = 16 \neq 0$, a $0$ nem gyöke $f(x)$-nek, így a gyökök reciprokai mind értelmezettek.)*

- **Négyzetösszeg:**
  $$\sum_{i=1}^5 x_i^2 = \left(\sum_{i=1}^5 x_i\right)^2 - 2\sum_{1 \le i < j \le 5} x_i x_j = e_1^2 - 2e_2 = (-5)^2 - 2 \cdot 4 = 25 - 8 = \mathbf{17}.$$

- **Reciprokösszeg:** közös nevezőre hozva:
  $$\sum_{i=1}^5 \frac{1}{x_i} = \frac{\sum_{1 \le i < j < k < \ell \le 5} x_i x_j x_k x_\ell}{x_1 x_2 x_3 x_4 x_5} = \frac{e_4}{e_5} = \frac{-32}{16} = \mathbf{-2}.$$

**2. módszer (közvetlen ellenőrzés a gyökök kiszámításával):**
Az 1. részben kapott $f(x) = (x + 2)^3(x^2 - x - 2)$ szorzatból a másodfokú tényező azonnal gyöktényezőkre bontható:
$$x^2 - x - 2 = (x - 2)(x + 1),$$
így $f(x) = (x + 2)^3(x - 2)(x + 1)$, vagyis az öt gyök (multiplicitással):
$$x_1 = -2, \qquad x_2 = -2, \qquad x_3 = -2, \qquad x_4 = 2, \qquad x_5 = -1.$$
Közvetlenül behelyettesítve:

- Négyzetösszeg: $(-2)^2 + (-2)^2 + (-2)^2 + 2^2 + (-1)^2 = 4 + 4 + 4 + 4 + 1 = \mathbf{17}$ ✓.
- Reciprokösszeg: $-\frac{1}{2} - \frac{1}{2} - \frac{1}{2} + \frac{1}{2} - 1 = -1 - 1 = \mathbf{-2}$ ✓. $\blacksquare$

::: elmelet
**Elméleti háttér — szimmetrikus polinomok, Newton-összegek és reciprokkal képzett polinom.** A Viète-formulák ereje abban rejlik, hogy akkor is kiszámítható velük a gyökök négyzet- vagy reciprokösszege, ha a polinom gyökei egyáltalán nem határozhatók meg zárt alakban (pl. általános ötödfokú polinomnál). A reciprokösszeg más úton is megkapható: az $x_i^{-1}$ számok éppen a $g(y) = y^5 f(1/y) = -16y^5 - 32y^4 - 16y^3 + 4y^2 + 5y + 1$ reciprokpolinom gyökei, amelynek gyökösszege a Viète-formula szerint $-\frac{-32}{-16} = -2$.
:::

---

## 6. feladat

Milyen $p$ prímekre lesz $3$ kvadratikus maradék?

*Segítség.* Vizsgáljuk meg, hogy $p$ milyen maradékot ad $12$-vel osztva.

**Megoldás.**

**A $p > 3$ prímek közül $3$ pontosan a $p \equiv 1 \pmod{12}$ és a $p \equiv 11 \pmod{12}$ (azaz $p \equiv \pm 1 \pmod{12}$) alakú prímekre kvadratikus maradék.**  
*(A két speciális kis prímre: $p = 2$-re $3 \equiv 1 = 1^2 \pmod 2$, tehát kvadratikus maradék; $p = 3$-ra $3 \equiv 0 = 0^2 \pmod 3$, ami az $x^2 \equiv a \pmod p$ tágabb definíciója szerint triviális kvadratikus maradék, míg a Legendre-szimbólum $\left(\frac{3}{3}\right) = 0$ miatt $(3, p) = 1$ kikötéssel $p = 3$ nem tartozik ide.)*

### 1. A $p = 2$ és $p = 3$ esetek külön vizsgálata

- **$p = 2$:** az $x^2 \equiv 3 \equiv 1 \pmod 2$ kongruenciának van megoldása ($x \equiv 1 \pmod 2$), tehát $3$ kvadratikus maradék modulo $2$.
- **$p = 3$:** az $x^2 \equiv 3 \equiv 0 \pmod 3$ kongruenciának $x \equiv 0 \pmod 3$ megoldása (a jegyzet 23.2. Definíciója szerint $0$ kvadratikus maradék; ha a definíció megköveteli a $\lnko(a, p) = 1$ feltételt — azaz $\left(\frac{3}{p}\right) = +1$-et —, akkor $p = 3$ kimarad).

### 2. A $p > 3$ prímek esete (kvadratikus reciprocitással)

Ha $p > 3$ prím, akkor $p$ páratlan és $3 \nmid p$, így $\lnko(p, 12) = 1$. Ezért $p$ a $12$-vel való osztáskor csak az $1, 5, 7, 11$ maradékok egyikét adhatja.

Mivel $p$ és $3$ különböző páratlan prímek, alkalmazhatjuk **Gauss kvadratikus reciprocitási tételét**:
$$\left(\frac{3}{p}\right) = (-1)^{\frac{p - 1}{2} \cdot \frac{3 - 1}{2}} \left(\frac{p}{3}\right) = (-1)^{\frac{p - 1}{2}} \left(\frac{p}{3}\right).$$

Itt két tényező előjelét kell meghatároznunk:

- $(-1)^{\frac{p - 1}{2}} = +1$, ha $p \equiv 1 \pmod 4$, és $-1$, ha $p \equiv 3 \pmod 4$.
- Modulo $3$ a nem nulla négyzetszám csak az $1$ ($1^2 \equiv 2^2 \equiv 1 \pmod 3$), tehát $\left(\frac{p}{3}\right) = +1$, ha $p \equiv 1 \pmod 3$, és $-1$, ha $p \equiv 2 \pmod 3$.

A $p \bmod 12$ maradék egyszerre meghatározza $p \bmod 4$-et és $p \bmod 3$-at is. Foglaljuk össze a négy lehetséges esetet táblázatban:

| $p \bmod 12$ | $p \bmod 4$ | $(-1)^{\frac{p-1}{2}}$ | $p \bmod 3$ | $\left(\frac{p}{3}\right)$ | $\left(\frac{3}{p}\right)$ | Kvadratikus maradék-e a $3$? |
|---|---|---|---|---|---|---|
| $1$ | $1$ | $+1$ | $1$ | $+1$ | $(+1)(+1) = +1$ | **Igen** (pl. $p = 13, 37, 61$) |
| $5$ | $1$ | $+1$ | $2$ | $-1$ | $(+1)(-1) = -1$ | Nem (pl. $p = 5, 17, 29$) |
| $7$ | $3$ | $-1$ | $1$ | $+1$ | $(-1)(+1) = -1$ | Nem (pl. $p = 7, 19, 31$) |
| $11$ | $3$ | $-1$ | $2$ | $-1$ | $(-1)(-1) = +1$ | **Igen** (pl. $p = 11, 23, 47$) |

Tehát $p > 3$ prím esetén $\left(\frac{3}{p}\right) = +1$ pontosan akkor áll fenn, ha
$$p \equiv 1 \pmod{12} \qquad \text{vagy} \qquad p \equiv 11 \pmod{12},$$
röviden **$p \equiv \pm 1 \pmod{12}$** (azaz $p = 12k \pm 1$ alakú prím). $\blacksquare$

*Ellenőrzés kis prímekre:*

- $p = 5$: négyzetek mod $5$: $0, 1, 4$ $\implies 3$ nem maradék ✓.
- $p = 7$: négyzetek mod $7$: $0, 1, 2, 4$ $\implies 3$ nem maradék ✓.
- $p = 11$ ($11 \equiv -1 \pmod{12}$): $5^2 = 25 \equiv 3 \pmod{11}$ $\implies 3$ maradék ✓.
- $p = 13$ ($13 \equiv 1 \pmod{12}$): $4^2 = 16 \equiv 3 \pmod{13}$ $\implies 3$ maradék ✓.

::: elmelet
**Elméleti háttér — miért éppen modulo $12 = 4 \cdot 3$?** A kvadratikus reciprocitási tétel alapján egy rögzített $q$ páratlan prímre a $\left(\frac{q}{p}\right)$ szimbólum értéke egyrészt a $p \bmod 4$ maradéktól (ha $q \equiv 3 \pmod 4$), másrészt a $p \bmod q$ maradéktól függ — a kínai maradéktétel miatt tehát a $p \bmod 4q$ maradékosztály határozza meg! Ha $q \equiv 1 \pmod 4$ (pl. $q = 5$), a $(-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}$ tényező mindig $+1$, így akkor elég $p \bmod q$-t nézni (pl. $\left(\frac{5}{p}\right) = 1 \iff p \equiv \pm 1 \pmod 5$). A $q = 3 \equiv 3 \pmod 4$ esetben viszont $4 \cdot 3 = 12$ a periódus!
:::

---

## 7. feladat

Bizonyítsuk, hogy ha $f : \mathbb{N} \to \mathbb{C}$ számelméleti függvény teljesen multiplikatív és $f(1) = 1$, akkor $f$ inverze a Dirichlet konvolúcióra ($*$), mint szorzásra
$$f^{-1}(n) = \mu(n) f(n).$$

**Megoldás.**

*(A számelméleti függvényeknél szokásos módon itt $\mathbb{N} = \{1, 2, 3, \dots\}$ a pozitív egészek halmaza.)*

Emlékezzünk vissza: két $g, h : \mathbb{N} \to \mathbb{C}$ számelméleti függvény **Dirichlet-konvolúciója**
$$(g * h)(n) = \sum_{d \mid n} g(d)\, h\!\left(\frac{n}{d}\right) \qquad (n \in \mathbb{N}).$$
A Dirichlet-konvolúció kommutatív ($g * h = h * g$) és asszociatív, egységeleme pedig az
$$\varepsilon(n) = \begin{cases} 1, & \text{ha } n = 1, \\ 0, & \text{ha } n > 1 \end{cases}$$
számelméleti függvény. Egy $f$ függvény inverze a $*$ műveletre nézve pontosan akkor létezik, ha $f(1) \neq 0$, és ekkor egyértelmű.

Definiáljuk a $g : \mathbb{N} \to \mathbb{C}$ függvényt a
$$g(n) = \mu(n) f(n) \qquad (n \in \mathbb{N})$$
képlettel! A $*$ kommutativitása miatt elég megmutatnunk, hogy $(g * f)(n) = \varepsilon(n)$ minden $n \in \mathbb{N}$-re.

Számoljuk ki $(g * f)(n)$-et egy tetszőleges $n \in \mathbb{N}$-re:
$$(g * f)(n) = \sum_{d \mid n} g(d)\, f\!\left(\frac{n}{d}\right) = \sum_{d \mid n} \mu(d)\, f(d)\, f\!\left(\frac{n}{d}\right).$$

Mivel $f$ **teljesen multiplikatív** — vagyis $f(ab) = f(a)f(b)$ **minden** $a, b \in \mathbb{N}$ párra teljesül, relatív prímség kikötése nélkül! —, minden $d \mid n$ osztóra igaz, hogy
$$f(d)\, f\!\left(\frac{n}{d}\right) = f\!\left(d \cdot \frac{n}{d}\right) = f(n).$$
Ez a tényező nem függ a $d$ összegzési változótól, ezért kiemelhető a szumma elé:
$$(g * f)(n) = \sum_{d \mid n} \mu(d)\, f(n) = f(n) \sum_{d \mid n} \mu(d).$$

A Möbius-függvény alapazonossága szerint $\sum_{d \mid n} \mu(d) = \varepsilon(n)$ (vagyis $1$, ha $n = 1$, és $0$, ha $n > 1$). Innen két esetre bontva:

- Ha **$n = 1$**: $(g * f)(1) = f(1) \cdot 1 = 1 = \varepsilon(1)$ (itt használtuk az $f(1) = 1$ feltételt!).
- Ha **$n > 1$**: $(g * f)(n) = f(n) \cdot 0 = 0 = \varepsilon(n)$.

Tehát minden $n \in \mathbb{N}$-re $(g * f)(n) = \varepsilon(n)$, és a konvolúció kommutativitása miatt $(f * g)(n) = \varepsilon(n)$ is teljesül. Az inverz egyértelműsége alapján valóban
$$f^{-1}(n) = g(n) = \mu(n) f(n). \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — miért szükséges a teljes multiplikativitás és az $f(1) = 1$ feltétel?**

1. Ha $f$ teljesen multiplikatív, akkor $f(1) = f(1 \cdot 1) = f(1)^2$, tehát $f(1)$ csak $0$ vagy $1$ lehet. Az $f(1) = 0$ esetben $f(n) = f(n \cdot 1) = f(n) f(1) = 0$ az azonosan nulla függvény lenne, amelynek nincs Dirichlet-inverze; az $f(1) = 1$ feltétel éppen ezt a triviális esetet zárja ki.
2. Pusztán multiplikatív (de nem teljesen multiplikatív) $f$-re az állítás általában **hamis**! Például egy $p$ prím négyzetén $((\mu f) * f)(p^2) = \mu(1)f(1)f(p^2) + \mu(p)f(p)f(p) + \mu(p^2)f(p^2)f(1) = f(p^2) - f(p)^2$, ami pontosan akkor $0$, ha $f(p^2) = f(p)^2$! (Érdekesség: a megfordítás is igaz — ha $f$ multiplikatív, akkor $f^{-1} = \mu f$ pontosan akkor teljesül, ha $f$ teljesen multiplikatív.)
3. Fontos speciális esetek: a konstans $1$ függvényre $1^{-1} = \mu$ (ez maga a Möbius-inverzió alapja), az $\operatorname{id}(n) = n$ identitásra pedig $\operatorname{id}^{-1}(n) = \mu(n) n$.
:::

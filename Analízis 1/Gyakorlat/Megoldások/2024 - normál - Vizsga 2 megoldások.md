# 2024 - normál - Vizsga 2 megoldások

*(2024/25 első félév — I. Mat. B.Sc. Analízis, második vizsga)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok leolvasása grafikonról és fogalmi teszt:** lokális és globális szélsőérték, egyoldali határérték, szakadási pont és differenciálhatóság, végtelen sok inflexiós pont, konvexitás zárt intervallumon (végpontbeli ugrásokkal), őskép véges/végtelen volta, nullsorozat $\times$ korlátos, Dirichlet-függvény, $e^x$-hez vezető határérték, deriválási szabályok, szigorú monotonitás kritériuma, magasabb rendű deriváltak és Taylor-sor.
- **Megszámlálhatatlanság és hatványozás:** Cantor tétele $\mathbb{R}$ nem megszámlálhatóságáról (intervallum-skatulyázással / átlós módszerrel), $a^x$ definíciója valós kitevőre szuprémummal és infimummal, szigorú monotonitás igazolása.
- **Lokális monotonitás és szélsőérték-feladatok:** lokális növekedés definíciója, Fermat-tétel és az első derivált előjele; szöveges optimalizálási feladat (futó időminimalizálása — Snellius–Descartes-jellegű törési probléma).
- **Folytonosság alaptételei és L'Hospital-szabály:** korlátosság, Weierstrass- és Bolzano–Darboux-tétel korlátos zárt intervallumon; a L'Hospital-szabály bizonyítása Cauchy-középértéktétellel, valamint alkalmazása $0 \cdot \infty$ és $0/0$ határozatlan alakokra.

---

## 1. feladat

Beugró teszt: az 1/a–1/f kérdések az ábrán megadott $f$ függvényre vonatkoznak ($f(x) = -2\sqrt{|x|}\cos\!\left(\frac{3}{x}\right)$ a $(-\infty, 0)$-n, és $f(0) = f(1) = 1$, $f(2) = 2$), míg az 1/g–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($2$) | **1/f** | **N** | **1/k** | **C** ($26x(x^2 + 1)^{12}$) |
| **1/b** | **E** (N.L.) | **1/g** | **I** | **1/l** | **I** |
| **1/c** | **A** ($0$) | **1/h** | **I** | **1/m** | **$5$** |
| **1/d** | **I** | **1/i** | **C** ($\sqrt{e}$) | **1/n** | **C** (inflexiós pontja) |
| **1/e** | **I** | **1/j** | **$-\dfrac{1}{\sqrt{1 - x^2}}$** | **1/o** | **$\dfrac{1}{24}$** |

*Részletes indoklások:*

- **1/a — C ($2$).** A $[0, 2]$ zárt intervallumon a függvény értékei: $f(0) = 1$, $f(1) = 1$, $f(2) = 2$, míg a $(0, 1) \cup (1, 2)$ halmazon az ábra szerint a grafikon végig az $x$-tengely alatt halad ($-1 < f(x) < 0$). Így $\max_{x \in [0, 2]} f(x) = f(2) = 2$.

- **1/b — E (N.L.).** Az ábráról leolvasható, hogy $\lim_{x \to 1} f(x) = -1$, ezzel szemben a megadott érték $f(1) = 1 \neq -1$. Az $f$ függvény tehát nem folytonos az $x = 1$ pontban. Mivel a differenciálhatóság szükséges feltétele a folytonosság, $f'(1)$ nem létezik.

- **1/c — A ($0$).** Ha $x$ balról tart $2$-höz ($x \to 2 - 0$), a grafikon az $(1, 2)$-n haladó ív mentén a $(2, 0)$ pontba fut be. A bal oldali határértéket sem az elszigetelt $f(2) = 2$ érték, sem az $x > 2$ ág nem befolyásolja, így $\lim_{x \to 2-0} f(x) = 0$.

- **1/d — I (igen).** A $(-\infty, 0)$ intervallumon $f(x) = -2\sqrt{-x}\cos\!\left(\frac{3}{x}\right)$ végtelen sokszor differenciálható. A $t = -x > 0$ helyettesítéssel $g(t) = f(-t) = -2t^{1/2}\cos\!\left(\frac{3}{t}\right)$, és $f''(-t) = g''(t)$. Kétszer deriválva:
  $$g'(t) = -t^{-1/2}\cos\frac{3}{t} - 6t^{-3/2}\sin\frac{3}{t},$$
  $$g''(t) = t^{-7/2}\left[\left(18 + \frac{1}{2}t^2\right)\cos\frac{3}{t} + 6t\sin\frac{3}{t}\right].$$
  A $t_k = \frac{3}{k\pi}$ ($k \in \mathbb{N}^+$) pontokban $\sin\frac{3}{t_k} = 0$ és $\cos\frac{3}{t_k} = (-1)^k$, ezért
  $$g''(t_k) = (-1)^k\, t_k^{-7/2}\left(18 + \frac{1}{2}t_k^2\right)$$
  szigorúan váltakozó előjelű. A $g''(t) = 0$ egyenlet az $u = \frac{3}{t}$ helyettesítéssel $\operatorname{tg} u = -u - \frac{1}{4u}$ alakra írható, amelynek minden $\bigl(k\pi + \frac{\pi}{2},\, (k + 1)\pi\bigr)$ intervallumon pontosan egy gyöke van (hiszen $\operatorname{tg} u$ szigorúan nő $-\infty$-től $0$-ig, míg $-u - \frac{1}{4u} < 0$ szigorúan csökken). Így a folytonos $g''$ minden $(t_{k+1}, t_k)$ intervallumban izolált pontban előjelet vált, vagyis $f$-nek végtelen sok inflexiós pontja van (amelyek a $0$-hoz torlódnak).

- **1/e — I (igen).** Az $(1, 2)$ nyílt intervallumon a grafikon alulról domború (konvex), és folytonos kiterjesztése az $[1, 2]$ intervallumra egy konvex $g : [1, 2] \to \mathbb{R}$ függvény, amelyre $g(1) = -1$ és $g(2) = 0$. A két végpontban az $f$ függvény értéke **felfelé** ugrik:
  $$f(1) = 1 > -1 = g(1), \qquad f(2) = 2 > 0 = g(2),$$
  míg $(1, 2)$-n $f(x) = g(x)$. Ezért minden $x \in [1, 2]$-re $g(x) \le f(x)$. Ha $x_1 < x_2 \in [1, 2]$ és $\lambda \in (0, 1)$, akkor $\lambda x_1 + (1 - \lambda)x_2 \in (1, 2)$, tehát
  $$f\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) = g\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) \le \lambda g(x_1) + (1 - \lambda)g(x_2) \le \lambda f(x_1) + (1 - \lambda)f(x_2).$$
  ($\lambda \in \{0, 1\}$ esetén egyenlőség teljesül.) Tehát $f$ valóban konvex az $[1, 2]$ intervallumon.

- **1/f — N (nem).** Az $y = 0 \in (-1, 1)$ értékre tekintsük az $f^{-1}(\{0\}) = \{x \in \mathbb{R} : f(x) = 0\}$ ősképet. Minden $k \in \mathbb{N}_0$ esetén az $x_k = -\frac{3}{\frac{\pi}{2} + k\pi} < 0$ pontban
  $$f(x_k) = -2\sqrt{|x_k|}\cos\!\left(-\frac{\pi}{2} - k\pi\right) = 0.$$
  Mivel az $x_k$ pontok páronként különbözők, $f^{-1}(\{0\})$ végtelen halmaz, így az állítás nem teljesül minden $y \in (-1, 1)$-re.

- **1/g — I (igen).** Ha $(b_n)$ korlátos, akkor létezik $K > 0$, hogy $|b_n| \le K$ minden $n$-re. Ekkor $0 \le |a_n b_n| \le K|a_n|$. Mivel $a_n \to 0$, ezért $K|a_n| \to 0$, és a rendőrelv alapján $a_n b_n \to 0$, azaz az $(a_n b_n)$ sorozat konvergens.

- **1/h — I (igen).** Legyen $h(x) = x \cdot D(x)$, ahol $D(x) = 1$, ha $x \in \mathbb{Q}$, és $D(x) = 0$, ha $x \in \mathbb{R} \setminus \mathbb{Q}$. Az $x_0 = 0$ pontban $h(0) = 0$, és minden $x \in \mathbb{R}$-re
  $$0 \le |h(x)| = |x| \cdot D(x) \le |x|.$$
  A rendőrelv miatt $\lim_{x \to 0} h(x) = 0 = h(0)$, tehát $h$ folytonos a $0$-ban (minden $x_0 \neq 0$ pontban viszont szakadási helye van).

- **1/i — C ($\sqrt{e}$).** A nevezetes $\lim_{n \to \infty} \left(1 + \frac{c}{n}\right)^n = e^c$ határérték alkalmazásával $c = 0{,}5 = \frac{1}{2}$ esetén:
  $$\lim_{n \to \infty} \left(1 + \frac{0{,}5}{n}\right)^n = e^{1/2} = \sqrt{e}.$$

- **1/j — $-\dfrac{1}{\sqrt{1 - x^2}}$.** Az $\arccos x$ függvény $(-1, 1)$-en differenciálható, és a $\arccos x = \frac{\pi}{2} - \arcsin x$ azonosságból (vagy az inverz függvény deriválási szabályával):
  $$(\arccos x)' = -(\arcsin x)' = -\frac{1}{\sqrt{1 - x^2}} \qquad \bigl(x \in (-1, 1)\bigr).$$

- **1/k — C ($26x(x^2 + 1)^{12}$).** A láncszabály szerint:
  $$\Bigl((x^2 + 1)^{13}\Bigr)' = 13(x^2 + 1)^{12} \cdot (x^2 + 1)' = 13(x^2 + 1)^{12} \cdot 2x = 26x(x^2 + 1)^{12}.$$

- **1/l — I (igen).** Az $f(x) = x - \sin x$ függvény mindenütt differenciálható, és deriváltja
  $$f'(x) = 1 - \cos x \ge 0 \qquad (\forall x \in \mathbb{R}).$$
  Így $f$ monoton növekvő $\mathbb{R}$-en. Az $f'(x) = 0$ egyenlet megoldásai pontosan a $2k\pi$ ($k \in \mathbb{Z}$) elszigetelt pontok, tehát nincs olyan nem elfajuló $[a, b]$ intervallum ($a < b$), amelyen $f'$ azonosan $0$ lenne. Ha $f(a) = f(b)$ volna valamely $a < b$-re, a monotonitás miatt $f$ konstans volna $[a, b]$-n, így $f' \equiv 0$ lenne $(a, b)$-n, ami ellentmondás. Tehát $f$ szigorúan monoton növekvő $\mathbb{R}$-en.

- **1/m — $5$.** A nevezetes $\lim_{t \to 0} \frac{\sin t}{t} = 1$ határértéket a $t = 10x \to 0$ helyettesítéssel alkalmazva:
  $$\lim_{x \to 0} \frac{\sin 10x}{2x} = \lim_{x \to 0} \left(5 \cdot \frac{\sin 10x}{10x}\right) = 5 \cdot 1 = 5.$$

- **1/n — C (inflexiós pontja).** Mivel $f'(0) = 1 \neq 0$, a Fermat-tétel szerint a $0$ nem lehet lokális szélsőértékhely. Másfelől $f''(0) = 0$ és $(f'')'(0) = f'''(0) = -1 < 0$, így $f''$ a $0$-ban lokálisan szigorúan csökkenő: létezik $\delta > 0$, hogy $(-\delta, 0)$-n $f''(x) > 0$ (azaz $f$ szigorúan konvex), $(0, \delta)$-n pedig $f''(x) < 0$ (azaz $f$ szigorúan konkáv). Tehát $0$ valóban inflexiós pontja $f$-nek. *(Az érintőtől való eltérés is előjelet vált: a Taylor-formulából $f(x) - (f(0) + f'(0)x) = -\frac{1}{6}x^3 + o(x^3)$.)*

- **1/o — $\dfrac{1}{24}$.** A koszinuszfüggvény $0$ körüli Taylor-sora:
  $$\cos x = \sum_{k=0}^{\infty} \frac{(-1)^k}{(2k)!} x^{2k} = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots,$$
  amiből az $x^4$ együtthatója $a_4 = \frac{\cos^{(4)}(0)}{4!} = \frac{1}{4!} = \frac{1}{24}$.

::: elmelet
**Elméleti háttér — tipikus beugró csapdák összefoglalása:**
- *Konvexitás zárt intervallumon:* Egy belső pontbeli felfelé ugrás elrontja a konvexitást (például $f$ a $[0, 2]$-n nem konvex, mert az $x = 1$ pontban $f(1) = 1$ a $[0{,}5,\ 1{,}5]$ húr felezőpontjának $-0{,}75$-ös értéke fölé ugrik), a **végpontokbeli** felfelé ugrás viszont megőrzi a konvexitást!
- *Szigorú monotonitás és $f'(x) = 0$:* A szigorú monoton növekedéshez nem kell $f'(x) > 0$ mindenütt — elég, hogy $f'(x) \ge 0$ és $f'$ ne tűnjön el egyetlen nem elfajuló intervallumon sem (pl. $x^3$ vagy $x - \sin x$).
- *Inflexiós pont elégséges feltétele:* Ha $f''(a) = 0$ és $f'''(a) \neq 0$, akkor $f''$ előjelet vált $a$-ban, tehát $a$ inflexiós pont (függetlenül attól, hogy $f'(a) = 0$ vagy sem).
:::

---

## 2. feladat

a) Bizonyítsa be, hogy $\mathbb{R}$ nem megszámlálhatóan végtelen! *(5 pont)*

b) Definiálja $a^x$-t $a > 1$ esetén valós $x$-re, feltéve, hogy racionális $x$-re már definiáltuk. Mutassa meg, hogy $a > 1$ esetén $a^{x_1} < a^{x_2}$, ha $x_1 < x_2$ valós számok (ismét felhasználhatja a hasonló tulajdonságot racionális $x$-ekre). *(5 pont)*

c) Definiálja, hogy $f$ lokálisan növekedő az $a \in \mathbb{R}$ pontban. Mondja ki azt a tételt, ami differenciálható függvények lokális növekedési/csökkenési pontjairól és szélsőértékhelyeiről szól. *(5 pont)*

**Megoldás.**

### a) $\mathbb{R}$ nem megszámlálhatóan végtelen (Cantor tétele)

*1. Bizonyítás (egymásba skatulyázott intervallumokkal — a Cantor-tulajdonság alkalmazásával):*

Tegyük fel indirekt, hogy $\mathbb{R}$ megszámlálhatóan végtelen, vagyis elemei sorozatba rendezhetők:
$$\mathbb{R} = \{c_1, c_2, c_3, \dots\}.$$
Rekurzívan konstruáljunk egymásba skatulyázott, korlátos zárt intervallumok $[a_1, b_1] \supset [a_2, b_2] \supset \dots$ sorozatát ($a_n < b_n$) úgy, hogy minden $n \in \mathbb{N}^+$ esetén $c_n \notin [a_n, b_n]$:

1. **Első lépés ($n = 1$):** Válasszunk egy $c_1$-et nem tartalmazó korlátos zárt intervallumot, például $[a_1, b_1] = [c_1 + 1, c_1 + 2]$. Nyilván $a_1 < b_1$ és $c_1 \notin [a_1, b_1]$.
2. **Rekurziós lépés ($n - 1 \to n$):** Ha az $[a_{n-1}, b_{n-1}]$ intervallumot ($a_{n-1} < b_{n-1}$) már kijelöltük, osszuk három egyenlő részre ($d = b_{n-1} - a_{n-1} > 0$):
   $$I_1 = \left[a_{n-1},\ a_{n-1} + \frac{d}{3}\right], \qquad I_2 = \left[a_{n-1} + \frac{d}{3},\ a_{n-1} + \frac{2d}{3}\right], \qquad I_3 = \left[a_{n-1} + \frac{2d}{3},\ b_{n-1}\right].$$
   A szélső két intervallum ($I_1$ és $I_3$) diszjunkt, ezért a $c_n$ szám legfeljebb az egyikükben lehet benne. Válasszuk $[a_n, b_n]$-nek azt a szélső harmadot ($I_1$ vagy $I_3$), amely **nem tartalmazza** $c_n$-et. Ekkor $[a_n, b_n] \subset [a_{n-1}, b_{n-1}]$, $a_n < b_n$, és $c_n \notin [a_n, b_n]$.

A Cantor-féle tulajdonság (egymásba skatulyázott korlátos zárt intervallumok közösrész-tétele) szerint a $\bigcap_{n=1}^{\infty} [a_n, b_n]$ metszet nem üres: létezik olyan $c \in \mathbb{R}$, amelyre $c \in [a_n, b_n]$ minden $n \in \mathbb{N}^+$ esetén.

Mivel feltettük, hogy $\mathbb{R} = \{c_1, c_2, \dots\}$, léteznie kell olyan $k \in \mathbb{N}^+$ indexnek, amelyre $c = c_k$. Ez azonban ellentmondás, mert $c \in [a_k, b_k]$, miközben a konstrukció szerint $c_k \notin [a_k, b_k]$.

Következésképpen $\mathbb{R}$ nem megszámlálhatóan végtelen. $\blacksquare$

*(Megjegyzés — 2. bizonyítás, Cantor átlós eljárása: Ha $\mathbb{R}$ megszámlálható volna, akkor a $(0, 1) \subset \mathbb{R}$ részhalmaz is megszámlálható volna, tehát elemei felsorolhatók: $c_n = 0{,}d_{n1}d_{n2}d_{n3}\dots$ ($n \ge 1$). A $c = 0{,}e_1 e_2 e_3 \dots$ szám, ahol $e_n = 5$, ha $d_{nn} \neq 5$, és $e_n = 4$, ha $d_{nn} = 5$, egyértelmű tizedes tört alakú (nincs benne $0$ vagy $9$ periódus), $c \in (0, 1)$, mégis minden $n$-re az $n$-edik tizedesjegyében eltér $c_n$-től, tehát kimaradt a felsorolásból — ellentmondás.)*

---

### b) $a^x$ definíciója ($a > 1$, $x \in \mathbb{R}$) és szigorú monotonitása

**Definíció.** Legyen $a > 1$ és $x \in \mathbb{R}$. Tekintsük a racionális kitevős hatványok alábbi két halmazát:
$$A_x = \{a^r : r \in \mathbb{Q},\ r < x\}, \qquad B_x = \{a^s : s \in \mathbb{Q},\ s > x\}.$$
Definiáljuk $a^x$-et a következőképpen:
$$a^x := \sup A_x = \inf B_x.$$

**A definíció jóldefiniáltságának igazolása:**
- Az arkhimédészi tulajdonság miatt létezik $x$-nél kisebb és $x$-nél nagyobb racionális szám, így $A_x$ és $B_x$ nem üres.
- Bármely $r < x < s$ ($r, s \in \mathbb{Q}$) esetén a racionális kitevős hatványozás szigorú monotonitása szerint $a^r < a^s$. Így $B_x$ minden eleme felső korlátja $A_x$-nek, ezért a teljességi axióma szerint létezik $\sup A_x$ és $\inf B_x$, továbbá $\sup A_x \le \inf B_x$.
- Az egyenlőséghez rögzítsünk egy $s_0 > x$ racionális számot. Tetszőleges $n \in \mathbb{N}^+$ esetén $\mathbb{Q}$ sűrűsége miatt léteznek olyan $r, s \in \mathbb{Q}$ számok, hogy $r < x < s < s_0$ és $s - r < \frac{1}{n}$. Ekkor:
  $$0 \le \inf B_x - \sup A_x \le a^s - a^r = a^r\left(a^{s - r} - 1\right) \le a^{s_0}\left(a^{1/n} - 1\right).$$
  Mivel $a^{1/n} = \sqrt[n]{a} \to 1$ ($n \to \infty$), a jobb oldal $0$-hoz tart, így szükségképpen $\sup A_x = \inf B_x$.
- Ha $x \in \mathbb{Q}$, akkor a racionális kitevős monotonitás miatt $a^r < a^x < a^s$ minden $r < x < s$ racionálisra, tehát $\sup A_x \le a^x \le \inf B_x$; a kettő egyenlősége miatt az új definíció egybeesik a régivel.

**A szigorú monotonitás bizonyítása ($a > 1$):**

Legyenek $x_1 < x_2$ valós számok. A racionális számok $\mathbb{R}$-beli sűrűségét kétszer alkalmazva (először $x_1$ és $x_2$ között találunk $r_1 \in \mathbb{Q}$-t, majd $r_1$ és $x_2$ között $r_2 \in \mathbb{Q}$-t) léteznek olyan $r_1, r_2 \in \mathbb{Q}$ racionális számok, amelyekre:
$$x_1 < r_1 < r_2 < x_2.$$
Ekkor:
- Mivel $r_1 \in \mathbb{Q}$ és $r_1 > x_1$, $a^{r_1} \in B_{x_1}$, tehát $a^{x_1} = \inf B_{x_1} \le a^{r_1}$. *(Ugyanez csak a szuprémumos definícióból is adódik: minden $r < x_1$ racionálisra $r < r_1 \implies a^r < a^{r_1}$, tehát $a^{r_1}$ felső korlátja $A_{x_1}$-nek, így $\sup A_{x_1} \le a^{r_1}$.)*
- A racionális kitevőkre ismert szigorú monotonitás miatt $r_1 < r_2 \implies a^{r_1} < a^{r_2}$.
- Mivel $r_2 \in \mathbb{Q}$ és $r_2 < x_2$, $a^{r_2} \in A_{x_2}$, tehát $a^{r_2} \le \sup A_{x_2} = a^{x_2}$.

Összefűzve a három egyenlőtlenséget:
$$a^{x_1} \le a^{r_1} < a^{r_2} \le a^{x_2},$$
tehát valóban $a^{x_1} < a^{x_2}$. $\blacksquare$

---

### c) Lokális növekedés definíciója és a differenciálható függvényekre vonatkozó tétel

**Definíció (lokális növekedés).** Az $f$ függvény **lokálisan növekedő** az $a \in \mathbb{R}$ pontban, ha létezik olyan $\delta > 0$, hogy $(a - \delta, a + \delta) \subset D(f)$, és
- minden $x \in (a - \delta, a)$ esetén $f(x) \le f(a)$,
- minden $x \in (a, a + \delta)$ esetén $f(x) \ge f(a)$.

*(Ha mindkét egyenlőtlenség szigorú, akkor $f$ **szigorúan lokálisan növekedő** az $a$ pontban. Hasonlóan, fordított egyenlőtlenségekkel definiáljuk a (szigorúan) lokálisan csökkenő fogalmat.)*

**Tétel (differenciálható függvények lokális monotonitásáról és szélsőértékhelyeiről).** Tegyük fel, hogy $f$ differenciálható az $a \in \mathbb{R}$ pontban. Ekkor:

1. **Szükséges feltételek (Fermat-tétel és társai):**
   - Ha $f$ lokálisan növekedő az $a$ pontban, akkor $f'(a) \ge 0$.
   - Ha $f$ lokálisan csökkenő az $a$ pontban, akkor $f'(a) \le 0$.
   - Ha $f$-nek lokális szélsőértéke (minimuma vagy maximuma) van az $a$ pontban, akkor $f'(a) = 0$.
2. **Elégséges feltételek (a derivált előjele):**
   - Ha $f'(a) > 0$, akkor $f$ szigorúan lokálisan növekedő az $a$ pontban (különösen nincs lokális szélsőértéke $a$-ban).
   - Ha $f'(a) < 0$, akkor $f$ szigorúan lokálisan csökkenő az $a$ pontban (különösen nincs lokális szélsőértéke $a$-ban).

::: elmelet
**Elméleti háttér — az átlós gondolat, a teljesség és a lokális viselkedés:**
- Mind az a), mind a b) rész mélyen a valós számok **teljességi axiómájára** támaszkodik (a Cantor-féle intervallum-skatulyázás, illetve a szuprémum és infimum létezése révén).
- A c) részben különösen fontos megkülönböztetni a *lokális növekedést* egy pontban (ami csak $f(x)$-et hasonlítja $f(a)$-hoz) egy környezetbeli monotonitástól: $f'(a) > 0$ garantálja a szigorú lokális növekedést $a$-ban, de önmagában nem biztosítja, hogy $f$ monoton növekedő legyen $a$ valamely környezetében.
:::

---

## 3. feladat

Egy futó az ábrán látható $P$ pontból indul ($OP = 4\text{ km}$ délre). Az $O$ ponttól $6\text{ km}$-re keletre van az $R$ pont, ahova minél gyorsabban szeretne eljutni. Az $OR$ úton $10\text{ km/h}$ sebességgel, a mezőn $P$-től $Q$-ig $6\text{ km/h}$ sebességgel tud futni. Hol legyen a $Q$ pont, hogy a lehető leggyorsabban eljusson $P$-ből $R$-be? *(10 pont)*

**Megoldás.**

**A $Q$ pont az $OR$ szakaszon az $O$ ponttól $\mathbf{3\text{ km}}$-re keletre (vagyis pontosan az $OR$ szakasz felezőpontjában) legyen. A minimális futási idő $\mathbf{\dfrac{17}{15}\text{ óra} = 1\text{ óra } 8\text{ perc}}$.**

*Levezetés:*

1. **A változó és az értelmezési tartomány megválasztása:**
   Jelölje $x$ a $Q$ pont $O$-tól keletre mért előjeles távolságát kilométerben ($O$ a $0$, $R$ a $6$ koordinátájú pont az $OR$ egyenesen).
   - Ha $x < 0$ (azaz $Q$ az $O$-tól nyugatra esik), akkor $PQ = \sqrt{16 + x^2} > 4 = PO$ és $QR = 6 - x > 6 = OR$, tehát a futó biztosan több idő alatt ér célba, mint $x = 0$-nál.
   - Ha $x > 6$ (azaz $Q$ túlhalad $R$-en), akkor $PQ = \sqrt{16 + x^2} > \sqrt{16 + 36} = PR$, és még vissza is kell futnia $Q$-ból $R$-be, így ez biztosan lassabb, mint $x = 6$-nál (egyenesen $P$-ből $R$-be).
   Következésképpen az optimális $Q$ pont biztosan az $OR$ szakaszon van, vagyis elég az $x \in [0, 6]$ zárt intervallumon keresni a minimumot.

2. **A célfüggvény (teljes futási idő) felírása:**
   Az $OPQ$ derékszögű háromszögben a Pitagorasz-tétel szerint a mezőn megtett út hossza
   $$PQ = \sqrt{OP^2 + OQ^2} = \sqrt{4^2 + x^2} = \sqrt{16 + x^2}\text{ km},$$
   az úton megtett szakasz hossza pedig
   $$QR = 6 - x\text{ km}.$$
   Mivel $t = \frac{s}{v}$, a teljes futási idő (órában):
   $$T(x) = \frac{\sqrt{16 + x^2}}{6} + \frac{6 - x}{10}, \qquad x \in [0, 6].$$

3. **Stacionárius pont keresése (első derivált):**
   A $T$ függvény folytonos $[0, 6]$-on és differenciálható (sőt egész $\mathbb{R}$-en):
   $$T'(x) = \frac{1}{6} \cdot \frac{2x}{2\sqrt{16 + x^2}} - \frac{1}{10} = \frac{x}{6\sqrt{16 + x^2}} - \frac{1}{10}.$$
   Oldjuk meg a $T'(x) = 0$ egyenletet az $x \in [0, 6]$ intervallumon:
   $$\frac{x}{6\sqrt{16 + x^2}} = \frac{1}{10} \iff 10x = 6\sqrt{16 + x^2} \iff 5x = 3\sqrt{16 + x^2}.$$
   Mivel $x \ge 0$, mindkét oldal nemnegatív, így a négyzetre emelés ekvivalens átalakítás:
   $$25x^2 = 9(16 + x^2) \iff 25x^2 = 144 + 9x^2 \iff 16x^2 = 144 \iff x^2 = 9.$$
   Az $x \ge 0$ feltétel miatt az egyetlen megoldás:
   $$x = 3 \in (0, 6).$$

4. **Globális minimum igazolása:**
   - *Első derivált előjele:* Mivel a $T'(x) = 0$ egyenletnek pontosan egy gyöke van $[0, 6]$-on, és $T'(0) = -\frac{1}{10} < 0$, míg $T'(6) = \frac{6}{6\sqrt{52}} - \frac{1}{10} = \frac{1}{\sqrt{52}} - \frac{1}{10} > 0$ (mert $\sqrt{52} < \sqrt{100} = 10$), ezért:
     - $x \in [0, 3)$ esetén $T'(x) < 0$, így $T$ szigorúan csökken $[0, 3]$-on;
     - $x \in (3, 6]$ esetén $T'(x) > 0$, így $T$ szigorúan nő $[3, 6]$-on.
   - *(Második deriválttal is azonnal ellenőrizhető:)*
     $$T''(x) = \frac{1}{6} \cdot \frac{\sqrt{16 + x^2} - x \cdot \frac{x}{\sqrt{16 + x^2}}}{16 + x^2} = \frac{8}{3(16 + x^2)^{3/2}} > 0 \qquad (\forall x \in \mathbb{R}),$$
     tehát $T$ szigorúan konvex, így az $x = 3$ stacionárius pont **szigorú abszolút minimumhely**.

5. **Minimális idő kiszámítása és végpontok összehasonlítása:**
   - Optimum ($x = 3$): $PQ = \sqrt{16 + 9} = 5\text{ km}$, $QR = 3\text{ km}$,
     $$T(3) = \frac{5}{6} + \frac{3}{10} = \frac{25 + 9}{30} = \frac{34}{30} = \frac{17}{15}\text{ óra} = 68\text{ perc}.$$
   - Ellenőrzés a végpontokban: $T(0) = \frac{4}{6} + \frac{6}{10} = \frac{19}{15}\text{ óra} = 76\text{ perc}$, illetve $T(6) = \frac{\sqrt{52}}{6} \approx 1{,}202\text{ óra} \approx 72{,}1\text{ perc}$ — mindkettő valóban nagyobb, mint $\frac{17}{15} \approx 1{,}133\text{ óra}$.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.85]
  % OR ut (O-Q szurke, Q-R kiemelt optimalis ut)
  \draw[thick, black!40] (0, 0) -- (3, 0);
  \draw[very thick, red!80!black] (3, 0) -- (6, 0);
  % OP fuggoleges tavolsag
  \draw[dashed, black!60, thick] (0, 0) -- (0, -4);
  % PQ optimalis ut a mezon
  \draw[very thick, blue!80!black] (0, -4) -- (3, 0);
  % Derekszog O-nal
  \draw[thin, black!60] (0.3, 0) -- (0.3, -0.3) -- (0, -0.3);
  % Feliratok
  \node[above] at (1.5, 0.08) {\scriptsize $x = 3\text{ km}$};
  \node[above, red!80!black] at (4.5, 0.08) {\scriptsize $6 - x = 3\text{ km}$ ($10\text{ km/h}$)};
  \node[left] at (-0.1, -2) {\scriptsize $4\text{ km}$};
  \node[below right, blue!80!black] at (1.55, -2.05) {\scriptsize $PQ = 5\text{ km}$ ($6\text{ km/h}$)};
  % Pontok
  \fill[black] (0, 0) circle (2.2pt) node[above left] {\footnotesize $O$};
  \fill[blue!80!black] (3, 0) circle (2.4pt) node[below right] {\footnotesize $Q$};
  \fill[black] (6, 0) circle (2.2pt) node[above right] {\footnotesize $R$};
  \fill[black] (0, -4) circle (2.2pt) node[below left] {\footnotesize $P$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

::: elmelet
**Elméleti háttér — optimalizálás és a Snellius–Descartes-törvény:**
- Korlátos zárt intervallumon értelmezett folytonos célfüggvénynek a Weierstrass-tétel garantálja az abszolút minimumát; a lehetséges helyek a stacionárius pontok ($T'(x) = 0$) és a végpontok ($x = 0$, $x = 6$).
- Érdekesség: ha $\theta$ a $PQ$ szakasz és a függőleges $OP$ közti szög, akkor $\sin\theta = \frac{x}{\sqrt{16 + x^2}}$, így a $T'(x) = 0$ feltétel éppen a $\sin\theta = \frac{v_{\text{mező}}}{v_{\text{út}}} = \frac{6}{10} = \frac{3}{5}$ **Snellius–Descartes-törvény** (Fermat elve a legrövidebb időről). Ha $OR < 3\text{ km}$ lenne, a stacionárius pont kívül esne $[0, OR]$-en, és a végpont ($Q = R$, egyenesen a célba futás) lenne optimális!
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a korlátos zárt intervallumon folytonos függvényekre vonatkozó három tételt (korlátosság, Weierstrass, Bolzano–Darboux). *(10 pont)*

b) Mondja ki a L'Hospital-szabályt. Bizonyítsa az $\alpha = a + 0$, $\beta = b$, „$0/0$” speciális esetben. Alkalmazásával adja meg $\displaystyle\lim_{x \to 0+0} x \log x$ és $\displaystyle\lim_{x \to 0} \frac{\cos x - 1}{x^2}$ értékét. *(10 pont)*

**Megoldás.**

### a) Korlátos zárt intervallumon folytonos függvények három tétele

Mindhárom tételben legyen $[a, b] \subset \mathbb{R}$ ($a < b$) korlátos zárt intervallum, és jelölje $f \in C[a, b]$, hogy az $f : [a, b] \to \mathbb{R}$ függvény folytonos az $[a, b]$ intervallumon (az $(a, b)$ belső pontokban folytonos, $a$-ban jobbról, $b$-ben balról folytonos).

---

#### 1. Korlátossági tétel

> **Tétel (korlátosság).** Ha $f \in C[a, b]$, akkor $f$ korlátos az $[a, b]$ intervallumon, azaz létezik olyan $K > 0$, hogy $|f(x)| \le K$ minden $x \in [a, b]$-re.

*Bizonyítás.* Indirekt: tegyük fel, hogy $f$ nem korlátos az $[a, b]$ intervallumon. Ekkor minden $n \in \mathbb{N}^+$ egész számhoz létezik olyan $x_n \in [a, b]$ pont, amelyre
$$|f(x_n)| > n.$$
Az $(x_n)$ sorozat elemei az $[a, b]$ korlátos intervallumban helyezkednek el, tehát $(x_n)$ korlátos. A **Bolzano–Weierstrass-tétel** szerint van konvergens részsorozata: létezik $x_{n_k} \to c \in \mathbb{R}$. Mivel $a \le x_{n_k} \le b$ minden $k$-ra, a rendezés határátmenetben való megőrzése miatt $c \in [a, b]$.

Mivel $f$ folytonos a $c \in [a, b]$ pontban (az $[a, b]$-re szorítkozva), a folytonosság átviteli elve szerint
$$\lim_{k \to \infty} f(x_{n_k}) = f(c) \in \mathbb{R}.$$
Minden konvergens sorozat korlátos, így $\bigl(f(x_{n_k})\bigr)$ korlátos. Ezzel szemben minden $k \ge 1$-re
$$|f(x_{n_k})| > n_k \ge k,$$
tehát $\bigl(|f(x_{n_k})|\bigr)$ nem korlátos — ellentmondás. Következésképpen $f$ korlátos $[a, b]$-n. $\blacksquare$

---

#### 2. Weierstrass-tétel (maximum és minimum létezése)

> **Tétel (Weierstrass).** Ha $f \in C[a, b]$, akkor $f$ felveszi a maximumát és a minimumát az $[a, b]$ intervallumon, vagyis léteznek olyan $x_{\min}, x_{\max} \in [a, b]$ pontok, amelyekre minden $x \in [a, b]$ esetén
> $$f(x_{\min}) \le f(x) \le f(x_{\max}).$$

*Bizonyítás.* Az előző tétel szerint $f$ korlátos az $[a, b]$-n, ezért az $R(f) = \{f(x) : x \in [a, b]\}$ nem üres, felülről korlátos halmaznak a teljességi axióma szerint létezik véges szuprémuma:
$$M = \sup\{f(x) : x \in [a, b]\} \in \mathbb{R}.$$
Megmutatjuk, hogy létezik $x_{\max} \in [a, b]$, amelyre $f(x_{\max}) = M$.

Tegyük fel indirekt, hogy minden $x \in [a, b]$ esetén $f(x) < M$. Ekkor $M - f(x) > 0$ minden $x \in [a, b]$-re, tehát a
$$g(x) = \frac{1}{M - f(x)}$$
függvény értelmezett és folytonos az $[a, b]$ intervallumon (folytonos függvények nem nulla nevezőjű hányadosa). Az 1. tétel (korlátossági tétel) szerint $g$ korlátos $[a, b]$-n: létezik $K > 0$, hogy minden $x \in [a, b]$-re
$$\frac{1}{M - f(x)} \le K \implies M - f(x) \ge \frac{1}{K} \implies f(x) \le M - \frac{1}{K}.$$
Eszerint $M - \frac{1}{K}$ felső korlátja az $R(f)$ értékkészletnek, noha $M - \frac{1}{K} < M$, ami ellentmond annak, hogy $M = \sup R(f)$ a **legkisebb** felső korlát.

Tehát létezik $x_{\max} \in [a, b]$, ahol $f(x_{\max}) = M = \max_{[a, b]} f$. A minimum létezése ugyanígy adódik, ha a fenti eredményt a szintén folytonos $-f \in C[a, b]$ függvényre alkalmazzuk (hiszen $\max(-f) = -\min f$). $\blacksquare$

---

#### 3. Bolzano–Darboux-tétel (közbülsőérték-tétel)

> **Tétel (Bolzano–Darboux).** Ha $f \in C[a, b]$, akkor $f$ felvesz minden $f(a)$ és $f(b)$ közötti értéket: ha $c$ az $f(a)$ és $f(b)$ közé esik, akkor létezik olyan $\xi \in [a, b]$, amelyre $f(\xi) = c$.

*Bizonyítás.* Ha $c = f(a)$ vagy $c = f(b)$, akkor $\xi = a$, illetve $\xi = b$ megfelelő. Feltehetjük tehát, hogy $f(a) < c < f(b)$ (az $f(a) > c > f(b)$ eset a $-f$ függvényre és a $-c$ értékre való áttéréssel visszavezethető erre).

Tekintsük a
$$H = \{x \in [a, b] : f(x) \le c\}$$
halmazt. Mivel $f(a) < c$, $a \in H$, tehát $H \neq \emptyset$, és $H \subset [a, b]$ miatt $b$ felső korlátja $H$-nak. A teljességi axióma szerint létezik
$$\xi = \sup H \in [a, b].$$
Megmutatjuk, hogy $f(\xi) = c$:

1. **$f(\xi) \le c$:** A szuprémum jellemzése szerint minden $n \in \mathbb{N}^+$-hoz létezik $x_n \in H$, amelyre $\xi - \frac{1}{n} < x_n \le \xi$. A rendőrelvből $x_n \to \xi$, így $f$ folytonossága miatt $f(x_n) \to f(\xi)$. Mivel $x_n \in H$, minden $n$-re $f(x_n) \le c$, ahonnan határátmenettel $f(\xi) \le c$.
   Különösen $f(\xi) \le c < f(b)$, tehát $\xi \neq b$, vagyis $\xi < b$.
2. **$f(\xi) \ge c$:** Mivel $\xi = \sup H$ és $\xi < b$, minden $x \in (\xi, b]$ pontra $x \notin H$, azaz $f(x) > c$. Mivel $f$ folytonos $\xi$-ben, jobbról is folytonos ott, így a rendezés megőrzése miatt
   $$f(\xi) = \lim_{x \to \xi + 0} f(x) \ge c.$$

Az $f(\xi) \le c$ és $f(\xi) \ge c$ egyenlőtlenségekből $f(\xi) = c$. $\blacksquare$

---

### b) A L'Hospital-szabály, bizonyítása és alkalmazásai

#### 1. A tétel kimondása

> **Tétel (L'Hospital-szabály).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$) és $\beta \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Tegyük fel, hogy az $f$ és $g$ függvények differenciálhatók $\alpha$ egy $\dot{U}$ pontozott környezetében, ahol minden $x \in \dot{U}$-ra $g(x) \neq 0$ és $g'(x) \neq 0$, továbbá teljesül az alábbi két eset valamelyike:
> - **„$0/0$” eset:** $\displaystyle\lim_{x \to \alpha} f(x) = \lim_{x \to \alpha} g(x) = 0$;
> - **„$\ast/\infty$” eset:** $\displaystyle\lim_{x \to \alpha} |g(x)| = +\infty$.
>
> Ha létezik a
> $$\lim_{x \to \alpha} \frac{f'(x)}{g'(x)} = \beta$$
> határérték, akkor létezik a $\displaystyle\lim_{x \to \alpha} \frac{f(x)}{g(x)}$ határérték is, és értéke szintén $\beta$:
> $$\lim_{x \to \alpha} \frac{f(x)}{g(x)} = \beta.$$

---

#### 2. Bizonyítás az $\alpha = a + 0$, $\beta = b \in \mathbb{R}$, „$0/0$” speciális esetben

A feltevés szerint létezik olyan $\delta_0 > 0$, hogy az $(a, a + \delta_0)$ jobb oldali környezetben $f$ és $g$ differenciálható, $g(x) \neq 0$, $g'(x) \neq 0$, továbbá
$$\lim_{x \to a + 0} f(x) = \lim_{x \to a + 0} g(x) = 0 \qquad \text{és} \qquad \lim_{x \to a + 0} \frac{f'(x)}{g'(x)} = b \in \mathbb{R}.$$

Legyen $\varepsilon > 0$ tetszőleges. A $\lim_{x \to a + 0} \frac{f'(x)}{g'(x)} = b$ definíciója szerint létezik olyan $0 < \delta \le \delta_0$, hogy minden $t \in (a, a + \delta)$ esetén
$$\left|\frac{f'(t)}{g'(t)} - b\right| < \varepsilon.$$

Terjesszük ki (vagy definiáljuk újra) $f$-et és $g$-t az $a$ pontban $f(a) := 0$ és $g(a) := 0$ értékekkel. A „$0/0$” feltétel miatt a kiterjesztett $f$ és $g$ függvények jobbról folytonosak $a$-ban, az $(a, a + \delta)$ intervallumon pedig differenciálhatók (tehát folytonosak is).

Rögzítsünk egy tetszőleges $x \in (a, a + \delta)$ pontot. Ekkor $f, g \in C[a, x]$, mindkettő differenciálható az $(a, x)$ nyílt intervallumon, és ott $g'(t) \neq 0$. A **Cauchy-féle középértéktétel** szerint létezik olyan $c \in (a, x)$, amelyre
$$\frac{f(x)}{g(x)} = \frac{f(x) - f(a)}{g(x) - g(a)} = \frac{f'(c)}{g'(c)}.$$
Mivel $a < c < x < a + \delta$, ezért $c \in (a, a + \delta)$, amiből a $\delta$ megválasztása alapján következik:
$$\left|\frac{f(x)}{g(x)} - b\right| = \left|\frac{f'(c)}{g'(c)} - b\right| < \varepsilon.$$

Mivel ez minden $x \in (a, a + \delta)$ esetén teljesül, igazoltuk, hogy $\displaystyle\lim_{x \to a + 0} \frac{f(x)}{g(x)} = b$. $\blacksquare$

---

#### 3. Alkalmazások

*(Az Analízis 1 előadás jelölésének megfelelően $\log x$ a természetes alapú logaritmust jelöli.)*

**Első határérték:** $\displaystyle\lim_{x \to 0 + 0} x \log x = \mathbf{0}$.

*Számítás:* Mivel $x \to 0 + 0$ és $\log x \to -\infty$, ez egy $0 \cdot (-\infty)$ határozatlan alak. Írjuk át törtté, hogy a L'Hospital-szabály „$\ast/\infty$” esete alkalmazható legyen:
$$x \log x = \frac{\log x}{1/x} \qquad (x > 0).$$
Ellenőrizzük a feltételeket a $(0, 1)$ jobb oldali környezetben: $f(x) = \log x$ és $g(x) = \frac{1}{x}$ differenciálhatók, $g(x) = \frac{1}{x} \neq 0$, $g'(x) = -\frac{1}{x^2} \neq 0$, és $\lim_{x \to 0+0} |g(x)| = +\infty$.
A deriváltak hányadosának határértéke:
$$\lim_{x \to 0 + 0} \frac{(\log x)'}{(1/x)'} = \lim_{x \to 0 + 0} \frac{1/x}{-1/x^2} = \lim_{x \to 0 + 0} (-x) = 0.$$
A L'Hospital-szabály szerint tehát létezik az eredeti határérték is, és
$$\lim_{x \to 0 + 0} x \log x = \lim_{x \to 0 + 0} \frac{\log x}{1/x} = 0.$$

---

**Második határérték:** $\displaystyle\lim_{x \to 0} \frac{\cos x - 1}{x^2} = \mathbf{-\dfrac{1}{2}}$.

*Számítás:* Legyen $f(x) = \cos x - 1$ és $g(x) = x^2$. Mindkettő mindenütt differenciálható, a $0$ egy pontozott környezetében $g(x) = x^2 \neq 0$ és $g'(x) = 2x \neq 0$, továbbá $\lim_{x \to 0}(\cos x - 1) = 0$ és $\lim_{x \to 0} x^2 = 0$ („$0/0$” alak).

A deriváltak hányadosa:
$$\frac{f'(x)}{g'(x)} = \frac{-\sin x}{2x}.$$
Ez ismét „$0/0$” alakú ($-\sin x \to 0$ és $2x \to 0$), és $f'(x) = -\sin x$, $g'(x) = 2x$ mindenütt differenciálhatók, $g''(x) = 2 \neq 0$. A L'Hospital-szabályt még egyszer alkalmazva:
$$\lim_{x \to 0} \frac{-\sin x}{2x} \overset{\text{L'H}}{=} \lim_{x \to 0} \frac{-\cos x}{2} = -\frac{\cos 0}{2} = -\frac{1}{2}.$$
*(A második lépés a nevezetes $\lim_{x \to 0} \frac{\sin x}{x} = 1$ határértékkel is azonnal adódik: $-\frac{1}{2} \cdot \frac{\sin x}{x} \to -\frac{1}{2}$.)*

Mivel a deriváltak hányadosának határértéke létezik, a L'Hospital-szabály kétszeri alkalmazása alapján:
$$\lim_{x \to 0} \frac{\cos x - 1}{x^2} = -\frac{1}{2}.$$

::: elmelet
**Elméleti háttér — az analízis gerincét adó tételek lánca:**
- A korlátos zárt intervallumon folytonos függvények három tétele (**korlátosság $\to$ Weierstrass**, illetve **Bolzano–Darboux**) együttesen adja meg, hogy $f([a, b]) = [\min f, \max f]$; a teljességi axióma nélkül (például $\mathbb{Q}$-n) mindhárom hamis.
- A L'Hospital-szabály bizonyítása a **Cauchy-féle középértéktételre** épül, amely a Rolle-tételen át éppen a Weierstrass-tételből következik. Fontos emlékezni, hogy a szabály csak egyirányú: $\lim \frac{f'}{g'}$ létezéséből következik $\lim \frac{f}{g}$ létezése, megfordítva nem.
:::

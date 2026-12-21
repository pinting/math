# Minta vizsga 06 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #06 | Lefedett vizsgatételek: 6, 11, 24, 29, 39)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** folytonosság vs. differenciálhatóság a $0$-ban ($x\sin(3/x)$), megszüntethető szakadás, végtelen sok zérushely, parabola deriváltja, $a_{n+1} - a_n \to 0$ nem elégséges feltétel, $\mathbb{R} \setminus \mathbb{Q}$ számossága, gyöktelenítés, nevezetes trigonometrikus határérték ($\operatorname{tg}$), exponenciális függvény monotonitása $0 < a < 1$-re, láncszabály, $0^0$ határozatlan alak, $\log(1 + x)$ Taylor-polinomja, lineáris differenciálegyenlet kezdeti feltétellel, konvex függvény differenciálhatósága.
- **Alapvető vizsgatételek (2. feladat):** $a_{n+1} - a_n \to 0$, részsorozatok és rendezés megőrzése határátmenetben (6. tétel); $a^x$ ($a > 0, x \in \mathbb{R}$) felépítése, jóldefiniáltsága és az $a^{x+y} = a^x a^y$ azonosság igazolása (24. tétel); $f' = kf$ és $h' = -gt$ differenciálegyenletek összes megoldása, egyértelműség és alkalmazási modell (39. tétel).
- **Gyakorlati számítások (3. feladat):** racionális törtfüggvények határértékének és folytonosságának formális $\varepsilon$–$\delta$ bizonyítása kétlépcsős lokalizálással.
- **Nagy bizonyítások (4. feladat):** egyenlő számosság, megszámlálhatóság, megszámlálható unió, $\mathbb{Q}$ és az algebrai számok megszámlálhatósága, $\mathbb{R}$ megszámlálhatatlansága és Cantor tétele (11. tétel); differenciálhatóság $f^*$ segédfüggvényes jellemzése és a láncszabály szigorú bizonyítása (29. tétel).

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **I** | **1/f** | **N** | **1/k** | **C** ($2x e^{x^2}$) |
| **1/b** | **N** | **1/g** | **N** | **1/l** | **C** ($1$) |
| **1/c** | **A** (megszüntethető) | **1/h** | **C** ($2$) | **1/m** | **B** ($x - \frac{x^2}{2}$) |
| **1/d** | **I** | **1/i** | **$2$** | **1/n** | **B** ($f(t) = 5e^{-4t}$) |
| **1/e** | **B** ($-1$) | **1/j** | **B** ($a^{x_1} > a^{x_2}$) | **1/o** | **N** |

*Részletes indoklások:*

- **1/a — I (igen).** Vizsgáljuk a két féloldali határértéket a $0$-ban:
  - balról: $\lim_{x \to 0 - 0} f(x) = \lim_{x \to 0 - 0} \frac{1}{2}x^2 = 0$;
  - jobbról: minden $x \in (0, 1)$-re $0 \le \left|x\sin\!\left(\frac{3}{x}\right)\right| \le x$, így a rendőrelv szerint $\lim_{x \to 0 + 0} f(x) = 0$.
  Mivel $f(0) = 0$ megegyezik a kétoldali határértékkel, $f$ **folytonos** az $x = 0$ pontban.

- **1/b — N (nem).** A jobb oldali differenciahányados ($0 < x < 1$):
  $$\frac{f(x) - f(0)}{x - 0} = \frac{x\sin\!\left(\frac{3}{x}\right)}{x} = \sin\!\left(\frac{3}{x}\right).$$
  Ha $x \to 0 + 0$, akkor $\sin\!\left(\frac{3}{x}\right)$ végtelen sokszor felveszi a $+1$ és a $-1$ értéket is (például $k \in \mathbb{N}$ ($k \ge 1$) esetén $x_k = \frac{3}{\frac{\pi}{2} + 2k\pi} \to 0^+$ mentén $+1$, míg $y_k = \frac{3}{-\frac{\pi}{2} + 2k\pi} \to 0^+$ mentén $-1$, és $x_k, y_k \in (0, 1)$), így a jobb oldali határérték — tehát $f'(0)$ — nem létezik. (A bal oldali derivált $f'_-(0) = 0$ létezik, de ez nem elég.)

- **1/c — A (megszüntethető).** Az $x = 1$ egy pontozott környezetében $f(x) = x\sin\!\left(\frac{3}{x}\right)$ folytonos függvény, így létezik a véges kétoldali határérték:
  $$\lim_{x \to 1} f(x) = 1 \cdot \sin 3 \approx 0{,}1411.$$
  Mivel $f(1) = 1{,}5 \neq \sin 3$, az $x = 1$ **megszüntethető** szakadási hely (elég volna $f(1)$-et $\sin 3$-ra átdefiniálni a folytonossághoz).

- **1/d — I (igen).** Minden $k \in \mathbb{N}$ ($k \ge 1$) esetén az $x_k = \frac{3}{k\pi}$ pontra $0 < x_k \le \frac{3}{\pi} < 1$, tehát $x_k \in (0, 2] \setminus \{1\}$, és
  $$f(x_k) = \frac{3}{k\pi}\sin(k\pi) = 0.$$
  Így $f$-nek végtelen sok zérushelye van a $[0, 2]$ intervallumon (a $0$-val együtt).

- **1/e — B ($-1$).** A $(-2, 0)$ nyílt intervallumon $f(x) = \frac{1}{2}x^2$, amelynek deriváltja $f'(x) = x$, így $f'(-1) = -1$.

- **1/f — N (nem).** Ez csak szükséges, de nem elégséges feltétel. Ellenpélda: $a_n = \sqrt{n}$, amelyre $a_{n+1} - a_n = \sqrt{n + 1} - \sqrt{n} = \frac{1}{\sqrt{n + 1} + \sqrt{n}} \to 0$, mégis $a_n \to +\infty$ (divergens).

- **1/g — N (nem).** Ha $\mathbb{R} \setminus \mathbb{Q}$ megszámlálható volna, akkor $\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})$ két megszámlálható halmaz uniójaként megszámlálható lenne, ami ellentmond Cantor tételének ($\mathbb{R}$ nem megszámlálható).

- **1/h — C ($2$).** Bővítsünk a konjugálttal (gyöktelenítés):
  $$\sqrt{n^2 + 4n} - n = \frac{(n^2 + 4n) - n^2}{\sqrt{n^2 + 4n} + n} = \frac{4n}{n\left(\sqrt{1 + \frac{4}{n}} + 1\right)} = \frac{4}{\sqrt{1 + \frac{4}{n}} + 1} \xrightarrow{n \to \infty} \frac{4}{1 + 1} = 2.$$

- **1/i — $2$.** Használjuk a $\operatorname{tg} u = \frac{\sin u}{\cos u}$ definíciót és a $\lim_{u \to 0}\frac{\sin u}{u} = 1$ nevezetes határértéket ($u = 4x \to 0$):
  $$\lim_{x \to 0} \frac{\operatorname{tg}(4x)}{2x} = \lim_{x \to 0} \left(2 \cdot \frac{\sin(4x)}{4x} \cdot \frac{1}{\cos(4x)}\right) = 2 \cdot 1 \cdot \frac{1}{1} = 2.$$

- **1/j — B ($a^{x_1} > a^{x_2}$).** Ha $0 < a < 1$, akkor az $x \mapsto a^x$ exponenciális függvény **szigorúan monoton csökkenő** $\mathbb{R}$-en, tehát $x_1 < x_2 \implies a^{x_1} > a^{x_2}$.

- **1/k — C ($2x e^{x^2}$).** A láncszabály szerint (külső függvény $e^u$, belső $u = x^2$):
  $$\left(e^{x^2}\right)' = e^{x^2} \cdot (x^2)' = 2x e^{x^2}.$$

- **1/l — C ($1$).** Írjuk át exponenciális alakra ($x > 0$, ahol $\log$ a természetes logaritmus): $x^x = e^{x \log x}$. Mivel a L'Hospital-szabállyal
  $$\lim_{x \to 0 + 0} x \log x = \lim_{x \to 0 + 0} \frac{\log x}{1/x} \overset{\text{L'H}}{=} \lim_{x \to 0 + 0} \frac{1/x}{-1/x^2} = \lim_{x \to 0 + 0} (-x) = 0,$$
  az $e^u$ folytonossága miatt $\lim_{x \to 0 + 0} x^x = e^0 = 1$.

- **1/m — B ($x - \dfrac{x^2}{2}$).** Az $f(x) = \log(1 + x)$ (természetes logaritmus) deriváltjai $0$-ban: $f(0) = \log 1 = 0$, $f'(x) = \frac{1}{1 + x} \implies f'(0) = 1$, $f''(x) = -\frac{1}{(1 + x)^2} \implies f''(0) = -1$. Így
  $$T_2(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 = x - \frac{x^2}{2}.$$

- **1/n — B ($f(t) = 5e^{-4t}$).** Az $f'(t) = -4f(t)$ egyenlet általános megoldása $f(t) = Ce^{-4t}$. Az $f(0) = 5$ kezdeti feltételből $C e^0 = C = 5$, tehát $f(t) = 5e^{-4t}$.

- **1/o — N (nem).** Nyílt intervallumon minden konvex függvény folytonos (sőt minden pontban létezik a bal és a jobb oldali deriváltja is), de nem feltétlenül differenciálható minden pontban. Klasszikus ellenpélda az $f(x) = |x|$ függvény a $(-1, 1)$ (vagy $\mathbb{R}$) nyílt intervallumon: konvex, mégsem differenciálható az $x = 0$ pontban ($f'_-(0) = -1 \neq 1 = f'_+(0)$).

::: elmelet
**Elméleti háttér — a $0$-beli viselkedés finomságai (1/a–1/b):**
- Az $x\sin(3/x)$ függvény (a $0$-ban $0$ értékkel kiegészítve) klasszikus példa arra, hogy a folytonosságból **nem** következik a differenciálhatóság (az oszcilláció amplitúdója $0$-hoz tart, de a meredeksége nem csillapodik le).
- Összehasonlításképpen: $x^2 \sin(3/x)$ (a $0$-ban $0$ értékkel kiegészítve) már differenciálható a $0$-ban is ($f'(0) = 0$), de deriváltja nem folytonos a $0$-ban!
:::

---

## 2. feladat

a) Bizonyítsa be, hogy ha $(a_n)$ konvergens, akkor $a_{n+1} - a_n \to 0$ (és adjon ellenpéldát a megfordításra)! Definiálja a részsorozatot, bizonyítsa, hogy konvergens sorozat minden részsorozata ugyanoda tart, továbbá mondja ki és bizonyítsa a rendezés megőrzését határátmenetben! *(5 pont)*

b) Adja meg az $a^x$ ($a > 0$, $x \in \mathbb{R}$) hatványozás felépítését és pontos definícióját ($a > 1$ esetén szuprémummal/infimummal), igazolja a definíció jóldefiniáltságát, és bizonyítsa az $a^{x+y} = a^x \cdot a^y$ hatványazonosságot! *(5 pont)*

c) Adja meg az $f'(t) = k f(t)$ ($k \in \mathbb{R}$) és a $h'(t) = -gt$ differenciálegyenletek összes megoldását $\mathbb{R}$-en, bizonyítsa is az egyértelműségüket, és mutassa be a radioaktív bomlás vagy Newton lehűlési törvényének modelljét! *(5 pont)*

**Megoldás.**

### a) Szomszédos tagok különbsége, részsorozatok, rendezés megőrzése *(6. tétel)*

#### 1. $a_n \to a \implies a_{n+1} - a_n \to 0$ (és ellenpélda a megfordításra)

> **Tétel.** Ha $a_n \to a \in \mathbb{R}$, akkor $\lim_{n \to \infty} (a_{n+1} - a_n) = 0$.

*Bizonyítás:* Legyen $\varepsilon > 0$ tetszőleges. Mivel $a_n \to a$, létezik olyan $n_0 \in \mathbb{N}$, hogy minden $k \ge n_0$ esetén $|a_k - a| < \frac{\varepsilon}{2}$. Ekkor minden $n \ge n_0$-ra egyszerre $n \ge n_0$ és $n + 1 \ge n_0$, így a háromszög-egyenlőtlenség szerint:
$$|a_{n+1} - a_n| = |(a_{n+1} - a) + (a - a_n)| \le |a_{n+1} - a| + |a_n - a| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
Tehát $a_{n+1} - a_n \to 0$. $\blacksquare$

**Ellenpélda a megfordításra:** Legyen $a_n = \sqrt{n}$ ($n \in \mathbb{N}$). Ekkor
$$a_{n+1} - a_n = \sqrt{n + 1} - \sqrt{n} = \frac{1}{\sqrt{n + 1} + \sqrt{n}} \xrightarrow{n \to \infty} 0,$$
de $a_n = \sqrt{n} \to +\infty$, tehát $(a_n)$ divergens. *(Másik klasszikus példa: $a_n = \sum_{k=1}^n \frac{1}{\sqrt{k}} \ge \sqrt{n} \to +\infty$, ahol $a_{n+1} - a_n = \frac{1}{\sqrt{n+1}} \to 0$.)*

#### 2. Részsorozat definíciója és konvergens sorozat részsorozatai

> **Definíció (részsorozat).** Legyen $(a_n)$ sorozat, és legyen $n_1 < n_2 < n_3 < \dots$ természetes számok szigorúan növekedő sorozata. Ekkor a $b_k := a_{n_k}$ ($k \in \mathbb{N}$) sorozatot az $(a_n)$ sorozat **részsorozatának** nevezzük.

*Megfigyelés:* Teljes indukcióval minden $k \in \mathbb{N}$-re $n_k \ge k$ (hiszen $n_1 \ge 1$, és ha $n_k \ge k$, akkor $n_{k+1} > n_k \ge k \implies n_{k+1} \ge k + 1$).

> **Tétel.** Ha $a_n \to a \in \mathbb{R}$, akkor $(a_n)$ minden $(a_{n_k})$ részsorozata is $a$-hoz tart.

*Bizonyítás:* Legyen $\varepsilon > 0$ tetszőleges. Mivel $a_n \to a$, van olyan $n_0 \in \mathbb{N}$, hogy minden $n \ge n_0$-ra $|a_n - a| < \varepsilon$. Ekkor minden $k \ge n_0$ esetén $n_k \ge k \ge n_0$, így
$$|a_{n_k} - a| < \varepsilon.$$
Tehát $k_0 := n_0$ megfelelő küszöbindex, vagyis $a_{n_k} \to a$. $\blacksquare$

#### 3. A rendezés megőrzése határátmenetben

> **Tétel.** Ha egy $N \in \mathbb{N}$ küszöbtől kezdve (speciálisan minden $n \in \mathbb{N}$-re) $a_n \le b_n$, továbbá $a_n \to a \in \mathbb{R}$ és $b_n \to b \in \mathbb{R}$, akkor $a \le b$.

*Bizonyítás (indirekt):* Tegyük fel, hogy $a > b$, és legyen $\varepsilon := \frac{a - b}{2} > 0$.
Mivel $a_n \to a$, van $n_1 \in \mathbb{N}$, hogy $n \ge n_1 \implies a_n > a - \varepsilon = \frac{a + b}{2}$.
Mivel $b_n \to b$, van $n_2 \in \mathbb{N}$, hogy $n \ge n_2 \implies b_n < b + \varepsilon = \frac{a + b}{2}$.
Ekkor bármely $n \ge \max\{N, n_1, n_2\}$ indexre
$$b_n < \frac{a + b}{2} < a_n,$$
ami ellentmond az $a_n \le b_n$ feltételnek. Tehát $a \le b$. $\blacksquare$

*(Megjegyzés: szigorú egyenlőtlenség nem feltétlenül marad meg határátmenetben, pl. $a_n = \frac{1}{2n} < \frac{1}{n} = b_n$, mégis $\lim a_n = \lim b_n = 0$.)*

---

### b) Az $a^x$ ($a > 0$, $x \in \mathbb{R}$) hatványozás definíciója, jóldefiniáltsága és az $a^{x+y} = a^x a^y$ azonosság *(24. tétel)*

#### 1. Fokozatos felépítés ($\mathbb{N} \to \mathbb{Z} \to \mathbb{Q} \to \mathbb{R}$)

Legyen $a > 0$.
- **Természetes kitevő ($n \in \mathbb{N}$):** $a^n = \underbrace{a \cdot a \cdots a}_{n}$.
- **Egész kitevő ($k \in \mathbb{Z}$):** $a^0 := 1$, és $n \in \mathbb{N}$-re $a^{-n} := \frac{1}{a^n}$.
- **Racionális kitevő ($r = \frac{p}{q} \in \mathbb{Q}$, $p \in \mathbb{Z}$, $q \in \mathbb{N}$):** $a^{p/q} := \sqrt[q]{a^p}$ (a pozitív $q$-adik gyök). Ez független a tört alakjától: ha $\frac{n}{m} = \frac{p}{q}$, akkor $nq = pm$, így $\bigl(\sqrt[m]{a^n}\bigr)^{mq} = a^{nq} = a^{pm} = \bigl(\sqrt[q]{a^p}\bigr)^{mq}$, és a pozitív számokon az $mq$-adik hatványozás injektivitása miatt $\sqrt[m]{a^n} = \sqrt[q]{a^p}$. Racionális kitevőkre teljesül a szigorú monotonitás ($a > 1, r_1 < r_2 \implies a^{r_1} < a^{r_2}$) és az $a^{r_1 + r_2} = a^{r_1} a^{r_2}$ azonosság.
- **Valós kitevő ($x \in \mathbb{R}$):**
  - Ha **$a > 1$**, definiáljuk a két halmazt:
    $$A_x := \{a^r : r \in \mathbb{Q},\ r < x\}, \qquad B_x := \{a^s : s \in \mathbb{Q},\ s > x\},$$
    és legyen
    $$a^x := \sup A_x = \inf B_x.$$
  - Ha **$a = 1$**, legyen $1^x := 1$.
  - Ha **$0 < a < 1$**, akkor $\frac{1}{a} > 1$, és legyen $a^x := \left(\frac{1}{a}\right)^{-x}$ (ekvivalensen $\inf\{a^r : r \in \mathbb{Q}, r < x\} = \sup\{a^s : s \in \mathbb{Q}, s > x\}$).

#### 2. A definíció jóldefiniáltságának igazolása ($a > 1$)

Meg kell mutatnunk, hogy $\sup A_x$ és $\inf B_x$ létezik, **egyenlők**, és racionális $x$-re egybeesnek a korábbi definícióval:
1. Az arkhimédészi tulajdonság miatt $A_x$ és $B_x$ nem üresek. Bármely $r \in \mathbb{Q}$, $r < x$ és $s \in \mathbb{Q}$, $s > x$ esetén $r < s$, így a racionális kitevős monotonitás szerint $a^r < a^s$. Tehát $B_x$ minden eleme felső korlátja $A_x$-nek, ezért a teljességi axióma szerint létezik $\sup A_x \in \mathbb{R}$, és $\sup A_x \le a^s$ minden $s > x$ racionálisra, így $\sup A_x$ alsó korlátja $B_x$-nek, tehát létezik $\inf B_x \in \mathbb{R}$ és
   $$\sup A_x \le \inf B_x.$$
2. Rögzítsünk egy $s_0 > x$ racionális számot. Tetszőleges $n \in \mathbb{N}$ esetén $\mathbb{Q}$ sűrűsége miatt választhatók olyan $r, s \in \mathbb{Q}$ számok, amelyekre $r < x < s < s_0$ és $s - r < \frac{1}{n}$. Ekkor $a^r < a^{s_0}$ és $a^{s - r} < a^{1/n}$, így
   $$0 \le \inf B_x - \sup A_x \le a^s - a^r = a^r\bigl(a^{s - r} - 1\bigr) \le a^{s_0}\bigl(\sqrt[n]{a} - 1\bigr).$$
   Mivel $\lim_{n \to \infty} \sqrt[n]{a} = 1$, a jobb oldal $0$-hoz tart $n \to \infty$ esetén. Mivel $\inf B_x - \sup A_x \ge 0$ minden $n$-re kisebb vagy egyenlő a $0$-hoz tartó jobb oldalnál, szükségképpen $\inf B_x - \sup A_x = 0$, azaz $\sup A_x = \inf B_x$.
3. Ha $x \in \mathbb{Q}$, akkor a racionális monotonitás szerint $a^r < a^x < a^s$ minden $r < x < s$ racionálisra, így $\sup A_x \le a^x \le \inf B_x$; a két vég egyenlősége miatt az új és a régi definíció egybeesik.

#### 3. Az $a^{x + y} = a^x \cdot a^y$ hatványazonosság bizonyítása

Először belátjuk (az $a > 1$ esetre), hogy $a^x$ **szigorúan monoton nő** és **folytonos** (azaz $x_n \to x \implies a^{x_n} \to a^x$):
- *Szigorú monotonitás:* Ha $x_1 < x_2$, válasszunk $x_1 < r_1 < r_2 < x_2$ racionális számokat; ekkor $a^{x_1} \le a^{r_1} < a^{r_2} \le a^{x_2}$.
- *Folytonosság ($x_n \to x \implies a^{x_n} \to a^x$):* Adott $\varepsilon > 0$-hoz a $\sup A_x = a^x = \inf B_x$ egyenlőség és a szuprémum/infimum $\varepsilon$-os jellemzése miatt léteznek $r < x < s$ racionális számok, amelyekre $a^x - \varepsilon < a^r$ és $a^s < a^x + \varepsilon$. Mivel $x_n \to x$, egy $n_0$-tól kezdve $r < x_n < s$, így a szigorú monotonitás miatt $a^x - \varepsilon < a^r < a^{x_n} < a^s < a^x + \varepsilon$, azaz $|a^{x_n} - a^x| < \varepsilon$.

Most legyenek $x, y \in \mathbb{R}$ tetszőlegesek, és válasszunk olyan $(r_n), (s_n)$ racionális sorozatokat, amelyekre $r_n \to x$ és $s_n \to y$ ($\mathbb{Q}$ sűrűsége miatt léteznek, pl. $r_n = \frac{[nx]}{n}$). Ekkor $r_n + s_n \to x + y$ (szintén racionális sorozat).
Az $a > 1$ esetben a folytonosságot és a racionális kitevős $a^{r_n + s_n} = a^{r_n} a^{s_n}$ azonosságot felhasználva:
$$a^{x + y} = \lim_{n \to \infty} a^{r_n + s_n} = \lim_{n \to \infty} \bigl(a^{r_n} \cdot a^{s_n}\bigr) = \left(\lim_{n \to \infty} a^{r_n}\right)\left(\lim_{n \to \infty} a^{s_n}\right) = a^x \cdot a^y.$$
Ha $a = 1$, akkor $1^{x+y} = 1 = 1^x \cdot 1^y$ triviális. Ha $0 < a < 1$, akkor $b := \frac{1}{a} > 1$, és az $a > 1$ esetet $b$-re alkalmazva:
$$a^{x + y} = b^{-(x + y)} = b^{(-x) + (-y)} = b^{-x} \cdot b^{-y} = a^x \cdot a^y. \qquad \blacksquare$$

---

### c) Az $f'(t) = k f(t)$ és $h'(t) = -gt$ differenciálegyenletek és egy alkalmazási modell *(39. tétel)*

Mindkét egyenlet egyértelműségének kulcsa a Lagrange-középértéktétel következménye: **ha egy $F : \mathbb{R} \to \mathbb{R}$ differenciálható függvényre $F'(t) = 0$ minden $t \in \mathbb{R}$-re, akkor $F$ állandó $\mathbb{R}$-en** (bármely $t \neq 0$-ra a $0$ és $t$ közötti $c$-vel $F(t) - F(0) = F'(c)(t - 0) = 0 \implies F(t) = F(0)$).

#### 1. Az $f'(t) = k f(t)$ ($k \in \mathbb{R}$) differenciálegyenlet összes megoldása $\mathbb{R}$-en

**Az összes megoldás:** $f(t) = C e^{kt}$, ahol $C \in \mathbb{R}$ tetszőleges állandó (a $C = f(0)$ kezdeti érték).

*Bizonyítás:*
- **Minden ilyen függvény megoldás:** A láncszabály szerint minden $t \in \mathbb{R}$-re
  $$\bigl(C e^{kt}\bigr)' = C \cdot k e^{kt} = k \cdot \bigl(C e^{kt}\bigr).$$
- **Csak ezek a megoldások (egyértelműség):** Legyen $f : \mathbb{R} \to \mathbb{R}$ az egyenlet tetszőleges megoldása, és tekintsük a
  $$g(t) := f(t)\,e^{-kt} \qquad (t \in \mathbb{R})$$
  segédfüggvényt! Mivel $f$ és $e^{-kt}$ differenciálható $\mathbb{R}$-en, a szorzat- és láncszabállyal:
  $$g'(t) = f'(t)e^{-kt} + f(t)\bigl(-k e^{-kt}\bigr) = k f(t)e^{-kt} - k f(t)e^{-kt} = 0 \qquad (\forall t \in \mathbb{R}).$$
  Mivel $g' \equiv 0$ az $\mathbb{R}$ intervallumon, létezik $C \in \mathbb{R}$, amelyre $g(t) = C$ minden $t \in \mathbb{R}$-re, azaz $f(t)e^{-kt} = C$, ahonnan $e^{kt}$-vel szorozva:
  $$f(t) = C e^{kt}. \qquad \blacksquare$$

#### 2. A $h'(t) = -gt$ differenciálegyenlet összes megoldása $\mathbb{R}$-en

**Az összes megoldás ($g \in \mathbb{R}$ állandó):** $h(t) = -\dfrac{gt^2}{2} + C$, ahol $C \in \mathbb{R}$ tetszőleges állandó (szabadesésnél a $C = h(0)$ kezdeti magasság).

*Bizonyítás:*
- **Minden ilyen függvény megoldás:** $\left(-\frac{gt^2}{2} + C\right)' = -\frac{g}{2}\cdot 2t + 0 = -gt$.
- **Csak ezek a megoldások:** Ha $h : \mathbb{R} \to \mathbb{R}$ tetszőleges megoldás, tekintsük az $F(t) := h(t) + \frac{gt^2}{2}$ segédfüggvényt. Ekkor minden $t \in \mathbb{R}$-re
  $$F'(t) = h'(t) + gt = -gt + gt = 0,$$
  így $F$ állandó $\mathbb{R}$-en: $F(t) = C$ ($C \in \mathbb{R}$), vagyis $h(t) = -\frac{gt^2}{2} + C$. $\blacksquare$

#### 3. Alkalmazási modell: radioaktív bomlás és kormeghatározás

Egy radioaktív izotóp (például a $^{14}\mathrm{C}$ szénizotóp) esetén a bomlás pillanatnyi sebessége (az $f(t)$ mennyiség változási üteme) arányos a még jelen lévő atommagok $f(t)$ mennyiségével:
$$f'(t) = k f(t), \qquad \text{ahol } k < 0 \text{ a bomlási állandó.}$$
A fenti tétel szerint az $f(0) = m_0 > 0$ kezdeti mennyiséghez tartozó egyetlen megoldás:
$$f(t) = m_0 e^{kt} \qquad (t \ge 0).$$
A **felezési idő** az a $T > 0$ időtartam, amely alatt a mennyiség pontosan a felére csökken, azaz $f(t + T) = \frac{1}{2} f(t)$:
$$m_0 e^{k(t + T)} = \frac{1}{2} m_0 e^{kt} \implies e^{kT} = \frac{1}{2} \implies k = -\frac{\log 2}{T}$$
(ahol $\log$ a természetes logaritmus, és $m_0 > 0$ miatt egyszerűsíthettünk vele). Ezzel $f(t) = m_0 \cdot 2^{-t/T}$. A radiokarbonos kormeghatározásnál ($^{14}\mathrm{C}$ esetén $T \approx 5700$ év) a $t > 0$ korú leletben mért $r = \frac{f(t)}{m_0} \in (0, 1)$ arányból a lelet kora egyértelműen kiszámítható:
$$e^{kt} = r \implies t = \frac{\log r}{k} = -T \cdot \frac{\log r}{\log 2}.$$

*(Megjegyzés — Newton lehűlési törvénye röviden: állandó $T_\infty$ környezeti hőmérsékletben $T'(t) = k\bigl(T(t) - T_\infty\bigr)$ ($k < 0$), ami az $f(t) = T(t) - T_\infty$ eltolással $f'(t) = kf(t)$-re redukálódik, így a $T(0) = T_0$ kezdeti feltételhez tartozó egyetlen megoldás $T(t) = T_\infty + (T_0 - T_\infty)e^{kt}$.)*

---

## 3. feladat

a) A függvényhatárérték formális $\varepsilon$–$\delta$ definíciója segítségével igazolja, hogy
$$\lim_{x \to 0} \frac{x^3 - 1}{x^2 + 1} = -1!$$
*(5 pont)*

b) A folytonosság $\varepsilon$–$\delta$ definíciója alapján adott $\varepsilon > 0$-hoz alkalmas $\delta > 0$-t megadva igazolja, hogy az $f(x) = \dfrac{x + 1}{x - 1}$ függvény folytonos az $a = 2$ pontban! *(5 pont)*

**Megoldás.**

### a) Függvényhatárérték igazolása $\varepsilon$–$\delta$ definícióval *(5 pont)*

**Alkalmas választás: $\mathbf{\delta = \min\left\{1,\ \dfrac{\varepsilon}{2}\right\}}$.**

*Előkészítő számítás:*
A $h(x) = \frac{x^3 - 1}{x^2 + 1}$ függvény az egész $\mathbb{R}$-en értelmezett ($x^2 + 1 \ge 1 > 0$), így $0$ torlódási pontja $D(h)$-nak. A definíció szerint minden $\varepsilon > 0$-hoz olyan $\delta > 0$-t keresünk, amelyre
$$0 < |x - 0| < \delta \implies \left|\frac{x^3 - 1}{x^2 + 1} - (-1)\right| < \varepsilon.$$

Hozzuk közös nevezőre az eltérést:
$$\frac{x^3 - 1}{x^2 + 1} - (-1) = \frac{x^3 - 1}{x^2 + 1} + 1 = \frac{x^3 - 1 + x^2 + 1}{x^2 + 1} = \frac{x^3 + x^2}{x^2 + 1} = \frac{x^2(x + 1)}{x^2 + 1}.$$
Így
$$\left|\frac{x^3 - 1}{x^2 + 1} - (-1)\right| = \frac{x^2\,|x + 1|}{x^2 + 1}.$$

*Formális bizonyítás:*
Legyen $\varepsilon > 0$ tetszőleges, és válasszuk:
$$\delta := \min\left\{1,\ \frac{\varepsilon}{2}\right\} > 0.$$
Tegyük fel, hogy $x \in \mathbb{R}$ és $0 < |x| < \delta$. Ekkor egyszerre teljesül:
1. $|x| < \delta \le 1$, amiből:
   - $|x + 1| \le |x| + 1 < 1 + 1 = 2$ (háromszög-egyenlőtlenség);
   - $x^2 = |x|\cdot|x| < 1 \cdot |x| = |x|$;
   - $x^2 + 1 \ge 1 > 0$, így $\frac{1}{x^2 + 1} \le 1$;
2. $|x| < \delta \le \dfrac{\varepsilon}{2}$.

Ezeket összevonva kapjuk:
$$\left|\frac{x^3 - 1}{x^2 + 1} - (-1)\right| = \frac{x^2\,|x + 1|}{x^2 + 1} < \frac{|x| \cdot 2}{1} = 2|x| < 2 \cdot \frac{\varepsilon}{2} = \varepsilon.$$
Ezzel a formális definíció alapján igazoltuk, hogy $\displaystyle\lim_{x \to 0} \frac{x^3 - 1}{x^2 + 1} = -1$. $\blacksquare$

---

### b) Folytonosság igazolása $\varepsilon$–$\delta$ definícióval *(5 pont)*

**Alkalmas választás: $\mathbf{\delta = \min\left\{\dfrac{1}{2},\ \dfrac{\varepsilon}{4}\right\}}$.**

*Előkészítő számítás:*
Az $f(x) = \frac{x + 1}{x - 1}$ függvény értelmezési tartománya $D(f) = \mathbb{R} \setminus \{1\}$, az $a = 2$ pontbeli függvényérték pedig
$$f(2) = \frac{2 + 1}{2 - 1} = 3.$$
Azt kell igazolnunk, hogy minden $\varepsilon > 0$-hoz létezik olyan $\delta > 0$, amelyre minden $x \in D(f)$, $|x - 2| < \delta$ esetén $|f(x) - f(2)| < \varepsilon$.

Alakítsuk át az eltérést ($x \neq 1$):
$$f(x) - f(2) = \frac{x + 1}{x - 1} - 3 = \frac{(x + 1) - 3(x - 1)}{x - 1} = \frac{-2x + 4}{x - 1} = \frac{-2(x - 2)}{x - 1},$$
tehát
$$|f(x) - 3| = \frac{2|x - 2|}{|x - 1|}.$$
Ahhoz, hogy a nevezőt alulról pozitív számmal korlátozzuk (és $x$-et biztosan távol tartsuk a $1$-es szakadási helytől), előzetesen kikötjük, hogy $|x - 2| < \frac{1}{2}$.

*Formális bizonyítás:*
Legyen $\varepsilon > 0$ tetszőleges, és válasszuk:
$$\delta := \min\left\{\frac{1}{2},\ \frac{\varepsilon}{4}\right\} > 0.$$
Tegyük fel, hogy $|x - 2| < \delta$. Ekkor:
1. $|x - 2| < \delta \le \dfrac{1}{2}$, vagyis $\dfrac{3}{2} < x < \dfrac{5}{2}$. Ebből egyrészt $x \neq 1$ (tehát $x \in D(f)$), másrészt $x - 1 > \dfrac{1}{2} > 0$, azaz $|x - 1| > \dfrac{1}{2}$, így $\dfrac{1}{|x - 1|} < 2$.
2. $|x - 2| < \delta \le \dfrac{\varepsilon}{4}$.

Ezeket behelyettesítve:
$$|f(x) - f(2)| = \frac{2|x - 2|}{|x - 1|} \le 4|x - 2| < 4 \cdot \frac{\varepsilon}{4} = \varepsilon$$
*(megjegyzés: az $x = 2$ esetre $0 < \varepsilon$, $x \neq 2$-re pedig szigorúan $< 4|x - 2|$, tehát a $\le 4|x - 2| < \varepsilon$ becslés minden $|x - 2| < \delta$ esetén érvényes)*.

Tehát az $f(x) = \frac{x + 1}{x - 1}$ függvény a definíció szerint folytonos az $a = 2$ pontban. $\blacksquare$

::: elmelet
**Elméleti háttér — miért $\delta \le \frac{1}{2}$ a b) részben?**
- Racionális törtfüggvényeknél a nevezőt **alulról** kell becsülni egy pozitív konstanssal. Ha itt $\delta \le 1$-et kötöttünk volna ki, az $(1, 3)$ környezet egészen az $x = 1$ pólusig érne, ahol $\frac{1}{|x - 1|}$ nem korlátos! A pólustól való távolság ($|2 - 1| = 1$) felét választva ($\delta \le \frac{1}{2}$) garantáljuk, hogy $|x - 1| > \frac{1}{2}$ maradjon.
:::

---

## 4. feladat

a) Definiálja az egyenlő számosságot és a megszámlálható halmazt! Bizonyítsa be, hogy megszámlálható halmazok megszámlálható uniója megszámlálható, és innen $\mathbb{Q}$ (és az algebrai számok halmaza) megszámlálható; továbbá bizonyítsa be, hogy $\mathbb{R}$ nem megszámlálható, valamint mondja ki és bizonyítsa Cantor tételét ($|H| < |\mathcal{P}(H)|$)! *(10 pont)*

b) Mondja ki és bizonyítsa a differenciálhatóság $f^*$ segédfüggvényes ekvivalens jellemzését, majd ennek segítségével bizonyítsa szigorúan (a $g(x) = g(a)$ esetet is kezelve) a láncszabályt! *(10 pont)*

**Megoldás.**

### a) Számosság, megszámlálhatóság, $\mathbb{Q}$, algebrai számok, $\mathbb{R}$ és Cantor tétele *(11. tétel)*

#### 1. Definíciók

- **Egyenlő számosság:** Az $A$ és $B$ halmazok **egyenlő számosságúak** (ekvivalensek, jelölése $A \sim B$ vagy $|A| = |B|$), ha létezik $\varphi : A \to B$ bijektív leképezés.
- **Megszámlálhatóan végtelen halmaz:** Az $A$ halmaz **megszámlálhatóan végtelen**, ha $A \sim \mathbb{N}$ (azaz elemei sorozatba rendezhetők ismétlés nélkül: $A = \{a_1, a_2, a_3, \dots\}$).
- **Megszámlálható halmaz:** Az $A$ halmaz **megszámlálható**, ha véges vagy megszámlálhatóan végtelen (ekvivalensen: ha létezik $\mathbb{N} \to A$ szürjekció, feltéve $A \neq \emptyset$, illetve $A \to \mathbb{N}$ injekció). Ha nem megszámlálható, akkor **nem megszámlálható** (megszámlálhatatlan).

*(Megjegyzés: megszámlálható halmaz minden részhalmaza megszámlálható — a szülőhalmaz felsorolásából megtartjuk a részhalmaz elemeit az eredeti sorrendben.)*

#### 2. Megszámlálható halmazok megszámlálható uniója megszámlálható

> **Tétel.** Ha minden $k \in \mathbb{N}$ esetén $A_k$ megszámlálható halmaz, akkor az $A = \bigcup_{k=1}^{\infty} A_k$ unió is megszámlálható.

*Bizonyítás:*
Ha minden $A_k$ üres, akkor $A = \emptyset$ véges (tehát megszámlálható). Az üres halmazokat elhagyva feltehető, hogy minden $A_k \neq \emptyset$ (és ha csak véges sok $A_k$ van, az utolsót megismételve megszámlálhatóan végtelen sokra egészíthetjük ki).
Mivel minden $A_k$ nemüres és megszámlálható, elemei felsorolhatók egy (véges esetben az utolsó elem ismétlésével végtelenné tett) sorozatba:
$$A_k = \{a_{k,1},\ a_{k,2},\ a_{k,3},\ \dots\} \qquad (k = 1, 2, 3, \dots).$$
Írjuk ezeket egy végtelen táblázat soraiba, és járjuk be a táblázatot **átlósan** a $k + j$ indexösszeg növekvő sorrendjében ($k + j = 2, 3, 4, \dots$):
$$a_{1,1};\quad a_{1,2},\ a_{2,1};\quad a_{1,3},\ a_{2,2},\ a_{3,1};\quad a_{1,4},\ a_{2,3},\ a_{3,2},\ a_{4,1};\quad \dots$$
Minden átlón véges sok (a $k + j = m$ átlón $m - 1$ darab) elem áll, és az $A$ halmaz minden $a_{k,j}$ eleme pontosan a $(k + j - 1)$-edik átlón megjelenik. Ha a felsorolásból kihagyjuk a korábban már szerepelt elemeket, akkor $A$ minden elemét pontosan egyszer tartalmazó véges vagy végtelen sorozatot kapunk, tehát $A$ megszámlálható. $\blacksquare$

#### 3. $\mathbb{Q}$ és az algebrai számok halmazának megszámlálhatósága

- **$\mathbb{Q}$ megszámlálható:**
  Először $\mathbb{Z}$ megszámlálható ($0, 1, -1, 2, -2, \dots$). Minden rögzített $q \in \mathbb{N}$ pozitív nevezőre az
  $$A_q := \left\{\frac{p}{q} : p \in \mathbb{Z}\right\}$$
  halmaz bijekcióban áll $\mathbb{Z}$-vel ($p \mapsto \frac{p}{q}$), tehát megszámlálható. Mivel
  $$\mathbb{Q} = \bigcup_{q=1}^{\infty} A_q,$$
  az előző tétel szerint $\mathbb{Q}$ megszámlálhatóan végtelen.

- **Az algebrai számok halmaza megszámlálható:**
  Egy valós (vagy komplex) $\alpha$ szám **algebrai**, ha gyöke egy nem azonosan nulla, egész együtthatós $p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_0$ ($n \in \mathbb{N}$, $a_i \in \mathbb{Z}$, $a_n \neq 0$) polinomnak. Definiáljuk a polinom **magasságát**:
  $$h(p) := n + |a_n| + |a_{n-1}| + \dots + |a_0| \in \mathbb{N}.$$
  Minden rögzített $h \in \mathbb{N}$ esetén csak **véges sok** $h$ magasságú egész együtthatós polinom létezik (hiszen $n \le h$ és minden $|a_i| \le h$, ami véges sok lehetőség). Mivel minden $n$-edfokú nem nulla polinomnak legfeljebb $n$ gyöke van, a $h$ magasságú polinomok gyökeinek $G_h$ halmaza **véges**.
  Az algebrai számok halmaza pontosan $\bigcup_{h=1}^{\infty} G_h$, amely megszámlálhatóan sok véges halmaz uniójaként **megszámlálható**. $\blacksquare$

#### 4. $\mathbb{R}$ nem megszámlálható (Cantor, 1874)

> **Tétel.** Az $\mathbb{R}$ halmaz nem megszámlálható.

*Bizonyítás (egymásba skatulyázott intervallumokkal és a Cantor-féle tulajdonsággal):*
Tegyük fel **indirekt**, hogy $\mathbb{R}$ megszámlálható, azaz elemei felsorolhatók egy sorozatban: $\mathbb{R} = \{c_1, c_2, c_3, \dots\}$.
Konstruáljunk rekurzívan $[a_1, b_1] \supset [a_2, b_2] \supset [a_3, b_3] \supset \dots$ korlátos zárt intervallumokat ($a_n < b_n$) úgy, hogy minden $n \in \mathbb{N}$-re $c_n \notin [a_n, b_n]$:
- **1. lépés:** Válasszunk egy $[a_1, b_1]$ korlátos zárt intervallumot ($a_1 < b_1$), amely nem tartalmazza $c_1$-et (például $[c_1 + 1, c_1 + 2]$).
- **$n$-edik lépés ($n \ge 2$):** Ha az $[a_{n-1}, b_{n-1}]$ intervallum már adott ($d = b_{n-1} - a_{n-1} > 0$), osszuk három egyenlő részre:
  $$\left[a_{n-1},\ a_{n-1} + \frac{d}{3}\right], \qquad \left[a_{n-1} + \frac{d}{3},\ a_{n-1} + \frac{2d}{3}\right], \qquad \left[a_{n-1} + \frac{2d}{3},\ b_{n-1}\right].$$
  A két szélső zárt harmad diszjunkt, ezért a $c_n$ szám legfeljebb az egyikükben lehet benne. Válasszuk $[a_n, b_n]$-nek azt a szélső harmadot, amely **nem** tartalmazza $c_n$-et (ha egyik sem tartalmazza, válasszuk a bal oldalit).

Az így nyert egymásba skatulyázott korlátos zárt intervallumoknak a **Cantor-féle tulajdonság** (9. szakasz, a teljességi axióma következménye) szerint van közös $c \in \bigcap_{n=1}^{\infty} [a_n, b_n]$ pontjuk.
Ekkor $c \in \mathbb{R}$, ugyanakkor egyetlen $n \in \mathbb{N}$ esetén sem lehet $c = c_n$, hiszen $c \in [a_n, b_n]$, míg $c_n \notin [a_n, b_n]$. Tehát $c$ kimaradt a felsorolásból — ellentmondás! Következésképpen $\mathbb{R}$ nem megszámlálható. $\blacksquare$

*(Megjegyzés: $\mathbb{R}$ megszámlálhatatlansága Cantor átlós módszerével is bizonyítható a $(0, 1)$-beli tizedes törtek $n$-edik jegyének $4$-re vagy $5$-re való megváltoztatásával.)*

#### 5. Cantor tétele ($|H| < |\mathcal{P}(H)|$)

> **Tétel (Cantor tétele).** Tetszőleges $H$ halmaz esetén a hatványhalmaz $\mathcal{P}(H)$ (a $H$ összes részhalmazának halmaza) szigorúan nagyobb számosságú, mint $H$: létezik injektív leképezés $H$-ból $\mathcal{P}(H)$-ba, de **nem létezik** szürjektív (így bijektív sem) $f : H \to \mathcal{P}(H)$ leképezés.

*Bizonyítás:*
1. **$|H| \le |\mathcal{P}(H)|$:** Az $\iota : H \to \mathcal{P}(H)$, $\iota(x) := \{x\}$ leképezés nyilvánvalóan injektív (mert $\{x\} = \{y\} \implies x = y$).
2. **Nem létezik szürjektív $f : H \to \mathcal{P}(H)$ leképezés:**
   Tegyük fel **indirekt**, hogy létezik $f : H \to \mathcal{P}(H)$ szürjektív leképezés. Minden $x \in H$-ra $f(x) \subset H$, így értelmes a kérdés, hogy $x \in f(x)$ vagy $x \notin f(x)$. Definiáljuk a következő $A \subset H$ részhalmazt ($A \in \mathcal{P}(H)$):
   $$A := \{x \in H : x \notin f(x)\}.$$
   Mivel $f$ szürjektív, létezik olyan $a \in H$ elem, amelyre $f(a) = A$. Vizsgáljuk meg, hogy $a \in A$ teljesül-e!
   - Ha $a \in A$, akkor az $A$ definíciója szerint $a \notin f(a) = A$ — ellentmondás!
   - Ha $a \notin A$, akkor mivel $f(a) = A$, teljesül $a \notin f(a)$, így az $A$ definíciója szerint $a \in A$ — ellentmondás!

Mindkét eset ellentmondásra vezet ($a \in A \iff a \notin A$). Tehát nem létezik szürjektív (speciálisan bijektív) leképezés $H$-ról $\mathcal{P}(H)$-ra, azaz $|H| < |\mathcal{P}(H)|$. $\blacksquare$

---

### b) A differenciálhatóság $f^*$ jellemzése és a láncszabály szigorú bizonyítása *(29. tétel)*

#### 1. A differenciálhatóság ekvivalens jellemzése az $f^*$ segédfüggvénnyel

> **Tétel (differenciálhatóság ekvivalens jellemzése).** Legyen az $f$ függvény értelmezve az $a \in \mathbb{R}$ pont egy $U$ környezetében. Ekkor $f$ pontosan akkor differenciálható az $a$ pontban, ha létezik olyan, az $U$ környezeten értelmezett és az $a$ pontban **folytonos** $f^* : U \to \mathbb{R}$ függvény, amelyre minden $x \in U$ esetén
> $$f(x) - f(a) = f^*(x)\,(x - a).$$
> Ekkor $f'(a) = f^*(a)$ (és $f^*$ egyértelműen meghatározott $U$-n).

*Bizonyítás:*
- **($\Rightarrow$ irány):** Tegyük fel, hogy $f$ differenciálható $a$-ban (vagyis létezik és véges $f'(a) = \lim_{x \to a}\frac{f(x) - f(a)}{x - a}$). Definiáljuk az $f^* : U \to \mathbb{R}$ függvényt az alábbi módon:
  $$f^*(x) := \begin{cases} \dfrac{f(x) - f(a)}{x - a}, & \text{ha } x \in U \setminus \{a\}, \\[6pt] f'(a), & \text{ha } x = a. \end{cases}$$
  - Az $f(x) - f(a) = f^*(x)(x - a)$ egyenlőség $x \in U \setminus \{a\}$ esetén a definícióból közvetlenül adódik ($(x - a)$-val átszorozva), $x = a$ esetén pedig mindkét oldal $0$ ($0 = f'(a)\cdot 0$).
  - Mivel $\lim_{x \to a} f^*(x) = \lim_{x \to a}\frac{f(x) - f(a)}{x - a} = f'(a) = f^*(a)$, az $f^*$ függvény **folytonos** az $a$ pontban.

- **($\Leftarrow$ irány):** Tegyük fel, hogy létezik az $U$ környezeten olyan $a$-ban folytonos $f^*$ függvény, amelyre $f(x) - f(a) = f^*(x)(x - a)$ minden $x \in U$-ra.
  Ekkor minden $x \in U \setminus \{a\}$ pontban eloszthatunk $(x - a) \neq 0$-val:
  $$\frac{f(x) - f(a)}{x - a} = f^*(x).$$
  Mivel $f^*$ folytonos $a$-ban, létezik és véges az $x \to a$ határérték:
  $$\lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{x \to a} f^*(x) = f^*(a) \in \mathbb{R}.$$
  Tehát $f$ differenciálható az $a$ pontban, és $f'(a) = f^*(a)$. $\blacksquare$

#### 2. A láncszabály kimondása és szigorú bizonyítása

> **Tétel (láncszabály).** Tegyük fel, hogy a $g$ függvény differenciálható az $a \in \mathbb{R}$ pontban, az $f$ függvény pedig differenciálható a $b := g(a)$ pontban. Ekkor a $h := f \circ g$ összetett függvény ($h(x) = f(g(x))$) értelmezve van $a$ egy környezetében, differenciálható az $a$ pontban, és
> $$(f \circ g)'(a) = f'\bigl(g(a)\bigr) \cdot g'(a).$$

*Megjegyzés a klasszikus hibáról:* A naiv $\frac{f(g(x)) - f(g(a))}{x - a} = \frac{f(g(x)) - f(g(a))}{g(x) - g(a)}\cdot\frac{g(x) - g(a)}{x - a}$ átalakítás **hibás**, ha $a$ minden pontozott környezetében létezik olyan $x \neq a$, amelyre $g(x) = g(a)$ (például ha $g$ konstans, vagy $g(x) = x^2 \sin(1/x)$, $g(0) = 0$ a $0$-ban), mert akkor $0$-val osztanánk! Az $f^*$ segédfüggvény ezt a problémát **osztás nélkül**, teljes általánosságban kezeli.

*Szigorú bizonyítás:*
1. **A segédfüggvények felírása:**
   - Mivel $g$ differenciálható $a$-ban, az előző tétel szerint létezik $a$-nak egy $U_1$ környezete és rajta egy $a$-ban folytonos $g^* : U_1 \to \mathbb{R}$ függvény úgy, hogy
     $$g(x) - g(a) = g^*(x)\,(x - a) \qquad (\forall x \in U_1), \qquad g^*(a) = g'(a).$$
   - Mivel $f$ differenciálható $b = g(a)$-ban, létezik $b$-nek egy $V$ környezete és rajta egy $b$-ben folytonos $f^* : V \to \mathbb{R}$ függvény úgy, hogy
     $$f(y) - f(b) = f^*(y)\,(y - b) \qquad (\forall y \in V), \qquad f^*(b) = f'(b) = f'\bigl(g(a)\bigr).$$

2. **Közös környezet biztosítása:**
   Mivel $g$ differenciálható $a$-ban, $g$ **folytonos** is $a$-ban. Ezért a $b = g(a)$ pont $V$ környezetéhez létezik $a$-nak olyan $U \subset U_1$ környezete, hogy minden $x \in U$ esetén $g(x) \in V$. Így a $h(x) = f(g(x))$ és az $f^*(g(x))$ függvények is értelmezve vannak az $U$ környezeten.

3. **A $h^*$ segédfüggvény előállítása (osztás nélkül!):**
   Bármely $x \in U$ esetén $y := g(x) \in V$, így behelyettesíthető az $f$-re vonatkozó egyenlőségbe, majd alkalmazható a $g$-re vonatkozó egyenlőség (ez a $g(x) = g(a)$ pontokban is minden további nélkül igaz, hiszen ott $0 = f^*(g(a)) \cdot 0 = f^*(g(a)) g^*(x)(x - a)$!):
   $$\begin{aligned}
   h(x) - h(a) &= f\bigl(g(x)\bigr) - f\bigl(g(a)\bigr) \\
   &= f^*\bigl(g(x)\bigr)\cdot\bigl(g(x) - g(a)\bigr) \\
   &= \underbrace{f^*\bigl(g(x)\bigr)\cdot g^*(x)}_{=: \, h^*(x)}\,(x - a) \qquad (\forall x \in U).
   \end{aligned}$$

4. **$h^*$ folytonossága $a$-ban és befejezés:**
   - Mivel $g$ folytonos $a$-ban és $f^*$ folytonos $g(a)$-ban, folytonos függvények kompozíciójaként $f^* \circ g$ folytonos $a$-ban.
   - Mivel $g^*$ is folytonos $a$-ban, két $a$-ban folytonos függvény szorzataként $h^*(x) = f^*(g(x)) \cdot g^*(x)$ is **folytonos** az $a$ pontban.

   A differenciálhatóság ekvivalens jellemzése ($\Leftarrow$ irány) szerint tehát $h = f \circ g$ differenciálható az $a$ pontban, és deriváltja:
   $$(f \circ g)'(a) = h'(a) = h^*(a) = f^*\bigl(g(a)\bigr) \cdot g^*(a) = f'\bigl(g(a)\bigr) \cdot g'(a). \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — miért zseniális az $f^*$ jellemzés?**
- Az $f(x) - f(a) = f^*(x)(x - a)$ egyenlet algebrailag eltünteti a nevezőt, és a differenciálhatóságot egyetlen **folytonos** szorzótényező ($f^*$) létezésére fordítja le.
- Emiatt a láncszabály bizonyítása tisztán **összetett és szorzatfüggvények folytonosságára** redukálódik, miközben a $g(x) = g(a)$ eset külön esetszétválasztás nélkül, automatikusan igaz marad!
:::

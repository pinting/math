# Minta vizsga 03 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #03 | Lefedett vizsgatételek: 2, 8, 18, 30, 37)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** folytonos töréspont (nem differenciálható), féloldali határérték, konkávitás lefelé irányuló végponti ugrással, globális minimum, $\mathbb{Q}$ megszámlálhatósága, $n$-edik gyökös rendőrelv, logaritmikus nevezetes határérték, $\sum 1/n^2$ konvergenciája, láncszabály ($\arcsin$), inverz függvény deriváltja, hiperbolikus alapazonosság, inflexiós pont szükséges/elégséges feltétele, exponenciális differenciálegyenlet, konvex függvény folytonossága.
- **Alaptételek (2. feladat):** arkhimédészi és Cantor-féle tulajdonság levezetése a teljességi axiómából ellenpéldákkal; folytonosság, szakadási helyek osztályozása és kompozíció folytonossága; inverz függvény differenciálási szabálya.
- **Gyakorlati feladat (3. feladat):** rekurzív sorozatok ($a_{n+1} = \frac{1}{8} + a_n^2$ és $b_{n+1} = \frac{9}{10} + b_n^2$) monotonitása, korlátossága, konvergenciája és pontos határértéke.
- **Nagytételek (4. feladat):** rendőrelv, $\sqrt[n]{a} \to 1$, $\sqrt[n]{n} \to 1$, szorzat és hányados határértéktétele sorozatokra; L'Hospital-szabály kimondása, bizonyítása a „$0/0$”, $a + 0$ esetben, ellenpélda a megfordításra és két alkalmazás.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : [-2, 2] \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **I** | **1/f** | **I** | **1/k** | **A** ($1/6$) |
| **1/b** | **N** | **1/g** | **C** ($7$) | **1/l** | **B** ($\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$) |
| **1/c** | **C** ($2$) | **1/h** | **C** ($5$) | **1/m** | **C** ($x = 2$) |
| **1/d** | **I** | **1/i** | **I** | **1/n** | **B** ($y(t) = C e^{3t}$) |
| **1/e** | **A** ($0$) | **1/j** | **$\dfrac{3}{\sqrt{1 - 9x^2}}$** | **1/o** | **I** |

*Részletes indoklások:*

- **1/a — I (igen).** Az $x = 0$ pontban a bal oldali szinuszos ív és a jobb oldali egyenes szakasz folytonosan csatlakozik:
  $$\lim_{x \to 0 - 0} f(x) = -\sin 0 = 0, \qquad \lim_{x \to 0 + 0} f(x) = 0, \qquad f(0) = 0.$$
  Mivel mindkét féloldali határérték egyenlő $f(0)$-lal, $f$ folytonos a $0$-ban.

- **1/b — N (nem).** Az $x = 0$ pontban a grafikonnak éles töréspontja van: a két féloldali derivált különböző, hiszen
  $$f'_-(0) = -\frac{\pi}{2}\cos 0 = -\frac{\pi}{2} < 0, \qquad f'_+(0) = 1 > 0.$$
  Mivel $f'_-(0) \neq f'_+(0)$, a függvény nem differenciálható a $0$-ban.

- **1/c — C ($2$).** Az $(1, 2]$ szakaszon $f(x) = 2 - (x - 1)^2$, így $x \to 1 + 0$ esetén a görbe az $(1, 2)$ üres karikába érkezik (az elszigetelt $f(1) = 1{,}5$ nem befolyásolja a jobb oldali határértéket): $\lim_{x \to 1 + 0} f(x) = 2$.

- **1/d — I (igen).** A $g(x) = 2 - (x - 1)^2$ parabola konkáv az $[1, 2]$ zárt intervallumon (hiszen $g''(x) = -2 < 0$), és $g(1) = 2$, $g(2) = 1$. Az $f$ függvény az $(1, 2]$ szakaszon megegyezik $g$-vel, a bal végpontban pedig lefelé ugrik: $f(1) = 1{,}5 < 2 = g(1)$, tehát $f(x) \le g(x)$ minden $x \in [1, 2]$-re. Így bármely $x_1 < x_2 \in [1, 2]$ és $\lambda \in (0, 1)$ esetén $\lambda x_1 + (1 - \lambda)x_2 \in (1, 2)$, ezért
  $$f\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) = g\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) \ge \lambda g(x_1) + (1 - \lambda)g(x_2) \ge \lambda f(x_1) + (1 - \lambda)f(x_2).$$
  ($\lambda \in \{0, 1\}$-re egyenlőség áll.) Tehát $f$ konkáv az $[1, 2]$ intervallumon.

- **1/e — A ($0$).** A $[-2, 2]$ intervallum minden pontjában $f(x) \ge 0$ (hiszen $[-2, 0]$-n $-\sin\frac{\pi x}{2} \in [0, 1]$, $[0, 1)$-en $x \in [0, 1)$, $f(1) = 1{,}5$, $(1, 2]$-n $2 - (x - 1)^2 \in [1, 2)$), és a $0$ értéket fel is veszi ($f(-2) = f(0) = 0$). Így $\min_{x \in [-2, 2]} f(x) = 0$.

- **1/f — I (igen).** A $\mathbb{Q}$ halmaz megszámlálhatóan végtelen (pl. $\mathbb{Q} = \bigcup_{q=1}^{\infty} \left\{\frac{p}{q} : p \in \mathbb{Z}\right\}$, megszámlálható halmazok megszámlálható uniója).

- **1/g — C ($7$).** A rendőrelvvel: minden $n \in \mathbb{N}^+$-ra $7^n < 3^n + 7^n < 2 \cdot 7^n$, amiből $n$-edik gyököt vonva:
  $$7 < \sqrt[n]{3^n + 7^n} < 7\sqrt[n]{2}.$$
  Mivel $\sqrt[n]{2} \to 1$, a jobb oldal $7$-hez tart, tehát a rendőrelv szerint $\lim_{n \to \infty}\sqrt[n]{3^n + 7^n} = 7$.

- **1/h — C ($5$).** A nevezetes $\lim_{t \to 0}\frac{\log(1 + t)}{t} = 1$ határértékkel ($t = 5x \to 0$):
  $$\lim_{x \to 0}\frac{\log(1 + 5x)}{x} = 5\lim_{x \to 0}\frac{\log(1 + 5x)}{5x} = 5 \cdot 1 = 5.$$
  *(A L'Hospital-szabály ellenőrzésnek jó, de bizonyításnak körben forgó volna: a $(\log x)' = \frac{1}{x}$ képletet éppen ebből a nevezetes határértékből vezetjük le.)*

- **1/i — I (igen).** Minden $n \ge 2$ esetén $0 < \frac{1}{n^2} < \frac{1}{n(n - 1)} = \frac{1}{n - 1} - \frac{1}{n}$. Így a pozitív tagú sor részletösszegei felülről korlátosak: minden $N \ge 2$-re
  $$S_N = 1 + \sum_{n=2}^{N}\frac{1}{n^2} < 1 + \sum_{n=2}^{N}\left(\frac{1}{n - 1} - \frac{1}{n}\right) = 2 - \frac{1}{N} < 2$$
  (míg $N = 1$-re $S_1 = 1 < 2$). Mivel $(S_N)$ monoton növekedő és felülről korlátos, a sor konvergens *(összege $\frac{\pi^2}{6}$)*.

- **1/j — $\dfrac{3}{\sqrt{1 - 9x^2}}$.** A láncszabállyal és az $(\arcsin u)' = \frac{1}{\sqrt{1 - u^2}}$ képlettel:
  $$\bigl(\arcsin(3x)\bigr)' = \frac{1}{\sqrt{1 - (3x)^2}} \cdot (3x)' = \frac{3}{\sqrt{1 - 9x^2}}.$$

- **1/k — A ($1/6$).** Mivel $f'(x) = 3x^2 + 3 \ge 3 > 0$ minden $x \in \mathbb{R}$-re, $f$ szigorúan monoton növekedő és invertálható $\mathbb{R}$-en. Megfigyeljük, hogy $f(1) = 1^3 + 3\cdot 1 + 2 = 6$, tehát $f^{-1}(6) = 1$. Az inverz függvény deriválási szabálya szerint:
  $$(f^{-1})'(6) = \frac{1}{f'(1)} = \frac{1}{3 \cdot 1^2 + 3} = \frac{1}{6}.$$

- **1/l — B ($\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$).** A $\operatorname{ch} x = \frac{e^x + e^{-x}}{2}$ és $\operatorname{sh} x = \frac{e^x - e^{-x}}{2}$ definíciókból:
  $$\operatorname{ch}^2 x - \operatorname{sh}^2 x = \frac{e^{2x} + 2 + e^{-2x}}{4} - \frac{e^{2x} - 2 + e^{-2x}}{4} = \frac{4}{4} = 1.$$

- **1/m — C ($x = 2$).** Számítsuk ki az $f(x) = x e^{-x}$ függvény első és második deriváltját:
  $$f'(x) = (1 - x)e^{-x}, \qquad f''(x) = (-1)e^{-x} - (1 - x)e^{-x} = (x - 2)e^{-x}.$$
  Mivel $e^{-x} > 0$ minden $x \in \mathbb{R}$-re, $f''(x) = 0 \iff x = 2$, továbbá $x < 2$ esetén $f''(x) < 0$ (konkáv), $x > 2$ esetén pedig $f''(x) > 0$ (konvex). Mivel $f''$ előjelet vált a $2$-ben, az $x = 2$ pont valóban inflexiós pontja $f$-nek.

- **1/n — B ($y(t) = C e^{3t}$).** Ha $y'(t) = 3y(t)$, akkor $\bigl(y(t)e^{-3t}\bigr)' = \bigl(y'(t) - 3y(t)\bigr)e^{-3t} = 0$, így $y(t)e^{-3t} = C$, azaz $y(t) = C e^{3t}$ ($C \in \mathbb{R}$), és minden ilyen függvény valóban megoldás.

- **1/o — I (igen).** Egy nyílt intervallumon konvex függvény minden belső pontjában két egyenes (húr és húrmeghosszabbítás) közé szorítható, így a rendőrelv miatt folytonos az intervallum minden pontjában.

::: elmelet
**Elméleti háttér — a beugró teszt kulcsösszefüggései:**
- *Konkávitás és végponti ugrás (1/d):* Pontosan tükörképe a konvexitásnak: egy nyílt intervallumon konkáv, a végpontban véges féloldali határértékű függvény a zárt végpontban **lefelé** ugorhat a konkávitás elvesztése nélkül (felfelé viszont nem).
- *Inflexiós pont (1/m):* Kétszer differenciálható függvénynél az $f''(a) = 0$ csak szükséges (de nem elégséges) feltétel; az inflexiós ponthoz görbületváltás szükséges. Ha $f''$ létezik $a$ egy pontozott környezetében, ehhez elegendő, ha $f''$ előjelet vált $a$-ban (speciálisan elegendő, ha az első nem nulla $k \ge 3$ rendű derivált létezik $a$-ban és $k$ páratlan).
:::

---

## 2. feladat

a) Mondja ki és a teljességi axiómából vezesse le az arkhimédészi tulajdonságot és a Cantor-féle közösrész-tulajdonságot (egymásba skatulyázott korlátos zárt intervallumok)! Adjon ellenpéldát arra, hogy mi romlik el, ha az intervallumok nem zártak vagy nem korlátosak! *(5 pont)*

b) Definiálja egy függvény pontbeli, féloldali és $H$ halmazon vett folytonosságát! Osztályozza a szakadási helyeket (megszüntethető, ugrás / elsőfajú, másodfajú), mindegyikre pontos példával, és bizonyítsa be, hogy két folytonos függvény kompozíciója is folytonos! *(5 pont)*

c) Mondja ki és bizonyítsa az inverz függvény differenciálási szabályát! *(5 pont)*

**Megoldás.**

### a) Arkhimédészi és Cantor-féle tulajdonság

#### 1. Az arkhimédészi tulajdonság

> **Tétel (arkhimédészi tulajdonság).** Minden $x \in \mathbb{R}$ valós számhoz létezik olyan $n \in \mathbb{N}^+$ természetes szám, amelyre $n > x$ *(vagyis $\mathbb{N}^+$ nem felülről korlátos)*.

*Bizonyítás (indirekt, a teljességi axiómával):*
Tegyük fel indirekt, hogy létezik olyan $x \in \mathbb{R}$, amelyre minden $n \in \mathbb{N}^+$ esetén $n \le x$. Ekkor a nem üres $\mathbb{N}^+$ halmaz felülről korlátos, tehát a **teljességi axióma** szerint létezik
$$c := \sup \mathbb{N}^+ \in \mathbb{R}.$$
Mivel $c$ felső korlátja $\mathbb{N}^+$-nak, minden $n \in \mathbb{N}^+$ esetén az $n + 1 \in \mathbb{N}^+$ számra is fennáll:
$$n + 1 \le c \implies n \le c - 1 \qquad (\forall n \in \mathbb{N}^+).$$
Eszerint $c - 1$ is felső korlátja $\mathbb{N}^+$-nak, pedig $c - 1 < c$, ami ellentmond annak, hogy $c$ a **legkisebb** felső korlát. $\blacksquare$

#### 2. A Cantor-féle közösrész-tulajdonság

> **Tétel (Cantor-féle közösrész-tulajdonság).** Ha $[a_1, b_1] \supset [a_2, b_2] \supset [a_3, b_3] \supset \dots$ egymásba skatulyázott korlátos zárt intervallumok sorozata ($a_n, b_n \in \mathbb{R}$, $a_n \le b_n$), akkor létezik közös pontjuk:
> $$\bigcap_{n=1}^{\infty} [a_n, b_n] \neq \emptyset.$$

*Bizonyítás (a teljességi axiómával):*
Az egymásba skatulyázottság miatt $a_1 \le a_2 \le a_3 \le \dots$ és $b_1 \ge b_2 \ge b_3 \ge \dots$, továbbá minden $n \in \mathbb{N}^+$-ra $a_n \le b_n$.

Tekintsük a bal végpontok $A = \{a_k : k \in \mathbb{N}^+\}$ halmazát! Ez nem üres, és állítjuk, hogy **minden $b_n$ felső korlátja $A$-nak**: rögzített $n$ és tetszőleges $k \in \mathbb{N}^+$ esetén:
- ha $k \le n$, akkor $a_k \le a_n \le b_n$;
- ha $k > n$, akkor $a_k \le b_k \le b_n$.

Speciálisan $b_1$ felső korlátja $A$-nak, így a **teljességi axióma** szerint létezik $c := \sup A \in \mathbb{R}$. Ekkor minden $n \in \mathbb{N}^+$ esetén:
- egyrészt $a_n \in A$, tehát $a_n \le \sup A = c$;
- másrészt $b_n$ felső korlátja $A$-nak, tehát $c = \sup A \le b_n$.

Így $a_n \le c \le b_n$, azaz $c \in [a_n, b_n]$ minden $n \in \mathbb{N}^+$-ra, tehát $c \in \bigcap_{n=1}^{\infty} [a_n, b_n] \neq \emptyset$. $\blacksquare$

**Ellenpéldák a feltételek elhagyására:**
- *Ha az intervallumok nem zártak:* $I_n = \left(0, \frac{1}{n}\right)$ ($n \in \mathbb{N}^+$) egymásba skatulyázott korlátos nyílt intervallumok, mégis $\bigcap_{n=1}^{\infty}\left(0, \frac{1}{n}\right) = \emptyset$: $x \le 0$ már $I_1$-ben sincs benne, $x > 0$-hoz pedig az arkhimédészi tulajdonság miatt létezik $n > \frac{1}{x}$, azaz $\frac{1}{n} < x$, így $x \notin I_n$.
- *Ha az intervallumok nem korlátosak:* $J_n = [n, +\infty)$ ($n \in \mathbb{N}^+$) egymásba skatulyázott zárt intervallumok, mégis $\bigcap_{n=1}^{\infty} [n, +\infty) = \emptyset$, mert az arkhimédészi tulajdonság szerint minden $x \in \mathbb{R}$-hez létezik $n > x$, így $x \notin J_n$.

---

### b) Folytonosság, szakadási helyek osztályozása és kompozíció folytonossága

#### 1. Folytonossági definíciók
- **Pontbeli folytonosság:** Az $f$ függvény **folytonos** az $a \in \mathbb{R}$ pontban, ha értelmezve van $a$ egy környezetében és $\lim_{x \to a} f(x) = f(a)$, azaz $\forall \varepsilon > 0\ \exists \delta > 0$ úgy, hogy $B(a, \delta) \subset D(f)$ és $\forall x \in B(a, \delta): |f(x) - f(a)| < \varepsilon$.
- **Féloldali folytonosság:** Az $f$ **jobbról**, illetve **balról folytonos** $a$-ban, ha értelmezve van egy $[a, a + \delta_0)$, ill. $(a - \delta_0, a]$ ($\delta_0 > 0$) intervallumon, és $\lim_{x \to a + 0} f(x) = f(a)$, ill. $\lim_{x \to a - 0} f(x) = f(a)$.
- **Folytonosság $H \subset D(f)$ halmazon:** Az $f$ **folytonos $H$-n** ($f \in C(H)$), ha $H$ minden $a$ pontjában folytonos a $H$-ra szorítkozva, azaz:
  $$\forall a \in H\ \forall \varepsilon > 0\ \exists \delta > 0\ \forall x \in H : |x - a| < \delta \implies |f(x) - f(a)| < \varepsilon.$$
  *(Izolált pontokban ez automatikusan teljesül; $H = [a, b]$ zárt intervallumon pontosan azt jelenti, hogy $(a, b)$ belső pontjaiban folytonos, $a$-ban jobbról, $b$-ben balról folytonos.)*

#### 2. Szakadási helyek osztályozása
Ha $f$ értelmezve van $a$ egy pontozott környezetében, de nem folytonos $a$-ban, akkor $a$ **szakadási helye** $f$-nek:
1. **Megszüntethető szakadás (elsőfajú):** létezik a véges $\lim_{x \to a} f(x) = b \in \mathbb{R}$ határérték, de $a \notin D(f)$ vagy $f(a) \neq b$.
   *Példa:* $f(x) = \frac{x^2 - 1}{x - 1}$ az $a = 1$ pontban ($\lim_{x \to 1} f(x) = 2$, de $1 \notin D(f)$), vagy $f(x) = (\operatorname{sgn} x)^2$ a $0$-ban.
2. **Ugrás (elsőfajú):** a kétoldali határérték nem létezik, de mindkét féloldali határérték létezik és véges, továbbá $f(a - 0) \neq f(a + 0)$.
   *Példa:* $f(x) = \operatorname{sgn}(x)$ a $0$-ban ($f(0 - 0) = -1 \neq 1 = f(0 + 0)$), vagy $[x]$ az egész helyeken.
3. **Másodfajú szakadás:** minden egyéb eset, azaz a két féloldali határérték közül legalább az egyik nem létezik vagy végtelen ($\pm\infty$).
   *Példa:* $f(x) = \frac{1}{x}$ a $0$-ban ($f(0 \pm 0) = \pm\infty$), vagy $f(x) = \sin\frac{1}{x}$ a $0$-ban (egyik féloldali határérték sem létezik).

#### 3. Folytonos függvények kompozíciója

> **Tétel.** Ha $g$ folytonos az $a$ pontban, és $f$ folytonos a $b = g(a)$ pontban, akkor az $f \circ g$ kompozíció folytonos az $a$ pontban.

*Bizonyítás ($\varepsilon$–$\delta$ módszerrel):*
Legyen $\varepsilon > 0$ tetszőleges.
1. Mivel $f$ folytonos a $b = g(a)$ pontban, létezik olyan $\eta > 0$, hogy $B(b, \eta) \subset D(f)$, és minden $y \in B(b, \eta)$-ra $|f(y) - f(b)| < \varepsilon$.
2. Mivel $g$ folytonos az $a$ pontban, ehhez az $\eta > 0$ számhoz létezik olyan $\delta > 0$, hogy $B(a, \delta) \subset D(g)$, és minden $x \in B(a, \delta)$-ra $|g(x) - g(a)| < \eta$, azaz $g(x) \in B(b, \eta) \subset D(f)$.

Így minden $x \in B(a, \delta)$ pontban $f(g(x))$ értelmezett, és az $y = g(x) \in B(b, \eta)$ választással:
$$\bigl|(f \circ g)(x) - (f \circ g)(a)\bigr| = \bigl|f(g(x)) - f(b)\bigr| < \varepsilon.$$
Tehát $f \circ g$ folytonos az $a$ pontban. $\blacksquare$

---

### c) Az inverz függvény differenciálási szabálya

> **Tétel (inverz függvény deriváltja).** Legyen $f$ szigorúan monoton és folytonos az $[a, b]$ ($a < b$) intervallumon (általános $I$ intervallum esetén egy $c$-t belsejében tartalmazó $[a, b] \subset I$ részintervallumra szorítkozva), $c \in (a, b)$ belső pont, és tegyük fel, hogy $f$ differenciálható $c$-ben és $f'(c) \neq 0$. Ekkor az $f^{-1}$ inverz függvény differenciálható a $d = f(c)$ pontban, és
> $$\bigl(f^{-1}\bigr)'(d) = \frac{1}{f'(c)} = \frac{1}{f'\bigl(f^{-1}(d)\bigr)}.$$

*Bizonyítás:*
Jelölje $\varphi := f^{-1}$. Mivel $f$ folytonos és szigorúan monoton $[a, b]$-n, az inverz függvény folytonosságáról szóló tétel szerint $\varphi$ értelmezett és folytonos az $f(a)$ és $f(b)$ által határolt zárt intervallumon, amelynek $d = f(c)$ belső pontja; így $\lim_{y \to d} \varphi(y) = \varphi(d) = c$.

Továbbá $\varphi$ szigorúan monoton (injektív), tehát minden $y \in D(\varphi) \setminus \{d\}$ pontban $\varphi(y) \neq \varphi(d) = c$. Ezért $y \in D(\varphi) \setminus \{d\}$-re az $y = f(\varphi(y))$ egyenlőséggel a $\varphi$ differenciahányadosa felírható a következő alakban:
$$\frac{\varphi(y) - \varphi(d)}{y - d} = \frac{\varphi(y) - c}{f\bigl(\varphi(y)\bigr) - f(c)} = \frac{1}{\dfrac{f\bigl(\varphi(y)\bigr) - f(c)}{\varphi(y) - c}}.$$
Definiáljuk a $h(x) := \frac{f(x) - f(c)}{x - c}$ függvényt $x \in [a, b] \setminus \{c\}$-re! Mivel $f$ differenciálható $c$-ben, $\lim_{x \to c} h(x) = f'(c) \neq 0$. Mivel $\lim_{y \to d} \varphi(y) = c$ és $\varphi(y) \neq c$ ($y \in D(\varphi) \setminus \{d\}$), az összetett függvény határértékére vonatkozó tétel szerint:
$$\lim_{y \to d} h\bigl(\varphi(y)\bigr) = \lim_{x \to c} h(x) = f'(c) \neq 0.$$
A hányados határértékére vonatkozó tételből végül:
$$\varphi'(d) = \lim_{y \to d} \frac{\varphi(y) - \varphi(d)}{y - d} = \lim_{y \to d} \frac{1}{h\bigl(\varphi(y)\bigr)} = \frac{1}{f'(c)} = \frac{1}{f'\bigl(\varphi(d)\bigr)}. \qquad \blacksquare$$

---

## 3. feladat

Legyen $a_1 = 0$, $a_{n+1} = \dfrac{1}{8} + a_n^2$, továbbá $b_1 = 0$, $b_{n+1} = \dfrac{9}{10} + b_n^2$ ($n \in \mathbb{N}^+$). Vizsgálja meg az $(a_n)$ és a $(b_n)$ sorozatokat monotonitás, korlátosság és konvergencia szempontjából! Amennyiben létezik a határértékük, adja meg a pontos értékét is! *(10 pont)*

**Megoldás.**

**Összefoglaló eredmény:**
- **Az $(a_n)$ sorozat szigorúan monoton növekedő, korlátos, konvergens, és pontos határértéke $\mathbf{\lim_{n \to \infty} a_n = \dfrac{2 - \sqrt{2}}{4}}$.**
- **A $(b_n)$ sorozat szigorúan monoton növekedő, alulról korlátos ($b_n \ge 0$), felülről nem korlátos, divergens, és tágabb értelemben vett határértéke $\mathbf{\lim_{n \to \infty} b_n = +\infty}$.**

---

### 1. Az $(a_n)$ sorozat vizsgálata

1. **A lehetséges határértékek (fixpontok) meghatározása:**
   Ha $(a_n)$ konvergens és $\lim_{n \to \infty} a_n = L \in \mathbb{R}$, akkor a rekurziós egyenletben $n \to \infty$ határátmenetet véve:
   $$L = \frac{1}{8} + L^2 \iff L^2 - L + \frac{1}{8} = 0.$$
   A másodfokú egyenlet két gyöke:
   $$L_{1,2} = \frac{1 \pm \sqrt{1 - \frac{1}{2}}}{2} = \frac{1 \pm \frac{\sqrt{2}}{2}}{2} = \frac{2 \pm \sqrt{2}}{4}.$$
   Jelölje $\alpha := \frac{2 - \sqrt{2}}{4} \approx 0{,}1464$ és $\beta := \frac{2 + \sqrt{2}}{4} \approx 0{,}8536$.

2. **Monotonitás és korlátosság teljes indukcióval:**
   Állítjuk, hogy minden $n \in \mathbb{N}^+$ esetén
   $$0 \le a_n < a_{n+1} < \alpha.$$
   - **Kezdőlépés ($n = 1$):** $a_1 = 0$, $a_2 = \frac{1}{8} + 0^2 = \frac{1}{8}$. Nyilván $0 \le a_1 < a_2$. Továbbá:
     $$\frac{1}{8} < \frac{2 - \sqrt{2}}{4} \iff \frac{1}{2} < 2 - \sqrt{2} \iff \sqrt{2} < \frac{3}{2} \iff 2 < \frac{9}{4},$$
     ami igaz. Így $0 \le a_1 < a_2 < \alpha$ teljesül.
   - **Indukciós lépés:** Tegyük fel, hogy valamely $k \in \mathbb{N}^+$-ra $0 \le a_k < a_{k+1} < \alpha$. Mivel az $f(x) = \frac{1}{8} + x^2$ függvény a $[0, +\infty)$ félegyenesen szigorúan monoton növekedő, alkalmazva az indukciós feltevésre:
     $$0 < \frac{1}{8} \le f(a_k) < f(a_{k+1}) < f(\alpha).$$
     Mivel $f(a_k) = a_{k+1}$, $f(a_{k+1}) = a_{k+2}$, és $\alpha$ fixpont, azaz $f(\alpha) = \alpha$, ebből kapjuk:
     $$0 \le a_{k+1} < a_{k+2} < \alpha.$$
   A teljes indukció elve alapján minden $n \in \mathbb{N}^+$-ra $0 \le a_n < a_{n+1} < \alpha$.

3. **Konvergencia és pontos határérték:**
   - $(a_n)$ **szigorúan monoton növekedő** ($a_n < a_{n+1}$);
   - $(a_n)$ **korlátos** ($0 \le a_n < \alpha$);
   - a monoton és korlátos sorozatok tétele szerint $(a_n)$ **konvergens**.
   Legyen $L = \lim_{n \to \infty} a_n$. Az 1. pont szerint $L \in \{\alpha, \beta\}$. Mivel minden $n$-re $a_n < \alpha$, a rendezés öröklődése miatt $L \le \alpha < \beta$, ezért kizárólag $L = \alpha$ lehetséges:
   $$\lim_{n \to \infty} a_n = \frac{2 - \sqrt{2}}{4}. \qquad \blacksquare$$

---

### 2. A $(b_n)$ sorozat vizsgálata

1. **Monotonitás:**
   Minden $n \in \mathbb{N}^+$-ra vizsgáljuk két szomszédos tag különbségét teljes négyzetté alakítással:
   $$b_{n+1} - b_n = b_n^2 - b_n + \frac{9}{10} = \left(b_n - \frac{1}{2}\right)^2 - \frac{1}{4} + \frac{9}{10} = \left(b_n - \frac{1}{2}\right)^2 + \frac{13}{20} \ge \frac{13}{20} > 0.$$
   Ezért $b_{n+1} > b_n$ minden $n \in \mathbb{N}^+$-ra, tehát $(b_n)$ **szigorúan monoton növekedő**.

2. **Korlátosság és divergencia ($+\infty$ határérték):**
   - *Alulról korlátos:* a monotonitás miatt $b_n \ge b_1 = 0$ minden $n \in \mathbb{N}^+$-ra.
   - *Felülről nem korlátos:* a $b_{k+1} - b_k \ge \frac{13}{20}$ egyenlőtlenséget $k = 1$-től $n - 1$-ig összegezve (teleszkopikus összeg):
     $$b_n - b_1 = \sum_{k=1}^{n-1} (b_{k+1} - b_k) \ge (n - 1)\cdot\frac{13}{20} \implies b_n \ge \frac{13(n - 1)}{20}.$$
     Mivel $\lim_{n \to \infty} \frac{13(n - 1)}{20} = +\infty$, a félrendőrelv alapján
     $$\lim_{n \to \infty} b_n = +\infty.$$
   A $(b_n)$ sorozat tehát felülről nem korlátos és **divergens** (véges határértéke nincs, tágabb értelemben vett határértéke $+\infty$). $\blacksquare$

::: elmelet
**Elméleti háttér — az $x_{n+1} = c + x_n^2$ rekurzió bifurkációja:**
- Az $L^2 - L + c = 0$ fixpontegyenlet diszkriminánsa $D = 1 - 4c$: ha $0 \le c < \frac{1}{4}$ (itt $c = \frac{1}{8}$), két különböző valós fixpont van, és $0$-ból indulva a sorozat a kisebbik fixponthoz konvergál (a $c = \frac{1}{4}$ határesetben egyetlen, kétszeres valós fixpont van, $L = \frac{1}{2}$, és a sorozat ehhez tart); ha $c > \frac{1}{4}$ (itt $c = \frac{9}{10}$), nincs valós fixpont, mert $x^2 - x + c \ge c - \frac{1}{4} > 0$, így a sorozat minden lépésben legalább $c - \frac{1}{4}$-gyel nő és $+\infty$-be tart.
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a sorozatokra vonatkozó rendőrelvet, és alkalmazásával igazolja, hogy $\lim_{n \to \infty}\sqrt[n]{a} = 1$ ($a > 0$) és $\lim_{n \to \infty}\sqrt[n]{n} = 1$! Bizonyítsa be továbbá a konvergens sorozatok szorzatának és hányadosának határértékére vonatkozó tételeket! *(10 pont)*

b) Mondja ki a L'Hospital-szabályt („$0/0$” és „$\ast/\infty$” esetek)! Bizonyítsa a „$0/0$”, $\alpha = a + 0$, $\beta = b \in \mathbb{R}$ esetben! Adjon ellenpéldát arra, hogy a szabály megfordítása nem igaz, és alkalmazásával számítsa ki a
$$\lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x} \qquad \text{és} \qquad \lim_{x \to 0^+} x^2 \log x$$
határértékeket *(ahol $\log$ a természetes logaritmus)*! *(10 pont)*

**Megoldás.**

### a) Rendőrelv, nevezetes gyökhatárértékek, szorzat és hányados határértéke

#### 1. A rendőrelv (közrefogási elv)

> **Tétel (rendőrelv).** Ha létezik olyan $n_0 \in \mathbb{N}^+$, hogy minden $n \ge n_0$ esetén $a_n \le b_n \le c_n$, továbbá $\lim_{n \to \infty} a_n = \lim_{n \to \infty} c_n = L \in \mathbb{R}$, akkor $(b_n)$ is konvergens és $\lim_{n \to \infty} b_n = L$.

*Bizonyítás:*
Legyen $\varepsilon > 0$ tetszőleges. Mivel $a_n \to L$ és $c_n \to L$, léteznek $n_1, n_2 \in \mathbb{N}^+$ küszöbindexek úgy, hogy:
- $n \ge n_1 \implies |a_n - L| < \varepsilon \implies L - \varepsilon < a_n$;
- $n \ge n_2 \implies |c_n - L| < \varepsilon \implies c_n < L + \varepsilon$.
Legyen $N := \max\{n_0, n_1, n_2\}$. Ekkor minden $n \ge N$ esetén mindhárom feltétel fennáll, így:
$$L - \varepsilon < a_n \le b_n \le c_n < L + \varepsilon \implies |b_n - L| < \varepsilon.$$
Tehát $\lim_{n \to \infty} b_n = L$. $\blacksquare$

#### 2. Konvergens sorozatok szorzatának és hányadosának határértéke

*(Segédállítás: ha $u_n \to 0$ és $(v_n)$ korlátos — mondjuk $|v_n| \le K$ ($K > 0$) minden $n$-re —, akkor $u_n v_n \to 0$, hiszen adott $\varepsilon > 0$-hoz elég nagy $n$-re $|u_n| < \frac{\varepsilon}{K}$, így $|u_n v_n| < \varepsilon$.)*

> **Tétel (szorzat és hányados határértéke).** Ha $a_n \to a \in \mathbb{R}$ és $b_n \to b \in \mathbb{R}$, akkor:
> 1. $\displaystyle\lim_{n \to \infty} (a_n b_n) = ab$;
> 2. ha $b_n \neq 0$ ($\forall n$) és $b \neq 0$, akkor $\displaystyle\lim_{n \to \infty} \frac{a_n}{b_n} = \frac{a}{b}$.

*Bizonyítás:*
1. **Szorzat:** Írjuk át az eltérést $a_n b$ hozzáadásával és kivonásával:
   $$a_n b_n - ab = a_n(b_n - b) + b(a_n - a).$$
   Mivel $(a_n)$ konvergens, korlátos, és $b_n - b \to 0$, így a segédállítás miatt $a_n(b_n - b) \to 0$. Hasonlóan $b(a_n - a) \to 0$ (állandó $\times$ nullsorozat). Így összegük, $a_n b_n - ab \to 0$, azaz $a_n b_n \to ab$.

2. **Hányados:** Az 1. pont miatt elég belátni, hogy $\frac{1}{b_n} \to \frac{1}{b}$ (hiszen ekkor $\frac{a_n}{b_n} = a_n \cdot \frac{1}{b_n} \to a \cdot \frac{1}{b} = \frac{a}{b}$).
   Mivel $b_n \to b \neq 0$, az $\varepsilon_0 = \frac{|b|}{2} > 0$ választással létezik $n_1 \in \mathbb{N}^+$, hogy minden $n \ge n_1$-re $|b_n - b| < \frac{|b|}{2}$. Ekkor a fordított háromszög-egyenlőtlenségből:
   $$|b_n| \ge |b| - |b_n - b| > |b| - \frac{|b|}{2} = \frac{|b|}{2} > 0.$$
   Ezért minden $n \ge n_1$ esetén:
   $$0 \le \left|\frac{1}{b_n} - \frac{1}{b}\right| = \frac{|b - b_n|}{|b_n|\,|b|} \le \frac{2}{|b|^2}\,|b_n - b|.$$
   Mivel $|b_n - b| \to 0$, a jobb oldal $0$-hoz tart, így a rendőrelv szerint $\left|\frac{1}{b_n} - \frac{1}{b}\right| \to 0$, vagyis $\frac{1}{b_n} \to \frac{1}{b}$. $\blacksquare$

#### 3. A rendőrelv alkalmazásai: $\sqrt[n]{a} \to 1$ ($a > 0$) és $\sqrt[n]{n} \to 1$

- **$\displaystyle\lim_{n \to \infty} \sqrt[n]{a} = 1$ ($a > 0$):**
  - *1. eset ($a \ge 1$):* Ekkor $\sqrt[n]{a} \ge 1$, így írható $\sqrt[n]{a} = 1 + h_n$ alakban, ahol $h_n \ge 0$. A Bernoulli-egyenlőtlenség szerint:
    $$a = (1 + h_n)^n \ge 1 + n h_n \implies 0 \le h_n \le \frac{a - 1}{n}.$$
    Mivel $\frac{a - 1}{n} \to 0$, a rendőrelv szerint $h_n \to 0$, tehát $\sqrt[n]{a} = 1 + h_n \to 1$.
  - *2. eset ($0 < a < 1$):* Ekkor $\frac{1}{a} > 1$, így az 1. eset szerint $\sqrt[n]{\frac{1}{a}} \to 1$, ahonnan a hányadosszabály alapján:
    $$\sqrt[n]{a} = \frac{1}{\sqrt[n]{1/a}} \to \frac{1}{1} = 1.$$

- **$\displaystyle\lim_{n \to \infty} \sqrt[n]{n} = 1$:**
  Minden $n \ge 2$ esetén $\sqrt[n]{n} > 1$, így írjuk $\sqrt[n]{n} = 1 + h_n$ alakba ($h_n > 0$). A binomiális tételből megtartva a négyzetes tagot (minden elhagyott tag pozitív):
  $$n = (1 + h_n)^n = 1 + nh_n + \binom{n}{2}h_n^2 + \dots + h_n^n \ge \binom{n}{2}h_n^2 = \frac{n(n - 1)}{2}h_n^2.$$
  $n$-nel osztva és rendezve:
  $$h_n^2 \le \frac{2}{n - 1} \implies 0 < h_n \le \sqrt{\frac{2}{n - 1}}.$$
  Mivel $\lim_{n \to \infty}\sqrt{\frac{2}{n - 1}} = 0$ (adott $\varepsilon > 0$-hoz $n > 1 + \frac{2}{\varepsilon^2}$ esetén $\sqrt{\frac{2}{n - 1}} < \varepsilon$), a rendőrelv szerint $h_n \to 0$, vagyis $\lim_{n \to \infty}\sqrt[n]{n} = 1$. $\blacksquare$

---

### b) A L'Hospital-szabály, bizonyítása, ellenpélda és alkalmazások

#### 1. A L'Hospital-szabály kimondása

> **Tétel (L'Hospital-szabály).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$) és $\beta \in \overline{\mathbb{R}}$. Tegyük fel, hogy az $f$ és $g$ függvények differenciálhatók $\alpha$ egy $\dot{U}$ pontozott környezetében, ahol $g(x) \neq 0$ és $g'(x) \neq 0$, továbbá teljesül az alábbiak egyike:
> 1. **„$0/0$” eset:** $\displaystyle\lim_{x \to \alpha} f(x) = \lim_{x \to \alpha} g(x) = 0$; vagy
> 2. **„$\ast/\infty$” eset:** $\displaystyle\lim_{x \to \alpha} |g(x)| = +\infty$.
>
> Ha létezik a $\displaystyle\lim_{x \to \alpha} \frac{f'(x)}{g'(x)} = \beta$ határérték, akkor létezik a $\displaystyle\lim_{x \to \alpha} \frac{f(x)}{g(x)}$ határérték is, és
> $$\lim_{x \to \alpha} \frac{f(x)}{g(x)} = \beta.$$

#### 2. Bizonyítás a „$0/0$”, $\alpha = a + 0$, $\beta = b \in \mathbb{R}$ esetben

Legyen $\varepsilon > 0$ tetszőleges. Mivel $\lim_{x \to a + 0} \frac{f'(x)}{g'(x)} = b \in \mathbb{R}$, létezik olyan $\delta > 0$ (amelyre $(a, a + \delta) \subset \dot{U}$), hogy minden $t \in (a, a + \delta)$ esetén:
$$\left|\frac{f'(t)}{g'(t)} - b\right| < \varepsilon.$$

Definiáljuk (vagy szükség esetén definiáljuk át) az $f$ és $g$ függvényeket az $a$ pontban $f(a) := 0$ és $g(a) := 0$ értékkel! A $\lim_{x \to a + 0} f(x) = \lim_{x \to a + 0} g(x) = 0$ feltétel miatt ekkor $f$ és $g$ jobbról folytonos $a$-ban.

Legyen most $x \in (a, a + \delta)$ tetszőleges! Ekkor az $[a, x]$ korlátos zárt intervallumon $f, g \in C[a, x]$, mindkettő differenciálható $(a, x)$-en, és $g'(t) \neq 0$ minden $t \in (a, x)$-re. A **Cauchy-féle középértéktétel** szerint létezik olyan $c \in (a, x) \subset (a, a + \delta)$, amelyre
$$\frac{f(x)}{g(x)} = \frac{f(x) - f(a)}{g(x) - g(a)} = \frac{f'(c)}{g'(c)}.$$
Mivel $c \in (a, a + \delta)$, ebből azonnal következik:
$$\left|\frac{f(x)}{g(x)} - b\right| = \left|\frac{f'(c)}{g'(c)} - b\right| < \varepsilon.$$
Mivel ez minden $x \in (a, a + \delta)$-ra teljesül, igazoltuk, hogy $\lim_{x \to a + 0} \frac{f(x)}{g(x)} = b$. $\blacksquare$

#### 3. Ellenpélda a megfordításra

A szabály megfordítása **nem igaz**: létezhet $\lim \frac{f}{g}$ úgy, hogy $\lim \frac{f'}{g'}$ nem létezik.
Legyen $f(x) = x + \sin x$ és $g(x) = x$, $\alpha = +\infty$:
- A „$\ast/\infty$” feltételek teljesülnek: $g(x) = x \to +\infty$ és $g'(x) = 1 \neq 0$.
- A hányados határértéke létezik:
  $$\lim_{x \to +\infty} \frac{x + \sin x}{x} = \lim_{x \to +\infty}\left(1 + \frac{\sin x}{x}\right) = 1$$
  (mivel $\left|\frac{\sin x}{x}\right| \le \frac{1}{x} \to 0$).
- A deriváltak hányadosa viszont $\frac{f'(x)}{g'(x)} = \frac{1 + \cos x}{1} = 1 + \cos x$, amely $0$ és $2$ között oszcillál, így $\lim_{x \to +\infty}\frac{f'(x)}{g'(x)}$ **nem létezik**.

#### 4. Két határérték kiszámítása a L'Hospital-szabállyal

1. **$\displaystyle\lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x} = \mathbf{2}$.**
   Az $x = 0$ pont egy kis pontozott környezetében (pl. $0 < |x| < \frac{\pi}{2}$) az egymást követő nevezők és deriváltjaik nem nullák ($x - \sin x$, $1 - \cos x$, $\sin x$, $\cos x$ mind nem nulla $0 < |x| < \frac{\pi}{2}$-re), és minden lépésben ellenőrizzük a „$0/0$” határozatlan alakot:
   $$\begin{aligned}
   \lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x} &\overset{\text{L'H } (\frac{0}{0})}{=} \lim_{x \to 0} \frac{e^x + e^{-x} - 2}{1 - \cos x} \\
   &\overset{\text{L'H } (\frac{0}{0})}{=} \lim_{x \to 0} \frac{e^x - e^{-x}}{\sin x} \\
   &\overset{\text{L'H } (\frac{0}{0})}{=} \lim_{x \to 0} \frac{e^x + e^{-x}}{\cos x} = \frac{1 + 1}{1} = 2.
   \end{aligned}$$
   Mivel az utolsó határérték létezik és $2$, visszafelé lépkedve a L'Hospital-szabály alapján az eredeti határérték is létezik és $2$.

2. **$\displaystyle\lim_{x \to 0^+} x^2 \log x = \mathbf{0}$.**
   A szorzat „$0 \cdot (-\infty)$” határozatlan alakú. Írjuk hányados alakra:
   $$x^2 \log x = \frac{\log x}{x^{-2}} \qquad (x > 0).$$
   Itt $x \to 0^+$ esetén $g(x) = x^{-2} \to +\infty$ („$\ast/\infty$” eset), és $g'(x) = -2x^{-3} \neq 0$ minden $x > 0$-ra. A L'Hospital-szabály szerint:
   $$\lim_{x \to 0^+} \frac{\log x}{x^{-2}} \overset{\text{L'H } (\frac{-\infty}{+\infty})}{=} \lim_{x \to 0^+} \frac{\frac{1}{x}}{-\frac{2}{x^3}} = \lim_{x \to 0^+} \left(-\frac{x^2}{2}\right) = 0.$$
   Következésképpen $\lim_{x \to 0^+} x^2 \log x = 0$. $\blacksquare$

::: elmelet
**Elméleti háttér — a L'Hospital-szabály alkalmazásának feltételei:**
- Ismételt alkalmazáskor **minden egyes lépés előtt** ellenőrizni kell, hogy továbbra is „$0/0$” vagy „$\ast/\infty$” alak áll-e fenn (különben hibás eredményt ad!).
- A „$0 \cdot \infty$” alaknál a polinom/hatvány tényezőt érdemes a nevezőbe vinni ($x^2 \log x = \frac{\log x}{x^{-2}}$), mert $(\log x)' = \frac{1}{x}$ eltünteti a logaritmust.
:::

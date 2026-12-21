# Minta vizsga 08 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #08 | Lefedett vizsgatételek: 9, 15, 26 (1. rész), 31 (2. rész), 38 (2. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Deriváltgrafikon elemzése és fogalmi teszt:** lokális szélsőérték ($f'$ előjelváltása), teraszpont ($f'$ érinti az $x$-tengelyt előjelváltás nélkül), monotonitás ($f' > 0$), konvexitás ($f'$ monoton növekedése), inflexiós pontok ($f'$ lokális szélsőértékhelyei); kritikus alakok, $e$-hez vezető határértékek, logaritmus, konvex függvények összege, elemi deriváltak, növekedési sorrend ($x^3/e^x$), $(0, 1)$ megszámlálhatatlansága, Cauchy ellenpéldája, mértani hatványsor.
- **Végtelen határértékű sorozatok, logaritmus és Taylor-sorok:** műveleti szabályok $\pm\infty$-nel és a 7 kritikus alak; $\log_a x$ mint inverz függvény, tulajdonságai és azonosságai; Taylor-sorba fejthetőség elégséges feltétele, $e^x$ és $\sin x$ Maclaurin-sora, Cauchy ellenpéldája és a hatványsor fogalma.
- **Deriválás definícióval, logaritmikus deriválás és inverz deriváltja:** gyöktelenítéses differenciahányados és érintőegyenlet, $(\sin x)^{\cos x}$ deriválása, $x^5 + 2x^3 + x - 4$ invertálhatósága és $(g^{-1})'(0)$.
- **Konvexitás, Jensen-egyenlőtlenség és az $e^x$, $\log_a x$, $x^\alpha$ deriváltjai:** húrdefiníció, három húr lemma, húrmeredekségek monotonitása, $n$-tagú súlyozott Jensen-egyenlőtlenség indukciós bizonyítása; $\left(1 + \frac{1}{x}\right)^x \to e$ ($x \to \pm\infty$), $\frac{\log_a(1+h)}{h} \to \log_a e$, és az exponenciális, logaritmikus, valamint valós kitevős hatványfüggvény deriváltjainak teljes levezetése.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott, a $(-3, 4)$ intervallumon mindenütt differenciálható $f$ függvény $f'$ **deriváltjának** grafikonjára vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek. *(A tananyag konvenciója szerint $\log$ a természetes, $e$-alapú logaritmust jelöli, azaz $\log x = \ln x$.)*

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($x = 0$) | **1/f** | **N** | **1/k** | **$\pi x^{\pi - 1}$** |
| **1/b** | **N** | **1/g** | **C** ($e^{-2}$) | **1/l** | **A** ($0$) |
| **1/c** | **I** | **1/h** | **A** ($-\infty$) | **1/m** | **N** |
| **1/d** | **I** | **1/i** | **I** | **1/n** | **N** |
| **1/e** | **D** ($3$) | **1/j** | **$3^x \log 3$** | **1/o** | **B** ($(-1, 1)$) |

*Részletes indoklások:*

- **1/a — C ($x = 0$).** Mivel az ábrán az $f'$ derivált grafikonja látható, az $f$ lokális maximuma ott van, ahol $f'$ **pozitívból negatívba** vált előjelet:
  - $x = -2$-nél $f'$ negatívból pozitívba vált $\implies$ $f$-nek lokális **minimuma** van;
  - $x = 0$-nál $f'$ pozitívból negatívba vált ($f'(x) > 0$ a $(-2, 0)$-n, $f'(x) < 0$ a $(0, 3)$-on) $\implies$ $f$-nek lokális **maximuma** van;
  - *(Csapda: $x = -1$ az $f'$ maximumhelye, ami $f$-nek inflexiós pontja, nem maximumhelye!)*

- **1/b — N (nem).** Bár $f'(3) = 0$, a derivált az $x = 3$ pont mindkét oldalán szigorúan negatív ($f'(x) < 0$ a $(0, 3)$ és a $(3, 4)$ intervallumon is). Így $f$ szigorúan monoton csökken a teljes $[0, 4)$ intervallumon, tehát az $x = 3$ helyen **nincs lokális szélsőértéke** (ott vízszintes érintőjű terasz- és inflexiós pontja van).

- **1/c — I (igen).** A $(-2, 0)$ nyílt intervallumon $f'(x) > 0$, és $f$ differenciálható (így folytonos) a $[-2, 0]$ zárt intervallumon, ezért a Lagrange-középértéktétel következménye szerint $f$ szigorúan monoton növekedő a $[-2, 0]$ intervallumon.

- **1/d — I (igen).** Egy differenciálható függvény pontosan akkor konvex egy intervallumon, ha a deriváltja monoton növekedő azon az intervallumon. Az ábrán $f'$ az $[1, 3]$ intervallumon szigorúan monoton növekszik ($-2$-től $0$-ig), ezért $f$ (sőt szigorúan) konvex az $[1, 3]$ intervallumon.

- **1/e — D ($3$).** A mindenütt differenciálható $f$ függvény inflexiós pontjai pontosan azok a belső pontok, ahol $f$ görbületet vált (konvexből konkávba vagy fordítva) — ez pedig pontosan azt jelenti, hogy $f'$ **monotonitást vált** (az ábrán látható, szakaszonként monoton $f'$ függvénynél ezek pontosan $f'$ belső lokális szélsőértékhelyei):
  1. $x = -1$: $f'$ növekedésből csökkenésbe vált ($f$ konvexből konkávba);
  2. $x = 1$: $f'$ csökkenésből növekedésbe vált ($f$ konkávból konvexbe);
  3. $x = 3$: $f'$ növekedésből csökkenésbe vált ($f$ konvexből konkávba).
  Így $f$-nek pontosan **$3$** inflexiós pontja van a $(-3, 4)$ intervallumon.

- **1/f — N (nem).** A $0 \cdot \infty$ határozatlan (kritikus) alak: például $a_n = n \to +\infty$ és $b_n = \frac{1}{n} \to 0$ esetén $a_n b_n = 1 \to 1 \neq 0$ (sőt $b_n = \frac{1}{\sqrt{n}}$-re $a_n b_n = \sqrt{n} \to +\infty$).

- **1/g — C ($e^{-2}$).** A nevezetes $\lim_{n \to \infty}\left(1 + \frac{c}{n}\right)^n = e^c$ határérték $c = -2$ választásával:
  $$\lim_{n \to \infty}\left(1 - \frac{2}{n}\right)^n = e^{-2}.$$

- **1/h — A ($-\infty$).** Mivel $e > 1$, a természetes logaritmus szigorúan növekedő $(0, +\infty)$-en, és $\lim_{x \to 0 + 0} \log x = -\infty$.

- **1/i — I (igen).** Tetszőleges $x, y \in I$ és $p, q > 0$, $p + q = 1$ esetén $f$ és $g$ konvexitását összeadva:
  $$(f + g)(px + qy) = f(px + qy) + g(px + qy) \le p f(x) + q f(y) + p g(x) + q g(y) = p(f + g)(x) + q(f + g)(y),$$
  tehát $f + g$ valóban konvex az $I$ intervallumon.

- **1/j — $3^x \log 3$.** Az $(a^x)' = a^x \log a$ ($a > 0$) szabály $a = 3$ esetére: $(3^x)' = 3^x \log 3$.

- **1/k — $\pi x^{\pi - 1}$.** A tetszőleges valós kitevős hatványfüggvény deriválási szabálya $(x^\alpha)' = \alpha x^{\alpha - 1}$ ($x > 0, \alpha \in \mathbb{R}$), így $\alpha = \pi$-re $(x^\pi)' = \pi x^{\pi - 1}$.

- **1/l — A ($0$).** A $\frac{+\infty}{+\infty}$ alakú határértékre háromszor alkalmazva a L'Hospital-szabályt (vagy a növekedési hierarchia alapján: $x^a \ll e^x$):
  $$\lim_{x \to +\infty} \frac{x^3}{e^x} \overset{\text{L'H}}{=} \lim_{x \to +\infty} \frac{3x^2}{e^x} \overset{\text{L'H}}{=} \lim_{x \to +\infty} \frac{6x}{e^x} \overset{\text{L'H}}{=} \lim_{x \to +\infty} \frac{6}{e^x} = 0.$$

- **1/m — N (nem).** Cantor átlós eljárása szerint a $(0, 1)$ nyílt intervallum nem megszámlálható (kontinuum számosságú; bijekcióba állítható $\mathbb{R}$-rel, például az $x \mapsto \operatorname{tg}\!\left(\pi\left(x - \frac{1}{2}\right)\right)$ függvénnyel).

- **1/n — N (nem).** Cauchy ellenpéldája, az $f(x) = e^{-1/x^2}$ ($x \neq 0$), $f(0) = 0$ függvény végtelen sokszor differenciálható $\mathbb{R}$-en, és minden deriváltja $0$ az origóban ($f^{(n)}(0) = 0$), így $0$ körüli Taylor-sora azonosan $0$, míg $f(x) > 0$ minden $x \neq 0$-ra.

- **1/o — B ($(-1, 1)$).** A $\sum_{n=0}^{\infty} x^n$ mértani sor pontosan akkor konvergens, ha $|x| < 1$, azaz $x \in (-1, 1)$ (mivel $|x| \ge 1$ esetén $|x^n| \ge 1 \not\to 0$, így nem teljesül a konvergencia szükséges feltétele).

::: elmelet
**Elméleti háttér — az $f'$ grafikonjának „szótára” $f$-re lefordítva:**
- Intervallumon: $f' \ge 0 \iff f$ monoton nő ($f' > 0 \implies f$ szigorúan nő); $f' \le 0 \iff f$ monoton csökken ($f' < 0 \implies f$ szigorúan csökken).
- $f'$ előjelet vált ($+ \to -$) $\implies f$ lokális maximuma; ($- \to +$) $\implies f$ lokális minimuma; $f'$ csak érinti az $x$-tengelyt előjelváltás nélkül $\implies$ nincs szélsőérték!
- $f'$ növekszik $\iff f$ konvex; $f'$ csökken $\iff f$ konkáv.
- $f'$ monotonitást vált (növekedésből csökkenésbe vagy fordítva) $\iff f$ inflexiós pontja! *(Szakaszonként szigorúan monoton $f'$ esetén ezek pontosan $f'$ belső szigorú lokális szélsőértékhelyei.)*
:::

---

## 2. feladat

a) Foglalja össze a végtelen határértékű sorozatokkal való alapműveletek szabályait (bizonyítsa például az $a_n \to c > 0$, $b_n \to +\infty \implies a_n b_n \to +\infty$ és $a_n \to 0$, $a_n > 0 \implies 1/a_n \to +\infty$ eseteket)! Sorolja fel a 7 kritikus (határozatlan) alakot, és konkrét példákkal mutassa meg, hogy $0 \cdot \infty$ és $\infty - \infty$ kritikus! *(5 pont)*

b) Definiálja a $\log_a x$ ($a > 0$, $a \neq 1$) és a természetes $\log x$ ($\ln x$) logaritmusfüggvényt mint inverz függvényt! Igazolja folytonosságát, monotonitását, valamint vezesse le a $\log_a(xy) = \log_a x + \log_a y$, $\log_a(x^b) = b\log_a x$ és a $\log_b x = \dfrac{\log_a x}{\log_a b}$ alapváltási azonosságokat! *(5 pont)*

c) Mondja ki és bizonyítsa a Taylor-sorba fejthetőség elégséges feltételét (deriváltak egyenletes korlátossága), ennek segítségével igazolja az $e^x$ és $\sin x$ Maclaurin-sorfejtését, és ismertesse Cauchy $f(x) = e^{-1/x^2}$ ($x \neq 0$), $f(0) = 0$ ellenpéldáját (és a hatványsor fogalmát)! *(5 pont)*

**Megoldás.**

### a) Végtelen határértékű sorozatok műveleti szabályai és kritikus alakok

#### 1. Alapműveleti szabályok $\pm\infty$-nel ($a, b, c \in \mathbb{R}$)

- **Összeadás:**
  - Ha $a_n \to +\infty$ és $(b_n)$ alulról korlátos (speciálisan $b_n \to b \in \mathbb{R}$ vagy $b_n \to +\infty$), akkor $a_n + b_n \to +\infty$ („$\infty + b = \infty$”, „$\infty + \infty = \infty$”).
  - Hasonlóan: ha $a_n \to -\infty$ és $(b_n)$ felülről korlátos, akkor $a_n + b_n \to -\infty$.
- **Szorzás:**
  - Ha $a_n \to c > 0$ (vagy $a_n \to +\infty$) és $b_n \to +\infty$, akkor $a_n b_n \to +\infty$.
  - Ha $a_n \to c < 0$ (vagy $a_n \to -\infty$) és $b_n \to +\infty$, akkor $a_n b_n \to -\infty$.
  - Ha $a_n \to -\infty$ és $b_n \to -\infty$, akkor $a_n b_n \to +\infty$ *(hasonlóan $b_n \to -\infty$ és véges $c \neq 0$ esetén az előjelszabály szerint: $c > 0 \implies -\infty$, $c < 0 \implies +\infty$)*.
- **Reciprok és osztás:**
  - Ha $|a_n| \to +\infty$, akkor (elég nagy $n$-től $a_n \neq 0$, és) $\dfrac{1}{a_n} \to 0$ (így ha $b_n \to b \in \mathbb{R}$, akkor $\dfrac{b_n}{a_n} \to 0$).
  - Ha $a_n \to 0$ és $a_n > 0$ (minden $n$-re), akkor $\dfrac{1}{a_n} \to +\infty$ (ha $a_n < 0$, akkor $-\infty$; általában $a_n \neq 0$-ra $\dfrac{1}{|a_n|} \to +\infty$).

*Két tétel bizonyítása:*
1. **($a_n \to c > 0$, $b_n \to +\infty \implies a_n b_n \to +\infty$):**
   Mivel $a_n \to c > 0$, az $\varepsilon = \frac{c}{2} > 0$ választással létezik olyan $n_1 \in \mathbb{N}$, hogy minden $n \ge n_1$ esetén $a_n > c - \frac{c}{2} = \frac{c}{2} > 0$. Legyen $K \in \mathbb{R}$ tetszőleges; feltehetjük, hogy $K > 0$ (ha $K \le 0$, elég $K' = 1$-re igazolni). Mivel $b_n \to +\infty$, létezik olyan $n_2 \in \mathbb{N}$, hogy minden $n \ge n_2$ esetén $b_n > \frac{2K}{c}$. Ekkor $n_0 = \max\{n_1, n_2\}$ választással minden $n \ge n_0$-ra:
   $$a_n b_n > \frac{c}{2} \cdot \frac{2K}{c} = K,$$
   tehát $a_n b_n \to +\infty$. $\blacksquare$

2. **($a_n \to 0$, $a_n > 0 \implies \frac{1}{a_n} \to +\infty$):**
   Legyen $K > 0$ tetszőleges (ha $K \le 0$, minden $n$-re $\frac{1}{a_n} > 0 \ge K$). Az $\varepsilon = \frac{1}{K} > 0$ választással létezik $n_0 \in \mathbb{N}$, hogy minden $n \ge n_0$ esetén $|a_n - 0| = a_n < \frac{1}{K}$. Pozitív számok reciprokát véve minden $n \ge n_0$-ra $\frac{1}{a_n} > K$, tehát $\frac{1}{a_n} \to +\infty$. $\blacksquare$

#### 2. A 7 kritikus (határozatlan) alak és ellenpéldák

A 7 kritikus alak, amelyeknél a tagok határértékéből önmagában semmi nem következik az eredmény határértékére:
$$\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \qquad 1^\infty, \qquad 0^0, \qquad \infty^0.$$

- **Az $\infty - \infty$ alak kritikussága** ($a_n \to +\infty$, $b_n \to -\infty$):
  - $a_n = n + c$, $b_n = -n \implies a_n + b_n = c \to c$ (tetszőleges $c \in \mathbb{R}$ kijöhet);
  - $a_n = 2n$, $b_n = -n \implies a_n + b_n = n \to +\infty$;
  - $a_n = n + (-1)^n$, $b_n = -n \implies a_n + b_n = (-1)^n$ (nincs határértéke).
- **A $0 \cdot \infty$ alak kritikussága** ($a_n \to 0$, $b_n \to +\infty$):
  - $a_n = \frac{c}{n}$, $b_n = n \implies a_n b_n = c \to c$ (tetszőleges $c \in \mathbb{R}$);
  - $a_n = \frac{1}{n}$, $b_n = n^2 \implies a_n b_n = n \to +\infty$;
  - $a_n = \frac{(-1)^n}{n}$, $b_n = n \implies a_n b_n = (-1)^n$ (nincs határértéke).

---

### b) A logaritmusfüggvény definíciója, tulajdonságai és azonosságai

> **Definíció.** Legyen $a > 0$, $a \neq 1$. Az $x \mapsto a^x$ ($\mathbb{R} \to (0, +\infty)$) exponenciális függvény szigorúan monoton és folytonos bijekció, így létezik az inverz függvénye. Ezt az **$a$ alapú logaritmusfüggvénynek** nevezzük, jelölése $\log_a : (0, +\infty) \to \mathbb{R}$:
> $$\log_a x = y \iff a^y = x \qquad \bigl(x > 0,\ y \in \mathbb{R}\bigr).$$
> Speciálisan az $a = e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n$ alapú logaritmust **természetes logaritmusnak** nevezzük, jelölése $\log x$ (vagy $\ln x$).

Az inverz definíciója szerint minden $x > 0$-ra $a^{\log_a x} = x$, és minden $y \in \mathbb{R}$-re $\log_a(a^y) = y$.

- **Folytonosság és monotonitás:**
  Az **inverz függvény folytonosságára vonatkozó tétel** (20. tétel) szerint egy intervallumon folytonos, szigorúan monoton függvény inverze is folytonos és **ugyanolyan irányban** szigorúan monoton az értékkészlet-intervallumon. Mivel $y \mapsto a^y$ folytonos $\mathbb{R}$-en és értékkészlete $(0, +\infty)$, ezért $\log_a$ **folytonos** $(0, +\infty)$-en, továbbá:
  - ha $a > 1$: $a^y$ szigorúan növekedő $\implies \log_a x$ **szigorúan monoton növekedő** $(0, +\infty)$-en;
  - ha $0 < a < 1$: $a^y$ szigorúan csökkenő $\implies \log_a x$ **szigorúan monoton csökkenő** $(0, +\infty)$-en.

- **Logaritmus-azonosságok levezetése ($x, y > 0$, $b \in \mathbb{R}$, $a, b_{\text{alap}} > 0$, $\neq 1$):**
  1. **Szorzat logaritmusa ($\log_a(xy) = \log_a x + \log_a y$):**
     A hatványazonosság és az inverz definíciója alapján:
     $$a^{\log_a x + \log_a y} = a^{\log_a x} \cdot a^{\log_a y} = xy = a^{\log_a(xy)}.$$
     Mivel $t \mapsto a^t$ szigorúan monoton, tehát injektív, a kitevők megegyeznek: $\log_a(xy) = \log_a x + \log_a y$.
  2. **Hatvány logaritmusa ($\log_a(x^b) = b \log_a x$):**
     $$a^{\log_a(x^b)} = x^b = \left(a^{\log_a x}\right)^b = a^{b \log_a x},$$
     és $t \mapsto a^t$ injektivitása miatt $\log_a(x^b) = b \log_a x$.
  3. **Alapváltási képlet ($\log_b x = \dfrac{\log_a x}{\log_a b}$, ahol $a, b > 0$, $a, b \neq 1$):**
     Legyen $y = \log_b x$, azaz definíció szerint $b^y = x$. Vegyük mindkét oldal $a$ alapú logaritmusát, és alkalmazzuk a 2. azonosságot:
     $$\log_a(b^y) = \log_a x \implies y \log_a b = \log_a x.$$
     Mivel $b \neq 1$, ezért $\log_a b \neq \log_a 1 = 0$, így eloszthatunk vele:
     $$\log_b x = y = \frac{\log_a x}{\log_a b}. \qquad \blacksquare$$

---

### c) Taylor-sorba fejthetőség elégséges feltétele, Maclaurin-sorok, Cauchy ellenpéldája és a hatványsor

> **Lemma.** Minden rögzített $k \in \mathbb{R}$-re $\displaystyle\lim_{n \to \infty} \frac{k^n}{n!} = 0$.

*Bizonyítás:* Legyen $c_n = \frac{|k|^n}{n!}$, és válasszunk $N \in \mathbb{N}$ egészet úgy, hogy $N \ge 2|k|$. Ekkor minden $n \ge N$-re $c_{n+1} = c_n \cdot \frac{|k|}{n + 1} \le \frac{1}{2} c_n$, így indukcióval $0 \le c_n \le \frac{c_N}{2^{n - N}} \to 0$. A rendőrelv szerint $c_n \to 0$, tehát $\frac{k^n}{n!} \to 0$. $\blacksquare$

> **Tétel (elégséges feltétel Taylor-sorba fejthetőségre).** Legyen $a \neq x \in \mathbb{R}$, és jelölje $I$ az $a$ és $x$ által határolt (nem elfajuló) zárt intervallumot *(az $x = a$ eset triviális)*. Tegyük fel, hogy $f$ tetszőlegesen sokszor differenciálható $I$-n, és deriváltjai **egyenletesen korlátosak** $I$-n, azaz létezik olyan $M > 0$, hogy
> $$|f^{(n)}(t)| \le M \qquad (\forall t \in I,\ \forall n \in \mathbb{N}).$$
> Ekkor $f(x)$ előáll az $a$ körüli Taylor-sorának összegeként:
> $$f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x - a)^n.$$

*Bizonyítás:* A Lagrange-féle maradéktaggal felírt Taylor-formula szerint minden $n \in \mathbb{N}$-hez létezik $c_n \in I$ úgy, hogy az $n$-edik Taylor-polinomtól ($T_n(x)$, amely a Taylor-sor $n$-edik részletösszege) való eltérésre:
$$|f(x) - T_n(x)| = \left|\frac{f^{(n+1)}(c_n)}{(n + 1)!}(x - a)^{n+1}\right| \le M \cdot \frac{|x - a|^{n+1}}{(n + 1)!}.$$
A lemma szerint ($k = |x - a|$ választással) a jobb oldal $0$-hoz tart, ha $n \to \infty$. A rendőrelv alapján $T_n(x) \to f(x)$, tehát a Taylor-sor konvergens és összege $f(x)$. $\blacksquare$

- **Alkalmazás $e^x$-re ($a = 0$, $x \in \mathbb{R}$):**
  Minden $n$-re $(e^t)^{(n)} = e^t$. A $0$ és $x$ közötti $I$ zárt intervallumon $0 < e^t \le \max\{1, e^x\} =: M$ minden $t \in I$-re és $n$-re, $f^{(n)}(0) = 1$, így a tétel szerint minden $x \in \mathbb{R}$-re:
  $$e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$$
- **Alkalmazás $\sin x$-re ($a = 0$, $x \in \mathbb{R}$):**
  Minden $n$-re $\sin^{(n)} t = \sin\left(t + \frac{n\pi}{2}\right) \in \{\pm\sin t, \pm\cos t\}$, tehát $|\sin^{(n)}(t)| \le 1 =: M$ minden $t \in \mathbb{R}$-re és $n$-re! Mivel $\sin^{(2k)}(0) = 0$ és $\sin^{(2k+1)}(0) = (-1)^k$, a tétel szerint minden $x \in \mathbb{R}$-re:
  $$\sin x = \sum_{k=0}^{\infty} \frac{(-1)^k x^{2k+1}}{(2k + 1)!} = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$$
- **Cauchy ellenpéldája:**
  Tekintsük az
  $$f(x) = \begin{cases} e^{-1/x^2}, & \text{ha } x \neq 0, \\ 0, & \text{ha } x = 0 \end{cases}$$
  függvényt! Indukcióval belátható, hogy $x \neq 0$-ra $f^{(n)}(x) = P_n\!\left(\frac{1}{x}\right)e^{-1/x^2}$ (ahol $P_n$ polinom), és mivel $\lim_{t \to +\infty} t^m e^{-t} = 0$, innen minden $n \ge 0$-ra $f^{(n)}(0) = 0$. Így $f \in C^\infty(\mathbb{R})$, a $0$ körüli Taylor-sora azonosan $0$, de $f(x) > 0$ minden $x \neq 0$-ra — tehát a Taylor-sora csak $x = 0$-ban egyezik meg $f(x)$-szel! (Itt a deriváltak nem egyenletesen korlátosak a $0$ környezetében.)
- **A hatványsor fogalma:**
  Ha $x_0 \in \mathbb{R}$ és $(a_n)_{n=0}^\infty$ valós sorozat, akkor a
  $$\sum_{n=0}^{\infty} a_n (x - x_0)^n = a_0 + a_1(x - x_0) + a_2(x - x_0)^2 + \dots$$
  függvénysort **$x_0$ körüli hatványsornak** nevezzük. Minden olyan $x \in \mathbb{R}$ pontban, ahol a számsor konvergens, az összege egy valós számot (függvényértéket) határoz meg. A Taylor-sor a hatványsor speciális esete az $a_n = \frac{f^{(n)}(x_0)}{n!}$ együtthatókkal.

::: elmelet
**Elméleti háttér — miért elegendő a deriváltak egyenletes korlátossága?**
- A Taylor-sor konvergenciája egy $x$ pontban *nem* garantálja, hogy az összege $f(x)$: ehhez az kell, hogy a maradéktag tartson $0$-hoz ($R_n(x) \to 0$). Cauchy ellenpéldájánál a Taylor-sor minden $x \in \mathbb{R}$-re konvergens (összege $0$), mégsem egyezik meg $f(x)$-szel $x \neq 0$-ra, mert $R_n(x) = f(x) \not\to 0$.
:::

---

## 3. feladat

a) Számítsa ki a derivált definíciójának segítségével az $f(x) = \sqrt{2x + 1}$ függvény deriváltját az $a = 4$ pontban, és írja fel a grafikon $(4, 3)$ pontjában húzott érintő egyenletét! *(4 pont)*

b) Számítsa ki a $h(x) = (\sin x)^{\cos x}$ ($x \in (0, \pi)$) függvény deriváltját! *(3 pont)*

c) Legyen $g(x) = x^5 + 2x^3 + x - 4$. Igazolja, hogy $g$ invertálható $\mathbb{R}$-en, és határozza meg a $(g^{-1})'(0)$ értéket! *(3 pont)*

**Megoldás.**

### a) $f(x) = \sqrt{2x + 1}$ deriváltja $a = 4$-ben definícióval, és az érintő egyenlete

Az $f$ értelmezési tartománya $\left[-\frac{1}{2}, +\infty\right)$, így $a = 4$ belső pont, és $f(4) = \sqrt{2 \cdot 4 + 1} = \sqrt{9} = 3$.

1. **A derivált kiszámítása definícióból:**
   $$f'(4) = \lim_{x \to 4} \frac{f(x) - f(4)}{x - 4} = \lim_{x \to 4} \frac{\sqrt{2x + 1} - 3}{x - 4}.$$
   A $0/0$ alakot a számláló gyöktelenítésével (a $\sqrt{2x + 1} + 3 > 0$ konjugálttal bővítve, $x \neq 4$) alakítjuk át:
   $$\frac{\sqrt{2x + 1} - 3}{x - 4} = \frac{(2x + 1) - 9}{(x - 4)\left(\sqrt{2x + 1} + 3\right)} = \frac{2(x - 4)}{(x - 4)\left(\sqrt{2x + 1} + 3\right)} = \frac{2}{\sqrt{2x + 1} + 3}.$$
   Mivel a kapott kifejezés folytonos az $x = 4$ pontban (a nevező $6 \neq 0$):
   $$f'(4) = \lim_{x \to 4} \frac{2}{\sqrt{2x + 1} + 3} = \frac{2}{\sqrt{9} + 3} = \frac{2}{6} = \mathbf{\frac{1}{3}}.$$

2. **Az érintő egyenlete a $(4, 3)$ pontban:**
   Az $a = 4$ pontbeli érintő egyenlete $y = f(4) + f'(4)(x - 4)$, vagyis:
   $$y = 3 + \frac{1}{3}(x - 4) = \mathbf{\frac{1}{3}x + \frac{5}{3}}.$$

---

### b) $h(x) = (\sin x)^{\cos x}$ ($x \in (0, \pi)$) deriváltja

Az $x \in (0, \pi)$ intervallumon $\sin x > 0$, így $h(x) > 0$ jól definiált, és felírható exponenciális alakban (vagy logaritmikus deriválással):
$$h(x) = e^{\cos x \cdot \log(\sin x)}.$$
Alkalmazzuk a lánc- és szorzatszabályt:
$$\begin{aligned}
h'(x) &= e^{\cos x \cdot \log(\sin x)} \cdot \bigl(\cos x \cdot \log(\sin x)\bigr)' \\
&= (\sin x)^{\cos x}\left((-\sin x)\log(\sin x) + \cos x \cdot \frac{\cos x}{\sin x}\right) \\
&= \mathbf{(\sin x)^{\cos x}\left(\frac{\cos^2 x}{\sin x} - \sin x \log(\sin x)\right)}.
\end{aligned}$$

---

### c) $g(x) = x^5 + 2x^3 + x - 4$ invertálhatósága és $(g^{-1})'(0)$

1. **Invertálhatóság $\mathbb{R}$-en:**
   A $g$ polinom mindenütt folytonos és differenciálható $\mathbb{R}$-en, deriváltja:
   $$g'(x) = 5x^4 + 6x^2 + 1.$$
   Mivel $5x^4 \ge 0$ és $6x^2 \ge 0$ minden $x \in \mathbb{R}$-re, ezért $g'(x) \ge 1 > 0$ minden $x \in \mathbb{R}$ esetén. A Lagrange-tétel következménye szerint tehát $g$ **szigorúan monoton növekedő** $\mathbb{R}$-en, így injektív, tehát **invertálható** $\mathbb{R}$-en. *(Ráadásul $\lim_{x \to \pm\infty} g(x) = \pm\infty$ és $g$ folytonossága miatt $R(g) = \mathbb{R}$, tehát $g^{-1} : \mathbb{R} \to \mathbb{R}$ minden valós számra értelmezett.)*

2. **A $(g^{-1})'(0)$ érték kiszámítása:**
   Keressük azt az egyetlen $x_0 \in \mathbb{R}$ számot, amelyre $g(x_0) = 0$:
   $$g(1) = 1^5 + 2 \cdot 1^3 + 1 - 4 = 0 \implies x_0 = 1 = g^{-1}(0).$$
   Mivel $g$ folytonos, szigorúan monoton és $g'(1) = 5 \cdot 1^4 + 6 \cdot 1^2 + 1 = 12 \neq 0$, az **inverz függvény deriválási szabálya** szerint:
   $$(g^{-1})'(0) = \frac{1}{g'\bigl(g^{-1}(0)\bigr)} = \frac{1}{g'(1)} = \mathbf{\frac{1}{12}}.$$

::: elmelet
**Elméleti háttér — az inverz deriváltja explicit inverz nélkül:**
- Ötödfokú polinom (mint $x^5 + 2x^3 + x - 4$) inverze általában nem írható fel elemi gyökös képlettel (Abel–Ruffini-tétel), a $g'(x) > 0$ feltétel és egyetlen ismert $(x_0, y_0)$ pontpár azonban mégis elegendő a $(g^{-1})'(y_0)$ pontos kiszámításához.
:::

---

## 4. feladat

a) Definiálja a (szigorúan) konvex és konkáv függvény fogalmát egy $I$ intervallumon! Mondja ki és bizonyítsa a konvexitás jellemzését a differenciahányadosok (húrmeredekségek) monotonitásával, továbbá mondja ki és teljes indukcióval bizonyítsa a súlyozott, $n$-tagú Jensen-egyenlőtlenséget! *(10 pont)*

b) Bizonyítsa be, hogy $\displaystyle\lim_{x \to \pm\infty} \left(1 + \frac{1}{x}\right)^x = e$ és $\displaystyle\lim_{h \to 0} \frac{\log_a(1 + h)}{h} = \log_a e$! Ezek segítségével vezesse le $(\log x)'$, $(\log_a x)'$, $(e^x)'$, $(a^x)'$ és $(x^\alpha)'$ ($x > 0$, $\alpha \in \mathbb{R}$) deriváltjait! *(10 pont)*

**Megoldás.**

### a) Konvexitás, húrmeredekségek monotonitása és a Jensen-egyenlőtlenség

#### 1. Definíció (konvex és konkáv függvény)

> **Definíció.** Legyen $I \subseteq \mathbb{R}$ intervallum és $f : I \to \mathbb{R}$. Bármely $a < b$ ($a, b \in I$) pontokra jelölje
> $$h_{a,b}(x) = f(a) + \frac{f(b) - f(a)}{b - a}(x - a)$$
> az $(a, f(a))$ és $(b, f(b))$ pontokat összekötő húr egyenesét.
> - Az $f$ függvény **konvex** az $I$ intervallumon, ha minden $a, b \in I$ ($a < b$) és minden $x \in (a, b)$ esetén
>   $$f(x) \le h_{a,b}(x).$$
> - **Szigorúan konvex**, ha itt minden $a < x < b$-re szigorú egyenlőtlenség ($f(x) < h_{a,b}(x)$) teljesül.
> - **Konkáv** (ill. **szigorúan konkáv**), ha az egyenlőtlenség iránya fordított: $f(x) \ge h_{a,b}(x)$ (ill. $f(x) > h_{a,b}(x)$) minden $a < x < b$ esetén (ekvivalensen: $-f$ (szigorúan) konvex).

#### 2. Jellemzés a differenciahányadosok (húrmeredekségek) monotonitásával

Először belátjuk a három húr lemmát:

> **Lemma (három húr).** Ha $f$ konvex az $I$ intervallumon, és $a < x < b$ az $I$ pontjai, akkor
> $$\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(a)}{b - a} \le \frac{f(b) - f(x)}{b - x}.$$

*Bizonyítás:* Jelölje $s = \frac{f(b) - f(a)}{b - a}$ a hosszú húr meredekségét. A konvexitás definíciója szerint
$$f(x) \le h_{a,b}(x) = f(a) + s(x - a).$$
Ebből $f(a)$-t kivonva és a pozitív $(x - a)$-val osztva kapjuk az első egyenlőtlenséget: $\frac{f(x) - f(a)}{x - a} \le s$.

Másrészt a húr egyenlete a $b$ pontból felírva $h_{a,b}(x) = f(b) + s(x - b)$, tehát $f(x) \le f(b) + s(x - b) \implies f(b) - f(x) \ge s(b - x)$. A pozitív $(b - x)$-szel osztva adódik a második egyenlőtlenség: $s \le \frac{f(b) - f(x)}{b - x}$. $\blacksquare$

> **Tétel (konvexitás és differenciahányados).** Az $f : I \to \mathbb{R}$ függvény pontosan akkor konvex az $I$ intervallumon, ha minden rögzített $a \in I$ pontra az
> $$m_a(x) := \frac{f(x) - f(a)}{x - a} \qquad \bigl(x \in I \setminus \{a\}\bigr)$$
> függvény monoton növekedő az $I \setminus \{a\}$ halmazon. *(Szigorú konvexitás esetén: szigorúan monoton növekedő.)*

*Bizonyítás:*
- **($\Rightarrow$ irány):** Legyen $f$ konvex, $a \in I$, és legyenek $x < y$ az $I \setminus \{a\}$ pontjai. Az $a$ helyzete szerint három esetet különböztetünk meg, mindegyikben a három húr lemmát alkalmazva:
  1. $a < x < y$: a lemma első egyenlőtlenségéből $\frac{f(x) - f(a)}{x - a} \le \frac{f(y) - f(a)}{y - a}$, azaz $m_a(x) \le m_a(y)$.
  2. $x < y < a$: a lemma második egyenlőtlenségéből $\frac{f(a) - f(x)}{a - x} \le \frac{f(a) - f(y)}{a - y}$, ami éppen $m_a(x) \le m_a(y)$.
  3. $x < a < y$: a lemma két szélső tagját összevetve $\frac{f(a) - f(x)}{a - x} \le \frac{f(y) - f(a)}{y - a}$, azaz $m_a(x) \le m_a(y)$.
- **($\Leftarrow$ irány):** Ha minden $a \in I$-re $m_a$ monoton növekedő $I \setminus \{a\}$-n, akkor tetszőleges $a < x < b$ ($a, b \in I$) esetén $m_a(x) \le m_a(b)$, azaz
  $$\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(a)}{b - a}.$$
  A pozitív $(x - a)$-val szorozva és $f(a)$-t hozzáadva pontosan az $f(x) \le h_{a,b}(x)$ konvexitási definíciót kapjuk. $\blacksquare$

#### 3. A súlyozott, $n$-tagú Jensen-egyenlőtlenség

> **Tétel (Jensen-egyenlőtlenség).** Ha $f : I \to \mathbb{R}$ konvex az $I$ intervallumon, akkor minden $n \in \mathbb{N}$, minden $x_1, \dots, x_n \in I$ pont és minden $p_1, \dots, p_n > 0$, $\sum_{k=1}^n p_k = 1$ súlyrendszer esetén
> $$f\!\left(\sum_{k=1}^{n} p_k x_k\right) \le \sum_{k=1}^{n} p_k f(x_k).$$
> *(Megjegyzés: a megfordítás is igaz, hiszen már az $n = 2$ eset ekvivalens a konvexitással.)*

*Bizonyítás (teljes indukcióval $n$-re):*
- **$n = 1$:** $p_1 = 1$, $f(x_1) \le f(x_1)$ triviálisan teljesül.
- **$n = 2$ (a húrdefinícióból):** Legyenek $x_1, x_2 \in I$ és $p_1, p_2 > 0$, $p_1 + p_2 = 1$. Ha $x_1 = x_2$, egyenlőség áll. Feltehetjük szimmetria miatt, hogy $x_1 < x_2$. Ekkor $z := p_1 x_1 + p_2 x_2 \in (x_1, x_2) \subset I$, és $z - x_1 = p_2(x_2 - x_1)$. A konvexitás definíciója szerint:
  $$f(p_1 x_1 + p_2 x_2) = f(z) \le f(x_1) + \frac{f(x_2) - f(x_1)}{x_2 - x_1} \cdot p_2(x_2 - x_1) = (1 - p_2)f(x_1) + p_2 f(x_2) = p_1 f(x_1) + p_2 f(x_2).$$
- **Indukciós lépés ($n \to n + 1$, $n \ge 2$):** Tegyük fel, hogy az állítás igaz $n$ tagra, és legyenek adottak $x_1, \dots, x_{n+1} \in I$ és $p_1, \dots, p_{n+1} > 0$, $\sum_{k=1}^{n+1} p_k = 1$. Definiáljuk a következő mennyiségeket:
  $$P := p_1 + \dots + p_n = 1 - p_{n+1} > 0, \qquad y := \sum_{k=1}^{n} \frac{p_k}{P} x_k.$$
  Mivel az $r_k := \frac{p_k}{P} > 0$ súlyok összege $1$, az $y$ pont az $x_1, \dots, x_n$ súlyozott átlaga, így $\min_{1 \le k \le n} x_k \le y \le \max_{1 \le k \le n} x_k$; mivel $I$ intervallum, $y \in I$. Továbbá
  $$\sum_{k=1}^{n+1} p_k x_k = P y + p_{n+1} x_{n+1}, \qquad P + p_{n+1} = 1.$$
  Először a kéttagú ($n = 2$), majd az $n$-tagú indukciós feltevés alkalmazásával:
  $$\begin{aligned}
  f\!\left(\sum_{k=1}^{n+1} p_k x_k\right) &= f\bigl(P y + p_{n+1} x_{n+1}\bigr) \\
  &\le P f(y) + p_{n+1} f(x_{n+1}) \\
  &\le P \sum_{k=1}^{n} \frac{p_k}{P} f(x_k) + p_{n+1} f(x_{n+1}) = \sum_{k=1}^{n+1} p_k f(x_k).
  \end{aligned}$$
A teljes indukció elve alapján a Jensen-egyenlőtlenség minden $n \in \mathbb{N}$-re teljesül. $\blacksquare$

---

### b) Az $e$-hez vezető függvényhatárértékek és $\log$, $\log_a$, $e^x$, $a^x$, $x^\alpha$ deriváltjai

#### 1. A $\displaystyle\lim_{x \to \pm\infty} \left(1 + \frac{1}{x}\right)^x = e$ határérték

*Bizonyítás ($x \to +\infty$):* Az átviteli elvet alkalmazzuk. Legyen $(x_n)$ tetszőleges sorozat, amelyre $x_n \to +\infty$ (elég nagy $n$-től $x_n \ge 1$). Legyen $k_n := [x_n] \in \mathbb{N}$, ekkor $k_n \le x_n < k_n + 1$ és $k_n \to +\infty$. Mivel $t > 0$-ra $1 + \frac{1}{t} > 1$ szigorúan csökkenő, és a hatványozás pozitív kitevővel az alapban, illetve egynél nagyobb alappal a kitevőben szigorúan monoton növekedő:
$$\left(1 + \frac{1}{k_n + 1}\right)^{k_n} < \left(1 + \frac{1}{x_n}\right)^{x_n} < \left(1 + \frac{1}{k_n}\right)^{k_n + 1}.$$
Mivel $e_m = \left(1 + \frac{1}{m}\right)^m \to e$ és $k_n \to +\infty$ (egész számok), mindkét szélső sorozat $e$-hez tart:
$$\left(1 + \frac{1}{k_n + 1}\right)^{k_n} = \left(1 + \frac{1}{k_n + 1}\right)^{k_n + 1} \cdot \left(1 + \frac{1}{k_n + 1}\right)^{-1} \to e \cdot 1 = e,$$
$$\left(1 + \frac{1}{k_n}\right)^{k_n + 1} = \left(1 + \frac{1}{k_n}\right)^{k_n} \cdot \left(1 + \frac{1}{k_n}\right) \to e \cdot 1 = e.$$
A rendőrelv szerint $\left(1 + \frac{1}{x_n}\right)^{x_n} \to e$, így az átviteli elv alapján $\displaystyle\lim_{x \to +\infty}\left(1 + \frac{1}{x}\right)^x = e$.

*Bizonyítás ($x \to -\infty$):* Írjuk be az $x = -y$ ($y \to +\infty$, $y > 1$) helyettesítést:
$$\left(1 + \frac{1}{x}\right)^x = \left(1 - \frac{1}{y}\right)^{-y} = \left(\frac{y - 1}{y}\right)^{-y} = \left(\frac{y}{y - 1}\right)^y = \left(1 + \frac{1}{y - 1}\right)^{y - 1} \cdot \left(1 + \frac{1}{y - 1}\right).$$
Mivel $y - 1 \to +\infty$, az első tényező az előző eset szerint $e$-hez, a második $1$-hez tart, így a határérték $e \cdot 1 = e$.

*Következmény:* A $t = \frac{1}{x}$ helyettesítéssel ($t \to 0 + 0 \iff x \to +\infty$, $t \to 0 - 0 \iff x \to -\infty$):
$$\lim_{t \to 0} (1 + t)^{1/t} = e. \qquad \blacksquare$$

#### 2. A $\displaystyle\lim_{h \to 0} \frac{\log_a(1 + h)}{h} = \log_a e$ határérték ($a > 0$, $a \neq 1$)

*Bizonyítás:* A $h \neq 0$, $h > -1$ értékekre a logaritmus hatványazonosságával:
$$\frac{\log_a(1 + h)}{h} = \log_a\!\left((1 + h)^{1/h}\right).$$
Mivel $\lim_{h \to 0} (1 + h)^{1/h} = e > 0$, és a $\log_a$ függvény folytonos az $e$ pontban, a kompozíció határértékére vonatkozó tétel szerint:
$$\lim_{h \to 0} \frac{\log_a(1 + h)}{h} = \log_a e. \qquad \blacksquare$$

#### 3. Az elemi függvények deriváltjainak levezetése

1. **$(\log_a x)'$ és $(\log x)'$ ($x > 0$, $a > 0$, $a \neq 1$):**
   A differenciahányados átalakításával ($h \neq 0$, $x + h > 0$):
   $$\frac{\log_a(x + h) - \log_a x}{h} = \frac{\log_a\!\left(\frac{x + h}{x}\right)}{h} = \frac{1}{x} \cdot \frac{\log_a\!\left(1 + \frac{h}{x}\right)}{\frac{h}{x}}.$$
   Ha $h \to 0$, akkor $u := \frac{h}{x} \to 0$ (és $u \neq 0$), így az előző határértékből:
   $$(\log_a x)' = \frac{\log_a e}{x} = \frac{1}{x \log a}$$
   (az alapváltási képlet miatt $\log_a e = \frac{\log e}{\log a} = \frac{1}{\log a}$). Speciálisan $a = e$-re ($\log e = 1$):
   $$(\log x)' = \frac{1}{x}.$$

2. **$(a^x)'$ és $(e^x)'$ ($x \in \mathbb{R}$, $a > 0$):**
   Ha $a = 1$, $(1^x)' = 0 = 1^x \log 1$. Ha $a > 0$, $a \neq 1$, akkor $\varphi(x) = a^x$ az $f(y) = \log_a y$ szigorúan monoton, folytonos függvény inverze, és minden $y > 0$-ra $f'(y) = \frac{1}{y \log a} \neq 0$. Az **inverz függvény deriválási szabálya** szerint:
   $$(a^x)' = \varphi'(x) = \frac{1}{f'\bigl(\varphi(x)\bigr)} = \frac{1}{\dfrac{1}{a^x \log a}} = a^x \log a.$$
   Speciálisan $a = e$-re ($\log e = 1$):
   $$(e^x)' = e^x.$$

3. **$(x^\alpha)'$ ($x > 0$, $\alpha \in \mathbb{R}$):**
   Mivel $x > 0$, felírhatjuk $x^\alpha = e^{\alpha \log x}$ alakban. A **láncszabály** szerint:
   $$(x^\alpha)' = \left(e^{\alpha \log x}\right)' = e^{\alpha \log x} \cdot (\alpha \log x)' = x^\alpha \cdot \frac{\alpha}{x} = \alpha x^{\alpha - 1}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — miért éppen az $e$ a „természetes” alap?**
- Az $a^x$ és $\log_a x$ deriváltjaiban megjelenő $\log a$ (ill. $\frac{1}{\log a}$) arányossági tényező pontosan az $a = e$ választásnál válik $1$-gyé: $(e^x)' = e^x$ és $(\log x)' = \frac{1}{x}$.
- Az $x^\alpha = e^{\alpha \log x}$ átírás teszi lehetővé, hogy a hatványfüggvény deriválási szabályát racionális kitevőről **tetszőleges irracionális** (valós) kitevőre is egyetlen sorban kiterjesszük!
:::

# Minta vizsga 01 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #01 | Lefedett vizsgatételek: 1 (1. rész), 3, 14, 27, 32 (2. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** megszüntethető és ugrásos szakadás, konvexitás megsértése lefelé irányuló végponti ugrással, maximum nemlétezése, kompozíció jobb oldali határértéke ($[f(x)]$), szuprémum, $e$-hez vezető határérték, mértani sor, sorok konvergenciájának szükséges feltétele, láncszabály ($\arctan$), Fermat-tétel megfordítása, Taylor-polinom, konvexitás második deriválttal, nevezetes trigonometrikus határérték, harmonikus közép.
- **Alaptételek (2. feladat):** $\sqrt{2}$ irracionalitása, abszolút érték és (fordított) háromszög-egyenlőtlenség; valós függvények globális és lokális tulajdonságai; derivált, féloldali deriváltak, differenciálhatóság $\implies$ folytonosság és ellenpélda ($|x|$).
- **Gyakorlati feladatok (3. feladat):** $\inf A$ és $\min A$ vizsgálata gyöktelenítéssel; többváltozós egyenlőtlenség AM–GM-mel és teljes négyzetek összegével.
- **Nagytételek (4. feladat):** $H \le G \le A$ bizonyítása Cauchy-féle kétirányú indukcióval és reciprokokkal, Bernoulli-egyenlőtlenség; Rolle-, Lagrange- és Cauchy-féle középértéktételek.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : [-2, 3] \to \mathbb{R}$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **B** ($1$) | **1/f** | **C** ($3$) | **1/k** | **N** |
| **1/b** | **B** (elsőfajú / ugrás) | **1/g** | **D** ($e^6$) | **1/l** | **A** ($1 + 2x + 2x^2$) |
| **1/c** | **N** | **1/h** | **B** ($1$) | **1/m** | **B** ($[2, +\infty)$) |
| **1/d** | **D** (N.L.) | **1/i** | **N** | **1/n** | **B** ($3/5$) |
| **1/e** | **B** ($1$) | **1/j** | **$\dfrac{2}{1 + 4x^2}$** | **1/o** | **A** ($3{,}2$) |

*Részletes indoklások:*

- **1/a — B ($1$).** Az ábrán $x \to -1 - 0$ esetén a bal oldali egyenes szakasz ($y = -x$) a $(-1, 1)$ üres karikához tart, és $x \to -1 + 0$ esetén a parabola ($y = x^2$) szintén a $(-1, 1)$ ponthoz tart. Így $\lim_{x \to -1 - 0} f(x) = \lim_{x \to -1 + 0} f(x) = 1$, ezért a kétoldali határérték létezik és $\lim_{x \to -1} f(x) = 1$. Az elszigetelt $f(-1) = 2$ függvényérték nem befolyásolja a határértéket *(az $x = -1$ pontban megszüntethető szakadás van)*.

- **1/b — B (elsőfajú (ugrás) szakadás).** Az $x = 1$ pontban a két féloldali határérték egyaránt létezik és véges, de különböző:
  $$\lim_{x \to 1 - 0} f(x) = \lim_{x \to 1 - 0} x^2 = 1, \qquad \lim_{x \to 1 + 0} f(x) = 2.$$
  Mivel mindkét féloldali határérték véges és $f(1 - 0) \neq f(1 + 0)$, az $x = 1$ helyen **elsőfajú (ugrás) szakadás** van.

- **1/c — N (nem).** A $[0, 1]$ zárt intervallum végpontjaiban $f(0) = 0$ és $f(1) = 0$, így a két végpontot összekötő húr az $y = 0$ vízszintes egyenes. Ugyanakkor például az $x = \frac{1}{2} \in (0, 1)$ felezőpontban
  $$f\!\left(\frac{1}{2}\right) = \left(\frac{1}{2}\right)^2 = \frac{1}{4} > 0 = \frac{1}{2}f(0) + \frac{1}{2}f(1).$$
  A grafikon tehát a húr **fölött** halad, mert a jobb végpontban a függvény lefelé ugrik. Következésképpen $f$ **nem** konvex a $[0, 1]$ intervallumon.

- **1/d — D (N.L.).** Vizsgáljuk $f$ értékeit a $[0, 3]$ intervallumon: $f(0) = 0$, $(0, 1)$-en $0 < f(x) < 1$, $f(1) = 0$, végül $(1, 3]$-n az $(1, 2)$ üres karikától a $(3, 1)$ pontig haladó szakaszon $1 \le f(x) < 2$. Tehát minden $x \in [0, 3]$-ra $f(x) < 2$, ugyanakkor $\lim_{x \to 1 + 0} f(x) = 2$. Így $\sup_{x \in [0, 3]} f(x) = 2$, de a $2$ értéket a függvény sehol nem veszi fel a $[0, 3]$ intervallumon, ezért $\max_{x \in [0, 3]} f(x)$ **nem létezik**.

- **1/e — B ($1$).** Ha $x \in (1, 3)$, akkor a jobb oldali egyenes szakaszon $1 < f(x) < 2$ teljesül (ahogy $x \to 1 + 0$, $f(x)$ szigorúan **alulról** tart $2$-höz). Emiatt minden $x \in (1, 3)$-ra az egészrész állandóan
  $$g\bigl(f(x)\bigr) = [f(x)] = 1,$$
  tehát $\lim_{x \to 1 + 0} g(f(x)) = 1$.

- **1/f — C ($3$).** Alakítsuk át a kifejezést:
  $$\frac{3n - 1}{n + 2} = \frac{3(n + 2) - 7}{n + 2} = 3 - \frac{7}{n + 2}.$$
  Minden $n \in \mathbb{N}^+$ esetén $3 - \frac{7}{n + 2} < 3$, tehát a $3$ felső korlát. Másrészt $\lim_{n \to \infty}\left(3 - \frac{7}{n + 2}\right) = 3$, így $3$-nál kisebb felső korlát nincs. Tehát a szuprémum $3$.

- **1/g — D ($e^6$).** Ismert, hogy $\lim_{t \to +\infty}\left(1 + \frac{1}{t}\right)^t = e$. A $t = \frac{n}{2} \to +\infty$ jelöléssel:
  $$\left(1 + \frac{2}{n}\right)^{3n} = \left[\left(1 + \frac{1}{n/2}\right)^{n/2}\right]^6 \xrightarrow{n \to \infty} e^6.$$

- **1/h — B ($1$).** Ez egy konvergens mértani sor $a_0 = \frac{1}{3}$ kezdőtaggal és $q = \frac{2}{3}$ ($|q| < 1$) hányadossal:
  $$\sum_{n=0}^{\infty} \frac{2^n}{3^{n+1}} = \frac{1}{3}\sum_{n=0}^{\infty} \left(\frac{2}{3}\right)^n = \frac{1}{3}\cdot\frac{1}{1 - \frac{2}{3}} = \frac{1}{3}\cdot 3 = 1.$$

- **1/i — N (nem).** Az $a_n \to 0$ feltétel csak **szükséges**, de nem elégséges feltétele a $\sum_{n=1}^\infty a_n$ sor konvergenciájának. Klasszikus ellenpélda a harmonikus sor: $a_n = \frac{1}{n} \to 0$, mégis $\sum_{n=1}^{\infty} \frac{1}{n} = +\infty$.

- **1/j — $\dfrac{2}{1 + 4x^2}$.** A láncszabály és az $(\arctan u)' = \frac{1}{1 + u^2}$ képlet alapján:
  $$\bigl(\arctan(2x)\bigr)' = \frac{1}{1 + (2x)^2} \cdot (2x)' = \frac{2}{1 + 4x^2}.$$

- **1/k — N (nem).** A Fermat-tétel csak szükséges feltétel; az $f'(0) = 0$ feltételből önmagában nem következik lokális szélsőérték. Ellenpélda: $f(x) = x^3$, ahol $f'(0) = 0$, de $f$ szigorúan monoton növekszik $\mathbb{R}$-en, így a $0$-ban nincs szélsőértéke.

- **1/l — A ($1 + 2x + 2x^2$).** Az $f(x) = e^{2x}$ deriváltjai a $0$-ban: $f(0) = 1$, $f'(x) = 2e^{2x} \implies f'(0) = 2$, $f''(x) = 4e^{2x} \implies f''(0) = 4$. A másodfokú Maclaurin- (Taylor-) polinom:
  $$T_2(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 = 1 + 2x + \frac{4}{2}x^2 = 1 + 2x + 2x^2.$$

- **1/m — B ($[2, +\infty)$).** Számítsuk ki a deriváltakat: $f'(x) = 3x^2 - 12x$, $f''(x) = 6x - 12 = 6(x - 2)$. A kétszer differenciálható $f$ egy intervallumon pontosan akkor konvex, ha ott $f''(x) \ge 0$; mivel $6(x - 2) \ge 0 \iff x \ge 2$, a legnagyobb ilyen intervallum (és a megadott opciók közül az egyetlen, amelyen $f$ konvex) a $[2, +\infty)$.

- **1/n — B ($3/5$).** A nevezetes $\lim_{t \to 0}\frac{\sin t}{t} = 1$ határértéket a $t = 3x \to 0$ helyettesítéssel alkalmazva:
  $$\lim_{x \to 0}\frac{\sin(3x)}{5x} = \frac{3}{5}\lim_{x \to 0}\frac{\sin(3x)}{3x} = \frac{3}{5} \cdot 1 = \frac{3}{5}.$$

- **1/o — A ($3{,}2$).** A definíció szerint a $2$ és a $8$ harmonikus közepe:
  $$H = \frac{2}{\frac{1}{2} + \frac{1}{8}} = \frac{2}{\frac{5}{8}} = \frac{16}{5} = 3{,}2.$$
  *(Összevetésül: mértani közepük $G = \sqrt{16} = 4$, számtani közepük $A = 5$, valóban $H < G < A$.)*

::: elmelet
**Elméleti háttér — a beugró teszt kulcsösszefüggései:**
- *Végpontbeli ugrás és konvexitás (1/c):* Egy nyílt intervallumon konvex, a végpontban véges féloldali határértékű függvény a végpontban **felfelé** ugorhat a konvexitás megőrzésével, de **lefelé** nem — lefelé ugráskor a végponttal húzott húrok a végpont közelében a grafikon alá kerülnek.
- *Egészrész-kompozíció határértéke (1/e):* Mivel $[y]$ az egész számokban nem folytonos (jobbról folytonos, balról ugrik), a $\lim [f(x)]$ számításakor döntő, hogy $f(x)$ alulról vagy felülről közelíti-e az egész határértéket.
- *Szükséges vs. elégséges feltételek (1/i, 1/k):* $\sum a_n$ konvergens $\implies a_n \to 0$, illetve ha $f$ differenciálható az $a$ pontban és $a$ lokális szélsőértékhely, akkor $f'(a) = 0$; egyik implikáció sem fordítható meg!
:::

---

## 2. feladat

a) Bizonyítsa be, hogy $\sqrt{2}$ irracionális! Definiálja a valós szám abszolút értékét, mondja ki és bizonyítsa a háromszög-egyenlőtlenséget és a fordított háromszög-egyenlőtlenséget! *(5 pont)*

b) Definiálja a valós függvény korlátosságát, (szigorú) monotonitását, paritását és periodicitását, valamint a lokális szélsőérték fogalmát! Adjon példát korlátos, de nem monoton, és szigorúan monoton, de nem korlátos elemi függvényre! *(5 pont)*

c) Definiálja az $f'(a)$ deriváltat és a féloldali deriváltakat! Bizonyítsa be, hogy ha $f$ differenciálható az $a$ pontban, akkor folytonos is ott, és mutasson ellenpéldát arra, hogy a megfordítás nem igaz! *(5 pont)*

**Megoldás.**

### a) A $\sqrt{2}$ irracionalitása, abszolút érték és a háromszög-egyenlőtlenségek

#### 1. $\sqrt{2}$ irracionalitása

> **Tétel.** Nincs olyan racionális szám, amelynek a négyzete $2$, azaz $\sqrt{2} \notin \mathbb{Q}$.

*Bizonyítás (indirekt, párossággal):*
Tegyük fel indirekt, hogy léteznek olyan $p, q \in \mathbb{Z}$ ($q \neq 0$) egész számok, amelyekre $\sqrt{2} = \frac{p}{q}$. Feltehetjük, hogy a tört már legegyszerűbb alakban van, különösen $p$ és $q$ **nem mindketten párosak** (különben $2$-vel addig egyszerűsítjük, amíg legalább az egyik páratlan lesz).

Négyzetre emelve és $q^2$-tel beszorozva:
$$2q^2 = p^2.$$
A bal oldal páros, tehát $p^2$ páros. Mivel páratlan szám négyzete páratlan ($(2k + 1)^2 = 4k^2 + 4k + 1$), ebből következik, hogy $p$ is páros: létezik $k \in \mathbb{Z}$, amelyre $p = 2k$. Behelyettesítve:
$$2q^2 = (2k)^2 = 4k^2 \implies q^2 = 2k^2.$$
Eszerint $q^2$ is páros, amiből ugyanúgy következik, hogy $q$ is páros. Ez ellentmond annak, hogy $p$ és $q$ nem mindketten párosak. Tehát $\sqrt{2} \notin \mathbb{Q}$. $\blacksquare$

#### 2. Abszolút érték és háromszög-egyenlőtlenségek

> **Definíció (abszolút érték).** Egy $x \in \mathbb{R}$ valós szám abszolút értéke:
> $$|x| = \begin{cases} x, & \text{ha } x \ge 0, \\ -x, & \text{ha } x < 0. \end{cases}$$

A definícióból közvetlenül adódik, hogy minden $x \in \mathbb{R}$-re $-|x| \le x \le |x|$, valamint minden $r \ge 0$-ra $|x| \le r \iff -r \le x \le r$.

> **Tétel (háromszög-egyenlőtlenség).** Minden $a, b \in \mathbb{R}$ esetén
> $$|a + b| \le |a| + |b|.$$

*Bizonyítás:*
A $-|x| \le x \le |x|$ tulajdonságot $a$-ra és $b$-re felírva:
$$-|a| \le a \le |a| \qquad \text{és} \qquad -|b| \le b \le |b|.$$
A két kettős egyenlőtlenséget összeadva:
$$-\bigl(|a| + |b|\bigr) \le a + b \le |a| + |b|.$$
Az $|x| \le r \iff -r \le x \le r$ ekvivalencia alapján ($x = a + b$, $r = |a| + |b| \ge 0$) ez pontosan azt jelenti, hogy $|a + b| \le |a| + |b|$. $\blacksquare$

> **Következmény (fordított háromszög-egyenlőtlenség).** Minden $a, b \in \mathbb{R}$ esetén
> $$\bigl|\,|a| - |b|\,\bigr| \le |a - b|.$$

*Bizonyítás:*
Írjuk $a$-t $a = (a - b) + b$ alakba, és alkalmazzuk a háromszög-egyenlőtlenséget:
$$|a| = |(a - b) + b| \le |a - b| + |b| \implies |a| - |b| \le |a - b|.$$
Az $a$ és $b$ szerepét felcserélve ugyanígy:
$$|b| = |(b - a) + a| \le |b - a| + |a| \implies |b| - |a| \le |b - a| = |a - b| \implies -|a - b| \le |a| - |b|.$$
A két egyenlőtlenség együtt $-|a - b| \le |a| - |b| \le |a - b|$, vagyis $\bigl||a| - |b|\bigr| \le |a - b|$. $\blacksquare$

---

### b) Valós függvények globális és lokális tulajdonságai

Legyen $f : D(f) \to \mathbb{R}$ egyváltozós valós függvény ($D(f) \subset \mathbb{R}$), és $A \subset D(f)$.

1. **Korlátosság:** Az $f$ függvény **alulról korlátos**, **felülről korlátos**, illetve **korlátos** az $A$ halmazon, ha az $f(A) = \{f(x) : x \in A\}$ képhalmaz alulról korlátos, felülről korlátos, illetve korlátos; vagyis $f$ korlátos $A$-n, ha létezik $K \in \mathbb{R}$, hogy minden $x \in A$-ra $|f(x)| \le K$.
2. **Monotonitás:** Az $f$ függvény az $A$ halmazon:
   - **monoton növekedő**, ha minden $x_1, x_2 \in A$, $x_1 < x_2$ esetén $f(x_1) \le f(x_2)$;
   - **szigorúan monoton növekedő**, ha $x_1 < x_2$ esetén $f(x_1) < f(x_2)$;
   - **monoton csökkenő**, ha $x_1 < x_2$ esetén $f(x_1) \ge f(x_2)$;
   - **szigorúan monoton csökkenő**, ha $x_1 < x_2$ esetén $f(x_1) > f(x_2)$.
3. **Paritás:** Ha $D(f)$ szimmetrikus a $0$-ra ($x \in D(f) \iff -x \in D(f)$), akkor $f$:
   - **páros**, ha minden $x \in D(f)$-re $f(-x) = f(x)$;
   - **páratlan**, ha minden $x \in D(f)$-re $f(-x) = -f(x)$.
4. **Periodicitás:** Az $f$ függvény **periodikus** a $p \neq 0$ periódussal, ha minden $x \in \mathbb{R}$-re $x \in D(f) \iff x + p \in D(f)$, és minden $x \in D(f)$-re $f(x + p) = f(x)$.
5. **Lokális szélsőérték:** Az $a \in D(f)$ pont az $f$ **lokális maximumhelye**, ha létezik olyan $\delta > 0$, hogy $B(a, \delta) = (a - \delta, a + \delta) \subset D(f)$, és minden $x \in B(a, \delta)$-ra $f(x) \le f(a)$. Hasonlóan, $a$ **lokális minimumhely**, ha $B(a, \delta) \subset D(f)$ és minden $x \in B(a, \delta)$-ra $f(x) \ge f(a)$. *(Ha $x \neq a$-ra szigorú egyenlőtlenség áll, akkor szigorú lokális maximum-, ill. minimumhelyről beszélünk.)*

**Példák elemi függvényekre ($\mathbb{R}$-en):**
- *Korlátos, de nem monoton:* $f(x) = \sin x$ (hiszen $|\sin x| \le 1$ minden $x \in \mathbb{R}$-re, de $\sin 0 = 0 < \sin\frac{\pi}{2} = 1 > \sin \pi = 0$, így nem monoton). *(Másik példa: $f(x) = \frac{1}{1 + x^2}$.)*
- *Szigorúan monoton, de nem korlátos:* $g(x) = x$ (vagy $g(x) = x^3$, ill. $g(x) = e^x$): ha $x_1 < x_2$, akkor $g(x_1) < g(x_2)$, de értékkészlete felülről — $x$ és $x^3$ esetén alulról is — nem korlátos.

---

### c) A derivált, féloldali deriváltak, és a differenciálhatóság–folytonosság kapcsolat

> **Definíció (derivált).** Az $f$ függvény **differenciálható** az $a \in \mathbb{R}$ pontban, ha $f$ értelmezve van $a$ egy környezetében, és létezik a
> $$f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$
> **véges** határérték. Az $f'(a) \in \mathbb{R}$ számot $f$ $a$-beli **deriváltjának** nevezzük.
>
> **Definíció (féloldali deriváltak).** Az $f$ **jobbról differenciálható** $a$-ban, ha értelmezve van egy $[a, a + \delta)$ intervallumon ($\delta > 0$), és létezik a véges
> $$f'_+(a) = \lim_{x \to a + 0} \frac{f(x) - f(a)}{x - a}$$
> határérték (**jobb oldali derivált**). Hasonlóan, $f$ **balról differenciálható** $a$-ban, ha értelmezve van egy $(a - \delta, a]$ intervallumon, és létezik a véges
> $$f'_-(a) = \lim_{x \to a - 0} \frac{f(x) - f(a)}{x - a}$$
> **bal oldali derivált**. *(A kétoldali $f'(a)$ pontosan akkor létezik, ha $f'_-(a)$ és $f'_+(a)$ is létezik és egyenlő.)*

> **Tétel.** Ha $f$ differenciálható az $a$ pontban, akkor $f$ folytonos az $a$ pontban.

*Bizonyítás:*
Mivel $f$ differenciálható $a$-ban, értelmezve van $a$ egy $B(a, \delta)$ környezetében, és $\lim_{x \to a}\frac{f(x) - f(a)}{x - a} = f'(a) \in \mathbb{R}$. Tetszőleges $x \in \dot{B}(a, \delta)$ esetén írjuk fel a következő azonosságot:
$$f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \cdot (x - a).$$
Mindkét tényezőnek van véges határértéke $x \to a$ esetén (rendre $f'(a)$ és $0$), így a határértékek szorzási szabálya alapján:
$$\lim_{x \to a} \bigl(f(x) - f(a)\bigr) = \lim_{x \to a}\frac{f(x) - f(a)}{x - a} \cdot \lim_{x \to a}(x - a) = f'(a) \cdot 0 = 0.$$
Ebből $\lim_{x \to a} f(x) = f(a)$, vagyis $f$ folytonos az $a$ pontban. $\blacksquare$

**Ellenpélda a megfordításra (folytonos $\not\Rightarrow$ differenciálható):**
Legyen $f(x) = |x|$ ($x \in \mathbb{R}$) az $a = 0$ pontban.
- *Folytonos a $0$-ban:* $\lim_{x \to 0} |x| = 0 = |0|$ (adott $\varepsilon > 0$-hoz $\delta = \varepsilon$ jó).
- *Nem differenciálható a $0$-ban:* $x \neq 0$ esetén a differenciahányados $\frac{|x| - |0|}{x - 0} = \frac{|x|}{x} = \operatorname{sgn}(x)$, így a féloldali deriváltak:
  $$f'_+(0) = \lim_{x \to 0 + 0} \frac{x}{x} = 1, \qquad f'_-(0) = \lim_{x \to 0 - 0} \frac{-x}{x} = -1.$$
  Mivel $f'_+(0) \neq f'_-(0)$, a kétoldali határérték nem létezik, tehát $f(x) = |x|$ nem differenciálható a $0$-ban. *(Egy másik típusú ellenpélda $g(x) = \sqrt[3]{x}$ a $0$-ban, ahol a differenciahányados határértéke $+\infty$, nem véges.)*

---

## 3. feladat

a) Legyen $A = \left\{\sqrt{n^2 + \sqrt[3]{n}} - n : n \in \mathbb{N}^+\right\}$. Igazolja, hogy $A$ alulról korlátos, határozza meg $\inf A$-t, és döntse el, hogy létezik-e $\min A$! *(5 pont)*

b) Igazolja, hogy minden $a, b, c \ge 0$ valós számra teljesül a
$$4abc \le a^2 + 2ab + b^2 c^4$$
egyenlőtlenség! *(5 pont)*

**Megoldás.**

### a) $\inf A$ és $\min A$ vizsgálata

**Eredmény: $A$ alulról korlátos, $\mathbf{\inf A = 0}$, és $\mathbf{\min A}$ nem létezik.**

*Levezetés:*
Jelölje $x_n = \sqrt{n^2 + \sqrt[3]{n}} - n$ minden $n \in \mathbb{N}^+$ esetén.

1. **Alulról korlátosság:**
   Mivel $n \ge 1$, ezért $\sqrt[3]{n} > 0$, amiből a négyzetgyökfüggvény szigorú monotonitása miatt:
   $$n^2 + \sqrt[3]{n} > n^2 \implies \sqrt{n^2 + \sqrt[3]{n}} > \sqrt{n^2} = n \implies x_n = \sqrt{n^2 + \sqrt[3]{n}} - n > 0.$$
   Az $A$ halmaz minden eleme szigorúan pozitív, tehát a $0$ alsó korlátja $A$-nak, így **$A$ alulról korlátos**.

2. **Az infimum meghatározása:**
   Bővítsük az $x_n$ kifejezést a konjugálttal (gyöktelenítés):
   $$x_n = \frac{\left(\sqrt{n^2 + \sqrt[3]{n}} - n\right)\left(\sqrt{n^2 + \sqrt[3]{n}} + n\right)}{\sqrt{n^2 + \sqrt[3]{n}} + n} = \frac{n^2 + \sqrt[3]{n} - n^2}{\sqrt{n^2 + \sqrt[3]{n}} + n} = \frac{n^{1/3}}{\sqrt{n^2 + n^{1/3}} + n}.$$
   Becsüljük a nevezőt alulról a $\sqrt{n^2 + n^{1/3}} > n$ egyenlőtlenséggel:
   $$0 < x_n = \frac{n^{1/3}}{\sqrt{n^2 + n^{1/3}} + n} < \frac{n^{1/3}}{n + n} = \frac{1}{2n^{2/3}}.$$
   Mivel $n \to \infty$ esetén $\frac{1}{2n^{2/3}} \to 0$, a rendőrelv szerint $\lim_{n \to \infty} x_n = 0$.

   Ellenőrizzük az infimum $\varepsilon$-os jellemzését $m = 0$-ra:
   - $0$ alsó korlátja $A$-nak ($x_n > 0$ minden $n \in \mathbb{N}^+$-ra);
   - tetszőleges $\varepsilon > 0$-hoz az $x_n \to 0$ határérték miatt létezik olyan $n \in \mathbb{N}^+$, amelyre $x_n < 0 + \varepsilon = \varepsilon$.

   Következésképpen $\mathbf{\inf A = 0}$.

3. **A minimum létezése:**
   Ha $\min A$ létezne, akkor szükségképpen $\min A = \inf A = 0$ és $0 \in A$ teljesülne. Az 1. pont szerint azonban minden $n \in \mathbb{N}^+$-ra $x_n > 0$, így $0 \notin A$. Ezért **$\min A$ nem létezik**. $\blacksquare$

---

### b) A $4abc \le a^2 + 2ab + b^2 c^4$ egyenlőtlenség igazolása

*1. bizonyítás (a számtani–mértani közép egyenlőtlenséggel):*

1. **Határeset ($a = 0$, $b = 0$ vagy $c = 0$):**
   Ha a három változó bármelyike $0$, akkor a bal oldal $4abc = 0$, míg a jobb oldal nemnegatív számok összegeként $a^2 + 2ab + b^2 c^4 \ge 0$, tehát az egyenlőtlenség nyilvánvalóan fennáll.

2. **Pozitív eset ($a, b, c > 0$):**
   Csoportosítsuk a jobb oldal tagjait:
   $$a^2 + 2ab + b^2 c^4 = \left(a^2 + b^2 c^4\right) + 2ab.$$
   Alkalmazzuk a kéttagú számtani–mértani egyenlőtlenséget ($x + y \ge 2\sqrt{xy}$) az $x = a^2 > 0$ és $y = b^2 c^4 > 0$ számokra:
   $$a^2 + b^2 c^4 \ge 2\sqrt{a^2 \cdot b^2 c^4} = 2abc^2.$$
   Ezt behelyettesítve:
   $$a^2 + 2ab + b^2 c^4 \ge 2abc^2 + 2ab = 2ab\left(c^2 + 1\right).$$
   Másrészt $(c - 1)^2 \ge 0 \implies c^2 + 1 \ge 2c$ (ami szintén AM–GM a $c^2$ és $1$ számokra). Mivel $2ab > 0$, ezzel szorozva az egyenlőtlenség iránya megmarad:
   $$2ab\left(c^2 + 1\right) \ge 2ab \cdot 2c = 4abc.$$
   A két becslést összekapcsolva minden $a, b, c > 0$-ra megkaptuk, hogy $4abc \le a^2 + 2ab + b^2 c^4$. $\blacksquare$

*2. bizonyítás (teljes négyzetek összegével — egyetlen sorban):*
Minden $a, b, c \ge 0$ valós számra:
$$\left(a^2 + 2ab + b^2 c^4\right) - 4abc = \left(a^2 - 2abc^2 + b^2 c^4\right) + \left(2abc^2 - 4abc + 2ab\right) = \left(a - bc^2\right)^2 + 2ab(c - 1)^2 \ge 0,$$
hiszen $(a - bc^2)^2 \ge 0$, $(c - 1)^2 \ge 0$ és $2ab \ge 0$. *(Innen az egyenlőség esetei is azonnal láthatók: $a = b$ és $c = 1$, illetve $a = 0$ és $bc = 0$.)* $\blacksquare$

::: elmelet
**Elméleti háttér — gyöktelenítés és kétlépcsős AM–GM:**
- Az $\inf H$ és $\min H$ közötti különbség klasszikus vizsgakérdés: $\min H$ pontosan akkor létezik, ha $\inf H$ létezik és $\inf H \in H$.
- Többváltozós egyenlőtlenségeknél érdemes a változók fokszámait az AM–GM egyenlőtlenséggel párosítani ($a^2$ és $b^2 c^4$ mértani közepe pontosan $abc^2$, amely közös $2ab$ tényezőt emeltet ki a $2ab$ taggal).
:::

---

## 4. feladat

a) Mondja ki a számtani, mértani és harmonikus közép közötti egyenlőtlenségeket ($H \le G \le A$), bizonyítsa a számtani–mértani egyenlőtlenséget (és vezesse le belőle a harmonikus–mértanit), továbbá mondja ki és bizonyítsa a Bernoulli-egyenlőtlenséget! *(10 pont)*

b) Mondja ki és bizonyítsa a Rolle-, a Lagrange- és a Cauchy-féle középértéktételt! *(10 pont)*

**Megoldás.**

### a) A közepek közötti egyenlőtlenségek és a Bernoulli-egyenlőtlenség

#### 1. A harmonikus, mértani és számtani közép közötti egyenlőtlenségek

> **Tétel ($H \le G \le A$).** Legyenek $a_1, a_2, \dots, a_n > 0$ pozitív valós számok ($n \in \mathbb{N}^+$). Ekkor a harmonikus, mértani és számtani közepükre teljesül:
> $$\underbrace{\frac{n}{\frac{1}{a_1} + \frac{1}{a_2} + \dots + \frac{1}{a_n}}}_{H} \le \underbrace{\sqrt[n]{a_1 a_2 \cdots a_n}}_{G} \le \underbrace{\frac{a_1 + a_2 + \dots + a_n}{n}}_{A},$$
> és bármelyik egyenlőtlenségben pontosan akkor áll egyenlőség, ha $a_1 = a_2 = \dots = a_n$.

*A számtani–mértani egyenlőtlenség ($G \le A$) bizonyítása (Cauchy-féle előre–hátra indukcióval):*

Jelölje $P_n$ azt az állítást, hogy bármely $n$ darab pozitív valós számra $\sqrt[n]{a_1 \cdots a_n} \le \frac{a_1 + \dots + a_n}{n}$, és egyenlőség pontosan akkor áll fenn, ha a számok mind egyenlők. ($P_1$ triviális.)

- **I. lépés ($P_2$ igaz):** Legyen $a, b > 0$. Mivel mindkét oldal pozitív:
  $$\sqrt{ab} \le \frac{a + b}{2} \iff 4ab \le (a + b)^2 \iff 0 \le a^2 - 2ab + b^2 = (a - b)^2,$$
  ami mindig igaz, és egyenlőség pontosan akkor áll, ha $(a - b)^2 = 0 \iff a = b$.

- **II. lépés (előrelépés: $P_m \implies P_{2m}$):** Tegyük fel, hogy $P_m$ igaz, és legyenek $a_1, \dots, a_{2m} > 0$. Osszuk őket két $m$-tagú csoportra, és jelölje
  $$\alpha = \sqrt[m]{a_1 \cdots a_m}, \qquad \beta = \sqrt[m]{a_{m+1} \cdots a_{2m}}.$$
  Az indukciós feltevés szerint $\alpha \le \frac{a_1 + \dots + a_m}{m}$ és $\beta \le \frac{a_{m+1} + \dots + a_{2m}}{m}$. Mivel $\sqrt[2m]{a_1 \cdots a_{2m}} = \sqrt{\alpha\beta}$, az I. lépést és az indukciós feltevést alkalmazva:
  $$\sqrt[2m]{a_1 \cdots a_{2m}} = \sqrt{\alpha\beta} \le \frac{\alpha + \beta}{2} \le \frac{1}{2}\left(\frac{a_1 + \dots + a_m}{m} + \frac{a_{m+1} + \dots + a_{2m}}{m}\right) = \frac{a_1 + \dots + a_{2m}}{2m}.$$
  Egyenlőség pontosan akkor áll, ha $\alpha = \beta$ és mindkét csoportban minden szám egyenlő (tehát minden szám $\alpha = \beta$, azaz $a_1 = \dots = a_{2m}$).
  Az I. és II. lépésből teljes indukcióval következik, hogy $P_{2^k}$ minden $k \in \mathbb{N}^+$-ra igaz.

- **III. lépés (visszalépés: ha $P_n$ igaz és $1 \le l < n$, akkor $P_l$ is igaz):** Legyenek $a_1, \dots, a_l > 0$, és jelölje $s = \frac{a_1 + \dots + a_l}{l} > 0$ a számtani közepüket. Egészítsük ki a számokat $n - l$ darab $s$-sel, és alkalmazzuk $P_n$-et az $a_1, \dots, a_l, \underbrace{s, \dots, s}_{n - l}$ számokra! A kiegészített sorozat számtani közepe
  $$\frac{a_1 + \dots + a_l + (n - l)s}{n} = \frac{ls + (n - l)s}{n} = s,$$
  így $P_n$ szerint:
  $$\sqrt[n]{a_1 \cdots a_l \cdot s^{n-l}} \le s.$$
  Mindkét oldalt $n$-edik hatványra emelve $a_1 \cdots a_l \cdot s^{n-l} \le s^n$, majd $s^{n-l} > 0$-val osztva $a_1 \cdots a_l \le s^l$, végül $l$-edik gyököt vonva:
  $$\sqrt[l]{a_1 \cdots a_l} \le s = \frac{a_1 + \dots + a_l}{l}.$$
  Egyenlőség pontosan akkor áll, ha $P_n$-ben egyenlőség állt, vagyis $a_1 = \dots = a_l = s$.

  Mivel minden $l \in \mathbb{N}^+$-hoz létezik $2^k > l$ kettőhatvány (pl. $k = l$, hiszen $2^l > l$), a II. és III. lépésből $P_l$ minden $l \in \mathbb{N}^+$-ra igaz. $\blacksquare$

*A harmonikus–mértani egyenlőtlenség ($H \le G$) levezetése:*
Alkalmazzuk a már bizonyított $G \le A$ egyenlőtlenséget a pozitív $\frac{1}{a_1}, \frac{1}{a_2}, \dots, \frac{1}{a_n}$ reciprokokra:
$$\sqrt[n]{\frac{1}{a_1} \cdot \frac{1}{a_2} \cdots \frac{1}{a_n}} \le \frac{\frac{1}{a_1} + \frac{1}{a_2} + \dots + \frac{1}{a_n}}{n},$$
azaz
$$\frac{1}{\sqrt[n]{a_1 a_2 \cdots a_n}} \le \frac{\frac{1}{a_1} + \dots + \frac{1}{a_n}}{n}.$$
Mindkét oldal pozitív, így reciprokot véve az egyenlőtlenség iránya megfordul:
$$\frac{n}{\frac{1}{a_1} + \dots + \frac{1}{a_n}} \le \sqrt[n]{a_1 a_2 \cdots a_n},$$
és egyenlőség pontosan akkor áll fenn, ha $\frac{1}{a_1} = \dots = \frac{1}{a_n} \iff a_1 = \dots = a_n$. $\blacksquare$

---

#### 2. A Bernoulli-egyenlőtlenség

> **Tétel (Bernoulli-egyenlőtlenség).** Ha $x \ge -1$ valós szám, akkor minden $n \in \mathbb{N}^+$ esetén (továbbá $x > -1$ esetén $n = 0$-ra is, ill. a $0^0 := 1$ megállapodással $x = -1$, $n = 0$-ra is)
> $$(1 + x)^n \ge 1 + nx.$$

*Bizonyítás (teljes indukcióval $n \in \mathbb{N}^+$-ra; $n = 0$, $x > -1$ esetén $(1 + x)^0 = 1 = 1 + 0 \cdot x$ közvetlenül teljesül):*
- **Kezdőlépés ($n = 1$):** $(1 + x)^1 = 1 + x = 1 + 1 \cdot x$, egyenlőséggel teljesül.
- **Indukciós feltevés:** Tegyük fel, hogy valamely $n \in \mathbb{N}^+$ esetén $(1 + x)^n \ge 1 + nx$.
- **Indukciós lépés ($n \to n + 1$):** Mivel $x \ge -1$, ezért $1 + x \ge 0$. Az indukciós feltevés mindkét oldalát a nemnegatív $(1 + x)$-szel szorozva az egyenlőtlenség iránya megmarad:
  $$(1 + x)^{n+1} = (1 + x)(1 + x)^n \ge (1 + x)(1 + nx) = 1 + nx + x + nx^2 = 1 + (n + 1)x + nx^2 \ge 1 + (n + 1)x,$$
  hiszen $nx^2 \ge 0$. A teljes indukció elve alapján az egyenlőtlenség minden $n \in \mathbb{N}^+$-ra igaz. $\blacksquare$

---

### b) A Rolle-, a Lagrange- és a Cauchy-féle középértéktétel

Mindhárom tételben legyen $a < b$ két valós szám. *(A bizonyításban felhasználjuk a Weierstrass-tételt és a Fermat-tételt: korlátos zárt intervallumon folytonos függvény felveszi a maximumát és minimumát, belső lokális szélsőértékhelyen pedig a differenciálható függvény deriváltja $0$.)*

#### 1. A Rolle-tétel

> **Tétel (Rolle-tétel).** Ha $f \in C[a, b]$, $f$ differenciálható az $(a, b)$ nyílt intervallumon, és $f(a) = f(b)$, akkor létezik olyan $c \in (a, b)$, amelyre
> $$f'(c) = 0.$$

*Bizonyítás:*
Ha $f$ állandó az $[a, b]$-n, akkor minden $c \in (a, b)$-re $f'(c) = 0$, az állítás triviális.

Ha $f$ nem állandó, akkor van olyan $x_0 \in (a, b)$, amelyre $f(x_0) \neq f(a)$.
- Ha $f(x_0) > f(a)$: mivel $f \in C[a, b]$, a **Weierstrass-tétel** szerint $f$ felveszi a maximumát valamely $c \in [a, b]$ pontban. Mivel $f(c) \ge f(x_0) > f(a) = f(b)$, a $c$ nem lehet sem $a$, sem $b$, tehát $c \in (a, b)$ **belső** maximumhely (így lokális maximumhely is). Mivel $f$ differenciálható $c$-ben, a **Fermat-tétel** szerint $f'(c) = 0$.
- Ha $f(x_0) < f(a)$: ugyanezzel a gondolatmenettel $f$ minimumhelye $c \in (a, b)$ belső pont, így ott $f'(c) = 0$. $\blacksquare$

#### 2. A Lagrange-féle középértéktétel

> **Tétel (Lagrange-féle középértéktétel).** Ha $f \in C[a, b]$ és $f$ differenciálható az $(a, b)$ nyílt intervallumon, akkor létezik olyan $c \in (a, b)$, amelyre
> $$f'(c) = \frac{f(b) - f(a)}{b - a}.$$

*Bizonyítás:*
Vezessük be a következő segédfüggvényt az $[a, b]$ intervallumon (ez $f$ és a két végpontot összekötő húr különbsége egy konstans erejéig):
$$g(x) = f(x) - \frac{f(b) - f(a)}{b - a}(x - a) \qquad (x \in [a, b]).$$
Ellenőrizzük a Rolle-tétel feltételeit $g$-re:
1. $g \in C[a, b]$ (folytonos függvények különbsége);
2. $g$ differenciálható az $(a, b)$ nyílt intervallumon, és $g'(x) = f'(x) - \frac{f(b) - f(a)}{b - a}$;
3. $g(a) = f(a) - 0 = f(a)$ és $g(b) = f(b) - \frac{f(b) - f(a)}{b - a}(b - a) = f(a)$, tehát $g(a) = g(b)$.

A Rolle-tétel szerint létezik $c \in (a, b)$, amelyre $g'(c) = 0$, vagyis
$$f'(c) - \frac{f(b) - f(a)}{b - a} = 0 \implies f'(c) = \frac{f(b) - f(a)}{b - a}. \qquad \blacksquare$$

#### 3. A Cauchy-féle középértéktétel

> **Tétel (Cauchy-féle középértéktétel).** Ha $f, g \in C[a, b]$, mindkettő differenciálható az $(a, b)$ nyílt intervallumon, és minden $x \in (a, b)$-re $g'(x) \neq 0$, akkor $g(b) \neq g(a)$, és létezik olyan $c \in (a, b)$, amelyre
> $$\frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}.$$

*Bizonyítás:*
1. Először belátjuk, hogy $g(b) \neq g(a)$: ha ugyanis $g(a) = g(b)$ teljesülne, akkor a Rolle-tétel szerint létezne $c_0 \in (a, b)$, amelyre $g'(c_0) = 0$, ami ellentmond a feltételnek.
2. Tekintsük most a következő segédfüggvényt:
   $$h(x) = f(x) - \frac{f(b) - f(a)}{g(b) - g(a)}\bigl(g(x) - g(a)\bigr) \qquad (x \in [a, b]).$$
   Ekkor $h \in C[a, b]$, $h$ differenciálható $(a, b)$-n, továbbá
   $$h(a) = f(a) - 0 = f(a), \qquad h(b) = f(b) - \frac{f(b) - f(a)}{g(b) - g(a)}\bigl(g(b) - g(a)\bigr) = f(a),$$
   tehát $h(a) = h(b)$.
3. A Rolle-tétel alapján létezik $c \in (a, b)$, amelyre $h'(c) = 0$, azaz
   $$f'(c) - \frac{f(b) - f(a)}{g(b) - g(a)}\,g'(c) = 0.$$
   Mivel $g'(c) \neq 0$, eloszthatunk vele, amiből
   $$\frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — a középértéktételek hierarchiája:**
- A három tétel egymás általánosítása: a Cauchy-tétel $g(x) = x$ speciális esete a Lagrange-tétel, annak $f(a) = f(b)$ speciális esete a Rolle-tétel — a bizonyítás viszont fordított irányban, a Rolle-tételből építi fel a másik kettőt alkalmas segédfüggvénnyel.
- Fontos hibaforrás: a Cauchy-tétel **nem** bizonyítható úgy, hogy a Lagrange-tételt külön alkalmazzuk $f$-re és $g$-re, mert az két különböző közbülső $c_1, c_2$ pontot adna.
:::

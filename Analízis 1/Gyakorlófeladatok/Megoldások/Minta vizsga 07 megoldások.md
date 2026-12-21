# Minta vizsga 07 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #07 | Lefedett vizsgatételek: 7 (2. rész), 12, 25, 31 (1. rész), 32 (1. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** egyoldali határérték, szigorú monotonitás ugrási szakadásokkal, invertálhatóság, értékkészlet intervallumok uniójaként, szuprémum, konvergens sorozat szomszédos tagjainak különbsége, $\liminf$, mértani sor, exponenciális határérték, tangens láncszabályos deriválása, lokális szélsőérték és differenciálhatóság kapcsolata, $\frac{1 - \cos(2x)}{x^2}$ határérték, részsorozatok közös határértéke (korlátosság szerepe), $\operatorname{sh} x$ Taylor-sora.
- **Tágabb értelemben vett határérték, mértani sorozat és átrendezés:** $a_n \to \pm\infty$ definíciója, $q^n$ teljes esetszétválasztása Bernoulli-egyenlőtlenséggel, konvergens sorozat bijektív átrendezésének invarianciája.
- **Exponenciális és hatványfüggvények, lokális monotonitás és Fermat-tétel:** $a^x$ és $x^\alpha$ tulajdonságai és grafikonjai; (szigorú) lokális növekedés/csökkenés definíciója, Fermat-tétel és az $f'(a) > 0$ elégséges feltétel.
- **Szakadási helyek és folytonos függvények zérushelye:** megszüntethető és elsőfajú (ugrási) szakadások, $x[1/x]$ vizsgálata; zérushely létezése korlátos zárt intervallumon Weierstrass- és Bolzano–Weierstrass-tétellel.
- **Limesz szuperior/inferior és trigonometrikus/arkusz deriváltak:** $\limsup$ és $\liminf$ létezése, kapcsolata a határértékkel és a sűrűsödési értékekkel; $\lim_{x \to 0}\frac{\sin x}{x} = 1$ igazolása, $\sin, \cos, \operatorname{tg}, \arcsin, \operatorname{arctg}$ deriváltjainak levezetése.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott, a $[-2, 3]$ intervallumon értelmezett $f$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **B** ($2$) | **1/f** | **B** ($1$) | **1/k** | **$\dfrac{3}{\cos^2(3x)}$** |
| **1/b** | **I** | **1/g** | **I** | **1/l** | **N** |
| **1/c** | **I** | **1/h** | **B** ($2$) | **1/m** | **D** ($2$) |
| **1/d** | **B** (elsőfajú / ugrás) | **1/i** | **B** ($1$) | **1/n** | **N** |
| **1/e** | **C** ($[-1, 0) \cup [1, 2) \cup [3, 4]$) | **1/j** | **A** ($0$) | **1/o** | **B** ($\dfrac{1}{120}$) |

*Részletes indoklások:*

- **1/a — B ($2$).** Az $x = 1$ ponthoz balról közeledve ($x \to 1 - 0$) a $[0, 1)$ intervallumon haladó ív az $(1, 2)$ üres karikába fut be. Az $f(1) = 3$ érték és az $x > 1$ ág nem befolyásolja a bal oldali határértéket, így $\lim_{x \to 1 - 0} f(x) = 2$.

- **1/b — I (igen).** A $[-2, 0)$, $[0, 1)$ és $[1, 3]$ részintervallumok mindegyikén a függvény szigorúan nő: $[-2, 0)$-n $-1$-től $0$-ig (nyitva), $[0, 1)$-en $1$-től $2$-ig (nyitva), $[1, 3]$-on $3$-tól $4$-ig. Mivel a két szakadási helyen a függvényérték szigorúan **felfelé** ugrik ($0 < f(0) = 1$, illetve $2 < f(1) = 3$), bármely $-2 \le x_1 < x_2 \le 3$ esetén $f(x_1) < f(x_2)$, tehát $f$ szigorúan monoton növekedő a teljes $[-2, 3]$ intervallumon.

- **1/c — I (igen).** Mivel $f$ szigorúan monoton növekedő a $[-2, 3]$ intervallumon, szükségképpen injektív ($x_1 \neq x_2 \implies f(x_1) \neq f(x_2)$), tehát invertálható (az $R(f)$ értékkészletéről $[-2, 3]$-ra értelmezett $f^{-1}$ inverz létezik). *(Az invertálhatósághoz nem szükséges a folytonosság!)*

- **1/d — B (elsőfajú / ugrás).** Az $x = 0$ pontban mindkét féloldali határérték létezik és véges:
  $$f(0 - 0) = 0, \qquad f(0 + 0) = 1 = f(0).$$
  Mivel $f(0 - 0) \neq f(0 + 0)$, a $0$ pontban **elsőfajú szakadás (ugrás)** van ($1$ nagyságú ugrással).

- **1/e — C ($[-1, 0) \cup [1, 2) \cup [3, 4]$).** Az egyes folytonos ágak képei rendre:
  - $f([-2, 0)) = [-1, 0)$ (a $(-2, -1)$ teli pont, a $(0, 0)$ üres karika),
  - $f([0, 1)) = [1, 2)$ (a $(0, 1)$ teli pont, az $(1, 2)$ üres karika),
  - $f([1, 3]) = [3, 4]$ (mindkét végpont teli).
  Ezek egyesítése pontosan $[-1, 0) \cup [1, 2) \cup [3, 4]$. *(Ez jól szemlélteti, hogy nem folytonos függvény értékkészlete egy intervallumon nem feltétlenül intervallum.)*

- **1/f — B ($1$).** Minden $n \in \mathbb{N}$ esetén $1 - \frac{1}{n} < 1$, tehát $1$ felső korlátja a halmaznak. Másrészt $\lim_{n \to \infty}\left(1 - \frac{1}{n}\right) = 1$, így $1$-nél kisebb felső korlát nem létezik. Tehát $\sup\left\{1 - \frac{1}{n} : n \in \mathbb{N}\right\} = 1$ *(a maximum nem létezik, de a szuprémum igen)*.

- **1/g — I (igen).** Ha $a_n \to a \in \mathbb{R}$, akkor a $b_n = a_{n+1}$ eltolt (rész)sorozat is $a$-hoz tart, így a határérték különbségszabálya szerint $a_{n+1} - a_n \to a - a = 0$. *(A megfordítás viszont hamis, pl. $a_n = \sqrt{n}$.)*

- **1/h — B ($2$).** Vizsgáljuk külön a páros és páratlan indexű részsorozatot:
  - páros $n = 2k$ esetén: $a_{2k} = \frac{3(2k) + 2k}{2k + 2} = \frac{8k}{2k + 2} \to 4$;
  - páratlan $n = 2k - 1$ esetén: $a_{2k-1} = \frac{3(2k - 1) - (2k - 1)}{2k + 1} = \frac{4k - 2}{2k + 1} \to 2$.
  Mivel e két részsorozat lefedi az összes indexet, a sorozat sűrűsödési értékei pontosan $\{2, 4\}$, így a legkisebb sűrűsödési érték: $\liminf a_n = 2$.

- **1/i — B ($1$).** Ez egy $n = 1$-től induló mértani sor, amelynek első tagja $a_1 = \frac{3}{4}$, hányadosa pedig $q = \frac{1}{4}$ ($|q| < 1$). A mértani sor összegképlete szerint:
  $$\sum_{n=1}^{\infty} \frac{3}{4^n} = \frac{a_1}{1 - q} = \frac{\frac{3}{4}}{1 - \frac{1}{4}} = \frac{\frac{3}{4}}{\frac{3}{4}} = 1.$$

- **1/j — A ($0$).** Mivel az alap $a = \frac{1}{2}$ kielégíti a $0 < a < 1$ feltételt, az $x \mapsto \left(\frac{1}{2}\right)^x = \frac{1}{2^x}$ exponenciális függvény határértéke $+\infty$-ben $0$.

- **1/k — $\dfrac{3}{\cos^2(3x)}$.** A láncszabály és a $(\operatorname{tg} u)' = \frac{1}{\cos^2 u}$ képlet alapján:
  $$\bigl(\operatorname{tg}(3x)\bigr)' = \frac{1}{\cos^2(3x)} \cdot (3x)' = \frac{3}{\cos^2(3x)}$$
  *(ekvivalensen $3\bigl(1 + \operatorname{tg}^2(3x)\bigr)$)*.

- **1/l — N (nem).** A lokális szélsőérték meglétéből nem következik a differenciálhatóság (a Fermat-tétel feltételezi a differenciálhatóságot!). Klasszikus ellenpélda az $f(x) = |x|$ függvény: az $x = 0$ pontban szigorú globális (és lokális) minimuma van, mégsem differenciálható a $0$-ban ($f'_-(0) = -1 \neq 1 = f'_+(0)$).

- **1/m — D ($2$).** A $1 - \cos(2x) = 2\sin^2 x$ félszög-azonossággal és a $\lim_{x \to 0}\frac{\sin x}{x} = 1$ nevezetes határértékkel:
  $$\lim_{x \to 0} \frac{1 - \cos(2x)}{x^2} = \lim_{x \to 0} \frac{2\sin^2 x}{x^2} = 2\left(\lim_{x \to 0}\frac{\sin x}{x}\right)^2 = 2 \cdot 1^2 = 2.$$
  *(Alternatívan: $\frac{1 - \cos(2x)}{x^2} = 4\cdot\frac{1 - \cos(2x)}{(2x)^2} \to 4 \cdot \frac{1}{2} = 2$.)*

- **1/n — N (nem).** A korlátosság feltétele nélkül az állítás hamis! Ellenpélda: legyen $a_n = 0$ páros $n$-re és $a_n = n$ páratlan $n$-re. Ennek a sorozatnak minden konvergens részsorozata $0$-hoz tart (mivel a páratlan indexű tagok $+\infty$-hez tartanak), maga az $(a_n)$ sorozat mégis divergens. *(Korlátos sorozat esetén a Bolzano–Weierstrass-tétel miatt már igaz lenne.)*

- **1/o — B ($\dfrac{1}{120}$).** A hiperbolikus szinusz $0$ körüli Taylor-sora (Maclaurin-sora):
  $$\operatorname{sh} x = \sum_{k=0}^{\infty} \frac{x^{2k+1}}{(2k + 1)!} = x + \frac{x^3}{3!} + \frac{x^5}{5!} + \dots,$$
  így az $x^5$ együtthatója $\frac{1}{5!} = \frac{1}{120}$ (hiszen $\operatorname{sh}^{(5)}(0) = \operatorname{ch}(0) = 1$).

::: elmelet
**Elméleti háttér — monotonitás, invertálhatóság és szakadások kapcsolata:**
- *Monoton függvény ugrásai (1/b–1/e):* Egy szigorúan monoton függvény akkor is invertálható, ha vannak szakadásai; ilyenkor azonban a Bolzano–Darboux-tétel nem garantálja, hogy az értékkészlet intervallum — az ugrások „lyukakat” (hiányzó nyílt/félig nyílt sávokat) hagynak az értékkészletben.
- *Folytonosság, differenciálhatóság és korlátosság (1/l, 1/n):* A lokális szélsőértékhez nem szükséges a differenciálhatóság (pl. $|x|$ a $0$-ban); a sorozatoknál pedig a „minden konvergens részsorozat ugyanahhoz a véges $a$-hoz tart $\implies a_n \to a$” következtetéshez elengedhetetlen a sorozat korlátossága!
:::

---

## 2. feladat

a) Definiálja az $a_n \to +\infty$ és $a_n \to -\infty$ tágabb értelemben vett határértéket! Vizsgálja a $q^n$ mértani sorozat határértékét $q \in \mathbb{R}$ értékétől függően, továbbá mondja ki és bizonyítsa, hogy konvergens sorozat tetszőleges átrendezése (bijekcióval) ugyanoda tart! *(5 pont)*

b) Foglalja össze az $x \mapsto a^x$ ($a > 0$, $a \neq 1$) exponenciális és az $x \mapsto x^\alpha$ ($x > 0$, $\alpha \in \mathbb{R}$) hatványfüggvények tulajdonságait (monotonitás, folytonosság bizonyításának gondolatmenete, értékkészlet, határértékek $\pm\infty$-ben / $0+0$-ban, grafikonok vázolása)! *(5 pont)*

c) Definiálja a (szigorúan) lokálisan növekedő/csökkenő függvény fogalmát az $a$ pontban! Mondja ki és bizonyítsa a Fermat-tételt (belső lokális szélsőértékhelyen $f'(a) = 0$) és az elégséges feltételt ($f'(a) > 0 \implies$ szigorúan lokálisan növekedő)! *(5 pont)*

**Megoldás.**

### a) Végtelen határérték, a $q^n$ mértani sorozat és sorozatok átrendezése

> **Definíció (tágabb értelemben vett határérték).** Az $(a_n)$ valós sorozat határértéke $+\infty$ (jelölése $\lim_{n \to \infty} a_n = +\infty$ vagy $a_n \to +\infty$), ha minden $K \in \mathbb{R}$ számhoz létezik olyan $n_0 \in \mathbb{N}$ küszöbindex, hogy minden $n \ge n_0$ esetén
> $$a_n > K.$$
> Hasonlóan, az $(a_n)$ sorozat határértéke $-\infty$ ($\lim_{n \to \infty} a_n = -\infty$ vagy $a_n \to -\infty$), ha minden $K \in \mathbb{R}$ számhoz létezik olyan $n_0 \in \mathbb{N}$, hogy minden $n \ge n_0$ esetén
> $$a_n < K.$$

*(Megjegyzés: az ilyen sorozatok **divergensek**, mert határértékük nem valós szám, de a bővített $\overline{\mathbb{R}}$ számegyenesen van határértékük.)*

> **Tétel (a $q^n$ mértani sorozat határértéke).** Tetszőleges $q \in \mathbb{R}$ esetén:
> $$\lim_{n \to \infty} q^n = \begin{cases} +\infty, & \text{ha } q > 1, \\ 1, & \text{ha } q = 1, \\ 0, & \text{ha } |q| < 1, \end{cases}$$
> míg $q \le -1$ esetén a $(q^n)$ sorozatnak nincs (sem véges, sem végtelen) határértéke.

*Bizonyítás:*
1. **$q > 1$:** Írjuk $q = 1 + b$ alakba, ahol $b = q - 1 > 0$. A Bernoulli-egyenlőtlenség szerint minden $n \in \mathbb{N}$-re
   $$q^n = (1 + b)^n \ge 1 + nb.$$
   Legyen $K \in \mathbb{R}$ tetszőleges. Az arkhimédészi tulajdonság szerint létezik olyan $n_0 \in \mathbb{N}$, hogy $1 + n_0 b > K$ (pl. $n_0 > \frac{K - 1}{b}$). Ekkor minden $n \ge n_0$-ra $q^n \ge 1 + nb \ge 1 + n_0 b > K$, tehát $q^n \to +\infty$.
2. **$q = 1$:** $q^n = 1$ minden $n$-re (állandó sorozat), tehát $q^n \to 1$.
3. **$|q| < 1$:** Ha $q = 0$, akkor $q^n = 0 \to 0$. Ha $0 < |q| < 1$, akkor $\frac{1}{|q|} > 1$, így felírható $\frac{1}{|q|} = 1 + b$ alakban ($b > 0$). A Bernoulli-egyenlőtlenség szerint:
   $$|q^n - 0| = |q|^n = \frac{1}{(1 + b)^n} \le \frac{1}{1 + nb} < \frac{1}{nb}.$$
   Adott $\varepsilon > 0$-hoz válasszunk $n_0 \in \mathbb{N}$-et úgy, hogy $n_0 > \frac{1}{b\varepsilon}$; ekkor minden $n \ge n_0$-ra $|q^n| < \varepsilon$, tehát $q^n \to 0$.
4. **$q \le -1$:** A páros indexű részsorozat $q^{2k} = (q^2)^k \ge 1$ ($q = -1$-re állandó $1$, $q < -1$-re $+\infty$-hez tart), a páratlan indexű részsorozat $q^{2k+1} = q \cdot (q^2)^k \le -1$ ($q = -1$-re állandó $-1$, $q < -1$-re $-\infty$-hez tart). Mivel a sorozatnak két különböző határértékű részsorozata van, nem lehet (sem véges, sem végtelen) határértéke. $\blacksquare$

> **Definíció és tétel (sorozatok átrendezése).** Ha $(a_n)$ valós sorozat és $\varphi : \mathbb{N} \to \mathbb{N}$ bijekció, akkor a $b_n = a_{\varphi(n)}$ sorozatot az $(a_n)$ sorozat **átrendezésének** nevezzük.
>
> Ha $a_n \to a \in \mathbb{R}$ (sőt általánosabban $a \in \overline{\mathbb{R}}$), akkor tetszőleges $\varphi : \mathbb{N} \to \mathbb{N}$ bijekció esetén az átrendezett sorozat is ugyanoda tart:
> $$\lim_{n \to \infty} a_{\varphi(n)} = a.$$

*Bizonyítás:*
Legyen $\varepsilon > 0$ tetszőleges. Mivel $a_n \to a \in \mathbb{R}$, létezik olyan $N \in \mathbb{N}$, hogy minden $k \ge N$ esetén $|a_k - a| < \varepsilon$. Így a „kivételes” indexek
$$E = \{k \in \mathbb{N} : |a_k - a| \ge \varepsilon\} \subseteq \{1, 2, \dots, N - 1\}$$
halmaza véges. Mivel $\varphi : \mathbb{N} \to \mathbb{N}$ bijekció, az $E$ halmaz ősképe,
$$\varphi^{-1}(E) = \{n \in \mathbb{N} : \varphi(n) \in E\}$$
szintén véges (ugyanannyi elemű, mint $E$). Létezik tehát olyan $n_0 \in \mathbb{N}$ küszöbindex (pl. $n_0 = 1 + \max \varphi^{-1}(E)$, ha $\varphi^{-1}(E) \neq \emptyset$, különben $n_0 = 1$), hogy minden $n \ge n_0$ esetén $n \notin \varphi^{-1}(E)$, vagyis $\varphi(n) \notin E$, és így
$$|b_n - a| = |a_{\varphi(n)} - a| < \varepsilon.$$
Tehát $b_n = a_{\varphi(n)} \to a$. *(Ugyanez a gondolatmenet a $B(\pm\infty, K)$ környezetekkel $a = \pm\infty$ esetén is működik.)* $\blacksquare$

---

### b) Az exponenciális és a hatványfüggvény tulajdonságai

#### 1. Az exponenciális függvény: $f(x) = a^x$ ($a > 0$, $a \neq 1$, $D(f) = \mathbb{R}$)

- **Pozitivitás és alapértékek:** Minden $x \in \mathbb{R}$-re $a^x > 0$, $a^0 = 1$, $a^1 = a$.
- **Szigorú monotonitás:**
  - Ha $a > 1$: **szigorúan monoton növekedő** $\mathbb{R}$-en ($x_1 < x_2 \implies a^{x_1} < a^{x_2}$; igazolás: válasszunk $x_1 < r_1 < r_2 < x_2$ racionális számokat, ekkor $a^{x_1} \le a^{r_1} < a^{r_2} \le a^{x_2}$).
  - Ha $0 < a < 1$: **szigorúan monoton csökkenő** $\mathbb{R}$-en (hiszen $a^x = (1/a)^{-x}$, ahol $1/a > 1$).
- **Folytonosság bizonyításának gondolatmenete ($a > 1$):**
  A valós kitevős hatvány definíciója szerint $a^x = \sup\{a^r : r \in \mathbb{Q},\ r < x\} = \inf\{a^s : s \in \mathbb{Q},\ s > x\}$ (szigorú egyenlőtlenségekkel!). Legyen $x_n \to x$ és $\varepsilon > 0$. A szuprémum és infimum $\varepsilon$-os jellemzése miatt léteznek $r < x < s$ racionális számok úgy, hogy
  $$a^x - \varepsilon < a^r \qquad \text{és} \qquad a^s < a^x + \varepsilon.$$
  Mivel $x_n \to x$, egy $n_0$ küszöbtől kezdve $r < x_n < s$, így a monotonitás miatt $a^x - \varepsilon < a^r < a^{x_n} < a^s < a^x + \varepsilon$, azaz $|a^{x_n} - a^x| < \varepsilon$. Az átviteli elv szerint $x \mapsto a^x$ folytonos $\mathbb{R}$-en. ($0 < a < 1$-re $a^x = 1/(1/a)^x$ miatt folytonos.)
- **Határértékek $\pm\infty$-ben:**
  - $a > 1$: mivel $a^n \to +\infty$ ($n \in \mathbb{N}$) és $a^x$ növekedő, $\displaystyle\lim_{x \to +\infty} a^x = +\infty$; továbbá $a^x = \frac{1}{a^{-x}}$ miatt $\displaystyle\lim_{x \to -\infty} a^x = 0$.
  - $0 < a < 1$: $\displaystyle\lim_{x \to +\infty} a^x = 0$ és $\displaystyle\lim_{x \to -\infty} a^x = +\infty$.
- **Értékkészlet:** Mivel $f$ folytonos az $\mathbb{R}$ intervallumon, képe a Bolzano–Darboux-tétel szerint intervallum; mivel $a^x > 0$ és határértékei $0$ és $+\infty$, az értékkészlet mindkét esetben $R(f) = (0, +\infty)$.

#### 2. A hatványfüggvény: $g(x) = x^\alpha$ ($x > 0$, $\alpha \in \mathbb{R}$, $D(g) = (0, +\infty)$)

- **Pozitivitás és alapérték:** Minden $x > 0$-ra $x^\alpha > 0$, $1^\alpha = 1$. ($\alpha = 0$ esetén $x^0 \equiv 1$ konstans.)
- **Szigorú monotonitás ($\alpha \neq 0$):**
  - Ha $\alpha > 0$: **szigorúan monoton növekedő** $(0, +\infty)$-en ($0 < x < y \implies \frac{y}{x} > 1 \implies \left(\frac{y}{x}\right)^\alpha > 1 \implies y^\alpha = \left(\frac{y}{x}\right)^\alpha x^\alpha > x^\alpha$).
  - Ha $\alpha < 0$: **szigorúan monoton csökkenő** $(0, +\infty)$-en (hiszen $x^\alpha = \frac{1}{x^{-\alpha}}$, ahol $-\alpha > 0$).
- **Folytonosság bizonyításának gondolatmenete ($\alpha > 0$):**
  Legyen $x_0 > 0$ és $\varepsilon > 0$; az általánosság megszorítása nélkül feltehető, hogy $0 < \varepsilon < x_0^\alpha$ (ellenkező esetben egy kisebb $\varepsilon' \in (0, x_0^\alpha)$-hoz talált $\delta$ is megfelelő). Legyen $A = (x_0^\alpha - \varepsilon)^{1/\alpha}$ és $B = (x_0^\alpha + \varepsilon)^{1/\alpha}$. A szigorú monotonitás miatt $A < x_0 < B$, és minden $x \in (A, B)$ esetén $x_0^\alpha - \varepsilon = A^\alpha < x^\alpha < B^\alpha = x_0^\alpha + \varepsilon$. Tehát $\delta = \min\{x_0 - A, B - x_0\} > 0$ megfelel az $\varepsilon$–$\delta$ definíciónak. ($\alpha < 0$-ra $x^\alpha = 1/x^{-\alpha}$ folytonos; alternatívan a logaritmus bevezetése után $x^\alpha = e^{\alpha \log x}$ mint két folytonos függvény kompozíciója azonnal folytonos.)
- **Határértékek és értékkészlet:**
  - $\alpha > 0$: $\displaystyle\lim_{x \to 0+0} x^\alpha = 0$ (mert $0 < x < \varepsilon^{1/\alpha} \implies x^\alpha < \varepsilon$) és $\displaystyle\lim_{x \to +\infty} x^\alpha = +\infty$ (mert minden $K > 0$-ra $x > K^{1/\alpha} \implies x^\alpha > K$, míg $K \le 0$-ra $x^\alpha > 0 \ge K$ triviális).
  - $\alpha < 0$: $\displaystyle\lim_{x \to 0+0} x^\alpha = +\infty$ és $\displaystyle\lim_{x \to +\infty} x^\alpha = 0$.
  - $\alpha = 0$: mindkét határérték $1$, és $R(g) = \{1\}$.
  - $\alpha \neq 0$ esetén a Bolzano–Darboux-tétel szerint az értékkészlet $R(g) = (0, +\infty)$. *(Ha $\alpha > 1$, szigorúan konvex; ha $0 < \alpha < 1$, szigorúan konkáv; ha $\alpha < 0$, szigorúan konvex.)*

#### 3. Grafikonok vázolása

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  axis/.style={draw=black!70, -{Stealth[scale=0.8]}, thick}
]
  % Bal abra: exponencialis fuggvenyek
  \begin{scope}[shift={(0,0)}]
    \draw[axis] (-2.4, 0) -- (2.6, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -0.4) -- (0, 3.8) node[above] {\footnotesize $y$};
    \begin{scope}
      \clip (-2.3, -0.1) rectangle (2.4, 3.6);
      \draw[draw=blue!80!black, very thick, domain=-2.3:1.9, samples=60]
        plot (\x, {exp(0.693147*\x)});
      \draw[draw=red!75!black, very thick, dashed, domain=-1.9:2.3, samples=60]
        plot (\x, {exp(-0.693147*\x)});
    \end{scope}
    \fill[black] (0, 1) circle (2pt);
    \node[below left] at (0, 1) {\scriptsize $1$};
    \node[right, blue!80!black] at (1.55, 3.0) {\scriptsize $a^x\ (a > 1)$};
    \node[left, red!75!black] at (-1.35, 3.0) {\scriptsize $a^x\ (0 < a < 1)$};
    \node[below] at (0, -0.5) {\footnotesize Exponenciális függvények};
  \end{scope}

  % Jobb abra: hatvanyfuggvenyek
  \begin{scope}[shift={(6.2,0)}]
    \draw[axis] (-0.4, 0) -- (3.8, 0) node[right] {\footnotesize $x$};
    \draw[axis] (0, -0.4) -- (0, 3.8) node[above] {\footnotesize $y$};
    \begin{scope}
      \clip (0.02, -0.1) rectangle (3.6, 3.6);
      % alpha = 2 (> 1)
      \draw[draw=blue!80!black, very thick, domain=0.02:1.9, samples=50]
        plot (\x, {\x*\x});
      % alpha = 1
      \draw[draw=black!50, thick, dotted, domain=0.02:3.5, samples=2]
        plot (\x, {\x});
      % alpha = 0.5 (0 < alpha < 1)
      \draw[draw=green!55!black, very thick, domain=0.02:3.5, samples=60]
        plot (\x, {sqrt(\x)});
      % alpha = -1 (< 0)
      \draw[draw=red!75!black, very thick, dashed, domain=0.28:3.5, samples=60]
        plot (\x, {1/\x});
    \end{scope}
    \fill[black] (1, 1) circle (2pt);
    \draw[dotted, black!40] (1, 0) -- (1, 1) -- (0, 1);
    \node[below] at (1, 0) {\scriptsize $1$};
    \node[left] at (0, 1) {\scriptsize $1$};
    \node[right, blue!80!black] at (1.75, 3.2) {\scriptsize $\alpha > 1$};
    \node[right, green!55!black] at (2.8, 2.0) {\scriptsize $0 < \alpha < 1$};
    \node[above, red!75!black] at (2.9, 0.4) {\scriptsize $\alpha < 0$};
    \node[below] at (1.7, -0.5) {\footnotesize Hatványfüggvények ($x > 0$)};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### c) Lokális monotonitás, Fermat-tétel és elégséges feltétel

> **Definíció (lokális monotonitás).** Az $f$ függvény **lokálisan növekedő** az $a \in D(f)$ pontban, ha létezik olyan $\delta > 0$, hogy $(a - \delta, a + \delta) \subseteq D(f)$, és
> - minden $x \in (a - \delta, a)$ esetén $f(x) \le f(a)$,
> - minden $x \in (a, a + \delta)$ esetén $f(x) \ge f(a)$.
>
> **Szigorúan lokálisan növekedő** az $a$ pontban, ha ugyanezek szigorú egyenlőtlenséggel teljesülnek ($f(x) < f(a)$ balra, $f(x) > f(a)$ jobbra).
>
> Hasonlóan, $f$ **(szigorúan) lokálisan csökkenő** az $a$ pontban, ha van $\delta > 0$ úgy, hogy $(a - \delta, a + \delta) \subseteq D(f)$, továbbá balra $f(x) \ge f(a)$ (ill. $>$), jobbra pedig $f(x) \le f(a)$ (ill. $<$).

> **Tétel (Fermat-tétel — a lokális szélsőérték szükséges feltétele).** Ha $f$ differenciálható az $a$ (belső) pontban, és $a$ az $f$ lokális szélsőértékhelye (lokális maximum- vagy minimumhelye), akkor
> $$f'(a) = 0.$$

*Bizonyítás:*
Tegyük fel, hogy $a$ lokális maximumhelye $f$-nek (a lokális minimum esete analóg, vagy $-f$-re visszavezethető). Ekkor létezik olyan $\delta > 0$, hogy $(a - \delta, a + \delta) \subseteq D(f)$, és minden $x \in (a - \delta, a + \delta)$ esetén $f(x) \le f(a)$, azaz $f(x) - f(a) \le 0$.

1. Ha $x \in (a, a + \delta)$, akkor $x - a > 0$, így a differenciahányados nempozitív:
   $$\frac{f(x) - f(a)}{x - a} \le 0.$$
   Mivel $f$ differenciálható $a$-ban, $x \to a + 0$ határátmenettel (a határérték rendezéstartása miatt):
   $$f'(a) = \lim_{x \to a + 0} \frac{f(x) - f(a)}{x - a} \le 0.$$
2. Ha $x \in (a - \delta, a)$, akkor $x - a < 0$, így a differenciahányados nemnegatív:
   $$\frac{f(x) - f(a)}{x - a} \ge 0.$$
   Innen $x \to a - 0$ határátmenettel:
   $$f'(a) = \lim_{x \to a - 0} \frac{f(x) - f(a)}{x - a} \ge 0.$$

A két egyenlőtlenségből ($f'(a) \le 0$ és $f'(a) \ge 0$) következik, hogy $f'(a) = 0$. $\blacksquare$

> **Tétel (elégséges feltétel szigorú lokális monotonitásra).** Ha $f$ differenciálható az $a$ pontban és $f'(a) > 0$, akkor $f$ **szigorúan lokálisan növekedő** az $a$ pontban. (Hasonlóan: $f'(a) < 0 \implies$ $f$ szigorúan lokálisan csökkenő $a$-ban.)

*Bizonyítás:*
A derivált definíciója szerint
$$\lim_{x \to a} \frac{f(x) - f(a)}{x - a} = f'(a) > 0.$$
A függvényhatárérték előjeltartási tulajdonsága szerint (az $\varepsilon = f'(a) > 0$ választással) létezik olyan $\delta > 0$, hogy $(a - \delta, a + \delta) \subseteq D(f)$ és minden $x \in \dot{B}(a, \delta)$ pontban
$$\frac{f(x) - f(a)}{x - a} > 0.$$
Ebből a nevező előjelét figyelembe véve:
- ha $x \in (a - \delta, a)$, akkor $x - a < 0$, így $f(x) - f(a) < 0 \implies f(x) < f(a)$;
- ha $x \in (a, a + \delta)$, akkor $x - a > 0$, így $f(x) - f(a) > 0 \implies f(x) > f(a)$.

Ez pontosan azt jelenti, hogy $f$ szigorúan lokálisan növekedő az $a$ pontban. $\blacksquare$

*(Megjegyzés: egyik tétel sem fordítható meg: $f(x) = x^3$ szigorúan lokálisan nő a $0$-ban, mégis $f'(0) = 0$, és nincs szélsőértéke $0$-ban. Továbbá $f'(a) > 0$-ból nem következik, hogy $f$ monoton volna $a$ egy környezetében!)*

::: elmelet
**Elméleti háttér — a 2. feladat fő kapcsolódási pontjai:**
- *Átrendezés: sorozat vs. sor:* Konvergens sorozat tetszőleges átrendezése ugyanoda tart, ezzel szemben egy feltételesen konvergens végtelen sor (pl. $\sum \frac{(-1)^{n-1}}{n}$) átrendezése megváltoztathatja az összeget!
- *Fermat-tétel feltételei:* A tétel csak **belső** és **differenciálható** pontokra szól; zárt intervallum végpontjaiban (pl. $f(x) = x$ a $[0, 1]$-en) és töréspontokban (pl. $|x|$ a $0$-ban) lehet szélsőérték anélkül, hogy $f'(a) = 0$ teljesülne.
:::

---

## 3. feladat

a) Határozza meg a következő függvények szakadási helyeit és azok típusát:
$$f(x) = \frac{x^3 - 1}{x - 1}, \qquad g(x) = \frac{x^2 - 1}{|x - 1|}, \qquad h(x) = x\left[\frac{1}{x}\right]!$$
*(5 pont)*

b) Legyen $f : [a, b] \to \mathbb{R}$ folytonos függvény, amelyre minden $x \in [a, b]$ esetén létezik olyan $y \in [a, b]$, hogy $|f(y)| \le \dfrac{1}{2}|f(x)|$. Bizonyítsa be, hogy létezik olyan $c \in [a, b]$, amelyre $f(c) = 0$! *(5 pont)*

**Megoldás.**

### a) Szakadási helyek és típusaik meghatározása

*(Emlékeztető: a szakadási helyek vizsgálatánál minden olyan $x_0 \in \mathbb{R}$ pontot megvizsgálunk, amelynek egy pontozott környezetében a függvény értelmezett — beleértve az izolált definíciós hiányokat is.)*

#### 1. $f(x) = \dfrac{x^3 - 1}{x - 1}$

- **Értelmezési tartomány:** $D(f) = \mathbb{R} \setminus \{1\}$.
- **Folytonosság $x \neq 1$-re:** Mivel $x^3 - 1 = (x - 1)(x^2 + x + 1)$, minden $x \neq 1$-re egyszerűsíthetünk:
  $$f(x) = x^2 + x + 1 \qquad (x \neq 1).$$
  Polinomként $f$ minden $x \in \mathbb{R} \setminus \{1\}$ pontban folytonos.
- **Az $x = 1$ pontban:** $1 \notin D(f)$, és a határérték végesen létezik:
  $$\lim_{x \to 1} f(x) = \lim_{x \to 1} (x^2 + x + 1) = 3 \in \mathbb{R}.$$
- **Válasz:** Egyetlen szakadási hely az **$x = 1$**, amely **megszüntethető szakadás** (az $f(1) := 3$ kiterjesztéssel folytonos).

#### 2. $g(x) = \dfrac{x^2 - 1}{|x - 1|}$

- **Értelmezési tartomány:** $D(g) = \mathbb{R} \setminus \{1\}$.
- **Szakaszonkénti felírás:** Mivel $x^2 - 1 = (x - 1)(x + 1)$:
  $$g(x) = \begin{cases} \dfrac{(x - 1)(x + 1)}{x - 1} = x + 1, & \text{ha } x > 1, \\[8pt] \dfrac{(x - 1)(x + 1)}{-(x - 1)} = -(x + 1), & \text{ha } x < 1. \end{cases}$$
  Az $(-\infty, 1)$ és $(1, +\infty)$ nyílt félegyeneseken $g$ elsőfokú polinom, tehát folytonos.
- **Az $x = 1$ pontban:**
  $$g(1 - 0) = \lim_{x \to 1 - 0} \bigl(-(x + 1)\bigr) = -2, \qquad g(1 + 0) = \lim_{x \to 1 + 0} (x + 1) = 2.$$
  Mindkét féloldali határérték létezik és véges, de $-2 \neq 2$.
- **Válasz:** Egyetlen szakadási hely az **$x = 1$**, amely **elsőfajú szakadás (ugrás)** (az ugrás nagysága $|2 - (-2)| = 4$).

#### 3. $h(x) = x\left[\dfrac{1}{x}\right]$

- **Értelmezési tartomány:** $D(h) = \mathbb{R} \setminus \{0\}$.
- **Folytonosság $\frac{1}{x} \notin \mathbb{Z}$ pontokban:** Az $u \mapsto [u]$ egészrészfüggvény pontosan az egész helyeken szakad, minden $u_0 \notin \mathbb{Z}$ környezetében konstans. Mivel $x \mapsto \frac{1}{x}$ folytonos $\mathbb{R} \setminus \{0\}$-n, $h$ minden olyan $x_0 \neq 0$ pontban folytonos, amelyre $\frac{1}{x_0} \notin \mathbb{Z}$ (egy kis környezetben $h(x) = mx$ lineáris).
- **Az $x_0 = \frac{1}{k}$ ($k \in \mathbb{Z} \setminus \{0\}$) pontok vizsgálata:**
  - *Pozitív egészek ($k \in \mathbb{N}$, $k \ge 1$):*
    - Ha $x \to \frac{1}{k} - 0$ (azaz $\frac{1}{k + 1} < x < \frac{1}{k}$): $k < \frac{1}{x} < k + 1 \implies \left[\frac{1}{x}\right] = k$, tehát $h(x) = kx$, így
      $$h\!\left(\frac{1}{k} - 0\right) = k \cdot \frac{1}{k} = 1 = h\!\left(\frac{1}{k}\right).$$
    - Ha $x \to \frac{1}{k} + 0$ (azaz $\frac{1}{k} < x < \frac{1}{k - 1}$, ill. $k = 1$-re $x > 1$): $k - 1 < \frac{1}{x} < k \implies \left[\frac{1}{x}\right] = k - 1$, tehát $h(x) = (k - 1)x$, így
      $$h\!\left(\frac{1}{k} + 0\right) = (k - 1) \cdot \frac{1}{k} = 1 - \frac{1}{k}.$$
    Mivel $1 \neq 1 - \frac{1}{k}$, az $x = \frac{1}{k}$ pontban **elsőfajú szakadás (ugrás)** van ($\frac{1}{k}$ nagyságú ugrással).
  - *Negatív egészek ($k = -m$, $m \in \mathbb{N}$, $m \ge 1$):*
    - Ha $x \to -\frac{1}{m} - 0$ (azaz $-\frac{1}{m - 1} < x < -\frac{1}{m}$, ill. $m = 1$-re $x < -1$): $-m < \frac{1}{x} < -m + 1 \implies \left[\frac{1}{x}\right] = -m$, tehát $h(x) = -mx$, így
      $$h\!\left(-\frac{1}{m} - 0\right) = -m \cdot \left(-\frac{1}{m}\right) = 1 = h\!\left(-\frac{1}{m}\right).$$
    - Ha $x \to -\frac{1}{m} + 0$ (azaz $-\frac{1}{m} < x < -\frac{1}{m + 1}$): $-(m + 1) < \frac{1}{x} < -m \implies \left[\frac{1}{x}\right] = -(m + 1)$, tehát $h(x) = -(m + 1)x$, így
      $$h\!\left(-\frac{1}{m} + 0\right) = -(m + 1)\left(-\frac{1}{m}\right) = 1 + \frac{1}{m}.$$
    Mivel $1 \neq 1 + \frac{1}{m}$, itt is **elsőfajú szakadás (ugrás)** van ($\frac{1}{m}$ nagyságú ugrással).
- **Az $x = 0$ pontban:** $0 \notin D(h)$. Mivel minden $u \in \mathbb{R}$-re $u - 1 < [u] \le u$, azaz $u - [u] = \{u\} \in [0, 1)$, minden $x \neq 0$-ra:
  $$h(x) = x\left(\frac{1}{x} - \left\{\frac{1}{x}\right\}\right) = 1 - x\left\{\frac{1}{x}\right\} \implies |h(x) - 1| = |x|\left\{\frac{1}{x}\right\} \le |x| \xrightarrow{x \to 0} 0.$$
  A rendőrelv szerint $\lim_{x \to 0} h(x) = 1 \in \mathbb{R}$.
- **Válasz:** Az **$x = \dfrac{1}{k}$ ($k \in \mathbb{Z} \setminus \{0\}$)** pontokban **elsőfajú szakadás (ugrás)** van, az **$x = 0$** pontban pedig **megszüntethető szakadás** (a $h(0) := 1$ értékkel kiterjesztve $h$ folytonos a $0$-ban).

---

### b) Zérushely létezése az $[a, b]$ korlátos zárt intervallumon

*1. bizonyítás (Weierstrass-tétellel — legrövidebb út):*

Mivel $f : [a, b] \to \mathbb{R}$ folytonos az $[a, b]$ intervallumon, az $x \mapsto |f(x)|$ kompozíció is folytonos a korlátos, zárt $[a, b]$ intervallumon. A **Weierstrass-tétel** szerint $|f|$ felveszi a minimumát $[a, b]$-n: létezik olyan $c \in [a, b]$, amelyre
$$|f(c)| = m := \min_{x \in [a, b]} |f(x)| \ge 0.$$
Alkalmazzuk a feladat feltételét az $x = c$ pontra: létezik olyan $y \in [a, b]$, amelyre
$$|f(y)| \le \frac{1}{2}|f(c)| = \frac{m}{2}.$$
Másrészről $m$ a minimuma $|f|$-nek $[a, b]$-n, ezért $m \le |f(y)|$. Összevetve:
$$m \le |f(y)| \le \frac{m}{2} \implies \frac{m}{2} \le 0 \implies m \le 0.$$
Mivel $m = |f(c)| \ge 0$, innen $m = 0$, vagyis $|f(c)| = 0$, tehát $f(c) = 0$. $\blacksquare$

*2. bizonyítás (sorozatkonstrukcióval és Bolzano–Weierstrass-tétellel):*

Válasszunk tetszőleges $x_1 \in [a, b]$ pontot, majd rekurzívan minden $n \in \mathbb{N}$ esetén válasszunk $x_{n+1} \in [a, b]$ pontot úgy, hogy $|f(x_{n+1})| \le \frac{1}{2}|f(x_n)|$ (a feltétel szerint ilyen létezik). Teljes indukcióval minden $n \ge 1$-re
$$0 \le |f(x_n)| \le \frac{1}{2^{n - 1}} |f(x_1)| \xrightarrow{n \to \infty} 0,$$
tehát a rendőrelv szerint $f(x_n) \to 0$.

Az $(x_n)$ sorozat korlátos ($a \le x_n \le b$), így a **Bolzano–Weierstrass-tétel** szerint van konvergens $(x_{n_k})$ részsorozata; legyen $c = \lim_{k \to \infty} x_{n_k}$. A rendezés öröklődése miatt $a \le c \le b$, tehát $c \in [a, b]$. Mivel $f$ folytonos $c$-ben, az átviteli elv szerint $f(x_{n_k}) \to f(c)$. Másrészt $(f(x_{n_k}))$ az $f(x_n) \to 0$ sorozat részsorozata, így szintén $0$-hoz tart. A határérték egyértelműsége miatt $f(c) = 0$. $\blacksquare$

::: elmelet
**Elméleti háttér — miért nélkülözhetetlen a korlátos zárt intervallum?**
- A 3/b feladatban az $[a, b]$ zártsága és korlátossága lényeges: például $f(x) = x$ a $(0, 1]$ intervallumon (vagy $f(x) = e^{-x}$ a $[0, +\infty)$ intervallumon) folytonos és minden $x$-re teljesíti a feltételt ($y = x/2$, ill. $y = x + \log 2$ választással), mégsem veszi fel a $0$ értéket!
:::

---

## 4. feladat

a) Definiálja egy $(a_n)$ valós sorozat $\limsup a_n$ és $\liminf a_n$ értékét, igazolja, hogy minden valós sorozatra léteznek (bővített értelemben), és $\liminf a_n \le \limsup a_n$! Bizonyítsa be, hogy $\lim a_n = a \in \mathbb{R} \iff \liminf a_n = \limsup a_n = a$, valamint definiálja a sűrűsödési értéket, és bizonyítsa, hogy $\limsup a_n$ a legnagyobb sűrűsödési érték! *(10 pont)*

b) Bizonyítsa be a $\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$ nevezetes határértéket! Ennek segítségével vezesse le $(\sin x)'$, $(\cos x)'$ és $(\operatorname{tg} x)'$ képleteit, majd az inverz függvény deriválási szabályával $(\arcsin x)'$ és $(\operatorname{arctg} x)'$ deriváltjait! *(10 pont)*

**Megoldás.**

### a) Limesz szuperior, limesz inferior és sűrűsödési értékek

#### 1. Definíció, létezés $\overline{\mathbb{R}}$-ben és rendezettség

> **Definíció.** Legyen $(a_n)$ tetszőleges valós sorozat. Minden $n \in \mathbb{N}$ esetén tekintsük a sorozat $n$-edik farkának szuprémumát és infimumát a bővített $\overline{\mathbb{R}}$ számegyenesen:
> $$M_n := \sup\{a_k : k \ge n\} \in \overline{\mathbb{R}}, \qquad m_n := \inf\{a_k : k \ge n\} \in \overline{\mathbb{R}}.$$
> Az $(a_n)$ sorozat **limesz szuperiorja** (felső határértéke) és **limesz inferiorja** (alsó határértéke):
> $$\limsup_{n \to \infty} a_n := \lim_{n \to \infty} M_n = \inf_{n \in \mathbb{N}} \sup_{k \ge n} a_k, \qquad \liminf_{n \to \infty} a_n := \lim_{n \to \infty} m_n = \sup_{n \in \mathbb{N}} \inf_{k \ge n} a_k.$$

*Létezés és $\liminf a_n \le \limsup a_n$ igazolása:*
Minden $n \in \mathbb{N}$-re $\{a_k : k \ge n + 1\} \subseteq \{a_k : k \ge n\}$, így a szűkebb halmaz szuprémuma legfeljebb, infimuma legalább akkora:
$$M_{n+1} \le M_n \qquad \text{és} \qquad m_{n+1} \ge m_n.$$
Az $(M_n)$ sorozat tehát monoton csökkenő, az $(m_n)$ pedig monoton növekedő. (Ha $(a_n)$ felülről nem korlátos, akkor $M_n = +\infty$ minden $n$-re, így $\lim M_n = +\infty$; ha alulról nem korlátos, akkor $m_n = -\infty$ minden $n$-re, így $\lim m_n = -\infty$.) Mivel minden monoton sorozatnak létezik határértéke $\overline{\mathbb{R}}$-ben (ha korlátos, véges; ha nem korlátos, $\pm\infty$), a $\limsup a_n$ és $\liminf a_n$ értékek **minden valós sorozatra léteznek** $\overline{\mathbb{R}}$-ben.

Továbbá minden $n \in \mathbb{N}$-re $a_n \in \{a_k : k \ge n\}$, ezért
$$m_n \le a_n \le M_n \implies m_n \le M_n.$$
A határérték rendezéstartása ($\overline{\mathbb{R}}$-ben is) alapján $n \to \infty$ határátmenettel:
$$\liminf_{n \to \infty} a_n = \lim_{n \to \infty} m_n \le \lim_{n \to \infty} M_n = \limsup_{n \to \infty} a_n. \qquad \blacksquare$$

#### 2. Kapcsolat a konvergenciával

> **Tétel.** Tetszőleges $(a_n)$ valós sorozatra és $a \in \mathbb{R}$-re:
> $$\lim_{n \to \infty} a_n = a \iff \liminf_{n \to \infty} a_n = \limsup_{n \to \infty} a_n = a.$$

*Bizonyítás:*
- **($\Leftarrow$ irány):** Tegyük fel, hogy $\liminf a_n = \limsup a_n = a \in \mathbb{R}$, vagyis $\lim_{n \to \infty} m_n = \lim_{n \to \infty} M_n = a$. Mivel minden $n \in \mathbb{N}$-re
  $$m_n \le a_n \le M_n,$$
  a **rendőrelv** szerint $\lim_{n \to \infty} a_n = a$.
- **($\Rightarrow$ irány):** Tegyük fel, hogy $\lim_{n \to \infty} a_n = a \in \mathbb{R}$, és legyen $\varepsilon > 0$ tetszőleges. A konvergencia definíciója szerint létezik $N \in \mathbb{N}$, hogy minden $k \ge N$ esetén $a - \varepsilon < a_k < a + \varepsilon$. Ezért minden $n \ge N$-re az $\{a_k : k \ge n\}$ farok-halmaz $a - \varepsilon$-nal alulról és $a + \varepsilon$-nal felülről korlátos, azaz:
  $$a - \varepsilon \le m_n \le M_n \le a + \varepsilon \qquad (\forall n \ge N).$$
  Határátmenettel $n \to \infty$:
  $$a - \varepsilon \le \liminf_{n \to \infty} a_n \le \limsup_{n \to \infty} a_n \le a + \varepsilon.$$
  Mivel ez minden $\varepsilon > 0$-ra fennáll, szükségképpen $\liminf a_n = \limsup a_n = a$. $\blacksquare$

#### 3. Sűrűsödési érték és a $\limsup$ mint legnagyobb sűrűsödési érték

> **Definíció (sűrűsödési érték).** Az $\alpha \in \overline{\mathbb{R}}$ számot (vagy $\pm\infty$-t) az $(a_n)$ sorozat **sűrűsödési értékének** (torlódási értékének) nevezzük, ha létezik olyan $(a_{n_k})$ részsorozat, amelyre $\lim_{k \to \infty} a_{n_k} = \alpha$.

> **Tétel.** Minden $(a_n)$ valós sorozatra $L = \limsup_{n \to \infty} a_n$ maga is sűrűsödési értéke $(a_n)$-nek, és minden $\alpha$ sűrűsödési értékre $\alpha \le L$, azaz
> $$\limsup_{n \to \infty} a_n = \max\{\alpha \in \overline{\mathbb{R}} : \alpha \text{ az } (a_n) \text{ sűrűsödési értéke}\}.$$

*Bizonyítás:*

*1. Minden sűrűsödési érték legfeljebb $L$:*
Legyen $\alpha \in \overline{\mathbb{R}}$ tetszőleges sűrűsödési érték, tehát van olyan $(a_{n_k})$ részsorozat, amelyre $a_{n_k} \to \alpha$. Mivel $a_{n_k} \in \{a_j : j \ge n_k\}$, minden $k \in \mathbb{N}$-re teljesül $a_{n_k} \le M_{n_k}$. Az $(M_{n_k})$ az $(M_n)$ részsorozata, így $M_{n_k} \to \lim M_n = L$. A rendezés öröklődése szerint (bővített értelemben is) $\alpha \le L$.

*2. $L$ maga is sűrűsödési érték (három eset):*
- **$L = +\infty$:** Mivel $(M_n)$ csökkenő és $M_n \to +\infty$, minden $n$-re $M_n = +\infty$, azaz $(a_n)$ felülről nem korlátos. Így minden $k \in \mathbb{N}$-re és bármely $N$-re létezik $n > N$, hogy $a_n > k$. Ezzel rekurzívan választhatunk $n_1 < n_2 < \dots$ indexeket úgy, hogy $a_{n_k} > k$, ekkor $a_{n_k} \to +\infty = L$.
- **$L = -\infty$:** Mivel $a_n \le M_n \to -\infty$, a félrendőrelv alapján maga az egész sorozat $-\infty$-hez tart ($a_n \to -\infty$), így $L = -\infty$ sűrűsödési érték.
- **$L \in \mathbb{R}$:** Minden $k \in \mathbb{N}$ esetén igazoljuk, hogy végtelen sok $n$-re teljesül $|a_n - L| < \frac{1}{k}$:
  - Mivel $M_n \to L$, létezik $N_k \in \mathbb{N}$, hogy minden $n \ge N_k$-ra $M_n < L + \frac{1}{k}$, így minden $n \ge N_k$-ra $a_n \le M_n < L + \frac{1}{k}$.
  - Másrészről $(M_n)$ csökkenve tart $L$-hez, tehát minden $m \in \mathbb{N}$-re $M_m \ge L > L - \frac{1}{k}$. A szuprémum definíciója szerint tehát minden $m$-hez létezik olyan $n \ge m$, amelyre $a_n > L - \frac{1}{k}$ (vagyis végtelen sok $n$-re $a_n > L - \frac{1}{k}$).
  Ebből következik, hogy minden $k \in \mathbb{N}$-re és minden küszöb után található olyan $n$, amelyre $L - \frac{1}{k} < a_n < L + \frac{1}{k}$, azaz $|a_n - L| < \frac{1}{k}$. Rekurzívan válasszunk szigorúan növekedő $n_1 < n_2 < \dots$ indexeket úgy, hogy $|a_{n_k} - L| < \frac{1}{k}$ minden $k \ge 1$-re. A rendőrelv szerint $a_{n_k} \to L$, tehát $L$ valóban sűrűsödési érték. $\blacksquare$

---

### b) A $\lim_{x \to 0}\frac{\sin x}{x} = 1$ határérték és a trigonometrikus/arkusz deriváltak

#### 1. A $\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$ nevezetes határérték bizonyítása

> **Tétel.** $\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$.

*Bizonyítás:*
Tekintsük először a $0 < x < \frac{\pi}{2}$ esetet az origó középpontú egységkörben! Legyen $O = (0, 0)$, $A = (1, 0)$, $P = (\cos x, \sin x)$ az $x$ radián ívhez tartozó pont, és $T = (1, \operatorname{tg} x)$ az $OP$ félegyenes metszéspontja az $A$-ban húzott körérintővel.

Az $OAP$ háromszög benne foglaltatik az $OAP$ körcikkben, amely benne foglaltatik az $OAT$ derékszögű háromszögben. Területeik rendre:
$$T_{OAP\triangle} = \frac{1 \cdot \sin x}{2}, \qquad T_{OAP\text{ körcikk}} = \frac{1^2 \cdot x}{2}, \qquad T_{OAT\triangle} = \frac{1 \cdot \operatorname{tg} x}{2}.$$
A tartalmazásból (vagy konvex alakzatok kerületeivel: $\sin x < x < \operatorname{tg} x$):
$$\sin x < x < \operatorname{tg} x = \frac{\sin x}{\cos x} \qquad \left(0 < x < \frac{\pi}{2}\right).$$
Osszuk el a pozitív $\sin x$ számmal, majd vegyük a pozitív számok reciprokait (ami megfordítja az egyenlőtlenségek irányát):
$$1 < \frac{x}{\sin x} < \frac{1}{\cos x} \implies \cos x < \frac{\sin x}{x} < 1.$$
Mivel $\cos$ folytonos a $0$-ban, $\lim_{x \to 0+0} \cos x = \cos 0 = 1$. A **rendőrelv** szerint:
$$\lim_{x \to 0 + 0} \frac{\sin x}{x} = 1.$$
Végül vegyük észre, hogy $x \mapsto \frac{\sin x}{x}$ páros függvény: $\frac{\sin(-x)}{-x} = \frac{-\sin x}{-x} = \frac{\sin x}{x}$ ($x \neq 0$). Ezért $x \to 0 - 0$ esetén a $-x \to 0 + 0$ helyettesítéssel a bal oldali határérték is $1$:
$$\lim_{x \to 0 - 0} \frac{\sin x}{x} = 1 \implies \lim_{x \to 0} \frac{\sin x}{x} = 1. \qquad \blacksquare$$

*Segédhatárérték:* A $1 - \cos h = 2\sin^2\frac{h}{2}$ félszögazonossággal:
$$\lim_{h \to 0} \frac{\cos h - 1}{h} = \lim_{h \to 0} \left(-\sin\frac{h}{2} \cdot \frac{\sin\frac{h}{2}}{\frac{h}{2}}\right) = -0 \cdot 1 = 0.$$

#### 2. A $\sin x$, $\cos x$ és $\operatorname{tg} x$ deriváltja

1. **$f(x) = \sin x$ ($x \in \mathbb{R}$):** A $\sin(x + h) = \sin x \cos h + \cos x \sin h$ addíciós képlettel:
   $$\begin{aligned}
   \frac{\sin(x + h) - \sin x}{h} &= \frac{\sin x \cos h + \cos x \sin h - \sin x}{h} \\
   &= \cos x \cdot \frac{\sin h}{h} + \sin x \cdot \frac{\cos h - 1}{h} \xrightarrow{h \to 0} \cos x \cdot 1 + \sin x \cdot 0 = \cos x.
   \end{aligned}$$
   Tehát $(\sin x)' = \cos x$ minden $x \in \mathbb{R}$-re.

2. **$g(x) = \cos x$ ($x \in \mathbb{R}$):** A $\cos x = \sin\left(\frac{\pi}{2} - x\right)$ azonosságra alkalmazva a láncszabályt:
   $$(\cos x)' = \cos\!\left(\frac{\pi}{2} - x\right) \cdot (-1) = -\sin x.$$
   *(Közvetlenül a differenciahányadosból is: $\frac{\cos(x+h)-\cos x}{h} = \cos x\frac{\cos h - 1}{h} - \sin x\frac{\sin h}{h} \to -\sin x$.)*

3. **$h(x) = \operatorname{tg} x = \dfrac{\sin x}{\cos x}$ ($x \neq \frac{\pi}{2} + k\pi$, $k \in \mathbb{Z}$):** A hányadosszabállyal:
   $$(\operatorname{tg} x)' = \frac{(\sin x)'\cos x - \sin x(\cos x)'}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} = 1 + \operatorname{tg}^2 x.$$

#### 3. Az $\arcsin x$ és $\operatorname{arctg} x$ deriváltja (az inverz függvény deriválási szabályával)

*(Emlékeztető: ha $\varphi$ szigorúan monoton és folytonos egy intervallumon, belső $y_0$ pontban differenciálható és $\varphi'(y_0) \neq 0$, akkor $x_0 = \varphi(y_0)$-ban $(\varphi^{-1})'(x_0) = \dfrac{1}{\varphi'(\varphi^{-1}(x_0))}$.)*

1. **$u(x) = \arcsin x$, $x \in (-1, 1)$:**
   Az $\arcsin : [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ a $\varphi(y) = \sin y$ függvény $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$-re vett szigorúan növekedő, folytonos szűkítésének inverze. Ha $x \in (-1, 1)$, akkor $y = \arcsin x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ belső pont, ahol $\varphi'(y) = \cos y > 0$. Mivel $\cos y = +\sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$ (a $\cos y > 0$ előjel miatt), az inverz függvény deriválási szabálya szerint:
   $$(\arcsin x)' = \frac{1}{\cos(\arcsin x)} = \frac{1}{\sqrt{1 - x^2}} \qquad \bigl(x \in (-1, 1)\bigr).$$

2. **$v(x) = \operatorname{arctg} x$, $x \in \mathbb{R}$:**
   Az $\operatorname{arctg} : \mathbb{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ a $\psi(y) = \operatorname{tg} y$ függvény $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$-re vett szigorúan növekedő, folytonos szűkítésének inverze. Minden $x \in \mathbb{R}$ esetén $y = \operatorname{arctg} x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ belső pont, és $\psi'(y) = 1 + \operatorname{tg}^2 y \ge 1 > 0$. Az inverz függvény deriválási szabálya alapján:
   $$(\operatorname{arctg} x)' = \frac{1}{1 + \operatorname{tg}^2(\operatorname{arctg} x)} = \frac{1}{1 + x^2} \qquad (x \in \mathbb{R}). \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — miért nem szabad L'Hospital-szabállyal bizonyítani $\lim_{x \to 0}\frac{\sin x}{x} = 1$-et?**
- A $\sin' x = \cos x$ képlet levezetésében pontosan a $\lim_{x \to 0} \frac{\sin x}{x} = 1$ határértéket használjuk fel! Ha ezt a határértéket a L'Hospital-szabállyal „bizonyítanánk” ($\frac{\cos x}{1} \to 1$), az **körben forgó érvelés** (circulus vitiosus) volna.
- Az $\arcsin$ végpontjaiban ($x = \pm 1$) azért nincs véges (egyoldali) derivált, mert ott $y = \pm \frac{\pi}{2}$, ahol $\sin'(y) = \cos(\pm\frac{\pi}{2}) = 0$ (az inverz grafikonjának függőleges az érintője).
:::

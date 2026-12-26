# Minta vizsga 10 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #10 | Lefedett vizsgatételek: 3 (kieg.), 20, 33 (1. rész), 40 (2. rész), 43)*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** páros szimmetria, kétoldali $+\infty$ határérték izolált függvényértékkel, lokális minimumhelyek, konvexitás félig zárt intervallumon, infimum vs. minimum, szuprémum, monoton sorozatok konvergenciatétele, faktoriális növekedési rendje ($4^n/n!$), mértani sor, divergens sorok összege, hatványexponenciális deriválás ($x^x$), Darboux-tétel és $\operatorname{sgn}$, nevezetes trigonometrikus határérték ($\sin(4x)/\sin(7x)$), $\log(1 + x)$ Taylor-polinomja, Weierstrass-tétel pozitív alsó korlátra zárt intervallumon.
- **Egyenlőtlenségek, $e$ irracionalitása és Darboux-tétel:** Bernoulli-egyenlőtlenség természetes és racionális kitevőre (teljes indukcióval és számtani–mértani középpel), Fourier bizonyítása az $e$ irracionalitására, a Darboux-tétel bizonyítása és az $x^2 \sin\frac{1}{x}$ példa nem folytonos deriváltra.
- **Szöveges szélsőérték-feladat:** költségminimalizálás zárt intervallumon (Weierstrass-tétel és Fermat-elv, a Fermat–Snellius-törvény analógiája).
- **Inverz folytonossága, monoton függvények szakadásai és $\log(1 + x)$ Maclaurin-sorfejtése:** szigorúan monoton, folytonos függvény inverzének folytonossága, monoton függvény féloldali határértékei és szakadási helyeinek megszámlálhatósága, valamint $\log(1 + x)$ sorfejtése $(-1, 1]$-en Lagrange- és Cauchy-féle maradéktaggal.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f$ függvényre vonatkoznak, míg az 1/f–1/o kérdések az ábrától függetlenek.

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **I** | **1/f** | **C** ($5/2$) | **1/k** | **$x^x(\log x + 1)$** |
| **1/b** | **D** ($+\infty$) | **1/g** | **I** | **1/l** | **N** |
| **1/c** | **D** ($3$) | **1/h** | **A** ($0$) | **1/m** | **B** ($4/7$) |
| **1/d** | **I** | **1/i** | **B** ($2/3$) | **1/n** | **D** ($1/3$) |
| **1/e** | **E** (N.L.) | **1/j** | **N** | **1/o** | **I** |

*Részletes indoklások:*

- **1/a — I (igen).** Az $f$ függvény értelmezési tartománya szimmetrikus az origóra ($\mathbb{R}$), és a grafikon — az $x = 0$-beli $f(0) = 0$ pontot is beleértve — tengelyesen szimmetrikus az $y$-tengelyre, azaz minden $x \in \mathbb{R}$-re $f(-x) = f(x)$. Tehát $f$ páros függvény.

- **1/b — D ($+\infty$).** Az ábráról leolvasható, hogy mindkét oldalról $0$-hoz tartva a függvényértékek minden határon túl nőnek: $\lim_{x \to 0 - 0} f(x) = +\infty$ és $\lim_{x \to 0 + 0} f(x) = +\infty$. Mivel a határérték nem függ az $f(0) = 0$ pontbeli értéktől, a kétoldali határérték létezik és $+\infty$.

- **1/c — D ($3$).** A $(-2, 2)$ intervallumon pontosan **három** lokális minimumhely van:
  - $x = -1$ ($f(-1) = 1$, a $(-2, 0)$ környezetben minden $x \neq -1$-re $f(x) > 1$);
  - $x = 1$ ($f(1) = 1$, a $(0, 2)$ környezetben minden $x \neq 1$-re $f(x) > 1$);
  - **$x = 0$** ($f(0) = 0$, és minden $x \neq 0$ pontban $f(x) \ge 1 > 0 = f(0)$, tehát $x = 0$ szigorú lokális — sőt abszolút — minimumhely, annak ellenére, hogy $f$ itt nem folytonos!).

- **1/d — I (igen).** A $(0, 2]$ intervallumon a grafikon minden pontban felfelé nyíló, folytonos, konvex ív (az ábrázolt $f(x) = \frac{1}{4x^2} + \frac{x^2}{4} + \frac{1}{2}$ függvényre $f''(x) = \frac{3}{2x^4} + \frac{1}{2} > 0$ minden $x > 0$-ra), minden húrja a grafikon fölött halad. *(Fontos: a $[0, 2]$ zárt intervallumon már NEM volna konvex a $0$-beli pólus miatt, de a $0$ nincs benne a $(0, 2]$ intervallumban!)*

- **1/e — E (N.L.).** A $(0, 1)$ nyílt intervallumon $f$ szigorúan monoton csökken, $f(x) > 1$ minden $x \in (0, 1)$-re, és $\lim_{x \to 1 - 0} f(x) = 1$. Így $\inf_{x \in (0, 1)} f(x) = 1$, azonban az $1$ értéket $f$ a $(0, 1)$ intervallumon **nem veszi fel** (csak az $x = 1 \notin (0, 1)$ pontban), ezért a minimum **nem létezik**.

- **1/f — C ($\dfrac{5}{2}$).** Átalakítással ($n \in \mathbb{N}^+$):
  $$\frac{5n}{2n + 1} = \frac{5}{2} - \frac{5}{2(2n + 1)}.$$
  A sorozat szigorúan monoton növekedő, minden tagja kisebb $\frac{5}{2}$-nél, és $\lim_{n \to \infty}\frac{5n}{2n + 1} = \frac{5}{2}$, tehát a halmaz legkisebb felső korlátja (szuprémuma) $\frac{5}{2}$.

- **1/g — I (igen).** Ez pontosan a **monoton sorozatok konvergenciatétele**: minden felülről korlátos, monoton növekedő valós számsorozat konvergens, és határértéke $\sup\{a_n : n \in \mathbb{N}\}$.

- **1/h — A ($0$).** A faktoriális gyorsabban nő minden exponenciális függvénynél ($k^n \ll n!$): például $n \ge 8$ esetén minden lépésben legalább felére csökken, hiszen $\frac{a_{n+1}}{a_n} = \frac{4}{n + 1} \le \frac{4}{9} < \frac{1}{2}$, tehát $0 < \frac{4^n}{n!} \le \frac{4^8}{8!}\left(\frac{1}{2}\right)^{n-8} \to 0$. *(Az $e^4 = \sum_{n=0}^{\infty}\frac{4^n}{n!}$ sorfejtésre hivatkozni körben forgó érvelés volna: annak bizonyítása éppen a $\frac{k^n}{n!} \to 0$ határértéket használja.)*

- **1/i — B ($\dfrac{2}{3}$).** Ez egy $a_0 = 1$ kezdőtagú, $q = -\frac{1}{2}$ hányadosú mértani sor. Mivel $|q| = \frac{1}{2} < 1$, a sor konvergens, és összege:
  $$\sum_{n=0}^{\infty} \left(-\frac{1}{2}\right)^n = \frac{1}{1 - \left(-\frac{1}{2}\right)} = \frac{1}{\frac{3}{2}} = \frac{2}{3}.$$

- **1/j — N (nem).** Két divergens sor összege lehet konvergens, mert a divergáló tagok kiolthatják egymást. Ellenpélda: $a_n = 1$ és $b_n = -1$ (vagy $a_n = \frac{1}{n}$ és $b_n = -\frac{1}{n}$); mindkét sor divergens, de $a_n + b_n = 0$, így a $\sum_{n=1}^{\infty} (a_n + b_n) = \sum_{n=1}^{\infty} 0 = 0$ sor konvergens.

- **1/k — $x^x(\log x + 1)$.** Írjuk át $e$-alapú exponenciális alakra ($x > 0$, ahol $\log$ a természetes logaritmus): $x^x = e^{x \log x}$. A lánc- és a szorzatszabály alkalmazásával:
  $$\bigl(x^x\bigr)' = \bigl(e^{x \log x}\bigr)' = e^{x \log x}\left(1 \cdot \log x + x \cdot \frac{1}{x}\right) = x^x(\log x + 1).$$

- **1/l — N (nem).** A **Darboux-tétel** szerint minden intervallumon differenciálható függvény deriváltja Darboux-tulajdonságú. Az $\operatorname{sgn}$ függvény viszont nem Darboux-tulajdonságú (például a $[-1, 1]$ intervallumon $\operatorname{sgn}(-1) = -1$ és $\operatorname{sgn}(1) = 1$, de a köztes $\frac{1}{2}$ értéket sehol nem veszi fel), így nem lehet deriváltfüggvény $\mathbb{R}$-en.

- **1/m — B ($\dfrac{4}{7}$).** A nevezetes $\lim_{u \to 0} \frac{\sin u}{u} = 1$ határértéket a számlálóra ($4x$) és a nevezőre ($7x$) is alkalmazva:
  $$\lim_{x \to 0} \frac{\sin(4x)}{\sin(7x)} = \lim_{x \to 0} \left(\frac{4}{7} \cdot \frac{\sin(4x)}{4x} \cdot \frac{7x}{\sin(7x)}\right) = \frac{4}{7} \cdot 1 \cdot 1 = \frac{4}{7}.$$

- **1/n — D ($\dfrac{1}{3}$).** Mivel $f(x) = \log(1 + x)$ esetén $f'(x) = (1 + x)^{-1}$, $f''(x) = -(1 + x)^{-2}$, $f'''(x) = 2(1 + x)^{-3}$, a $0$-beli deriváltak $f(0) = 0$, $f'(0) = 1$, $f''(0) = -1$, $f'''(0) = 2$. Így a $3$-adfokú Taylor-polinom:
  $$T_3(x) = x - \frac{x^2}{2} + \frac{2}{3!}x^3 = x - \frac{x^2}{2} + \frac{1}{3}x^3,$$
  vagyis az $x^3$ együtthatója $\frac{1}{3}$.

- **1/o — I (igen).** A **Weierstrass-tétel** szerint a korlátos, zárt $[0, 1]$ intervallumon folytonos $f$ függvény felveszi a globális minimumát valamely $x_0 \in [0, 1]$ pontban. Mivel $f(x_0) > 0$, a $c := f(x_0) > 0$ választással minden $x \in [0, 1]$ esetén $f(x) \ge c$ teljesül. *(Nyílt intervallumon ez már hamis lenne, pl. $f(x) = x$ a $(0, 1)$-en.)*

::: elmelet
**Elméleti háttér — tipikus beugró csapdák:**
- *Elszigetelt érték mint szélsőérték (1/c):* A lokális minimum definíciója nem követeli meg a folytonosságot! Ha $f(0) = 0$ és $0$ egy környezetében minden $x \neq 0$-ra $f(x) > 0$, akkor $x = 0$ szigorú lokális minimumhely.
- *Infimum vs. minimum (1/e):* Az infimum mindig létezik (alulról korlátos, nem üres halmazra), de minimum csak akkor, ha az infimum fel is vétetik a megadott tartományon.
- *Divergens sorok összege (1/j) és a Weierstrass-tétel következménye (1/o):* Két divergens sor kiolthatja egymást ($1 + (-1) = 0$); a korlátos zárt intervallumon folytonos, szigorúan pozitív függvény pedig mindig el van választva $0$-tól a felvett pozitív minimumával.
:::

---

## 2. feladat

a) Bizonyítsa be a Bernoulli-egyenlőtlenséget természetes kitevőre, továbbá a számtani–mértani közép segítségével mutassa meg a racionális kitevős $(1 + x)^r \le 1 + rx$ ($0 < r < 1$, $r \in \mathbb{Q}$, $x \ge -1$) változatot! *(5 pont)*

b) Az $e = \displaystyle\sum_{k=0}^{\infty} \frac{1}{k!}$ sor-előállítást felhasználva bizonyítsa be (Fourier módszerével), hogy az $e$ szám irracionális! *(5 pont)*

c) Mondja ki és bizonyítsa a Darboux-tételt (minden intervallumon differenciálható függvény deriváltja Darboux-tulajdonságú), és adjon példát olyan differenciálható függvényre, amelynek deriváltja nem folytonos! *(5 pont)*

**Megoldás.**

### a) A Bernoulli-egyenlőtlenség természetes és racionális kitevőre

> **Tétel (Bernoulli-egyenlőtlenség természetes kitevőre).** Minden $x \ge -1$ valós számra és minden $n \in \mathbb{N}^+$ esetén
> $$(1 + x)^n \ge 1 + nx.$$

*Bizonyítás (teljes indukcióval $n \in \mathbb{N}^+$-ra):*
- **Kezdőlépés ($n = 1$):** $(1 + x)^1 = 1 + 1 \cdot x$, egyenlőséggel teljesül.
- **Indukciós lépés:** Tegyük fel, hogy valamely $n \in \mathbb{N}^+$ esetén $(1 + x)^n \ge 1 + nx$. Mivel $x \ge -1$, ezért $1 + x \ge 0$, így ezzel szorozva az egyenlőtlenség iránya megmarad:
  $$(1 + x)^{n+1} = (1 + x)(1 + x)^n \ge (1 + x)(1 + nx) = 1 + (n + 1)x + nx^2 \ge 1 + (n + 1)x,$$
  mivel $nx^2 \ge 0$. A teljes indukció elve szerint az állítás minden $n \in \mathbb{N}^+$-ra igaz. $\blacksquare$

> **Tétel (racionális kitevős változat, $0 < r < 1$).** Ha $x \ge -1$ és $r \in \mathbb{Q}$, $0 < r < 1$, akkor
> $$(1 + x)^r \le 1 + rx$$
> (egyenlőség pontosan akkor áll, ha $x = 0$).

*Bizonyítás (a számtani–mértani közép egyenlőtlenségével):*
Írjuk fel $r$-et $r = \dfrac{p}{q}$ alakban, ahol $p, q \in \mathbb{N}^+$ és $0 < p < q$ (tehát $q - p \ge 1$).

- **1. eset ($x = -1$):** A bal oldal $(1 + (-1))^{p/q} = 0^{p/q} = 0$, a jobb oldal pedig $1 - \frac{p}{q} > 0$, így a szigorú $0 < 1 - \frac{p}{q}$ egyenlőtlenség teljesül.
- **2. eset ($x > -1$):** Ekkor $1 + x > 0$. Alkalmazzuk a számtani és a mértani közép közötti egyenlőtlenséget a következő $q$ darab pozitív valós számra ($p$ darab $(1 + x)$-re és $(q - p)$ darab $1$-esre):
  $$\underbrace{1 + x,\ 1 + x,\ \dots,\ 1 + x}_{p \text{ db}},\ \underbrace{1,\ 1,\ \dots,\ 1}_{q - p \text{ db}}.$$
  A mértani és a számtani közép közötti egyenlőtlenség szerint:
  $$\sqrt[q]{(1 + x)^p \cdot 1^{q - p}} \le \frac{p(1 + x) + (q - p) \cdot 1}{q}.$$
  A bal oldal definíció szerint éppen $(1 + x)^{p/q} = (1 + x)^r$, a jobb oldal pedig:
  $$\frac{p + px + q - p}{q} = \frac{q + px}{q} = 1 + \frac{p}{q}x = 1 + rx.$$
  Tehát valóban $(1 + x)^r \le 1 + rx$. Egyenlőség a számtani–mértani közép tételének feltétele szerint pontosan akkor áll, ha mind a $q$ szám egyenlő, vagyis $1 + x = 1 \iff x = 0$. $\blacksquare$

---

### b) Az $e$ szám irracionalitása (Fourier bizonyítása)

> **Tétel (Fourier).** Az $e$ szám irracionális, azaz $e \notin \mathbb{Q}$.

*Bizonyítás:*
1. **Először belátjuk, hogy $e$ nem egész szám ($2 < e < 3$):**
   Az $e = \sum_{k=0}^{\infty} \frac{1}{k!} = 1 + 1 + \frac{1}{2!} + \frac{1}{3!} + \dots$ sorból azonnal látszik, hogy $e > 1 + 1 = 2$. Másrészt minden $k \ge 1$ egészre $k! \ge 2^{k-1}$ (és $k \ge 3$-ra szigorúan $k! > 2^{k-1}$), ezért a mértani sor összegképletével:
   $$e = 1 + \sum_{k=1}^{\infty} \frac{1}{k!} < 1 + \sum_{k=1}^{\infty} \frac{1}{2^{k-1}} = 1 + \frac{1}{1 - \frac{1}{2}} = 3.$$
   Tehát $2 < e < 3$, így $e \notin \mathbb{Z}$.

2. **Indirekt feltevés és az $\alpha$ szám bevezetése:**
   Tegyük fel indirekt, hogy $e$ racionális, azaz $e = \dfrac{p}{q}$ alkalmas $p, q \in \mathbb{N}^+$ pozitív egészekkel. Mivel $e$ nem egész, ezért $q \ge 2$. Definiáljuk a következő számot:
   $$\alpha := q!\left(e - \sum_{k=0}^{q} \frac{1}{k!}\right).$$

3. **$\alpha$ egész szám:**
   Helyettesítsük be $e = \frac{p}{q}$-t:
   $$\alpha = q!\left(\frac{p}{q} - \sum_{k=0}^{q} \frac{1}{k!}\right) = p \cdot (q - 1)! - \sum_{k=0}^{q} \frac{q!}{k!}.$$
   Mivel minden $0 \le k \le q$ esetén $\frac{q!}{k!} = (k + 1)(k + 2)\cdots q$ egész szám (és $k = q$-ra $1$), továbbá $p(q - 1)! \in \mathbb{Z}$, ezért **$\alpha \in \mathbb{Z}$**.

4. **Másrészt $0 < \alpha < 1$:**
   Az $e = \sum_{k=0}^{\infty} \frac{1}{k!}$ sor-előállítást felhasználva:
   $$\alpha = q!\left(\sum_{k=0}^{\infty} \frac{1}{k!} - \sum_{k=0}^{q} \frac{1}{k!}\right) = \sum_{k=q+1}^{\infty} \frac{q!}{k!}.$$
   - Minden tagja szigorúan pozitív, ezért **$\alpha > 0$**.
   - Minden $k \ge q + 1$ esetén:
     $$\frac{q!}{k!} = \frac{1}{(q + 1)(q + 2)\cdots\bigl(q + (k - q)\bigr)} \le \frac{1}{(q + 1)^{k - q}},$$
     ráadásul minden $k \ge q + 2$ esetén **szigorú** ($<$) az egyenlőtlenség. Összegezve és a mértani sor összegképletét alkalmazva (mivel $\frac{1}{q+1} < 1$):
     $$\alpha = \sum_{k=q+1}^{\infty} \frac{q!}{k!} < \sum_{k=q+1}^{\infty} \frac{1}{(q + 1)^{k - q}} = \sum_{m=1}^{\infty} \frac{1}{(q + 1)^m} = \frac{\frac{1}{q + 1}}{1 - \frac{1}{q + 1}} = \frac{1}{q} < 1,$$
     hiszen $q \ge 2$.

5. **Ellentmondás:** Egyszerre kaptuk, hogy $\alpha \in \mathbb{Z}$ és $0 < \alpha < 1$, ami lehetetlen (a $0$ és az $1$ között nincs egész szám). Tehát indirekt feltevésünk hamis, azaz $e$ irracionális. $\blacksquare$

---

### c) A Darboux-tétel és példa nem folytonos deriváltra

> **Definíció.** A $g : I \to \mathbb{R}$ függvény **Darboux-tulajdonságú** az $I$ intervallumon, ha bármely $a, b \in I$ ($a < b$) esetén $g$ felvesz minden $g(a)$ és $g(b)$ közötti értéket az $(a, b)$ intervallumban.

> **Tétel (Darboux-tétel).** Ha $f$ differenciálható az $[a, b]$ intervallumon (a végpontokban féloldali értelemben), akkor $f'$ felvesz minden $f'_+(a)$ és $f'_-(b)$ közötti értéket az $(a, b)$ nyílt intervallumon. Következésképpen minden $I$ intervallumon differenciálható függvény deriváltja Darboux-tulajdonságú $I$-n.

*Bizonyítás:*
Tegyük fel, hogy $f'_+(a) < d < f'_-(b)$ (a fordított $f'_+(a) > d > f'_-(b)$ eset a $-f$ függvényre alkalmazva azonnal visszavezethető erre).

Tekintsük a következő segédfüggvényt az $[a, b]$ intervallumon:
$$g(x) := f(x) - dx \qquad (x \in [a, b]).$$
Ekkor $g$ differenciálható az $[a, b]$ intervallumon (tehát folytonos is rajta), és deriváltja $g'(x) = f'(x) - d$. A Weierstrass-tétel szerint $g$ felveszi a minimumát az $[a, b]$ korlátos zárt intervallum valamely $c \in [a, b]$ pontjában. Megmutatjuk, hogy $c$ belső pont, azaz $c \in (a, b)$:

- **Az $a$ nem minimumhely:** Mivel $g'_+(a) = f'_+(a) - d < 0$, a jobb oldali határérték előjeltartása szerint létezik olyan $\delta_1 > 0$, amelyre minden $x \in (a, a + \delta_1) \cap [a, b]$ esetén
  $$\frac{g(x) - g(a)}{x - a} < 0.$$
  Mivel $x - a > 0$, ebből $g(x) < g(a)$ következik, tehát $a$ nem lehet minimumhely.
- **A $b$ sem minimumhely:** Mivel $g'_-(b) = f'_-(b) - d > 0$, a bal oldali határérték előjeltartása szerint létezik olyan $\delta_2 > 0$, amelyre minden $x \in (b - \delta_2, b) \cap [a, b]$ esetén
  $$\frac{g(x) - g(b)}{x - b} > 0.$$
  Mivel $x - b < 0$, a szorzás megfordítja az egyenlőtlenséget: $g(x) < g(b)$, tehát $b$ sem lehet minimumhely.

Ebből következik, hogy $c \in (a, b)$ belső pont, ahol $g$-nek lokális minimuma van és $g$ differenciálható. A **Fermat-tétel** alapján $g'(c) = 0$, azaz
$$f'(c) - d = 0 \implies f'(c) = d. \qquad \blacksquare$$

**Példa differenciálható függvényre, amelynek deriváltja nem folytonos:**
Legyen
$$f(x) = \begin{cases} x^2 \sin\!\dfrac{1}{x}, & \text{ha } x \neq 0, \\ 0, & \text{ha } x = 0. \end{cases}$$

1. **Differenciálhatóság $x \neq 0$-ban:** A szorzat- és láncszabály szerint
   $$f'(x) = 2x \sin\frac{1}{x} + x^2 \cos\frac{1}{x} \cdot \left(-\frac{1}{x^2}\right) = 2x\sin\frac{1}{x} - \cos\frac{1}{x}.$$
2. **Differenciálhatóság $x = 0$-ban:** A derivált definíciója alapján
   $$f'(0) = \lim_{x \to 0} \frac{f(x) - f(0)}{x - 0} = \lim_{x \to 0} \frac{x^2 \sin\frac{1}{x}}{x} = \lim_{x \to 0} x \sin\frac{1}{x} = 0,$$
   mivel $\left|x \sin\frac{1}{x}\right| \le |x| \to 0$ (rendőrelv). Így $f$ a teljes $\mathbb{R}$-en differenciálható.
3. **$f'$ nem folytonos $x = 0$-ban:** Ha $x \to 0$, akkor $2x\sin\frac{1}{x} \to 0$, viszont a $-\cos\frac{1}{x}$ tagnak nincs határértéke a $0$-ban, hiszen például az $x_n = \frac{1}{2n\pi} \to 0$ sorozaton $f'(x_n) = -1 \to -1$, míg az $y_n = \frac{1}{(2n + 1)\pi} \to 0$ sorozaton $f'(y_n) = 1 \to 1$. Az átviteli elv alapján $\lim_{x \to 0} f'(x)$ nem létezik, tehát $f'$ szakad a $0$ pontban (mégis Darboux-tulajdonságú!). $\blacksquare$

::: elmelet
**Elméleti háttér — miért erős a Darboux-tétel és a Fourier-trükk?**
- *Fourier bizonyítása (2/b):* A $q!$-sal való szorzás egyszerre teszi egésszé az $e$ racionális alakját és az első $q + 1$ tagot, míg a maradéksor a $\frac{1}{q+1}$ hányadosú mértani sorral könnyen $1/q$ alá becsülhető.
- *Darboux-tétel (2/c):* A tétel kizárja, hogy egy derivált függvénynek ugrásos (elsőfajú) szakadása legyen; ha egy derivált szakad (mint $2x\sin\frac{1}{x} - \cos\frac{1}{x}$ a $0$-ban), akkor csak másodfajú, oszcilláló szakadása lehet.
:::

---

## 3. feladat

Egy egyenes folyó egyik partján áll egy erőmű ($A$ pont), a folyó túlpartján, folyásirányban $10\text{ km}$-rel lejjebb pedig egy gyár ($B$ pont). A folyó szélessége mindenhol $2\text{ km}$. Elektromos kábelt kell fektetni az erőműtől a gyárig. A víz alatti kábel fektetése $5\text{ millió Ft/km}$, a szárazföldi kábel fektetése pedig $3\text{ millió Ft/km}$ költséggel jár. A folyó túlpartján az erőművel szemközti $C$ ponttól milyen távolságra ($P$ pontban) érjen partot a kábel, hogy a teljes kivitelezési költség a legkisebb legyen? Mennyi a minimális költség? *(10 pont)*

**Megoldás.**

**Válasz:** A kábelnek a $C$ ponttól folyásirányban **$x = 1{,}5\text{ km}$** távolságra kell partot érnie, ekkor a minimális teljes kivitelezési költség **$38\text{ millió Ft}$**.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95]
  % Folyó sávja
  \fill[blue!10] (-0.8, 0) rectangle (8.8, 2);
  \draw[thick, blue!50!black] (-0.8, 0) -- (8.8, 0);
  \draw[thick, blue!50!black] (-0.8, 2) -- (8.8, 2);
  \node[blue!60!black] at (6.8, 1) {\footnotesize Folyó ($2\text{ km}$)};

  % Merőleges AC szakasz és derékszög
  \draw[dashed, black!70] (0, 0) -- (0, 2);
  \draw[black!70] (0, 1.78) -- (0.22, 1.78) -- (0.22, 2);
  \node[left] at (0, 1) {\footnotesize $2$};

  % Optimális kábel útvonal A -> P -> B
  \draw[very thick, red!80!black] (0, 0) -- (1.8, 2);
  \draw[very thick, red!80!black] (1.8, 2) -- (7.6, 2);
  \node[below right, red!75!black] at (0.95, 0.92) {\footnotesize $\sqrt{4 + x^2}$};
  \node[below, red!75!black] at (4.7, 1.92) {\footnotesize $10 - x$};

  % Távolságok a túlparton
  \draw[<->, black!75] (0, 2.45) -- (1.8, 2.45) node[midway, above] {\footnotesize $x = 1{,}5\text{ km}$};
  \draw[<->, black!75] (1.8, 2.45) -- (7.6, 2.45) node[midway, above] {\footnotesize $10 - x = 8{,}5\text{ km}$};

  % Pontok
  \fill[black] (0, 0) circle (2.3pt) node[below] {\footnotesize $A$ (erőmű)};
  \fill[black] (0, 2) circle (2.3pt) node[above left] {\footnotesize $C$};
  \fill[red!80!black] (1.8, 2) circle (2.3pt) node[above] {\footnotesize $P_{\text{opt}}$};
  \fill[black] (7.6, 2) circle (2.3pt) node[above right] {\footnotesize $B$ (gyár)};
\end{tikzpicture}
\end{adjustbox}
\end{center}

*Levezetés:*

1. **A célfüggvény és értelmezési tartományának felállítása:**
   Jelölje $x$ a $C$ és $P$ pontok távolságát kilométerben, a $C \to B$ irányban mérve. Nyilván elég az $x \in [0, 10]$ zárt intervallumot vizsgálni (ha $x < 0$ lenne, akkor mind a vízi, mind a szárazföldi szakasz hosszabb lenne, mint $x = 0$ esetén; ha $x > 10$ lenne, akkor a vízi szakasz is hosszabb volna $x = 10$-hez képest, és még vissza is kellene menni a parton).
   - Az $ACP$ derékszögű háromszögből a Pitagorasz-tétel szerint a víz alatti szakasz hossza:
     $$|AP| = \sqrt{2^2 + x^2} = \sqrt{4 + x^2}\text{ km}.$$
   - A szárazföldi szakasz hossza:
     $$|PB| = 10 - x\text{ km}.$$
   A teljes kivitelezési költség (millió forintban):
   $$K(x) = 5\sqrt{4 + x^2} + 3(10 - x) = 5(4 + x^2)^{1/2} + 30 - 3x \qquad \bigl(x \in [0, 10]\bigr).$$

2. **A stacionárius pont meghatározása:**
   A $K$ függvény folytonos a $[0, 10]$ korlátos zárt intervallumon, és differenciálható a $(0, 10)$ nyílt intervallumon. A láncszabállyal:
   $$K'(x) = 5 \cdot \frac{1}{2}(4 + x^2)^{-1/2} \cdot 2x - 3 = \frac{5x}{\sqrt{4 + x^2}} - 3.$$
   Keressük a $K'(x) = 0$ egyenlet megoldásait $(0, 10)$-ben:
   $$\frac{5x}{\sqrt{4 + x^2}} = 3 \iff 5x = 3\sqrt{4 + x^2}.$$
   Mivel $x > 0$ esetén mindkét oldal pozitív, a négyzetre emelés ekvivalens átalakítás:
   $$25x^2 = 9(4 + x^2) \iff 25x^2 = 36 + 9x^2 \iff 16x^2 = 36 \iff x^2 = \frac{9}{4} \iff x = \frac{3}{2} = 1{,}5.$$
   Mivel $1{,}5 \in (0, 10)$, ez az egyetlen belső stacionárius pont.

3. **Globális minimum igazolása és a minimális költség kiszámítása:**
   A Weierstrass- és Fermat-tétel szerint a $[0, 10]$ zárt intervallumon a globális minimum a belső stacionárius pontban vagy a végpontok egyikében lép fel. Hasonlítsuk össze a függvényértékeket:
   - $K(0) = 5\sqrt{4} + 3 \cdot 10 = 10 + 30 = 40\text{ millió Ft}$;
   - $K(1{,}5) = 5\sqrt{4 + 2{,}25} + 3(10 - 1{,}5) = 5\sqrt{6{,}25} + 3 \cdot 8{,}5 = 5 \cdot 2{,}5 + 25{,}5 = 12{,}5 + 25{,}5 = \mathbf{38\text{ millió Ft}}$;
   - $K(10) = 5\sqrt{4 + 100} + 0 = 5\sqrt{104} \approx 50{,}99\text{ millió Ft}$.

   *(Második deriválttal is ellenőrizhető: $K''(x) = \frac{20}{(4 + x^2)^{3/2}} > 0$ minden $x \in [0, 10]$-re, így $K$ szigorúan konvex, és $x = 1{,}5$ az egyetlen abszolút minimumhely.)*

   Tehát a legkisebb költség **$38\text{ millió Ft}$**, amelyet $x = 1{,}5\text{ km}$ partot érési távolság mellett érünk el.

::: elmelet
**Elméleti háttér — a Fermat–Snellius-elv (fénytörési analógia).**
A $K'(x) = 0$ egyenletből $\frac{x}{\sqrt{4 + x^2}} = \frac{3}{5}$ adódik. Ha $\vartheta$ a kábel és a partra merőleges $AC$ egyenes bezárt szöge, akkor $\sin\vartheta = \frac{3}{5} = \frac{c_{\text{szárazföld}}}{c_{\text{víz}}}$: a költségminimalizálás pontosan a fénytörés Snellius–Descartes-törvényének felel meg! Érdemes megfigyelni, hogy az optimális $x = 1{,}5\text{ km}$ érték nem függ a gyár $10\text{ km}$-es távolságától, amíg ez a távolság legalább $1{,}5\text{ km}$.
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a korlátos zárt intervallumon szigorúan monoton és folytonos függvény inverzének folytonosságára vonatkozó tételt! Bizonyítsa be továbbá, hogy egy nyílt intervallumon monoton függvénynek minden belső pontban léteznek véges féloldali határértékei, és legfeljebb megszámlálhatóan sok szakadási helye van! *(10 pont)*

b) Bizonyítsa be, hogy minden $x \in (-1, 1]$ esetén
$$\log(1 + x) = \sum_{k=1}^{\infty} (-1)^{k-1}\frac{x^k}{k}$$
(a $[0, 1]$ intervallumon Lagrange-, a $(-1, 0)$ intervallumon Cauchy-féle maradéktaggal), és adja meg a sor összegét $x = 1$ esetén! *(10 pont)*

**Megoldás.**

### a) Az inverz függvény folytonossága és monoton függvények szakadásai

#### 1. Az inverz függvény folytonossága

> **Tétel (az inverz függvény folytonossága).** Ha $f : [a, b] \to \mathbb{R}$ szigorúan monoton növekedő és folytonos az $[a, b]$ ($a < b$) korlátos zárt intervallumon, akkor:
> 1. $R(f) = [f(a), f(b)]$;
> 2. $f$ invertálható, azaz létezik $f^{-1} : [f(a), f(b)] \to [a, b]$;
> 3. $f^{-1}$ szigorúan monoton növekedő a $[f(a), f(b)]$ intervallumon;
> 4. $f^{-1}$ folytonos a $[f(a), f(b)]$ intervallumon.
>
> *(Szigorúan monoton csökkenő $f$ esetén $R(f) = [f(b), f(a)]$, és $f^{-1}$ szigorúan monoton csökkenő és folytonos.)*

*Bizonyítás:*
1. **Értékkészlet:** Mivel $f$ monoton növekedő $[a, b]$-n, $\min_{[a, b]} f = f(a)$ és $\max_{[a, b]} f = f(b)$. Mivel $f \in C[a, b]$, a Bolzano–Darboux-tétel alapján $f$ felvesz minden $f(a)$ és $f(b)$ közötti értéket, és más értéket nem vehet fel, tehát $R(f) = [f(a), f(b)]$.
2. **Invertálhatóság:** A szigorú monotonitásból azonnal következik az injektivitás (ha $x_1 < x_2$, akkor $f(x_1) < f(x_2)$, így $f(x_1) \neq f(x_2)$). Az 1. pont szerint $f$ szürjektív az $[f(a), f(b)]$ halmazra, tehát bijektív, és létezik $f^{-1} : [f(a), f(b)] \to [a, b]$.
3. **$f^{-1}$ szigorú monotonitása:** Legyen $y_1, y_2 \in [f(a), f(b)]$, $y_1 < y_2$, és legyen $x_1 = f^{-1}(y_1)$, $x_2 = f^{-1}(y_2)$. Ha $x_1 \ge x_2$ volna, akkor $f$ monoton növekedése miatt $y_1 = f(x_1) \ge f(x_2) = y_2$ következne, ami ellentmond az $y_1 < y_2$ feltevésnek. Tehát $x_1 < x_2$, vagyis $f^{-1}(y_1) < f^{-1}(y_2)$.
4. **$f^{-1}$ folytonossága:**
   - *Belső pontban:* Legyen $y_0 \in \bigl(f(a), f(b)\bigr)$, és $x_0 = f^{-1}(y_0) \in (a, b)$. Legyen $\varepsilon > 0$ tetszőleges; feltehetjük, hogy $\varepsilon$ elég kicsi ahhoz, hogy $a < x_0 - \varepsilon$ és $x_0 + \varepsilon < b$ teljesüljön (mert ha egy kisebb $\varepsilon_1 \le \varepsilon$ számra teljesül az $|f^{-1}(y) - x_0| < \varepsilon_1$ becslés, akkor $\varepsilon$-ra is igaz). Mivel $f$ szigorúan monoton növekedő:
     $$f(x_0 - \varepsilon) < f(x_0) = y_0 < f(x_0 + \varepsilon).$$
     Válasszuk a következő pozitív számot:
     $$\delta := \min\bigl\{f(x_0 + \varepsilon) - y_0,\ y_0 - f(x_0 - \varepsilon)\bigr\} > 0.$$
     Ha $y \in [f(a), f(b)]$ és $|y - y_0| < \delta$, akkor
     $$f(x_0 - \varepsilon) \le y_0 - \delta < y < y_0 + \delta \le f(x_0 + \varepsilon).$$
     Alkalmazva a szigorúan monoton növekedő $f^{-1}$ függvényt az egyenlőtlenség-láncra:
     $$x_0 - \varepsilon < f^{-1}(y) < x_0 + \varepsilon \implies \bigl|f^{-1}(y) - f^{-1}(y_0)\bigr| < \varepsilon.$$
     Tehát $f^{-1}$ folytonos $y_0$-ban.
   - *Végpontokban:* Például $y_0 = f(a)$ (azaz $x_0 = a$) esetén tetszőleges $\varepsilon > 0$-ra (a fentiekhez hasonlóan feltehető, hogy $\varepsilon < b - a$) válasszuk $\delta := f(a + \varepsilon) - f(a) > 0$-t. Ha $y \in [f(a), f(a) + \delta)$, akkor $f(a) \le y < f(a + \varepsilon)$, amiből $a \le f^{-1}(y) < a + \varepsilon$, tehát $f^{-1}$ jobbról folytonos $f(a)$-ban. A $y_0 = f(b)$ bal oldali folytonossága ugyanígy igazolható $\delta := f(b) - f(b - \varepsilon) > 0$ választással. $\blacksquare$

---

#### 2. Monoton függvények féloldali határértékei és szakadási helyei

> **Tétel (monoton függvény féloldali határértékei).** Ha $f$ monoton a $(c, d)$ nyílt intervallumon, akkor minden $a \in (c, d)$ belső pontban léteznek véges féloldali határértékei. Monoton növekedő $f$ esetén:
> $$f(a - 0) = \sup_{x \in (c, a)} f(x) \le f(a) \le \inf_{x \in (a, d)} f(x) = f(a + 0).$$

*Bizonyítás (monoton növekedő eset; a csökkenő eset $-f$-re visszavezethető):*
- *Bal oldali határérték:* Tekintsük a $H_- = \{f(x) : c < x < a\}$ halmazt. Mivel $c < a$, $H_-$ nem üres, és a monoton növekedés miatt $f(a)$ felső korlátja $H_-$-nak. A teljességi axióma szerint létezik a véges
  $$L_- := \sup H_- \le f(a).$$
  Legyen $\varepsilon > 0$ tetszőleges. A szuprémum $\varepsilon$-os jellemzése szerint létezik olyan $x_1 \in (c, a)$, amelyre $L_- - \varepsilon < f(x_1) \le L_-$. Legyen $\delta := a - x_1 > 0$. Minden $x \in (a - \delta, a) = (x_1, a)$ esetén a monotonitás és a szuprémum tulajdonsága miatt
  $$L_- - \varepsilon < f(x_1) \le f(x) \le L_- < L_- + \varepsilon \implies |f(x) - L_-| < \varepsilon.$$
  Így $\lim_{x \to a - 0} f(x) = L_- = \sup_{x \in (c, a)} f(x)$.
- *Jobb oldali határérték:* Ugyanígy a $H_+ = \{f(x) : a < x < d\}$ halmaz nem üres és alulról korlátos $f(a)$-val, tehát létezik a véges $L_+ := \inf H_+ \ge f(a)$. Adott $\varepsilon > 0$-hoz van $x_2 \in (a, d)$, hogy $L_+ \le f(x_2) < L_+ + \varepsilon$; ekkor $\delta := x_2 - a > 0$ választással minden $x \in (a, a + \delta)$-ra $L_+ \le f(x) \le f(x_2) < L_+ + \varepsilon$, azaz $\lim_{x \to a + 0} f(x) = L_+$. $\blacksquare$

> **Tétel (monoton függvény szakadási helyeinek megszámlálhatósága).** Egy $(c, d)$ nyílt intervallumon monoton $f$ függvénynek legfeljebb megszámlálhatóan sok szakadási helye van $(c, d)$-ben.

*Bizonyítás (monoton növekedő eset):*
Jelölje $S \subset (c, d)$ az $f$ szakadási helyeinek halmazát. Ha $a \in S$, akkor az előző tétel szerint $f(a - 0) \le f(a) \le f(a + 0)$, és mivel $f$ nem folytonos $a$-ban, ezek nem lehetnek mind egyenlők, tehát
$$f(a - 0) < f(a + 0).$$
Így a $J_a := \bigl(f(a - 0),\, f(a + 0)\bigr)$ nyílt intervallum nem üres. A racionális számok sűrűsége miatt minden $a \in S$ pontra választhatunk egy-egy $r(a) \in J_a \cap \mathbb{Q}$ racionális számot.

Megmutatjuk, hogy az $r : S \to \mathbb{Q}$ leképezés **injektív**. Legyenek $a, a' \in S$ és $a < a'$. Válasszunk egy tetszőleges $x \in (a, a')$ pontot. Az előző tétel definíciója (infimum, ill. szuprémum) miatt:
$$f(a + 0) = \inf_{t \in (a, d)} f(t) \le f(x) \le \sup_{t \in (c, a')} f(t) = f(a' - 0).$$
Ebből következik, hogy a két nyílt intervallum diszjunkt ($J_a \cap J_{a'} = \emptyset$), tehát
$$r(a) < f(a + 0) \le f(a' - 0) < r(a') \implies r(a) \neq r(a').$$
Mivel $r : S \to \mathbb{Q}$ injektív leképezés a megszámlálható $\mathbb{Q}$ halmazba, $S$ a $\mathbb{Q}$ egy részhalmazával áll bijekcióban, így $S$ legfeljebb megszámlálható. $\blacksquare$

---

### b) A $\log(1 + x)$ függvény Maclaurin-sorfejtése a $(-1, 1]$ intervallumon

> **Tétel.** Minden $x \in (-1, 1]$ esetén teljesül:
> $$\log(1 + x) = \sum_{k=1}^{\infty} (-1)^{k-1}\frac{x^k}{k} = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots$$

*Bizonyítás:*

1. **Magasabb rendű deriváltak és a Taylor-polinom:**
   Legyen $f(x) = \log(1 + x)$ ($x > -1$). A függvény végtelenszer differenciálható $(-1, +\infty)$-en:
   $$\begin{aligned}
   f(x) &= \log(1 + x), & f(0) &= 0, \\
   f'(x) &= (1 + x)^{-1}, & f'(0) &= 1, \\
   f''(x) &= -(1 + x)^{-2}, & f''(0) &= -1, \\
   f'''(x) &= 2!(1 + x)^{-3}, & f'''(0) &= 2!.
   \end{aligned}$$
   Teljes indukcióval minden $k \ge 1$ egészre:
   $$f^{(k)}(x) = (-1)^{k-1}(k - 1)!\,(1 + x)^{-k}, \qquad f^{(k)}(0) = (-1)^{k-1}(k - 1)!.$$
   *(Indukciós lépés: deriválva $(-1)^{k-1}(k-1)!\cdot(-k)(1+x)^{-(k+1)} = (-1)^k k!(1+x)^{-(k+1)}$.)*

   Így az $a = 0$ pont körüli $n$-edfokú Taylor-polinom ($n \ge 1$):
   $$T_n(x) = f(0) + \sum_{k=1}^{n} \frac{f^{(k)}(0)}{k!} x^k = \sum_{k=1}^{n} \frac{(-1)^{k-1}(k - 1)!}{k!} x^k = \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k}.$$
   A sorfejtés igazolásához azt kell megmutatnunk, hogy az $R_n(x) = f(x) - T_n(x)$ maradéktag minden $x \in (-1, 1]$ esetén $0$-hoz tart, ha $n \to \infty$.

2. **1. eset: $x \in [0, 1]$ (Lagrange-féle maradéktaggal):**
   Ha $x = 0$, akkor $R_n(0) = 0 \to 0$. Ha $x \in (0, 1]$, akkor a Lagrange-maradéktagos Taylor-formula szerint létezik olyan $c_n = \theta_n x$ ($\theta_n \in (0, 1)$), amelyre:
   $$R_n(x) = \frac{f^{(n+1)}(\theta_n x)}{(n + 1)!} x^{n+1} = \frac{(-1)^n n!\,(1 + \theta_n x)^{-(n+1)}}{(n + 1)!} x^{n+1} = \frac{(-1)^n}{n + 1}\left(\frac{x}{1 + \theta_n x}\right)^{n+1}.$$
   Mivel $0 < x \le 1$ és $\theta_n > 0$, teljesül $0 < x \le 1 < 1 + \theta_n x$, tehát $0 < \dfrac{x}{1 + \theta_n x} < 1$. Innen:
   $$0 \le |R_n(x)| = \frac{1}{n + 1}\left(\frac{x}{1 + \theta_n x}\right)^{n+1} \le \frac{1}{n + 1}.$$
   Mivel $\lim_{n \to \infty} \frac{1}{n + 1} = 0$, a rendőrelv alapján $\lim_{n \to \infty} R_n(x) = 0$.

3. **2. eset: $x \in (-1, 0)$ (Cauchy-féle maradéktaggal):**
   *(Megjegyzés: itt a Lagrange-maradéktag $\theta_n$-től független becslése, $\left|\frac{x}{1 + \theta_n x}\right| < \frac{|x|}{1 - |x|}$, csak $|x| \le \frac{1}{2}$ esetén marad $\le 1$, ezért a $(-1, -1/2)$ nyílt tartományon nem ad konvergenciát — míg $x = -\frac{1}{2}$ esetén még igen, mert $\frac{1}{n+1} \to 0$.)*

   Alkalmazzuk a Cauchy-féle maradéktagot ($a = 0$): létezik olyan $d_n = \theta_n x \in (x, 0)$ (ahol $\theta_n \in (0, 1)$), amelyre:
   $$\begin{aligned}
   R_n(x) &= \frac{f^{(n+1)}(d_n)}{n!}(x - d_n)^n (x - 0) \\
          &= \frac{(-1)^n n!\,(1 + \theta_n x)^{-(n+1)}}{n!} (1 - \theta_n)^n x^{n+1} \\
          &= (-1)^n \frac{x}{1 + \theta_n x}\left(\frac{x(1 - \theta_n)}{1 + \theta_n x}\right)^n.
   \end{aligned}$$
   Mivel $x \in (-1, 0)$, írjuk $|x| = -x \in (0, 1)$. Mivel $0 < \theta_n < 1$ és $0 < |x| < 1$:
   - $1 + \theta_n x = 1 - \theta_n |x| > 1 - |x| = 1 + x > 0$;
   - $\theta_n |x| < \theta_n \implies 1 - \theta_n < 1 - \theta_n |x| \implies 0 < \dfrac{1 - \theta_n}{1 - \theta_n |x|} < 1$.

   Ezeket felhasználva $\theta_n$-től független felső becslést kapunk:
   $$|R_n(x)| = \frac{|x|}{1 - \theta_n |x|} \cdot |x|^n \left(\frac{1 - \theta_n}{1 - \theta_n |x|}\right)^n \le \frac{|x|}{1 + x} \cdot |x|^n.$$
   Mivel $0 < |x| < 1$, ezért $\lim_{n \to \infty} |x|^n = 0$, így a rendőrelv szerint $\lim_{n \to \infty} R_n(x) = 0$.

4. **Összegzés és az $x = 1$ speciális eset:**
   Mindkét esetben $R_n(x) \to 0$, tehát minden $x \in (-1, 1]$-re
   $$\log(1 + x) = \lim_{n \to \infty} T_n(x) = \sum_{k=1}^{\infty} (-1)^{k-1}\frac{x^k}{k}.$$
   Az **$x = 1$** helyettesítéssel megkapjuk a váltakozó előjelű harmonikus sor pontos összegét:
   $$\sum_{k=1}^{\infty} \frac{(-1)^{k-1}}{k} = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots = \mathbf{\log 2}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — az inverz folytonossága és a két maradéktag szerepe:**
- *Monoton függvények szakadásai (4/a):* A bizonyítás a racionális számok sűrűségét és megszámlálhatóságát ötvözi: minden ugrás egy-egy diszjunkt nyílt intervallumot „foglal le” az értéktengelyen, és minden ilyenbe jut külön racionális szám.
- *Lagrange vs. Cauchy maradéktag (4/b):* A $\log(1 + x)$ példája klasszikus illusztrációja annak, hogy a Cauchy-féle maradéktagban megjelenő $(1 - \theta_n)^n$ tényező ellensúlyozza a nevező $(1 - \theta_n |x|)^n$ csökkenését a $-1$-hez közeli pontokban, így a teljes $(-1, 1]$ konvergencia-intervallumon célhoz ér.
:::

# Minta vizsga 09 megoldások

*(I. Mat. B.Sc. Analízis 1 — generált minta vizsga #09 | Lefedett vizsgatételek: 13 (1. rész), 17 (1. rész), 21, 33 (2. rész), 35 (2. rész))*

Alapfogalmak és tételek a feladatsorhoz:

- **Függvénytulajdonságok grafikonról és fogalmi teszt:** megszüntethető szakadás, töréspont és differenciálhatóság, ferde aszimptota és $\lim f(x)/x$, inflexiós pont; végtelen sorok szükséges feltétele, abszolút konvergencia, teleszkopikus sor, konvex függvény szakadása zárt intervallum végpontjában, láncszabály, $f' \equiv 0$ nem összefüggő tartományon, nevezetes $e$-határérték, Hölder-konjugált kitevők, exponenciális törtsorozat határértéke, Cauchy–Bunyakovszkij-egyenlőtlenség.
- **Végtelen sorok, konvex függvények folytonossága és monotonitási tételek:** részletösszegek, Cauchy-kritérium, szükséges feltétel, harmonikus sor divergenciája; $h_{a,b}$ húrlemma és nyílt intervallumon konvex függvény folytonossága; Lagrange-középértéktétel alkalmazása monotonitásra és állandó függvényekre, második derivált próbája.
- **A differenciálszámítás alkalmazásai (gyakorlat):** gyökök számának felső becslése Rolle-tétellel, $\operatorname{arctg}$ $1$-Lipschitz-tulajdonsága Lagrange-tétellel, $\log(1 + x)$ polinomiális közrefogása monotonitással.
- **Átviteli elv, kompozíció és klasszikus egyenlőtlenségek lánca:** Heine-féle átviteli elv, összetett függvény határértéke (és ellenpélda a $g(x) \neq \gamma$ feltételre); súlyozott számtani–mértani, Young-, Hölder- és Cauchy–Bunyakovszkij-egyenlőtlenség bizonyítása.

---

## 1. feladat

Beugró teszt: az 1/a–1/e kérdések az ábrán megadott $f : \mathbb{R} \to \mathbb{R}$ függvényre vonatkoznak (amelynek $y = x - 1$ ferde aszimptotája $+\infty$-ben), míg az 1/f–1/o kérdések az ábrától függetlenek. *(A tananyag konvenciója szerint $\log$ a természetes, $e$-alapú logaritmust jelöli.)*

**Megoldás.**

**Összefoglaló válaszkulcs:**

| Feladat | Válasz | Feladat | Válasz | Feladat | Válasz |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1/a** | **C** ($2$) | **1/f** | **I** | **1/k** | **N** |
| **1/b** | **N** | **1/g** | **I** | **1/l** | **D** ($e^2$) |
| **1/c** | **A** (megszüntethető) | **1/h** | **B** ($\dfrac{1}{2}$) | **1/m** | **C** ($\dfrac{3}{2}$) |
| **1/d** | **C** ($1$) | **1/i** | **N** | **1/n** | **B** ($\dfrac{1}{5}$) |
| **1/e** | **I** | **1/j** | **$\cos x \cdot e^{\sin x}$** | **1/o** | **D** ($25$) |

*Részletes indoklások:*

- **1/a — C ($2$).** Az $x = 1$ pont mindkét oldaláról a görbe az $(1, 2)$ üres karikához tart. A határérték nem függ az elszigetelt $f(1) = 3$ függvényértéktől, így $\lim_{x \to 1} f(x) = 2$.

- **1/b — N (nem).** Az $x = 0$ pontban a grafikon ugyan folytonos ($f(0) = 3$), de éles töréspontja (csúcsa) van: a bal oldali érintő meredeksége pozitív ($f'_-(0) > 0$), míg a jobb oldali érintő meredeksége negatív ($f'_+(0) < 0$). Mivel $f'_-(0) \neq f'_+(0)$, a függvény nem differenciálható a $0$-ban.

- **1/c — A (megszüntethető).** Az $x = 1$ pontban létezik a véges kétoldali határérték ($\lim_{x \to 1} f(x) = 2 \in \mathbb{R}$), de nem egyezik meg a függvényértékkel ($f(1) = 3 \neq 2$). Tehát az $x = 1$ **megszüntethető szakadás** (az $f(1) := 2$ módosítással folytonossá tehető).

- **1/d — C ($1$).** Mivel az $y = 1 \cdot x - 1$ egyenes a függvény ferde aszimptotája $+\infty$-ben, definíció szerint $\lim_{x \to +\infty}\bigl(f(x) - (x - 1)\bigr) = 0$. Elosztva $x$-szel:
  $$\frac{f(x)}{x} = 1 - \frac{1}{x} + \frac{f(x) - (x - 1)}{x} \xrightarrow{x \to +\infty} 1 - 0 + 0 = 1.$$

- **1/e — I (igen).** A $(-2, 0)$ nyílt intervallumon a grafikon az $x = -1$ ponttól balra lefelé görbül (konkáv), jobbra felfelé görbül (konvex), és a görbe sima (vízszintes érintője van az $(-1, 2)$ pontban). Tehát az $x = -1 \in (-2, 0)$ inflexiós pontja $f$-nek.

- **1/f — I (igen).** Ez a végtelen sorok konvergenciájának **szükséges feltétele**: ha $s_n \to s \in \mathbb{R}$, akkor $a_n = s_n - s_{n-1} \to s - s = 0$.

- **1/g — I (igen).** Minden abszolút konvergens sor konvergens: a sorokra vonatkozó Cauchy-kritérium és az általánosított háromszög-egyenlőtlenség szerint minden $m \ge n \ge n_0$ esetén
  $$\left|\sum_{k=n}^{m} a_k\right| \le \sum_{k=n}^{m} |a_k| < \varepsilon,$$
  így a $\sum_{n=1}^{\infty} a_n$ sor is teljesíti a Cauchy-kritériumot, tehát konvergens.

- **1/h — B ($\dfrac{1}{2}$).** Teleszkopikus sor: parciális törtekre bontva $\frac{1}{(2n - 1)(2n + 1)} = \frac{1}{2}\left(\frac{1}{2n - 1} - \frac{1}{2n + 1}\right)$, így az $N$-edik részletösszeg
  $$s_N = \frac{1}{2}\sum_{n=1}^{N}\left(\frac{1}{2n - 1} - \frac{1}{2n + 1}\right) = \frac{1}{2}\left(1 - \frac{1}{2N + 1}\right) \xrightarrow{N \to \infty} \frac{1}{2}.$$

- **1/i — N (nem).** Nyílt intervallumon konvex függvény mindig folytonos, de zárt intervallum **végpontjában** felfelé ugorhat! Ellenpélda: $f(x) = 0$, ha $x \in (0, 1)$, és $f(0) = f(1) = 1$, amely konvex $[0, 1]$-en, de $0$-ban és $1$-ben nem folytonos.

- **1/j — $\cos x \cdot e^{\sin x}$.** A láncszabály szerint (külső függvény $e^u$, belső $u = \sin x$):
  $$\bigl(e^{\sin x}\bigr)' = e^{\sin x} \cdot (\sin x)' = \cos x \cdot e^{\sin x}.$$

- **1/k — N (nem).** A „$f' \equiv 0 \implies f$ konstans” tétel csak **intervallumon** (összefüggő tartományon) igaz! Az $\mathbb{R} \setminus \{0\}$ két különálló komponensből áll; ellenpélda $f(x) = \operatorname{sgn} x$ ($x \neq 0$), amelyre $f'(x) = 0$ minden $x \neq 0$-ra, mégsem konstans (balra $-1$, jobbra $+1$).

- **1/l — D ($e^2$).** A nevezetes $\lim_{t \to 0}(1 + t)^{1/t} = e$ határértéket a $t = 2x \to 0$ helyettesítéssel alkalmazva:
  $$\lim_{x \to 0} (1 + 2x)^{1/x} = \lim_{x \to 0} \Bigl[(1 + 2x)^{1/(2x)}\Bigr]^2 = e^2.$$
  *(Alternatívan: $(1 + 2x)^{1/x} = e^{\frac{\log(1 + 2x)}{x}}$ és $\lim_{x \to 0}\frac{\log(1 + 2x)}{x} = 2$.)*

- **1/m — C ($\dfrac{3}{2}$).** A Hölder-egyenlőtlenség konjugált kitevőire $\frac{1}{p} + \frac{1}{q} = 1$:
  $$\frac{1}{3} + \frac{1}{q} = 1 \implies \frac{1}{q} = \frac{2}{3} \implies q = \frac{3}{2}.$$

- **1/n — B ($\dfrac{1}{5}$).** Osszuk el a számlálót és a nevezőt a leggyorsabban növő $5^n$ taggal:
  $$\frac{5^n + 2^n}{5^{n+1} - 3^n} = \frac{1 + \left(\frac{2}{5}\right)^n}{5 - \left(\frac{3}{5}\right)^n} \xrightarrow{n \to \infty} \frac{1 + 0}{5 - 0} = \frac{1}{5}.$$

- **1/o — D ($25$).** A Cauchy–Bunyakovszkij-egyenlőtlenség szerint az $(x_1, x_2) = (3, 4)$ és $(y_1, y_2) = (a, b)$ párokra:
  $$(3a + 4b)^2 \le (3^2 + 4^2)(a^2 + b^2) = 25(a^2 + b^2).$$
  Kisebb $C$ nem jó, mert $a = 3, b = 4$ esetén $(9 + 16)^2 = 625 = 25 \cdot 25$, azaz egyenlőség áll fenn.

::: elmelet
**Elméleti háttér — miért kellenek a „finom feltételek” a tételekben?**
- *Konvexitás $\implies$ folytonosság (1/i):* csak **nyílt** intervallumon garantált.
- *$f' \equiv 0 \implies$ konstans (1/k):* csak **intervallumon** igaz.
- *Sorok konvergenciája (1/f–1/g):* a $\sum a_n$ konvergenciájához $a_n \to 0$ szükséges, míg $\sum |a_n|$ konvergenciája elégséges feltétel (a megfordítás egyiknél sem igaz: a harmonikus, illetve a váltakozó harmonikus sor az ellenpélda).
:::

---

## 2. feladat

a) Definiálja a végtelen sor részletösszegeit, konvergenciáját és összegét! Mondja ki és bizonyítsa a sorokra vonatkozó Cauchy-kritériumot, a konvergencia szükséges feltételét ($a_n \to 0$), és bizonyítsa be, hogy a $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ harmonikus sor divergens! *(5 pont)*

b) Mondja ki és bizonyítsa (a $h_{a,b}$ húregyenletre vonatkozó lemmával együtt), hogy ha $f$ konvex egy nyílt $I$ intervallumon, akkor $f$ folytonos $I$-n! Adjon ellenpéldát zárt intervallum végpontjára! *(5 pont)*

c) Mondja ki és a Lagrange-középértéktétel segítségével bizonyítsa a differenciálható függvények intervallumbeli monotonitására ($f' \ge 0$, $f' > 0$) és konstans voltára ($f' \equiv 0$) vonatkozó tételeket, valamint mondja ki a második derivált próbáját lokális szélsőértékre! *(5 pont)*

**Megoldás.**

### a) Végtelen sorok, Cauchy-kritérium, szükséges feltétel és a harmonikus sor

> **Definíció (végtelen sor, részletösszeg, konvergencia, összeg).** Legyen $(a_n)$ valós számsorozat. Az
> $$s_n := \sum_{k=1}^{n} a_k = a_1 + a_2 + \dots + a_n \qquad (n \in \mathbb{N}^+)$$
> számokat a sor **részletösszegeinek**, az $(s_n)$ részletösszeg-sorozatot az $(a_n)$ sorozatból képzett **végtelen sornak** nevezzük; jelölése $\sum_{k=1}^{\infty} a_k$.
> - A $\sum_{k=1}^{\infty} a_k$ sor **konvergens**, ha az $(s_n)$ részletösszeg-sorozat konvergens, azaz létezik véges $s = \lim_{n \to \infty} s_n \in \mathbb{R}$. Ekkor $s$ a sor **összege**: $\sum_{k=1}^{\infty} a_k = s$.
> - Ha $(s_n)$ divergens, a sor **divergens** (ha $s_n \to \pm\infty$, akkor $\sum_{k=1}^{\infty} a_k = \pm\infty$).

> **Tétel (Cauchy-kritérium sorokra).** A $\sum_{k=1}^{\infty} a_k$ sor pontosan akkor konvergens, ha minden $\varepsilon > 0$-hoz létezik olyan $n_0 \in \mathbb{N}^+$, hogy minden $m \ge n \ge n_0$ esetén
> $$\left|\sum_{k=n}^{m} a_k\right| = |a_n + a_{n+1} + \dots + a_m| < \varepsilon.$$

*Bizonyítás:* A sor definíció szerint pontosan akkor konvergens, ha az $(s_n)$ sorozat konvergens. A sorozatokra vonatkozó Cauchy-kritérium szerint $(s_n)$ pontosan akkor konvergens, ha minden $\varepsilon > 0$-hoz létezik $N \in \mathbb{N}^+$ úgy, hogy minden $m > p \ge N$-re $|s_m - s_p| < \varepsilon$. A $p = n - 1$ jelöléssel (a ($\Leftarrow$) irányban az általánosság megszorítása nélkül $n_0 \ge 2$ választható, így $N := n_0 - 1 \in \mathbb{N}^+$ és $m \ge n \ge n_0 \iff m > n - 1 \ge N$):
$$s_m - s_{n - 1} = (a_1 + \dots + a_m) - (a_1 + \dots + a_{n - 1}) = \sum_{k=n}^{m} a_k.$$
Ez pontosan a kívánt ekvivalenciát adja. $\blacksquare$

> **Tétel (a konvergencia szükséges feltétele).** Ha a $\sum_{k=1}^{\infty} a_k$ sor konvergens, akkor $\lim_{n \to \infty} a_n = 0$.

*Bizonyítás:* Alkalmazzuk a sorokra vonatkozó Cauchy-kritériumot $m = n$ választással: minden $\varepsilon > 0$-hoz van $n_0 \in \mathbb{N}^+$, hogy minden $n \ge n_0$-ra $|a_n| < \varepsilon$, ami éppen $a_n \to 0$. *(Alternatívan: $n \ge 2$-re $a_n = s_n - s_{n-1} \to s - s = 0$.)* $\blacksquare$

> **Tétel (a harmonikus sor divergenciája).** A $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ harmonikus sor divergens, sőt $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n} = +\infty$.

*Bizonyítás (a Cauchy-kritériummal):* Megmutatjuk, hogy a Cauchy-feltétel $\varepsilon = \frac{1}{2}$ esetén nem teljesül. Tetszőleges $N \in \mathbb{N}^+$ indexre tekintsük az $n = N + 1$, $m = 2N$ szeletet (amely $N$ tagból áll, és mindegyik tagja legalább $\frac{1}{2N}$):
$$\sum_{k = N + 1}^{2N} \frac{1}{k} = \frac{1}{N + 1} + \frac{1}{N + 2} + \dots + \frac{1}{2N} \ge N \cdot \frac{1}{2N} = \frac{1}{2}.$$
Tehát semmilyen $n_0$ küszöb után sem maradnak a szeletek $\frac{1}{2}$ alatt, vagyis a sor **divergens**. Mivel minden tagja pozitív, részletösszegei monoton nőnek és nem korlátosak, így $\sum_{n=1}^{\infty} \frac{1}{n} = +\infty$. *(Ugyanezt adja Oresme csoportosítása is: $s_{2^k} \ge 1 + \frac{k}{2} \to +\infty$.)* $\blacksquare$

---

### b) Konvexitás és folytonosság nyílt intervallumon

Jelölje $h_{a,b}(x) = f(a) + \frac{f(b) - f(a)}{b - a}(x - a) = f(b) + \frac{f(b) - f(a)}{b - a}(x - b)$ az $(a, f(a))$ és $(b, f(b))$ pontokon átmenő húr egyenesét (amely lineáris, így folytonos, továbbá $h_{a,b}(a) = f(a)$ és $h_{a,b}(b) = f(b)$).

> **Lemma.** Ha $f$ konvex az $I$ intervallumon, $a, b \in I$, $a < b$, akkor minden $x \in I \setminus [a, b]$ pontra
> $$f(x) \ge h_{a,b}(x).$$

*Bizonyítás (közvetlenül a konvexitás definíciójából):*
- Ha $x > b$: ekkor $a < b < x$, így $f$ konvexitása az $[a, x]$ intervallum belső $b$ pontjára:
  $$f(b) \le f(a) + \frac{f(x) - f(a)}{x - a}(b - a) \implies \frac{f(b) - f(a)}{b - a} \le \frac{f(x) - f(a)}{x - a}.$$
  A pozitív $(x - a)$-val szorozva és $f(a)$-t hozzáadva: $f(x) \ge f(a) + \frac{f(b) - f(a)}{b - a}(x - a) = h_{a,b}(x)$.
- Ha $x < a$: ekkor $x < a < b$, így $f$ konvexitása az $[x, b]$ intervallum belső $a$ pontjára:
  $$f(a) \le f(b) + \frac{f(b) - f(x)}{b - x}(a - b) \implies f(b) - f(a) \ge \frac{f(b) - f(x)}{b - x}(b - a) \implies \frac{f(x) - f(b)}{x - b} \le \frac{f(b) - f(a)}{b - a}.$$
  A negatív $(x - b)$-vel szorozva az egyenlőtlenség megfordul: $f(x) - f(b) \ge \frac{f(b) - f(a)}{b - a}(x - b) \implies f(x) \ge h_{a,b}(x)$. $\blacksquare$

> **Tétel.** Ha $f$ konvex egy **nyílt** $I$ intervallumon, akkor $f$ folytonos $I$-n.

*Bizonyítás:* Legyen $c \in I$ tetszőleges. Mivel $I$ nyílt, léteznek olyan $a, b \in I$ pontok, amelyekre $a < c < b$.
- **Jobb oldali folytonosság $c$-ben:** Tetszőleges $x \in (c, b)$ esetén egyrészt $x \notin [a, c]$, így a lemma a $[a, c]$ húrra azt adja, hogy $h_{a,c}(x) \le f(x)$; másrészt $x \in (c, b)$, így a konvexitás definíciója a $[c, b]$ húrra azt adja, hogy $f(x) \le h_{c,b}(x)$. Összevetve:
  $$h_{a,c}(x) \le f(x) \le h_{c,b}(x) \qquad \bigl(\forall x \in (c, b)\bigr).$$
  Mivel $h_{a,c}$ és $h_{c,b}$ lineáris (folytonos) függvények, $x \to c + 0$ esetén mindkettő $h_{a,c}(c) = h_{c,b}(c) = f(c)$-hez tart. A **rendőrelv** szerint $\lim_{x \to c + 0} f(x) = f(c)$.
- **Bal oldali folytonosság $c$-ben:** Hasonlóan, minden $x \in (a, c)$ pontra (a $[c, b]$ húrra alkalmazott lemma és az $[a, c]$ húrra alkalmazott konvexitás miatt):
  $$h_{c,b}(x) \le f(x) \le h_{a,c}(x) \qquad \bigl(\forall x \in (a, c)\bigr).$$
  Innen $x \to c - 0$ határátmenettel a rendőrelv szerint $\lim_{x \to c - 0} f(x) = f(c)$.

Tehát $\lim_{x \to c} f(x) = f(c)$, vagyis $f$ folytonos minden $c \in I$ pontban. $\blacksquare$

- **Ellenpélda zárt intervallum végpontjára:**
  $$f(x) = \begin{cases} 0, & \text{ha } 0 < x < 1, \\ 1, & \text{ha } x = 0 \text{ vagy } x = 1. \end{cases}$$
  Ez a függvény konvex a $[0, 1]$ zárt intervallumon (mert minden $x \in (0, 1)$ esetén $f(x) = 0 \le h_{u,v}(x)$, hiszen $h_{u,v}(x) \ge 0$), de az $x = 0$ és $x = 1$ végpontokban **nem folytonos** ($f(0 + 0) = 0 \neq 1 = f(0)$).

---

### c) Monotonitási feltételek, állandó függvények és a második derivált próbája

> **Tétel (monotonitási feltételek és állandó függvények).** Legyen $f$ folytonos az $[a, b]$ ($a < b$) intervallumon és differenciálható a belső $(a, b)$ pontokban (általánosabban egy $I$ intervallumon folytonos és annak belső pontjaiban differenciálható). Ekkor:
> 1. $f$ monoton növekedő $[a, b]$-n $\iff f'(x) \ge 0$ minden $x \in (a, b)$-re (hasonlóan csökkenő $\iff f' \le 0$).
> 2. Ha $f'(x) > 0$ minden $x \in (a, b)$-re, akkor $f$ **szigorúan** monoton növekedő $[a, b]$-n (ha $f' < 0$, szigorúan csökkenő).
> 3. $f$ állandó $[a, b]$-n $\iff f'(x) = 0$ minden $x \in (a, b)$-re.

*Bizonyítás (a Lagrange-középértéktétellel):*
1. **($\Rightarrow$):** Ha $f$ monoton növekedő, akkor minden $c \in (a, b)$ pontban lokálisan növekedő, így a differenciahányadosok nemnegatívak, határátmenettel $f'(c) \ge 0$.
   **($\Leftarrow$):** Legyen $a \le x_1 < x_2 \le b$ tetszőleges. Az $[x_1, x_2]$ intervallumon $f$ folytonos és $(x_1, x_2)$-n differenciálható, így a **Lagrange-középértéktétel** szerint létezik olyan $c \in (x_1, x_2)$, amelyre
   $$f(x_2) - f(x_1) = f'(c)(x_2 - x_1).$$
   Mivel $x_2 - x_1 > 0$ és $f'(c) \ge 0$, ezért $f(x_2) - f(x_1) \ge 0 \implies f(x_1) \le f(x_2)$.
2. Ha $f'(x) > 0$ minden $x \in (a, b)$-re, akkor a fenti képletben $f'(c) > 0$ és $x_2 - x_1 > 0$, így $f(x_2) - f(x_1) > 0 \implies f(x_1) < f(x_2)$, vagyis $f$ szigorúan monoton növekedő. *(A megfordítás nem igaz: $f(x) = x^3$ szigorúan nő, mégis $f'(0) = 0$.)*
3. **($\Rightarrow$):** Konstans függvény deriváltja azonosan $0$.
   **($\Leftarrow$):** Rögzítsünk egy $x_0 \in [a, b]$ pontot (általános $I$ intervallumon $x_0 \in I$). Minden $x \in [a, b] \setminus \{x_0\}$ esetén az $x_0$ és $x$ által határolt zárt intervallumon alkalmazva a Lagrange-tételt, van $c$ szigorúan $x_0$ és $x$ között, hogy $f(x) - f(x_0) = f'(c)(x - x_0) = 0 \implies f(x) = f(x_0)$ (azaz $f$ állandó). $\blacksquare$

> **Tétel (a második derivált próbája lokális szélsőértékre).** Tegyük fel, hogy $f$ differenciálható az $a$ egy környezetében, és létezik a véges $f''(a)$ második derivált.
> - Ha $f'(a) = 0$ és $f''(a) > 0$, akkor az $a$ pont $f$-nek **szigorú lokális minimumhelye**.
> - Ha $f'(a) = 0$ és $f''(a) < 0$, akkor az $a$ pont $f$-nek **szigorú lokális maximumhelye**.
> *(Ha $f''(a) = 0$, a próba nem dönt: pl. $x^3$, $x^4$, $-x^4$ a $0$-ban.)*

---

## 3. feladat

a) Bizonyítsa be, hogy az $x^7 + 8x^2 + 5x - 23 = 0$ egyenletnek legfeljebb három különböző valós gyöke van! *(3 pont)*

b) A Lagrange-középértéktétel segítségével igazolja, hogy minden $x, y \in \mathbb{R}$-re $|\operatorname{arctg} x - \operatorname{arctg} y| \le |x - y|$! *(3 pont)*

c) Bizonyítsa be, hogy minden $x \ge 0$ valós számra teljesül $x - \dfrac{x^2}{2} \le \log(1 + x) \le x - \dfrac{x^2}{2} + \dfrac{x^3}{3}$! *(4 pont)*

**Megoldás.**

### a) Az $x^7 + 8x^2 + 5x - 23 = 0$ egyenlet gyökeinek száma

Legyen $P(x) = x^7 + 8x^2 + 5x - 23$ ($x \in \mathbb{R}$). Polinomként $P$ tetszőlegesen sokszor differenciálható $\mathbb{R}$-en; első két deriváltja:
$$P'(x) = 7x^6 + 16x + 5, \qquad P''(x) = 42x^5 + 16.$$

1. **$P''(x) = 0$ gyökeinek száma pontosan $1$:**
   $$42x^5 + 16 = 0 \iff x^5 = -\frac{8}{21}.$$
   Mivel $t \mapsto t^5$ szigorúan monoton növekvő bijekció $\mathbb{R}$-en (hiszen $(t^5)' = 5t^4 \ge 0$ és csak a $0$-ban nulla), az egyenletnek pontosan **egyetlen** valós gyöke van: $x_0 = -\sqrt[5]{\frac{8}{21}}$.
2. **$P'(x) = 0$ gyökeinek száma legfeljebb $2$:**
   Tegyük fel indirekt, hogy $P'$-nek van legalább $3$ különböző valós gyöke: $u_1 < u_2 < u_3$. A **Rolle-tétel** szerint a $(u_1, u_2)$ és a $(u_2, u_3)$ diszjunkt nyílt intervallumokban van $P''$-nek egy-egy gyöke, ami legalább $2$ különböző gyök volna $P''$-nek — ellentmondás!
3. **$P(x) = 0$ gyökeinek száma legfeljebb $3$:**
   Tegyük fel indirekt, hogy $P$-nek van legalább $4$ különböző valós gyöke: $x_1 < x_2 < x_3 < x_4$. A **Rolle-tétel** szerint az $(x_1, x_2)$, $(x_2, x_3)$ és $(x_3, x_4)$ diszjunkt nyílt intervallumokban található $P'$-nek egy-egy gyöke, tehát $P'$-nek legalább $3$ különböző gyöke lenne — ellentmondás a 2. ponttal!

Következésképpen az egyenletnek **legfeljebb $3$** különböző valós gyöke van. $\blacksquare$

---

### b) Az $|\operatorname{arctg} x - \operatorname{arctg} y| \le |x - y|$ egyenlőtlenség

- Ha $x = y$, mindkét oldal $0$, az egyenlőtlenség nyilvánvalóan fennáll.
- Ha $x \neq y$, szimmetria miatt feltehető, hogy $x < y$. Az $f(t) = \operatorname{arctg} t$ függvény mindenütt folytonos és differenciálható $\mathbb{R}$-en (különösen folytonos $[x, y]$-on és differenciálható $(x, y)$-on), deriváltja pedig $f'(t) = \frac{1}{1 + t^2}$.

A **Lagrange-féle középértéktétel** szerint létezik olyan $c \in (x, y)$, amelyre
$$\frac{\operatorname{arctg} y - \operatorname{arctg} x}{y - x} = f'(c) = \frac{1}{1 + c^2}.$$
Mivel $c^2 \ge 0$, ezért $1 + c^2 \ge 1$, így $0 < \frac{1}{1 + c^2} \le 1$. Mindkét oldal abszolút értékét véve és a pozitív $|y - x| = |x - y|$ számmal beszorozva:
$$|\operatorname{arctg} x - \operatorname{arctg} y| = \frac{1}{1 + c^2}|x - y| \le |x - y|. \qquad \blacksquare$$

---

### c) Az $x - \dfrac{x^2}{2} \le \log(1 + x) \le x - \dfrac{x^2}{2} + \dfrac{x^3}{3}$ egyenlőtlenség ($x \ge 0$)

Mindkét egyenlőtlenséget a monotonitási kritériummal bizonyítjuk a $[0, +\infty)$ intervallumon.

1. **Bal oldali egyenlőtlenség:** Legyen
   $$f_1(x) := \log(1 + x) - x + \frac{x^2}{2} \qquad (x \ge 0).$$
   Ekkor $f_1$ folytonos $[0, +\infty)$-en, differenciálható $(0, +\infty)$-en, $f_1(0) = \log 1 - 0 + 0 = 0$, és minden $x > 0$-ra:
   $$f_1'(x) = \frac{1}{1 + x} - 1 + x = \frac{1 - (1 - x)(1 + x)}{1 + x} = \frac{1 - (1 - x^2)}{1 + x} = \frac{x^2}{1 + x} \ge 0.$$
   Ezért $f_1$ monoton növekedő a $[0, +\infty)$ intervallumon, tehát minden $x \ge 0$-ra $f_1(x) \ge f_1(0) = 0$, azaz
   $$x - \frac{x^2}{2} \le \log(1 + x).$$

2. **Jobb oldali egyenlőtlenség:** Legyen
   $$f_2(x) := x - \frac{x^2}{2} + \frac{x^3}{3} - \log(1 + x) \qquad (x \ge 0).$$
   Ekkor $f_2$ folytonos $[0, +\infty)$-en, differenciálható $(0, +\infty)$-en, $f_2(0) = 0 - \log 1 = 0$, és minden $x > 0$-ra:
   $$f_2'(x) = 1 - x + x^2 - \frac{1}{1 + x} = \frac{(1 - x + x^2)(1 + x) - 1}{1 + x} = \frac{(1 + x^3) - 1}{1 + x} = \frac{x^3}{1 + x} \ge 0.$$
   Így $f_2$ is monoton növekedő a $[0, +\infty)$ intervallumon, tehát minden $x \ge 0$-ra $f_2(x) \ge f_2(0) = 0$, azaz
   $$\log(1 + x) \le x - \frac{x^2}{2} + \frac{x^3}{3}. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — középértéktételek a gyakorlatban:**
- *Rolle-tétel (3/a):* Egy intervallumon $k$-szor differenciálható $f$ esetén, ha $f^{(k)}$-nak legfeljebb $r$ különböző valós gyöke van, akkor $f$-nek legfeljebb $r + k$ lehet.
- *Lagrange-tétel (3/b–3/c):* Intervallumon a korlátos derivált ($|f'| \le L$) mindig $L$-Lipschitz-tulajdonságot ad; $[0, +\infty)$-en folytonos és $(0, +\infty)$-en differenciálható $h$-ra pedig a nemnegatív derivált ($h' \ge 0$) és $h(0) = 0$ adja, hogy $h(x) \ge 0$ minden $x \ge 0$-ra. Figyeljük meg, hogy a 3/c egyenlőtlenség a $\log(1 + x)$ Taylor-sorának konvergenciasugarán ($x = 1$) túl, **minden $x \ge 0$-ra** fennáll!
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a függvények határértékére vonatkozó átviteli elvet (Heine-féle jellemzés), majd alkalmazásával bizonyítsa az összetett függvény határértékére vonatkozó tételt (ellenpéldával megmutatva a $g(x) \neq \gamma$ feltétel szükségességét)! *(10 pont)*

b) A $\log$ függvény konkávitásából és a Jensen-egyenlőtlenségből kiindulva mondja ki és bizonyítsa a súlyozott számtani–mértani egyenlőtlenséget, a Young-egyenlőtlenséget, a Hölder-egyenlőtlenséget és a Cauchy–Bunyakovszkij-egyenlőtlenséget! *(10 pont)*

**Megoldás.**

### a) Az átviteli elv és az összetett függvény határértéke

#### 1. Az átviteli elv (Heine-féle jellemzés)

> **Tétel (átviteli elv).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$) és $\beta \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Tegyük fel, hogy az $f$ függvény értelmezve van $\alpha$ egy $\dot{U}$ pontozott környezetében. Ekkor
> $$\lim_{x \to \alpha} f(x) = \beta \iff \text{minden } (a_n) \text{ sorozatra, amelyre } a_n \in \dot{U} \text{ és } a_n \to \alpha,\ \text{teljesül } f(a_n) \to \beta.$$

*Bizonyítás (a véges $\alpha = a \in \mathbb{R}$, $\beta = b \in \mathbb{R}$ esetre; a többi 14 eset ugyanígy megy a megfelelő környezetekkel):*

- **($\Rightarrow$ irány):** Tegyük fel, hogy $\lim_{x \to a} f(x) = b$, és legyen $(a_n)$ tetszőleges olyan sorozat, amelyre $a_n \in \dot{U}$ (tehát $a_n \neq a$) és $a_n \to a$. Legyen $\varepsilon > 0$ tetszőleges.
  A függvényhatárérték definíciója szerint van olyan $\delta > 0$, hogy minden $x \in \dot{B}(a, \delta) \cap \dot{U}$ esetén $|f(x) - b| < \varepsilon$.
  Mivel $a_n \to a$, létezik $n_0 \in \mathbb{N}$ úgy, hogy minden $n \ge n_0$-ra $|a_n - a| < \delta$. Mivel $a_n \in \dot{U}$, ezért $0 < |a_n - a| < \delta$, tehát $a_n \in \dot{B}(a, \delta) \cap \dot{U}$, és így
  $$|f(a_n) - b| < \varepsilon \qquad (\forall n \ge n_0).$$
  Következésképpen $f(a_n) \to b$.

- **($\Leftarrow$ irány, kontrapozícióval):** Tegyük fel, hogy $\lim_{x \to a} f(x) = b$ **nem** teljesül. Ekkor a definíció tagadása szerint létezik olyan $\varepsilon_0 > 0$, hogy minden $\delta > 0$-hoz található olyan $x \in \dot{B}(a, \delta) \cap \dot{U}$, amelyre $|f(x) - b| \ge \varepsilon_0$.
  Legyen $\dot{U} = \dot{B}(a, \delta_0)$. Minden $n \in \mathbb{N}^+$ esetén válasszuk $\delta_n := \min\left\{\delta_0, \frac{1}{n}\right\} > 0$-t, és vegyünk egy $a_n \in \dot{B}(a, \delta_n) \cap \dot{U}$ pontot, amelyre $|f(a_n) - b| \ge \varepsilon_0$.
  Ekkor $a_n \in \dot{U}$ és $0 < |a_n - a| < \frac{1}{n}$, tehát a rendőrelv szerint $a_n \to a$; ugyanakkor $|f(a_n) - b| \ge \varepsilon_0 > 0$ minden $n$-re, így $f(a_n) \not\to b$, tehát a feltétel nem teljesül. $\blacksquare$

#### 2. Összetett függvény határértéke és a $g(x) \neq \gamma$ feltétel szükségessége

> **Tétel (összetett függvény határértéke).** Legyen $\alpha \in \{a - 0,\ a,\ a + 0,\ -\infty,\ +\infty\}$ ($a \in \mathbb{R}$), valamint $\gamma, \beta \in \overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$. Tegyük fel, hogy:
> 1. $\displaystyle\lim_{x \to \alpha} g(x) = \gamma$;
> 2. $\alpha$ egy $\dot{U}$ pontozott környezetében $g(x) \neq \gamma$ (amely $\gamma = \pm\infty$ esetén automatikusan teljesül);
> 3. $\displaystyle\lim_{t \to \gamma} f(t) = \beta$.
>
> Ekkor létezik az $f \circ g$ összetett függvény határértéke $\alpha$-ban, és
> $$\lim_{x \to \alpha} f\bigl(g(x)\bigr) = \beta.$$
> *(Megjegyzés: ha $f$-nek csak féloldali határértéke adott, pl. $\lim_{t \to c + 0} f(t) = \beta$, akkor a 2. feltétel helyett $g(x) > c$ szükséges $\alpha$ egy pontozott környezetében — általánosan az, hogy $g(x)$ beleessen $f$ értelmezési tartományának a $\gamma$-hoz tartozó $\dot{V}$ pontozott környezetébe.)*

*Bizonyítás (az átviteli elv segítségével):*
Mivel $\lim_{t \to \gamma} f(t) = \beta$, $f$ értelmezve van $\gamma$ egy $\dot{V}$ pontozott környezetében ($\gamma \in \mathbb{R}$ esetén $\dot{V} = \dot{B}(\gamma, \eta)$, $\gamma = \pm\infty$ esetén $(K, +\infty)$, ill. $(-\infty, K)$). Az 1. és 2. feltétel miatt létezik $\alpha$-nak olyan $\dot{U}_1 \subseteq \dot{U}$ pontozott környezete, amelyen minden $x \in \dot{U}_1$-re $g(x) \in \dot{V}$ (így $f(g(x))$ értelmezett $\dot{U}_1$-en és $g(x) \neq \gamma$).

Legyen $(a_n)$ tetszőleges olyan sorozat, amelyre $a_n \in \dot{U}_1$ és $a_n \to \alpha$, és definiáljuk a $t_n := g(a_n)$ sorozatot.
- Az 1. feltételre alkalmazva az átviteli elvet ($\Rightarrow$ irány): $t_n = g(a_n) \to \gamma$.
- Továbbá $a_n \in \dot{U}_1 \implies t_n \in \dot{V}$ (különösen $t_n \neq \gamma$).
- A 3. feltételre alkalmazva az átviteli elvet ($\Rightarrow$ irány) a $(t_n)$ sorozatra:
  $$f\bigl(g(a_n)\bigr) = f(t_n) \to \beta.$$
Mivel ez minden $a_n \in \dot{U}_1$, $a_n \to \alpha$ sorozatra igaz, az átviteli elv ($\Leftarrow$ irány) szerint $\displaystyle\lim_{x \to \alpha} f\bigl(g(x)\bigr) = \beta$. $\blacksquare$

- **Ellenpélda a $g(x) \neq \gamma$ feltétel szükségességére:**
  Legyen $\alpha = 0$, $\gamma = 0$,
  $$g(x) \equiv 0 \quad (x \in \mathbb{R}) \qquad \text{és} \qquad f(t) = \begin{cases} 1, & \text{ha } t \neq 0, \\ 0, & \text{ha } t = 0 \end{cases} \quad \bigl(\text{azaz } f(t) = (\operatorname{sgn} t)^2\bigr).$$
  Ekkor $\lim_{x \to 0} g(x) = 0 = \gamma$ és $\lim_{t \to 0} f(t) = 1 = \beta$, azonban $g(x) = 0 = \gamma$ a $0$ minden pontozott környezetében, és az összetett függvény $f(g(x)) = f(0) = 0$ minden $x$-re, tehát
  $$\lim_{x \to 0} f\bigl(g(x)\bigr) = 0 \neq 1 = \beta.$$
  *(Ha $\gamma \in \mathbb{R}$ és $f$ **folytonos** $\gamma$-ban, azaz $\lim_{t \to \gamma} f(t) = f(\gamma)$, akkor a $g(x) \neq \gamma$ feltétel elhagyható.)*

---

### b) Súlyozott számtani–mértani, Young-, Hölder- és Cauchy–Bunyakovszkij-egyenlőtlenség

**Kiindulás: a $\log$ függvény konkávitása.**
A $(0, +\infty)$ intervallumon $(\log x)' = \frac{1}{x}$ és $(\log x)'' = -\frac{1}{x^2} < 0$, ezért a $\log$ függvény (szigorúan) **konkáv** a $(0, +\infty)$ intervallumon. Következésképpen a Jensen-egyenlőtlenség fordított iránnyal teljesül rá: bármely $a_1, \dots, a_n > 0$ és $p_1, \dots, p_n > 0$, $\sum_{k=1}^n p_k = 1$ esetén:
$$\log\!\left(\sum_{k=1}^{n} p_k a_k\right) \ge \sum_{k=1}^{n} p_k \log a_k.$$

#### 1. Súlyozott számtani–mértani egyenlőtlenség

> **Tétel (súlyozott számtani–mértani egyenlőtlenség).** Ha $a_1, \dots, a_n > 0$ és $p_1, \dots, p_n > 0$, $\sum_{k=1}^{n} p_k = 1$, akkor
> $$a_1^{p_1} a_2^{p_2} \cdots a_n^{p_n} \le p_1 a_1 + p_2 a_2 + \dots + p_n a_n.$$

*Bizonyítás:* A $\log$ függvényre felírt Jensen-egyenlőtlenség jobb oldalát a logaritmus-azonosságokkal összevonjuk:
$$\log\!\left(\sum_{k=1}^{n} p_k a_k\right) \ge \sum_{k=1}^{n} p_k \log a_k = \sum_{k=1}^{n} \log\!\left(a_k^{p_k}\right) = \log\!\left(a_1^{p_1} a_2^{p_2} \cdots a_n^{p_n}\right).$$
Mivel a $\log$ (ill. inverze, az $e^t$) szigorúan monoton növekedő, innen azonnal következik:
$$a_1^{p_1} a_2^{p_2} \cdots a_n^{p_n} \le p_1 a_1 + p_2 a_2 + \dots + p_n a_n. \qquad \blacksquare$$

#### 2. Young-egyenlőtlenség

> **Tétel (Young-egyenlőtlenség).** Ha $a, b > 0$ (sőt $a, b \ge 0$-ra is triviálisan igaz) és $p, q > 1$ konjugált kitevők, vagyis $\dfrac{1}{p} + \dfrac{1}{q} = 1$, akkor
> $$ab \le \frac{a^p}{p} + \frac{b^q}{q}.$$

*Bizonyítás:* Alkalmazzuk a kéttagú ($n = 2$) súlyozott számtani–mértani egyenlőtlenséget az $a_1 = a^p > 0$, $a_2 = b^q > 0$ számokra a $p_1 = \frac{1}{p} > 0$, $p_2 = \frac{1}{q} > 0$ súlyokkal (amelyekre $p_1 + p_2 = \frac{1}{p} + \frac{1}{q} = 1$):
$$ab = (a^p)^{1/p} (b^q)^{1/q} \le \frac{1}{p} a^p + \frac{1}{q} b^q = \frac{a^p}{p} + \frac{b^q}{q}. \qquad \blacksquare$$
*(Ha $a = 0$ vagy $b = 0$, a bal oldal $0$, a jobb oldal $\ge 0$, így $a, b \ge 0$-ra is igaz.)*

#### 3. Hölder-egyenlőtlenség

> **Tétel (Hölder-egyenlőtlenség).** Ha $p, q > 1$, $\dfrac{1}{p} + \dfrac{1}{q} = 1$, és $a_1, \dots, a_n, b_1, \dots, b_n \in \mathbb{R}$, akkor
> $$\sum_{k=1}^{n} |a_k b_k| \le \left(\sum_{k=1}^{n} |a_k|^p\right)^{1/p} \left(\sum_{k=1}^{n} |b_k|^q\right)^{1/q}.$$

*Bizonyítás:* Jelölje
$$A := \left(\sum_{k=1}^{n} |a_k|^p\right)^{1/p} \ge 0, \qquad B := \left(\sum_{k=1}^{n} |b_k|^q\right)^{1/q} \ge 0.$$
- Ha $A = 0$ vagy $B = 0$, akkor minden $k$-ra $a_k = 0$ (ill. $b_k = 0$), így mindkét oldal $0$, az egyenlőtlenség teljesül.
- Ha $A > 0$ és $B > 0$, alkalmazzuk a Young-egyenlőtlenséget minden $k = 1, \dots, n$ indexre a normált $x_k = \frac{|a_k|}{A} \ge 0$ és $y_k = \frac{|b_k|}{B} \ge 0$ számokra:
  $$\frac{|a_k|}{A} \cdot \frac{|b_k|}{B} \le \frac{1}{p} \cdot \frac{|a_k|^p}{A^p} + \frac{1}{q} \cdot \frac{|b_k|^q}{B^q}.$$
  Összegezzük ezeket $k = 1$-től $n$-ig, felhasználva, hogy $A^p = \sum_{k=1}^n |a_k|^p$ és $B^q = \sum_{k=1}^n |b_k|^q$:
  $$\frac{1}{AB} \sum_{k=1}^{n} |a_k b_k| \le \frac{1}{p} \cdot \frac{\sum_{k=1}^{n} |a_k|^p}{A^p} + \frac{1}{q} \cdot \frac{\sum_{k=1}^{n} |b_k|^q}{B^q} = \frac{1}{p} \cdot 1 + \frac{1}{q} \cdot 1 = \frac{1}{p} + \frac{1}{q} = 1.$$
  Mindkét oldalt a pozitív $AB$ szorzattal megszorozva kapjuk:
  $$\sum_{k=1}^{n} |a_k b_k| \le AB = \left(\sum_{k=1}^{n} |a_k|^p\right)^{1/p} \left(\sum_{k=1}^{n} |b_k|^q\right)^{1/q}. \qquad \blacksquare$$

#### 4. Cauchy–Bunyakovszkij-egyenlőtlenség

> **Tétel (Cauchy–Bunyakovszkij-egyenlőtlenség).** Tetszőleges $a_1, \dots, a_n, b_1, \dots, b_n \in \mathbb{R}$ valós számokra:
> $$\left|\sum_{k=1}^{n} a_k b_k\right| \le \sum_{k=1}^{n} |a_k b_k| \le \sqrt{\sum_{k=1}^{n} a_k^2} \cdot \sqrt{\sum_{k=1}^{n} b_k^2}.$$

*Bizonyítás:* Ez a Hölder-egyenlőtlenség speciális esete a $p = q = 2$ választással (mivel $\frac{1}{2} + \frac{1}{2} = 1$), a háromszög-egyenlőtlenséggel ($\left|\sum a_k b_k\right| \le \sum |a_k b_k|$) kiegészítve. $\blacksquare$

::: elmelet
**Elméleti háttér — az egyenlőtlenségek logikai láncolata:**
$$(\log x)'' = -\frac{1}{x^2} < 0 \implies \text{Jensen} \implies \text{súlyozott SZM–MM} \implies \text{Young} \implies \text{Hölder} \implies \text{Cauchy–Bunyakovszkij}.$$
Minden egyes lépés szinte egyetlen soros, ha a $\log$ konkávitását és a normálási trükköt ($|a_k|/A$, $|b_k|/B$) használjuk — az utóbbi teszi láthatóvá, miért pontosan a $\frac{1}{p} + \frac{1}{q} = 1$ feltétel szerepel a Hölder-egyenlőtlenségben.
:::

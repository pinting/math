# 2026 - normál - Vizsga 1 megoldások

*(2026/27 első félév — I. Mat. B.Sc. Analízis, első vizsga; 2–4. feladatok)*

Alapfogalmak és tételek a feladatsorhoz:

- **Megszámlálhatatlanság, folytonosság alaptétele és differenciálási szabály:** Cantor tétele $\mathbb{R}$ nem megszámlálhatóságáról (egymásba skatulyázott intervallumokkal / átlós eljárással), Weierstrass maximum- és minimumtétele korlátos zárt intervallumon, valamint a szorzat $(fg)'$ differenciálási szabálya.
- **Rekurzív számsorozatok vizsgálata:** teljes indukcióval igazolt korlátosság (és jóldefiniáltság), monotonitás igazolása, a monoton és korlátos sorozatok konvergenciatétele, valamint a határérték meghatározása a rekurziós egyenletben való határátmenettel.
- **Konvex függvények folytonossága és Taylor-formula:** a húr egyenesére vonatkozó külső egyenlőtlenség (lemma), nyílt intervallumon konvex függvény folytonossága a rendőrelvvel, a Lagrange-maradéktagos Taylor-formula bizonyítása Cauchy-középértéktétellel, továbbá a $\sin x$ függvény Maclaurin-sora.

---

## 2. feladat

a) Bizonyítsa be, hogy $\mathbb{R}$ nem megszámlálhatóan végtelen! *(5 pont)*

b) Mondja ki és bizonyítsa Weierstrass tételét, mely bizonyos függvények maximumáról és minimumáról szól. *(5 pont)*

c) Adja meg és bizonyítsa a szorzat $(fg)'$ differenciálási szabályát. *(5 pont)*

**Megoldás.**

### a) $\mathbb{R}$ nem megszámlálhatóan végtelen (Cantor tétele)

*1. Bizonyítás (egymásba skatulyázott intervallumokkal — a Cantor-tulajdonság alkalmazásával):*

Tegyük fel indirekt, hogy $\mathbb{R}$ megszámlálhatóan végtelen, vagyis elemei sorozatba rendezhetők:
$$\mathbb{R} = \{c_1, c_2, c_3, \dots\}.$$
Rekurzívan konstruáljunk egymásba skatulyázott, korlátos zárt intervallumok $[a_1, b_1] \supset [a_2, b_2] \supset \dots$ sorozatát ($a_n < b_n$) úgy, hogy minden $n \in \mathbb{N}^+$ esetén $c_n \notin [a_n, b_n]$:

1. **Első lépés ($n = 1$):** Válasszunk egy $c_1$-et nem tartalmazó korlátos zárt intervallumot, például $[a_1, b_1] = [c_1 + 1, c_1 + 2]$. Nyilván $a_1 < b_1$ és $c_1 \notin [a_1, b_1]$.
2. **Rekurziós lépés ($n - 1 \to n$):** Ha az $[a_{n-1}, b_{n-1}]$ intervallumot ($a_{n-1} < b_{n-1}$) már kijelöltük, osszuk három egyenlő részre ($d = b_{n-1} - a_{n-1} > 0$):
   $$I_1 = \left[a_{n-1},\ a_{n-1} + \frac{d}{3}\right], \qquad I_2 = \left[a_{n-1} + \frac{d}{3},\ a_{n-1} + \frac{2d}{3}\right], \qquad I_3 = \left[a_{n-1} + \frac{2d}{3},\ b_{n-1}\right].$$
   Mivel $a_{n-1} + \frac{d}{3} < a_{n-1} + \frac{2d}{3}$, a két szélső intervallum ($I_1$ és $I_3$) diszjunkt, ezért a $c_n$ szám legfeljebb az egyikükben lehet benne. Válasszuk $[a_n, b_n]$-nek azt a szélső harmadot ($I_1$ vagy $I_3$), amely **nem tartalmazza** $c_n$-et. Ekkor $[a_n, b_n] \subset [a_{n-1}, b_{n-1}]$, $a_n < b_n$, és $c_n \notin [a_n, b_n]$.

A Cantor-féle tulajdonság (egymásba skatulyázott korlátos zárt intervallumok közösrész-tétele) szerint a $\bigcap_{n=1}^{\infty} [a_n, b_n]$ metszet nem üres: létezik olyan $c \in \mathbb{R}$, amelyre $c \in [a_n, b_n]$ minden $n \in \mathbb{N}^+$ esetén.

Mivel feltettük, hogy $\mathbb{R} = \{c_1, c_2, \dots\}$, léteznie kell olyan $k \in \mathbb{N}^+$ indexnek, amelyre $c = c_k$. Ez azonban ellentmondás, mert $c \in [a_k, b_k]$, miközben a konstrukció szerint $c_k \notin [a_k, b_k]$.

Következésképpen $\mathbb{R}$ nem megszámlálhatóan végtelen. $\blacksquare$

*(Megjegyzés — 2. bizonyítás, Cantor átlós eljárása: Ha $\mathbb{R}$ megszámlálható volna, akkor a $(0, 1) \subset \mathbb{R}$ részhalmaz is megszámlálható volna, tehát elemei felsorolhatók: $c_n = 0{,}d_{n1}d_{n2}d_{n3}\dots$ ($n \ge 1$). A $c = 0{,}e_1 e_2 e_3 \dots$ szám, ahol $e_n = 5$, ha $d_{nn} \neq 5$, és $e_n = 4$, ha $d_{nn} = 5$, egyértelmű tizedes tört alakú — nincs benne $0$ vagy $9$ periódus —, $c \in (0, 1)$, mégis minden $n$-re az $n$-edik tizedesjegyében eltér $c_n$-től, tehát kimaradt a felsorolásból — ellentmondás.)*

---

### b) Weierstrass tétele maximumról és minimumról

> **Tétel (Weierstrass).** Legyen $[a, b] \subset \mathbb{R}$ ($a < b$) korlátos zárt intervallum, és legyen $f : [a, b] \to \mathbb{R}$ folytonos az $[a, b]$ intervallumon ($f \in C[a, b]$, azaz $f$ minden $x \in (a, b)$ pontban folytonos, $a$-ban jobbról, $b$-ben pedig balról folytonos). Ekkor $f$ felveszi a maximumát és a minimumát az $[a, b]$ intervallumon; vagyis léteznek olyan $x_{\min}, x_{\max} \in [a, b]$ helyek, amelyekre minden $x \in [a, b]$ esetén
> $$f(x_{\min}) \le f(x) \le f(x_{\max}).$$

*Bizonyítás (önálló bizonyítás a Bolzano–Weierstrass-tétellel):*

Tekintsük az $R(f) = \{f(x) : x \in [a, b]\}$ nem üres halmaz bővített értelemben vett szuprémumát:
$$M := \sup\{f(x) : x \in [a, b]\} \in \mathbb{R} \cup \{+\infty\}.$$
Konstruáljunk olyan $(x_n)$ sorozatot az $[a, b]$ intervallumban, amelyre $\lim_{n \to \infty} f(x_n) = M$:
- Ha $M = +\infty$ (vagyis $f$ nem felülről korlátos), akkor minden $n \in \mathbb{N}^+$-hoz létezik $x_n \in [a, b]$, amelyre $f(x_n) > n$; ekkor $f(x_n) \to +\infty = M$.
- Ha $M \in \mathbb{R}$, akkor a szuprémum $\varepsilon$-os jellemzése szerint minden $n \in \mathbb{N}^+$-hoz létezik $x_n \in [a, b]$, amelyre $M - \frac{1}{n} < f(x_n) \le M$; ekkor a rendőrelv szerint $f(x_n) \to M$.

Mivel minden $n \in \mathbb{N}^+$-ra $a \le x_n \le b$, az $(x_n)$ sorozat korlátos. A **Bolzano–Weierstrass-tétel** szerint van konvergens részsorozata: létezik $(x_{n_k})$ részsorozat és $c \in \mathbb{R}$, amelyre $x_{n_k} \to c$. Mivel $a \le x_{n_k} \le b$ minden $k$-ra, a rendezés határátmenetben való megőrzése miatt $c \in [a, b]$.

Mivel $f$ folytonos a $c \in [a, b]$ pontban (az $[a, b]$-re szorítkozva), a folytonosság átviteli elve szerint
$$\lim_{k \to \infty} f(x_{n_k}) = f(c) \in \mathbb{R}.$$
Másfelől az $\bigl(f(x_{n_k})\bigr)$ sorozat részsorozata az $M$-hez tartó $\bigl(f(x_n)\bigr)$ sorozatnak, ezért szintén $M$-hez tart. A határérték egyértelműsége miatt (bővített értelemben is):
$$M = f(c) \in \mathbb{R}.$$
Eszerint $M$ egyrészt véges, másrészt az $x_{\max} := c \in [a, b]$ helyen $f(x_{\max}) = M \ge f(x)$ teljesül minden $x \in [a, b]$-re, tehát $f$ felveszi a maximumát az $[a, b]$ intervallumon.

A minimum létezése ugyanígy adódik, ha a fenti eredményt a szintén folytonos $-f \in C[a, b]$ függvényre alkalmazzuk: létezik $x_{\min} \in [a, b]$, amelyre $-f(x_{\min}) \ge -f(x)$, vagyis $f(x_{\min}) \le f(x)$ minden $x \in [a, b]$ esetén. $\blacksquare$

*(Megjegyzés: Ha a korlátossági tételt külön már igazoltuk, akkor $M \in \mathbb{R}$ eleve adott, és az indirekt $g(x) = \frac{1}{M - f(x)}$ segédfüggvénnyel is gyorsan bizonyítható a maximum felvétele: ha $f(x) < M$ mindenütt, akkor $g \in C[a, b]$ korlátos, így $g(x) \le K \implies f(x) \le M - \frac{1}{K}$, ami ellentmond $M = \sup R(f)$-nek.)*

---

### c) A szorzat $(fg)'$ differenciálási szabálya

> **Tétel (szorzatszabály).** Ha az $f$ és $g$ függvények differenciálhatók az $a \in \mathbb{R}$ pontban, akkor az $fg$ szorzatfüggvény is differenciálható az $a$ pontban, és
> $$(fg)'(a) = f'(a)g(a) + f(a)g'(a).$$

*Bizonyítás.* Mivel $f$ és $g$ differenciálható $a$-ban, mindkettő értelmezve van $a$ egy közös $U$ környezetében (így $fg$ is értelmezett $U$-n). Továbbá $g$ differenciálhatóságából következik a folytonossága $a$-ban, hiszen $x \in U \setminus \{a\}$ esetén
$$g(x) - g(a) = \frac{g(x) - g(a)}{x - a} \cdot (x - a) \xrightarrow{x \to a} g'(a) \cdot 0 = 0, \qquad \text{azaz } \lim_{x \to a} g(x) = g(a).$$

Írjuk fel az $fg$ függvény $a$ pontbeli differenciahányadosát tetszőleges $x \in U \setminus \{a\}$ esetén, és vonjuk ki, majd adjuk hozzá a számlálóban az $f(a)g(x)$ tagot:
$$\frac{(fg)(x) - (fg)(a)}{x - a} = \frac{f(x)g(x) - f(a)g(x) + f(a)g(x) - f(a)g(a)}{x - a} = \frac{f(x) - f(a)}{x - a} \cdot g(x) + f(a) \cdot \frac{g(x) - g(a)}{x - a}.$$

Vegyük mindkét oldal $x \to a$ határértékét. A feltevések és $g$ folytonossága miatt:
- $\displaystyle\lim_{x \to a} \frac{f(x) - f(a)}{x - a} = f'(a)$,
- $\displaystyle\lim_{x \to a} g(x) = g(a)$,
- $\displaystyle\lim_{x \to a} \frac{g(x) - g(a)}{x - a} = g'(a)$.

A függvényhatárértékek műveleti szabályai (szorzat és összeg határértéke) alapján a differenciahányados határértéke létezik és véges, tehát $fg$ differenciálható az $a$ pontban, és
$$(fg)'(a) = \lim_{x \to a} \frac{(fg)(x) - (fg)(a)}{x - a} = f'(a)g(a) + f(a)g'(a). \qquad \blacksquare$$

::: elmelet
**Elméleti háttér — az alaptételek feltételei:**
- A **Weierstrass-tételben** mindhárom feltétel lényeges: $f(x) = x$ a $(0, 1)$ nyílt intervallumon folytonos és korlátos, még sincs sem maximuma, sem minimuma; $f(x) = x$ a $[0, +\infty)$ nem korlátos intervallumon nincs maximum; az $f(x) = x$ ($0 \le x < 1$), $f(1) = 0$ szakadásos függvénynek a $[0, 1]$-en nincs maximuma.
- A **szorzatszabály** bizonyításának kulcslépése a $g(x) \to g(a)$ folytonosság, amelyet a $g$ függvény $a$-beli differenciálhatósága garantál.
:::

---

## 3. feladat

Legyen $a_1 = 1$, $a_{n+1} = 4 - 2\sqrt{4 - a_n}$.

i) Mutassuk meg, hogy $a_n \in [0, 4]$ teljesül minden $n \in \mathbb{N}$-re.

ii) Mutassuk meg, hogy $a_n$ monoton.

iii) $a_n \to ?$ *(10 pont)*

**Megoldás.**

*(Megjegyzés a jelölésről: mivel a sorozat $a_1 = 1$-től indul, a feladatban $\mathbb{N} = \mathbb{N}^+ = \{1, 2, 3, \dots\}$.)*

**A sorozat minden $n \ge 1$-re a $[0, 4]$ intervallumba esik, (szigorúan) monoton csökkenő, és határértéke $\displaystyle\lim_{n \to \infty} a_n = \mathbf{0}$.**

### i) $a_n \in [0, 4]$ minden $n \in \mathbb{N}^+$ esetén

Bizonyítsuk az állítást teljes indukcióval $n \in \mathbb{N}^+$-ra (ez egyúttal azt is garantálja, hogy minden lépésben $4 - a_n \ge 0$, tehát a rekurzió jól definiált):

- **Alapeset ($n = 1$):** $a_1 = 1$, és nyilván $1 \in [0, 4]$.
- **Indukciós feltevés:** Tegyük fel, hogy valamely $n \in \mathbb{N}^+$ esetén $a_n \in [0, 4]$, azaz $0 \le a_n \le 4$.
- **Indukciós lépés ($n \to n + 1$):** Az indukciós feltevésből $(-1)$-gyel szorozva és $4$-et hozzáadva:
  $$0 \le 4 - a_n \le 4.$$
  Mivel a $\sqrt{\cdot}$ függvény monoton növekedő a $[0, +\infty)$ intervallumon:
  $$0 \le \sqrt{4 - a_n} \le \sqrt{4} = 2.$$
  Szorozzuk meg az egyenlőtlenségláncot $(-2)$-vel (az egyenlőtlenségek iránya megfordul):
  $$-4 \le -2\sqrt{4 - a_n} \le 0.$$
  Végül adjunk mindhárom oldalhoz $4$-et:
  $$0 \le 4 - 2\sqrt{4 - a_n} \le 4, \qquad \text{azaz } a_{n+1} \in [0, 4].$$

A teljes indukció elve szerint $a_n \in [0, 4]$ minden $n \in \mathbb{N}^+$-ra teljesül. $\blacksquare$

---

### ii) $(a_n)$ monotonitása

Megmutatjuk, hogy $(a_n)$ **monoton csökkenő**, azaz $a_{n+1} \le a_n$ minden $n \in \mathbb{N}^+$ esetén (sőt szigorúan monoton csökkenő).

*1. módszer (közvetlen becslés a rekurzióból):*

Rögzítsünk egy tetszőleges $n \in \mathbb{N}^+$ indexet, és vezessük be az $u_n := \sqrt{4 - a_n}$ jelölést. Az i) rész szerint $a_n \in [0, 4]$, ezért $u_n \in [0, 2]$ és $a_n = 4 - u_n^2$. Ekkor:
$$a_{n+1} - a_n = (4 - 2u_n) - (4 - u_n^2) = u_n^2 - 2u_n = u_n(u_n - 2).$$
Mivel $0 \le u_n \le 2$, teljesül $u_n \ge 0$ és $u_n - 2 \le 0$, így szorzatuk nempozitív:
$$a_{n+1} - a_n = u_n(u_n - 2) \le 0 \implies a_{n+1} \le a_n.$$
Tehát $(a_n)$ monoton csökkenő.

*(Megjegyzés: indukcióval ugyanígy látható, hogy $a_n \in (0, 4)$ minden $n \ge 1$-re, hiszen $a_1 = 1 \in (0, 4)$ és $0 < a_n < 4 \implies 0 < \sqrt{4 - a_n} < 2 \implies 0 < a_{n+1} < 4$. Emiatt $u_n \in (0, 2)$, tehát valójában $a_{n+1} < a_n$ minden $n \ge 1$-re: a sorozat **szigorúan** monoton csökkenő.)*

*2. módszer (teljes indukcióval az $f(x) = 4 - 2\sqrt{4 - x}$ függvény monotonitásával):*

Az $f(x) = 4 - 2\sqrt{4 - x}$ függvény szigorúan monoton növekedő a $[0, 4]$ intervallumon (mert ha $0 \le x < y \le 4$, akkor $4 - x > 4 - y \ge 0 \implies \sqrt{4 - x} > \sqrt{4 - y} \implies 4 - 2\sqrt{4 - x} < 4 - 2\sqrt{4 - y}$).
- *Alapeset ($n = 1$):* $a_2 = 4 - 2\sqrt{3} < 1 = a_1$, hiszen $3 < 2\sqrt{3} \iff 9 < 12$.
- *Indukciós lépés:* Ha $a_{n+1} < a_n$, akkor $f$ szigorú monoton növekedése miatt $a_{n+2} = f(a_{n+1}) < f(a_n) = a_{n+1}$.

Így teljes indukcióval $a_{n+1} < a_n$ minden $n \in \mathbb{N}^+$ esetén. $\blacksquare$

---

### iii) A sorozat határértéke

Az i) és ii) részek szerint az $(a_n)$ sorozat **monoton csökkenő** és **alulról korlátos** ($a_n \ge 0$). A monoton és korlátos sorozatok konvergenciatétele szerint tehát $(a_n)$ konvergens: létezik véges
$$L := \lim_{n \to \infty} a_n \in \mathbb{R}.$$

Mivel $(a_n)$ monoton csökkenő és $a_1 = 1$, minden $n \in \mathbb{N}^+$-ra teljesül $0 \le a_n \le 1$. A rendezés határátmenetben való megőrzése miatt ezért
$$0 \le L \le 1.$$

Tudjuk, hogy $\lim_{n \to \infty} a_{n+1} = L$ is teljesül. Mivel a $t \mapsto \sqrt{t}$ függvény folytonos a $[0, +\infty)$ intervallumon, és $4 - a_n \ge 0$, továbbá $4 - L \ge 3 > 0$, a rekurziós egyenlet mindkét oldalán elvégezhetjük az $n \to \infty$ határátmenetet:
$$L = 4 - 2\sqrt{4 - L} \iff 4 - L = 2\sqrt{4 - L}.$$
Mivel $4 - L \ge 0$, mindkét oldal nemnegatív, így a négyzetre emelés ekvivalens átalakítás:
$$(4 - L)^2 = 4(4 - L) \iff (4 - L)\bigl((4 - L) - 4\bigr) = 0 \iff -L(4 - L) = 0.$$
Ennek két megoldása van: $L = 0$ és $L = 4$.

Mivel azonban korábban igazoltuk, hogy $0 \le L \le 1$, az $L = 4$ érték nem lehetséges. Következésképpen
$$\lim_{n \to \infty} a_n = 0. \qquad \blacksquare$$

::: elmelet
**Elméleti háttér és zárt alakú ellenőrzés:**
- Rekurzív sorozatoknál a fixpont-egyenletnek gyakran **több** gyöke van (itt $0$ és $4$). A hamis gyök kizárásához elengedhetetlen a kezdeti tag és a monotonitás felhasználása ($a_n \le a_1 = 1 \implies L \le 1$). Ha például $a_1 = 4$-ről indultunk volna, a sorozat konstans $4$ lett volna; minden $a_1 \in [0, 4)$ esetén viszont $a_n \to 0$.
- *Érdekesség (zárt képlet):* Az $u_n = \sqrt{4 - a_n}$ helyettesítéssel a rekurzió a sokkal egyszerűbb $u_{n+1} = \sqrt{2u_n}$, $u_1 = \sqrt{3}$ alakra egyszerűsödik, amiből indukcióval $u_n = 2^{1 - 2^{-(n-1)}} \cdot 3^{2^{-n}}$, így
  $$a_n = 4 - u_n^2 = 4\left(1 - \left(\frac{3}{4}\right)^{2^{-(n-1)}}\right) \xrightarrow{n \to \infty} 4(1 - 1) = 0.$$
  Az első néhány tag számszerűen: $a_1 = 1$, $a_2 = 4 - 2\sqrt{3} \approx 0{,}5359$, $a_3 \approx 0{,}2776$, $a_4 \approx 0{,}1413$.
:::

---

## 4. feladat

a) Mondja ki és bizonyítsa a konvex függvények folytonosságára vonatkozó tételt és az ahhoz szükséges lemmát is! *(10 pont)*

b) Mondja ki és bizonyítsa a Lagrange-maradéktagos Taylor-formulát. Írja fel a $\sin x$ Taylor sorfejtését a $0$ körül, azaz a Maclaurin-sorát (a sorfejtés konvergenciáját nem kell bizonyítani). *(10 pont)*

**Megoldás.**

### a) Konvex függvények folytonossága és a hozzá szükséges lemma

**Jelölés és emlékeztető.** Legyen $I \subset \mathbb{R}$ intervallum és $f : I \to \mathbb{R}$ konvex függvény. Tetszőleges $a, b \in I$ ($a < b$) pontokra jelölje $h_{a,b}$ az $(a, f(a))$ és $(b, f(b))$ pontokon átmenő **húr** (szelőegyenes) függvényét:
$$h_{a,b}(x) = f(a) + \frac{f(b) - f(a)}{b - a}(x - a) = f(b) + \frac{f(b) - f(a)}{b - a}(x - b) \qquad (x \in \mathbb{R}).$$
A $h_{a,b}$ lineáris (tehát folytonos) függvény, amelyre $h_{a,b}(a) = f(a)$ és $h_{a,b}(b) = f(b)$. A konvexitás definíciója szerint minden $x \in [a, b]$-re $f(x) \le h_{a,b}(x)$, azaz minden $t \in [0, 1]$-re $f\bigl((1 - t)a + tb\bigr) \le (1 - t)f(a) + tf(b)$.

---

#### 1. A szükséges lemma

> **Lemma.** Legyen $f$ konvex az $I$ intervallumon, $a, b \in I$, $a < b$, és $x \in I \setminus [a, b]$. Ekkor
> $$f(x) \ge h_{a,b}(x).$$

*(Szavakban: a húr az $[a, b]$ intervallumon a grafikon fölött, az $[a, b]$ intervallumon kívül viszont a grafikon alatt — vagy rajta — halad.)*

*Bizonyítás (közvetlenül a konvexitás definíciójából).* Két esetet különböztetünk meg $x$ helyzete szerint:

- **1. eset: $x > b$.** Ekkor $a < b < x$, így $b$ felírható $a$ és $x$ konvex kombinációjaként:
  $$b = (1 - t)a + tx, \qquad \text{ahol } t = \frac{b - a}{x - a} \in (0, 1), \quad 1 - t = \frac{x - b}{x - a}.$$
  A konvexitás definícióját az $[a, x] \subset I$ intervallumon alkalmazva:
  $$f(b) \le \frac{x - b}{x - a} f(a) + \frac{b - a}{x - a} f(x).$$
  Vonjunk ki mindkét oldalból $f(a)$-t (felhasználva, hogy $\frac{x - b}{x - a} - 1 = -\frac{b - a}{x - a}$):
  $$f(b) - f(a) \le \frac{b - a}{x - a}\bigl(f(x) - f(a)\bigr).$$
  Szorozzuk meg mindkét oldalt a pozitív $\frac{x - a}{b - a}$ számmal és adjunk hozzá $f(a)$-t:
  $$f(a) + \frac{f(b) - f(a)}{b - a}(x - a) \le f(x), \qquad \text{azaz } h_{a,b}(x) \le f(x).$$

- **2. eset: $x < a$.** Ekkor $x < a < b$, így $a$ felírható $x$ és $b$ konvex kombinációjaként:
  $$a = (1 - t)x + tb, \qquad \text{ahol } t = \frac{a - x}{b - x} \in (0, 1), \quad 1 - t = \frac{b - a}{b - x}.$$
  A konvexitás definícióját az $[x, b] \subset I$ intervallumon alkalmazva:
  $$f(a) \le \frac{b - a}{b - x} f(x) + \frac{a - x}{b - x} f(b).$$
  Vonjunk ki mindkét oldalból $f(b)$-t (felhasználva, hogy $\frac{a - x}{b - x} - 1 = -\frac{b - a}{b - x}$):
  $$f(a) - f(b) \le \frac{b - a}{b - x}\bigl(f(x) - f(b)\bigr).$$
  Szorozzuk meg mindkét oldalt a pozitív $\frac{b - x}{b - a}$ számmal:
  $$\frac{b - x}{b - a}\bigl(f(a) - f(b)\bigr) \le f(x) - f(b).$$
  Mivel $(b - x)\bigl(f(a) - f(b)\bigr) = (x - b)\bigl(f(b) - f(a)\bigr)$, innen $f(b)$-t hozzáadva:
  $$f(b) + \frac{f(b) - f(a)}{b - a}(x - b) \le f(x), \qquad \text{azaz } h_{a,b}(x) \le f(x). \qquad \blacksquare$$

---

#### 2. A konvex függvények folytonosságának tétele

> **Tétel (konvex függvények folytonossága).** Ha $f$ konvex az $I$ **nyílt** intervallumon, akkor $f$ folytonos $I$-n (minden $c \in I$ pontban folytonos).

*Bizonyítás.* Legyen $c \in I$ tetszőleges. Mivel $I$ nyílt intervallum, választhatunk olyan $a, b \in I$ pontokat, amelyekre $a < c < b$.

- **Jobb oldali folytonosság ($x \to c + 0$):** Legyen $x \in (c, b)$.
  - Mivel $x \notin [a, c]$, a lemmát az $[a, c]$ intervallumra alkalmazva: $h_{a,c}(x) \le f(x)$.
  - Mivel $x \in [c, b]$, a konvexitás definíciója szerint: $f(x) \le h_{c,b}(x)$.
  Így minden $x \in (c, b)$ pontban a függvény két egyenes közé szorul:
  $$h_{a,c}(x) \le f(x) \le h_{c,b}(x).$$
  Mivel $h_{a,c}$ és $h_{c,b}$ lineáris (tehát folytonos) függvények, és $h_{a,c}(c) = f(c) = h_{c,b}(c)$, ezért $x \to c + 0$ esetén mindkét szélső kifejezés $f(c)$-hez tart. A rendőrelv szerint
  $$\lim_{x \to c + 0} f(x) = f(c).$$

- **Bal oldali folytonosság ($x \to c - 0$):** Legyen $x \in (a, c)$.
  - Mivel $x \notin [c, b]$, a lemmát a $[c, b]$ intervallumra alkalmazva: $h_{c,b}(x) \le f(x)$.
  - Mivel $x \in [a, c]$, a konvexitás definíciója szerint: $f(x) \le h_{a,c}(x)$.
  Így minden $x \in (a, c)$ esetén:
  $$h_{c,b}(x) \le f(x) \le h_{a,c}(x).$$
  Mivel $x \to c - 0$ esetén ismét mindkét szélső lineáris függvény $f(c)$-hez tart, a rendőrelv alapján
  $$\lim_{x \to c - 0} f(x) = f(c).$$

Mivel a bal és a jobb oldali határérték is létezik és egyenlő $f(c)$-vel, $\lim_{x \to c} f(x) = f(c)$, azaz $f$ folytonos a $c$ pontban. Mivel $c \in I$ tetszőleges volt, $f$ folytonos az $I$ intervallumon. $\blacksquare$

*(Megjegyzés: Az $I$ intervallum nyíltsága lényeges. Zárt intervallum végpontjában a konvex függvény felfelé ugorhat anélkül, hogy elveszítené konvexitását; például az $f(x) = 0$ a $(0, 1)$-en, $f(0) = f(1) = 1$ függvény konvex a $[0, 1]$-en, mégsem folytonos a $0$ és az $1$ pontban.)*

---

### b) A Lagrange-maradéktagos Taylor-formula és a $\sin x$ Maclaurin-sora

#### 1. A tétel kimondása

> **Tétel (Taylor-formula Lagrange-féle maradéktaggal).** Legyen $n \in \mathbb{N}_0$, $a, x \in \mathbb{R}$, $x \neq a$, és jelölje $I$ az $a$ és $x$ által határolt zárt intervallumot ($[a, x]$, ha $a < x$, illetve $[x, a]$, ha $x < a$), $I^\circ$ pedig a belsejét. Tegyük fel, hogy az $f$ függvény $n$-szer differenciálható $I$-n úgy, hogy $f^{(n)}$ folytonos $I$-n, és $(n + 1)$-szer differenciálható $I^\circ$-n *(különösen teljesül ez, ha $f$ $(n + 1)$-szer differenciálható $I$-n)*. Ekkor létezik olyan $c \in I^\circ$ (azaz szigorúan $a$ és $x$ közötti pont), amelyre
> $$f(x) = \underbrace{\sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k}_{T_n(x)} + \underbrace{\frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n+1}}_{R_n(x)},$$
> ahol $T_n(x)$ az $f$ függvény $a$ körüli $n$-edik Taylor-polinomja, $R_n(x)$ pedig a **Lagrange-féle maradéktag**.

---

#### 2. Bizonyítás

Rögzítsük az $a$ és $x$ ($x \neq a$) pontokat, és definiáljuk az $I$ intervallumon a $t$ változó alábbi két segédfüggvényét:
$$R(t) := \sum_{k=0}^{n} \frac{f^{(k)}(t)}{k!}(x - t)^k - f(x), \qquad h(t) := (x - t)^{n+1}.$$

1. **Végponti értékek:**
   - A $t = x$ helyen a szummában minden $k \ge 1$ tag $0$, így $R(x) = f(x) - f(x) = 0$, továbbá $h(x) = 0$.
   - A $t = a$ helyen $R(a) = T_n(x) - f(x)$ és $h(a) = (x - a)^{n+1}$.

2. **Folytonosság és differenciálhatóság:**
   A feltevések szerint $f, f', \dots, f^{(n)}$ folytonosak $I$-n és differenciálhatók $I^\circ$-n, tehát $R$ folytonos $I$-n és differenciálható $I^\circ$-n. A $h$ polinom szintén folytonos $I$-n és differenciálható $I^\circ$-n, deriváltja pedig
   $$h'(t) = -(n + 1)(x - t)^n,$$
   amely minden $t \in I^\circ$ esetén nem nulla (mivel $t \neq x$).

3. **Az $R'(t)$ derivált kiszámítása:**
   A $k = 0$ tag deriváltja $f'(t)$. Minden $1 \le k \le n$ esetén a szorzatszabállyal:
   $$\frac{d}{dt}\left(\frac{f^{(k)}(t)}{k!}(x - t)^k\right) = \frac{f^{(k+1)}(t)}{k!}(x - t)^k - \frac{f^{(k)}(t)}{(k - 1)!}(x - t)^{k-1}.$$
   Összegezve $k = 0, 1, \dots, n$-re a tagok **teleszkopikusan** kiesnek (minden $1 \le k \le n$ esetén a második tag kioltja a $(k - 1)$-edik tag első felét), és csak az utolsó ($k = n$) tag első fele marad:
   $$R'(t) = f'(t) + \sum_{k=1}^{n}\left[\frac{f^{(k+1)}(t)}{k!}(x - t)^k - \frac{f^{(k)}(t)}{(k - 1)!}(x - t)^{k-1}\right] = \frac{f^{(n+1)}(t)}{n!}(x - t)^n.$$
   *(Ellenőrzés: $n = 0$ esetén a szumma üres, és $R(t) = f(t) - f(x) \implies R'(t) = f'(t) = \frac{f^{(1)}(t)}{0!}(x - t)^0$, a képlet ekkor is érvényes.)*

4. **A Cauchy-féle középértéktétel alkalmazása:**
   Az $R$ és $h$ függvények teljesítik a **Cauchy-féle középértéktétel** feltételeit az $I$ intervallumon. Létezik tehát olyan $c \in I^\circ$ (szigorúan $a$ és $x$ között), amelyre — akár $a < x$, akár $x < a$, hiszen a hányados szimmetrikus a végpontok felcserélésére —:
   $$\frac{R(x) - R(a)}{h(x) - h(a)} = \frac{R'(c)}{h'(c)}.$$
   Behelyettesítve a kiszámolt értékeket, és a jobb oldalon a nem nulla $(x - c)^n$ tényezővel egyszerűsítve:
   $$\frac{0 - \bigl(T_n(x) - f(x)\bigr)}{0 - (x - a)^{n+1}} = \frac{\frac{f^{(n+1)}(c)}{n!}(x - c)^n}{-(n + 1)(x - c)^n} = -\frac{f^{(n+1)}(c)}{(n + 1)!}.$$
   A bal oldal $-\dfrac{f(x) - T_n(x)}{(x - a)^{n+1}}$, így mindkét oldalt $-(x - a)^{n+1}$-gyel szorozva kapjuk:
   $$f(x) - T_n(x) = \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n+1},$$
   vagyis
   $$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k + \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n+1}. \qquad \blacksquare$$

---

#### 3. A $\sin x$ függvény Maclaurin-sora ($0$ körüli Taylor-sora)

Számítsuk ki $f(x) = \sin x$ deriváltjait a $0$ pontban:
- $f(x) = \sin x \implies f(0) = 0$,
- $f'(x) = \cos x \implies f'(0) = 1$,
- $f''(x) = -\sin x \implies f''(0) = 0$,
- $f'''(x) = -\cos x \implies f'''(0) = -1$,
- $f^{(4)}(x) = \sin x \implies f^{(4)}(0) = 0$.

A deriváltak $4$-es periódussal ismétlődnek, így minden $m \in \mathbb{N}_0$ esetén:
$$f^{(2m)}(0) = 0, \qquad f^{(2m + 1)}(0) = (-1)^m.$$

A $0$ körüli Taylor-sor (Maclaurin-sor) általános képletébe, $\displaystyle\sum_{k=0}^{\infty} \frac{f^{(k)}(0)}{k!} x^k$-be helyettesítve a páros kitevőjű tagok eltűnnek, és marad:
$$\sin x = \sum_{m=0}^{\infty} \frac{(-1)^m}{(2m + 1)!}\, x^{2m + 1} = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots \qquad (x \in \mathbb{R}).$$

::: elmelet
**Elméleti háttér — miért működik mindkét gondolatmenet?**
- A **konvex függvények folytonossága** valójában még erősebb állításból is következik: a húrok meredekségeinek monotonitása miatt minden $[u, v] \subset I$ korlátos zárt részintervallumon $f$ **Lipschitz-folytonos**, sőt minden belső pontban létezik a bal és a jobb oldali deriváltja is.
- A **Lagrange-maradéktagos Taylor-formula** $n = 0$ esetén éppen a Lagrange-féle középértéktételbe megy át ($f(x) = f(a) + f'(c)(x - a)$). A $\sin x$ Maclaurin-sorának konvergenciája minden $x \in \mathbb{R}$-re azonnal látszik a Lagrange-maradéktagból: $\left|R_n(x)\right| = \frac{\left|\sin^{(n+1)}(c)\right|}{(n + 1)!}|x|^{n+1} \le \frac{|x|^{n+1}}{(n + 1)!} \to 0$ ($n \to \infty$).
:::

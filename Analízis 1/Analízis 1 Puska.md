# Analízis 1 Puska

> A jegyzet (*Előkészületek – XIII. rész*) sorrendjében összegyűjtött összes azonosság, összefüggés, nevezetes egyenlőtlenség, határérték és szabály.

---

## 1. Előkészületek — Logika és halmazok (A–C. szakasz)

| Megnevezés | Összefüggés |
| --- | --- |
| **Kontrapozíció** | $(A \implies B) \iff (\neg B \implies \neg A)$ |
| **De Morgan-azonosságok (logikai)** | $\neg(A \wedge B) \iff (\neg A) \vee (\neg B), \qquad \neg(A \vee B) \iff (\neg A) \wedge (\neg B)$ |
| **Implikáció tagadása** | $\neg(A \implies B) \iff A \wedge \neg B$ |
| **Kvantorok tagadása** | $\neg\big(\forall x : P(x)\big) \iff \exists x : \neg P(x), \qquad \neg\big(\exists x : P(x)\big) \iff \forall x : \neg P(x)$ |
| **Halmazműveletek** | $A \cup B = \{x : x \in A \vee x \in B\}, \quad A \cap B = \{x : x \in A \wedge x \in B\}, \quad A \setminus B = \{x : x \in A \wedge x \notin B\}$ |
| **Végtelen unió és metszet** | $\bigcup_{n=1}^{\infty} A_n = \{x : \exists n,\ x \in A_n\}, \qquad \bigcap_{n=1}^{\infty} A_n = \{x : \forall n,\ x \in A_n\}$ |

---

## 2. A valós számok, abszolút érték és véges összegek (I. rész, 2–9. szakasz)

#### Rendezési és egyenlőtlenségi alapszabályok (§3)

| Megnevezés | Összefüggés |
| --- | --- |
| **Különbség előjele** | $a < b \iff 0 < b - a$ |
| **Összeadás és negatív szorzó** | $(a < b \wedge c < d) \implies a + c < b + d; \qquad (a < b \wedge c < 0) \implies ac > bc$ |
| **Négyzet és reciprok** | $a \neq 0 \implies a^2 > 0 \ (\text{spec. } 1 > 0); \qquad 0 < a < b \implies 0 < \frac{1}{b} < \frac{1}{a}$ |

#### Abszolút érték és háromszög-egyenlőtlenségek (§4–5)

| Megnevezés | Összefüggés |
| --- | --- |
| **Alaptulajdonságok** | $\vert{}x\vert{} = \vert{}{-}x\vert{}, \quad -\vert{}x\vert{} \le x \le \vert{}x\vert{}, \quad \vert{}ab\vert{} = \vert{}a\vert{}\cdot\vert{}b\vert{}$ |
| **Intervallumos ekvivalenciák ($r > 0$)** | $\vert{}x\vert{} < r \iff -r < x < r, \qquad \vert{}x - a\vert{} < r \iff a - r < x < a + r$ |
| **Háromszög-egyenlőtlenség ($\Delta$)** | $\vert{}a + b\vert{} \le \vert{}a\vert{} + \vert{}b\vert{}, \qquad \vert{}a - b\vert{} \le \vert{}a - c\vert{} + \vert{}c - b\vert{}$ |
| **Fordított háromszög-egyenlőtlenség** | $\big\vert{}\,\vert{}a\vert{} - \vert{}b\vert{}\,\big\vert{} \le \vert{}a - b\vert{}$ |
| **Általánosított $\Delta$-egyenlőtlenség** | $\vert{}a_1 + a_2 + \dots + a_n\vert{} \le \vert{}a_1\vert{} + \vert{}a_2\vert{} + \dots + \vert{}a_n\vert{}$ |

#### Nevezetes véges összegek és indukciós becslések (§5)

| Megnevezés | Összefüggés |
| --- | --- |
| **Első $n$ természetes szám összege** | $1 + 2 + \dots + n = \sum_{k=1}^{n} k = \frac{n(n+1)}{2}$ |
| **Első $n$ négyzetszám összege** | $1^2 + 2^2 + \dots + n^2 = \sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$ |
| **Kettőhatvány és négyzet** | $2^n \ge n^2 \quad (n \ge 4), \qquad 2^n > n^2 \quad (n \ge 5)$ |

#### Szuprémum, infimum és arkhimédészi következmény (§7–9)

| Megnevezés | Összefüggés |
| --- | --- |
| **$\sup$ $\varepsilon$-os jellemzése** | $s = \sup H \iff (\forall h \in H : h \le s) \wedge (\forall \varepsilon > 0\ \exists h \in H : h > s - \varepsilon)$ |
| **$\inf$ $\varepsilon$-os jellemzése** | $m = \inf H \iff (\forall h \in H : h \ge m) \wedge (\forall \varepsilon > 0\ \exists h \in H : h < m + \varepsilon)$ |
| **Tükrözés és üres halmaz** | $\inf H = -\sup(-H), \quad \sup(-H) = -\inf H, \quad \sup \emptyset = -\infty, \quad \inf \emptyset = +\infty$ |
| **Összeghalmaz és részhalmaz** | $\sup(A + B) = \sup A + \sup B; \qquad A \subset B \implies \sup A \le \sup B$ |
| **Arkhimédészi következmény** | $\big(x \ge 0 \wedge \forall n \in \mathbb{N} : x \le \frac{1}{n}\big) \implies x = 0$ |

---

## 3. Nevezetes egyenlőtlenségek és a binomiális tétel (II. rész, 10–12. szakasz)

| Megnevezés | Összefüggés | Feltétel / Megjegyzés |
| --- | --- | --- |
| **Nevezetes közepek** | $h = \frac{n}{\sum_{k=1}^{n}\frac{1}{a_k}}, \quad m = \sqrt[n]{\prod_{k=1}^{n} a_k}, \quad S = \frac{1}{n}\sum_{k=1}^{n} a_k$ | $a_1, \dots, a_n > 0$ |
| **Közepek egyenlőtlensége** | $h \le m \le S$ | Egyenlőség $\iff a_1 = \dots = a_n$ |
| **Két tagra (reciprokösszeg)** | $x + \frac{1}{x} \ge 2$ | $x > 0$ (egyenlőség $\iff x = 1$) |
| **Binomiális tétel** | $(a + b)^n = \sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}$ | $n \in \mathbb{N}$ (spec. $(1+x)^n = 1 + nx + \binom{n}{2}x^2 + \dots + x^n$) |
| **Bernoulli-egyenlőtlenség** | $(1 + x)^n \ge 1 + nx$ | $x \ge -1,\ n \in \mathbb{N}$ (egyenlőség $n \ge 2$-re $\iff x = 0$) |
| **Bernoulli racionális/valós kitevőre** | $0 < r < 1 \implies (1+x)^r \le 1 + rx; \qquad r > 1 \vee r < 0 \implies (1+x)^r \ge 1 + rx$ | $x \ge -1$ ($r < 0$-ra $x > -1$); spec. $\sqrt{1+x} \le 1 + \frac{x}{2}$ |

---

## 4. Függvények, inverz és kompozíció (III. rész, 13–16. szakasz)

| Megnevezés | Összefüggés |
| --- | --- |
| **Inverz függvény** | $f^{-1}(b) = a \iff f(a) = b, \qquad (f^{-1})^{-1} = f$ |
| **Kompozíció** | $(g \circ f)(a) = g\big(f(a)\big), \qquad h \circ (g \circ f) = (h \circ g) \circ f$ |
| **Inverz és kompozíció** | $f^{-1} \circ f = \mathrm{id}_A, \qquad f \circ f^{-1} = \mathrm{id}_B$ |

---

## 5. Számsorozatok és határértékük (IV. rész, 17–28. szakasz)

#### Definíciók és alaptulajdonságok (§17–20)

| Megnevezés | Összefüggés |
| --- | --- |
| **Az $(e_n)$ és $(d_n)$ sorozatok** | $e_n = \left(1 + \frac{1}{n}\right)^n, \quad d_n = \left(1 + \frac{1}{n}\right)^{n+1} = e_n\left(1 + \frac{1}{n}\right), \quad 2 = e_1 \le e_n < e < d_n \le d_1 = 4$ |
| **Határérték-ekvivalenciák** | $a_n \to a \iff a_n - a \to 0, \qquad a_n \to 0 \iff \vert{}a_n\vert{} \to 0, \qquad a_n \to a \implies \vert{}a_n\vert{} \to \vert{}a\vert{}$ |
| **Szomszédos tagok és rendezés** | $a_n \to a \implies a_{n+1} - a_n \to 0; \qquad \big(a_n \le b_n,\ a_n \to a,\ b_n \to b\big) \implies a \le b$ |
| **Monoton sorozat határértéke** | Monoton növekedő $(a_n)$-re $\lim_{n\to\infty} a_n = \sup\{a_n : n \in \mathbb{N}\} \in \overline{\mathbb{R}}$ (csökkenőre $\inf$) |

#### Nevezetes sorozathatárértékek és műveleti szabályok (§21–28)

| Megnevezés | Összefüggés | Feltétel / Megjegyzés |
| --- | --- | --- |
| **Az $e$ szám definíciója** | $\lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^n = \lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^{n+1} = e$ | $e \approx 2{,}718281828\dots$ |
| **Mértani sorozat** | $\lim_{n\to\infty} q^n = \begin{cases} +\infty & \text{ha } q > 1 \\ 1 & \text{ha } q = 1 \\ 0 & \text{ha } \vert{}q\vert{} < 1 \end{cases}$ | $q \le -1$-re nincs határérték |
| **Gyökös határértékek** | $\lim_{n\to\infty}\sqrt[n]{a} = 1 \quad (a > 0), \qquad \lim_{n\to\infty}\sqrt[n]{n} = 1$ | $\lim_{n\to\infty}\sqrt[n]{a^n + b^n} = \max\{a, b\} \ (a, b > 0)$ |
| **Műveleti szabályok** | $\lim(a_n \pm b_n) = a \pm b, \quad \lim(a_n b_n) = ab, \quad \lim\frac{a_n}{b_n} = \frac{a}{b}\ (b \neq 0)$ | Nullsorozat $\times$ korlátos $\to 0$ |
| **Szorzateltérés szétbontása** | $a_n b_n - ab = a_n(b_n - b) + b(a_n - a)$ | Szorzatszabály bizonyításához |
| **Konjugálttal való bővítés** | $\sqrt{A} - \sqrt{B} = \frac{A - B}{\sqrt{A} + \sqrt{B}}$ | Pl. $\sqrt{n^2 + n} - n = \frac{n}{\sqrt{n^2 + n} + n} \to \frac{1}{2}$ |
| **Cesàro-tétel** | $a_n \to a \implies \frac{a_1 + a_2 + \dots + a_n}{n} \to a$ | Megfordítása nem igaz |
| **Cauchy-kritérium** | $(a_n)$ konvergens $\iff \forall \varepsilon > 0\ \exists n_0\ \forall n, m \ge n_0 : \vert{}a_n - a_m\vert{} < \varepsilon$ | — |

---

## 6. Limesz szuperior és inferior (VI. rész, 33–34. szakasz)

| Megnevezés | Összefüggés |
| --- | --- |
| **Definíció** | $\limsup_{n\to\infty} a_n = \lim_{n\to\infty}\sup_{k \ge n} a_k = \inf_n\sup_{k \ge n} a_k, \qquad \liminf_{n\to\infty} a_n = \lim_{n\to\infty}\inf_{k \ge n} a_k = \sup_n\inf_{k \ge n} a_k$ |
| **Alapvető összefüggések** | $\liminf a_n \le \limsup a_n, \qquad \liminf a_n = -\limsup(-a_n)$ |
| **Kapcsolat a határértékkel** | $\lim_{n\to\infty} a_n = a \in \overline{\mathbb{R}} \iff \limsup_{n\to\infty} a_n = \liminf_{n\to\infty} a_n = a$ |
| **Szubadditivitás** | $\limsup(a_n + b_n) \le \limsup a_n + \limsup b_n$ (korlátosakra); $a_n \to a \implies \limsup(a_n + b_n) = a + \limsup b_n$ |
| **Sűrűsödési értékek** | $\limsup a_n = \max\{\alpha \in \overline{\mathbb{R}} : \alpha \text{ sűrűsödési érték}\}, \quad \liminf a_n = \min\{\alpha \in \overline{\mathbb{R}} : \alpha \text{ sűrűsödési érték}\}$ |

---

## 7. Végtelen sorok (VII. rész, 35–37. szakasz)

| Megnevezés | Összefüggés | Feltétel / Megjegyzés |
| --- | --- | --- |
| **Részletösszeg és szelet** | $s_n = \sum_{k=1}^{n} a_k, \qquad s_m - s_{n-1} = \sum_{k=n}^{m} a_k$ | $\sum_{k=1}^{\infty} a_k = \lim_{n\to\infty} s_n$ |
| **Linearitás** | $\sum_{k=1}^{\infty}(a_k + b_k) = \sum_{k=1}^{\infty} a_k + \sum_{k=1}^{\infty} b_k, \qquad \sum_{k=1}^{\infty} c\,a_k = c\sum_{k=1}^{\infty} a_k$ | Konvergens sorokra |
| **Szükséges feltétel** | $\sum a_k \text{ konvergens} \implies a_k \to 0$ | Megfordítása nem igaz! |
| **Teleszkopikus felbontások** | $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1} \implies \sum_{k=1}^{\infty}\frac{1}{k(k+1)} = 1$ | $\sum_{n=1}^{\infty}\frac{1}{n(n+1)(n+2)} = \frac{1}{4}$ |
| **Véges mértani összeg** | $1 + q + q^2 + \dots + q^n = \sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q}$ | $q \neq 1$ |
| **Végtelen mértani sor** | $\sum_{n=0}^{\infty} q^n = \frac{1}{1 - q}, \qquad \sum_{n=0}^{\infty} a q^n = \frac{a}{1 - q}$ | $\vert{}q\vert{} < 1$ ($\vert{}q\vert{} \ge 1$-re divergens) |
| **Bázeli sor** | $\sum_{n=1}^{\infty}\frac{1}{n^2} = \frac{\pi^2}{6} < 2$ | $\sum \frac{1}{n^p}$ konvergens $p \ge 2$-re |
| **Harmonikus sorok** | $\sum_{n=1}^{\infty}\frac{1}{n} = +\infty, \qquad \sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n} = \ln 2$ | Váltakozó sor átrendezése megváltoztathatja az összeget |
| **Az $e$ szám sora** | $e = \sum_{k=0}^{\infty}\frac{1}{k!} = 1 + \frac{1}{1!} + \frac{1}{2!} + \dots$ | — |

---

## 8. Valós függvények és konvexitás (VIII. rész, 38–44. szakasz)

#### Nevezetes függvények és globális tulajdonságok (§38–40)

| Megnevezés | Összefüggés |
| --- | --- |
| **Függvényműveletek** | $(f \pm g)(x) = f(x) \pm g(x), \quad (f\cdot g)(x) = f(x)g(x), \quad \left(\frac{f}{g}\right)(x) = \frac{f(x)}{g(x)}$ |
| **Előjelfüggvény ($\operatorname{sgn}$)** | $\vert{}x\vert{} = x\cdot\operatorname{sgn}(x)$ |
| **Egészrész és törtrész** | $[x] \le x < [x] + 1, \quad \{x\} = x - [x] \in [0, 1), \quad [x + 1] = [x] + 1, \quad \{x + 1\} = \{x\}$ |
| **Negatív törtrész** | $\{-x\} = 1 - \{x\} \ (x \notin \mathbb{Z}), \qquad \{-x\} = 0 \ (x \in \mathbb{Z})$ |
| **Paritás és felbontás** | $f(-x) = f(x)$ (páros), $f(-x) = -f(x)$ (páratlan); $f(x) = \frac{f(x)+f(-x)}{2} + \frac{f(x)-f(-x)}{2}$ |
| **Periodicitás** | $f(x + p) = f(x)$ |

#### Konvexitás, Jensen-egyenlőtlenség és a négyzetes közép (§42–44)

| Megnevezés | Összefüggés | Feltétel / Megjegyzés |
| --- | --- | --- |
| **Húr egyenlete** | $h_{a,b}(x) = f(a) + \frac{f(b) - f(a)}{b - a}(x - a) = f(b) + \frac{f(b) - f(a)}{b - a}(x - b)$ | Konvex: $f(x) \le h_{a,b}(x)$ ($x \in [a, b]$) |
| **Jensen-egyenlőtlenség (2 tag)** | $f(px + qy) \le p\,f(x) + q\,f(y)$ | $p, q > 0,\ p + q = 1$; konkávra $\ge$ |
| **Jensen-egyenlőtlenség ($n$ tag)** | $f\!\left(\sum_{k=1}^{n} p_k x_k\right) \le \sum_{k=1}^{n} p_k f(x_k), \qquad f\!\left(\frac{x_1 + \dots + x_n}{n}\right) \le \frac{f(x_1) + \dots + f(x_n)}{n}$ | $p_k > 0,\ \sum_{k=1}^n p_k = 1$ |
| **Gyenge konvexitás** | $f\!\left(\frac{x + y}{2}\right) \le \frac{f(x) + f(y)}{2}$ | Folytonos függvényre $\iff$ konvexitás |
| **Három húr lemma** | $\frac{f(x) - f(a)}{x - a} \le \frac{f(b) - f(a)}{b - a} \le \frac{f(b) - f(x)}{b - x}$ | $f$ konvex, $a < x < b$ |
| **Négyzetes közép ($Q$) és lánc** | $h \le m \le S \le Q, \qquad Q = \sqrt{\frac{a_1^2 + \dots + a_n^2}{n}}$ | $a_1, \dots, a_n > 0$ |

---

## 9. Függvények határértéke és folytonosság (IX–X. rész, 45–57. szakasz)

| Megnevezés | Összefüggés |
| --- | --- |
| **Féloldali határértékek** | $\lim_{x \to a} f(x) = b \iff \lim_{x \to a-0} f(x) = \lim_{x \to a+0} f(x) = b$ |
| **Átviteli elv (Heine)** | $\lim_{x \to \alpha} f(x) = \gamma \iff \forall (a_n) \subset \dot{U},\ a_n \to \alpha : f(a_n) \to \gamma$ |
| **Folytonosság** | $f$ folytonos $a$-ban $\iff \lim_{x \to a} f(x) = f(a) \iff \lim_{x \to a-0} f(x) = \lim_{x \to a+0} f(x) = f(a)$ |
| **Folytonos függvény és $\lim$** | $\lim_{n\to\infty} f(a_n) = f\!\left(\lim_{n\to\infty} a_n\right), \qquad \lim_{x \to \alpha} f(g(x)) = f\!\left(\lim_{x \to \alpha} g(x)\right)$ |
| **Zárt intervallum képe** | $f \in C[a, b] \implies f\big([a, b]\big) = \left[\min_{[a, b]} f,\ \max_{[a, b]} f\right]$ |
| **Monoton függvény határértékei** | Monoton növekedő $f$-re: $f(a - 0) = \sup_{x < a} f(x) \le f(a) \le \inf_{x > a} f(x) = f(a + 0)$ |
| **Ugrás nagysága** | $f(a + 0) - f(a - 0)$ |

---

## 10. Az elemi függvények összefüggései (XI. rész, 58–65. szakasz)

### 10.1. Trigonometrikus (kör-) függvények (§58)

#### Alapazonosságok, definíciók és becslések

| Megnevezés | Összefüggés |
| --- | --- |
| **Pitagoraszi alapazonosság** | $\sin^2 x + \cos^2 x = 1$ |
| **Tangens és kotangens** | $\operatorname{tg} x = \frac{\sin x}{\cos x}, \qquad \operatorname{ctg} x = \frac{\cos x}{\sin x}, \qquad \operatorname{tg} x \cdot \operatorname{ctg} x = 1$ |
| **Szekáns és koszekáns kapcsolata** | $1 + \operatorname{tg}^2 x = \frac{1}{\cos^2 x}, \qquad 1 + \operatorname{ctg}^2 x = \frac{1}{\sin^2 x}$ |
| **Periodicitás** | $\sin(x + 2\pi) = \sin x, \quad \cos(x + 2\pi) = \cos x, \quad \operatorname{tg}(x + \pi) = \operatorname{tg} x, \quad \operatorname{ctg}(x + \pi) = \operatorname{ctg} x$ |
| **Félperiódusos eltolás** | $\sin(x + \pi) = -\sin x, \qquad \cos(x + \pi) = -\cos x, \qquad \cos(k\pi) = (-1)^k, \quad \sin(k\pi) = 0 \ (k \in \mathbb{Z})$ |
| **Paritás (párosság/páratlanság)** | $\sin(-x) = -\sin x, \quad \cos(-x) = \cos x, \quad \operatorname{tg}(-x) = -\operatorname{tg} x, \quad \operatorname{ctg}(-x) = -\operatorname{ctg} x$ |
| **Kiegészítő szögek** | $\sin\left(\frac{\pi}{2} - x\right) = \cos x, \qquad \cos\left(\frac{\pi}{2} - x\right) = \sin x, \qquad \operatorname{tg}\left(\frac{\pi}{2} - x\right) = \operatorname{ctg} x$ |
| **Nevezetes értékek** | $\sin 0 = 0,\ \sin\frac{\pi}{6} = \frac{1}{2},\ \sin\frac{\pi}{4} = \frac{\sqrt{2}}{2},\ \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2},\ \sin\frac{\pi}{2} = 1; \quad \cos 0 = 1,\ \cos\frac{\pi}{2} = 0,\ \cos\pi = -1$ |
| **Becslések és Lipschitz-tulajdonság** | $\vert{}\sin x\vert{} \le \vert{}x\vert{}\ (x \neq 0\text{-ra } <), \quad \sin x < x < \operatorname{tg} x\ \left(0 < x < \frac{\pi}{2}\right); \quad \vert{}\sin x - \sin y\vert{} \le \vert{}x - y\vert{}, \quad \vert{}\cos x - \cos y\vert{} \le \vert{}x - y\vert{}$ |

#### Addíciós tételek (összeg és különbség)

| Függvény | Képlet |
| --- | --- |
| $\sin(x \pm y)$ | $\sin x \cos y \pm \cos x \sin y$ |
| $\cos(x \pm y)$ | $\cos x \cos y \mp \sin x \sin y$ |
| $\operatorname{tg}(x \pm y)$ | $\frac{\operatorname{tg} x \pm \operatorname{tg} y}{1 \mp \operatorname{tg} x \operatorname{tg} y}$ |
| $\operatorname{ctg}(x \pm y)$ | $\frac{\operatorname{ctg} x \operatorname{ctg} y \mp 1}{\operatorname{ctg} y \pm \operatorname{ctg} x}$ |

#### Kétszeres és félszög-összefüggések

| Megnevezés | Képlet |
| --- | --- |
| **Kétszeres szög szinusza** | $\sin(2x) = 2\sin x \cos x = \frac{2\operatorname{tg} x}{1 + \operatorname{tg}^2 x}$ |
| **Kétszeres szög koszinusza** | $\cos(2x) = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x = \frac{1 - \operatorname{tg}^2 x}{1 + \operatorname{tg}^2 x}$ |
| **Kétszeres szög tangense** | $\operatorname{tg}(2x) = \frac{2\operatorname{tg} x}{1 - \operatorname{tg}^2 x}$ |
| **Hatványcsökkentő (félszög)** | $\sin^2 x = \frac{1 - \cos(2x)}{2}, \qquad \cos^2 x = \frac{1 + \cos(2x)}{2}, \qquad \operatorname{tg}^2 x = \frac{1 - \cos(2x)}{1 + \cos(2x)}$ |
| **Univerzális helyettesítés ($t = \operatorname{tg}\frac{x}{2}$)** | $\sin x = \frac{2t}{1+t^2}, \qquad \cos x = \frac{1-t^2}{1+t^2}, \qquad \operatorname{tg} x = \frac{2t}{1-t^2}$ |

#### Szorzatok és összegek átalakítása

| Átalakítás típusa | Képlet |
| --- | --- |
| **Összegből szorzat** | $\sin x + \sin y = 2\sin\frac{x+y}{2}\cos\frac{x-y}{2}$ |
|  | $\sin x - \sin y = 2\cos\frac{x+y}{2}\sin\frac{x-y}{2}$ |
|  | $\cos x + \cos y = 2\cos\frac{x+y}{2}\cos\frac{x-y}{2}$ |
|  | $\cos x - \cos y = -2\sin\frac{x+y}{2}\sin\frac{x-y}{2}$ |
| **Szorzatból összeg** | $\sin x \cos y = \frac{1}{2}[\sin(x+y) + \sin(x-y)]$ |
|  | $\cos x \cos y = \frac{1}{2}[\cos(x+y) + \cos(x-y)]$ |
|  | $\sin x \sin y = \frac{1}{2}[\cos(x-y) - \cos(x+y)]$ |

---

### 10.2. Arkusz (inverz trigonometrikus) függvények (§59)

| Megnevezés | Összefüggés | Értelmezési feltétel |
| --- | --- | --- |
| **Inverz alapazonosságok** | $\sin(\arcsin x) = x, \quad \cos(\arccos x) = x$ | $x \in [-1, 1]$ |
|  | $\arcsin(\sin x) = x \ \left(x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]\right), \quad \arccos(\cos x) = x \ \big(x \in [0, \pi]\big)$ | Főágon |
|  | $\operatorname{tg}(\operatorname{arctg} x) = x \ (x \in \mathbb{R}), \quad \operatorname{arctg}(\operatorname{tg} x) = x \ \left(x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)\right)$ | — |
| **Kiegészítő azonosságok** | $\arcsin x + \arccos x = \frac{\pi}{2}$ | $x \in [-1, 1]$ |
|  | $\operatorname{arctg} x + \operatorname{arcctg} x = \frac{\pi}{2}$ | $x \in \mathbb{R}$ |
| **Negatív argumentum** | $\arcsin(-x) = -\arcsin x$ | $x \in [-1, 1]$ |
|  | $\arccos(-x) = \pi - \arccos x$ | $x \in [-1, 1]$ |
|  | $\operatorname{arctg}(-x) = -\operatorname{arctg} x$ | $x \in \mathbb{R}$ |
|  | $\operatorname{arcctg}(-x) = \pi - \operatorname{arcctg} x$ | $x \in \mathbb{R}$ |
| **Reciprok argumentum** | $\operatorname{arctg} x + \operatorname{arctg}\frac{1}{x} = \begin{cases} \frac{\pi}{2} & \text{ha } x > 0 \\ -\frac{\pi}{2} & \text{ha } x < 0 \end{cases}$ | $x \neq 0$ |
| **Vegyes kompozíciók** | $\sin(\arccos x) = \cos(\arcsin x) = \sqrt{1 - x^2}$ | $x \in [-1, 1]$ |
|  | $\sin(\operatorname{arctg} x) = \frac{x}{\sqrt{1 + x^2}}, \qquad \cos(\operatorname{arctg} x) = \frac{1}{\sqrt{1 + x^2}}$ | $x \in \mathbb{R}$ |
| **Arkusz tangens összege** | $\operatorname{arctg} x + \operatorname{arctg} y = \operatorname{arctg}\left(\frac{x+y}{1-xy}\right) + k\pi$ | $xy < 1 \implies k=0$ |

---

### 10.3. Hatványozás, exponenciális és hatványfüggvény (§60–61)

| Megnevezés | Összefüggés | Feltétel |
| --- | --- | --- |
| **Egész és racionális kitevő** | $a^0 = 1, \quad a^{-n} = \frac{1}{a^n} \ (a \neq 0), \qquad a^{p/q} = \sqrt[q]{a^p}$ | $a > 0,\ p \in \mathbb{Z},\ q \in \mathbb{N}$ |
| **Valós kitevő definíciója** | $a^x = \sup\{a^r : r \in \mathbb{Q},\ r < x\} = \inf\{a^s : s \in \mathbb{Q},\ s > x\}$ | $a > 1$ ($0 < a < 1$: $a^x = (1/a)^{-x}$) |
| **Hatványazonosságok** | $(ab)^x = a^x b^x, \quad \left(\frac{a}{b}\right)^x = \frac{a^x}{b^x}, \quad a^{x+y} = a^x a^y, \quad a^{x-y} = \frac{a^x}{a^y}, \quad (a^x)^y = a^{xy}$ | $a, b > 0,\ x, y \in \mathbb{R}$ |
| **Átírás $e$-alapra** | $a^x = e^{x\ln a}, \qquad f(x)^{g(x)} = e^{g(x)\ln f(x)}$ | $a > 0$, ill. $f(x) > 0$ |
| **Exponenciális határértékek** | $a > 1 : \lim_{x \to +\infty} a^x = +\infty,\ \lim_{x \to -\infty} a^x = 0$ | $0 < a < 1$ esetén fordítva |
| **Hatványfüggvény határértékei** | $b > 0 : \lim_{x \to 0+0} x^b = 0,\ \lim_{x \to +\infty} x^b = +\infty$ | $b < 0$ esetén fordítva |

---

### 10.4. Logaritmusfüggvények és az $e$ szám (§62–63)

| Megnevezés | Összefüggés | Feltétel |
| --- | --- | --- |
| **Definíció és inverz azonosságok** | $\log_a x = y \iff a^y = x, \qquad a^{\log_a x} = x \ (x > 0), \qquad \log_a(a^y) = y \ (y \in \mathbb{R})$ | $a > 0,\ a \neq 1$ |
| **Alapértékek és jelölés** | $\log_a 1 = 0, \qquad \log_a a = 1, \qquad \ln x = \log_e x$ | $a > 0,\ a \neq 1$ |
| **Logaritmus-azonosságok** | $\log_a(xy) = \log_a x + \log_a y, \qquad \log_a\frac{x}{y} = \log_a x - \log_a y, \qquad \log_a(x^t) = t\log_a x$ | $x, y > 0,\ t \in \mathbb{R}$ |
| **Áttérés más alapra** | $\log_a x = \frac{\log_b x}{\log_b a} = \frac{\ln x}{\ln a}, \qquad \log_a b \cdot \log_b a = 1$ | $a, b > 0;\ a, b \neq 1;\ x > 0$ |
| **Logaritmus határértékei** | $a > 1 : \lim_{x \to +\infty}\log_a x = +\infty,\ \lim_{x \to 0+0}\log_a x = -\infty$ | $0 < a < 1$ esetén fordítva |
| **Az $e$ szám határértékei** | $e = \lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^n = \lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^{n+1}$ | $\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}$ |

---

### 10.5. Hiperbolikus függvények (§64)

#### Definíciók és alapazonosságok

| Megnevezés | Összefüggés |
| --- | --- |
| **Exponenciális definíciók** | $\operatorname{sh} x = \frac{e^x - e^{-x}}{2}, \qquad \operatorname{ch} x = \frac{e^x + e^{-x}}{2}$ |
|  | $\operatorname{th} x = \frac{\operatorname{sh} x}{\operatorname{ch} x} = \frac{e^x - e^{-x}}{e^x + e^{-x}} = 1 - \frac{2}{e^{2x} + 1}, \qquad \operatorname{cth} x = \frac{\operatorname{ch} x}{\operatorname{sh} x} = \frac{e^x + e^{-x}}{e^x - e^{-x}} \quad (x \neq 0)$ |
| **Alapazonosság** | $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1, \qquad \operatorname{ch} x = \sqrt{1 + \operatorname{sh}^2 x} \ge 1$ |
| **Osztott alapazonosságok** | $1 - \operatorname{th}^2 x = \frac{1}{\operatorname{ch}^2 x}, \qquad \operatorname{cth}^2 x - 1 = \frac{1}{\operatorname{sh}^2 x}$ |
| **Exponenciális visszavezetés** | $\operatorname{ch} x + \operatorname{sh} x = e^x, \qquad \operatorname{ch} x - \operatorname{sh} x = e^{-x}$ |
| **Paritás** | $\operatorname{sh}(-x) = -\operatorname{sh} x, \quad \operatorname{ch}(-x) = \operatorname{ch} x, \quad \operatorname{th}(-x) = -\operatorname{th} x, \quad \operatorname{cth}(-x) = -\operatorname{cth} x$ |
| **Határértékek** | $\lim_{x\to\pm\infty}\operatorname{sh} x = \pm\infty, \quad \lim_{x\to\pm\infty}\operatorname{ch} x = +\infty, \quad \lim_{x\to\pm\infty}\operatorname{th} x = \pm 1, \quad \lim_{x\to\pm\infty}\operatorname{cth} x = \pm 1, \quad \lim_{x\to 0\pm 0}\operatorname{cth} x = \pm\infty$ |

#### Hiperbolikus addíciós és kétszeres argumentumú tételek

| Függvény | Képlet |
| --- | --- |
| $\operatorname{sh}(x \pm y)$ | $\operatorname{sh} x \operatorname{ch} y \pm \operatorname{ch} x \operatorname{sh} y$ |
| $\operatorname{ch}(x \pm y)$ | $\operatorname{ch} x \operatorname{ch} y \pm \operatorname{sh} x \operatorname{sh} y$ |
| $\operatorname{th}(x \pm y)$ | $\frac{\operatorname{th} x \pm \operatorname{th} y}{1 \pm \operatorname{th} x \operatorname{th} y}$ |
| $\operatorname{cth}(x \pm y)$ | $\frac{\operatorname{cth} x \operatorname{cth} y \pm 1}{\operatorname{cth} y \pm \operatorname{cth} x}$ |
| **Kétszeres argumentum** | $\operatorname{sh}(2x) = 2\operatorname{sh} x \operatorname{ch} x$ |
|  | $\operatorname{ch}(2x) = \operatorname{ch}^2 x + \operatorname{sh}^2 x = 2\operatorname{ch}^2 x - 1 = 1 + 2\operatorname{sh}^2 x$ |
|  | $\operatorname{th}(2x) = \frac{2\operatorname{th} x}{1 + \operatorname{th}^2 x}$ |
| **Félargumentum** | $\operatorname{sh}^2 x = \frac{\operatorname{ch}(2x) - 1}{2}, \qquad \operatorname{ch}^2 x = \frac{\operatorname{ch}(2x) + 1}{2}$ |

#### Kapcsolat a trigonometrikus függvényekkel (Euler-formulák alapján)

| Hiperbolikus $\leftrightarrow$ Trigonometrikus | Trigonometrikus $\leftrightarrow$ Hiperbolikus | Komplex exponenciális alak |
| --- | --- | --- |
| $\operatorname{sh}(ix) = i\sin x$ | $\sin(ix) = i\operatorname{sh} x$ | $\sin x = \frac{e^{ix} - e^{-ix}}{2i}$ |
| $\operatorname{ch}(ix) = \cos x$ | $\cos(ix) = \operatorname{ch} x$ | $\cos x = \frac{e^{ix} + e^{-ix}}{2}$ |
| $\operatorname{th}(ix) = i\operatorname{tg} x$ | $\operatorname{tg}(ix) = i\operatorname{th} x$ | — |

---

### 10.6. Area (inverz hiperbolikus) függvények (§65)

| Függvény | Logaritmikus alak | Értelmezési tartomány | Paritás / Megjegyzés |
| --- | --- | --- | --- |
| $\operatorname{arsh} x$ | $\ln\left(x + \sqrt{x^2 + 1}\right)$ | $x \in \mathbb{R}$ | Páratlan: $\operatorname{arsh}(-x) = -\operatorname{arsh} x$ |
| $\operatorname{arch} x$ | $\ln\left(x + \sqrt{x^2 - 1}\right)$ | $x \in [1, \infty)$ | Nem negatív főág ($\operatorname{arch} x \ge 0$) |
| $\operatorname{arth} x$ | $\frac{1}{2}\ln\left(\frac{1 + x}{1 - x}\right)$ | $x \in (-1, 1)$ | Páratlan: $\operatorname{arth}(-x) = -\operatorname{arth} x$ |
| $\operatorname{arcth} x$ | $\frac{1}{2}\ln\left(\frac{x + 1}{x - 1}\right)$ | $x \in (-\infty, -1) \cup (1, \infty)$ | Páratlan: $\operatorname{arcth}(-x) = -\operatorname{arcth} x$ |

#### Area függvények addíciós és vegyes összefüggései

| Megnevezés | Összefüggés |
| --- | --- |
| **Összeadás** | $\operatorname{arsh} x \pm \operatorname{arsh} y = \operatorname{arsh}\left(x\sqrt{1+y^2} \pm y\sqrt{1+x^2}\right)$ |
|  | $\operatorname{arch} x \pm \operatorname{arch} y = \operatorname{arch}\left(xy \pm \sqrt{(x^2-1)(y^2-1)}\right)$ |
|  | $\operatorname{arth} x \pm \operatorname{arth} y = \operatorname{arth}\left(\frac{x \pm y}{1 \pm xy}\right)$ |
| **Vegyes kompozíciók** | $\operatorname{ch}(\operatorname{arsh} x) = \sqrt{x^2 + 1}, \qquad \operatorname{sh}(\operatorname{arch} x) = \sqrt{x^2 - 1} \quad (x \ge 1)$ |
|  | $\operatorname{th}(\operatorname{arsh} x) = \frac{x}{\sqrt{x^2 + 1}}, \qquad \operatorname{th}(\operatorname{arch} x) = \frac{\sqrt{x^2 - 1}}{x} \quad (x \ge 1)$ |

---

## 11. Differenciálszámítás (XII. rész, 66–72. szakasz)

### 11.1. A derivált fogalma, érintő és differenciálási szabályok (§66–69)

| Megnevezés | Összefüggés |
| --- | --- |
| **Derivált definíciója** | $f'(a) = \lim_{x \to a}\frac{f(x) - f(a)}{x - a} = \lim_{h \to 0}\frac{f(a + h) - f(a)}{h}$ |
| **Féloldali deriváltak** | $f'(a)$ létezik $\iff f'_+(a) = f'_-(a) \in \mathbb{R}$ |
| **Érintő egyenlete** | $y = f(a) + f'(a)(x - a)$ |
| **Ekvivalens jellemzés** | $f(x) - f(a) = f^*(x)(x - a)$, ahol $f^*$ folytonos $a$-ban és $f'(a) = f^*(a)$ |
| **$n$-edik hatványok különbsége** | $y^n - x^n = (y - x)\left(y^{n-1} + y^{n-2}x + \dots + yx^{n-2} + x^{n-1}\right)$ |
| **Linearitás** | $(cf)' = c\,f', \qquad (f \pm g)' = f' \pm g'$ |
| **Szorzatszabály** | $(f \cdot g)' = f'g + fg'$ |
| **Reciprok- és hányadosszabály** | $\left(\frac{1}{g}\right)' = -\frac{g'}{g^2}, \qquad \left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2} \quad (g \neq 0)$ |
| **Láncszabály** | $(g \circ f)'(a) = g'\big(f(a)\big)\cdot f'(a) \qquad \left(\frac{dz}{dx} = \frac{dz}{du}\cdot\frac{du}{dx}\right)$ |
| **Inverz függvény deriváltja** | $(f^{-1})'(d) = \frac{1}{f'(c)} = \frac{1}{f'\big(f^{-1}(d)\big)} \quad \big(d = f(c),\ f'(c) \neq 0\big) \qquad \left(\frac{dx}{dy} = \frac{1}{dy/dx}\right)$ |
| **Hatványexponenciális deriválás** | $\big(f(x)^{g(x)}\big)' = f(x)^{g(x)}\left(g'(x)\ln f(x) + g(x)\frac{f'(x)}{f(x)}\right); \qquad (x^x)' = x^x(\ln x + 1)$ |

---

### 11.2. Nevezetes függvényhatárértékek (§70–71)

| Megnevezés | Összefüggés |
| --- | --- |
| **Trigonometrikus alaphatárértékek** | $\lim_{x \to 0}\frac{\sin x}{x} = 1, \qquad \lim_{x \to 0}\frac{\cos x - 1}{x} = 0, \qquad \lim_{x \to 0}\frac{1 - \cos x}{x^2} = \frac{1}{2}$ |
| **Az $e$ mint függvényhatárérték** | $\lim_{x \to \pm\infty}\left(1 + \frac{1}{x}\right)^x = e, \qquad \lim_{x \to \pm\infty}\left(1 + \frac{b}{x}\right)^x = e^b, \qquad \lim_{t \to 0}(1 + t)^{1/t} = e$ |
| **Logaritmikus határérték** | $\lim_{h \to 0}\frac{\log_a(1 + h)}{h} = \log_a e = \frac{1}{\ln a}, \qquad \lim_{h \to 0}\frac{\ln(1 + h)}{h} = 1$ |

---

### 11.3. Az elemi függvények deriváltjai (§70, §72 — kiegészítve)

| $f(x)$ | $f'(x)$ |  | $f(x)$ | $f'(x)$ |
| --- | --- | --- | --- | --- |
| $c$ | $0$ |  | $\arcsin x$ | $\frac{1}{\sqrt{1 - x^2}}$ |
| $x^a$ | $ax^{a-1}$ |  | $\arccos x$ | $-\frac{1}{\sqrt{1 - x^2}}$ |
| $e^x$ | $e^x$ |  | $\operatorname{arctg} x$ | $\frac{1}{1 + x^2}$ |
| $a^x$ | $a^x\ln a$ |  | $\operatorname{arcctg} x$ | $-\frac{1}{1 + x^2}$ |
| $\ln x$ | $\frac{1}{x}$ |  | $\operatorname{sh} x$ | $\operatorname{ch} x$ |
| $\log_a x$ | $\frac{1}{x\ln a}$ |  | $\operatorname{ch} x$ | $\operatorname{sh} x$ |
| $\sin x$ | $\cos x$ |  | $\operatorname{th} x$ | $\frac{1}{\operatorname{ch}^2 x} = 1 - \operatorname{th}^2 x$ |
| $\cos x$ | $-\sin x$ |  | $\operatorname{cth} x$ | $-\frac{1}{\operatorname{sh}^2 x} = 1 - \operatorname{cth}^2 x$ |
| $\operatorname{tg} x$ | $\frac{1}{\cos^2 x} = 1 + \operatorname{tg}^2 x$ |  | $\operatorname{arsh} x$ | $\frac{1}{\sqrt{x^2 + 1}}$ |
| $\operatorname{ctg} x$ | $-\frac{1}{\sin^2 x} = -(1 + \operatorname{ctg}^2 x)$ |  | $\operatorname{arch} x$ | $\frac{1}{\sqrt{x^2 - 1}} \quad (x > 1)$ |
|  |  |  | $\operatorname{arth} x$ | $\frac{1}{1 - x^2} \quad (\vert{}x\vert{} < 1)$ |
|  |  |  | $\operatorname{arcth} x$ | $\frac{1}{1 - x^2} \quad (\vert{}x\vert{} > 1)$ |

---

## 12. A differenciálszámítás alkalmazásai (XIII. rész, 73–86. szakasz)

### 12.1. Középértéktételek (§74)

| Tétel | Összefüggés | Feltételek |
| --- | --- | --- |
| **Rolle-tétel** | $\exists c \in (a, b) : f'(c) = 0$ | $f \in C[a, b]$, diff. $(a, b)$-n, $f(a) = f(b)$ |
| **Lagrange-féle középértéktétel** | $\exists c \in (a, b) : f'(c) = \frac{f(b) - f(a)}{b - a} \iff f(b) - f(a) = f'(c)(b - a)$ | $f \in C[a, b]$, diff. $(a, b)$-n |
| **Cauchy-féle középértéktétel** | $\exists c \in (a, b) : \frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}$ | $f, g \in C[a, b]$, diff. $(a, b)$-n, $g'(x) \neq 0$ |

---

### 12.2. Monotonitási feltételek és deriválással igazolt egyenlőtlenségek (§76, §81)

| Megnevezés | Összefüggés | Feltétel / Megjegyzés |
| --- | --- | --- |
| **Monotonitás** | $f \text{ monoton növekedő } [a,b]\text{-n} \iff f'(x) \ge 0 \text{ az } (a,b)\text{-n}$ | $f' \equiv 0 \iff f$ állandó (intervallumon) |
| **Exponenciális becslés** | $e^x \ge 1 + x$ | $\forall x \in \mathbb{R}$ (egyenlőség $\iff x = 0$) |
| **Logaritmikus becslések** | $\ln(1 + x) \le x \ (x > -1), \qquad \ln x \le x - 1 \ (x > 0)$ | Egyenlőség $\iff x = 0$, ill. $x = 1$ |
| **Kétoldali logaritmus-becslés** | $\frac{x}{1 + x} < \ln(1 + x) < x$ | $x > 0$ |
| **Szinusz becslése** | $x - \frac{x^3}{6} \le \sin x \le x$ | $x \ge 0$ |

---

### 12.3. Magasabb rendű deriváltak és a Leibniz-szabály (§78)

| Megnevezés | Összefüggés |
| --- | --- |
| **Hatványfüggvény $k$-adik deriváltja** | $(x^n)^{(k)} = n(n-1)\cdots(n-k+1)\,x^{n-k} \ (k \le n), \qquad (x^n)^{(n)} = n!, \qquad (x^n)^{(k)} \equiv 0 \ (k > n)$ |
| **Exponenciális és szögfüggvények** | $(e^x)^{(n)} = e^x, \qquad \sin^{(n)}(x) = \sin\left(x + \frac{n\pi}{2}\right), \qquad \cos^{(n)}(x) = \cos\left(x + \frac{n\pi}{2}\right)$ |
| **Logaritmus $k$-adik deriváltja** | $\big(\ln(1 + x)\big)^{(k)} = (-1)^{k-1}\frac{(k-1)!}{(1 + x)^k} \quad (k \ge 1)$ |
| **Összeg $n$-edik deriváltja** | $(f + g)^{(n)} = f^{(n)} + g^{(n)}$ |
| **Leibniz-szabály** | $(f \cdot g)^{(n)} = \sum_{k=0}^{n}\binom{n}{k} f^{(k)} g^{(n - k)}$ |
| **Pascal-azonosság** | $\binom{n}{j - 1} + \binom{n}{j} = \binom{n + 1}{j}$ |

---

### 12.4. Konvexitás és nevezetes egyenlőtlenségek (§79–81)

| Megnevezés | Összefüggés | Feltétel / Megjegyzés |
| --- | --- | --- |
| **Konvexitás deriválttal** | $f \text{ konvex } I\text{-n} \iff f' \text{ monoton növekedő } I\text{-n} \iff f'' \ge 0 \text{ az } I\text{-n}$ | Konkávra csökkenő / $\le 0$ |
| **Érintő-jellemzés** | $f \text{ konvex } I\text{-n} \iff \forall x, a \in I : f(x) \ge f(a) + f'(a)(x - a)$ | Konkávra $\le$ |
| **Súlyozott számtani–mértani** | $a_1^{p_1} a_2^{p_2}\cdots a_n^{p_n} \le p_1 a_1 + p_2 a_2 + \dots + p_n a_n$ | $a_k > 0,\ p_k > 0,\ \sum_{k=1}^n p_k = 1$ |
| **Young-egyenlőtlenség** | $ab \le \frac{a^p}{p} + \frac{b^q}{q}$ | $a, b > 0;\ p, q > 1;\ \frac{1}{p} + \frac{1}{q} = 1$; nincs végtelen összege (nem sorozat-egyenlőtlenség, hanem egyetlen szorzat korlátja) |
| **Hölder-egyenlőtlenség** | $\sum_{k=1}^{n} a_k b_k \le \left(\sum_{k=1}^{n} a_k^p\right)^{1/p}\left(\sum_{k=1}^{n} b_k^q\right)^{1/q}$ | $a_k, b_k \ge 0;\ p, q > 1;\ \frac{1}{p} + \frac{1}{q} = 1$ |
| *(végtelen hosszú összegként)* | $\vert{}x_1 y_1\vert{} + \vert{}x_2 y_2\vert{} + \vert{}x_3 y_3\vert{} + \cdots \le \left(\vert{}x_1\vert{}^p + \vert{}x_2\vert{}^p + \vert{}x_3\vert{}^p + \cdots\right)^{1/p} \left(\vert{}y_1\vert{}^q + \vert{}y_2\vert{}^q + \vert{}y_3\vert{}^q + \cdots\right)^{1/q}$ | $x_k, y_k \in \mathbb{R};\ p, q > 1;\ \frac{1}{p} + \frac{1}{q} = 1$ (ha a jobb oldali sorok konvergensek) |
| **Cauchy–Bunyakovszkij-egyenlőtlenség** | $\left\vert{}\sum_{k=1}^{n} a_k b_k\right\vert{} \le \sqrt{\sum_{k=1}^{n} a_k^2}\cdot\sqrt{\sum_{k=1}^{n} b_k^2} \quad \big(\underline{a}\cdot\underline{b} \le \Vert{}\underline{a}\Vert{}\cdot\Vert{}\underline{b}\Vert{}\big)$ | $p = q = 2$ eset; $a_k, b_k \in \mathbb{R}$ |
| *(végtelen hosszú összegként)* | $\vert{}x_1 y_1 + x_2 y_2 + x_3 y_3 + \cdots\vert{} \le \sqrt{x_1^2 + x_2^2 + x_3^2 + \cdots}\,\sqrt{y_1^2 + y_2^2 + y_3^2 + \cdots}$ | $p = q = 2$ eset; $x_k, y_k \in \mathbb{R}$ (ha $\sum x_k^2, \sum y_k^2 < \infty$) |

---

### 12.5. Aszimptoták (§82)

| Megnevezés | Összefüggés |
| --- | --- |
| **Ferde / vízszintes aszimptota ($y = mx + b$)** | $\lim_{x \to \pm\infty}\big(f(x) - (mx + b)\big) = 0 \iff m = \lim_{x \to \pm\infty}\frac{f(x)}{x}, \quad b = \lim_{x \to \pm\infty}\big(f(x) - mx\big)$ |

---

### 12.6. L'Hospital-szabály és növekedési hierarchia (§83, §85)

| Megnevezés | Összefüggés | Feltétel / Megjegyzés |
| --- | --- | --- |
| **L'Hospital-szabály** | $\lim_{x \to \alpha}\frac{f(x)}{g(x)} = \lim_{x \to \alpha}\frac{f'(x)}{g'(x)}$ | $\frac{0}{0}$ vagy $\frac{\ast}{\infty}$ alakban, ha a jobb oldal létezik |
| **Növekedési hierarchia** | $\ln x \ll x^a \ll e^x \ll n!$ | $(a > 0)$ |
| **Nevezetes növekedési határértékek** | $\lim_{x \to +\infty}\frac{\ln x}{x^a} = 0\ (a > 0), \qquad \lim_{x \to +\infty}\frac{x^n}{e^x} = 0\ (n \in \mathbb{N}), \qquad \lim_{n \to \infty}\frac{k^n}{n!} = 0\ (k \in \mathbb{R})$ | — |
| **További nevezetes határértékek** | $\lim_{x \to 0+0} x\ln x = 0, \qquad \lim_{x \to 0+0} x^x = 1, \qquad \lim_{x \to +\infty} x^{1/x} = 1, \qquad \lim_{x \to 0}(1 + \sin x)^{1/x} = e$ | — |

---

### 12.7. Taylor-polinomok, Taylor-formula és nevezetes sorok (§84–85)

#### Taylor-polinom, maradéktagok és differenciál

| Megnevezés | Összefüggés |
| --- | --- |
| **$n$-edik Taylor-polinom ($a$ körül)** | $T_n(x) = \sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x - a)^k = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n$ |
| **Peano-féle maradéktag** | $\lim_{x \to a}\frac{f(x) - T_n(x)}{(x - a)^n} = 0$ |
| **Lagrange-féle maradéktag** | $f(x) = T_n(x) + \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n+1} \quad (c \text{ szigorúan } a \text{ és } x \text{ között})$ |
| **Cauchy-féle maradéktag** | $f(x) = T_n(x) + \frac{f^{(n+1)}(d)}{n!}(x - d)^n(x - a) \quad (d \text{ szigorúan } a \text{ és } x \text{ között})$ |
| **Differenciál (lineáris közelítés)** | $df = f'(a)\,h, \qquad f(a + h) - f(a) \approx f'(a)\,h$ |

#### Nevezetes Maclaurin- (Taylor-) sorok és az Euler-formula

| Függvény | Sor-előállítás | Értelmezési tartomány |
| --- | --- | --- |
| $e^x$ | $\sum_{n=0}^{\infty}\frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$ | $x \in \mathbb{R}$ |
| $\sin x$ | $\sum_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{(2n + 1)!} = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \dots$ | $x \in \mathbb{R}$ |
| $\cos x$ | $\sum_{n=0}^{\infty}\frac{(-1)^n x^{2n}}{(2n)!} = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \dots$ | $x \in \mathbb{R}$ |
| $\operatorname{sh} x$ | $\sum_{n=0}^{\infty}\frac{x^{2n+1}}{(2n + 1)!} = x + \frac{x^3}{3!} + \frac{x^5}{5!} + \dots$ | $x \in \mathbb{R}$ |
| $\operatorname{ch} x$ | $\sum_{n=0}^{\infty}\frac{x^{2n}}{(2n)!} = 1 + \frac{x^2}{2!} + \frac{x^4}{4!} + \dots$ | $x \in \mathbb{R}$ |
| $\frac{1}{1 - x}$ | $\sum_{n=0}^{\infty} x^n = 1 + x + x^2 + x^3 + \dots$ | $\vert{}x\vert{} < 1$ |
| $\ln(1 + x)$ | $\sum_{k=1}^{\infty}\frac{(-1)^{k-1}x^k}{k} = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots$ | $x \in (-1, 1]$ (spec. $\ln 2 = 1 - \frac{1}{2} + \frac{1}{3} - \dots$) |
| **Euler-formula** | $e^{ix} = \cos x + i\sin x$ | $x \in \mathbb{R}$ |

---

### 12.8. Differenciálegyenletek (§86)

| Egyenlet | Általános megoldás | Kezdeti feltétellel / Megjegyzés |
| --- | --- | --- |
| **Szabadesés** | $h'(t) = -gt \iff h(t) = -\frac{gt^2}{2} + C$ | $h(0) = h_0 \implies h(t) = h_0 - \frac{gt^2}{2}$ |
| **Exponenciális növekedés/bomlás** | $f'(t) = k\,f(t) \iff f(t) = C\,e^{kt}$ | $C = f(0)$; felezési idő: $k = -\frac{\ln 2}{T}$ |
| **Newton lehűlési törvénye** | $T'(t) = k\big(T(t) - T_\infty\big) \iff T(t) = T_\infty + (T_0 - T_\infty)e^{kt}$ | $T(0) = T_0,\ k < 0$ |

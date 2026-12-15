# VIZSGATÉTELEK

Ez a fejezet Gyarmati Katalin *Algebra és számelmélet* tárgyának hivatalos vizsgakövetelményei (*Vizsgázóknak a vizsgaanyagról*) alapján, az *Elemi Számelmélet* című jegyzet tematikája szerint, tételesen összefoglalja a **Számelmélet** vizsgaanyagot, a könyv korábbi fejezeteire mutató közvetlen hivatkozásokkal — külön és pontosan jelezve a vizsgán **nem számonkért** részeket és bizonyításokat.

> **A vizsgaanyag szűkítése (Számelmélet).** A könyv 1–25. fejezetéből a hivatalos tájékoztató alapján az alábbi részeket, illetve bizonyításokat **nem kérik számon** a vizsgán:
>
> 1. **Eukleidész II. tételének harmadik bizonyítása** (2. fejezet).
> 2. **Prímképletek** (2.3. pont) — **figyelem: a Goldbach-sejtést már kell tudni!**
> 3. **A 6.15. Tétel** (6. fejezet: „prímképletek” exponenciális tagokkal).
> 4. **A Nagy Fermat-tétel $n = 4$ esetének bizonyítása** (12.1. pont).
> 5. **Wolstenholme tétele** (16. fejezet).
> 6. **Tökéletes számok és barátságos számok** (18. fejezet).
> 7. **A 20.3. és a 20.4. Tétel bizonyítása** (20. fejezet; a tájékoztatóban elírással „20.3 és 24. tétel bizonyítása”, 163–167. oldal — maguk a tételek kimondása és alkalmazása számonkért!).
> 8. **A 23.6. és a 23.7. Tétel, valamint a 23.8. Lemma bizonyítása** (23. fejezet: $\left(\frac{2}{p}\right)$, a kvadratikus reciprocitási tétel és a Gauss-lemma bizonyítása — a 23.6–23.7. tételek kimondása és alkalmazása számonkért!).
> 9. **A 23.1. (Jacobi-szimbólum) és a 23.2. (négyzetgyökvonás modulo $p$) alfejezetek** (23. fejezet).

---

## I. rész: Alapok

### 1. tétel — Természetes számok, Peano-axiómák és teljes indukció

- **Kidolgozás a jegyzetben:** [1. Természetes számok](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#1-termeszetes-szamok)
- **Kulcselemek:** Peano-axiómák, a teljes indukció és az erős (teljes) indukció elve, alkalmazásaik (pl. $1 + 3 + \dots + (2n - 1) = n^2$, $3^n + 4^n < 5^n$ nagyságrendi becslés $n \ge 3$-ra).

### 2. tétel — Prímszámok, számelmélet alaptétele, Eratoszthenész szitája, Fermat- és Mersenne-prímek, Goldbach-sejtés

- **Kidolgozás a jegyzetben:** [2. Prímszámok (alapok)](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#2-primszamok-alapok)
  - [A számelmélet alaptétele](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#a-szamelmelet-alaptetele), [2.1. Eratoszthenész szitája](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#2-1-eratoszthenesz-szitaja)
  - [2.2. Elemi becslések a prímszámok számára](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#2-2-elemi-becslesek-a-primszamok-szamara), [A Fermat-számok](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#a-fermat-szamok), [A Mersenne-prímek](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#a-mersenne-primek)
  - [A Goldbach-sejtés](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#a-goldbach-sejtes) (**számonkért!**)
- **Nem számonkért részek:** [Eukleidész II. tételének harmadik bizonyítása](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#eukleidesz-ii-tetelenek-harmadik-bizonyitasa) (Euler–Erdős-féle $N_j(x)$ becslés, 2.23–2.24. Tétel), valamint [2.3. Prímképletek](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#2-3-primkepletek).
- **Kulcselemek:** Oszthatóság, prímszám, prímtényezős felbontás létezése és egyértelműsége (SzAT, Eukleidész I. tételéből), kanonikus alak; Eratoszthenész szitája ($p \le \sqrt{m}$); Eukleidész II. tétele (1. bizonyítás $p_1\cdots p_n + 1$-gyel, $p_n < 2^{2^n}$, $\pi(x)$ és a prímszámtétel, Csebisev-tétel kimondása; 2. bizonyítás Fermat-számokkal: $F_0\cdots F_{n-1} = F_n - 2$, $(F_n, F_k) = 1$); Fermat-prímek ($2^a + 1$ prím $\implies a = 2^n$) és Mersenne-prímek ($2^n - 1$ prím $\implies n$ prím); Goldbach-sejtés.

### 3. tétel — Maradékos osztás, oszthatóság, számrendszerek, lnko és euklideszi algoritmus

- **Kidolgozás a jegyzetben:** [3. Számelméleti alapfogalmak](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#3-szamelmeleti-alapfogalmak)
  - [A maradékos osztás](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#a-maradekos-osztas), [3.1. Egységek](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#3-1-egysegek), [3.2. Az oszthatóság alaptulajdonságai](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#3-2-az-oszthatosag-alaptulajdonsagai), [Számrendszerek](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#szamrendszerek)
  - [A legnagyobb közös osztó](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#a-legnagyobb-kozos-oszto), [3.3. Az euklideszi algoritmus](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#3-3-az-euklideszi-algoritmus)
- **Kulcselemek:** Maradékos osztás tétele (létezés és egyértelműség), osztók száma kanonikus alakból, egységek ($\pm 1$), számrendszerbeli felírás; legnagyobb közös osztó, relatív prímek, legkisebb közös többszörös ($(a, b)[a, b] = ab$); euklideszi algoritmus, Bézout-tétel ($ax + by = (a, b)$) és az algoritmus lépésszámának (Fibonacci / logaritmikus) becslése.

### 4. tétel — Eukleidész I. tétele, prímek és felbonthatatlanok

- **Kidolgozás a jegyzetben:** [4. Prímek és felbonthatatlanok](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#4-primek-es-felbonthatatlanok)
- **Kulcselemek:** Eukleidész I. tételének ($p \mid ab \implies p \mid a$ vagy $p \mid b$) bizonyítása Bézout-tétellel (ezzel zárul be a SzAT bizonyítása); felbonthatatlan (irreducibilis) elem vs. prímelem szétválása bővebb számkörökben (pl. $\mathbb{Z}[\sqrt{-5}]$ vagy $S = \{a + b\sqrt{5}\}$).

### 5. tétel — Polinomok racionális gyökei és maradékos osztása

- **Kidolgozás a jegyzetben:** [5. Polinomok racionális gyökei](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20ALAPOK.md#5-polinomok-racionalis-gyokei)
- **Kulcselemek:** Racionális gyöktétel ($a_n x^n + \dots + a_0 = 0$ egyszerűsített $\frac{p}{q}$ gyökére $p \mid a_0$ és $q \mid a_n$) és bizonyítása; polinomok maradékos osztása.

---

## II. rész: Kongruenciák

### 6. tétel — Kongruenciák alapjai, maradékrendszerek és az Euler–Fermat-tétel

- **Kidolgozás a jegyzetben:** [6. Kongruenciák (alapok)](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#6-kongruenciak-alapok)
  - [Maradékosztályok](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#maradekosztalyok), [A kongruenciák alaptulajdonságai](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#a-kongruenciak-alaptulajdonsagai), [Osztás kongruenciákban](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#osztas-kongruenciakban)
  - [Teljes maradékrendszer](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#teljes-maradekrendszer), [Redukált maradékrendszer és az Euler-féle $\varphi$ függvény](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#redukalt-maradekrendszer-es-az-euler-fele-fuggveny), [Az Euler–Fermat-tétel](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#az-euler-fermat-tetel)
- **Nem számonkért rész:** A **6.15. Tétel** ([Egy alkalmazás: „prímképletek” exponenciális tagokkal](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#egy-alkalmazas-primkepletek-exponencialis-tagokkal)).
- **Kulcselemek:** Kongruencia mint ekvivalenciareláció, maradékosztályok, osztási szabályok ($ac \equiv bc \pmod m \iff a \equiv b \pmod{\frac{m}{(c, m)}}$), teljes és redukált maradékrendszer (szorzás relatív prím $a$-val permutálja őket); Euler-féle $\varphi$-függvény; Euler–Fermat-tétel ($a^{\varphi(m)} \equiv 1 \pmod m$) és kis Fermat-tétel bizonyítása; nem konstans egész együtthatós polinom nem vehet fel minden pozitív egész helyen prímet.

### 7. tétel — Moduláris hatványozás

- **Kidolgozás a jegyzetben:** [7. Moduláris hatványozás](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#7-modularis-hatvanyozas)
- **Kulcselemek:** Gyors hatványozás (ismételt négyzetre emelés a kitevő kettes számrendszerbeli alakja szerint), logaritmikus lépésszám.

### 8. tétel — Lineáris kongruencia

- **Kidolgozás a jegyzetben:** [8. Lineáris kongruencia](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#8-linearis-kongruencia)
- **Kulcselemek:** $ax \equiv b \pmod m$ pontosan akkor megoldható, ha $(a, m) \mid b$, és ekkor pontosan $(a, m)$ megoldása van modulo $m$; megoldás Euler–Fermat-tétellel ($\varphi$) és kiterjesztett euklideszi algoritmussal.

### 9. tétel — Lineáris diofantikus egyenletek

- **Kidolgozás a jegyzetben:** [9. Lineáris diofantikus egyenletek](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20KONGRUENCI%C3%81K.md#9-linearis-diofantikus-egyenletek)
- **Kulcselemek:** $ax + by = c$ megoldhatósága ($(a, b) \mid c$), az összes egész megoldás általános alakja ($x = x_0 + \frac{b}{d}t$, $y = y_0 - \frac{a}{d}t$), többismeretlenes eset.

---

## III. rész: Klasszikus kérdések

### 10. tétel — Racionális, irracionális? ($e$ és $\pi$ irracionalitása)

- **Kidolgozás a jegyzetben:** [10. Racionális, irracionális?](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20KLASSZIKUS%20K%C3%89RD%C3%89SEK.md#10-racionalis-irracionalis)
- **Kulcselemek:** $\sqrt{2}$, általában nem négyzetszám gyökeinek irracionalitása, $\log_2 3$ irracionalitása; $e$ irracionalitása (Fourier); $\pi$ irracionalitása (Niven).

### 11. tétel — Pitagoraszi számhármasok

- **Kidolgozás a jegyzetben:** [11. Pitagoraszi számhármasok](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20KLASSZIKUS%20K%C3%89RD%C3%89SEK.md#11-pitagoraszi-szamharmasok)
- **Kulcselemek:** Visszavezetés primitív pitagoraszi hármasokra; az összes primitív megoldás paraméteres előállítása ($x = u^2 - v^2$, $y = 2uv$, $z = u^2 + v^2$, ahol $(u, v) = 1$, különböző paritásúak, $u > v > 0$) és bizonyítása.

### 12. tétel — A Nagy Fermat-tétel

- **Kidolgozás a jegyzetben:** [12. Nagy Fermat-tétel](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20KLASSZIKUS%20K%C3%89RD%C3%89SEK.md#12-nagy-fermat-tetel)
- **Nem számonkért rész:** [12.1. Az $n = 4$ eset](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20KLASSZIKUS%20K%C3%89RD%C3%89SEK.md#12-1-az-n-4-eset) (**bizonyítása nem számonkért!**).
- **Kulcselemek:** A tétel kimondása ($x^n + y^n = z^n$-nek $n \ge 3$-ra nincs pozitív egész megoldása; visszavezethetőség $n = 4$-re és páratlan prímekre; Andrew Wiles 1994/1995-ös eredménye).

---

## IV. rész: Kongruenciarendszerek és polinomkongruenciák

### 13. tétel — Kínai maradéktétel

- **Kidolgozás a jegyzetben:** [13. Kínai maradéktétel](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20KONGRUENCIARENDSZEREK%20%C3%89S%20POLINOMKONGRUENCI%C3%81K.md#13-kinai-maradektetel)
- **Kulcselemek:** Páronként relatív prím modulusú szimultán lineáris kongruenciarendszer egyértelmű megoldása modulo $M = m_1 \cdots m_k$ — konstruktív bizonyítás (és megoldási eljárás).

### 14. tétel — Magasabb fokú kongruenciák, prímhatvány modulus és a fokszámtétel

- **Kidolgozás a jegyzetben:** [14. Magasabb fokú kongruenciák](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20KONGRUENCIARENDSZEREK%20%C3%89S%20POLINOMKONGRUENCI%C3%81K.md#14-magasabb-foku-kongruenciak)
  - [14.1. Prímhatvány modulusú kongruenciák](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20KONGRUENCIARENDSZEREK%20%C3%89S%20POLINOMKONGRUENCI%C3%81K.md#14-1-primhatvany-modulusu-kongruenciak)
  - [14.2. Fokszámredukció](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20KONGRUENCIARENDSZEREK%20%C3%89S%20POLINOMKONGRUENCI%C3%81K.md#14-2-fokszamredukcio), [14.3. A fokszámtétel](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20KONGRUENCIARENDSZEREK%20%C3%89S%20POLINOMKONGRUENCI%C3%81K.md#14-3-a-fokszamtetel)
- **Kulcselemek:** Visszavezetés prímhatvány modulusokra (CRT); felemelés $p^\alpha$-ról $p^{\alpha+1}$-re (Hensel-lemma, formális derivált $f'(x)$); fokszámredukció $x^p - x$-szel prím modulusnál; Lagrange fokszámtétele ($p$ prím, $p \nmid a_n \implies f(x) \equiv 0 \pmod p$ legfeljebb $n$ megoldás) és bizonyítása.

### 15. tétel — Wilson tétele

- **Kidolgozás a jegyzetben:** [15. Wilson tétele](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20KONGRUENCIARENDSZEREK%20%C3%89S%20POLINOMKONGRUENCI%C3%81K.md#15-wilson-tetele)
- **Kulcselemek:** $p$ prím $\iff (p - 1)! \equiv -1 \pmod p$ (bizonyítás multiplikatív inverz párokba rendezésével, illetve a fokszámtétel segítségével).

### 16. tétel — Wolstenholme tétele *(nem számonkért)*

- **Státusz:** A teljes [16. Wolstenholme tétele](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20KONGRUENCIARENDSZEREK%20%C3%89S%20POLINOMKONGRUENCI%C3%81K.md#16-wolstenholme-tetele) fejezet **nem számonkért** a vizsgán.

---

## V. rész: Számelméleti függvények

### 17. tétel — Számelméleti függvények, multiplikativitás és Möbius-inverzió

- **Kidolgozás a jegyzetben:** [17. Számelméleti függvények](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20SZ%C3%81MELM%C3%89LETI%20F%C3%9CGGV%C3%89NYEK.md#17-szamelmeleti-fuggvenyek)
  - [17.1. Nevezetes függvények](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20SZ%C3%81MELM%C3%89LETI%20F%C3%9CGGV%C3%89NYEK.md#17-1-nevezetes-fuggvenyek), [Explicit képletek](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20SZ%C3%81MELM%C3%89LETI%20F%C3%9CGGV%C3%89NYEK.md#explicit-kepletek)
  - [17.2. Multiplikatív függvény összegzési függvénye is multiplikatív](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20SZ%C3%81MELM%C3%89LETI%20F%C3%9CGGV%C3%89NYEK.md#17-2-multiplikativ-fuggveny-osszegzesi-fuggvenye-is-multiplikati)
  - [A Möbius-féle megfordítási formula](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20SZ%C3%81MELM%C3%89LETI%20F%C3%9CGGV%C3%89NYEK.md#a-mobius-fele-megforditasi-formula)
- **Kulcselemek:** Additív / totálisan additív, multiplikatív / totálisan multiplikatív függvények; $d(n), \sigma(n), \varphi(n), \mu(n), \omega(n), \Omega(n)$ definíciója és explicit képletei; $\sum_{d \mid n} \varphi(d) = n$; $f$ multiplikatív $\implies F(n) = \sum_{d \mid n} f(d)$ multiplikatív; Möbius-féle megfordítási formula ($F(n) = \sum_{d \mid n} f(d) \iff f(n) = \sum_{d \mid n} \mu(d)F(n/d)$).

### 18. tétel — Tökéletes számok és barátságos számok *(nem számonkért)*

- **Státusz:** A teljes [18. Tökéletes számok](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20SZ%C3%81MELM%C3%89LETI%20F%C3%9CGGV%C3%89NYEK.md#18-tokeletes-szamok) és [Barátságos számok](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20SZ%C3%81MELM%C3%89LETI%20F%C3%9CGGV%C3%89NYEK.md#baratsagos-szamok) fejezet **nem számonkért** a vizsgán.

---

## VI. rész: Rend, primitív gyök, diszkrét logaritmus

### 19. tétel — Rend

- **Kidolgozás a jegyzetben:** [19. Rend](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2006.%20VI.%20R%C3%89SZ%20-%20REND%2C%20PRIMIT%C3%8DV%20GY%C3%96K%2C%20DISZKR%C3%89T%20LOGARITMUS.md#19-rend)
- **Kulcselemek:** $o_m(a)$ definíciója ($(a, m) = 1$); alaptulajdonságok: $a^k \equiv 1 \pmod m \iff o_m(a) \mid k$, speciálisan $o_m(a) \mid \varphi(m)$; $o_m(a^k) = \frac{o_m(a)}{(k, o_m(a))}$; ha $(o_m(a), o_m(b)) = 1$, akkor $o_m(ab) = o_m(a)o_m(b)$.

### 20. tétel — Primitív gyökök

- **Kidolgozás a jegyzetben:** [20. Primitív gyökök](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2006.%20VI.%20R%C3%89SZ%20-%20REND%2C%20PRIMIT%C3%8DV%20GY%C3%96K%2C%20DISZKR%C3%89T%20LOGARITMUS.md#20-primitiv-gyokok)
- **Nem számonkért bizonyítások:** A **20.3. Tétel** (*mely modulusokra létezik primitív gyök*: $2, 4, p^\alpha, 2p^\alpha$) és a **20.4. Tétel** (*prím modulus esetén a $d$ rendű elemek száma $h(d) = \varphi(d)$, ha $d \mid p - 1$* — a tájékoztatóban elírással „24.”) **bizonyítása nem számonkért**; a tételek pontos kimondása, következményei (primitív gyökök száma modulo $p$: $\varphi(p - 1)$) és alkalmazásai azonban igen!

### 21. tétel — Diszkrét logaritmus (index) és binom kongruenciák

- **Kidolgozás a jegyzetben:** [21. Diszkrét logaritmus (index)](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2006.%20VI.%20R%C3%89SZ%20-%20REND%2C%20PRIMIT%C3%8DV%20GY%C3%96K%2C%20DISZKR%C3%89T%20LOGARITMUS.md#21-diszkret-logaritmus-index)
- **Kulcselemek:** $\operatorname{ind}_g(a)$ definíciója és logaritmus-szabályai modulo $\varphi(m)$; binom kongruenciák ($x^k \equiv a \pmod m$) megoldása indextáblázattal és megoldhatósági feltételük ($a^{\varphi(m)/d} \equiv 1 \pmod m$, ahol $d = (k, \varphi(m))$).

### 22. tétel — Diffie–Hellman-kulcscsere

- **Kidolgozás a jegyzetben:** [22. Diffie–Hellman-kulcscsere](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2006.%20VI.%20R%C3%89SZ%20-%20REND%2C%20PRIMIT%C3%8DV%20GY%C3%96K%2C%20DISZKR%C3%89T%20LOGARITMUS.md#22-diffie-hellman-kulcscsere)
- **Kulcselemek:** A kulcscsere protokoll lépései ($p$ prím, $g$ primitív gyök, $g^a, g^b \to g^{ab} \bmod p$) és biztonságának alapja (a diszkrét logaritmus probléma nehézsége).

---

## VII. rész: Másodfokú kongruenciák és titkosítás

### 23. tétel — Másodfokú kongruenciák, Legendre-szimbólum és kvadratikus reciprocitás

- **Kidolgozás a jegyzetben:** [23. Másodfokú kongruenciák](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#23-masodfoku-kongruenciak)
  - [A Legendre-szimbólum](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#a-legendre-szimbolum), [Az Euler-féle kritérium](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#az-euler-fele-kriterium), [A kvadratikus reciprocitási tétel](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#a-kvadratikus-reciprocitasi-tetel)
- **Nem számonkért részek és bizonyítások:**
  - A **23.6. Tétel** ($\left(\frac{2}{p}\right) = (-1)^{(p^2-1)/8}$), a **23.7. Tétel** (kvadratikus reciprocitási tétel) és a **23.8. Lemma** ([A Gauss-lemma](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#a-gauss-lemma)) **bizonyítása nem számonkért** (a 23.6–23.7. tételek kimondása és alkalmazása Legendre-szimbólumok kiszámítására igen!).
  - A [23.1. A Jacobi-szimbólum](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#23-1-a-jacobi-szimbolum) és a [23.2. Négyzetgyökvonás modulo $p$](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#23-2-negyzetgyokvonas-modulo-p) alfejezetek **nem számonkértek**.
- **Kulcselemek:** Általános másodfokú kongruencia visszavezetése $x^2 \equiv a \pmod p$ alakra; kvadratikus maradék és nemmaradék (számuk egyaránt $\frac{p-1}{2}$); Legendre-szimbólum $\left(\frac{a}{p}\right)$, Euler-féle kritérium ($\left(\frac{a}{p}\right) \equiv a^{(p-1)/2} \pmod p$), multiplikativitás, $\left(\frac{-1}{p}\right) = (-1)^{(p-1)/2}$; $\left(\frac{2}{p}\right)$ és a kvadratikus reciprocitási tétel kimondása és számolási alkalmazása.

### 24. tétel — Titkosítások és az RSA

- **Kidolgozás a jegyzetben:** [24. Titkosítások](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#24-titkositasok)
  - [24.1. A monoalfabetikus rejtjel](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#24-1-a-monoalfabetikus-rejtjel), [24.2. A Vernam-féle titkosító eljárás](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#24-2-a-vernam-fele-titkosito-eljaras), [24.3. Az RSA](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2007.%20VII.%20R%C3%89SZ%20-%20M%C3%81SODFOK%C3%9A%20KONGRUENCI%C3%81K%20%C3%89S%20TITKOS%C3%8DT%C3%81S.md#24-3-az-rsa)
- **Kulcselemek:** Monoalfabetikus és Vernam-rejtjel (egyszeri kulcs); RSA kulcsgenerálás ($n = pq$, $(e, \varphi(n)) = 1$, $ed \equiv 1 \pmod{\varphi(n)}$), titkosítás ($c \equiv m^e \pmod n$), visszafejtés ($c^d \equiv m \pmod n$) és a helyesség bizonyítása (Euler–Fermat / kis Fermat + CRT minden $m$-re).

---

## VIII. rész: A prímszámok eloszlása

### 25. tétel — A prímszámok eloszlása és a Csebisev-tétel

- **Kidolgozás a jegyzetben:** [25. Prímszámok száma](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2008.%20VIII.%20R%C3%89SZ%20-%20A%20PR%C3%8DMSZ%C3%81MOK%20ELOSZL%C3%81SA.md#25-primszamok-szama)
  - [A Csebisev-tétel bizonyítása](./Sz%C3%A1melm%C3%A9let%20Jegyzet%20-%2008.%20VIII.%20R%C3%89SZ%20-%20A%20PR%C3%8DMSZ%C3%81MOK%20ELOSZL%C3%81SA.md#a-csebisev-tetel-bizonyitasa)
- **Kulcselemek:** Prímszámtétel ($\pi(x) \sim \frac{x}{\log x}$), integrállogaritmus, Csebisev-tétel ($c_1 \frac{x}{\log x} < \pi(x) < c_2 \frac{x}{\log x}$) elemi bizonyítása (Legendre-képlet $n!$ prímhatvány-osztóira, Erdős–Kalmár felső becslés és Landau alsó becslés); Bertrand posztulátuma, Dirichlet-tétel prímekről számtani sorozatokban, Riemann-sejtés, prímhézagok.

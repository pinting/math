# VIZSGATÉTELEK

Ez a fejezet Gyarmati Katalin *Algebra és számelmélet* tárgyának hivatalos vizsgakövetelményei (*Vizsgázóknak a vizsgaanyagról*) alapján, az *Előadásvázlatok felsőbb fokú algebrából kezdőknek* című jegyzet tematikája szerint, tételesen összefoglalja az **Algebra** vizsgaanyagot, a könyv korábbi fejezeteire mutató közvetlen hivatkozásokkal.

> **A vizsgaanyag szűkítése (Algebra).** Az eredeti jegyzet teljes anyaga (1–21. fejezet) a vizsgaanyag része, **kivéve** a következő részt, amelyet a vizsgán **nem kérnek számon**:
>
> - **Groupoid, monoid, félcsoport** (11. fejezet, [Gyengébb struktúrák: grupoid, félcsoport, monoid](./Algebra%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20ALGEBRAI%20STRUKT%C3%9AR%C3%81K.md#gyengebb-strukturak-grupoid-felcsoport-monoid)).
>
> *(Megjegyzés: a jegyzet részletes heti óramenete a tárgy honlapján is elérhető; a párhuzamos számelmélet-vizsgaanyagot a Számelmélet Jegyzet utolsó fejezete foglalja össze.)*

---

## I. rész: Mátrixok és lineáris egyenletrendszerek

### 1. tétel — Mátrixok és vektorok alaptulajdonságai

- **Kidolgozás a jegyzetben:** [1. Mátrixok](./Algebra%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20M%C3%81TRIXOK%20%C3%89S%20LINE%C3%81RIS%20EGYENLETRENDSZEREK.md#1-matrixok)
  - [1.1. A mátrixok alaptulajdonságai](./Algebra%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20M%C3%81TRIXOK%20%C3%89S%20LINE%C3%81RIS%20EGYENLETRENDSZEREK.md#1-1-a-matrixok-alaptulajdonsagai), [1.2. Vektorok és mátrixok alapjai](./Algebra%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20M%C3%81TRIXOK%20%C3%89S%20LINE%C3%81RIS%20EGYENLETRENDSZEREK.md#1-2-vektorok-es-matrixok-alapjai)
- **Kulcselemek:** Oszlop- és sorvektorok ($T^n$), vektorműveletek alaptulajdonságai (1.2 Tétel); mátrix ($T^{n \times m}$), transzponált ($M^T$), mátrixszorzás definíciója és tulajdonságai (asszociativitás, disztributivitás, egységmátrix $E_n$, nem kommutatív, nem nullosztómentes); invertálható mátrix definíciója és az inverz egyértelműsége; alkalmazás: utak száma a szomszédsági mátrix hatványaival ($A^k$).

### 2. tétel — Lineáris egyenletrendszerek, Gauss-elimináció és inverz mátrix

- **Kidolgozás a jegyzetben:** [2. Lineáris egyenletrendszerek és megoldásaik](./Algebra%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20M%C3%81TRIXOK%20%C3%89S%20LINE%C3%81RIS%20EGYENLETRENDSZEREK.md#2-linearis-egyenletrendszerek-es-megoldasaik)
  - [2.1–2.5. Gauss-elimináció és homogén rendszerek](./Algebra%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20M%C3%81TRIXOK%20%C3%89S%20LINE%C3%81RIS%20EGYENLETRENDSZEREK.md#2-1-a-gauss-eliminacio-egy-peldan)
  - [2.6. Inverz mátrix számítása Gauss-eliminációval](./Algebra%20Jegyzet%20-%2001.%20I.%20R%C3%89SZ%20-%20M%C3%81TRIXOK%20%C3%89S%20LINE%C3%81RIS%20EGYENLETRENDSZEREK.md#2-6-inverz-matrix-szamitasa-gauss-eliminacioval)
- **Kulcselemek:** Kibővített mátrix, elemi sorműveletek, vezérelem, lépcsős alak, tilos sor, kötött és szabad változók; megoldások száma ($0$, $1$ vagy $\infty$); kevesebb egyenlet, mint ismeretlen (homogén rendszernek mindig van nem triviális megoldása); inverz számítása $(A \mid E) \to (E \mid A^{-1})$ eljárással és az $L \cdot A^{-1} = R$ invariáns igazolása.

---

## II. rész: Polinomok és komplex számok

### 3. tétel — Polinomok, gyöktényező, azonossági tétel és Horner-elrendezés

- **Kidolgozás a jegyzetben:** [3. Polinomok](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#3-polinomok)
  - [3.1–3.2. Formális definíció, műveletek és fok](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#3-1-alapfogalmak-es-a-formalis-definicio)
  - [3.3. Polinomfüggvény és a gyöktényező kiemelhetősége](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#3-3-polinomfuggveny-es-a-gyoktenyezo-kiemelhetosege)
  - [3.5. A gyökök száma és a polinomok azonossági tétele](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#3-5-a-gyokok-szama-es-a-polinomok-azonossagi-tetele)
  - [3.6. Többszörös gyökök](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#3-6-tobbszoros-gyokok-es-a-gyoktenyezos-alak), [3.7. Binomiális tétel](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#3-7-binomialis-egyutthatok-es-a-binomialis-tetel), [3.8. Horner-elrendezés](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#3-8-polinomok-hatekony-kiertekelese-a-horner-elrendezes)
- **Kulcselemek:** Formális polinomok, egyenlőség, fokszám-tulajdonságok ($\deg(fg) = \deg f + \deg g$); Bézout-féle maradéktétel ($f(x) = (x - c)q(x) + f(c)$), gyöktényező kiemelhetősége; $n$-edfokú polinomnak legfeljebb $n$ gyöke van (multiplicitással), a polinomok azonossági tétele; binomiális tétel; Horner-séma.

### 4. tétel — Komplex számok: algebrai és trigonometrikus alak, műveletek, gyökvonás

- **Kidolgozás a jegyzetben:** [4. Komplex számok](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#4-komplex-szamok)
  - [4.1–4.2. Alapműveletek, konjugált, abszolút érték](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#4-1-a-komplex-szamok-bevezetese-es-alaptulajdonsagai)
  - [4.3–4.5. Trigonometrikus alak, Moivre-képlet és gyökvonás](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#4-3-a-komplex-szamok-geometriai-abrazolasa-es-a-trigonometrikus)
- **Kulcselemek:** $\mathbb{C}$ konstrukciója ($a + bi$, $i^2 = -1$), konjugált és abszolút érték tulajdonságai ($|zw| = |z||w|$, háromszög-egyenlőtlenség); Gauss-sík, trigonometrikus alak $r(\cos\varphi + i\sin\varphi)$, szorzás mint forgatva nyújtás, Moivre-képlet, $n$-edik komplex gyökök.

### 5. tétel — Komplex egységgyökök és geometriai alkalmazásaik

- **Kidolgozás a jegyzetben:** [5. Komplex egységgyökök és geometriai alkalmazásaik](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#5-komplex-egyseggyokok-es-geometriai-alkalmazasaik)
- **Kulcselemek:** $n$-edik egységgyökök ($\varepsilon_k = \cos\frac{2k\pi}{n} + i\sin\frac{2k\pi}{n}$), szabályos $n$-szög az egységkörben, összegük $0$ ($n \ge 2$), $x^n - 1$ gyöktényezős felbontása; forgatás tetszőleges pont körül a komplex síkon és geometriai feladatok (pl. négyszöges / Van Aubel-feladat).

### 6. tétel — Az algebra alaptétele

- **Kidolgozás a jegyzetben:** [6. Az algebra alaptétele](./Algebra%20Jegyzet%20-%2002.%20II.%20R%C3%89SZ%20-%20POLINOMOK%20%C3%89S%20KOMPLEX%20SZ%C3%81MOK.md#6-az-algebra-alaptetele)
- **Kulcselemek:** Minden nem konstans komplex együtthatós polinomnak van komplex gyöke (és így pontosan $n$ gyöke multiplicitással, egyértelmű lineáris tényezős felbontás $\mathbb{C}[x]$-ben); valós együtthatós polinom komplex gyökeinek konjugált párjai és felbontása $\mathbb{R}[x]$-ben legfeljebb másodfokú tényezőkre.

---

## III. rész: Determinánsok és lineáris algebra

### 7. tétel — Determinánsok (I. rész): $2 \times 2$-es és $3 \times 3$-as determináns, geometriai jelentés

- **Kidolgozás a jegyzetben:** [7. Determinánsok (I. rész)](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#7-determinansok-i-resz)
- **Kulcselemek:** $2 \times 2$-es determináns (előjeles paralelogramma-terület), $3 \times 3$-as determináns (Sarrus-szabály, előjeles paralelepipedon-térfogat), alaptulajdonságok bevezetése.

### 8. tétel — Permutációk, ciklusok, transzpozíciók, inverziók és előjel

- **Kidolgozás a jegyzetben:** [8. Permutációk definíciója és szorzása](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#8-permutaciok-definicioja-es-szorzasa)
  - [8.1. Ciklusok és transzpozíciók (cserék)](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#8-1-ciklusok-es-transzpoziciok-cserek)
  - [8.2. Inverziók és a permutáció előjele](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#8-2-inverziok-es-a-permutacio-elojele)
- **Kulcselemek:** $S_n$ permutációk és kompozíciójuk, diszjunkt ciklusokra bontás, felbontás transzpozíciókra; inverziószám $I(\pi)$, páros/páratlan permutáció, egy csere megváltoztatja a paritást, az előjel multiplikativitása: $\operatorname{sgn}(\pi\sigma) = \operatorname{sgn}(\pi)\operatorname{sgn}(\sigma)$.

### 9. tétel — Az $n \times n$-es determináns, kifejtési tétel, szorzástétel, adjungált, Cramer-szabály, Vandermonde

- **Kidolgozás a jegyzetben:** [9. A determinánsok alaptulajdonságai (II. rész)](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#9-a-determinansok-alaptulajdonsagai-ii-resz)
  - [A determináns tulajdonságai](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#a-determinans-tulajdonsagai) és [Determináns számítása Gauss-eliminációval](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#determinans-szamitasa-gauss-eliminacioval)
  - [9.1. A determinánsok kifejtési tétele (Laplace-féle kifejtés)](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#9-1-a-determinansok-kifejtesi-tetele-laplace-fele-kifejtes)
  - [9.2. A determinánsok szorzástétele](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#9-2-a-determinansok-szorzastetele)
  - [Az adjungált mátrix és az inverz](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#az-adjungalt-matrix-es-az-inverz), [A Cramer-szabály](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#a-cramer-szabaly), [A Vandermonde-determináns](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#a-vandermonde-determinans)
- **Kulcselemek:** Leibniz-formula $\det A = \sum_{\pi \in S_n}\operatorname{sgn}(\pi)\prod a_{i,\pi(i)}$; transzponálás, sorcsere, multilinearitás, sorműveletek hatása, háromszögmátrix determinánsa; Laplace-féle kifejtési tétel (és „idegen soros” kifejtés $= 0$); szorzástétel $\det(AB) = \det A \cdot \det B$; $A$ invertálható $\iff \det A \neq 0$, és $A^{-1} = \frac{1}{\det A}\operatorname{adj}(A)$; Cramer-szabály; Vandermonde-determináns képlete és bizonyítása.

### 10. tétel — Lineáris függetlenség, rang és lineáris egyenletrendszerek megoldhatósága

- **Kidolgozás a jegyzetben:** [10. Lineáris algebra](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#10-linearis-algebra)
  - [Vektorok lineáris kombinációja és függetlensége](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#vektorok-linearis-kombinacioja-es-fuggetlensege)
  - [A rang](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#a-rang), [A lineáris egyenletrendszerek megoldhatósága](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#a-linearis-egyenletrendszerek-megoldhatosaga), [A rangtétel bizonyítása](./Algebra%20Jegyzet%20-%2003.%20III.%20R%C3%89SZ%20-%20DETERMIN%C3%81NSOK%20%C3%89S%20LINE%C3%81RIS%20ALGEBRA.md#a-rangtetel-bizonyitasa)
- **Kulcselemek:** Lineáris kombináció, lineáris (függetlenség / összefüggőség), $n$-dimenziós térben több mint $n$ vektor összefüggő; sorrang, oszloprang, determinánsrang egyenlősége (rangtétel); Kronecker–Capelli-tétel ($Ax = b$ megoldható $\iff \operatorname{rg}(A) = \operatorname{rg}(A \mid b)$).

---

## IV. rész: Algebrai struktúrák

### 11. tétel — Csoportok, gyűrűk, testek

- **Kidolgozás a jegyzetben:** [11. Csoportok, gyűrűk, testek](./Algebra%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20ALGEBRAI%20STRUKT%C3%9AR%C3%81K.md#11-csoportok-gyuruk-testek)
  - [Gyűrűk és testek](./Algebra%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20ALGEBRAI%20STRUKT%C3%9AR%C3%81K.md#gyuruk-es-testek)
- **Nem számonkért rész:** *Groupoid, monoid, félcsoport* (a jegyzetben a [Gyengébb struktúrák: grupoid, félcsoport, monoid](./Algebra%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20ALGEBRAI%20STRUKT%C3%9AR%C3%81K.md#gyengebb-strukturak-grupoid-felcsoport-monoid) pont).
- **Kulcselemek:** Csoport és Abel-csoport axiómái, példák ($\mathbb{Z}, \mathbb{Z}_m, S_n, D_n, GL_n(T)$), egységelem és inverz egyértelműsége; gyűrű, kommutatív / egységelemes gyűrű, nullosztómentesség (integritási tartomány), test, ferdetest; $\mathbb{Z}_m$ pontosan akkor test, ha $m$ prím; véges nullosztómentes kommutatív gyűrű test.

### 12. tétel — Polinomgyűrűk

- **Kidolgozás a jegyzetben:** [12. Polinomgyűrűk](./Algebra%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20ALGEBRAI%20STRUKT%C3%9AR%C3%81K.md#12-polinomgyuruk)
  - [Valós és komplex együtthatós polinomok](./Algebra%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20ALGEBRAI%20STRUKT%C3%9AR%C3%81K.md#valos-es-komplex-egyutthatos-polinomok)
- **Kulcselemek:** $T[x]$ gyűrűje test felett, maradékos osztás tétele, euklideszi algoritmus és lnko, Bézout-lemma polinomokra; irreducibilis polinomok $\mathbb{C}[x]$-ben (elsőfokúak) és $\mathbb{R}[x]$-ben (elsőfokúak és negatív diszkriminánsú másodfokúak); egyértelmű irreducibilis tényezős felbontás.

### 13. tétel — A Schönemann–Eisenstein-féle irreducibilitási kritérium

- **Kidolgozás a jegyzetben:** [13. A Schönemann–Eisenstein-féle irreducibilitási kritérium](./Algebra%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20ALGEBRAI%20STRUKT%C3%9AR%C3%81K.md#13-a-schonemann-eisenstein-fele-irreducibilitasi-kriterium)
- **Kulcselemek:** Primitív polinom, Gauss-lemma (két primitív polinom szorzata primitív; $\mathbb{Z}[x]$-ben felbonthatatlan $\iff \mathbb{Q}[x]$-ben irreducibilis); Schönemann–Eisenstein-kritérium kimondása, bizonyítása és alkalmazásai (beleértve az $x \mapsto x + 1$ eltolást a $\Phi_p(x)$ körosztási polinomra).

### 14. tétel — Euklideszi gyűrűk és a számelmélet alaptétele

- **Kidolgozás a jegyzetben:** [14. Az euklideszi gyűrűk (faktorizáció és a számelmélet alaptétele)](./Algebra%20Jegyzet%20-%2004.%20IV.%20R%C3%89SZ%20-%20ALGEBRAI%20STRUKT%C3%9AR%C3%81K.md#14-az-euklideszi-gyuruk-faktorizacio-es-a-szamelmelet-alaptetele)
- **Kulcselemek:** Euklideszi gyűrű és euklideszi norma ($\varphi$) definíciója; egység, asszociált, felbonthatatlan (irreducibilis), prímelem; euklideszi gyűrűben euklideszi algoritmus, Bézout-tulajdonság, felbonthatatlan $\iff$ prím, és a számelmélet alaptételének (egyértelmű faktorizáció) bizonyítása; példák: $\mathbb{Z}$, $T[x]$, Gauss-egészek $\mathbb{Z}[i]$.

---

## V. rész: Polinomegyenletek

### 15. tétel — Viète-formulák, elemi szimmetrikus polinomok és Newton-azonosságok

- **Kidolgozás a jegyzetben:** [15. A gyökök és együtthatók közötti összefüggések: Viète-formulák](./Algebra%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20POLINOMEGYENLETEK.md#15-a-gyokok-es-egyutthatok-kozotti-osszefuggesek-viete-formulak)
- **Kulcselemek:** Elemi szimmetrikus polinomok ($s_1, \dots, s_n$), Viète-formulák gyökök és együtthatók között; szimmetrikus polinomok alaptétele; hatványösszegek ($p_k = \sum x_i^k$) és a Newton–Girard-azonosságok.

### 16. tétel — Interpoláció (Lagrange és Newton)

- **Kidolgozás a jegyzetben:** [16. Interpoláció](./Algebra%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20POLINOMEGYENLETEK.md#16-interpolacio)
  - [Lagrange-interpoláció](./Algebra%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20POLINOMEGYENLETEK.md#lagrange-interpolacio) és [Newton-interpoláció](./Algebra%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20POLINOMEGYENLETEK.md#newton-interpolacio)
- **Kulcselemek:** Az interpolációs polinom létezése és egyértelműsége ($n + 1$ különböző alappontra pontosan egy legfeljebb $n$-edfokú polinom); Lagrange-alappolinomok és explicit képlet; Newton-féle osztott differenciák és Newton-interpolációs alak.

### 17. tétel — Harmad- és negyedfokú egyenletek megoldása (Cardano, Ferrari)

- **Kidolgozás a jegyzetben:** [17. Az itáliai reneszánsz: titkok, párbajok és magasabb fokú egyenletek](./Algebra%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20POLINOMEGYENLETEK.md#17-az-italiai-reneszansz-titkok-parbajok-es-magasabb-foku-egyenl)
- **Kulcselemek:** Harmadfokú egyenlet redukálása ($x^3 + px + q = 0$), Cardano-képlet levezetése ($x = u + v$), diszkrimináns és a *casus irreducibilis*; negyedfokú egyenlet visszavezetése harmadfokú rezolvensre (Ferrari módszere); az ötöd- és magasabb fokú egyenletek megoldhatatlansága gyökjelekkel (Abel–Ruffini, Galois említése).

### 18. tétel — A körosztási polinomok elmélete

- **Kidolgozás a jegyzetben:** [18. A körosztási polinomok elmélete](./Algebra%20Jegyzet%20-%2005.%20V.%20R%C3%89SZ%20-%20POLINOMEGYENLETEK.md#18-a-korosztasi-polinomok-elmelete)
- **Kulcselemek:** Egységgyök rendje, primitív $n$-edik egységgyökök (számuk $\varphi(n)$); $\Phi_n(x)$ körosztási polinom definíciója, $x^n - 1 = \prod_{d \mid n} \Phi_d(x)$, $\Phi_n(x) \in \mathbb{Z}[x]$ főpolinom, $\Phi_p(x) = 1 + x + \dots + x^{p-1}$ irreducibilitása (Eisenstein), $\Phi_n(x)$ irreducibilitása $\mathbb{Q}[x]$-ben.

---

## VI. rész: Geometriai szerkesztések

### 19. tétel — A szerkeszthető számok teste

- **Kidolgozás a jegyzetben:** [19. Geometriai szerkesztések az algebra szemüvegén keresztül](./Algebra%20Jegyzet%20-%2006.%20VI.%20R%C3%89SZ%20-%20GEOMETRIAI%20SZERKESZT%C3%89SEK.md#19-geometriai-szerkesztesek-az-algebra-szemuvegen-keresztul)
- **Kulcselemek:** Euklideszi (körző–vonalzó) szerkesztés lépései algebrailag (egyenes–egyenes, egyenes–kör, kör–kör metszéspontok); a szerkeszthető valós számok $S$ halmaza testet alkot, amely zárt nemnegatív elemek négyzetgyökvonására (másodfokú testbővítések tornya).

### 20. tétel — Algebrai szám foka, szerkeszthetőségi kritérium és az ókori problémák

- **Kidolgozás a jegyzetben:** [20. Az algebrai szám foka és a szerkeszthetőség kritériuma](./Algebra%20Jegyzet%20-%2006.%20VI.%20R%C3%89SZ%20-%20GEOMETRIAI%20SZERKESZT%C3%89SEK.md#20-az-algebrai-szam-foka-es-a-szerkeszthetoseg-kriteriuma)
- **Kulcselemek:** Algebrai és transzcendens szám, minimálpolinom, algebrai szám foka; szükséges feltétel: ha $\alpha$ szerkeszthető, akkor $\alpha$ algebrai, és foka kettőhatvány ($2^k$); a kockakettőzés ($\sqrt[3]{2}$, fok $3$), a szögharmadolás ($8x^3 - 6x - 1 = 0$, fok $3$) és a körnégyszögesítés ($\pi$ transzcendens) lehetetlensége.

### 21. tétel — Szabályos sokszögek szerkeszthetősége és a szabályos 17-szög

- **Kidolgozás a jegyzetben:** [21. Gauss diadala: a szabályos 17-szög szerkeszthetősége](./Algebra%20Jegyzet%20-%2006.%20VI.%20R%C3%89SZ%20-%20GEOMETRIAI%20SZERKESZT%C3%89SEK.md#21-gauss-diadala-a-szabalyos-17-szog-szerkeszthetosege)
- **Kulcselemek:** Gauss–Wantzel-tétel (a szabályos $n$-szög pontosan akkor szerkeszthető, ha $n = 2^k p_1 \cdots p_r$, ahol a $p_i$-k különböző Fermat-prímek); a szabályos 17-szög szerkeszthetőségének gondolatmenete (Gauss-féle periódusok, másodfokú egyenletek láncolata).

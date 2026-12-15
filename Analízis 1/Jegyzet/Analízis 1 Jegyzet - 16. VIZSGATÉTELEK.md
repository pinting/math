# VIZSGATÉTELEK

Ez a fejezet a *Haladó Analízis 1* tárgy hivatalos tételjegyzékének mind a **45 vizsgatételét** sorolja fel tételesen. Az első 43 tétel anyaga a könyv korábbi szakaszaiban szerepel — ezeknél minden tételhez megadjuk a pontos ugrópontokat (linkeket) és a vizsgán elvárt definíciók, tételek, bizonyítások rövid jegyzékét. Az utolsó két tétel (**44. A logisztikus differenciálegyenlet** és **45. Iránymezők és példa differenciálegyenletek**) itt helyben, teljes kidolgozással szerepel.

> **A vizsgáról.** A tételjegyzék az előadáson elhangzott témakörök pontos behatárolására szolgál; a vizsgán az egyes tételek részleteinek (definíciók, tételkimondások, bizonyítások, ellenpéldák) pontos ismeretét ellenőrző kérdések szerepelnek.

---

## 1–13. tétel: Valós számok, egyenlőtlenségek, függvények, sorozatok, sorok

### 1. Valós számok. Korlátossággal kapcsolatos definíciók. Teljességi axióma/tétel. Infimum, szuprémum.

- **Kidolgozás a jegyzetben:**
  - [2. Számhalmazok és a √2 irracionalitása](./Anal%C3%ADzis%201%20Jegyzet%20-%2002.%20I.%20R%C3%89SZ%20-%20A%20VAL%C3%93S%20SZ%C3%81MOK.md#2-szamhalmazok-es-a-2-irracionalitasa)
  - [3. A rendezés axiómái](./Anal%C3%ADzis%201%20Jegyzet%20-%2002.%20I.%20R%C3%89SZ%20-%20A%20VAL%C3%93S%20SZ%C3%81MOK.md#3-a-rendezes-axiomai)
  - [4. Abszolút érték és háromszög-egyenlőtlenség](./Anal%C3%ADzis%201%20Jegyzet%20-%2002.%20I.%20R%C3%89SZ%20-%20A%20VAL%C3%93S%20SZ%C3%81MOK.md#4-abszolut-ertek-es-haromszog-egyenlotlenseg) és [5. Teljes indukció](./Anal%C3%ADzis%201%20Jegyzet%20-%2002.%20I.%20R%C3%89SZ%20-%20A%20VAL%C3%93S%20SZ%C3%81MOK.md#5-teljes-indukcio)
  - [6. A bővített számegyenes és az intervallumok](./Anal%C3%ADzis%201%20Jegyzet%20-%2002.%20I.%20R%C3%89SZ%20-%20A%20VAL%C3%93S%20SZ%C3%81MOK.md#6-a-bovitett-szamegyenes-es-az-intervallumok)
  - [7. Korlátosság, maximum és minimum](./Anal%C3%ADzis%201%20Jegyzet%20-%2002.%20I.%20R%C3%89SZ%20-%20A%20VAL%C3%93S%20SZ%C3%81MOK.md#7-korlatossag-maximum-es-minimum)
  - [8. A teljességi axióma: szuprémum és infimum](./Anal%C3%ADzis%201%20Jegyzet%20-%2002.%20I.%20R%C3%89SZ%20-%20A%20VAL%C3%93S%20SZ%C3%81MOK.md#8-a-teljessegi-axioma-szupremum-es-infimum)
- **Kulcselemek:** $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}, \overline{\mathbb{R}}$; $\sqrt{2} \notin \mathbb{Q}$ bizonyítása; test- és rendezési axiómák, abszolút érték és (fordított, általánosított) háromszög-egyenlőtlenség; alsó/felső korlát, korlátosság, $\max/\min$; Dedekind-féle teljességi axióma, $\sup H$ és $\inf H$ definíciója, létezése, $\varepsilon$-os jellemzése és a teljességi axióma ekvivalenciája a legkisebb felső korlát tulajdonságával.

### 2. Arkhimédész és Cantor-féle tulajdonság.

- **Kidolgozás a jegyzetben:** [9. Az arkhimédészi és a Cantor-féle tulajdonság](./Anal%C3%ADzis%201%20Jegyzet%20-%2002.%20I.%20R%C3%89SZ%20-%20A%20VAL%C3%93S%20SZ%C3%81MOK.md#9-az-arkhimedeszi-es-a-cantor-fele-tulajdonsag)
- **Kulcselemek:** Arkhimédész-axióma/tétel ($\mathbb{N}$ nem felülről korlátos, $\forall x > 0\ \exists n \in \mathbb{N} : \frac{1}{n} < x$, $\mathbb{Q}$ sűrűsége $\mathbb{R}$-ben); egymásba skatulyázott korlátos zárt intervallumok közösrész-tulajdonsága (Cantor-tétel) bizonyítása a teljességi axiómából, és ellenpéldák nyílt, illetve nem korlátos intervallumokra.

### 3. Egyenlőtlenségek (közepek, Bernoulli).

- **Kidolgozás a jegyzetben:**
  - [10. A számtani és a mértani közép](./Anal%C3%ADzis%201%20Jegyzet%20-%2003.%20II.%20R%C3%89SZ%20-%20NEVEZETES%20EGYENL%C5%90TLENS%C3%89GEK.md#10-a-szamtani-es-a-mertani-kozep)
  - [11. A harmonikus közép](./Anal%C3%ADzis%201%20Jegyzet%20-%2003.%20II.%20R%C3%89SZ%20-%20NEVEZETES%20EGYENL%C5%90TLENS%C3%89GEK.md#11-a-harmonikus-kozep)
  - [12. A Bernoulli-egyenlőtlenség](./Anal%C3%ADzis%201%20Jegyzet%20-%2003.%20II.%20R%C3%89SZ%20-%20NEVEZETES%20EGYENL%C5%90TLENS%C3%89GEK.md#12-a-bernoulli-egyenlotlenseg)
- **Kulcselemek:** $H \le G \le A$ (harmonikus, mértani, számtani közép közötti egyenlőtlenség és az egyenlőség esete, Cauchy-féle előre–hátra indukció vagy termék$=1$ lemma); Bernoulli-egyenlőtlenség $(1 + x)^n \ge 1 + nx$ ($x \ge -1$) teljes indukciós bizonyítása.

### 4. Függvényekkel kapcsolatos alapfogalmak.

- **Kidolgozás a jegyzetben:**
  - [13. A függvény fogalma](./Anal%C3%ADzis%201%20Jegyzet%20-%2004.%20III.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20%C3%89S%20REL%C3%81CI%C3%93K.md#13-a-fuggveny-fogalma)
  - [14. Injektív, szürjektív, bijektív függvények; az inverz](./Anal%C3%ADzis%201%20Jegyzet%20-%2004.%20III.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20%C3%89S%20REL%C3%81CI%C3%93K.md#14-injektiv-szurjektiv-bijektiv-fuggvenyek-az-inverz)
  - [15. Kompozíció és az identikus függvény](./Anal%C3%ADzis%201%20Jegyzet%20-%2004.%20III.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20%C3%89S%20REL%C3%81CI%C3%93K.md#15-kompozicio-es-az-identikus-fuggveny)
  - [16. Rendezett n-esek, sorozatok, Descartes-szorzat, relációk](./Anal%C3%ADzis%201%20Jegyzet%20-%2004.%20III.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20%C3%89S%20REL%C3%81CI%C3%93K.md#16-rendezett-n-esek-sorozatok-descartes-szorzat-relaciok)
- **Kulcselemek:** Értelmezési tartomány $D(f)$, értékkészlet $R(f)$, kép és őskép, leszűkítés; injektivitás, szürjektivitás, bijektivitás, inverz függvény; kompozíció és asszociativitása, identikus függvény; Descartes-szorzat, reláció, ekvivalenciareláció, rendezett $n$-es, sorozat.

### 5. Sorozatok. A határérték definíciója, ennek ekvivalens átfogalmazása, a határérték egyértelműsége.

- **Kidolgozás a jegyzetben:**
  - [17. Monotonitás, korlátosság; az (eₙ) sorozat](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#17-monotonitas-korlatossag-az-en-sorozat)
  - [18. A sorozat határértéke](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#18-a-sorozat-hatarerteke)
  - [19. A határérték alaptulajdonságai](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#19-a-hatarertek-alaptulajdonsagai)
- **Kulcselemek:** Az $\varepsilon$–$n_0$ definíció és tagadása (divergencia); ekvivalens átfogalmazások ($a_n \to a \iff a_n - a \to 0 \iff |a_n - a| \to 0$, illetve környezetes alak: $a$ minden környezetén kívül csak véges sok tag van); a határérték egyértelműségének bizonyítása.

### 6. Konvergens sorozat egymást követő tagjainak különbségéből képzett sorozat viselkedése, részsorozatok definíciója. Konvergens sorozatok részsorozatai. Egyenlőtlenségek és határátmenet.

- **Kidolgozás a jegyzetben:**
  - [19. A határérték alaptulajdonságai](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#19-a-hatarertek-alaptulajdonsagai)
  - [20. Részsorozatok](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#20-reszsorozatok)
- **Kulcselemek:** $a_n \to a \implies a_{n+1} - a_n \to 0$ (megfordítás hamis, pl. $\sqrt{n}$ vagy $\sum 1/k$); részsorozat ($a_{n_k}$, $n_1 < n_2 < \dots$); konvergens sorozat minden részsorozata ugyanoda tart (és divergencia-kritérium két különböző határértékű részsorozattal); rendezés öröklődése ($a_n \le b_n \implies \lim a_n \le \lim b_n$, szigorú egyenlőtlenség elveszhet) és előjeltartás.

### 7. Konvergencia és korlátosság I. Végtelen határérték. Sorozatok átrendezése és véges módosításai.

- **Kidolgozás a jegyzetben:**
  - [19. A határérték alaptulajdonságai](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#19-a-hatarertek-alaptulajdonsagai)
  - [21. Monoton és korlátos sorozatok](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#21-monoton-es-korlatos-sorozatok)
  - [22. Tágabb értelemben vett határérték](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#22-tagabb-ertelemben-vett-hatarertek)
  - [23. Átrendezések és a sorozat megváltoztatása](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#23-atrendezesek-es-a-sorozat-megvaltoztatasa)
- **Kulcselemek:** Minden konvergens sorozat korlátos; monoton és korlátos sorozat konvergens (határértéke $\sup$, ill. $\inf$); $a_n \to \pm\infty$ definíciója és monoton nem korlátos sorozatok végtelen határértéke; mértani sorozat $q^n$; véges sok tag megváltoztatása, elhagyása, betoldása és a sorozat átrendezése (bijekcióval) nem változtatja meg a határértéket.

### 8. A határérték tulajdonságai. Rendőr elv. Sorozatok összege, szorzata, hányadosa.

- **Kidolgozás a jegyzetben:**
  - [24. A rendőrelv](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#24-a-rendorelv)
  - [25. Műveletek és határérték](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#25-muveletek-es-hatarertek)
- **Kulcselemek:** Rendőrelv bizonyítása és alkalmazásai ($\sqrt[n]{a} \to 1$, $\sqrt[n]{n} \to 1$, $\sqrt[n]{a^n + b^n} \to \max(a, b)$); konvergens sorozatok összegének, különbségének, szorzatának, hányadosának ($b \neq 0$) határértéke, továbbá „nullsorozat $\times$ korlátos $\to 0$”.

### 9. Végtelen határérték és alapműveletek, kritikus határértékek.

- **Kidolgozás a jegyzetben:**
  - [Műveletek végtelen határértékkel](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#muveletek-vegtelen-hatarertekkel)
  - [26. Kritikus (határozatlan) határértékek](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#26-kritikus-hatarozatlan-hatarertekek)
- **Kulcselemek:** Számolási szabályok $\pm\infty$-nel ($a + \infty = \infty$, $c \cdot \infty$, $\frac{a}{\infty} = 0$, $\frac{c}{0+}$ stb.); határozatlan alakok ($\infty - \infty$, $0 \cdot \infty$, $\frac{0}{0}$, $\frac{\infty}{\infty}$, $1^\infty$, $0^0$, $\infty^0$), ellenpéldák és számítási technikák.

### 10. Konvergencia és korlátosság II. Bolzano–Weierstrass tétel. Cauchy-kritérium.

- **Kidolgozás a jegyzetben:**
  - [27. A Bolzano–Weierstrass-tétel](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#27-a-bolzano-weierstrass-tetel)
  - [28. A Cauchy-kritérium](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#28-a-cauchy-kriterium)
- **Kulcselemek:** Bolzano–Weierstrass-tétel (minden korlátos sorozatnak van konvergens részsorozata — bizonyítás intervallumfelezéssel/Cantorral vagy monoton részsorozat létezésével); Cauchy-sorozat definíciója és a Cauchy-féle konvergenciakritérium (konvergens $\iff$ Cauchy) mindkét irányának bizonyítása.

### 11. Megszámlálható és nem megszámlálható halmazok.

- **Kidolgozás a jegyzetben:**
  - [29. Megszámlálható halmazok; ℚ megszámlálható](./Anal%C3%ADzis%201%20Jegyzet%20-%2006.%20V.%20R%C3%89SZ%20-%20MEGSZ%C3%81ML%C3%81LHAT%C3%93S%C3%81G.md#29-megszamlalhato-halmazok-q-megszamlalhato)
  - [30. Algebrai és transzcendens számok](./Anal%C3%ADzis%201%20Jegyzet%20-%2006.%20V.%20R%C3%89SZ%20-%20MEGSZ%C3%81ML%C3%81LHAT%C3%93S%C3%81G.md#30-algebrai-es-transzcendens-szamok)
  - [31. ℝ nem megszámlálható](./Anal%C3%ADzis%201%20Jegyzet%20-%2006.%20V.%20R%C3%89SZ%20-%20MEGSZ%C3%81ML%C3%81LHAT%C3%93S%C3%81G.md#31-r-nem-megszamlalhato)
  - [32. Számosság](./Anal%C3%ADzis%201%20Jegyzet%20-%2006.%20V.%20R%C3%89SZ%20-%20MEGSZ%C3%81ML%C3%81LHAT%C3%93S%C3%81G.md#32-szamossag)
- **Kulcselemek:** Egyenlő számosság, megszámlálhatóan végtelen halmaz; megszámlálható halmazok megszámlálható uniója megszámlálható, $\mathbb{Z}$, $\mathbb{Q}$ és az algebrai számok megszámlálhatósága; $\mathbb{R}$ (és $[0, 1]$) nem megszámlálható (Cantor átlós eljárása és/vagy intervallum-skatulyázásos bizonyítás); transzcendens számok létezése; Cantor-tétel ($|H| < |\mathcal{P}(H)|$).

### 12. Sorozatok limesz szuperiora és inferiora.

- **Kidolgozás a jegyzetben:**
  - [33. A limsup és a liminf definíciója](./Anal%C3%ADzis%201%20Jegyzet%20-%2007.%20VI.%20R%C3%89SZ%20-%20LIMESZ%20SZUPERIOR%20%C3%89S%20INFERIOR.md#33-a-limsup-es-a-liminf-definicioja)
  - [34. Sűrűsödési értékek](./Anal%C3%ADzis%201%20Jegyzet%20-%2007.%20VI.%20R%C3%89SZ%20-%20LIMESZ%20SZUPERIOR%20%C3%89S%20INFERIOR.md#34-surusodesi-ertekek)
- **Kulcselemek:** $\limsup a_n = \lim_{n\to\infty}\sup_{k\ge n} a_k$ és $\liminf a_n = \lim_{n\to\infty}\inf_{k\ge n} a_k$ létezése minden valós sorozatra (bővített értelemben); $\liminf a_n \le \limsup a_n$; $\lim a_n = a \iff \liminf a_n = \limsup a_n = a$; $\varepsilon$-os jellemzés; sűrűsödési érték fogalma és hogy $\limsup$ a legnagyobb, $\liminf$ a legkisebb sűrűsödési érték.

### 13. Végtelen sorok. Harmonikus sor.

- **Kidolgozás a jegyzetben:**
  - [35. A sor fogalma](./Anal%C3%ADzis%201%20Jegyzet%20-%2008.%20VII.%20R%C3%89SZ%20-%20V%C3%89GTELEN%20SOROK.md#35-a-sor-fogalma)
  - [36. A Cauchy-kritérium sorokra és a szükséges feltétel](./Anal%C3%ADzis%201%20Jegyzet%20-%2008.%20VII.%20R%C3%89SZ%20-%20V%C3%89GTELEN%20SOROK.md#36-a-cauchy-kriterium-sorokra-es-a-szukseges-feltetel)
  - [37. Nevezetes sorok](./Anal%C3%ADzis%201%20Jegyzet%20-%2008.%20VII.%20R%C3%89SZ%20-%20V%C3%89GTELEN%20SOROK.md#37-nevezetes-sorok) (különösen: [A harmonikus sor](./Anal%C3%ADzis%201%20Jegyzet%20-%2008.%20VII.%20R%C3%89SZ%20-%20V%C3%89GTELEN%20SOROK.md#a-harmonikus-sor))
- **Kulcselemek:** Részletösszegek, sor konvergenciája és összege; műveletek konvergens sorokkal; Cauchy-kritérium sorokra; szükséges feltétel ($\sum a_n$ konv. $\implies a_n \to 0$); pozitív tagú sorok konvergenciakritériuma (korlátos részletösszegek, majoráns/minoráns); mértani sor, teleszkopikus sor, $\sum \frac{1}{n^2}$ konvergenciája, és a $\sum \frac{1}{n}$ harmonikus sor divergenciájának bizonyítása.

---

## 14–26. tétel: Valós függvények, határérték, folytonosság, elemi függvények

### 14. Valós függvények. Lokális és globális tulajdonságok. Elemi függvények.

- **Kidolgozás a jegyzetben:**
  - [38. Alapfogalmak és műveletek](./Anal%C3%ADzis%201%20Jegyzet%20-%2009.%20VIII.%20R%C3%89SZ%20-%20VAL%C3%93S%20F%C3%9CGGV%C3%89NYEK.md#38-alapfogalmak-es-muveletek)
  - [39. Elemi függvények](./Anal%C3%ADzis%201%20Jegyzet%20-%2009.%20VIII.%20R%C3%89SZ%20-%20VAL%C3%93S%20F%C3%9CGGV%C3%89NYEK.md#39-elemi-fuggvenyek)
  - [40. Globális tulajdonságok](./Anal%C3%ADzis%201%20Jegyzet%20-%2009.%20VIII.%20R%C3%89SZ%20-%20VAL%C3%93S%20F%C3%9CGGV%C3%89NYEK.md#40-globalis-tulajdonsagok)
  - [41. Egy lokális tulajdonság](./Anal%C3%ADzis%201%20Jegyzet%20-%2009.%20VIII.%20R%C3%89SZ%20-%20VAL%C3%93S%20F%C3%9CGGV%C3%89NYEK.md#41-egy-lokalis-tulajdonsag)
- **Kulcselemek:** Valós függvény grafikonja, műveletek ($f \pm g$, $fg$, $f/g$); elemi függvények (polinomok, racionális törtek, $\operatorname{sgn}$, egészrész, törtrész, Dirichlet-függvény); globális tulajdonságok (korlátosság, monotonitás, páros/páratlan, periodikus, globális szélsőérték); lokális tulajdonságok (lokális korlátosság, lokális szélsőérték, lokális monotonitás).

### 15. Konvexitás. Jensen-egyenlőtlenség.

- **Kidolgozás a jegyzetben:**
  - [42. Konvexitás](./Anal%C3%ADzis%201%20Jegyzet%20-%2009.%20VIII.%20R%C3%89SZ%20-%20VAL%C3%93S%20F%C3%9CGGV%C3%89NYEK.md#42-konvexitas)
  - [43. A Jensen-egyenlőtlenség](./Anal%C3%ADzis%201%20Jegyzet%20-%2009.%20VIII.%20R%C3%89SZ%20-%20VAL%C3%93S%20F%C3%9CGGV%C3%89NYEK.md#43-a-jensen-egyenlotlenseg)
  - [44. Konvexitás és a differenciahányados](./Anal%C3%ADzis%201%20Jegyzet%20-%2009.%20VIII.%20R%C3%89SZ%20-%20VAL%C3%93S%20F%C3%9CGGV%C3%89NYEK.md#44-konvexitas-es-a-differenciahanyados)
- **Kulcselemek:** Konvex és konkáv (és szigorúan konvex/konkáv) függvény húr-definíciója; Jensen-egyenlőtlenség ($n$ pontra, súlyokkal) indukciós bizonyítása; húrmeredekségek (differenciahányadosok) monotonitása konvex függvényeknél.

### 16. Függvények határértéke és ennek különböző esetei.

- **Kidolgozás a jegyzetben:**
  - [45. Motiváció és a pontozott környezet](./Anal%C3%ADzis%201%20Jegyzet%20-%2010.%20IX.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20HAT%C3%81R%C3%89RT%C3%89KE.md#45-motivacio-es-a-pontozott-kornyezet)
  - [46. A határérték definíciója](./Anal%C3%ADzis%201%20Jegyzet%20-%2010.%20IX.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20HAT%C3%81R%C3%89RT%C3%89KE.md#46-a-hatarertek-definicioja)
  - [47. Féloldali határértékek és az egységes séma](./Anal%C3%ADzis%201%20Jegyzet%20-%2010.%20IX.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20HAT%C3%81R%C3%89RT%C3%89KE.md#47-feloldali-hatarertekek-es-az-egyseges-sema)
  - [48. Végtelen határértékek és határérték a végtelenben](./Anal%C3%ADzis%201%20Jegyzet%20-%2010.%20IX.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20HAT%C3%81R%C3%89RT%C3%89KE.md#48-vegtelen-hatarertekek-es-hatarertek-a-vegtelenben)
  - [49. Torlódási pont és leszűkített határérték](./Anal%C3%ADzis%201%20Jegyzet%20-%2010.%20IX.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20HAT%C3%81R%C3%89RT%C3%89KE.md#49-torlodasi-pont-es-leszukitett-hatarertek)
- **Kulcselemek:** Pontozott környezet, torlódási pont; Cauchy-féle $\varepsilon$–$\delta$ definíció; jobb és bal oldali határérték (és kapcsolatuk a kétoldalival); végtelen határértékek és határérték $\pm\infty$-ben (a 15 eset egységes környezetes definíciója).

### 17. A határérték tulajdonságai. Átviteli elv.

- **Kidolgozás a jegyzetben:**
  - [50. Az átviteli elv](./Anal%C3%ADzis%201%20Jegyzet%20-%2010.%20IX.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20HAT%C3%81R%C3%89RT%C3%89KE.md#50-az-atviteli-elv)
  - [51. Határérték és műveletek; kompozíció](./Anal%C3%ADzis%201%20Jegyzet%20-%2010.%20IX.%20R%C3%89SZ%20-%20F%C3%9CGGV%C3%89NYEK%20HAT%C3%81R%C3%89RT%C3%89KE.md#51-hatarertek-es-muveletek-kompozicio)
- **Kulcselemek:** Heine-féle jellemzés (átviteli elv) mindkét irányának bizonyítása; a határérték egyértelműsége, lokális korlátosság, előjeltartás, rendőrelv, műveleti szabályok ($f \pm g$, $fg$, $f/g$); összetett függvény határértéke (és miért kell a belső függvényre a $g(x) \neq b$ vagy a külső folytonossága).

### 18. Függvények folytonossága.

- **Kidolgozás a jegyzetben:**
  - [52. A folytonosság fogalma](./Anal%C3%ADzis%201%20Jegyzet%20-%2011.%20X.%20R%C3%89SZ%20-%20FOLYTONOSS%C3%81G.md#52-a-folytonossag-fogalma)
  - [53. Műveletek és folytonosság](./Anal%C3%ADzis%201%20Jegyzet%20-%2011.%20X.%20R%C3%89SZ%20-%20FOLYTONOSS%C3%81G.md#53-muveletek-es-folytonossag)
  - [56. Szakadási helyek](./Anal%C3%ADzis%201%20Jegyzet%20-%2011.%20X.%20R%C3%89SZ%20-%20FOLYTONOSS%C3%81G.md#56-szakadasi-helyek)
- **Kulcselemek:** Folytonosság egy pontban ($\varepsilon$–$\delta$ és határértékes alak), féloldali folytonosság, folytonosság halmazon ($C(H)$); izolált pont; műveletek, előjeltartás, átviteli elv folytonosságra, összetett függvény folytonossága; szakadási helyek osztályozása (megszüntethető, elsőfajú/ugrás, másodfajú).

### 19. Korlátos, zárt intervallumon folytonos függvények.

- **Kidolgozás a jegyzetben:** [54. Korlátos zárt intervallumon folytonos függvények](./Anal%C3%ADzis%201%20Jegyzet%20-%2011.%20X.%20R%C3%89SZ%20-%20FOLYTONOSS%C3%81G.md#54-korlatos-zart-intervallumon-folytonos-fuggvenyek)
- **Kulcselemek:** Weierstrass I. (korlátosság $[a, b]$-n), Weierstrass II. (maximum és minimum felvétele $[a, b]$-n), Bolzano–Darboux-tétel (közbülsőérték-tétel és Bolzano-tétel zérushelyre), és alkalmazásaik ($n$-edik gyök létezése, páratlan fokú polinom valós gyöke, $f([a, b]) = [m, M]$). Ellenpéldák arra, mi romlik el, ha az intervallum nem korlátos vagy nem zárt.

### 20. Inverz függvény folytonosságára vonatkozó tétel. Monoton függvény folytonossági pontjai.

- **Kidolgozás a jegyzetben:**
  - [55. Az inverz függvény folytonossága](./Anal%C3%ADzis%201%20Jegyzet%20-%2011.%20X.%20R%C3%89SZ%20-%20FOLYTONOSS%C3%81G.md#55-az-inverz-fuggveny-folytonossaga)
  - [56. Szakadási helyek](./Anal%C3%ADzis%201%20Jegyzet%20-%2011.%20X.%20R%C3%89SZ%20-%20FOLYTONOSS%C3%81G.md#56-szakadasi-helyek)
- **Kulcselemek:** Intervallumon folytonos és injektív függvény szigorúan monoton, értékkészlete intervallum, és inverze is szigorúan monoton és folytonos; monoton függvénynek minden belső pontban létezik mindkét féloldali határértéke, csak ugrásos szakadása lehet, és a szakadási helyeinek halmaza legfeljebb megszámlálható.

### 21. Konvexitás és folytonosság.

- **Kidolgozás a jegyzetben:** [57. Konvexitás és folytonosság](./Anal%C3%ADzis%201%20Jegyzet%20-%2011.%20X.%20R%C3%89SZ%20-%20FOLYTONOSS%C3%81G.md#57-konvexitas-es-folytonossag)
- **Kulcselemek:** Nyílt intervallumon konvex függvény folytonos (bizonyítás a differenciahányadosok monotonitásával, amelyből lokális Lipschitz-tulajdonság is adódik); ellenpélda zárt intervallum végpontjára (a végpontban felfelé ugorhat).

### 22. Trigonometrikus függvények definíciója, a $\sin x$ és a $\cos x$ elemi tulajdonságai.

- **Kidolgozás a jegyzetben:**
  - [58. Trigonometrikus függvények](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#58-trigonometrikus-fuggvenyek)
  - [Az addíciós képletek](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#az-addicios-kepletek)
- **Kulcselemek:** Egységkörön/ívhosszal (radián) való definíció; $2\pi$-periodicitás, paritás, előjelek, monotonitás, $\sin^2 x + \cos^2 x = 1$; addíciós képletek, kétszeres szög és szorzattá alakítási képletek; $\tan x, \cot x$ definíciója.

### 23. A trigonometrikus függvények és inverzeik folytonossága, ábrái. (Az arkuszfüggvények definícióját is adjuk meg.)

- **Kidolgozás a jegyzetben:**
  - [A szinusz becslése és a folytonosság](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#a-szinusz-becslese-es-a-folytonossag)
  - [59. Az arkusz (ciklometrikus) függvények](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#59-az-arkusz-ciklometrikus-fuggvenyek)
- **Kulcselemek:** $|\sin x| \le |x|$ és innen $\sin x, \cos x, \tan x, \cot x$ folytonossága; az $\arcsin : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$, $\arccos : [-1, 1] \to [0, \pi]$, $\arctan : \mathbb{R} \to (-\frac{\pi}{2}, \frac{\pi}{2})$, $\operatorname{arccot} : \mathbb{R} \to (0, \pi)$ függvények pontos definíciója, monotonitása, folytonossága (az inverz függvény tételéből), azonosságai ($\arcsin x + \arccos x = \frac{\pi}{2}$, $\arctan x + \operatorname{arccot} x = \frac{\pi}{2}$) és grafikonjai.

### 24. Hatványozás. $a^x$, $x \in \mathbb{R}$ definíciója. Hatványozás azonosságai.

- **Kidolgozás a jegyzetben:** [60. Hatványozás](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#60-hatvanyozas)
- **Kulcselemek:** Fokozatos kiterjesztés ($n \in \mathbb{N} \to \mathbb{Z} \to \mathbb{Q} \to \mathbb{R}$): racionális kitevőre $a^{p/q} = \sqrt[q]{a^p}$ ($a > 0$), valós $x \in \mathbb{R}$ esetén $a > 1$-re $a^x = \sup\{a^r : r \in \mathbb{Q},\ r \le x\}$ (és $0 < a < 1$-re $a^x = (1/a)^{-x}$ vagy $\inf$); jóldefiniáltság, monotonitás és a hatványazonosságok ($a^{x+y} = a^x a^y$, $(a^x)^y = a^{xy}$, $(ab)^x = a^x b^x$) igazolása.

### 25. Exponenciális és hatványfüggvények.

- **Kidolgozás a jegyzetben:** [61. Az exponenciális és a hatványfüggvény](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#61-az-exponencialis-es-a-hatvanyfuggveny)
- **Kulcselemek:** $x \mapsto a^x$ ($a > 0$, $a \neq 1$) folytonossága, szigorú monotonitása, értékkészlete $(0, +\infty)$, határértékei $\pm\infty$-ben; $x \mapsto x^\alpha$ ($x > 0$, $\alpha \in \mathbb{R}$) folytonossága, monotonitása és grafikonjai.

### 26. Logaritmus és hiperbolikus függvények.

- **Kidolgozás a jegyzetben:**
  - [62. A logaritmusfüggvények](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#62-a-logaritmusfuggvenyek)
  - [63. Az e szám és a természetes logaritmus](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#63-az-e-szam-es-a-termeszetes-logaritmus)
  - [64. Hiperbolikus függvények](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#64-hiperbolikus-fuggvenyek)
  - [65. Az area függvények](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#65-az-area-fuggvenyek)
- **Kulcselemek:** $\log_a x$ mint $a^x$ inverze, folytonossága, logaritmus-azonosságok és alapváltás; $\ln x$; $\operatorname{sh} x$, $\operatorname{ch} x$, $\operatorname{th} x$, $\operatorname{cth} x$ definíciója, azonosságai ($\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$, addíciós képletek), grafikonjai és inverzeik (areafüggvények, logaritmikus képleteik).

---

## 27–39. tétel: Differenciálszámítás és alkalmazásai

### 27. Az $f'(a)$ definíciója, és a definíció közvetlen következményei.

- **Kidolgozás a jegyzetben:** [66. A derivált fogalma](./Anal%C3%ADzis%201%20Jegyzet%20-%2013.%20XII.%20R%C3%89SZ%20-%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S.md#66-a-derivalt-fogalma)
- **Kulcselemek:** Differenciahányados, $f'(a)$ definíciója, geometriai és fizikai jelentés (érintő meredeksége, pillanatnyi sebesség); differenciálhatóságból következik a folytonosság (megfordítás hamis: $|x|$, sőt Gillis/Weierstrass); féloldali deriváltak és végtelen derivált.

### 28. Elemi differenciálási szabályok.

- **Kidolgozás a jegyzetben:** [67. Differenciálási szabályok](./Anal%C3%ADzis%201%20Jegyzet%20-%2013.%20XII.%20R%C3%89SZ%20-%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S.md#67-differencialasi-szabalyok)
- **Kulcselemek:** $(cf)'$, $(f \pm g)'$, $(fg)'$, $(1/g)'$, $(f/g)'$ tételei és bizonyításaik.

### 29. Láncszabály.

- **Kidolgozás a jegyzetben:** [68. A láncszabály](./Anal%C3%ADzis%201%20Jegyzet%20-%2013.%20XII.%20R%C3%89SZ%20-%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S.md#68-a-lancszabaly)
- **Kulcselemek:** $(f \circ g)'(a) = f'(g(a))\cdot g'(a)$ pontos bizonyítása (a $g(x) = g(a)$ esetet is kezelő segédfüggvénnyel, nem a hibás $0/0$-s bővítéssel!).

### 30. Inverz fv. diff. szab.

- **Kidolgozás a jegyzetben:** [69. Az inverz függvény deriváltja](./Anal%C3%ADzis%201%20Jegyzet%20-%2013.%20XII.%20R%C3%89SZ%20-%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S.md#69-az-inverz-fuggveny-derivaltja)
- **Kulcselemek:** $(f^{-1})'(b) = \frac{1}{f'(a)}$ ($b = f(a)$, $f'(a) \neq 0$, $f^{-1}$ folytonos $b$-ben) bizonyítása.

### 31. Elemi függvények deriváltjai.

- **Kidolgozás a jegyzetben:**
  - [70. Elemi függvények deriváltjai I: polinomok és trigonometrikus függvények](./Anal%C3%ADzis%201%20Jegyzet%20-%2013.%20XII.%20R%C3%89SZ%20-%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S.md#70-elemi-fuggvenyek-derivaltjai-i-polinomok-es-trigonometrikus-f)
  - [71. Az e szám mint függvényhatárérték](./Anal%C3%ADzis%201%20Jegyzet%20-%2013.%20XII.%20R%C3%89SZ%20-%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S.md#71-az-e-szam-mint-fuggvenyhatarertek)
  - [72. A logaritmus és az exponenciális függvény deriváltja](./Anal%C3%ADzis%201%20Jegyzet%20-%2013.%20XII.%20R%C3%89SZ%20-%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S.md#72-a-logaritmus-es-az-exponencialis-fuggveny-derivaltja)
- **Kulcselemek:** $\lim_{x \to 0}\frac{\sin x}{x} = 1$, $\sin, \cos, \tan, \cot$ és az arkuszfüggvények deriváltja; $\lim_{x\to\pm\infty}(1+\frac{1}{x})^x = e$, $\lim_{t\to 0}(1+t)^{1/t} = e$, $\lim_{h\to 0}\frac{\log_a(1+h)}{h} = \log_a e$; $\ln x, \log_a x, e^x, a^x, x^\alpha$, hiperbolikus és areafüggvények deriváltjai.

### 32. Függvények lokális monotonitására vonatkozó tételek. Középértéktételek.

- **Kidolgozás a jegyzetben:**
  - [73. Lokális növekedés és szélsőérték](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#73-lokalis-novekedes-es-szelsoertek)
  - [74. Középértéktételek](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#74-kozepertektetelek)
- **Kulcselemek:** $f'(a) > 0 \implies f$ szigorúan növekszik $a$-ban; Fermat-tétel (belső lokális szélsőértékhelyen $f'(a) = 0$); Rolle-, Lagrange- és Cauchy-féle középértéktétel és bizonyításaik.

### 33. Darboux tétele. Monotonitási feltételek. Szélsőérték feladatok.

- **Kidolgozás a jegyzetben:**
  - [75. A Darboux-tulajdonság](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#75-a-darboux-tulajdonsag)
  - [76. Monotonitási feltételek](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#76-monotonitasi-feltetelek)
  - [77. Szélsőérték-feladatok](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#77-szelsoertek-feladatok)
- **Kulcselemek:** Darboux-tétel (minden derivált Darboux-tulajdonságú; $x^2 \sin(1/x)$ példa); $f' \ge 0 \iff f$ monoton nő, $f' > 0 \implies f$ szigorúan nő, $f' \equiv 0 \iff f$ állandó intervallumon; első és második deriváltpróba szélsőértékre, szöveges szélsőérték-feladatok.

### 34. Magasabb rendű deriváltak.

- **Kidolgozás a jegyzetben:** [78. Magasabb rendű deriváltak és a Leibniz-szabály](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#78-magasabb-rendu-derivaltak-es-a-leibniz-szabaly)
- **Kulcselemek:** $f^{(n)}$ definíciója, $C^n$ és $C^\infty$ osztályok; nevezetes függvények $n$-edik deriváltja ($x^k, e^x, \sin x, \cos x, \ln(1+x)$); Leibniz-szabály $(fg)^{(n)} = \sum_{k=0}^n \binom{n}{k} f^{(k)} g^{(n-k)}$ bizonyítása teljes indukcióval.

### 35. Konvexitás és deriváltak. Hölder egyenlőtlenség.

- **Kidolgozás a jegyzetben:**
  - [79. Konvexitás és a derivált](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#79-konvexitas-es-a-derivalt)
  - [80. A Young-, a Hölder- és a Cauchy–Bunyakovszkij-egyenlőtlenség](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#80-a-young-a-holder-es-a-cauchy-bunyakovszkij-egyenlotlenseg)
  - [81. Érintő és inflexiós pontok](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#81-erinto-es-inflexios-pontok)
- **Kulcselemek:** $f$ konvex $\iff f'$ monoton növekedő $\iff f'' \ge 0$ $\iff$ az érintők a grafikon alatt haladnak; Young-, Hölder- és Cauchy–Bunyakovszkij-egyenlőtlenség bizonyítása a konvexitás/Jensen-egyenlőtlenség segítségével.

### 36. Teljes függvényvizsgálat.

- **Kidolgozás a jegyzetben:**
  - [81. Érintő és inflexiós pontok](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#81-erinto-es-inflexios-pontok)
  - [82. Teljes függvényvizsgálat](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#82-teljes-fuggvenyvizsgalat)
- **Kulcselemek:** A teljes függvényvizsgálat lépései (értelmezési tartomány, paritás/periodicitás, zérushelyek/előjel, határértékek és aszimptoták, első derivált/monotonitás/szélsőértékek, második derivált/konvexitás/inflexiós pontok, értékkészlet, grafikon); ferde aszimptota képletei.

### 37. L'Hospital szabály.

- **Kidolgozás a jegyzetben:** [83. A L'Hospital-szabály](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#83-a-l-hospital-szabaly)
- **Kulcselemek:** A $\frac{0}{0}$ és $\frac{\ast}{\infty}$ alakú L'Hospital-szabályok pontos feltételei és bizonyítása (Cauchy-féle középértéktétellel); visszavezetés egyéb határozatlan alakokra ($0\cdot\infty$, $\infty - \infty$, $1^\infty$, $0^0$, $\infty^0$); ellenpélda a megfordításra ($\frac{x+\sin x}{x}$).

### 38. Taylor polinomok. Taylor formula. Hatványsorok.

- **Kidolgozás a jegyzetben:**
  - [84. Taylor-polinomok és a Taylor-formula](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#84-taylor-polinomok-es-a-taylor-formula)
  - [85. Taylor-sorok és hatványsorok](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#85-taylor-sorok-es-hatvanysorok)
- **Kulcselemek:** $n$-edik Taylor-polinom definíciója és egyértelműsége (Peano-maradéktag); Taylor-formula Lagrange- és Cauchy-féle maradéktaggal (bizonyításuk); differenciál; elégséges feltétel Taylor-sorba fejthetőségre ($e^x, \sin x, \cos x, \operatorname{sh} x, \operatorname{ch} x$); Cauchy ellenpéldája ($e^{-1/x^2}$); hatványsor fogalma.

### 39. Differenciálegyenletek.

- **Kidolgozás a jegyzetben:** [86. Differenciálegyenletek](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#86-differencialegyenletek)
- **Kulcselemek:** Differenciálegyenlet és megoldás fogalma, kezdetiérték-probléma; $h' = -gt$ (szabadesés), $f' = kf$ (exponenciális növekedés/bomlás) megoldása és egyértelműsége; alkalmazások: folytonos kamatozás, radioaktív kormeghatározás, Newton lehűlési törvénye.

---

## 40–45. tétel: Kiegészítő témakörök

### 40. Az $e$ szám tulajdonságai. Sor előállítás, irracionalitás. $e^x$ és a kamatos kamat.

- **Kidolgozás a jegyzetben:**
  - Sorozat-definíció: [Az $e$ számhoz vezető sorozatok](./Anal%C3%ADzis%201%20Jegyzet%20-%2005.%20IV.%20R%C3%89SZ%20-%20SZ%C3%81MSOROZATOK.md#az-e-szamhoz-vezeto-sorozatok) és [63. Az e szám és a természetes logaritmus](./Anal%C3%ADzis%201%20Jegyzet%20-%2012.%20XI.%20R%C3%89SZ%20-%20AZ%20ELEMI%20F%C3%9CGGV%C3%89NYEK.md#63-az-e-szam-es-a-termeszetes-logaritmus)
  - Sor-előállítás ($e = \sum_{k=0}^\infty \frac{1}{k!}$ közvetlen bizonyítása): [Az $e$ szám sor-előállítása](./Anal%C3%ADzis%201%20Jegyzet%20-%2008.%20VII.%20R%C3%89SZ%20-%20V%C3%89GTELEN%20SOROK.md#az-e-szam-sor-eloallitasa)
  - Irracionalitás (Fourier bizonyítása): [Az $e$ szám irracionalitása](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#az-e-szam-irracionalitasa)
  - $e^x$ és a kamatos kamat (Jacob Bernoulli): [71. Az e szám mint függvényhatárérték](./Anal%C3%ADzis%201%20Jegyzet%20-%2013.%20XII.%20R%C3%89SZ%20-%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S.md#71-az-e-szam-mint-fuggvenyhatarertek) és [Exponenciális növekedés és bomlás](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#exponencialis-novekedes-es-bomlas)

### 41. Minden intervallumon minden értéket felvevő függvény.

- **Kidolgozás a jegyzetben:** [Kitekintés: minden intervallumon minden értéket felvevő függvény](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#kitekintes-minden-intervallumon-minden-erteket-felvevo-fuggveny)
- **Kulcselemek:** Kettes számrendszerbeli jegyek átlagának $\limsup$-ja ($\tilde{f} : [0, 1] \to [0, 1]$), amely minden diadikus intervallumon felvesz minden $[0, 1]$-beli értéket; kompozíció $g(t) = \tan(\pi t - \frac{\pi}{2})$ függvénnyel $\mathbb{R}$-re; Darboux-tulajdonságú, de sehol sem folytonos.

### 42. Egyetlen intervallumon se monoton, seholse differenciálható függvény.

- **Kidolgozás a jegyzetben:** [Kitekintés: sehol sem differenciálható, folytonos függvény (Gillis-konstrukció)](./Anal%C3%ADzis%201%20Jegyzet%20-%2013.%20XII.%20R%C3%89SZ%20-%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S.md#kitekintes-sehol-sem-differencialhato-folytonos-fuggveny-gillis)
- **Kulcselemek:** Gillis egymásba skatulyázott zárt téglalapos konstrukciója ($F_0 \supset F_1 \supset \dots$, $k$-adik szinten magasság $\frac{1}{2^k}$, szélesség $\le \frac{1}{4^k}$); $f \in C[0, 1]$, sehol sem monoton, sehol sem differenciálható, és minden $y_0 \in [0, 1]$ ősképe kontinuum számosságú.

### 43. $\log(1 + x)$ sorfejtése $(-1, 1]$-en.

- **Kidolgozás a jegyzetben:**
  - [84. Taylor-polinomok és a Taylor-formula](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#84-taylor-polinomok-es-a-taylor-formula) (Lagrange- és Cauchy-féle maradéktag bizonyítása)
  - [A $\ln(1 + x)$ függvény Maclaurin-sorfejtése](./Anal%C3%ADzis%201%20Jegyzet%20-%2014.%20XIII.%20R%C3%89SZ%20-%20A%20DIFFERENCI%C3%81LSZ%C3%81M%C3%8DT%C3%81S%20ALKALMAZ%C3%81SAI.md#a-ln-1-x-fuggveny-maclaurin-sorfejtese)
- **Kulcselemek:** Magasabb rendű deriváltak $f^{(k)}(x) = (-1)^{k-1}(k - 1)!(1 + x)^{-k}$; $0 \le x \le 1$ esetén Lagrange-maradéktag ($|R_n(x)| \le \frac{1}{n+1} \to 0$); $-1 < x < 0$ esetén Cauchy-maradéktag ($|R_n(x)| \le \frac{|x|}{1+x}|x|^n \to 0$, mert a Lagrange-maradéktag csak $(-1/2, 0)$-n elég); $x = 1$-re $\ln 2 = \sum_{k=1}^\infty \frac{(-1)^{k-1}}{k}$.

---

### 44. A logisztikus differenciálegyenlet és annak megoldása.

A 86. szakaszban megvizsgáltuk az $y' = r y$ ($r > 0$) exponenciális növekedési modellt. Ez a modell korlátlan erőforrásokat tételez fel: a populáció minden határon túl nő. A valóságban azonban a környezet **eltartóképessége** véges (jelöljük $K > 0$-val): ahogy az $y(t)$ populációméret közeledik $K$-hoz, a relatív növekedési ráta $\frac{y'}{y}$ fokozatosan $0$-ra csökken, $y > K$ esetén pedig negatívvá válik (a populáció csökkenni kezd). Ezt írja le Pierre-François Verhulst (1838) egyenlete.

> **Definíció (logisztikus differenciálegyenlet).** Az
> $$y'(t) = r\,y(t)\left(1 - \frac{y(t)}{K}\right) \qquad (r > 0,\ K > 0)$$
> elsőrendű differenciálegyenletet **logisztikus differenciálegyenletnek** nevezzük. Itt $r$ a kis populációra jellemző növekedési ráta, $K$ pedig a környezet eltartóképessége (telítési szint).

(Más jelöléssel $y' = a y - b y^2$, ahol $a = r > 0$, $b = \frac{r}{K} > 0$, tehát $K = \frac{a}{b}$; normált alakban, $K = 1$-re: $y' = r y(1 - y)$.)

**Egyensúlyi (konstans) megoldások.** A jobb oldal pontosan $y = 0$ és $y = K$ esetén nulla, így a két konstans függvény:
$$y(t) \equiv 0 \qquad \text{és} \qquad y(t) \equiv K$$
nyilvánvalóan megoldása az egyenletnek minden $t \in \mathbb{R}$-re.

> **Tétel (a logisztikus differenciálegyenlet megoldása).** Legyen $I \subset \mathbb{R}$ nyílt intervallum, és legyen $y : I \to \mathbb{R}$ differenciálható, sehol el nem tűnő ($y(t) \neq 0$) függvény. Ekkor $y$ pontosan akkor megoldása az $y' = r y\left(1 - \frac{y}{K}\right)$ egyenletnek az $I$-n, ha létezik olyan $A \in \mathbb{R}$ állandó (amelyre $1 + A e^{-rt} \neq 0$ minden $t \in I$-re), hogy
> $$y(t) = \frac{K}{1 + A e^{-rt}} \qquad (t \in I).$$
> Ha $0 \in I$ és adott az $y(0) = y_0 \neq 0$ kezdeti feltétel, akkor $A = \frac{K - y_0}{y_0}$, tehát az egyetlen megoldás:
> $$y(t) = \frac{K y_0}{y_0 + (K - y_0)e^{-rt}} = \frac{K}{1 + \frac{K - y_0}{y_0} e^{-rt}}.$$

*Bizonyítás.* **1. Csak ezek a megoldások.** Legyen $y$ megoldás az $I$ intervallumon, és tegyük fel, hogy $y(t) \neq 0$ minden $t \in I$-re. Vezessük be a
$$z(t) = \frac{1}{y(t)}$$
segédfüggvényt! Mivel $y$ differenciálható és nem tűnik el, a reciprok deriválási szabálya (67. szakasz) szerint
$$z'(t) = -\frac{y'(t)}{y(t)^2} = -\frac{r\,y(t)\left(1 - \frac{y(t)}{K}\right)}{y(t)^2} = -r\left(\frac{1}{y(t)} - \frac{1}{K}\right) = -r\left(z(t) - \frac{1}{K}\right).$$
Ez pontosan a 86. szakaszban (Newton lehűlési törvényénél) már megoldott típusú lineáris egyenlet! Legyen $w(t) = z(t) - \frac{1}{K}$; ekkor
$$w'(t) = z'(t) = -r\,w(t) \qquad (t \in I).$$
A 86. szakasz állítása szerint (amely az $(w(t)e^{rt})' = 0$ segédfüggvényen múlik) létezik olyan $C \in \mathbb{R}$ állandó, amelyre $w(t) = C e^{-rt}$ minden $t \in I$-re. Visszahelyettesítve:
$$\frac{1}{y(t)} = z(t) = \frac{1}{K} + C e^{-rt} = \frac{1 + K C e^{-rt}}{K}.$$
Az $A = K C$ jelöléssel (mivel $y(t) \neq 0$, a számláló $1 + A e^{-rt}$ sem tűnhet el $I$-n):
$$y(t) = \frac{K}{1 + A e^{-rt}}.$$
(Megjegyzés: $A = 0$ éppen a $y(t) \equiv K$ konstans megoldást adja vissza.)

**2. Minden ilyen függvény valóban megoldás.** Ha $y(t) = \frac{K}{1 + A e^{-rt}}$ egy olyan $I$ intervallumon, ahol $1 + A e^{-rt} \neq 0$, akkor a hányadosszabállyal (és láncszabállyal):
$$y'(t) = \frac{K \cdot A r e^{-rt}}{(1 + A e^{-rt})^2} = r\cdot\frac{K}{1 + A e^{-rt}}\cdot\frac{A e^{-rt}}{1 + A e^{-rt}} = r\,y(t)\left(1 - \frac{1}{1 + A e^{-rt}}\right) = r\,y(t)\left(1 - \frac{y(t)}{K}\right).$$

**3. Kezdeti feltétel.** Ha $y(0) = y_0 \neq 0$, akkor $\frac{K}{1 + A} = y_0 \implies 1 + A = \frac{K}{y_0} \implies A = \frac{K - y_0}{y_0}$. $\blacksquare$

**A megoldásgörbék minőségi vizsgálata (a biológiailag releváns $y_0 > 0$ esetek):**

1. **$0 < y_0 < K$ (logisztikus növekedés, szigmoid görbe):** Ekkor $A = \frac{K - y_0}{y_0} > 0$, így $1 + A e^{-rt} > 1$ minden $t \in \mathbb{R}$-re. A megoldás a teljes $\mathbb{R}$-en értelmezett, $0 < y(t) < K$, szigorúan monoton növekedő ($y' > 0$), és
   $$\lim_{t \to -\infty} y(t) = 0, \qquad \lim_{t \to +\infty} y(t) = K.$$
   A második derivált a szorzat- és láncszabállyal:
   $$y''(t) = r\,y'(t)\left(1 - \frac{2y(t)}{K}\right) = r^2 y(t)\left(1 - \frac{y(t)}{K}\right)\left(1 - \frac{2y(t)}{K}\right).$$
   Mivel $0 < y < K$ mellett $y' > 0$, ezért $y'' > 0$ ha $y < \frac{K}{2}$ (a görbe **konvex**, gyorsulva nő), $y'' < 0$ ha $y > \frac{K}{2}$ (a görbe **konkáv**, lassulva közelít $K$-hoz), és **inflexiós pontja** pontosan ott van, ahol $y(t^*) = \frac{K}{2}$, azaz $A e^{-rt^*} = 1$:
   $$t^* = \frac{1}{r}\ln\frac{K - y_0}{y_0}.$$
   Ebben a pillanatban a növekedés sebessége maximális ($y'(t^*) = \frac{rK}{4}$).
2. **$y_0 > K$ (túlnépesedésből való csökkenés):** Ekkor $-1 < A < 0$, így $1 + A e^{-rt} > 0$ minden $t > t_0 = \frac{1}{r}\ln(-A) < 0$-ra. A $(t_0, +\infty)$ intervallumon $y(t) > K$, $y'(t) < 0$, $y''(t) > 0$ (szigorúan monoton csökkenő és konvex), és $\lim_{t \to +\infty} y(t) = K$.
3. **$y_0 < 0$:** Ekkor $A < -1$, és a megoldás a $(-\infty, t_0)$ intervallumon ($t_0 = \frac{1}{r}\ln(-A) > 0$) szigorúan csökkenve véges időben $-\infty$-be tart.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95]
  \draw[->] (-0.4, 0) -- (6.4, 0) node[right] {\footnotesize $t$};
  \draw[->] (0, -0.4) -- (0, 4.1) node[above] {\footnotesize $y(t)$};

  % Eltartóképesség y = K (= 3) és inflexiós szint y = K/2 (= 1.5)
  \draw[dashed, black!70] (0, 3) -- (6.1, 3);
  \node[left] at (0, 3) {\footnotesize $K$};
  \draw[dotted, black!55] (0, 1.5) -- (6.1, 1.5);
  \node[left] at (0, 1.5) {\footnotesize $\frac{K}{2}$};
  \node[below left] at (0, 0) {\footnotesize $0$};

  % Szigmoid görbe (0 < y0 < K/2): y(t) = 3 / (1 + 8*exp(-1.1*t))
  \draw[thick, black, domain=0:6, samples=60] plot (\x, {3 / (1 + 8 * exp(-1.1 * \x))});
  % Inflexiós pont: t* = ln(8)/1.1 ≈ 1.89
  \fill (1.89, 1.5) circle (1.8pt);
  \draw[dotted, black!55] (1.89, 0) -- (1.89, 1.5);
  \node[below] at (1.89, 0) {\footnotesize $t^*$};
  \node[right] at (2.05, 1.35) {\footnotesize inflexió};

  % Második növekvő görbe (K/2 < y0 < K): y(t) = 3 / (1 + 0.5*exp(-1.1*t))
  \draw[black!65, domain=0:6, samples=50] plot (\x, {3 / (1 + 0.5 * exp(-1.1 * \x))});

  % Csökkenő görbe (y0 > K): y(t) = 3 / (1 - 0.25*exp(-1.1*t))
  \draw[black!65, domain=0:6, samples=50] plot (\x, {3 / (1 - 0.25 * exp(-1.1 * \x))});
  \node[right] at (1.2, 3.65) {\footnotesize $y_0 > K$};
  \node[right] at (3.2, 2.52) {\footnotesize $0 < y_0 < K$};
\end{tikzpicture}
\end{adjustbox}
\end{center}

---

### 45. Iránymezők. Példa differenciálegyenletek: $y' = \frac{y}{x}$, $y' = \frac{x}{y}$ és $y' = -\frac{x}{y}$.

> **Algoritmikus példa:** [Differenciálegyenletek: iránymező](../../algorithms/differencialegyenletek-iranymezo.html)

#### Az iránymező fogalma

Tekintsünk egy elsőrendű, $y'$-re rendezett differenciálegyenletet:
$$y' = f(x, y),$$
ahol $f$ egy, a sík valamely $D \subset \mathbb{R}^2$ tartományán értelmezett kétváltozós függvény.

> **Definíció (iránymező és izoklina).** Az $y' = f(x, y)$ differenciálegyenlet **iránymezője** (vagy meredekségmezője) azt jelenti, hogy minden $(x, y) \in D$ ponthoz hozzárendeljük az $m = f(x, y)$ meredekségű irányt (a grafikus ábrázolásban a ponton átmenő, $f(x, y)$ meredekségű kis egyenesszakaszt).
>
> Egy $y : I \to \mathbb{R}$ differenciálható függvény pontosan akkor megoldása az egyenletnek, ha a grafikonja (**megoldásgörbe** vagy **integrálgörbe**) minden $(x, y(x))$ pontjában érinti az ottani iránymezőt (azaz érintőjének meredeksége éppen $f(x, y(x))$).
>
> A konstans $c \in \mathbb{R}$-hez tartozó $\{(x, y) \in D : f(x, y) = c\}$ halmazt **izoklinának** (azonos dőlésű görbének) nevezzük: az izoklina minden pontjában az iránymező szakaszai egymással párhuzamosak ($c$ meredekségűek).

Az iránymező akkor is láthatóvá teszi a megoldásgörbék alakját és viselkedését, ha az egyenletet elemi függvényekkel nem tudjuk zárt alakban megoldani. Most három klasszikus példaegyenletet oldunk meg — a 86. szakasz eszközeivel, integrálszámítás nélkül, közvetlen deriválási észrevételekkel —, és összevetjük az eredményeket az iránymezőkkel.

#### 1. példa: $y' = \frac{y}{x}$ ($x \neq 0$)

- **Iránymező és izoklinák:** Az $(x, y)$ pontban ($x \neq 0$) az előírt meredekség $m = \frac{y}{x}$, ami éppen az origót az $(x, y)$ ponttal összekötő egyenes meredeksége. Az iránymező minden kis szakasza tehát az **origó felé mutat** (radiális iránymező). Az izoklinák az $y = cx$ ($x \neq 0$) origón átmenő egyenesek.
- **Megoldás:** Legyen $I$ olyan nyílt intervallum, amely nem tartalmazza a $0$-t (vagyis $I \subset (0, +\infty)$ vagy $I \subset (-\infty, 0)$), és legyen $y : I \to \mathbb{R}$ megoldás. Tekintsük a $g(x) = \frac{y(x)}{x}$ segédfüggvényt! A hányadosszabály szerint:
  $$g'(x) = \frac{y'(x)\cdot x - y(x)}{x^2} = \frac{\frac{y(x)}{x}\cdot x - y(x)}{x^2} = 0 \qquad (x \in I).$$
  Mivel $g' \equiv 0$ az $I$ intervallumon (76. szakasz), ezért $g$ állandó: $\frac{y(x)}{x} = C$, azaz
  $$y(x) = C x \qquad (C \in \mathbb{R}).$$
  Megfordítva, minden $y(x) = Cx$ megoldás, hiszen $y'(x) = C = \frac{Cx}{x} = \frac{y(x)}{x}$.
- **Geometriai kép és megjegyzés:** A megoldásgörbék az origón átmenő egyenesek (az $x > 0$ és $x < 0$ félsíkon külön-külön választott $C_1, C_2 \in \mathbb{R}$ meredekséggel, hiszen az egyenlet $x = 0$-ban nincs értelmezve; az egész $\mathbb{R}$-en differenciálható megoldásoknál $y'(0)$ létezése miatt $C_1 = C_2$ szükséges).

#### 2. példa: $y' = \frac{x}{y}$ ($y \neq 0$)

- **Iránymező és izoklinák:** Az $(x, y)$ pontban ($y \neq 0$) a meredekség $m = \frac{x}{y}$ (az előző egyenlet meredekségének reciproka). Az $x = 0$ egyenesen ($y \neq 0$) a szakaszok vízszintesek ($m = 0$), az $y = x$ egyenesen $45^\circ$-osak ($m = 1$), az $y = -x$ egyenesen $-45^\circ$-osak ($m = -1$), míg az $x$-tengelyhez ($y \to 0$, $x \neq 0$) közeledve a szakaszok függőlegessé válnak.
- **Megoldás:** Legyen $y : I \to \mathbb{R}$ megoldás egy $I$ intervallumon, ahol $y(x) \neq 0$ minden $x \in I$-re. Az egyenletet $2y(x)$-szel szorozva $2y(x)y'(x) = 2x$, vagyis a láncszabály szerint
  $$\big(y(x)^2 - x^2\big)' = 2y(x)y'(x) - 2x = 0 \qquad (x \in I).$$
  Így van olyan $C \in \mathbb{R}$ állandó, amelyre $y(x)^2 - x^2 = C$, azaz $y(x)^2 = x^2 + C$. Mivel $y$ folytonos és nem tűnik el az $I$ intervallumon, a Bolzano–Darboux-tétel szerint $y$ előjele állandó $I$-n, tehát minden megoldás
  $$y(x) = \sqrt{x^2 + C} \qquad \text{vagy} \qquad y(x) = -\sqrt{x^2 + C}$$
  alakú (ahol $x^2 + C > 0$). Ellenőrzés: $\left(\pm\sqrt{x^2 + C}\right)' = \pm\frac{x}{\sqrt{x^2 + C}} = \frac{x}{y(x)}$. $\checkmark$
- **Geometriai kép:**
  - $C = 0$ esetén az $y = \pm x$ egyenesek (az $x > 0$ és $x < 0$ félsíkon);
  - $C > 0$ esetén az $y^2 - x^2 = C$ egyenlő szárú hiperbolák felső és alsó ágai ($x \in \mathbb{R}$);
  - $C < 0$ esetén az $x^2 - y^2 = -C$ hiperbolák jobb és bal ágának felső, illetve alsó felei ($|x| > \sqrt{-C}$).

#### 3. példa: $y' = -\frac{x}{y}$ ($y \neq 0$)

- **Iránymező és ortogonalitás:** Az $(x, y)$ pontban ($y \neq 0$) a meredekség $m = -\frac{x}{y}$, ami pontosan **merőleges** az 1. példa $\frac{y}{x}$ meredekségű sugárirányára, hiszen $\frac{y}{x}\cdot\left(-\frac{x}{y}\right) = -1$! Minden kis szakasz tehát az origó középpontú, $(x, y)$-on átmenő kör érintőjének irányába áll.
- **Megoldás:** Legyen $y : I \to \mathbb{R}$ megoldás egy $I$ intervallumon, ahol $y(x) \neq 0$. A $2y(x)$-szel való szorzás után $2y(x)y'(x) = -2x$, azaz a láncszabály szerint
  $$\big(x^2 + y(x)^2\big)' = 2x + 2y(x)y'(x) = 0 \qquad (x \in I).$$
  Így $x^2 + y(x)^2$ állandó az $I$-n. Mivel $y(x) \neq 0$, ez az állandó szigorúan pozitív, jelöljük $R^2$-tel ($R > 0$). A folytonosság és $y \neq 0$ miatt az előjel ismét állandó $I$-n, tehát minden megoldás
  $$y(x) = \sqrt{R^2 - x^2} \qquad \text{vagy} \qquad y(x) = -\sqrt{R^2 - x^2} \qquad \big(I \subset (-R, R)\big).$$
  Ellenőrzés: $\left(\pm\sqrt{R^2 - x^2}\right)' = \pm\frac{-x}{\sqrt{R^2 - x^2}} = -\frac{x}{y(x)}$. $\checkmark$
- **Geometriai kép:** Az origó középpontú, $R > 0$ sugarú körök felső és alsó nyílt félkörei. (A $x = \pm R$ pontokban $y = 0$, és az érintő függőleges, így ott a függvény nem differenciálható.) A körök minden metszéspontjukban merőlegesen metszik az 1. példa $y = Cx$ egyeneseit: az $y' = -\frac{x}{y}$ és az $y' = \frac{y}{x}$ egyenletek megoldáscsaládjai egymás **ortogonális trajektóriái**.

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.82]
  % --- 1. y' = y/x ---
  \begin{scope}[xshift=0cm]
    \draw[->] (-2.1, 0) -- (2.1, 0) node[right] {\footnotesize $x$};
    \draw[->] (0, -2.1) -- (0, 2.1) node[above] {\footnotesize $y$};
    % Megoldásgörbék: y = Cx
    \draw[thick, black!80] (-1.8, -1.8) -- (-0.08, -0.08);
    \draw[thick, black!80] (0.08, 0.08) -- (1.8, 1.8);
    \draw[thick, black!80] (-1.8, 1.8) -- (-0.08, 0.08);
    \draw[thick, black!80] (0.08, -0.08) -- (1.8, -1.8);
    \draw[thick, black!55] (-1.8, -0.72) -- (-0.1, -0.04);
    \draw[thick, black!55] (0.1, 0.04) -- (1.8, 0.72);
    \draw[thick, black!55] (-1.8, 0.72) -- (-0.1, 0.04);
    \draw[thick, black!55] (0.1, -0.04) -- (1.8, -0.72);
    \draw[thick, black!55] (-0.8, -1.8) -- (-0.04, -0.09);
    \draw[thick, black!55] (0.04, 0.09) -- (0.8, 1.8);
    \draw[thick, black!55] (-0.8, 1.8) -- (-0.04, 0.09);
    \draw[thick, black!55] (0.04, -0.09) -- (0.8, -1.8);
    \draw[fill=white] (0,0) circle (2pt);
    \node at (0, -2.55) {\footnotesize $y' = \frac{y}{x} \implies y = Cx$};
  \end{scope}

  % --- 2. y' = x/y ---
  \begin{scope}[xshift=5.5cm]
    \draw[->] (-2.1, 0) -- (2.1, 0) node[right] {\footnotesize $x$};
    \draw[->] (0, -2.1) -- (0, 2.1) node[above] {\footnotesize $y$};
    % Aszimptoták y = +-x
    \draw[dashed, black!60] (-1.8, -1.8) -- (1.8, 1.8);
    \draw[dashed, black!60] (-1.8, 1.8) -- (1.8, -1.8);
    % Hiperbolák y^2 - x^2 = C (C = 0.5, 1.5)
    \draw[thick, black!80, domain=-1.6:1.6, samples=40] plot (\x, {sqrt(\x*\x + 0.5)});
    \draw[thick, black!80, domain=-1.6:1.6, samples=40] plot (\x, {-sqrt(\x*\x + 0.5)});
    \draw[thick, black!55, domain=-1.3:1.3, samples=40] plot (\x, {sqrt(\x*\x + 1.5)});
    \draw[thick, black!55, domain=-1.3:1.3, samples=40] plot (\x, {-sqrt(\x*\x + 1.5)});
    % Hiperbolák x^2 - y^2 = 0.5 (jobb és bal ág, y != 0)
    \draw[thick, black!80, domain=0.73:1.8, samples=30] plot (\x, {sqrt(\x*\x - 0.5)});
    \draw[thick, black!80, domain=0.73:1.8, samples=30] plot (\x, {-sqrt(\x*\x - 0.5)});
    \draw[thick, black!80, domain=-1.8:-0.73, samples=30] plot (\x, {sqrt(\x*\x - 0.5)});
    \draw[thick, black!80, domain=-1.8:-0.73, samples=30] plot (\x, {-sqrt(\x*\x - 0.5)});
    \node at (0, -2.55) {\footnotesize $y' = \frac{x}{y} \implies y^2 - x^2 = C$};
  \end{scope}

  % --- 3. y' = -x/y ---
  \begin{scope}[xshift=11.0cm]
    \draw[->] (-2.1, 0) -- (2.1, 0) node[right] {\footnotesize $x$};
    \draw[->] (0, -2.1) -- (0, 2.1) node[above] {\footnotesize $y$};
    % Koncentrikus körök x^2 + y^2 = R^2
    \draw[thick, black!55] (0, 0) circle (0.65);
    \draw[thick, black!80] (0, 0) circle (1.2);
    \draw[thick, black!80] (0, 0) circle (1.75);
    % y = 0 pontok kizárva (kis nyitott körök)
    \foreach \r in {0.65, 1.2, 1.75} {
      \draw[fill=white] (\r, 0) circle (1.8pt);
      \draw[fill=white] (-\r, 0) circle (1.8pt);
    }
    \node at (0, -2.55) {\footnotesize $y' = -\frac{x}{y} \implies x^2 + y^2 = R^2$};
  \end{scope}
\end{tikzpicture}
\end{adjustbox}
\end{center}

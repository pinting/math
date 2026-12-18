# 2026 - normál - ZH 2 pótZH megoldások

Alapfogalmak és tételek a feladatsorhoz:

- **Konvex poliéderek és kettős leszámlálás:** egy konvex poliéder minden éle pontosan két különböző lap határán fekszik, ezért az $(\text{él}, \text{lap})$ illeszkedések száma $\sum_f o(f) = 2e$ (a duális gráf kézfogási lemmája), ahonnan a páratlan oldalú lapok száma páros.
- **Gráfparaméterek és Gallai-tételek:** minden $n$ csúcsú gráfra $\alpha(G) + \tau(G) = n$, izolált csúcsok nélkül $\nu(G) + \varrho(G) = n$, továbbá $\omega(G) \le \chi(G)$.
- **Csúcsszínezés és komplementer élek:** egy $K_n - F$ gráf $k$-színezésében az azonos színű csúcspároknak mind az elhagyott $F$ élhalmazban kell lenniük, így $\sum_{i=1}^k \binom{s_i}{2} \le |F|$.
- **Euler-körséta:** egy élmentes csúcsoktól eltekintve összefüggő gráfban pontosan akkor van zárt Euler-séta, ha minden csúcs foka páros.
- **Dirac-tétel és Hamilton-út:** ha egy $N \ge 3$ csúcsú egyszerű gráfban minden csúcs foka legalább $N/2$, akkor van benne Hamilton-kör; egy univerzális csúcs hozzáadásával ez Hamilton-út létezésére alkalmazható.
- **Minimális feszítőfa és Cayley-tétel:** egy $k$ csúcsú teljes gráf feszítőfáinak száma $k^{k-2}$; a Kruskal-algoritmus elve szerint a minimális feszítőfák minden súlyszinten maximálisan sok legolcsóbb élet tartalmaznak körmentesen.
- **Síkgráfok, Euler-formula és Kuratowski-tétel:** minden $n \ge 3$ csúcsú egyszerű síkgráfra $e \le 3n - 6$ (így létezik legfeljebb $5$-ödfokú csúcs), és egyetlen síkgráf sem tartalmazza sem a $K_5$, sem a $K_{3,3}$ gráfot.

---

## 1. feladat

Egy konvex poliéder minden lapja háromszög, négyszög vagy hatszög. Bizonyítsuk be, hogy a poliédernek páros sok olyan éle van, amely pontosan egy háromszöglaphoz tartozik.

**Megoldás.**

Jelölje $f_3$, $f_4$, illetve $f_6$ a poliéder háromszög-, négyszög-, illetve hatszöglapjainak számát, $e$ pedig az összes él számát.

### 1. A háromszöglapok száma páros

Számoljuk össze kétféleképpen a poliéder $(\text{él}, \text{lap})$ illeszkedéseit (azokat a párokat, amelyekben az él határolja a lapot):

- **Laponként számolva:** minden háromszöglaphoz $3$, minden négyszöglaphoz $4$, minden hatszöglaphoz $6$ él tartozik, így az illeszkedések száma $3f_3 + 4f_4 + 6f_6$.
- **Élenként számolva:** egy konvex poliéderben minden él pontosan két (egymástól különböző) lap közös határéle, így az illeszkedések száma $2e$.

A kettőt egyenlővé téve:
$$3f_3 + 4f_4 + 6f_6 = 2e.$$
Rendezzük át $3f_3$-ra:
$$3f_3 = 2e - 4f_4 - 6f_6 = 2(e - 2f_4 - 3f_6).$$
A jobb oldal páros, ezért $3f_3$ is páros; mivel $3$ páratlan, ebből következik, hogy **$f_3$ páros**.

### 2. A pontosan egy háromszöglaphoz tartozó élek száma páros

Minden él pontosan két laphoz tartozik, így a háromszöglapok szempontjából az élek három típusba sorolhatók:

- $e_2$ darab él két háromszöglap közös éle,
- $e_1$ darab él **pontosan egy** háromszöglaphoz tartozik (a másik oldalon négyszög vagy hatszög van),
- $e_0$ darab él egyetlen háromszöglaphoz sem tartozik.

Most számoljuk össze kétféleképpen csak az $(\text{él}, \text{háromszöglap})$ illeszkedéseket:

- **Háromszöglaponként számolva:** mind a $f_3$ darab háromszöglapnak $3$ határéle van, így az illeszkedések száma $3f_3$.
- **Élenként számolva:** az $e_2$ típusú élek $2$, az $e_1$ típusú élek $1$, az $e_0$ típusú élek $0$ háromszöglaphoz tartoznak, tehát az illeszkedések száma $2e_2 + e_1$.

Innen:
$$2e_2 + e_1 = 3f_3 \implies e_1 = 3f_3 - 2e_2.$$
Mivel az 1. lépésben igazoltuk, hogy $f_3$ páros, a $3f_3$ és a $2e_2$ is páros szám, így a különbségük, $e_1$ is **páros**. Tehát a poliédernek valóban páros sok olyan éle van, amely pontosan egy háromszöglaphoz tartozik. $\blacksquare$

::: elmelet
**Elméleti háttér — vágás paritása a duális gráfban.** Tekintsük a poliéder $G^*$ duális gráfját (amelynek csúcsai a lapok, élei a közös élen érintkező lappárok). A $G^*$ gráfban a csúcsok foka $3$, $4$ vagy $6$, így a páratlan fokú csúcsok éppen a háromszöglapok $T$ halmazát alkotják — a kézfogási lemma miatt $|T| = f_3$ páros. A pontosan egy háromszöglaphoz tartozó élek $G^*$-ban pontosan a $T$ és $V(G^*) \setminus T$ közötti vágás élei. Egy csúcshalmazon belüli fokszámösszeg és a belőle kilépő élek száma mindig azonos paritású ($\sum_{u \in T} \deg_{G^*}(u) = 2|E(G^*[T])| + |\delta(T)|$), itt pedig $\sum_{u \in T} \deg_{G^*}(u) = 3|T|$ páros, ezért $|\delta(T)| = e_1$ is páros.
:::

---

## 2. feladat

A $G$ gráfot három diszjunkt, egyenként $5$ csúcsú körből kapjuk úgy, hogy felveszünk egy új $v$ csúcsot, és összekötjük mind a $15$ eredeti csúccsal. Határozzuk meg az $\alpha(G)$, $\nu(G)$, $\tau(G)$, $\varrho(G)$, $\omega(G)$ és $\chi(G)$ értékét.

**Megoldás.**

**A hat gráfparaméter értéke:**
$$\alpha(G) = 6, \qquad \nu(G) = 7, \qquad \tau(G) = 10, \qquad \varrho(G) = 9, \qquad \omega(G) = 3, \qquad \chi(G) = 4.$$

Jelöljük a három diszjunkt $5$-csúcsú kört $C^{(1)}, C^{(2)}, C^{(3)}$-mal, csúcsaikat pedig rendre ciklikus sorrendben $a_1, \dots, a_5$, $b_1, \dots, b_5$, illetve $c_1, \dots, c_5$-tel. A gráf csúcsszáma $n = 3 \cdot 5 + 1 = 16$, és nincs izolált csúcsa (a körök csúcsai $3$-adfokúak, míg $\deg(v) = 15$), így mindkét Gallai-tétel alkalmazható.

### 1. Független csúcsok maximális száma: $\alpha(G) = 6$

Legyen $I \subseteq V(G)$ egy tetszőleges független csúcshalmaz. Két eset van:

- Ha $v \in I$, akkor mivel $v$ mind a $15$ másik csúccsal össze van kötve, más csúcs nem kerülhet $I$-be, így $|I| = 1$.
- Ha $v \notin I$, akkor $I$ három diszjunkt részre bomlik: $I_j = I \cap V(C^{(j)})$ ($j = 1, 2, 3$). Egy $5$-csúcsú körben nem választható $3$ független csúcs (ha $3$ csúcsot választunk egy $5$-ös körből, a skatulyaelv szerint biztosan lesz két szomszédos), tehát $\alpha(C_5) = 2$, azaz $|I_j| \le 2$ minden $j$-re. Így
  $$|I| = |I_1| + |I_2| + |I_3| \le 2 + 2 + 2 = 6.$$

Ez a $6$ el is érhető: például $I = \{a_1, a_3, b_1, b_3, c_1, c_3\}$ egy $6$ elemű független csúcshalmaz (a különböző körök között nincsenek élek, körön belül pedig az $1$-es és $3$-as csúcs nem szomszédos). Tehát **$\alpha(G) = 6$**.

### 2. Lefogó csúcsok minimális száma: $\tau(G) = 10$

Az első **Gallai-tétel** szerint minden $n$ csúcsú gráfban $\alpha(G) + \tau(G) = n$, így
$$\tau(G) = 16 - \alpha(G) = 16 - 6 = 10.$$
*(Konkrét $10$-elemű lefogó csúcshalmaz: $V(G) \setminus I = \{v, a_2, a_4, a_5, b_2, b_4, b_5, c_2, c_4, c_5\}$.)*

### 3. Független élek maximális száma: $\nu(G) = 7$

Legyen $M \subseteq E(G)$ egy tetszőleges párosítás (független élhalmaz). Bontsuk fel $G$ éleit négy diszjunkt halmazra: a három kör éleire ($E(C^{(1)}), E(C^{(2)}), E(C^{(3)})$) és a $v$-re illeszkedő élekre ($E_v$).

- Egy $C^{(j)}$ körnek $5$ csúcsa van, és minden $M \cap E(C^{(j)})$-beli él $2$ különböző csúcsot használ fel belőle, ezért $|M \cap E(C^{(j)})| \le \lfloor 5/2 \rfloor = 2$ minden $j \in \{1, 2, 3\}$-ra.
- A $v$ csúcsra legfeljebb egy párosításbeli él illeszkedhet, így $|M \cap E_v| \le 1$.

Összeadva:
$$|M| = |M \cap E(C^{(1)})| + |M \cap E(C^{(2)})| + |M \cap E(C^{(3)})| + |M \cap E_v| \le 2 + 2 + 2 + 1 = 7.$$
*(Megjegyzés: ugyanez a felső korlát azonnal adódik a Tutte–Berge-formulából is: $S = \{v\}$ törlésével $3$ páratlan komponens keletkezik, így minden párosítás legalább $3 - 1 = 2$ csúcsot párosítatlanul hagy, tehát $\nu(G) \le \frac{16 - 2}{2} = 7$.)*

A $7$ el is érhető, például az
$$M = \{v a_1,\; a_2 a_3,\; a_4 a_5,\; b_1 b_2,\; b_3 b_4,\; c_1 c_2,\; c_3 c_4\}$$
párosítással (a $b_5$ és $c_5$ csúcs marad kimaradva). Tehát **$\nu(G) = 7$**.

### 4. Lefedő élek minimális száma: $\varrho(G) = 9$

Mivel $G$-ben nincs izolált csúcs, a második **Gallai-tétel** szerint $\nu(G) + \varrho(G) = n$, ahonnan
$$\varrho(G) = 16 - \nu(G) = 16 - 7 = 9.$$
*(Konkrét $9$-elemű éllefedés: a fenti $7$-elemű $M$ párosításhoz hozzávesszük a $v b_5$ és $v c_5$ éleket.)*

### 5. Legnagyobb klikk mérete: $\omega(G) = 3$

A $G - v$ gráf három diszjunkt $C_5$-ből áll, amely nem tartalmaz háromszöget ($K_3$-at), így $\omega(G - v) = 2$. Mivel $v$ az összes többi csúccsal össze van kötve, $G$ legnagyobb klikkjei éppen a $G - v$-beli legnagyobb klikkek $v$-vel kiegészítve:
$$\omega(G) = \omega(G - v) + 1 = 2 + 1 = 3.$$
Példa $3$-klikkre: $\{v, a_1, a_2\}$.

### 6. Kromatikus szám: $\chi(G) = 4$

A $G - v$ gráf tartalmaz páratlan kört ($C_5$), ezért nem páros, tehát $\chi(G - v) \ge 3$. Mivel $v$ minden $G - v$-beli csúcsnak szomszédja, a $v$-hez rendelt szín nem szerepelhet a $G - v$ részgráf egyetlen csúcsán sem, ezért
$$\chi(G) \ge \chi(G - v) + 1 \ge 3 + 1 = 4.$$
Másrészt $4$ szín elegendő is: adjuk $v$-nek a $4$-es színt, és mindhárom $5$-csúcsú kört színezzük ki sorban az $(1, 2, 1, 2, 3)$ színekkel (a körön szomszédos csúcsok különböző színűek, különböző körök között pedig nincs él). Tehát **$\chi(G) = 4$**. $\blacksquare$

::: elmelet
**Elméleti háttér — univerzális csúcs (kúpgráf) hatása a gráfparaméterekre.** Ha egy $H$ gráfhoz felveszünk egy univerzális $v$ csúcsot (jelölése $H + K_1$, itt $H = 3 C_5$), akkor mindig teljesül:
$$\alpha(H + K_1) = \max\bigl(1,\, \alpha(H)\bigr), \qquad \omega(H + K_1) = \omega(H) + 1, \qquad \chi(H + K_1) = \chi(H) + 1.$$
Érdekes mellékmegfigyelés, hogy $G$-ben $\omega(G) = 3 < 4 = \chi(G)$ (mert már $C_5$-ben is $\omega(C_5) = 2 < 3 = \chi(C_5)$), illetve hogy bár $G$ páros csúcsszámú ($16$), mégsem létezik benne teljes párosítás, mert a $v$ csúcs elhagyása $3$ páratlan komponenst hagy hátra (Tutte-feltétel megsértése).
:::

---

## 3. feladat

A $K_7$ teljes gráfból törlünk pontosan négy élt.

a) Mennyi lehet a kapott gráf kromatikus számának legkisebb értéke?

b) Mennyi lehet a kapott gráf kromatikus számának legnagyobb értéke?

Mindkét esetben indokoljunk és adjunk példát négy olyan élre, amelyek törlésével a megfelelő szélsőérték elérhető.

**Megoldás.**

**a) A kromatikus szám legkisebb lehetséges értéke $4$.**  
**b) A kromatikus szám legnagyobb lehetséges értéke $6$.**

Jelölje $V = \{1, 2, 3, 4, 5, 6, 7\}$ a $K_7$ csúcshalmazát, $F \subseteq E(K_7)$ a törölt $4$ él halmazát ($|F| = 4$), és $G = K_7 - F$ a kapott gráfot.

Figyeljük meg a kulcsösszefüggést: ha $G$-nek van egy jó $k$-színezése, amelynek színosztályai $V_1, V_2, \dots, V_k$ ($|V_i| = s_i \ge 1$, $\sum_{i=1}^k s_i = 7$), akkor két azonos színű csúcs között nem futhat él $G$-ben — vagyis az őket összekötő élnek **szükségképpen szerepelnie kell a törölt $F$ élhalmazban**. Mivel a különböző színosztályokon belüli csúcspárok diszjunktak:
$$\sum_{i=1}^{k} \binom{s_i}{2} \le |F| = 4.$$

### a) A legkisebb érték meghatározása ($\min \chi(G) = 4$)

1. **Alsó korlát ($\chi(G) \ge 4$):**
   Tegyük fel indirekt, hogy $\chi(G) \le 3$, vagyis $G$ kiszínezhető $3$ színnel (esetleg üres színosztályokat is megengedve: $s_1 + s_2 + s_3 = 7$, $s_i \ge 0$). Nézzük meg $\binom{s_1}{2} + \binom{s_2}{2} + \binom{s_3}{2}$ legkisebb lehetséges értékét: ha két osztály mérete legalább $2$-vel eltér ($s_i \ge s_j + 2$), akkor az egyiket $1$-gyel csökkentve, a másikat $1$-gyel növelve az összeg szigorúan csökken, hiszen
   $$\binom{s_i - 1}{2} + \binom{s_j + 1}{2} - \binom{s_i}{2} - \binom{s_j}{2} = -(s_i - 1) + s_j = s_j - s_i + 1 \le -1 < 0.$$
   A minimum tehát a lehető legkiegyenlítettebb $(3, 2, 2)$ felosztásnál áll elő, ahol:
   $$\binom{3}{2} + \binom{2}{2} + \binom{2}{2} = 3 + 1 + 1 = 5 > 4 = |F|.$$
   *(Közvetlen esetszétválasztással is: a $7$ legfeljebb $3$ nemnegatív részre bontásai közül a $(3,2,2)$ esetén $5$, a $(3,3,1)$ esetén $6$, a $(4,2,1)$ esetén $7$, a $(4,3,0)$ esetén $9$, az $(5,1,1)$ esetén $10$ stb. törölt élre volna szükség.)*
   Mivel csak $4$ élet töröltünk, $G$ nem színezhető $3$ színnel, tehát **$\chi(G) \ge 4$**.

   *(Alternatív indoklás Turán tételével: ha $\chi(G) \le 3$, akkor $G$ egy $3$-részes gráf részgráfja, amelynek legfeljebb annyi éle lehet, mint a $T(7, 3) = K_{3,2,2}$ Turán-gráfnak: $3\cdot 2 + 3\cdot 2 + 2\cdot 2 = 16$. A mi $G$ gráfunknak viszont $\binom{7}{2} - 4 = 21 - 4 = 17 > 16$ éle van, ellentmondás.)*

2. **Konstrukció ($\chi(G) = 4$):**
   Töröljük a következő négy élet (egy háromszög éleit és egy tőle diszjunkt élet):
   $$F = \{12,\; 23,\; 13,\; 45\}.$$
   Ekkor az $1, 2, 3$ csúcsok páronként nem szomszédosak (kaphatják az $1$-es színt), a $4, 5$ csúcsok nem szomszédosak (kaphatják a $2$-es színt), a $6$-os csúcs kapja a $3$-as, a $7$-es pedig a $4$-es színt:
   $$V_1 = \{1, 2, 3\}, \qquad V_2 = \{4, 5\}, \qquad V_3 = \{6\}, \qquad V_4 = \{7\}.$$
   Ez szabályos $4$-színezése $G$-nek, így $\chi(G) \le 4$. Az alsó korláttal együtt **$\chi(G) = 4$** (ráadásul $\{1, 4, 6, 7\}$ egy $K_4$-et alkot $G$-ben).

   *(Megjegyzés: más $4$-élű törlés is jó, például egy $3$-elemű párosítás és egy tetszőleges negyedik él, $F = \{12, 34, 56, 17\}$, amelynél $\{1,2\}, \{3,4\}, \{5,6\}, \{7\}$ ad $4$-színezést.)*

### b) A legnagyobb érték meghatározása ($\max \chi(G) = 6$)

1. **Felső korlát ($\chi(G) \le 6$):**
   Mivel $F \neq \emptyset$, van legalább egy törölt $uv \in F$ él. Ekkor $u$ és $v$ nem szomszédosak $G$-ben, tehát kaphatják ugyanazt a színt, a fennmaradó $5$ csúcsnak pedig adhatunk $5$ különböző új színt. Ez mindig szabályos $6$-színezés, vagyis **$\chi(G) \le 6$** (a $\chi(G) = 7$ érték $7$ csúcson csak a teljes $K_7$ gráfnál lehetséges).

2. **Konstrukció ($\chi(G) = 6$):**
   Töröljünk négy olyan élet, amelyek mind ugyanarra a csúcsra — mondjuk a $7$-es csúcsra — illeszkednek (egy $K_{1,4}$ csillagot):
   $$F = \{17,\; 27,\; 37,\; 47\}.$$
   Ekkor az $\{1, 2, 3, 4, 5, 6\}$ csúcsok között egyetlen élet sem töröltünk, így ezek egy $K_6$ klikket alkotnak $G$-ben. Következésképpen
   $$\chi(G) \ge \omega(G) \ge 6.$$
   A felső korláttal együtt **$\chi(G) = 6$**. $\blacksquare$

::: elmelet
**Elméleti háttér — a $K_7 - F$ gráfok kromatikus számának teljes jellemzése.** Ha $|F| = 4$, akkor $\chi(K_7 - F) \in \{4, 5, 6\}$. Érdemes megfigyelni, mikor lesz $\chi(G) = 6$: pontosan akkor, ha nem lehet két független színpárt vagy egy $3$-as független halmazt képezni — azaz a törölt $F$ gráfban nincs sem két csúcsdiszjunkt él ($\nu(F) = 1$), sem háromszög ($K_3$). Egy $4$-élű egyszerű gráfban ez pontosan akkor teljesül, ha $F \cong K_{1,4}$ (csillag)!
:::

---

## 4. feladat

Legyen $n \ge 3$ egész szám. Az $1, 2, \dots, n$ számok közül minden lehetséges módon kiválasztunk két különbözőt, és készítünk egy dominót, amelynek két felére a kiválasztott számokat írjuk. Így összesen $\binom{n}{2}$ dominót kapunk.

A dominókat úgy szeretnénk körbe rendezni, hogy az egymáshoz érő feleiken azonos számok szerepeljenek. A dominók tetszőlegesen megfordíthatók.

a) Mely $n$ értékek esetén lehetséges ez az összes dominó felhasználásával?

b) Amennyiben valamely $n$-re ez nem lehetséges, legkevesebb hány dominót kell elhagynunk ahhoz, hogy a megmaradt dominókat a kívánt módon körbe tudjuk rendezni?

**Megoldás.**

**a) Pontosan akkor lehetséges, ha $n \ge 3$ páratlan.**  
**b) Páros $n \ge 4$ esetén legkevesebb $\dfrac{n}{2}$ dominót kell elhagynunk.**

Modellezzük a dominókészletet a $K_n$ teljes gráffal! A gráf csúcsai az $1, 2, \dots, n$ számok, az élei pedig a $\binom{n}{2}$ darab dominónak felelnek meg (az $\{i, j\}$ dominó az $ij$ él). A dominók körbe rendezése — úgy, hogy az egymáshoz érő feleken azonos számok álljanak, és minden felhasznált dominó pontosan egyszer szerepeljen — pontosan annak felel meg, hogy a felhasznált élek $H \subseteq E(K_n)$ részgráfjában létezik **zárt Euler-séta** (Euler-körséta), amely $H$ minden élén pontosan egyszer halad át.

Euler tétele szerint egy legalább egy élt tartalmazó $H$ gráfban pontosan akkor van zárt Euler-séta, ha:

1. minden csúcs foka **páros** $H$-ban, és
2. $H$ (az esetleges $0$-adfokú, izolált csúcsait elhagyva) **összefüggő**.

### a) Az összes dominó felhasználása ($H = K_n$)

A $K_n$ teljes gráf összefüggő, és minden csúcsának foka $n - 1$. Euler tétele alapján $K_n$-ben pontosan akkor létezik zárt Euler-séta, ha minden csúcs foka páros, vagyis:
$$2 \mid (n - 1) \iff n \text{ páratlan}.$$
Tehát $n \ge 3$ esetén a körbe rendezés az összes dominóval pontosan a **páratlan $n = 3, 5, 7, \dots$** értékekre lehetséges.

### b) Minimális elhagyandó dominószám páros $n \ge 4$ esetén

Legyen $n \ge 4$ páros, és jelölje $F \subseteq E(K_n)$ az elhagyott dominók (élek) halmazát, $H = K_n - F$ pedig a megmaradt élek gráfját.

1. **Alsó korlát ($|F| \ge n/2$):**
   A $K_n$ teljes gráfban **mind az $n$ csúcs** foka páratlan ($n - 1$). Ahhoz, hogy $H = K_n - F$ minden csúcsának foka páros legyen (beleértve azt az esetet is, ha egy csúcs izolálttá válik, hiszen a $0$ is páros), minden $v \in V$ csúcsnál a belőle elhagyott élek száma,
   $$\deg_F(v) = (n - 1) - \deg_H(v),$$
   szükségképpen **páratlan**, így különösen $\deg_F(v) \ge 1$ minden $v \in V$-re!
   Az $F$ részgráfra felírva a kézfogási lemmát:
   $$2|F| = \sum_{v \in V} \deg_F(v) \ge \sum_{v \in V} 1 = n \implies |F| \ge \frac{n}{2}.$$
   Tehát legalább $\frac{n}{2}$ dominót biztosan el kell hagynunk.

2. **A korlát elérhetősége ($|F| = n/2$):**
   Mivel $n$ páros, hagyjunk el egy **teljes párosítást** $K_n$-ből, vagyis az alábbi $\frac{n}{2}$ darab, csúcsdiszjunkt dominót:
   $$F = \bigl\{\{1, 2\},\; \{3, 4\},\; \dots,\; \{n - 1, n\}\bigr\}.$$
   Ellenőrizzük, hogy $H = K_n - F$ teljesíti-e Euler tételének mindkét feltételét:

   - **Fokszámok paritása:** minden csúcsból pontosan $1$ élet töröltünk, így minden $v \in V$-re $\deg_H(v) = (n - 1) - 1 = n - 2$, ami **páros** (és $n \ge 4$ miatt $\ge 2$, tehát nincs izolált csúcs).
   - **Összefüggőség:** vegyünk két tetszőleges különböző $u, w \in V$ csúcsot!

     - Ha $uw \notin F$, akkor az $uw$ él szerepel $H$-ban, így $u$ és $w$ közvetlenül össze van kötve.
     - Ha $uw \in F$, akkor mivel $n \ge 4$, létezik legalább egy harmadik $z \in V \setminus \{u, w\}$ csúcs. Mivel $F$ párosítás (minden csúcsra pontosan egy $F$-beli él illeszkedik, és $u$-t meg $w$-t már az $uw$ él párosítja), sem az $uz$, sem a $wz$ él nem eleme $F$-nek. Így $u - z - w$ egy út $H$-ban!
     Tehát $H$ összefüggő!

   Euler tétele szerint $H = K_n - F$-ben létezik zárt Euler-séta, vagyis a megmaradt $\binom{n}{2} - \frac{n}{2}$ dominó valóban körbe rendezhető. *(Például $n = 4$-re az $\{1, 2\}$ és $\{3, 4\}$ dominók elhagyásával a megmaradt $4$ dominó egyetlen kört alkot: $(1, 3) - (3, 2) - (2, 4) - (4, 1)$.)*

Tehát páros $n \ge 4$ esetén legkevesebb **$\dfrac{n}{2}$** dominót kell elhagynunk. $\blacksquare$

::: elmelet
**Elméleti háttér — dominókör és a kínai postásprobléma ellentettje.** A klasszikus dominójátékban a dupla dominók ($\{i, i\}$ hurokélek) is szerepelnek, amelyek a fokszámokat $2$-vel növelik, így a paritást nem változtatják meg (egy hurokél bármelyik $i$-es találkozásnál tetszőlegesen beszúrható a körbe). Itt csak a különböző számokból álló dominókat vettük, ami pontosan a $K_n$ teljes gráfnak felel meg. Páros $n$-nél a $K_n - M$ gráf az úgynevezett **koktélparti-gráf** ($K_{2, 2, \dots, 2}$), amely $n \ge 4$ esetén mindig összefüggő és $(n - 2)$-reguláris, így Euler-gráf.
:::

---

## 5. feladat

a) Bizonyítsuk be, hogy bármely $2n + 1$ csúcsú egyszerű gráfban, melyben minden pont foka legalább $n$, van Hamilton-út!

b) Mutassunk példát minden pozitív egész $n$ esetén olyan $2n + 1$ csúcsú egyszerű gráfra, melyben minden pont foka legalább $n$ és nincs benne Hamilton-kör!

c) Igazoljuk, hogy minden reguláris, önkomplementer gráfban van Hamilton-út!

**Megoldás.**

### a) Hamilton-út létezése ($|V| = 2n + 1$, $\delta(G) \ge n$)

Legyen $G$ egy $2n + 1$ csúcsú egyszerű gráf, amelyben minden $v \in V(G)$ csúcsra $\deg_G(v) \ge n$.

- Ha $n = 0$, akkor $G$ egyetlen csúcsból áll ($K_1$), amelyben maga az egyetlen csúcs (nulla hosszúságú) Hamilton-út.
- Legyen most $n \ge 1$. Vegyünk fel egy új $w \notin V(G)$ csúcsot, és kössük össze $G$ mind a $2n + 1$ csúcsával! Jelölje $G'$ a kapott egyszerű gráfot. Ekkor:

  - $G'$ csúcsainak száma $N = (2n + 1) + 1 = 2n + 2 \ge 4 \ge 3$.
  - Minden $v \in V(G)$ eredeti csúcs foka eggyel nőtt:
    $$\deg_{G'}(v) = \deg_G(v) + 1 \ge n + 1 = \frac{2n + 2}{2} = \frac{N}{2}.$$
  - Az új $w$ csúcs foka:
    $$\deg_{G'}(w) = 2n + 1 \ge n + 1 = \frac{N}{2}.$$

Így $G'$ kielégíti **Dirac tételének** feltételeit (egyszerű, $N \ge 3$ csúcsú gráf, amelyben minden csúcs foka legalább $N/2$), ezért $G'$-ben létezik **Hamilton-kör**. Töröljük ebből a Hamilton-körből a $w$ csúcsot (és a rá illeszkedő két körélet): a megmaradó rész pontosan egy olyan út $G$-ben, amely $G$ mind a $2n + 1$ csúcsát pontosan egyszer tartalmazza — vagyis **Hamilton-út** $G$-ben! $\blacksquare$

### b) Példa Hamilton-kör nélküli gráfra minden $n \ge 1$-re

Legyen $G = K_{n, n+1}$, azaz az $n$ és $n + 1$ elemű osztályokkal rendelkező **teljes páros gráf** ($V(G) = A \cup B$, $|A| = n$, $|B| = n + 1$, és minden $A$-beli csúcs pontosan minden $B$-beli csúccsal van összekötve).

Ellenőrizzük a feltételeket minden $n \ge 1$ pozitív egészre:

1. **Csúcsszám:** $|V(G)| = n + (n + 1) = 2n + 1$, és $G$ egyszerű.
2. **Fokszámok:** az $A$ osztály minden csúcsának foka $n + 1 \ge n$, a $B$ osztály minden csúcsának foka $n \ge n$, tehát minden pont foka legalább $n$.
3. **Nincs benne Hamilton-kör:** $G$ páros gráf, így minden körében a csúcsok felváltva tartoznak $A$-ba és $B$-be, ezért $G$-ben minden kör **páros** hosszúságú. Egy Hamilton-kör hossza azonban $|V(G)| = 2n + 1$ (**páratlan**) lenne — ellentmondás! *(Más indoklás: az $n$ elemű $A$ halmaz törlésével $n + 1 > |A|$ komponensre — izolált csúcsra — esik szét a gráf, így a Hamilton-kör létezésének szükséges feltétele sérül.)*

*(Megjegyzés: egy másik jó példa minden $n \ge 1$-re két $K_{n+1}$ teljes gráf egyetlen közös csúcsban összeragasztva. Ennek is $2(n+1) - 1 = 2n + 1$ csúcsa van, a fokszámok $n$ és $2n$, de a közös csúcs elvágó csúcs, ezért nem lehet benne Hamilton-kör.)*

### c) Reguláris, önkomplementer gráfban van Hamilton-út

Legyen $G$ egy $N$ csúcsú, $d$-reguláris, **önkomplementer** egyszerű gráf ($G \cong \overline{G}$).

1. Mivel $G$ minden csúcsának foka $d$, a $\overline{G}$ komplementer gráfban minden csúcs foka $N - 1 - d$, azaz $\overline{G}$ egy $(N - 1 - d)$-reguláris gráf.
2. Mivel $G \cong \overline{G}$, az izomorf gráfok fokszámsorozata megegyezik, tehát:
   $$d = N - 1 - d \implies 2d = N - 1 \implies N = 2d + 1.$$
3. Eszerint $G$ egy $2d + 1$ csúcsú egyszerű gráf, amelyben minden csúcs foka pontosan $d$ (különösen legalább $d$). Az **a)** rész állítását $n = d$-re alkalmazva azonnal következik, hogy $G$-ben van **Hamilton-út**! $\blacksquare$

::: elmelet
**Elméleti háttér — Dirac-tétel élessége és önkomplementer gráfok.** Az **a)** és **b)** rész együtt megmutatja, hogy Dirac tételének $\delta(G) \ge |V(G)|/2$ korlátja éles: $2n + 1$ csúcson az $n + 1$ fokszámkorlát még garantálja a Hamilton-kört, de $n$ fokszámkorlát már csak Hamilton-utat biztosít. A **c)** részben szereplő önkomplementer gráfokra az élképletből ($2 \mid \binom{N}{2} = \frac{N(N-1)}{2}$) az is következik, hogy $N \equiv 0$ vagy $1 \pmod 4$; ha emellett $G$ reguláris is, akkor $N = 2d + 1$ páratlan, így szükségképpen $N = 4k + 1$ és $d = 2k$ (például $C_5$ vagy a Paley-gráfok). Megjegyezzük, hogy valójában *minden* önkomplementer gráfban (regularitás nélkül is!) van Hamilton-út — ez Clapham (1974) nehezebb tétele —, de a reguláris esetben az **a)** rész egyetlen csapással elintézi!
:::

---

## 6. feladat

Egy teljes gráf csúcsait az $1, 2, \dots, 3k$ számokkal jelöljük, ahol $k \ge 2$ egész szám. Egy él költsége $1$, ha a végpontjai $3$-mal osztva azonos maradékot adnak. A különböző maradékot adó csúcsokat összekötő élek költsége $2$, ha legalább az egyik végpontjuk az $1, 2, 3$ csúcsok valamelyike, egyébként $5$.

Határozzuk meg a gráf legolcsóbb feszítőfájának költségét, valamint azt, hogy hány különböző feszítőfa éri el ezt a minimális költséget!

**Megoldás.**

**A legolcsóbb feszítőfa költsége $3k + 1$, és ezt pontosan $3(2k - 1)^2 \cdot k^{3k - 6}$ különböző feszítőfa éri el.**

Osszuk fel a $3k$ csúcsot a $3$-as maradékosztályok szerint három diszjunkt, egyenként $k$ elemű halmazra:
$$\begin{aligned}
V_1 &= \{1, 4, 7, \dots, 3k - 2\} \quad (|V_1| = k,\; 1 \in V_1), \\
V_2 &= \{2, 5, 8, \dots, 3k - 1\} \quad (|V_2| = k,\; 2 \in V_2), \\
V_3 &= \{3, 6, 9, \dots, 3k\}     \quad (|V_3| = k,\; 3 \in V_3).
\end{aligned}$$

A teljes gráf éleinek költségei eszerint:

- **$1$ költségű élek:** pontosan a $V_1$-en, $V_2$-n, illetve $V_3$-on belüli élek (három diszjunkt $K_k$ teljes gráf).
- **$2$ költségű élek:** azok a különböző osztályok ($V_i$ és $V_j$, $i \neq j$) között futó élek, amelyek legalább egyik végpontja az $\{1, 2, 3\}$ halmazba esik.
- **$5$ költségű élek:** a többi különböző osztályok közötti él (amelyek egyik végpontja sem $1, 2$ vagy $3$).

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.92,
  pt/.style={circle, draw=black, fill=white, thick, minimum size=15pt, inner sep=0pt, font=\scriptsize},
  sp/.style={circle, draw=red!75!black, fill=red!10, very thick, minimum size=15pt, inner sep=0pt, font=\scriptsize},
  e1/.style={draw=blue!70!black, very thick},
  e2/.style={draw=red!75!black, thick},
  e5/.style={draw=black!25, thin, dashed}
]
  % Harom osztaly dobozai
  \draw[draw=black!50, rounded corners=8pt] (-4.2, -1.5) rectangle (-2.1, 1.5);
  \node at (-3.15, 1.85) {\footnotesize $V_1$ ($k$ csúcs)};

  \draw[draw=black!50, rounded corners=8pt] (-1.05, -1.5) rectangle (1.05, 1.5);
  \node at (0, 1.85) {\footnotesize $V_2$ ($k$ csúcs)};

  \draw[draw=black!50, rounded corners=8pt] (2.1, -1.5) rectangle (4.2, 1.5);
  \node at (3.15, 1.85) {\footnotesize $V_3$ ($k$ csúcs)};

  % Csucsok
  \node[sp] (v1) at (-3.15, 0.85) {$1$};
  \node[pt] (v4) at (-3.65, -0.45) {$4$};
  \node[pt] (v1k) at (-2.65, -0.95) {$\dots$};

  \node[sp] (v2) at (0, 0.85) {$2$};
  \node[pt] (v5) at (-0.5, -0.45) {$5$};
  \node[pt] (v2k) at (0.5, -0.95) {$\dots$};

  \node[sp] (v3) at (3.15, 0.85) {$3$};
  \node[pt] (v6) at (2.65, -0.45) {$6$};
  \node[pt] (v3k) at (3.65, -0.95) {$\dots$};

  % Suly 1 (osztalyon belul)
  \draw[e1] (v1) -- (v4) -- (v1k) -- (v1);
  \draw[e1] (v2) -- (v5) -- (v2k) -- (v2);
  \draw[e1] (v3) -- (v6) -- (v3k) -- (v3);

  % Suly 2 (1, 2, 3 kulonbozo osztalyok kozott)
  \draw[e2] (v1) -- (v2);
  \draw[e2] (v2) -- (v3);
  \draw[e2] (v1) to[bend left=24] (v3);
  \draw[e2] (v1) -- (v5);
  \draw[e2] (v2) -- (v4);
  \draw[e2] (v2) -- (v6);
  \draw[e2] (v3) -- (v5);

  % Suly 5 (pelda)
  \draw[e5] (v4) -- (v5);
  \draw[e5] (v5) -- (v6);

  \node[align=center] at (0, -2.2) {\footnotesize Kék: $1$ költségű élek ($V_i$-n belül); piros: $2$ költségű élek (minden $V_i$–$V_j$ pár között $2k - 1$ db); \\ \footnotesize szaggatott: $5$ költségű élek.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

### 1. A legolcsóbb feszítőfa költsége

A gráf csúcsszáma $3k$, ezért minden $T$ feszítőfának pontosan $3k - 1$ éle van.

- A $T$ feszítőfa körmentes, ezért az egyes $k$ elemű $V_i$ halmazokon belül legfeljebb $k - 1$ élet tartalmazhat ($i = 1, 2, 3$).
- Így $T$ összesen legfeljebb $3(k - 1) = 3k - 3$ darab $1$ költségű élet tartalmazhat.
- A fennmaradó $(3k - 1) - (3k - 3) = 2$ (vagy ennél is több) él különböző maradékosztályok között fut, így költségük legalább $2$.

Következésképpen minden $T$ feszítőfa összköltsége legalább:
$$c(T) \ge (3k - 3) \cdot 1 + 2 \cdot 2 = 3k + 1.$$

Ez a költség el is érhető: ha mindhárom $V_i$ osztályon választunk egy-egy $K_k$-beli feszítőfát (összesen $3k - 3$ darab $1$ költségű él), és ezeket összekötjük például az $12$ és $23$ (egyenként $2$ költségű) élekkel, akkor $3k - 1$ élű, összefüggő feszítő részgráfot, vagyis feszítőfát kapunk, amelynek összköltsége pontosan **$3k + 1$**.

### 2. A minimális feszítőfák száma

Vizsgáljuk meg, mely $T$ feszítőfák érik el a $3k + 1$ összköltséget! Jelölje $m_1, m_2, m_5$ az $1$, $2$, illetve $5$ költségű élek számát $T$-ben. Ekkor:
$$m_1 + m_2 + m_5 = 3k - 1, \qquad m_1 + 2m_2 + 5m_5 = 3k + 1.$$
Vonjuk ki a második egyenletből az első kétszeresét:
$$-m_1 + 3m_5 = (3k + 1) - 2(3k - 1) = 3 - 3k \implies (3k - 3 - m_1) + 3m_5 = 0.$$
Mivel $m_1 \le 3k - 3$ (tehát $3k - 3 - m_1 \ge 0$) és $m_5 \ge 0$, az egyenlőség pontosan akkor áll fenn, ha
$$m_1 = 3k - 3, \qquad m_5 = 0, \qquad m_2 = 2.$$

Elemezzük, hogy ez milyen szerkezetet kényszerít $T$-re:

1. **Az $1$ költségű élek kiválasztása:**
   Mivel $T$ körmentes és mindhárom $V_i$-ben legfeljebb $k - 1$ éle lehet, az $m_1 = 3(k - 1)$ feltétel pontosan akkor teljesül, ha $T$ mindegyik $V_i$ ($i = 1, 2, 3$) halmazon pontosan $k - 1$ élet tartalmaz — vagyis $T[V_i]$ egy **feszítőfája** a $V_i$-n kifeszített $K_k$ teljes gráfnak!
   A **Cayley-tétel** szerint a $k$ csúcsú teljes gráfnak $k^{k-2}$ feszítőfája van, így a három független feszítőfa $(T_1, T_2, T_3)$ kiválasztására
   $$\bigl(k^{k-2}\bigr)^3 = k^{3k - 6}$$
   lehetőség van.

2. **A $2$ költségű élek kiválasztása:**
   Ha az egyes $V_1, V_2, V_3$ halmazokat már összekötöttük a $T_1, T_2, T_3$ feszítőfákkal, akkor a fennmaradó $2$ darab, $2$ költségű élnek a három komponenst ($V_1, V_2, V_3$) kell fává összekapcsolnia (vagyis nem mehet mindkét él ugyanazon két osztály között, különben kör keletkezne, és a harmadik osztály izolált maradna).
   Számoljuk meg, hány $2$ költségű él fut egy rögzített osztálypár — például $V_1$ és $V_2$ — között! Egy $u \in V_1$, $w \in V_2$ él pontosan akkor $2$ költségű, ha $u = 1$ vagy $w = 2$:

   - $u = 1$ és $w \in V_2$: $k$ darab él,
   - $w = 2$ és $u \in V_1$: $k$ darab él,
   - az $12$ élt mindkettőben megszámoltuk, így egyszer le kell vonni.

   Tehát $V_1$ és $V_2$ között pontosan $k + k - 1 = 2k - 1$ darab $2$ költségű él fut. Szimmetria miatt a $(V_2, V_3)$ és $(V_1, V_3)$ párok között is egyenként **$2k - 1$** darab $2$ költségű él van!

   A három komponenst fává összekötő $2$ élhez először kiválaszthatjuk, melyik $2$ osztálypárt kötjük össze (a $3$ osztálypár közül bármelyik $2$-t: $\binom{3}{2} = 3$ lehetőség — egy $3$ csúcsú fa élei), majd mindkét kiválasztott osztálypár között tetszőlegesen választhatunk egy-egy $2$ költségű élet: erre $(2k - 1) \cdot (2k - 1) = (2k - 1)^2$ lehetőség van. Összesen tehát
   $$3(2k - 1)^2$$
   módon választhatjuk ki a két $2$ költségű élet.

3. **Függetlenség és bijekció:**
   A három osztályon belüli $(T_1, T_2, T_3)$ feszítőfák és a komponenseket összekötő két $2$ költségű él tetszőleges párosítása egy $3k - 1$ élű, összefüggő feszítő részgráfot, tehát feszítőfát ad (költsége $3k + 1$), és különböző választások különböző feszítőfákhoz vezetnek.

A minimális költségű feszítőfák száma tehát:
$$3(2k - 1)^2 \cdot k^{3k - 6}. \qquad \blacksquare$$

*(Ellenőrzés $k = 2$-re: a költség $3\cdot 2 + 1 = 7$, a fák száma $3 \cdot 3^2 \cdot 2^0 = 27$ — valóban, a három $2$-elemű osztályban egyértelmű az $1$-es súlyú él, köztük pedig páronként $3$ darab $2$-es súlyú él van, így $3 \cdot 3^2 = 27$ minimális feszítőfa létezik ✓.)*

::: elmelet
**Elméleti háttér — komponensek összehúzása (kontrakció) minimális feszítőfák leszámlálásánál.** Általánosan, ha egy él-súlyozott gráfban az $1$-es súlyú élek $C_1, \dots, C_r$ összefüggő komponenseket alkotnak, akkor minden minimális feszítőfa az egyes $C_i$-ken egy-egy feszítőfát alkot, majd az $r$ komponenst egy-egy csúcsba összehúzva a következő legkisebb súlyú élekből kialakuló multigráf feszítőfáit kell megszámolni. Itt az összehúzott multigráf egy $3$-csúcsú háromszög, amelynek minden éle $(2k - 1)$-szeres multiplicitású — ennek feszítőfái száma $3(2k - 1)^2$.
:::

---

## 7. feladat

Legyen $G$ olyan egyszerű, összefüggő síkgráf, amelyben minden csúcs foka legalább $3$, továbbá a legfeljebb ötödfokú csúcsok független halmazt alkotnak.

a) Bizonyítsuk be, hogy $G$-nek legalább $8$ csúcsa van!

b) Adjunk példát egy ilyen $8$ csúcsú gráfra!

**Megoldás.**

### a) Bizonyítás, hogy $|V(G)| \ge 8$

Jelölje $n = |V(G)|$ a gráf csúcsainak számát, és osszuk fel $V(G)$-t két diszjunkt halmazra:
$$A = \{v \in V(G) : \deg(v) \le 5\}, \qquad B = \{v \in V(G) : \deg(v) \ge 6\}.$$
Legyen $|A| = a$ és $|B| = b$, így $a + b = n$.

1. **$A$ nem üres ($a \ge 1$):**
   Mivel $G$ egyszerű és minden csúcs foka legalább $3$, biztosan $n \ge 4 \ge 3$. Az Euler-formula következménye szerint minden $n \ge 3$ csúcsú egyszerű síkgráfra $e \le 3n - 6$, így a csúcsok fokszámösszege
   $$\sum_{v \in V(G)} \deg(v) = 2e \le 6n - 12 < 6n.$$
   Tehát nem lehet minden csúcs foka legalább $6$, vagyis létezik legalább egy legfeljebb ötödfokú csúcs: **$a \ge 1$**.

2. **$B$-ben legalább $3$ csúcs van ($b \ge 3$), és $n \ge 7$:**
   Válasszunk egy $u \in A$ csúcsot! A feltétel szerint $\deg(u) \ge 3$, és mivel $A$ **független csúcshalmaz**, $u$-nak egyetlen szomszédja sem lehet $A$-ban — tehát $u$ mind a legalább $3$ szomszédja $B$-ben fekszik! Ebből azonnal következik, hogy **$b \ge 3$**.

   Különösen $B$ nem üres: válasszunk egy $w \in B$ csúcsot! Ekkor $\deg(w) \ge 6$. Mivel $G$ egyszerű, egy csúcs foka legfeljebb $n - 1$ lehet, tehát
   $$n - 1 \ge \deg(w) \ge 6 \implies n \ge 7.$$

3. **A $n = 7$ eset kizárása:**
   Tegyük fel indirekt, hogy $n = 7$! Ekkor minden $w \in B$ csúcsra $6 \le \deg(w) \le n - 1 = 6$, vagyis **$B$ minden csúcsa pontosan $6$-odfokú**, tehát össze van kötve $G$ **összes többi csúcsával** (mind $B$ többi csúcsával, mind $A$ összes csúcsával)!

   Mivel $b \ge 3$ és $a = 7 - b \ge 1$, a lehetséges értékek $b \in \{3, 4, 5, 6\}$:

   - **Ha $b \ge 5$:** ekkor $B$ csúcsai páronként össze vannak kötve, tehát $B$ feszít egy $K_b$ teljes gráfot, amely tartalmazza a **$K_5$** gráfot. Ez lehetetlen, mert $K_5$ nem síkbarajzolható (az $e \le 3n - 6$ korlátot sérti: $10 > 3\cdot 5 - 6 = 9$).
   - **Ha $b = 3$ vagy $b = 4$:** ekkor $a = 7 - b \in \{4, 3\}$, vagyis mind $|B| \ge 3$, mind $|A| \ge 3$! Mivel $B$ minden csúcsa össze van kötve $A$ minden csúcsával, $G$ részgráfként tartalmazza a $K_{b, a}$ teljes páros gráfot, és ezáltal a **$K_{3,3}$** gráfot is! Ez azonban szintén lehetetlen, mert $K_{3,3}$ nem síkbarajzolható (háromszögmentes síkgráfra $e \le 2n - 4$, de $K_{3,3}$-ban $9 > 2\cdot 6 - 4 = 8$).

Mindkét esetben ellentmondást kaptunk arra, hogy $G$ síkgráf. Tehát $n = 7$ nem lehetséges, következésképpen **$n \ge 8$**. $\blacksquare$

### b) Példa egy $8$ csúcsú gráfra

Tekintsük a **tetraéder csúcs-kiegészített (triakisz-tetraéder) gráfját**:

- Induljunk ki egy $K_4$ teljes gráfból (a tetraéder élgráfja), amelynek csúcsai $B = \{b_1, b_2, b_3, b_4\}$. A $K_4$ síkrajza a síkot pontosan $4$ háromszögtartományra osztja: $(b_1 b_2 b_3)$, $(b_1 b_2 b_4)$, $(b_1 b_3 b_4)$ és $(b_2 b_3 b_4)$.
- Helyezzünk el mind a $4$ háromszögtartomány belsejében egy-egy új csúcsot — ezek alkossák az $A = \{a_1, a_2, a_3, a_4\}$ halmazt —, és kössük össze minden $a_i$ csúcsot az őt határoló háromszög $3$ csúcsával!

\begin{center}
\begin{adjustbox}{max width=\linewidth}
\begin{tikzpicture}[scale=0.95,
  bpt/.style={circle, draw=black, fill=black!12, very thick, minimum size=16pt, inner sep=0pt, font=\scriptsize},
  apt/.style={circle, draw=blue!75!black, fill=white, thick, minimum size=16pt, inner sep=0pt, font=\scriptsize},
  be/.style={draw=black, very thick},
  ae/.style={draw=blue!75!black, thick}
]
  % K_4 csucsai (6-odfokuak) + a4 a kulso haromszog csucsakent, teljesen egyenes elekkel
  \node[apt] (a4) at (0, 2.65) {$a_4$};
  \node[bpt] (b1) at (-2.9, -1.65) {$b_1$};
  \node[bpt] (b2) at (2.9, -1.65) {$b_2$};
  \node[bpt] (b3) at (0, 1.2) {$b_3$};
  \node[bpt] (b4) at (0, -0.35) {$b_4$};

  \node[apt] (a1) at (-0.95, -0.25) {$a_1$};
  \node[apt] (a2) at (0.95, -0.25) {$a_2$};
  \node[apt] (a3) at (0, -1.2) {$a_3$};

  % K_4 elei (6 db)
  \draw[be] (b1) -- (b2) -- (b3) -- (b1);
  \draw[be] (b4) -- (b1);
  \draw[be] (b4) -- (b2);
  \draw[be] (b4) -- (b3);

  % A-beli csucsok elei (4 * 3 = 12 db)
  \draw[ae] (a1) -- (b1);
  \draw[ae] (a1) -- (b3);
  \draw[ae] (a1) -- (b4);

  \draw[ae] (a2) -- (b2);
  \draw[ae] (a2) -- (b3);
  \draw[ae] (a2) -- (b4);

  \draw[ae] (a3) -- (b1);
  \draw[ae] (a3) -- (b2);
  \draw[ae] (a3) -- (b4);

  \draw[ae] (a4) -- (b1);
  \draw[ae] (a4) -- (b2);
  \draw[ae] (a4) -- (b3);

  \node[align=center] at (0, -2.3) {\footnotesize Szürke csúcsok ($b_1, b_2, b_3, b_4$): $6$-odfokúak (egy $K_4$-et alkotnak); \\ \footnotesize kék szegélyű csúcsok ($a_1, a_2, a_3, a_4$): $3$-adfokúak, független halmazt alkotnak.};
\end{tikzpicture}
\end{adjustbox}
\end{center}

Ellenőrizzük, hogy ez a $G$ gráf minden feltételt teljesít:

1. **Csúcsszám:** $|V(G)| = |B| + |A| = 4 + 4 = 8$.
2. **Egyszerű, összefüggő síkgráf:** a fenti ábra közvetlen, metszésmentes, egyenes vonalú síkrajzot ad, többszörös élek és hurkok nélkül, és a gráf összefüggő (minden $a_i$ kapcsolódik az összefüggő $K_4$-hez).
3. **Fokszámok:**

   - Mind a négy $a_i \in A$ csúcs pontosan $3$ különböző $B$-beli csúccsal van összekötve, így $\deg(a_i) = 3 \ge 3$.
   - Mind a négy $b_j \in B$ csúcsnak $3$ szomszédja van $B$-ben (a $K_4$ élei), továbbá a tetraéder $4$ lapja közül pontosan $3$-nak csúcsa, így $3$ szomszédja van $A$-ban is; tehát $\deg(b_j) = 3 + 3 = 6 \ge 3$.
4. **A legfeljebb ötödfokú csúcsok független halmazt alkotnak:** a legfeljebb ötödfokú csúcsok pontosan az $A = \{a_1, a_2, a_3, a_4\}$ halmazt alkotják (a többi csúcs $6$-odfokú), és $A$-n belül egyetlen él sem fut! $\blacksquare$

::: elmelet
**Elméleti háttér — az élszám-korlát élessége a $8$ csúcsú példán.** Érdemes észrevenni, miért vezet a fokszámszámolás azonnal a fenti példához: $n = 8$ esetén az $e \le 3n - 6 = 18$ korlátból
$$36 \ge 2e = \sum_{v \in B} \deg(v) + \sum_{u \in A} \deg(u) \ge 6b + 3(8 - b) = 24 + 3b \implies b \le 4.$$
Ha $b = 4$, akkor mindenhol egyenlőségnek kell állnia: $e = 18$ (maximális síkgráf, azaz háromszögelés), minden $B$-beli csúcs pontosan $6$-odfokú, és minden $A$-beli csúcs pontosan $3$-adfokú. Mivel $A$ független, a $3$-adfokú csúcsok elhagyásával maradó $G[B]$ gráfnak $18 - 4 \cdot 3 = 6$ éle van $4$ csúcson — vagyis $G[B]$ szükségképpen $K_4$! A triakisz-tetraéder tehát $b = 4$ mellett az egyetlen (izomorfiáig egyértelmű) ilyen $8$ csúcsú síkgráf.
:::

// ATiF Exam Preparation Application Code
// Compiled dynamically based on Lecture Slides

const LECTURES_DATA = [
    {
        "num": 1,
        "title": "Wprowadzenie do AT i AF",
        "content": "\n            <h4>Rola analityków rynkowych:</h4>\n            <ul>\n                <li><strong>Analitycy fundamentalni:</strong> Liczniejsi, specjalizują się w konkretnych branżach (np. energetyka, budownictwo, finanse), badają sprawozdania finansowe i jakość emitenta. Bada przyczyny (przyczyny) zachowań rynku.</li>\n                <li><strong>Analitycy techniczni:</strong> Zajmują się analizą wykresów cenowych w celu budowania scenariuszy na przyszłość. Bada skutki (cenę).</li>\n            </ul>\n            <h4>Definicje:</h4>\n            <ul>\n                <li><strong>Analiza Techniczna (Murphy):</strong> Badanie zachowań rynku, przede wszystkim przy użyciu wykresów, którego celem jest prognozowanie przyszłych trendów cenowych.</li>\n                <li><strong>Analiza Fundamentalna (Ritchie):</strong> Monitorowanie i klasyfikowanie aktywów finansowych pod względem ich jakości inwestycyjnej (jako szacunkowej oceny ryzyka) oraz oczekiwanej stopy zwrotu.</li>\n            </ul>\n            <h4>Statystyki inwestorów indywidualnych (Forex):</h4>\n            <ul>\n                <li>Średnia strata na Forex przed rezygnacją wynosi <strong>$15,000</strong> (badania amerykańskiej CFTC).</li>\n                <li>W Polsce <strong>81%</strong> inwestorów Forex poniosło stratę w 2013 roku (dane KNF/biur maklerskich).</li>\n                <li>Początkujący inwestor traci cały kapitał po okresie od <strong>2 do 6 miesięcy</strong>.</li>\n            </ul>\n        "
    },
    {
        "num": 2,
        "title": "Wykresy i Ich Budowa",
        "content": "\n            <h4>Trzy założenia Analizy Technicznej:</h4>\n            <ol>\n                <li><strong>Rynek dyskontuje wszystko:</strong> Wszystkie informacje (makro, mikro, polityczne, psychologiczne) są odzwierciedlone w cenie.</li>\n                <li><strong>Ceny podlegają trendom:</strong> Trend ma silniejszą tendencję do kontynuacji niż do zmiany (analogia do I zasady dynamiki Newtona).</li>\n                <li><strong>Historia się powtarza:</strong> Formacje cenowe oparte na psychologii hossy/bessy powtarzają się na wykresach.</li>\n            </ol>\n            <h4>Rodzaje wykresów i świec:</h4>\n            <ul>\n                <li><strong>OHLC (Open, High, Low, Close):</strong> Wykresy słupkowe i świecowe.</li>\n                <li><strong>Rodzaje świec:</strong> Długie korpusy (1/3), Szpulki (2/3) - mały korpus, Doji (3/3) - cena otwarcia równa cenie zamknięcia.</li>\n                <li><strong>Wykres punktowo-symboliczny:</strong> Brak osi czasu. Wykorzystuje znaki X (popyt/wzrost) oraz O (podaż/spadek).</li>\n                <li><strong>Fraktalna natura:</strong> Wykresy o różnej okresowości (od 1 min do 1 miesiąca) wyglądają podobnie, co pozwala na stosowanie tych samych metod analizy.</li>\n                <li><strong>Potwierdzenie wolumenem:</strong> W trendzie wzrostowym rosnący wolumen potwierdza trend. W trendzie spadkowym rosnący wolumen jest sygnałem słabości trendu (nie dotyczy walut).</li>\n            </ul>\n        "
    },
    {
        "num": 3,
        "title": "Trend - Podstawa Analizy Technicznej",
        "content": "\n            <h4>Kierunki trendu:</h4>\n            <ul>\n                <li><strong>Wzrostowy:</strong> Szczyty i dołki położone coraz wyżej (min. 3 dołki).</li>\n                <li><strong>Spadkowy:</strong> Szczyty i dołki położone coraz niżej (min. 3 szczyty).</li>\n                <li><strong>Horyzontalny (boczny):</strong> Ruch w kanale, brak wyraźnego kierunku.</li>\n            </ul>\n            <h4>Linia trendu:</h4>\n            <ul>\n                <li><strong>Wstępna linia:</strong> Wyznaczona na podstawie 2 dołków (trend wzrostowy) lub 2 szczytów (trend spadkowy).</li>\n                <li><strong>Potwierdzona linia:</strong> Gdy cena odbije się od niej po raz trzeci.</li>\n                <li><strong>Filtry przełamania:</strong> Filtr ceny (np. przekroczenie o >1% ceny zamknięcia) oraz filtr czasu (np. 2 dni poniżej linii).</li>\n                <li><strong>Zasada wachlarza:</strong> Wiarygodnym sygnałem odwrócenia trendu jest przełamanie trzeciej linii wachlarza.</li>\n            </ul>\n            <h4>Stopnie trendu wg czasu:</h4>\n            <ul>\n                <li>Główny (miesiące/lata), Średniookresowy (tygodnie/miesiące), Krótkookresowy (dni/tygodnie).</li>\n            </ul>\n            <h4>Proporcje korekty (Retracements):</h4>\n            <ul>\n                <li>Korekta wynosi zwykle <strong>około 50%</strong> (przedział 30%-70%) poprzedniego ruchu.</li>\n                <li><strong>Teoria Dow'a:</strong> 1/3 (33.3%) i 2/3 (66.6%).</li>\n                <li><strong>Teoria Elliota (Fibonacci):</strong> 38.2% i 61.8%.</li>\n                <li><strong>Teoria Ganna:</strong> 3/8 (37.5%) i 5/8 (62.5%).</li>\n            </ul>\n        "
    },
    {
        "num": 4,
        "title": "Formacje Świecowe",
        "content": "\n            <h4>Luki cenowe:</h4>\n            <ul>\n                <li>Obszary na wykresie, gdzie nie dokonano żadnych transakcji (cena otwarcia poza zakresem poprzedniej sesji).</li>\n                <li>Typy luk w trendzie: <strong>Luka startu, Luka ucieczki, Luka wyczerpania</strong>.</li>\n            </ul>\n            <h4>Formacje odwrócenia trendu spadkowego (Hossa):</h4>\n            <ul>\n                <li><strong>Młot:</strong> Mały korpus na górze, dolny cień co najmniej dwukrotnie dłuższy od korpusu.</li>\n                <li><strong>Objęcie hossy:</strong> Druga świeca (biała) w całości obejmuje korpus pierwszej (czarnej).</li>\n                <li><strong>Gwiazda poranna:</strong> 3 świece (długa czarna, mała luka w dół, długa biała zamykająca się w górnej połowie pierwszej).</li>\n                <li><strong>Harami wzrostowe:</strong> Mała świeca mieści się w całości w korpusie poprzedniej dużej czarnej świecy.</li>\n                <li><strong>Trzech białych żołnierzy:</strong> Trzy długie białe świece z coraz wyższymi zamknięciami.</li>\n                <li><strong>Porzucone dziecko (wzrostowe):</strong> Podobne do gwiazdy porannej, ale środkowa świeca (doji) jest oddzielona lukami z obu stron.</li>\n            </ul>\n            <h4>Formacje odwrócenia trendu wzrostowego (Bessa):</h4>\n            <ul>\n                <li><strong>Spadająca gwiazda:</strong> Długi cień górny, mały korpus na dole, brak dolnego cienia.</li>\n                <li><strong>Objęcie bessy:</strong> Druga świeca (czarna) w całości obejmuje biały korpus pierwszej.</li>\n                <li><strong>Gwiazda wieczorna:</strong> Długa biała, mała świeca z luką w górę, długa czarna zamykająca się w dolnej połowie pierwszej.</li>\n                <li><strong>Trzy czarne kruki:</strong> Trzy długie czarne świece z coraz niższymi zamknięciami.</li>\n                <li><strong>Porzucone dziecko (spadkowe):</strong> Środkowa świeca doji oddzielona lukami od świecy białej i czarnej.</li>\n            </ul>\n        "
    },
    {
        "num": 5,
        "title": "Formacje Cenowe na Wykresach",
        "content": "\n            <h4>Formacje odwrócenia trendu:</h4>\n            <ul>\n                <li><strong>Głowa z ramionami (RGR):</strong> Lewe ramię ma duży wolumen, głowa ma mniejszy wolumen, prawe ramię najmniejszy. Przełamanie linii szyi i ruch powrotny potwierdzają formację.</li>\n                <li><strong>Odwrócona RGR (oRGR):</strong> Różnica polega na tym, że wzrost od głowy musi być potwierdzony bardzo dużym wolumenem (nie dotyczy walut).</li>\n                <li><strong>Podwójny/Potrójny szczyt (dno):</strong> Drugi szczyt na podobnej wysokości. Przebicie linii szyi (dołka między szczytami) jest kluczowe.</li>\n                <li><strong>Spodek:</strong> Długookresowa formacja (nawet kilka lat), łagodne odwrócenie trendu spadkowego.</li>\n                <li><strong>Formacja V:</strong> Bardzo gwałtowne odwrócenie, trudne do prognozowania, wywołane skrajnymi emocjami.</li>\n                <li><strong>Raport Fed (1995):</strong> Wykazał, że formacja RGR przynosi statystycznie istotne zyski i nie jest iluzją.</li>\n            </ul>\n            <h4>Formacje kontynuacji trendu:</h4>\n            <ul>\n                <li><strong>Trójkąty:</strong> Symetryczny, zwyżkujący (płaski opór, rosnące dołki), zniżkujący (płaskie wsparcie, malejące szczyty). Do narysowania potrzebne min. 4 punkty (w praktyce zwykle 6). Wierzchołek trójkąta (Apex) działa jako opór/wsparcie po wybiciu.</li>\n                <li><strong>Flagi i chorągiewki:</strong> Bardzo częste, krótkookresowe (minuty/godziny), wolumen mocno spada wewnątrz formacji. Zasięg wybicia jest równy ruchowi poprzedzającemu (masztowi).</li>\n                <li><strong>Klin:</strong> Klin zniżkujący zapowiada wzrost, klin zwyżkujący zapowiada spadek.</li>\n                <li><strong>Prostokąt:</strong> Konsolidacja między wsparciem a oporem, często mylona z podwójnym/potrójnym szczytem. Wybicie w górę wymaga wzrostu wolumenu.</li>\n            </ul>\n        "
    },
    {
        "num": 6,
        "title": "Średnie Ruchome i Wstęgi Bollingera",
        "content": "\n            <h4>Średnie Ruchome (Moving Averages - MA):</h4>\n            <ul>\n                <li>Średnie wygładzają wykres i odzwierciedlają istniejący trend. <strong>Nie prognozują przyszłości</strong>, są z natury spóźnione (lagging).</li>\n                <li><strong>Ceny do obliczeń:</strong> Close, Open, High, Low, Mediana (HL/2), Typowa (HLC/3), Ważona zamknięcia (HLLC/4).</li>\n                <li><strong>SMA (prosta):</strong> Wolniejsza, odporna na szum, oddaje trend długookresowy. Nadal najczęściej stosowana przez analityków.</li>\n                <li><strong>EMA (wykładnicza) & WMA (ważona):</strong> Szybsze, bardziej wrażliwe na najnowsze ceny, mniej opóźnione.</li>\n            </ul>\n            <h4>Sygnały ze średnich:</h4>\n            <ul>\n                <li><strong>Pojedyncza średnia:</strong> Przecięcie średniej przez cenę (popul. okresy 18, 20, 50, 200).</li>\n                <li><strong>Podwójne przecięcie:</strong> Szybka średnia przecina wolniejszą (np. 5 i 20, 4 i 18, 10 i 50). Przecięcie od dołu = KUPNO, od góry = SPRZEDAŻ. Średnie są bezużyteczne w trendzie bocznym (generują fałszywe sygnały).</li>\n                <li><strong>Potrójne przecięcie:</strong> (np. 4, 9, 18 lub 5, 10, 20) – środkowa średnia daje wczesne ostrzeżenie.</li>\n            </ul>\n            <h4>Koperty i Wstęgi Bollingera:</h4>\n            <ul>\n                <li><strong>Koperty:</strong> Oddalone o stały procent od średniej (np. 3%).</li>\n                <li><strong>Wstęgi Bollingera:</strong> Oddalone o <strong>2 odchylenia standardowe</strong> od SMA(20). Szerokość zależy od zmienności rynku. Teoretycznie <strong>95% cen</strong> powinno znajdować się wewnątrz wstęg. Są używane jako poziomy docelowe (take profit).</li>\n            </ul>\n        "
    },
    {
        "num": 7,
        "title": "Oscylatory (RSI, Stochastic, MACD)",
        "content": "\n            <h4>Wskaźnik Impetu (Momentum):</h4>\n            <ul>\n                <li>Wyraża zmianę ceny, wyprzedza ruch cen (pochodna ceny).</li>\n                <li><strong>Addytywny:</strong> M = P - Px (dodatni = wzrost, ujemny = spadek, przecina poziom 0).</li>\n                <li><strong>Multiplikatywny:</strong> M = P / Px lub ROC = 100 * P / Px (powyżej 100 = wzrost, poniżej = spadek, przecina poziom 100).</li>\n                <li><strong>Interpretacja:</strong> Nad poziomem neutralnym: wzrost linii = przyspieszenie wzrostów; spadek linii = spowolnienie wzrostów (ceny nadal rosną).</li>\n            </ul>\n            <h4>MACD (Moving Average Convergence / Divergence):</h4>\n            <ul>\n                <li>Opiera się na różnicy średnich: zazwyczaj <strong>MACD(26,12,9)</strong>.</li>\n                <li><strong>Linia MACD:</strong> EMA(12) - EMA(26).</li>\n                <li><strong>Linia Sygnalna:</strong> EMA(9) liczona z linii MACD.</li>\n                <li>Sygnał kupna: linia MACD przecina linię sygnałową od dołu. Sygnał sprzedaży: od góry. Przecięcia poziomu zero również są sygnałami.</li>\n            </ul>\n            <h4>RSI (Wskaźnik Siły Względnej):</h4>\n            <ul>\n                <li>Oscyluje w zakresie <strong>0 - 100</strong>. Wykorzystuje średnie wykładnicze (zazwyczaj 14 dni) zysków i strat.</li>\n                <li><strong>Wykupienie:</strong> Wartości powyżej <strong>70</strong> (rynek przegrzany).</li>\n                <li><strong>Wyprzedanie:</strong> Wartości poniżej <strong>30</strong> (rynek wyprzedany).</li>\n            </ul>\n            <h4>Oscylator Stochastyczny (K%D):</h4>\n            <ul>\n                <li>Opiera się na założeniu, że w trendach wzrostowych ceny zamykają się blisko maksimów, a w spadkowych blisko minimów zakresu.</li>\n                <li><strong>Wzór na %K:</strong> %K = 100 * (C - L14) / (H14 - L14).</li>\n                <li>%D to MA(3,%K). Wolny Stochastic to MA(3,%D). Zakres: 0 - 100.</li>\n                <li><strong>Wykupienie:</strong> Powyżej <strong>80</strong>, <strong>Wyprzedanie:</strong> Poniżej <strong>20</strong>.</li>\n            </ul>\n            <h4>Inne oscylatory:</h4>\n            <ul>\n                <li><strong>Williams %R:</strong> Podobny do stochastycznego, ale odnosi się do odległości od maksimum.</li>\n                <li><strong>CCI (Commodity Channel Index):</strong> Znormalizowane odchylenie od średniej 20-dniowej. Wykupienie >100, wyprzedanie <-100.</li>\n                <li><strong>Dywergencja:</strong> Rozbieżność między zachowaniem ceny (nowe ekstremum) a oscylatora (brak nowego ekstremum). Silny sygnał odwrócenia trendu.</li>\n            </ul>\n        "
    },
    {
        "num": 8,
        "title": "Trading, Zarządzanie Kapitałem i Hedge Fund",
        "content": "\n            <h4>System inwestycyjny:</h4>\n            <p>Musi zawierać: 1. Regułę wejścia na rynek, 2. Wielkość pozycji (ile), 3. Regułę wyjścia (stop loss, take profit).</p>\n            <h4>Zarządzanie Pieniędzmi (Money Management):</h4>\n            <ul>\n                <li>Odpowiada na pytanie <strong>'jak dużo'</strong> zainwestować w daną pozycję.</li>\n                <li>Maksymalne dopuszczalne ryzyko na jedną transakcję to <strong>3% kapitału</strong> (maksymalne absolutne), optymalnie <strong>1%</strong>.</li>\n                <li><strong>Matematyka strat:</strong> Strata 50% kapitału wymaga zysku aż 100% z pozostałej kwoty, aby wyjść na zero. Strata 90% wymaga 900% zysku.</li>\n                <li><strong>Stosunek zysku do ryzyka (R:R):</strong> Dobry stosunek wynosi <strong>3</strong>, minimalny akceptowalny to <strong>2</strong>.</li>\n            </ul>\n            <h4>Fundusze hedgingowe (Hedge Funds) i testowanie:</h4>\n            <ul>\n                <li>Charakteryzują się swobodą strategii, stosowaniem dźwigni finansowej (leverage), krótkiej sprzedaży (short selling) oraz instrumentów pochodnych (opcje, futures).</li>\n                <li><strong>Backtesting:</strong> Testowanie strategii na danych historycznych.</li>\n                <li><strong>Paper trading:</strong> Testowanie strategii na żywym rynku z wirtualnym kapitałem. Zwykle trwa 3-6 miesięcy przed wdrożeniem realnych środków.</li>\n                <li><strong>Maximum Drawdown (MDD):</strong> Maksymalne obsunięcie kapitału w historii testu (kluczowa miara ryzyka).</li>\n            </ul>\n        "
    },
    {
        "num": 9,
        "title": "Analiza Fundamentalna - Spółka",
        "content": "\n            <h4>Definicja:</h4>\n            <p>Metoda prognozowania cen na podstawie danych ekonomicznych, branżowych i finansowych emitenta oraz jego otoczenia makroekonomicznego.</p>\n            <h4>5 Etapów Analizy Fundamentalnej:</h4>\n            <ol>\n                <li><strong>Analiza makroekonomiczna:</strong> Ocena stanu gospodarki (PKB, inflacja, stopy procentowe, polityka rządu i banku centralnego). Odpowiada na pytanie czy warto inwestować na danym rynku.</li>\n                <li><strong>Analiza sektorowa:</strong> Ocena atrakcyjności branży w relacji do cyklu gospodarczego.</li>\n                <li><strong>Analiza sytuacyjna firmy:</strong> Ocena pozycji spółki na tle konkurencji (jakość zarządu, marka, marketing, SWOT).</li>\n                <li><strong>Analiza finansowa spółki:</strong> Ocena sprawozdań finansowych za pomocą analizy wskaźnikowej (np. C/Z, C/WK).</li>\n                <li><strong>Wycena akcji:</strong> Ustalenie wartości wewnętrznej akcji (WWA) w celu identyfikacji niedowartościowania lub przewartościowania.</li>\n            </ol>\n            <h4>Wskaźniki i przykłady z GPW:</h4>\n            <ul>\n                <li><strong>EBITDA:</strong> Zysk operacyjny przed potrąceniem odsetek, podatków i amortyzacji. Pokazuje wynik z podstawowej działalności.</li>\n                <li><strong>EBIT:</strong> Zysk operacyjny przed odsetkami i podatkami.</li>\n                <li><strong>PKN Orlen (przykład z wykładu):</strong> C/WK = 1.89 (wartość rynkowa 50.7 mld, wartość księgowa 26.7 mld, cena 118.20 zł). C/Z = 9.6.</li>\n                <li><strong>KGHM (przykład z wykładu):</strong> Wartość księgowa akcji 78.50 zł (15.7 mld), cena rynkowa 121.80 zł (wartość rynkowa 24.4 mld).</li>\n            </ul>\n        "
    },
    {
        "num": 10,
        "title": "Metody Wyceny Przedsiębiorstwa",
        "content": "\n            <h4>1. Metody dochodowe:</h4>\n            <ul>\n                <li>Wartość firmy zależy od korzyści finansowych (strumieni dochodów) generowanych w przyszłości, zdyskontowanych na moment wyceny.</li>\n                <li><strong>DCF:</strong> Metoda zdyskontowanych przepływów pieniężnych.</li>\n                <li><strong>Model Gordona-Shapiro (stałego wzrostu dywidendy):</strong> \n                    <div class=\"formula-box\">V = D1 / (r - g)</div>\n                    Gdzie: D1 - dywidenda za rok, r - wymagana stopa zwrotu, g - stopa wzrostu dywidendy (wymagane r > g).\n                </li>\n                <li><strong>Model \"ptaka w garści\" (bird in the hand):</strong> Uogólnienie modelu dywidendowego, gdzie wymagana stopa zwrotu (r) rośnie w czasie wraz z niepewnością przyszłych wypłat.</li>\n                <li><strong>Metoda zdyskontowanych zysków:</strong> Rzadko stosowana, zakłada stały wzrost zysków i nieskończone działanie firmy.</li>\n            </ul>\n            <h4>2. Metody majątkowe:</h4>\n            <ul>\n                <li>Wartość firmy to wartość netto jej majątku (aktywa pomniejszone o zobowiązania).</li>\n                <li><strong>Księgowa prosta:</strong> Prosta wycena aktywów netto (Book Value).</li>\n                <li><strong>Księgowa skorygowana:</strong> Koryguje pozycje bilansowe do wartości rynkowych (należności nieściągalne, zapasy niezbywalne, korekty rynkowe aktywów).</li>\n                <li><strong>Odtworzeniowa podstawowa:</strong> Nakłady na odtworzenie majątku materialnego i bilansowych wartości niematerialnych.</li>\n                <li><strong>Odtworzeniowa rozszerzona:</strong> Obejmuje również odtworzenie niebilansowych wartości niematerialnych (marka, kontakty, know-how, podkupienie pracowników).</li>\n                <li><strong>Likwidacyjna:</strong> Szacuje kwotę uzyskaną ze sprzedaży majątku w procesie likwidacji pomniejszoną o koszty likwidacji i zobowiązania.</li>\n            </ul>\n            <h4>3. Metody porównawcze (mnożnikowe):</h4>\n            <ul>\n                <li>Wycena na podstawie porównywalnych spółek giełdowych: WP = WE * M.</li>\n                <li><strong>Badania na GPW (częstość stosowania mnożników):</strong> \n                    <ul>\n                        <li>P/E (Cena/Zysk) – <strong>98,2%</strong> wycen.</li>\n                        <li>EV/EBITDA – <strong>66,67%</strong> wycen.</li>\n                        <li>P/BV (Cena/Wartość Księgowa) – <strong>40,35%</strong> wycen.</li>\n                        <li>EV/S – <strong>40,35%</strong> wycen.</li>\n                        <li>EV/EBIT – <strong>22,31%</strong> wycen.</li>\n                    </ul>\n                </li>\n            </ul>\n            <h4>4. Metody mieszane:</h4>\n            <ul>\n                <li>Łączą podejście majątkowe i dochodowe. Przykłady: metoda niemiecka, metoda szwajcarska.</li>\n            </ul>\n        "
    },
    {
        "num": 11,
        "title": "Wskaźniki Makroekonomiczne",
        "content": "\n            <h4>1. Stopy procentowe:</h4>\n            <ul>\n                <li>Główne narzędzie polityki monetarnej banku centralnego (w Polsce NBP, w strefie euro EBC, w USA Fed).</li>\n                <li><strong>Stopa referencyjna:</strong> Określa rentowność 7-dniowych bonów pieniężnych NBP. Historyczne minimum w pandemii: 0.10%, obecnie: 5.75% (od 2015 wynosiła 1.50%).</li>\n                <li><strong>Stopa depozytowa (6,25% w slajdach):</strong> Oprocentowanie jednodniowych depozytów banków komercyjnych w banku centralnym.</li>\n                <li><strong>Stopa lombardowa (5,25% w slajdach):</strong> Cena pożyczek banku centralnego dla banków komercyjnych pod zastaw papierów wartościowych.</li>\n                <li><strong>Wpływ na waluty:</strong> Podwyżka stóp zazwyczaj umacnia walutę (napływ kapitału). Obniżka osłabia walutę.</li>\n            </ul>\n            <h4>2. PKB (Produkt Krajowy Brutto):</h4>\n            <ul>\n                <li>Miernik efektów pracy społeczeństwa na terenie danego kraju (kryterium geograficzne rozstrzygające).</li>\n                <li><strong>PKB Realny:</strong> Oczyszczony z wpływu inflacji (nominalny podzielony przez indeks cen).</li>\n                <li>Metody obliczania: wydatkowa, dochodowa, produkcyjna.</li>\n                <li>Wzrost PKB (dynamika dodatnia) powoduje umocnienie waluty.</li>\n            </ul>\n            <h4>3. Inflacja (CPI, PPI):</h4>\n            <ul>\n                <li><strong>CPI:</strong> Wskaźnik cen towarów i usług konsumpcyjnych (koszyk dóbr).</li>\n                <li><strong>Core CPI (inflacja bazowa):</strong> Wskaźnik CPI po wyłączeniu cen żywności i energii (najbardziej zmiennych).</li>\n                <li><strong>PPI:</strong> Wskaźnik cen towarów i usług produkcyjnych (hurtowych). Zazwyczaj publikowany przed CPI i służy do jej prognozowania.</li>\n                <li><strong>Wpływ na Forex:</strong> Umiarkowany wzrost inflacji w krótkim terminie umacnia walutę przez oczekiwania stóp.</li>\n            </ul>\n            <h4>4. Stopa bezrobocia:</h4>\n            <ul>\n                <li>Odsetek siły roboczej (osób pracujących i aktywnie poszukujących pracy) pozostających bez pracy.</li>\n                <li>Wzrost bezrobocia to słabość gospodarki, co osłabia walutę. Spadek bezrobocia umacnia walutę.</li>\n            </ul>\n        "
    },
    {
        "num": 14,
        "title": "Psychologia Inwestowania",
        "content": "\n            <h4>Podstawowe emocje:</h4>\n            <ul>\n                <li><strong>Chciwość:</strong> Popycha do nadmiernego ryzyka. Przykład: rok 1993 na GPW (indeks WIG zyskał 1095%, rekordowa sprzedaż akcji Banku Śląskiego - 800 tys. subskrypcji).</li>\n                <li><strong>Strach:</strong> Prowadzi do panicznej wyprzedaży aktywów i paraliżu decyzyjnego.</li>\n            </ul>\n            <h4>Efekty psychologiczne w inwestowaniu:</h4>\n            <ul>\n                <li><strong>Iluzoryczna wiedza:</strong> Przekonanie o możliwości przewidywania losowych zdarzeń (np. prognoza rzutu kostką po serii tych samych wyników).</li>\n                <li><strong>Duma i wstyd (efekt dyspozycji):</strong> Tendencja do zbyt szybkiego zamykania zyskownych transakcji (duma) i zbyt długiego przetrzymywania stratnych pozycji (unikanie wstydu).</li>\n                <li><strong>Efekt 'gry na koszt firmy' (house money effect):</strong> Po wcześniejszym zysku inwestorzy wykazują większą skłonność do ryzyka (traktują zysk jako pieniądze rynku, nie własne).</li>\n                <li><strong>Efekt 'ukąszenia węża' (snake bite effect):</strong> Po odniesieniu straty inwestorzy stają się nadmiernie ostrożni i unikają jakiegokolwiek ryzyka.</li>\n                <li><strong>Efekt 'wychodzenia na swoje' (break-even effect):</strong> Silna chęć odegrania się po stracie, co często prowadzi do podejmowania skrajnego i nieuzasadnionego ryzyka.</li>\n                <li><strong>Asymetria odczuwania zysków i strat:</strong> Ból po stracie określonej kwoty jest silniejszy niż przyjemność z zyskania tej samej kwoty (teoria perspektywy Kahnemana i Tversky'ego).</li>\n                <li><strong>Planista i Egzekutor (Thaler & Shefrin):</strong> Konflikt wewnętrzny. Planista chce oszczędzać i podejmować racjonalne długofalowe decyzje. Egzekutor chce konsumować i czerpać satysfakcję natychmacowe, odkładając trudne decyzje na później.</li>\n            </ul>\n        "
    }
];
const QUESTIONS_POOL = [
    {
        "id": 1,
        "lecture": 1,
        "question": "Kto zdefiniował analizę techniczną jako badanie zachowań rynku, przede wszystkim przy użyciu wykresów, w celu prognozowania trendów?",
        "options": [
            "John J. Murphy",
            "J. C. Ritchie",
            "Philip Fisher",
            "Benjamin Graham"
        ],
        "answer": 0,
        "explanation": "John J. Murphy w książce 'Analiza techniczna rynków finansowych' podał tę klasyczną definicję analizy technicznej."
    },
    {
        "id": 2,
        "lecture": 1,
        "question": "Kto jest autorem definicji analizy fundamentalnej jako monitorowania i klasyfikowania aktywów pod względem jakości inwestycyjnej i oczekiwanej stopy zwrotu?",
        "options": [
            "John J. Murphy",
            "J. C. Ritchie",
            "Philip Fisher",
            "Alexander Elder"
        ],
        "answer": 1,
        "explanation": "J. C. Ritchie sformułował tę definicję w książce 'Analiza fundamentalna' z 1997 roku."
    },
    {
        "id": 3,
        "lecture": 1,
        "question": "Czym głównie różni się analiza techniczna od fundamentalnej pod kątem badanych aspektów rynku?",
        "options": [
            "Analiza techniczna bada przyczyny zmian cen, a fundamentalna tylko skutki.",
            "Analiza fundamentalna bada przyczyny zachowań rynku, podczas gdy techniczna bada tylko skutki odzwierciedlone w cenie.",
            "Analiza techniczna zależy ściśle od czasu i instrumentu, a fundamentalna jest uniwersalna.",
            "Nie ma żadnych różnic, obie metody opierają się wyłącznie na analizie wykresów."
        ],
        "answer": 1,
        "explanation": "Analiza fundamentalna bada przyczyny (np. zyski, gospodarka), a techniczna bada skutki (cenę odzwierciedloną na wykresie)."
    },
    {
        "id": 4,
        "lecture": 1,
        "question": "Według badań amerykańskiej CFTC, ile średnio traci przeciętny inwestor indywidualny na Foreksie przed rezygnacją?",
        "options": [
            "5000 dolarów",
            "10 000 dolarów",
            "15 000 dolarów",
            "25 000 dolarów"
        ],
        "answer": 2,
        "explanation": "Badania CFTC wskazują, że przeciętny inwestor indywidualny traci na Forex średnio 15 000 dolarów przed rezygnacją."
    },
    {
        "id": 5,
        "lecture": 1,
        "question": "Jaki procent inwestorów indywidualnych w Polsce poniósł stratę na rynku Forex w 2013 roku według danych biur maklerskich?",
        "options": [
            "50%",
            "65%",
            "81%",
            "95%"
        ],
        "answer": 2,
        "explanation": "Według danych polskich biur maklerskich z 2013 roku, aż 81% inwestorów poniosło stratę na Forex."
    },
    {
        "id": 6,
        "lecture": 1,
        "question": "Po jakim okresie od rozpoczęcia inwestowania początkujący inwestor Forex zazwyczaj traci cały swój kapitał?",
        "options": [
            "Po okresie od 2 tygodni do miesiąca",
            "Po okresie od 2 miesięcy do pół roku",
            "Po okresie od 6 miesięcy do roku",
            "Po roku regularnej gry"
        ],
        "answer": 1,
        "explanation": "Zgodnie z danymi przytoczonymi w wykładzie 1, początkujący inwestor traci kapitał po 2-6 miesiącach."
    },
    {
        "id": 7,
        "lecture": 1,
        "question": "W jaki sposób mogą być zawarte koszty transakcji na rynkach finansowych?",
        "options": [
            "Tylko w prowizji brokera",
            "W różnicy cen kupna i sprzedaży (spread) lub w prowizji za transakcję",
            "Wyłącznie w podatku dochodowym",
            "Nie ma żadnych kosztów transakcyjnych przy handlu walutami"
        ],
        "answer": 1,
        "explanation": "Koszty transakcyjne na giełdzie i Forex to głównie spread (różnica bid/ask) oraz prowizje (commission) pobierane przez brokera."
    },
    {
        "id": 8,
        "lecture": 1,
        "question": "Które rynki finansowe są wymienione w Wykładzie 1 jako miejsca podejmowania decyzji inwestycyjnych?",
        "options": [
            "Akcji, walutowy (Forex), towarowy, obligacji",
            "Nieruchomości, dzieł sztuki, aktywów kryptowalutowych",
            "Jedynie GPW w Warszawie i rynek kontraktów na miedź",
            "Rynki wyłącznie pozagiełdowe i prywatne transakcje pożyczkowe"
        ],
        "answer": 0,
        "explanation": "Wykład wymienia rynek akcji (np. Apple, KGHM), walutowy (EURUSD), towarowy (ropa, złoto) oraz obligacji (WIBOR/stopy procentowe)."
    },
    {
        "id": 9,
        "lecture": 2,
        "question": "Które z poniższych zdań stanowi jedno z trzech podstawowych założeń analizy technicznej?",
        "options": [
            "Rynek nie jest efektywny i wymaga ciągłej analizy fundamentalnej.",
            "Historia się powtarza.",
            "Ceny poruszają się w sposób całkowicie losowy (błądzenie losowe).",
            "Zmienność wolumenu nie ma znaczenia w trendzie."
        ],
        "answer": 1,
        "explanation": "Trzy podstawowe założenia AT to: 1. Rynek dyskontuje wszystko, 2. Ceny podlegają trendom, 3. Historia się powtarza."
    },
    {
        "id": 10,
        "lecture": 2,
        "question": "Jak w analizie technicznej interpretuje się pierwszą zasadę dynamiki Newtona w odniesieniu do cen?",
        "options": [
            "Ceny zawsze dążą do stanu równowagi (trendu bocznego).",
            "Większe przyspieszenie zmian cen oznacza większy wolumen.",
            "Trend wykazuje silniejszą tendencję do kontynuacji swojego biegu niż do jego zmiany.",
            "Ceny spadają szybciej niż rosną ze względu na grawitację rynku."
        ],
        "answer": 2,
        "explanation": "Zasada 'ceny podlegają trendom' zakłada, że istniejący trend będzie kontynuowany, dopóki nie pojawią się wyraźne sygnały odwrócenia."
    },
    {
        "id": 11,
        "lecture": 2,
        "question": "Co charakteryzuje świecę japońską typu 'doji' (dodżi)?",
        "options": [
            "Posiada bardzo długi korpus stanowiący co najmniej 2/3 całej świecy.",
            "Jej cena otwarcia jest równa cenie zamknięcia.",
            "Nie posiada cieni, tylko sam korpus.",
            "Jest to zawsze świeca wzrostowa o białym korpusie."
        ],
        "answer": 1,
        "explanation": "Świeca doji charakteryzuje się brakiem lub minimalnym rozmiarem korpusu, co oznacza, że cena otwarcia i zamknięcia są identyczne."
    },
    {
        "id": 12,
        "lecture": 2,
        "question": "Który z poniższych wykresów nie posiada tradycyjnej osi czasu?",
        "options": [
            "Wykres liniowy",
            "Wykres słupkowy (OHLC)",
            "Wykres świecowy",
            "Wykres punktowo-symboliczny"
        ],
        "answer": 3,
        "explanation": "Wykres punktowo-symboliczny (Point & Figure) nie posiada osi czasu, rejestruje jedynie same zmiany cen (kolumny X dla wzrostów i O dla spadków)."
    },
    {
        "id": 13,
        "lecture": 2,
        "question": "Jak na rynku akcji interpretuje się malejący wolumen w trendzie wzrostowym?",
        "options": [
            "Jako potwierdzenie siły i stabilności trendu.",
            "Jako zapowiedź przyspieszenia wzrostów cen.",
            "Jako sygnał słabości trendu i jego rychłego zakończenia.",
            "Wolumen na rynku akcji nie ma żadnego znaczenia interpretacyjnego."
        ],
        "answer": 2,
        "explanation": "W trendzie wzrostowym rosnący wolumen potwierdza trend, a malejący wolumen świadczy o braku zaangażowania kupujących i słabości trendu."
    },
    {
        "id": 14,
        "lecture": 2,
        "question": "W jaki sposób klasyfikuje się świece w podziale trójdzielnym przedstawionym na wykładzie 2?",
        "options": [
            "Świece marubozu, młot, wisielec.",
            "Długie korpusy (1/3), szpulki (2/3), doji (3/3).",
            "Świece dzienne, godzinowe, minutowe.",
            "Cienie dolne, cienie górne, korpusy."
        ],
        "answer": 1,
        "explanation": "Slajdy dzielą świece na trzy grupy: długie korpusy (1/3), szpulki (2/3) oraz doji (3/3)."
    },
    {
        "id": 15,
        "lecture": 2,
        "question": "Na czym polega 'fraktalna natura notowań giełdowych'?",
        "options": [
            "Wykresy o różnej okresowości (np. 5 min i 1 dzień) wyglądają podobnie, co pozwala na stosowanie tych samych metod analizy.",
            "Ceny zawsze poruszają się w idealnych ułamkach matematycznych.",
            "Ceny powracają do swojej średniej po ułamku sekundy.",
            "Wykresy są niemożliwe do analizy bez znajomości geometrii fraktalnej Benoita Mandelbrota."
        ],
        "answer": 0,
        "explanation": "Fraktalność notowań oznacza samopodobieństwo wykresów na różnych interwałach czasowych, dzięki czemu te same narzędzia AT działają na wykresie M5, H1 czy D1."
    },
    {
        "id": 16,
        "lecture": 2,
        "question": "Kto według japońskiej tradycji wynalazł w XVIII wieku analizę świecową i handlował ryżem?",
        "options": [
            "Steve Nison",
            "Munehisa Homma",
            "Hideyoshi Toyotomi",
            "Tokugawa Ieyasu"
        ],
        "answer": 1,
        "explanation": "Munehisa Homma, legendarny japoński kupiec ryżu z XVIII wieku, uważany jest za ojca wykresów świecowych."
    },
    {
        "id": 17,
        "lecture": 3,
        "question": "Ile punktów (dołków) potrzeba minimalnie, aby wyznaczyć 'wstępną linię trendu wzrostowego'?",
        "options": [
            "Jeden punkt",
            "Dwa punkty",
            "Trzy punkty",
            "Cztery punkty"
        ],
        "answer": 1,
        "explanation": "Aby wyznaczyć wstępną linię trendu (prostą), potrzebne są co najmniej 2 punkty (dołki dla trendu wzrostowego, szczyty dla spadkowego)."
    },
    {
        "id": 18,
        "lecture": 3,
        "question": "Kiedy wstępna linia trendu zostaje uznana za potwierdzoną?",
        "options": [
            "Po zamknięciu kolejnej świecy powyżej tej linii.",
            "Gdy cena odbije się od niej po raz trzeci.",
            "Gdy wolumen obrotów wzrośnie o ponad 50%.",
            "Gdy linia trendu trwa dłużej niż 10 dni."
        ],
        "answer": 1,
        "explanation": "Wstępna linia trendu zostaje potwierdzona, gdy cena dotknie jej i odbije się od niej po raz trzeci."
    },
    {
        "id": 19,
        "lecture": 3,
        "question": "Co oznacza filtr ceny w kontekście przełamania linii trendu?",
        "options": [
            "Wymóg, aby cena przekroczyła linię trendu o określony procent (np. 1%) w cenach zamknięcia.",
            "Ograniczenie transakcji tylko do instrumentów o niskiej cenie.",
            "Ignorowanie przełamań, które nastąpiły przy niskim wolumenie.",
            "Konieczność utrzymywania się ceny poniżej linii przez 2 dni."
        ],
        "answer": 0,
        "explanation": "Filtr ceny to kryterium wymagające przekroczenia linii trendu o określony poziom (np. 1% ceny zamknięcia), aby wyeliminować fałszywe naruszenia."
    },
    {
        "id": 20,
        "lecture": 3,
        "question": "Zgodnie z zasadą wachlarza, kiedy następuje wiarygodny sygnał odwrócenia trendu?",
        "options": [
            "Po przełamaniu pierwszej linii wachlarza.",
            "Po przełamaniu drugiej linii wachlarza.",
            "Po przełamaniu trzeciej linii wachlarza.",
            "Gdy wszystkie linie wachlarza zaczną się krzyżować."
        ],
        "answer": 2,
        "explanation": "Zasada wachlarza mówi, że przełamanie trzeciej linii wachlarza stanowi wiarygodny sygnał odwrócenia trendu."
    },
    {
        "id": 21,
        "lecture": 3,
        "question": "Jak klasyfikuje się stopnie trendu ze względu na czas ich trwania?",
        "options": [
            "Trend sekundowy, minutowy, godzinowy.",
            "Trend główny, trend średniookresowy (wtórny) i trend krótkookresowy.",
            "Trend dzienny, tygodniowy, miesięczny.",
            "Trend makro, branżowy i mikro."
        ],
        "answer": 1,
        "explanation": "W analizie technicznej wyróżnia się 3 podstawowe stopnie: trend główny (miesiące/lata), średniookresowy (tygodnie/miesiące) i krótkookresowy (dni/tygodnie)."
    },
    {
        "id": 22,
        "lecture": 3,
        "question": "Ile wynosi typowa korekta ruchu cen w trendzie według poziomów Fibonacciego w teorii fal Elliotta?",
        "options": [
            "1/3 (33.3%) i 2/3 (66.6%)",
            "38.2% i 61.8%",
            "37.5% (3/8) i 62.5% (5/8)",
            "Zawsze dokładnie 50%"
        ],
        "answer": 1,
        "explanation": "W teorii fal Elliotta typowe korekty odpowiadają współczynnikom Fibonacciego, czyli 38.2% oraz 61.8%."
    },
    {
        "id": 23,
        "lecture": 3,
        "question": "Ile wynosi typowa głębokość korekty w teorii Dow'a?",
        "options": [
            "1/3 (33.3%) i 2/3 (66.6%)",
            "38.2% i 61.8%",
            "37.5% i 62.5%",
            "20% i 80%"
        ],
        "answer": 0,
        "explanation": "Teoria Dow'a zakłada, że korekta wtórna znosi zazwyczaj od 1/3 (33.3%) do 2/3 (66.6%) poprzedniego ruchu."
    },
    {
        "id": 24,
        "lecture": 3,
        "question": "Które z poniższych twierdzeń opisuje psychologię poziomu wsparcia (dołka)?",
        "options": [
            "Posiadacze krótkich pozycji chcą odkupić aktywa ze stratą przy powrocie do dołka.",
            "Uczestnicy bez pozycji oraz posiadacze pozycji długich i krótkich chcą kupować przy powrocie ceny do dołka, co generuje popyt.",
            "Wszyscy inwestorzy panikują i sprzedają przy dotknięciu wsparcia.",
            "Poziom wsparcia jest wyznaczany wyłącznie przez zlecenia stop loss funduszy hedgingowych."
        ],
        "answer": 1,
        "explanation": "Inwestorzy z długimi pozycjami chcą dokupić więcej, spóźnieni chcą kupić po dobrej cenie, a posiadający pozycje krótkie chcą zamknąć je bez strat przy powrocie do dołka. Wspólne działania generują popyt."
    },
    {
        "id": 25,
        "lecture": 3,
        "question": "Jakie proporcje zniesienia (korekty) przypisuje się teorii W. D. Ganna?",
        "options": [
            "38.2% i 61.8%",
            "3/8 (37.5%) i 5/8 (62.5%)",
            "50% i 100%",
            "1/3 (33.3%) i 2/3 (66.6%)"
        ],
        "answer": 1,
        "explanation": "Teoria Ganna zakłada podział ruchu na ósme części, stąd zniesienia 3/8 (37.5%) oraz 5/8 (62.5%) jako kluczowe."
    },
    {
        "id": 26,
        "lecture": 3,
        "question": "Co dzieje się ze strefą oporu po jej skutecznym przełamaniu przez ceny?",
        "options": [
            "Przestaje całkowicie istnieć i nie ma znaczenia w przyszłości.",
            "Ulega odwróceniu ról i staje się strefą wsparcia.",
            "Natychmiast generuje sygnał do otwarcia pozycji krótkiej.",
            "Powoduje automatyczny spadek wolumenu obrotów do zera."
        ],
        "answer": 1,
        "explanation": "Zasada odwrócenia ról (zasada wzajemności) mówi, że przełamany opór staje się wsparciem, a przełamane wsparcie staje się oporem."
    },
    {
        "id": 27,
        "lecture": 4,
        "question": "Jak definiuje się lukę cenową (lukę otwarcia)?",
        "options": [
            "Sytuację, w której wolumen obrotów spada do zera w ciągu dnia.",
            "Obszar na wykresie, w którym cena otwarcia bieżącej sesji jest wyższa od maksimum lub niższa od minimum sesji poprzedniej, przez co nie zawarto tam transakcji.",
            "Różnicę między ceną otwarcia a zamknięcia tej samej sesji.",
            "Różnicę między cenami kupna i sprzedaży u brokera (spread)."
        ],
        "answer": 1,
        "explanation": "Luka otwarcia powstaje, gdy cena otwarcia sesji leży poza zakresem (Low-High) poprzedniej sesji, tworząc pustą przestrzeń bez transakcji."
    },
    {
        "id": 28,
        "lecture": 4,
        "question": "Które z poniższych to rodzaje luk cenowych wyróżniane w zależności od ich umiejscowienia w trendzie?",
        "options": [
            "Luka kupna, luka sprzedaży, luka neutralna",
            "Luka startu, luka ucieczki, luka wyczerpania",
            "Luka dzienna, luka tygodniowa, luka roczna",
            "Luka rzeczywista, luka pozorna, luka wsteczna"
        ],
        "answer": 1,
        "explanation": "Wyróżniamy trzy typowe luki w trendzie: lukę startu (wybicia), lukę ucieczki (kontynuacji) oraz lukę wyczerpania (końca trendu)."
    },
    {
        "id": 29,
        "lecture": 4,
        "question": "Który autor spopularyzował na Zachodzie japońskie wykresy świecowe około 1990 roku?",
        "options": [
            "Munehisa Homma",
            "Steve Nison",
            "John J. Murphy",
            "Charles Dow"
        ],
        "answer": 1,
        "explanation": "Steve Nison jest uznawany za popularyzatora świec japońskich w świecie zachodnim dzięki swojej książce wydanej około 1990 roku."
    },
    {
        "id": 30,
        "lecture": 4,
        "question": "Jaka jest charakterystyczna budowa formacji młota?",
        "options": [
            "Długi korpus z bardzo krótkimi cieniami.",
            "Mały korpus (biały lub czarny) na górze i długi dolny cień (co najmniej dwukrotnie dłuższy od korpusu).",
            "Długi cień górny i brak cienia dolnego.",
            "Brak korpusu (cena otwarcia równa cenie zamknięcia) i bardzo długi cień górny."
        ],
        "answer": 1,
        "explanation": "Młot posiada mały korpus umiejscowiony w górnej części zakresu i dolny cień o długości co najmniej dwukrotności korpusu."
    },
    {
        "id": 31,
        "lecture": 4,
        "question": "Czym charakteryzuje się formacja świecowa 'spadająca gwiazda'?",
        "options": [
            "Sygnalizuje odwrócenie trendu spadkowego.",
            "Posiada długi dolny cień i brak cienia górnego.",
            "Występuje po trendzie wzrostowym, posiada długi górny cień, mały korpus na dole i brak (lub minimalny) cień dolny.",
            "Składa się z trzech kolejnych białych świec."
        ],
        "answer": 2,
        "explanation": "Spadająca gwiazda to formacja odwrócenia trendu wzrostowego z długim cieniem górnym i małym korpusem blisko minimum sesji."
    },
    {
        "id": 32,
        "lecture": 4,
        "question": "W formacji 'objęcia bessy' (bearish engulfing) w trendzie wzrostowym:",
        "options": [
            "Czarna świeca jest w całości objęta przez mały korpus kolejnej białej świecy.",
            "Druga świeca (czarna) swoim korpusem w całości obejmuje korpus pierwszej (białej) świecy.",
            "Trzy kolejne czarne świece otwierają się wewnątrz poprzednich korpusów.",
            "Druga świeca jest doji i występuje luka cenowa z obu stron."
        ],
        "answer": 1,
        "explanation": "W objęciu bessy duży czarny korpus drugiej świecy całkowicie zakrywa (obejmuje) mniejszy biały korpus pierwszej świecy."
    },
    {
        "id": 33,
        "lecture": 4,
        "question": "Która z poniższych formacji świecowych składa się z TRZECH świec?",
        "options": [
            "Młot",
            "Objęcie hossy",
            "Gwiazda poranna",
            "Harami wzrostowe"
        ],
        "answer": 2,
        "explanation": "Gwiazda poranna składa się z trzech świec: 1. długa czarna, 2. mała świeca (gwiazda) z luką w dół, 3. długa biała świeca rosnąca."
    },
    {
        "id": 34,
        "lecture": 4,
        "question": "Czym różni się formacja 'porzuconego dziecka' (abandoned baby) od klasycznej gwiazdy porannej lub wieczornej?",
        "options": [
            "Kolor środkowej świecy musi być czerwony.",
            "Środkowa świeca (doji) jest całkowicie oddzielona lukami cenowymi (jej cienie nie nakładają się na sąsiednie świece).",
            "Nie wymaga wcześniejszego trendu.",
            "Składa się z pięciu świec zamiast trzech."
        ],
        "answer": 1,
        "explanation": "Porzucone dziecko to rzadka i silna formacja, gdzie środkowa świeca (doji) jest całkowicie odizolowana lukami z lewej i prawej strony."
    },
    {
        "id": 35,
        "lecture": 4,
        "question": "Jaka jest wymowa formacji 'trzech białych żołnierzy'?",
        "options": [
            "Ostrzeżenie przed gwałtownym spadkiem (przebicie wsparcia).",
            "Silna formacja odwrócenia trendu spadkowego (sygnał kupna).",
            "Formacja kontynuacji trendu spadkowego o niskiej skuteczności.",
            "Neutralna konsolidacja bez wpływu na ceny."
        ],
        "answer": 1,
        "explanation": "Trzech białych żołnierzy to silna formacja odwrócenia trendu spadkowego, składająca się z trzech kolejnych długich białych świec."
    },
    {
        "id": 36,
        "lecture": 5,
        "question": "Która formacja cenowa jest uznawana w literaturze za najpewniejszą formację odwrócenia trendu?",
        "options": [
            "Formacja podwójnego szczytu",
            "Formacja spodka",
            "Formacja głowy i ramion (RGR)",
            "Formacja V"
        ],
        "answer": 2,
        "explanation": "Klasyczna formacja głowy i ramion (RGR) jest uznawana za najpewniejszą i najbardziej wiarygodną formację odwrócenia trendu wzrostowego."
    },
    {
        "id": 37,
        "lecture": 5,
        "question": "Jak zachowuje się wolumen obrotów w poszczególnych fazach tworzenia formacji RGR?",
        "options": [
            "Wolumen jest stały przez cały czas tworzenia formacji.",
            "Największy na lewym ramieniu, mniejszy na głowie, a najmniejszy na prawym ramieniu.",
            "Najmniejszy na lewym ramieniu, a największy na prawym ramieniu.",
            "Wolumen rośnie gwałtownie tylko przy tworzeniu głowy."
        ],
        "answer": 1,
        "explanation": "Klasyczna struktura wolumenu w RGR wykazuje spadek aktywności w kolejnych szczytach: najwyższy wolumen na lewym ramieniu, mniejszy przy głowie, najniższy na prawym ramieniu."
    },
    {
        "id": 38,
        "lecture": 5,
        "question": "Jaka jest kluczowa różnica między formacją RGR a odwróconą głową i ramionami (oRGR)?",
        "options": [
            "oRGR występuje na szczycie trendu wzrostowego.",
            "W oRGR wolumen obrotów musi być bardzo duży przy odbiciu i wzroście od głowy (popyt musi wykazać siłę).",
            "oRGR nie posiada linii szyi.",
            "oRGR zapowiada kontynuację trendu spadkowego."
        ],
        "answer": 1,
        "explanation": "W oRGR, która odwraca trend spadkowy, kluczowe jest zaangażowanie popytu – stąd wymóg wysokiego wolumenu przy ruchu w górę od głowy."
    },
    {
        "id": 39,
        "lecture": 5,
        "question": "Co wykazał raport Banku Rezerwy Federalnej z 1995 roku zatytułowany 'Formacja głowy i ramion to nie ułuda'?",
        "options": [
            "Wykazał, że formacje wykresów są bezużyteczne na nowoczesnych rynkach.",
            "Udowodnił, że formacja RGR przynosi statystycznie istotne zyski, co przeczy hipotezie rynku efektywnego.",
            "Wykazał, że formacja RGR działa tylko na rynku towarowym ryżu.",
            "Zalecił stosowanie wyłącznie wskaźników makroekonomicznych zamiast wykresów."
        ],
        "answer": 1,
        "explanation": "Raport Fed z 1995 r. potwierdził naukowo skuteczność formacji RGR, wykazując generowanie zysków ponadprzeciętnych, co podważa teorię rynku efektywnego."
    },
    {
        "id": 40,
        "lecture": 5,
        "question": "Która z poniższych formacji zalicza się do formacji kontynuacji trendu?",
        "options": [
            "Głowa z ramionami",
            "Podwójny szczyt",
            "Flaga",
            "Spodek"
        ],
        "answer": 2,
        "explanation": "Flaga jest klasyczną formacją kontynuacji trendu, oznaczającą chwilowy odpoczynek ceny w silnym ruchu."
    },
    {
        "id": 41,
        "lecture": 5,
        "question": "Ile punktów zwrotnych na wykresie potrzeba minimalnie, aby poprawnie wyznaczyć formację trójkąta?",
        "options": [
            "Dwa punkty",
            "Trzy punkty",
            "Cztery punkty (po dwa na każdą linię)",
            "Sześć punktów"
        ],
        "answer": 2,
        "explanation": "Do narysowania trójkąta (dwóch zbieżnych linii) potrzebne są co najmniej 4 punkty (2 dołki na linię wsparcia i 2 szczyty na linię oporu). W praktyce często jest ich 6."
    },
    {
        "id": 42,
        "lecture": 5,
        "question": "Jak zachowuje się wolumen obrotu podczas kształtowania się formacji flagi lub chorągiewki?",
        "options": [
            "Wolumen rośnie przez cały czas jej trwania.",
            "Wolumen gwałtownie spada w trakcie formowania się wzoru i rośnie silnie przy wybiciu.",
            "Wolumen pozostaje bez zmian.",
            "Wolumen spada tylko w momencie wybicia."
        ],
        "answer": 1,
        "explanation": "Formacje te charakteryzują się silnym spadkiem wolumenu w trakcie konsolidacji, po czym następuje skok wolumenu przy wybiciu z formacji."
    },
    {
        "id": 43,
        "lecture": 5,
        "question": "Jaki jest spodziewany minimalny zasięg ruchu ceny po wybiciu z formacji flagi?",
        "options": [
            "Szerokość samej flagi.",
            "Połowa wysokości całego wykresu.",
            "Długość ruchu cenowego poprzedzającego powstanie flagi (tzw. masztu).",
            "Nie da się określić minimalnego zasięgu wybicia."
        ],
        "answer": 2,
        "explanation": "Minimalny zasięg docelowy wybicia z flagi/chorągiewki mierzy się odkładając wysokość masztu (silnego ruchu przed flagą) od miejsca wybicia."
    },
    {
        "id": 44,
        "lecture": 5,
        "question": "Co zapowiada klin zniżkujący, a co klin zwyżkujący?",
        "options": [
            "Klin zniżkujący zapowiada spadki, a zwyżkujący wzrosty.",
            "Klin zniżkujący zapowiada kontynuację trendu wzrostowego (jest to formacja prowzrostowa), a klin zwyżkujący zapowiada kontynuację trendu spadkowego (prospadkowa).",
            "Oba kliny zawsze zapowiadają odwrócenie trendu na trend boczny.",
            "Kliny są formacjami wyłącznie horyzontalnymi bez wpływu na trend."
        ],
        "answer": 1,
        "explanation": "Klin zniżkujący (opadający) ma wymowę prowzrostową (wybicie w górę), a klin zwyżkujący (rosnący) ma wymowę prospadkową."
    },
    {
        "id": 45,
        "lecture": 5,
        "question": "Jaki jest punkt wspólny zbieżnych linii trójkąta (Apex) z technicznego punktu widzenia po wybiciu?",
        "options": [
            "Punkt ten nie ma żadnego znaczenia.",
            "Działa w przyszłości jako istotna linia wsparcia lub oporu.",
            "Oznacza bezwzględny koniec trwania całej spółki.",
            "Wyznacza optymalny moment na wypłatę dywidendy."
        ],
        "answer": 1,
        "explanation": "Wierzchołek trójkąta (Apex) po wybiciu cen bardzo często działa jako długookresowe wsparcie lub opór dla ruchów powrotnych."
    },
    {
        "id": 46,
        "lecture": 5,
        "question": "Jaka formacja charakteryzuje się płaską linią oporu (górną) i rosnącymi dołkami (dolną)?",
        "options": [
            "Trójkąt zniżkujący",
            "Trójkąt zwyżkujący",
            "Trójkąt symetryczny",
            "Klin zniżkujący"
        ],
        "answer": 1,
        "explanation": "Trójkąt zwyżkujący ma płaską barierę podażową (opór) i stopniowo wznoszące się dołki (popyt wykazuje coraz większą determinację)."
    },
    {
        "id": 47,
        "lecture": 5,
        "question": "Co jest charakterystyczne dla formacji spodka (saucer)?",
        "options": [
            "Bardzo gwałtowny wzrost i spadek wolumenu w jeden dzień.",
            "Jest to formacja długookresowa (trwająca wiele miesięcy lub lat), łagodnie zaokrąglona na dnie.",
            "Zawsze występuje wyłącznie na parach walutowych.",
            "Składa się dokładnie z trzech świec doji obok siebie."
        ],
        "answer": 1,
        "explanation": "Formacja spodka reprezentuje powolne i długoterminowe odwrócenie trendu spadkowego w wzrostowy, tworząc charakterystyczny łuk (dno)."
    },
    {
        "id": 48,
        "lecture": 6,
        "question": "Czy średnia ruchoma (krocząca) służy do prognozowania przyszłych cen?",
        "options": [
            "Tak, jej nachylenie wskazuje dokładną cenę za 10 okresów.",
            "Nie, średnia ruchoma jedynie odzwierciedla (pokazuje) istniejący trend i z natury rzeczy jest spóźniona do cen bieżących.",
            "Tak, ale tylko średnia wykładnicza (EMA) posiada właściwości prognostyczne.",
            "Średnia prognozuje ceny wyłącznie w trendzie bocznym."
        ],
        "answer": 1,
        "explanation": "Średnie ruchome są wskaźnikami podążającymi za trendem (lagging) – wygładzają wykres i pokazują trend, ale nie prognozują ruchów cen w przyszłość."
    },
    {
        "id": 49,
        "lecture": 6,
        "question": "Jak oblicza się cenę typową (typical price) wykorzystywaną czasem do kalkulacji wskaźników?",
        "options": [
            "(Open + Close) / 2",
            "(High + Low + Close) / 3",
            "(High + Low + Close + Close) / 4",
            "(High + Low) / 2"
        ],
        "answer": 1,
        "explanation": "Cena typowa (Typical Price) to średnia arytmetyczna z ceny najwyższej, najniższej i zamknięcia danego okresu: (H + L + C) / 3."
    },
    {
        "id": 50,
        "lecture": 6,
        "question": "Która średnia ruchoma reaguje najszybciej na nagłe zmiany cen bieżących?",
        "options": [
            "Prosta średnia ruchoma (SMA)",
            "Wykładnicza średnia ruchoma (EMA)",
            "Średnia geometryczna",
            "Wszystkie średnie reagują w identycznym tempie"
        ],
        "answer": 1,
        "explanation": "Średnie EMA i WMA nadają większą wagę najnowszym danym, przez co reagują na zmiany cen szybciej niż prosta SMA."
    },
    {
        "id": 51,
        "lecture": 6,
        "question": "W metodzie podwójnego przecięcia średnich (np. 5 i 20-dniowej), kiedy pojawia się sygnał kupna?",
        "options": [
            "Gdy dłuższa średnia (20-dniowa) przecina od dołu krótszą średnią (5-dniową).",
            "Gdy krótsza (szybsza) średnia przecina od dołu dłuższą (wolniejszą) średnią.",
            "Gdy cena przecina średnią 20-dniową.",
            "Gdy obie średnie zaczynają biec poziomo."
        ],
        "answer": 1,
        "explanation": "Sygnał kupna powstaje, gdy szybsza średnia (np. 5-dniowa) przecina wolniejszą (np. 20-dniową) od dołu."
    },
    {
        "id": 52,
        "lecture": 6,
        "question": "Jak są skonstruowane i oddalone Wstęgi Bollingera?",
        "options": [
            "Są oddalone o stałą odległość procentową (np. 3%) od średniej ruchomej.",
            "Są oddalone o 2 odchylenia standardowe od średniej prostej SMA(20).",
            "Są wyznaczane przez połączenie najwyższych cen otwarcia z ostatnich 14 dni.",
            "Są oddalone o 1 odchylenie standardowe od ceny zamknięcia."
        ],
        "answer": 1,
        "explanation": "Wstęgi Bollingera składają się ze średniej (zazwyczaj SMA 20) oraz górnej i dolnej wstęgi oddalonej o 2 odchylenia standardowe, co dopasowuje je do zmienności rynku."
    },
    {
        "id": 53,
        "lecture": 6,
        "question": "Jaki procent cen teoretycznie powinien znajdować się pomiędzy wstęgami Bollingera?",
        "options": [
            "50%",
            "68%",
            "95%",
            "99%"
        ],
        "answer": 2,
        "explanation": "Zgodnie z rozkładem statystycznym, przy odchyleniu 2 sigma, wewnątrz wstęg powinno zawierać się około 95% cen."
    },
    {
        "id": 54,
        "lecture": 6,
        "question": "Czym różnią się Koperty (Envelopes) od Wstęg Bollingera?",
        "options": [
            "Koperty są oparte na średniej wykładniczej, a Wstęgi na ważonej.",
            "Koperty mają stałe odchylenie procentowe (np. 3%) od średniej, podczas gdy odległość Wstęg Bollingera dostosowuje się do zmienności za pomocą odchylenia standardowego.",
            "Koperty służą tylko do prognozowania cen złota.",
            "Koperty nie mają linii środkowej."
        ],
        "answer": 1,
        "explanation": "Koperty mają stałe, sztywne pasmo (np. +/- 3%), podczas gdy wstęgi Bollingera rozszerzają się i zwężają wraz ze zmiennością mierzoną odchyleniem standardowym."
    },
    {
        "id": 55,
        "lecture": 6,
        "question": "Dlaczego analitycy wolą stosować średnie ruchome na komputerach zamiast ręcznej analizy formacji?",
        "options": [
            "Ponieważ średnie są zawsze 100% zyskowne.",
            "Analiza formacji cenowych jest subiektywna i trudna do zaprogramowania, natomiast średnie ruchome są matematycznie precyzyjne i łatwe do zautomatyzowania.",
            "Średnie eliminują konieczność płacenia prowizji giełdowych.",
            "Średnie nie wymagają pobierania danych historycznych."
        ],
        "answer": 1,
        "explanation": "Subiektywizm rysowania formacji utrudnia ich testowanie komputerowe. Średnie ruchome są obiektywne – dają konkretne wartości liczbowe, co pozwala na pełny backtesting."
    },
    {
        "id": 56,
        "lecture": 7,
        "question": "Jaki jest wzór na addytywną postać wskaźnika impetu (Momentum)?",
        "options": [
            "M = P / Px",
            "M = P - Px",
            "M = 100 * P / Px",
            "M = EMA(12) - EMA(26)"
        ],
        "answer": 1,
        "explanation": "Postać addytywna to różnica cen: M = P - Px, gdzie P to ostatnia cena zamknięcia, a Px to cena zamknięcia sprzed x dni."
    },
    {
        "id": 57,
        "lecture": 7,
        "question": "Jak interpretuje się spadek linii impetu (w postaci ROC), gdy jej wartość wciąż znajduje się powyżej 100?",
        "options": [
            "Ceny na rynku zaczęły gwałtownie spadać.",
            "Rynek wszedł w trend horyzontalny.",
            "Nastąpiło spowolnienie tempa wzrostu cen, jednak ceny wciąż rosną.",
            "Jest to fałszywy sygnał i należy go zignorować."
        ],
        "answer": 2,
        "explanation": "Powyżej linii 100 spadek wskaźnika oznacza, że ceny wciąż rosną, ale wolniej niż wcześniej (zmniejsza się dynamika wzrostu)."
    },
    {
        "id": 58,
        "lecture": 7,
        "question": "Z jakich elementów składa się popularny wskaźnik MACD(26,12,9)?",
        "options": [
            "Z różnicy SMA(12) i SMA(26) oraz linii sygnałowej SMA(9).",
            "Z linii MACD = EMA(12) - EMA(26) oraz linii sygnałowej (Signal Line) będącej średnią EMA(9) z linii MACD.",
            "Z trzech prostych średnich ruchomych o okresach 26, 12 i 9 dni.",
            "Z wskaźnika RSI i oscylatora stochastycznego."
        ],
        "answer": 1,
        "explanation": "Linia MACD to różnica wykładniczych średnich EMA(12) - EMA(26), a linia sygnałowa to EMA(9) wyliczona z samej linii MACD."
    },
    {
        "id": 59,
        "lecture": 7,
        "question": "Jakie są standardowe strefy wykupienia i wyprzedania dla wskaźnika RSI (Relative Strength Index)?",
        "options": [
            "Wykupienie >80, wyprzedanie <20",
            "Wykupienie >70, wyprzedanie <30",
            "Wykupienie >100, wyprzedanie <-100",
            "Wykupienie >50, wyprzedanie <50"
        ],
        "answer": 1,
        "explanation": "Dla RSI standardowymi strefami skrajnymi są poziomy 70 (wykupienie) oraz 30 (wyprzedanie)."
    },
    {
        "id": 60,
        "lecture": 7,
        "question": "Jaki jest wzór na linię %K w szybkim oscylatorze stochastycznym?",
        "options": [
            "%K = 100 * (C - L14) / (H14 - L14)",
            "%K = EMA(14) - EMA(3)",
            "%K = 100 * (H14 - C) / (H14 - L14)",
            "%K = (C - MA(14)) / StdDev"
        ],
        "answer": 0,
        "explanation": "Wzór na %K to: 100 * (C - L14) / (H14 - L14), gdzie C to cena zamknięcia, a L14/H14 to odpowiednio najniższa i najwyższa cena z ostatnich 14 okresów."
    },
    {
        "id": 61,
        "lecture": 7,
        "question": "Jakie strefy wykupienia i wyprzedania są standardowo stosowane w oscylatorze stochastycznym?",
        "options": [
            "Wykupienie >70, wyprzedanie <30",
            "Wykupienie >80, wyprzedanie <20",
            "Wykupienie >90, wyprzedanie <10",
            "Wykupienie >50, wyprzedanie <50"
        ],
        "answer": 1,
        "explanation": "Dla oscylatora stochastycznego strefy skrajne przyjmuje się zazwyczaj na poziomach 80 (wykupienie) i 20 (wyprzedanie)."
    },
    {
        "id": 62,
        "lecture": 7,
        "question": "Co oznacza pojęcie dywergencji w analizie technicznej?",
        "options": [
            "Sytuację, gdy ceny i oscylator rosną w tym samym tempie.",
            "Przecięcie średniej kroczącej przez wykres ceny.",
            "Rozbieżność kierunku ruchu cen i wskaźnika (np. cena tworzy nowy wyższy szczyt, a oscylator tworzy szczyt niższy), co zapowiada odwrócenie trendu.",
            "Różnicę między wolumenem a wartością obrotu."
        ],
        "answer": 2,
        "explanation": "Dywergencja to brak potwierdzenia nowego ekstremum cenowego przez oscylator, co jest silnym sygnałem ostrzegawczym przed zmianą trendu."
    },
    {
        "id": 63,
        "lecture": 7,
        "question": "Jak oblicza się wskaźnik RSI w oparciu o parametry 'a' i 'b'?",
        "options": [
            "RSI = 100 * (a / b)",
            "RSI = 100 - (100 / (1 + a/b))",
            "RSI = 100 - (100 / (1 - a/b))",
            "RSI = (a - b) / (a + b) * 100"
        ],
        "answer": 1,
        "explanation": "Wzór to RSI = 100 - (100 / (1 + RS)), gdzie RS = a/b (a - średnia zysków z dni wzrostowych, b - średnia strat z dni spadkowych)."
    },
    {
        "id": 64,
        "lecture": 7,
        "question": "Czym różni się wolny oscylator stochastyczny od szybkiego?",
        "options": [
            "Wolny oscylator stochastyczny ma okres 28 dni zamiast 14.",
            "W wolnym oscylatorze linia %K jest wygładzana jako 3-okresowa średnia ruchoma z szybkiego %D, co odfiltrowuje szum.",
            "Wolny oscylator stochastyczny nie ma linii %D.",
            "Szybki oscylator stochastyczny liczy się wyłącznie dla cen zamknięcia."
        ],
        "answer": 1,
        "explanation": "W wolnym oscylatorze stochastycznym nową linią %K staje się dotychczasowa linia %D szybkiego oscylatora, co redukuje ilość fałszywych sygnałów."
    },
    {
        "id": 65,
        "lecture": 7,
        "question": "Jakie są cechy charakterystyczne wskaźnika Williamsa %R?",
        "options": [
            "Jest identyczny jak MACD.",
            "Jest podobny do oscylatora stochastycznego, lecz odnosi cenę zamknięcia do ceny maksymalnej zakresu.",
            "Działa tylko na wykresach miesięcznych.",
            "Nie ma ograniczonego zakresu wahań."
        ],
        "answer": 1,
        "explanation": "Williams %R mierzy siłę popytu odnosząc bieżącą cenę do szczytów z zadanego okresu (działa przeciwnie do Stochastic)."
    },
    {
        "id": 66,
        "lecture": 7,
        "question": "Jaki jest zakres wahań i typowe poziomy wykupienia/wyprzedania wskaźnika CCI?",
        "options": [
            "Zakres 0-100, strefy 70 i 30.",
            "Zakres jest nieograniczony (rzadko przekracza +/- 300), strefy wykupienia/wyprzedania to odpowiednio +100 i -100.",
            "Zakres 0-10, strefy 8 i 2.",
            "Zakres +/- 50, strefy +10 i -10."
        ],
        "answer": 1,
        "explanation": "CCI nie ma sztywnego ograniczenia, ale większość ruchu odbywa się w granicach +/- 300, a tradycyjne progi skrajne to +100 oraz -100."
    },
    {
        "id": 67,
        "lecture": 8,
        "question": "Który element w definicji kompletnego systemu inwestycyjnego odpowiada za Money Management (zarządzanie pieniędzmi)?",
        "options": [
            "Reguła kiedy zajmujemy pozycję.",
            "Reguła ile inwestujemy w daną pozycję (określenie wielkości pozycji).",
            "Reguła kiedy kończymy inwestycję i zamykamy pozycję.",
            "Wybór odpowiedniego instrumentu finansowego."
        ],
        "answer": 1,
        "explanation": "Money Management w systemie transakcyjnym odpowiada na pytanie 'jak dużo' (jaka jest wielkość pozycji w danej transakcji)."
    },
    {
        "id": 68,
        "lecture": 8,
        "question": "Ile wynosi zalecana i maksymalna wielkość ryzyka kapitału na pojedynczą transakcję?",
        "options": [
            "Maksymalnie 10%, zalecane 5%",
            "Maksymalnie 3%, a zwykle około 1%",
            "Zawsze dokładnie 5% kapitału",
            "Ryzyko powinno rosnąć wraz z kolejnymi przegranymi"
        ],
        "answer": 1,
        "explanation": "Wielkość 3% ryzyka kapitału to absolutne maksimum na pojedynczą transakcję, a standardowo zaleca się ryzykowanie około 1%."
    },
    {
        "id": 69,
        "lecture": 8,
        "question": "Jeżeli inwestor straci 50% swojego początkowego kapitału, ile procent musi zarobić z pozostałej kwoty, aby odrobić stratę?",
        "options": [
            "50% zysku",
            "75% zysku",
            "100% zysku",
            "150% zysku"
        ],
        "answer": 2,
        "explanation": "Matematyka kapitału: po stracie 50% zostaje nam połowa środków. Aby odzyskać kapitał początkowy, musimy podwoić tę kwotę, czyli osiągnąć 100% zysku."
    },
    {
        "id": 70,
        "lecture": 8,
        "question": "Jaki stosunek zysku do ryzyka (Take Profit / Stop Loss) uważa się za dobry przy planowaniu transakcji?",
        "options": [
            "Stosunek równy 1 (ryzykujemy tyle samo, ile chcemy zarobić).",
            "Dobrym stosunkiem jest 3, dopuszczalny jest również 2.",
            "Stosunek musi wynosić co najmniej 10.",
            "W tradingu nie planuje się stosunku zysku do ryzyka."
        ],
        "answer": 1,
        "explanation": "W tradingu zaleca się szukanie transakcji o korzystnej relacji zysku do ryzyka (R:R), gdzie oczekiwany zysk jest 3-krotnie (lub min. 2-krotnie) wyższy niż ryzykowana kwota."
    },
    {
        "id": 71,
        "lecture": 8,
        "question": "Co to jest 'paper trading'?",
        "options": [
            "Inwestowanie w kontrakty terminowe na papier i celulozę.",
            "Testowanie strategii w czasie rzeczywistym (live) przy użyciu wirtualnego konta (bez prawdziwych pieniędzy).",
            "Spisywanie wyników testów na kartce papieru.",
            "Inwestowanie na giełdzie wyłącznie przy pomocy zleceń telefonicznych."
        ],
        "answer": 1,
        "explanation": "Paper trading (inwestowanie na sucho) to testowanie strategii w czasie rzeczywistym na danych live przy użyciu wirtualnego kapitału."
    },
    {
        "id": 72,
        "lecture": 8,
        "question": "Co to jest 'Maximum Drawdown' (MDD)?",
        "options": [
            "Maksymalny zysk osiągnięty w danej transakcji.",
            "Największe historyczne obsunięcie kapitału (strata od szczytu do dołka na krzywej kapitału).",
            "Maksymalna wielkość pojedynczego zlecenia u brokera.",
            "Czas trwania najdłuższej zyskownej pozycji."
        ],
        "answer": 1,
        "explanation": "Maximum Drawdown (MDD) określa największy spadek wartości portfela od jego szczytu do dołka, co jest kluczową miarą ryzyka systemowego."
    },
    {
        "id": 73,
        "lecture": 8,
        "question": "Co nie jest elementem zarządzania pieniędzmi (Money Management) według wykładu 8?",
        "options": [
            "Określenie jak duża powinna być pozycja.",
            "Kontrola ryzyka, dywersyfikacja oraz wybór instrumentu inwestycyjnego.",
            "Wskaźnik R:R (stosunek zysku do straty).",
            "Określenie ryzyka procentowego na transakcję."
        ],
        "answer": 1,
        "explanation": "Slajd 18 wprost zaznacza, że zarządzanie pieniędzmi to NIE: nauka jak zamknąć zyskowną pozycję, dywersyfikacja, kontrola ryzyka, unikanie ryzyka, maksymalizacja skuteczności, wybór instrumentu, ani samo określenie ile można stracić."
    },
    {
        "id": 74,
        "lecture": 8,
        "question": "Przez jaki okres czasu zaleca się obserwować działanie strategii w trybie paper tradingu przed przejściem na realne konto w funduszach hedgingowych?",
        "options": [
            "1-2 tygodnie",
            "1-2 miesiące",
            "3-6 miesięcy",
            "Dokładnie rok"
        ],
        "answer": 2,
        "explanation": "Zgodnie z doświadczeniem autora wykładu, strategie w funduszach testowano na paper tradingu przez 3-6 miesięcy przed podjęciem decyzji o przejściu na prawdziwe środki."
    },
    {
        "id": 75,
        "lecture": 9,
        "question": "Który z etapów analizy fundamentalnej odpowiada za ocenę atrakcyjności inwestowania w daną gałąź gospodarki?",
        "options": [
            "Analiza makroekonomiczna",
            "Analiza sektorowa",
            "Analiza sytuacyjna firmy",
            "Wycena akcji"
        ],
        "answer": 1,
        "explanation": "Analiza sektorowa dokonuje oceny atrakcyjności inwestowania w spółki należące do konkretnej gałęzi (sektora) gospodarki."
    },
    {
        "id": 76,
        "lecture": 9,
        "question": "Co oznacza popularny w analizie fundamentalnej skrót EBITDA?",
        "options": [
            "Zysk operacyjny po potrąceniu podatków i odsetek.",
            "Przychód firmy pomniejszony o koszty marketingu.",
            "Zysk operacyjny przed potrąceniem odsetek, podatków i amortyzacji (środków trwałych oraz wartości niematerialnych).",
            "Wartość rynkowa spółki pomnożona przez liczbę akcji."
        ],
        "answer": 2,
        "explanation": "EBITDA to Earnings Before Interest, Taxes, Depreciation and Amortization – zysk operacyjny przedsiębiorstwa przed odsetkami, podatkami i amortyzacją."
    },
    {
        "id": 77,
        "lecture": 9,
        "question": "Jak oblicza się wskaźnik Cena do Wartości Księgowej (C/WK)?",
        "options": [
            "Cena rynkowa akcji podzielona przez zysk na akcję.",
            "Cena rynkowa akcji podzielona przez księgową wartość majątku netto przypadającą na jedną akcję.",
            "Przychody firmy podzielone przez liczbę akcji.",
            "Wycena firmy metodą DCF podzielona przez cenę giełdową."
        ],
        "answer": 1,
        "explanation": "C/WK (P/BV) to stosunek ceny giełdowej akcji do jej wartości księgowej (aktywa netto podzielone przez liczbę akcji)."
    },
    {
        "id": 78,
        "lecture": 9,
        "question": "Z ilu etapów składa się kompletna analiza fundamentalna przedsiębiorstwa według metodologii giełdowej?",
        "options": [
            "3 etapy",
            "4 etapy",
            "5 etapów",
            "6 etapów"
        ],
        "answer": 2,
        "explanation": "Metodologia wyróżnia 5 etapów: 1. Analiza makroekonomiczna, 2. Analiza sektorowa, 3. Analiza sytuacyjna firmy, 4. Analiza finansowa, 5. Wycena akcji."
    },
    {
        "id": 79,
        "lecture": 9,
        "question": "W przykładzie z PKN Orlen, przy cenie 118,20 zł i 427 mln akcji, ile wynosił wskaźnik C/WK?",
        "options": [
            "0.95",
            "1.50",
            "1.89",
            "2.40"
        ],
        "answer": 2,
        "explanation": "Wykład podaje: wartość księgowa to 26,7 mld zł, wartość rynkowa to 50,7 mld zł, co daje C/WK = 1.89."
    },
    {
        "id": 80,
        "lecture": 9,
        "question": "Co bada analiza sytuacyjna firmy (etap 3) w analizie fundamentalnej?",
        "options": [
            "Stopy procentowe i PKB kraju.",
            "Czynniki niefinansowe: jakość zarządzania, marketing, strategię, mocne i słabe strony (SWOT), markę i kadrę.",
            "Wskaźnik C/Z oraz stopę dywidendy.",
            "Tylko i wyłącznie bilans księgowy."
        ],
        "answer": 1,
        "explanation": "Analiza sytuacyjna to ocena pozycji spółki na tle konkurencji w oparciu o czynniki niefinansowe i jakościowe."
    },
    {
        "id": 81,
        "lecture": 9,
        "question": "Kto jest autorem cytatu: 'Na giełdzie pełno jest ludzi, którzy znają cenę wszystkiego, lecz nie znają wartości niczego'?",
        "options": [
            "John J. Murphy",
            "Philip Fisher",
            "Warren Buffett",
            "Steve Nison"
        ],
        "answer": 1,
        "explanation": "Wykład 9 przypisuje ten znany cytat Philipowi Fisherowi, słynnemu inwestorowi i autorowi książek."
    },
    {
        "id": 82,
        "lecture": 10,
        "question": "Jaki jest wzór na wartość wewnętrzną akcji (WWA) w modelu Gordona-Shapiro (stałego wzrostu dywidendy)?",
        "options": [
            "V = D1 * (r + g)",
            "V = D1 / (r - g)",
            "V = Zysk * P/E",
            "V = Aktywa - Zobowiązania"
        ],
        "answer": 1,
        "explanation": "Wzór to V = D1 / (r - g), gdzie D1 to dywidenda za rok, r to wymagana stopa zwrotu, a g to stała stopa wzrostu dywidendy (przy założeniu r > g)."
    },
    {
        "id": 83,
        "lecture": 10,
        "question": "Na czym polega model 'ptaka w garści' (bird in the hand) w wycenie dochodowej przedsiębiorstwa?",
        "options": [
            "Zakłada, że zyski w przyszłości są pewniejsze niż dywidenda wypłacona teraz.",
            "Zakłada, że niepewność dywidendy rośnie z czasem, dlatego wymagana stopa zwrotu rośnie w miarę upływu lat, co mocniej dyskontuje odległe przepływy.",
            "Polega na inwestowaniu tylko w spółki z branży przetwórstwa drobiu.",
            "Zakłada, że wartość likwidacyjna firmy jest wyższa niż jej wartość dochodowa."
        ],
        "answer": 1,
        "explanation": "Model 'ptaka w garści' Gordona uwzględnia wzrost ryzyka i niepewności w czasie poprzez zwiększanie wymaganej stopy dyskontowej w kolejnych latach."
    },
    {
        "id": 84,
        "lecture": 10,
        "question": "Która metoda wyceny majątkowej przedsiębiorstwa uwzględnia nakłady na odtworzenie marki, know-how i kontaktów handlowych nieujętych w bilansie?",
        "options": [
            "Metoda prostej wyceny aktywów netto",
            "Metoda odtworzeniowa w ujęciu rozszerzonym",
            "Metoda likwidacyjna",
            "Metoda księgowa skorygowana"
        ],
        "answer": 1,
        "explanation": "Metoda odtworzeniowa w ujęciu rozszerzonym szacuje koszty odtworzenia od zera zarówno majątku materialnego, jak i wartości niematerialnych (know-how, kontakty, marka)."
    },
    {
        "id": 85,
        "lecture": 10,
        "question": "Który mnożnik porównawczy jest najczęściej stosowany w procesach wyceny spółek na GPW według badań (występuje w 98,2% badanych wycen)?",
        "options": [
            "EV/EBITDA",
            "P/BV (C/WK)",
            "P/E (C/Z - Cena do Zysku)",
            "EV/S"
        ],
        "answer": 2,
        "explanation": "Wskaźnik Cena do Zysku (P/E) jest najpowszechniej stosowanym mnożnikiem porównawczym na GPW, obecnym w 98,2% analiz."
    },
    {
        "id": 86,
        "lecture": 10,
        "question": "Jakie założenia przyjmuje się w metodzie wyceny opartej o zdyskontowane zyski?",
        "options": [
            "Spółka zostanie zlikwidowana w ciągu 5 lat.",
            "Stopa wzrostu zysków jest stała, a przedsiębiorstwo będzie funkcjonować nieskończenie długo.",
            "Zyski rosną wykładniczo bez żadnych ograniczeń.",
            "Spółka nie płaci podatków dochodowych."
        ],
        "answer": 1,
        "explanation": "Wycena oparta o zdyskontowane zyski (rzadko stosowana) zakłada stałą stopę wzrostu i nieskończony horyzont czasowy działalności firmy."
    },
    {
        "id": 87,
        "lecture": 10,
        "question": "Która z metod wyceny majątkowej polega na wycenie netto aktywów przy założeniu zaprzestania działalności spółki?",
        "options": [
            "Metoda księgowa prosta",
            "Metoda likwidacyjna",
            "Metoda odtworzeniowa podstawowa",
            "Metoda dochodowa DCF"
        ],
        "answer": 1,
        "explanation": "Metoda likwidacyjna jest stosowana do firm przeznaczonych do zamknięcia i szacuje kwotę ze sprzedaży majątku pomniejszoną o koszty likwidacji."
    },
    {
        "id": 88,
        "lecture": 10,
        "question": "Które z wymienionych metod łączą cechy podejścia dochodowego i majątkowego (metody mieszane)?",
        "options": [
            "Wyceny rynkowe i likwidacyjne",
            "Metoda niemiecka i metoda szwajcarska",
            "Model DCF i model Gordona-Shapiro",
            "Mnożniki P/E i EV/EBITDA"
        ],
        "answer": 1,
        "explanation": "Metody mieszane, takie jak niemiecka czy szwajcarska, wyliczają wartość jako odpowiednio zważoną średnią z wyceny majątkowej i dochodowej."
    },
    {
        "id": 89,
        "lecture": 10,
        "question": "W procesie wyceny przedsiębiorstwa, goodwill (reputacja firmy) to:",
        "options": [
            "Wartość wszystkich fizycznych nieruchomości.",
            "Wycena zdolności firmy do generowania zysków ponad wartość jej czystego majątku fizycznego.",
            "Suma wszystkich zobowiązań krótkoterminowych.",
            "Nazwa szwajcarskiej metody wyceny aktywów netto."
        ],
        "answer": 1,
        "explanation": "Goodwill (wartość reputacji, stopnia zorganizowania) to nadwyżka wartości dochodowej ponad wartość samego majątku netto spółki."
    },
    {
        "id": 90,
        "lecture": 11,
        "question": "Jak nazywa się główna stopa procentowa w Polsce ustalana przez RPP NBP?",
        "options": [
            "Stopa depozytowa",
            "Stopa lombardowa",
            "Stopa referencyjna",
            "Federal Funds Rate"
        ],
        "answer": 2,
        "explanation": "Główna stopa procentowa w Polsce (i strefie euro) to stopa referencyjna. W USA jej odpowiednikiem jest Federal Funds Rate."
    },
    {
        "id": 91,
        "lecture": 11,
        "question": "Jak w teorii wpływa podwyższenie stóp procentowych przez bank centralny na kurs waluty krajowej?",
        "options": [
            "Powoduje spadek wartości waluty z powodu wzrostu bezrobocia.",
            "Wiąże się z napływem kapitału (wzrost opłacalności inwestycji oprocentowanych) i umocnieniem waluty.",
            "Nie ma żadnego wpływu na kurs walutowy.",
            "Powoduje natychmiastowe osłabienie waluty o minimum 5%."
        ],
        "answer": 1,
        "explanation": "Podwyższenie stóp procentowych zwiększa rentowność lokat i obligacji w danej walucie, co przyciąga kapitał zagraniczny i umacnia walutę."
    },
    {
        "id": 92,
        "lecture": 11,
        "question": "Czym różni się PKB nominalny od PKB realnego?",
        "options": [
            "PKB realny obliczany jest według parytetu siły nabywczej, a nominalny według kursu bieżącego.",
            "PKB realny jest oczyszczony z wpływu inflacji (przeliczony według cen stałych z roku bazowego), a nominalny liczy się w cenach bieżących.",
            "PKB nominalny liczy tylko produkcję firm krajowych, a realny również zagranicznych.",
            "Nie ma żadnej różnicy, to synonimy."
        ],
        "answer": 1,
        "explanation": "PKB realny to PKB nominalny podzielony przez indeks cen (deflator), co eliminuje wpływ inflacji i pokazuje faktyczny wzrost wolumenu produkcji."
    },
    {
        "id": 93,
        "lecture": 11,
        "question": "Co to jest Core CPI (inflacja bazowa)?",
        "options": [
            "Wskaźnik inflacji cen producentów (hurtowych).",
            "Wskaźnik inflacji konsumenckiej po wyłączeniu cen o największej zmienności (żywności i energii).",
            "Wskaźnik inflacji obliczany tylko dla stolicy państwa.",
            "Wskaźnik inflacji uwzględniający tylko ceny paliw."
        ],
        "answer": 1,
        "explanation": "Inflacja bazowa (Core CPI) to wskaźnik oczyszczony z najbardziej zmiennych i sezonowych cen (żywności i energii), co pozwala lepiej ocenić długoterminowy trend inflacyjny."
    },
    {
        "id": 94,
        "lecture": 11,
        "question": "Który wskaźnik inflacji jest publikowany jako pierwszy i służy analitykom do prognozowania cen konsumenckich?",
        "options": [
            "CPI",
            "PPI",
            "Core CPI",
            "Deflator PKB"
        ],
        "answer": 1,
        "explanation": "PPI (Producer Price Index) mierzy ceny u producentów i jest publikowany przed CPI, co czyni go wskaźnikiem wyprzedzającym dla inflacji konsumenckiej."
    },
    {
        "id": 95,
        "lecture": 11,
        "question": "Ile wynosił historyczny rekord niskiej stopy referencyjnej NBP w Polsce podczas pandemii?",
        "options": [
            "0.00%",
            "0.10%",
            "0.50%",
            "1.00%"
        ],
        "answer": 1,
        "explanation": "Podczas pandemii Rada Polityki Pieniężnej obniżyła stopę referencyjną do historycznego minimum wynoszącego 0.10%."
    },
    {
        "id": 96,
        "lecture": 11,
        "question": "Jak spadek stopy bezrobocia wpływa na wartość waluty krajowej?",
        "options": [
            "Osłabia walutę, ponieważ rosną koszty pracy.",
            "Umacnia walutę (aprecjacja), gdyż świadczy o sile i wzroście gospodarki.",
            "Nie ma żadnego wpływu na kurs.",
            "Wymusza na banku centralnym natychmiastową obniżkę stóp."
        ],
        "answer": 1,
        "explanation": "Spadek bezrobocia oznacza silną gospodarkę i rynek pracy, co przyciąga inwestorów i prowadzi do umocnienia (aprecjacji) waluty krajowej."
    },
    {
        "id": 97,
        "lecture": 11,
        "question": "Co określa stopa lombardowa NBP?",
        "options": [
            "Oprocentowanie depozytów banków komercyjnych w banku centralnym.",
            "Cenę pożyczek banku centralnego dla banków komercyjnych pod zastaw papierów wartościowych.",
            "Koszt pożyczek w lombardach prywatnych.",
            "Średnie oprocentowanie kredytów hipotecznych."
        ],
        "answer": 1,
        "explanation": "Stopa lombardowa określa koszt pożyczek zaciąganych przez banki komercyjne w NBP pod zastaw posiadanych papierów wartościowych."
    },
    {
        "id": 98,
        "lecture": 12,
        "question": "Który znany polski analityk techniczny z DM mBanku jest autorem raportu 'Perspektywy rynku'?",
        "options": [
            "Marcin Tuszkiewicz",
            "dr Przemysław Kwiecień",
            "Piotr Neidek",
            "Marek Rogalski"
        ],
        "answer": 2,
        "explanation": "Piotr Neidek z Domu Maklerskiego mBanku od lat publikuje codzienne raporty pod tytułem 'Perspektywy rynku'."
    },
    {
        "id": 99,
        "lecture": 12,
        "question": "Jak nazywa się codzienna audycja rynkowa prowadzona przez Marka Rogalskiego z DM BOŚ?",
        "options": [
            "Bliżej rynków",
            "Świat walut",
            "Perspektywy rynku",
            "Bieżąca analiza techniczna"
        ],
        "answer": 1,
        "explanation": "Marek Rogalski, główny analityk DM BOŚ, prowadzi popularny cykl wideo 'Świat walut Marka Rogalskiego'."
    },
    {
        "id": 100,
        "lecture": 12,
        "question": "Z którym domem maklerskim powiązany jest dr Przemysław Kwiecień, autor komentarzy rynkowych?",
        "options": [
            "DM mBank",
            "DM BOŚ",
            "XTB",
            "Squaber"
        ],
        "answer": 2,
        "explanation": "Dr Przemysław Kwiecień jest głównym ekonomistą domu maklerskiego XTB."
    },
    {
        "id": 101,
        "lecture": 12,
        "question": "Marcin Tuszkiewicz jest znany jako współzałożyciel i analityk platformy:",
        "options": [
            "Squaber",
            "Comparic",
            "XTB",
            "mBank"
        ],
        "answer": 0,
        "explanation": "Marcin Tuszkiewicz jest współtwórcą i głównym analitykiem serwisu Squaber wspierającego inwestorów."
    },
    {
        "id": 102,
        "lecture": 13,
        "question": "Kto w DM mBanku prowadzi cykl analiz wideo 'Bieżąca analiza techniczna' obok Piotra Neidka?",
        "options": [
            "Paweł Śliwa",
            "Marek Rogalski",
            "Maksymilian Bączkowski",
            "dr Przemysław Kwiecień"
        ],
        "answer": 0,
        "explanation": "Paweł Śliwa jest znanym analitykiem technicznym w mBanku, prowadzącym regularne wideo-analizy wykresów."
    },
    {
        "id": 103,
        "lecture": 14,
        "question": "W którym roku indeks WIG odnotował rekordowy wzrost o 1095% w ciągu 12 miesięcy, wywołując skrajną gorączkę chciwości na GPW?",
        "options": [
            "W 1991 roku",
            "W 1993 roku",
            "W 1997 roku",
            "W 2007 roku"
        ],
        "answer": 1,
        "explanation": "W 1993 roku, podczas pierwszej hossy na GPW, indeks WIG wzrósł o rekordowe 1095%."
    },
    {
        "id": 104,
        "lecture": 14,
        "question": "Na czym polega psychologiczny efekt 'gry na koszt firmy' (house money effect) w inwestowaniu?",
        "options": [
            "Inwestor gra wyłącznie za pieniądze pożyczone od brokera.",
            "Po odniesieniu zysków inwestor wykazuje większą skłonność do ryzyka, traktując zarobione pieniądze jako łatwe środki 'należące do rynku'.",
            "Inwestor odczuwa złość z powodu wysokich prowizji biura maklerskiego.",
            "Inwestor kupuje akcje spółki, w której jest zatrudniony."
        ],
        "answer": 1,
        "explanation": "Efekt 'gry na koszt firmy' sprawia, że po wcześniejszej wygranej inwestorzy chętniej podejmują nadmierne ryzyko, nie traktując zysków z taką samą ostrożnością jak kapitału początkowego."
    },
    {
        "id": 105,
        "lecture": 14,
        "question": "Co opisuje psychologiczny efekt 'ukąszenia węża' (snake bite effect)?",
        "options": [
            "Agresywne otwieranie pozycji krótkich po osiągnięciu zysku.",
            "Zwiększenie awersji do ryzyka i niechęć do podejmowania jakichkolwiek decyzji inwestycyjnych po odniesieniu dotkliwej straty.",
            "Utratę całego kapitału w czasie krótszym niż tydzień.",
            "Poddanie się emocjom chciwości w czasie hossy."
        ],
        "answer": 1,
        "explanation": "Efekt 'ukąszenia węża' powoduje, że inwestor po stracie staje się sparaliżowany strachem i unika wchodzenia na rynek, nawet przy bardzo dobrych okazjach."
    },
    {
        "id": 106,
        "lecture": 14,
        "question": "Kto stworzył teorię rozdwojonego 'ja' w kontekście samokontroli finansowej, dzieląc psychikę na Planistę i Egzekutora?",
        "options": [
            "John J. Murphy",
            "Daniel Kahneman i Amos Tversky",
            "Richard Thaler i Hersh Shefrin",
            "Charles Dow"
        ],
        "answer": 2,
        "explanation": "Teorię tę (Planista vs Egzekutor) sformułowali Richard Thaler (noblista z ekonomii behawioralnej) oraz Hersh Shefrin w pracy 'An Economic Theory of Self-Control'."
    },
    {
        "id": 107,
        "lecture": 14,
        "question": "Która spółka w 1993 roku pobiła niepobity do dziś rekord GPW pod względem liczby zapisów (subskrypcji) w ofercie publicznej (ok. 800 tys. osób)?",
        "options": [
            "Vistula",
            "Sokołów",
            "Bank Śląski",
            "PKN Orlen"
        ],
        "answer": 2,
        "explanation": "Apogeum giełdowej gorączki z 1993 roku to debiut Banku Śląskiego, na który zapisało się rekordowe 800 000 osób."
    },
    {
        "id": 108,
        "lecture": 14,
        "question": "Zgodnie z teorią samokontroli, jakie cele ma w strukturze psychiki Planista?",
        "options": [
            "Chce konsumować teraz, czerpiąc natychmiastową przyjemność i odkładając trudne decyzje.",
            "Chce racjonalnie oszczędzać na przyszłość, wykonywać nieprzyjemne zadania teraz dla długofalowego dobra.",
            "Dąży wyłącznie do zakupu akcji groszowych w hossie.",
            "Kieruje się wyłącznie emocjami strachu i chciwości."
        ],
        "answer": 1,
        "explanation": "Planista reprezentuje długofalowe, racjonalne cele, dążąc do przestrzegania zasad, dyscypliny i oszczędzania kapitału."
    },
    {
        "id": 109,
        "lecture": 14,
        "question": "W eksperymencie myślowym z zablokowanymi środkami (Wykład 14), efekt 'dumy i wstydu' (efekt dyspozycji) sprawia, że inwestor chętniej zamknie:",
        "options": [
            "Pozycję stratną (-200zł), aby uciąć straty.",
            "Pozycję zyskowną (+200zł), aby zrealizować zysk i poczuć dumę, pozostawiając stratną pozycję rosnącą.",
            "Obie pozycje jednocześnie bez wahania.",
            "Żadnej z nich, decydując się na depozyt kolejnych środków."
        ],
        "answer": 1,
        "explanation": "Inwestorzy mają tendencję do realizowania małych zysków (szukanie dumy) i przetrzymywania strat (unikanie wstydu / przyznania się do straty)."
    },
    {
        "id": 110,
        "lecture": 2,
        "question": "Co oznacza mały korpus w środkowej części zakresu wahań świecy japońskiej?",
        "options": [
            "Świecę typu Marubozu",
            "Szpulkę (spinning top)",
            "Doji",
            "Młot"
        ],
        "answer": 1,
        "explanation": "Szpulka (mały korpus, długie cienie) stanowi 2/3 podziału świec i symbolizuje stan niezdecydowania na rynku."
    },
    {
        "id": 111,
        "lecture": 2,
        "question": "Które świece nie mają w ogóle cieni, a ich korpus stanowi 100% wysokości?",
        "options": [
            "Szpulki",
            "Doji",
            "Marubozu",
            "Spadające gwiazdy"
        ],
        "answer": 2,
        "explanation": "Marubozu (świece łyse) charakteryzują się brakiem cieni, co oznacza, że ceny otwarcia/zamknięcia są równe ekstremom danej sesji."
    },
    {
        "id": 112,
        "lecture": 3,
        "question": "Co to są filtry czasu stosowane przy naruszeniu linii trendu?",
        "options": [
            "Zamykanie pozycji przed godziną 17:00.",
            "Wymóg, aby cena zamknięcia utrzymywała się po drugiej stronie linii trendu przez określoną liczbę sesji (np. 2 kolejne dni).",
            "Ignorowanie sygnałów w okresie wakacyjnym.",
            "Prowadzenie transakcji wyłącznie na wykresach minutowych."
        ],
        "answer": 1,
        "explanation": "Filtr czasu wymaga, aby cena spędziła określony czas (np. 2 dni) poza linią trendu, co pozwala odróżnić fałszywe naruszenie od faktycznego przełamania."
    },
    {
        "id": 113,
        "lecture": 4,
        "question": "Która luka cenowa powstaje najczęściej w trakcie silnego, dynamicznego ruchu i często wskazuje połowę drogi trendu?",
        "options": [
            "Luka startu",
            "Luka ucieczki (kontynuacji)",
            "Luka wyczerpania",
            "Luka dywidendowa"
        ],
        "answer": 1,
        "explanation": "Luka ucieczki (runaway/measuring gap) pojawia się w środku dynamicznego trendu i pozwala mierzyć oczekiwany dalszy zasięg ruchu."
    },
    {
        "id": 114,
        "lecture": 5,
        "question": "Jaka formacja charakteryzuje się płaskim poziomem wsparcia i malejącymi szczytami ceny?",
        "options": [
            "Trójkąt zwyżkujący",
            "Trójkąt zniżkujący",
            "Klin zniżkujący",
            "Prostokąt"
        ],
        "answer": 1,
        "explanation": "Trójkąt zniżkujący ma płaską podłogę (wsparcie) i opadający sufit (malejące szczyty), co jest formacją o wydźwięku prospadkowym."
    },
    {
        "id": 115,
        "lecture": 5,
        "question": "Jaki jest oczekiwany zasięg ruchu po wybiciu z formacji głowy i ramion (RGR)?",
        "options": [
            "Zasięg jest nieograniczony.",
            "Odległość równa wysokości formacji (od głowy do linii szyi) odłożona od miejsca przebicia linii szyi.",
            "Zawsze dokładnie 100 pipsów.",
            "Równy długości lewego ramienia."
        ],
        "answer": 1,
        "explanation": "Zasięg docelowy RGR wyznacza się poprzez zmierzenie pionowego dystansu od czubka głowy do linii szyi i odłożenie go w dół od punktu przełamania."
    },
    {
        "id": 116,
        "lecture": 6,
        "question": "Zastosowanie trzech średnich ruchomych (np. 4, 9, 18) ma na celu:",
        "options": [
            "Zwiększenie opłat maklerskich.",
            "Wczesne ostrzeganie przed zmianą trendu za pomocą średniej środkowej (np. 9-dniowej).",
            "Całkowite wyeliminowanie ryzyka strat.",
            "Obliczanie ceny typowej."
        ],
        "answer": 1,
        "explanation": "Przy trzech średnich, najszybsza daje sygnały, wolniejsza potwierdza, a środkowa (pośrednia) stanowi filtr ostrzegawczy przed nagłymi korektami."
    },
    {
        "id": 117,
        "lecture": 8,
        "question": "W strategii ryzyka procentowego (Wykład 8), jeśli na koncie mamy 10 000 zł i ryzykujemy maksymalnie 3% przy Stop Loss równym 100 zł, to jak duża może być nasza pozycja?",
        "options": [
            "1 jednostka",
            "3 jednostki",
            "10 jednostek",
            "30 jednostek"
        ],
        "answer": 1,
        "explanation": "Ryzyko 3% z 10 000 zł to strata max 300 zł. Jeśli przy Stop Loss na jednostkę tracimy 100 zł, możemy kupić maksymalnie 3 jednostki (300 / 100 = 3)."
    },
    {
        "id": 118,
        "lecture": 10,
        "question": "Metoda wyceny majątkowej 'odtwarzania w ujęciu podstawowym' skupia się na:",
        "options": [
            "Wycenie wartości marki i kontaktów handlowych.",
            "Oszacowaniu nakładów na odtworzenie majątku materialnego i wartości niematerialnych ujawnionych w bilansie.",
            "Wartości likwidacyjnej maszyn.",
            "Metodach mnożnikowych P/E."
        ],
        "answer": 1,
        "explanation": "Ujęcie podstawowe metody odtworzeniowej wycenia koszt odtworzenia fizycznych aktywów i tych wartości niematerialnych, które znajdują się w bilansie (nie wycenia marki czy know-how poza bilansem)."
    },
    {
        "id": 119,
        "lecture": 10,
        "question": "W metodzie porównawczej, jeśli mnożnik P/E dla porównywalnych spółek wynosi 10, a nasza spółka generuje zysk 5 mln zł, to wycena spółki wynosi:",
        "options": [
            "0.5 mln zł",
            "5 mln zł",
            "50 mln zł",
            "500 mln zł"
        ],
        "answer": 2,
        "explanation": "Wzór: WP = WE * M. Wycena = 5 mln zł (zysk) * 10 (mnożnik) = 50 mln zł."
    },
    {
        "id": 120,
        "lecture": 14,
        "question": "Na czym polega efekt 'wychodzenia na swoje' (break-even effect)?",
        "options": [
            "Inwestor po wygranej chętnie zamyka pozycje na zero.",
            "Po poniesieniu straty inwestor gwałtownie dąży do jej odrobienia, podejmując nieuzasadnione, skrajnie duże ryzyko, co często potęguje straty.",
            "Inwestor przelewa zyski na konto oszczędnościowe.",
            "Analityk giełdowy zmienia strategię na fundamentalną."
        ],
        "answer": 1,
        "explanation": "Efekt break-even to silne zaburzenie psychologiczne po stracie – chęć natychmiastowego odegrania się prowadzi do łamania wszelkich zasad zarządzania pozycją."
    }
];
const FLASHCARDS_DATA = [
    {
        "lecture": "Wykład 1",
        "q": "Czym różni się podejście AT od AF?",
        "a": "Analiza Fundamentalna bada <strong>przyczyny</strong> zachowań rynku (dane ekonomiczne, finansowe), a Analiza Techniczna bada tylko <strong>skutki</strong> (ruch cen na wykresach)."
    },
    {
        "lecture": "Wykład 1",
        "q": "Jakie są statystyki strat Forex w Polsce i USA?",
        "a": "Średnia strata przed rezygnacją to <strong>$15 000</strong> (CFTC). W Polsce w 2013r. aż <strong>81%</strong> traderów Forex poniosło stratę. Kapitał jest tracony w 2-6 miesięcy."
    },
    {
        "lecture": "Wykład 1",
        "q": "Co wchodzi w skład kosztów transakcyjnych?",
        "a": "Spread (różnica bid-ask), prowizje brokera za otwarcie/zamknięcie oraz ewentualne punkty swapowe."
    },
    {
        "lecture": "Wykład 1",
        "q": "Jaka jest rola analityka fundamentalnego w biurze maklerskim?",
        "a": "Specjalizuje się w konkretnym sektorze (np. budownictwo), analizuje sprawozdania finansowe i ocenia jakość spółki."
    },
    {
        "lecture": "Wykład 2",
        "q": "Jakie są trzy podstawowe założenia Analizy Technicznej?",
        "a": "1. Rynek dyskontuje wszystko. <br>2. Ceny podlegają trendom. <br>3. Historia się powtarza."
    },
    {
        "lecture": "Wykład 2",
        "q": "Jakie są trzy rodzaje świec w podziale trójdzielnym?",
        "a": "1. Długie korpusy (1/3 wysokości świecy).<br>2. Szpulki (2/3 wysokości to cienie).<br>3. Doji (cena otwarcia = zamknięcia)."
    },
    {
        "lecture": "Wykład 2",
        "q": "Czym wyróżnia się wykres punktowo-symboliczny?",
        "a": "Brak osi czasu. Zmiany cen notuje się kolumnami X (wzrosty) oraz O (spadki)."
    },
    {
        "lecture": "Wykład 2",
        "q": "Jak wolumen potwierdza trend na rynku akcji?",
        "a": "Wzrost ceny + rosnący wolumen = silny trend. Spadek ceny + rosnący wolumen = słabość trendu (panika sprzedających)."
    },
    {
        "lecture": "Wykład 2",
        "q": "Co oznacza fraktalna natura wykresów?",
        "a": "Wzory cenowe wyglądają identycznie na wykresie 5-minutowym, dziennym czy miesięcznym, co pozwala stosować te same narzędzia."
    },
    {
        "lecture": "Wykład 3",
        "q": "Kiedy wstępna linia trendu staje się potwierdzona?",
        "a": "Gdy cena dotknie jej i odbije się od niej po raz trzeci."
    },
    {
        "lecture": "Wykład 3",
        "q": "Na czym polega zasada wachlarza?",
        "a": "Sygnał odwrócenia trendu następuje po przełamaniu <strong>trzeciej, najmniej stromej linii trendu</strong> poprowadzonej z tego samego początku."
    },
    {
        "lecture": "Wykład 3",
        "q": "Jakie są trzy stopnie trendu w teorii Dow'a?",
        "a": "Trend główny (miesiące/lata), średniookresowy/wtórny (tygodnie/miesiące) i krótkookresowy (dni/tygodnie)."
    },
    {
        "lecture": "Wykład 3",
        "q": "Co mówi zasada odwrócenia ról (wzajemności)?",
        "a": "Przełamane wsparcie staje się oporem dla kolejnych wzrostów, a przełamany opór staje się wsparciem."
    },
    {
        "lecture": "Wykład 3",
        "q": "Jakie są typowe zniesienia korekty w AT?",
        "a": "Zwykle ok. 50%. Elliot/Fibo: 38.2% i 61.8%. Dow: 1/3 i 2/3. Gann: 37.5% i 62.5%."
    },
    {
        "lecture": "Wykład 3",
        "q": "Co to są filtry ceny i czasu?",
        "a": "Warunki potwierdzające przełamanie trendu: filtr ceny (np. zamknięcie o 1% poza linią) oraz filtr czasu (np. utrzymanie ceny poza linią przez 2 dni)."
    },
    {
        "lecture": "Wykład 4",
        "q": "Jakie są trzy rodzaje luk cenowych w trendzie?",
        "a": "Luka startu (wybicia z konsolidacji), luka ucieczki (kontynuacji w środku ruchu) oraz luka wyczerpania (na końcu trendu)."
    },
    {
        "lecture": "Wykład 4",
        "q": "Jaka jest budowa świecy typu Młot?",
        "a": "Mały korpus na samej górze świecy, dolny cień o długości minimum dwukrotności wysokości korpusu, brak górnego cienia. Zapowiada wzrosty."
    },
    {
        "lecture": "Wykład 4",
        "q": "Co to jest świeca Spadająca Gwiazda?",
        "a": "Mały korpus na samym dole świecy, długi górny cień (min. 2x korpus), brak dolnego cienia. Zapowiada spadki."
    },
    {
        "lecture": "Wykład 4",
        "q": "Czym różni się objęcie hossy od objęcia bessy?",
        "a": "W objęciu hossy korpus białej świecy zakrywa czarny korpus. W objęciu bessy duży czarny korpus zakrywa biały."
    },
    {
        "lecture": "Wykład 4",
        "q": "Jak zbudowane jest Porzucone Dziecko?",
        "a": "To formacja 3 świec, gdzie środkowa świeca (doji) jest całkowicie oddzielona lukami (jej cienie nie nachodzą na korpusy sąsiednich świec)."
    },
    {
        "lecture": "Wykład 5",
        "q": "Jak zachowuje się wolumen w formacji RGR?",
        "a": "Jest największy na lewym ramieniu, mniejszy na głowie, a najmniejszy na prawym ramieniu."
    },
    {
        "lecture": "Wykład 5",
        "q": "Co różni oRGR od RGR pod kątem wolumenu?",
        "a": "W oRGR ruch w górę (odbicie od głowy) musi być potwierdzony bardzo dużym wolumenem. Na walutach ta zasada nie obowiązuje."
    },
    {
        "lecture": "Wykład 5",
        "q": "Co mówi raport Fed z 1995 roku o formacji RGR?",
        "a": "Raport wykazał, że formacja RGR daje statystycznie istotne zyski i nie jest złudzeniem optycznym (podważa efektywność rynku)."
    },
    {
        "lecture": "Wykład 5",
        "q": "Czym różni się formacja trójkąta zwyżkującego od zniżkującego?",
        "a": "Zwyżkujący ma płaski opór i rosnące dołki (pro-wzrostowy). Zniżkujący ma płaskie wsparcie i malejące szczyty (pro-spadkowy)."
    },
    {
        "lecture": "Wykład 5",
        "q": "Jak obliczamy zasięg wybicia dla flagi i chorągiewki?",
        "a": "Zasięg jest równy pionowej wysokości silnego ruchu poprzedzającego konsolidację (tzw. masztu) odłożonej od miejsca wybicia."
    },
    {
        "lecture": "Wykład 5",
        "q": "Jak kliny sygnalizują przyszły ruch cen?",
        "a": "Klin zniżkujący (opadające linie) zapowiada wybicie w górę. Klin zwyżkujący (rosnące linie) zapowiada wybicie w dół."
    },
    {
        "lecture": "Wykład 6",
        "q": "Czy średnia ruchoma (MA) prognozuje ceny?",
        "a": "Nie. Średnia jedynie wygładza wykres, odzwierciedla aktualny trend i jest spóźniona (lagging) w stosunku do ceny."
    },
    {
        "lecture": "Wykład 6",
        "q": "Jaka jest różnica między SMA a EMA?",
        "a": "SMA nadaje każdemu dniowi taką samą wagę. EMA nadaje wyższą wagę najnowszym cenom, przez co szybciej reaguje na zmiany."
    },
    {
        "lecture": "Wykład 6",
        "q": "Co to są Wstęgi Bollingera?",
        "a": "To średnia SMA(20) oraz dwie wstęgi oddalone o 2 odchylenia standardowe. Mieszczą ok. 95% cen i są miarą zmienności."
    },
    {
        "lecture": "Wykład 6",
        "q": "Kiedy pojawia się sygnał kupna przy dwóch średnich?",
        "a": "Gdy szybka średnia (np. 5-dniowa) przecina od dołu wolniejszą średnią (np. 20-dniową)."
    },
    {
        "lecture": "Wykład 7",
        "q": "Jakie są wzory na Momentum addytywne i multiplikatywne?",
        "a": "Addytywne: $M = P - P_x$ (wokół 0). Multiplikatywne: $M = P / P_x$ lub ROC: $100 \\cdot P / P_x$ (wokół 100)."
    },
    {
        "lecture": "Wykład 7",
        "q": "Z jakich linii składa się wskaźnik MACD(26,12,9)?",
        "a": "Linia MACD: $EMA(12) - EMA(26)$. Linia Sygnalna: $EMA(9)$ liczona z linii MACD."
    },
    {
        "lecture": "Wykład 7",
        "q": "Jakie są poziomy skrajne dla wskaźnika RSI?",
        "a": "Wykupienie: powyżej 70. Wyprzedanie: poniżej 30. Zakres wskaźnika to 0-100."
    },
    {
        "lecture": "Wykład 7",
        "q": "Jakie są strefy skrajne dla oscylatora stochastycznego?",
        "a": "Wykupienie: powyżej 80. Wyprzedanie: poniżej 20. Zakres to 0-100."
    },
    {
        "lecture": "Wykład 7",
        "q": "Co to jest dywergencja na oscylatorach?",
        "a": "Brak potwierdzenia nowego szczytu/dołka ceny przez oscylator. Zapowiada rychłe odwrócenie trendu."
    },
    {
        "lecture": "Wykład 7",
        "q": "Co charakteryzuje wskaźnik CCI?",
        "a": "Commodity Channel Index mierzy odchylenie ceny od średniej 20-dniowej znormalizowane odchyleniem standardowym. Granice to +/- 100."
    },
    {
        "lecture": "Wykład 8",
        "q": "Ile wynosi maksymalne i zalecane ryzyko na transakcję?",
        "a": "Maksymalnie 3% kapitału (absolutny limit), zalecane około 1%."
    },
    {
        "lecture": "Wykład 8",
        "q": "Co to jest Stop Loss (SL) i Take Profit (TP)?",
        "a": "SL to poziom ochrony kapitału zamykający stratną pozycję. TP to poziom realizacji zaplanowanego zysku."
    },
    {
        "lecture": "Wykład 8",
        "q": "Jaki jest optymalny stosunek R:R w tradingu?",
        "a": "Dobry to R:R = 3 (potencjalny zysk 3x większy niż ryzyko), minimalny akceptowalny to 2."
    },
    {
        "lecture": "Wykład 8",
        "q": "Czym różni się backtesting od paper tradingu?",
        "a": "Backtesting to testowanie na danych historycznych. Paper trading to testy na żywych danych bez prawdziwych pieniędzy (przez 3-6 miesięcy)."
    },
    {
        "lecture": "Wykład 9",
        "q": "Co oznacza skrót EBITDA?",
        "a": "Earnings Before Interest, Taxes, Depreciation and Amortization – zysk operacyjny przed odsetkami, podatkami i amortyzacją."
    },
    {
        "lecture": "Wykład 10",
        "q": "Jaki jest wzór na model Gordona-Shapiro?",
        "a": "<strong>V = D1 / (r - g)</strong>. r to wymagana stopa zwrotu, g to wzrost dywidendy (warunek r > g)."
    },
    {
        "lecture": "Wykład 10",
        "q": "Na czym polega model 'ptaka w garści' Gordona?",
        "a": "Wymagana stopa zwrotu (r) rośnie w czasie wraz z niepewnością dywidend, co silniej dyskontuje odległe przepływy."
    },
    {
        "lecture": "Wykład 10",
        "q": "Jakie są metody porównawcze na GPW?",
        "a": "Wycena porównuje wskaźniki (np. P/E, EV/EBITDA, P/BV) do konkurentów. P/E występuje w 98.2% analiz na GPW."
    },
    {
        "lecture": "Wykład 10",
        "q": "Co to są metody mieszane wyceny?",
        "a": "Łączą wycenę majątkową (aktywa) i dochodową. Przykłady: metoda niemiecka (średnia 1:1) i szwajcarska (waga dochodowa 2:1)."
    },
    {
        "lecture": "Wykład 11",
        "q": "Jak stopy procentowe wpływają na kurs waluty?",
        "a": "Podwyżka stóp umacnia walutę krajową (napływ kapitału). Obniżka stóp osłabia walutę."
    },
    {
        "lecture": "Wykład 11",
        "q": "Czym różni się PKB nominalny od realnego?",
        "a": "Nominalny jest w cenach bieżących. Realny oczyszcza się deflatorem (indeksem cen) z inflacji do cen roku bazowego."
    },
    {
        "lecture": "Wykład 11",
        "q": "Co to jest Core CPI i PPI?",
        "a": "Core CPI to inflacja konsumencka bez żywności i energii. PPI to inflacja cen hurtowych (producentów), wyprzedzająca CPI."
    },
    {
        "lecture": "Wykład 14",
        "q": "Na czym polega efekt dyspozycji (Duma i Wstyd)?",
        "a": "Tendencja do szybkiej realizacji zysków (szukanie dumy) i zbyt długiego przetrzymywania strat (unikanie wstydu)."
    },
    {
        "lecture": "Wykład 14",
        "q": "Co to są efekty House Money i Snake Bite?",
        "a": "House Money: większa skłonność do ryzyka po zysku. Snake Bite: paraliżujący strach przed ryzykiem po stracie."
    },
    {
        "lecture": "Wykład 14",
        "q": "Kim są Planista i Egzekutor w teorii Thalera-Shefrina?",
        "a": "Dwa 'ja' w człowieku. Planista stawia racjonalne, długoterminowe cele. Egzekutor chce konsumować i ulega emocjom chwili."
    }
];
// Application State
let currentTab = 'tab-overview';
let activeQuizQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = []; // indexes of selected options
let quizTimerInterval = null;
let quizTimeRemaining = 1200; // 20 minutes in seconds
let currentFlashcardIndex = 0;
let isFlashcardFlipped = false;

// Practice State
let practiceQueue = [];
let practiceDoneCount = 0;
let practiceCorrectCount = 0;
let practiceTotalAnswers = 0;
let practiceHasAnswered = false;
let practiceCurrentQuestion = null;

// Statistics Persistent Store
let appStats = {
    attempts: 0,
    bestScore: null,
    avgScore: null,
    totalPoints: 0
};

// Load stats from LocalStorage if available
if (localStorage.getItem('atif_stats')) {
    appStats = JSON.parse(localStorage.getItem('atif_stats'));
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCompendium();
    initFlashcards();
    initQuizEvents();
    initPracticeEvents();
    initCalculators();
    updateStatsDisplay();
});

// 1. NAVIGATION
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
}

function switchTab(tabId) {
    // Deactivate current tab
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
    
    // Activate new tab
    const activeBtn = document.querySelector(`[data-tab="${tabId}"]`);
    if (activeBtn) activeBtn.classList.add('active');
    
    const activePane = document.getElementById(tabId);
    if (activePane) activePane.classList.add('active');
    
    currentTab = tabId;
    
    // Additional tab init logic
    if (tabId === 'tab-flashcards') {
        renderFlashcard();
    } else if (tabId === 'tab-practice') {
        quitPractice();
    }
}

// 2. COMPENDIUM ACCORDION
function initCompendium() {
    const container = document.getElementById('lectures-accordion');
    if (!container) return;
    
    container.innerHTML = '';
    LECTURES_DATA.forEach(lecture => {
        const item = document.createElement('div');
        item.className = 'accordion-item';
        
        const header = document.createElement('button');
        header.className = 'accordion-header';
        header.innerHTML = `
            <div class="accordion-title-container">
                <span class="accordion-number">Wykład ${lecture.num}</span>
                <span class="accordion-title">${lecture.title}</span>
            </div>
            <i class="fa-solid fa-chevron-down accordion-icon"></i>
        `;
        
        const content = document.createElement('div');
        content.className = 'accordion-content';
        content.innerHTML = `
            <div class="accordion-inner">
                ${lecture.content}
            </div>
        `;
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.accordion-content').style.maxHeight = null;
            });
            
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
        
        item.appendChild(header);
        item.appendChild(content);
        container.appendChild(item);
    });
}

// 3. FLASHCARDS
function initFlashcards() {
    const card = document.getElementById('flashcard');
    if (!card) return;
    
    card.addEventListener('click', () => {
        isFlashcardFlipped = !isFlashcardFlipped;
        if (isFlashcardFlipped) {
            card.classList.add('flipped');
        } else {
            card.classList.remove('flipped');
        }
    });
    
    document.getElementById('flash-prev').addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentFlashcardIndex > 0) {
            currentFlashcardIndex--;
            resetFlashcardFlip();
        }
    });
    
    document.getElementById('flash-next').addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentFlashcardIndex < FLASHCARDS_DATA.length - 1) {
            currentFlashcardIndex++;
            resetFlashcardFlip();
        }
    });
}

function resetFlashcardFlip() {
    isFlashcardFlipped = false;
    document.getElementById('flashcard').classList.remove('flipped');
    // Short timeout for visual transition before text swap
    setTimeout(renderFlashcard, 150);
}

function renderFlashcard() {
    const current = FLASHCARDS_DATA[currentFlashcardIndex];
    document.getElementById('flash-lecture').textContent = current.lecture;
    document.getElementById('flash-question').innerHTML = current.q;
    document.getElementById('flash-answer').innerHTML = current.a;
    document.getElementById('flash-progress').textContent = `${currentFlashcardIndex + 1} / ${FLASHCARDS_DATA.length}`;
}

// 4. QUIZ SIMULATOR
function initQuizEvents() {
    document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);
    document.getElementById('quiz-prev-btn').addEventListener('click', quizPrevQuestion);
    document.getElementById('quiz-next-btn').addEventListener('click', quizNextQuestion);
    document.getElementById('restart-quiz-btn').addEventListener('click', restartQuiz);
    document.getElementById('view-answers-btn').addEventListener('click', toggleAnswersReview);
}

function startQuiz() {
    // Reset state
    currentQuestionIndex = 0;
    userAnswers = [];
    quizTimeRemaining = 1200; // 20 minutes
    
    // Select 20 random questions from pool
    const shuffled = [...QUESTIONS_POOL].sort(() => 0.5 - Math.random());
    activeQuizQuestions = shuffled.slice(0, 20);
    userAnswers = new Array(20).fill(-1);
    
    // Toggle Screens
    document.getElementById('quiz-start-screen').classList.add('hidden');
    document.getElementById('quiz-results-screen').classList.add('hidden');
    document.getElementById('quiz-active-screen').classList.remove('hidden');
    document.getElementById('answers-review-area').classList.add('hidden');
    document.getElementById('view-answers-btn').textContent = "Przeglądaj Odpowiedzi";
    
    // Set first question
    renderQuizQuestion();
    
    // Timer
    startQuizTimer();
}

function startQuizTimer() {
    clearInterval(quizTimerInterval);
    updateTimerDisplay();
    quizTimerInterval = setInterval(() => {
        quizTimeRemaining--;
        updateTimerDisplay();
        
        if (quizTimeRemaining <= 0) {
            clearInterval(quizTimerInterval);
            finishQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(quizTimeRemaining / 60);
    const secs = quizTimeRemaining % 60;
    const formatted = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    document.getElementById('quiz-timer').innerHTML = `<i class="fa-regular fa-clock"></i> ${formatted}`;
    if (quizTimeRemaining < 120) {
        document.getElementById('quiz-timer').style.color = 'var(--accent-rose)';
    } else {
        document.getElementById('quiz-timer').style.color = 'var(--accent-gold)';
    }
}

function renderQuizQuestion() {
    const question = activeQuizQuestions[currentQuestionIndex];
    document.getElementById('quiz-question-num').textContent = `Pytanie ${currentQuestionIndex + 1} z 20`;
    document.getElementById('quiz-question-text').textContent = question.question;
    
    // Progress fill
    const progressPercent = ((currentQuestionIndex + 1) / 20) * 100;
    document.getElementById('quiz-progress-fill').style.width = `${progressPercent}%`;
    
    // Options
    const optionsContainer = document.getElementById('quiz-options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        if (userAnswers[currentQuestionIndex] === idx) {
            btn.classList.add('selected');
        }
        
        const letters = ['A', 'B', 'C', 'D'];
        btn.innerHTML = `
            <span class="option-marker">${letters[idx]}</span>
            <span>${opt}</span>
        `;
        
        btn.addEventListener('click', () => {
            selectOption(idx);
        });
        
        optionsContainer.appendChild(btn);
    });
    
    // Prev/Next Button states
    document.getElementById('quiz-prev-btn').disabled = (currentQuestionIndex === 0);
    if (currentQuestionIndex === 19) {
        document.getElementById('quiz-next-btn').textContent = "Zakończ Test";
    } else {
        document.getElementById('quiz-next-btn').textContent = "Następne";
    }
}

function selectOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Re-render to show selection
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, idx) => {
        if (idx === optionIndex) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
}

function quizPrevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuizQuestion();
    }
}

function quizNextQuestion() {
    if (currentQuestionIndex < 19) {
        currentQuestionIndex++;
        renderQuizQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    clearInterval(quizTimerInterval);
    document.getElementById('quiz-active-screen').classList.add('hidden');
    document.getElementById('quiz-results-screen').classList.remove('hidden');
    
    // Calculate score
    let score = 0;
    activeQuizQuestions.forEach((q, idx) => {
        if (userAnswers[idx] === q.answer) {
            score++;
        }
    });
    
    const percent = Math.round((score / 20) * 100);
    
    // Grading logic based on professor criteria:
    // 19-20: ocena z PS + 0.5
    // 14-18: ocena z PS
    // 10-13: ocena z PS - 0.5
    // 0-9: ocena niedostateczna
    let gradeText = "";
    let gradeColor = "";
    let iconClass = "";
    
    if (score >= 19) {
        gradeText = "Ocena z PS + 0.5";
        gradeColor = 'var(--accent-emerald)';
        iconClass = "fa-solid fa-trophy";
    } else if (score >= 14) {
        gradeText = "Ocena z PS";
        gradeColor = 'var(--accent-gold)';
        iconClass = "fa-solid fa-medal";
    } else if (score >= 10) {
        gradeText = "Ocena z PS - 0.5";
        gradeColor = 'var(--accent-blue)';
        iconClass = "fa-solid fa-square-poll-vertical";
    } else {
        gradeText = "Niedostateczna (2.0)";
        gradeColor = 'var(--accent-rose)';
        iconClass = "fa-solid fa-circle-exclamation";
    }
    
    // Render Results
    document.getElementById('results-icon').className = `${iconClass} trophy-icon`;
    document.getElementById('results-icon').style.color = gradeColor;
    document.getElementById('results-score').textContent = `${score} / 20`;
    document.getElementById('results-percent').textContent = `(${percent}%)`;
    document.getElementById('results-grade').textContent = gradeText;
    document.getElementById('results-grade').style.color = gradeColor;
    
    // Update Stats
    appStats.attempts++;
    appStats.totalPoints += score;
    if (appStats.bestScore === null || score > appStats.bestScore) {
        appStats.bestScore = score;
    }
    appStats.avgScore = Math.round((appStats.totalPoints / appStats.attempts) * 10) / 10;
    
    // Save
    localStorage.setItem('atif_stats', JSON.stringify(appStats));
    updateStatsDisplay();
    
    // Build Review Cards
    buildAnswersReview();
}

function updateStatsDisplay() {
    document.getElementById('stat-attempts').textContent = appStats.attempts;
    document.getElementById('stat-best-score').textContent = appStats.bestScore !== null ? `${appStats.bestScore} / 20` : '--';
    document.getElementById('stat-avg-score').textContent = appStats.avgScore !== null ? `${appStats.avgScore} / 20` : '--';
}

function restartQuiz() {
    startQuiz();
}

function toggleAnswersReview() {
    const area = document.getElementById('answers-review-area');
    const btn = document.getElementById('view-answers-btn');
    if (area.classList.contains('hidden')) {
        area.classList.remove('hidden');
        btn.textContent = "Ukryj Odpowiedzi";
        // Smooth scroll to reviews
        area.scrollIntoView({ behavior: 'smooth' });
    } else {
        area.classList.add('hidden');
        btn.textContent = "Przeglądaj Odpowiedzi";
    }
}

function buildAnswersReview() {
    const container = document.getElementById('reviews-list-container');
    container.innerHTML = '';
    
    activeQuizQuestions.forEach((q, idx) => {
        const isCorrect = (userAnswers[idx] === q.answer);
        const card = document.createElement('div');
        card.className = `review-card ${isCorrect ? 'correct-card' : 'incorrect-card'}`;
        
        const statusBadge = isCorrect 
            ? '<span class="review-status-badge correct-badge"><i class="fa-solid fa-check"></i> Poprawna</span>'
            : '<span class="review-status-badge incorrect-badge"><i class="fa-solid fa-xmark"></i> Błędna</span>';
            
        let optionsHTML = '';
        const letters = ['A', 'B', 'C', 'D'];
        q.options.forEach((opt, optIdx) => {
            let optClass = 'review-option';
            let icon = '';
            
            if (optIdx === q.answer) {
                optClass += ' correct';
                icon = '<i class="fa-solid fa-check"></i> ';
            } else if (optIdx === userAnswers[idx]) {
                optClass += ' incorrect selected';
                icon = '<i class="fa-solid fa-xmark"></i> ';
            }
            
            optionsHTML += `
                <div class="${optClass}">
                    <span class="option-marker">${letters[optIdx]}</span>
                    <span>${icon}${opt}</span>
                </div>
            `;
        });
        
        card.innerHTML = `
            <div class="review-question-header">
                <span class="review-question-text">${idx + 1}. ${q.question}</span>
                ${statusBadge}
            </div>
            <div class="review-options">
                ${optionsHTML}
            </div>
            <div class="review-explanation">
                <strong>Wyjaśnienie:</strong> ${q.explanation}
            </div>
        `;
        
        container.appendChild(card);
    });
}

// 5. CALCULATORS
function initCalculators() {
    // Position sizing calculator
    document.getElementById('calc-position-btn').addEventListener('click', () => {
        const cap = parseFloat(document.getElementById('calc-capital').value);
        const riskPercent = parseFloat(document.getElementById('calc-risk').value);
        const sl = parseFloat(document.getElementById('calc-stoploss').value);
        
        if (isNaN(cap) || isNaN(riskPercent) || isNaN(sl) || cap <= 0 || riskPercent <= 0 || sl <= 0) {
            alert("Proszę wprowadzić prawidłowe dane liczbowe większe od 0.");
            return;
        }
        
        const maxLoss = cap * (riskPercent / 100);
        const posSize = maxLoss / sl;
        
        document.getElementById('res-loss-val').textContent = `${maxLoss.toFixed(2)} PLN`;
        document.getElementById('res-size-val').textContent = `${posSize.toFixed(4)} jednostek / lotów`;
        document.getElementById('calc-position-result').classList.remove('hidden');
    });
    
    // Gordon-Shapiro Calculator
    document.getElementById('calc-gordon-btn').addEventListener('click', () => {
        const div = parseFloat(document.getElementById('calc-div').value);
        const rPercent = parseFloat(document.getElementById('calc-r').value);
        const gPercent = parseFloat(document.getElementById('calc-g').value);
        
        if (isNaN(div) || isNaN(rPercent) || isNaN(gPercent) || div <= 0 || rPercent <= 0 || gPercent < 0) {
            alert("Proszę wprowadzić prawidłowe dane liczbowe.");
            return;
        }
        
        const r = rPercent / 100;
        const g = gPercent / 100;
        
        if (r <= g) {
            alert("Błąd: wymagana stopa zwrotu (r) musi być ściśle większa niż stopa wzrostu dywidendy (g).");
            return;
        }
        
        const val = div / (r - g);
        document.getElementById('res-gordon-val').textContent = `${val.toFixed(2)} PLN`;
        document.getElementById('calc-gordon-result').classList.remove('hidden');
    });
}

// 6. SZYBKI TRENING (PRACTICE MODE)
function initPracticeEvents() {
    document.getElementById('start-practice-btn').addEventListener('click', startPractice);
    document.getElementById('resume-practice-btn').addEventListener('click', resumePractice);
    document.getElementById('practice-next-btn').addEventListener('click', nextPracticeQuestion);
    document.getElementById('practice-quit-btn').addEventListener('click', quitPractice);
    document.getElementById('restart-practice-btn').addEventListener('click', restartPractice);
    
    // Check if there is saved progress on startup
    checkPracticeResume();
}

function savePracticeToLocalStorage() {
    localStorage.setItem('atif_practice_queue_ids', JSON.stringify(practiceQueue.map(q => q.id)));
    localStorage.setItem('atif_practice_done_count', practiceDoneCount.toString());
    localStorage.setItem('atif_practice_correct_count', practiceCorrectCount.toString());
    localStorage.setItem('atif_practice_total_answers', practiceTotalAnswers.toString());
}

function clearPracticeLocalStorage() {
    localStorage.removeItem('atif_practice_queue_ids');
    localStorage.removeItem('atif_practice_done_count');
    localStorage.removeItem('atif_practice_correct_count');
    localStorage.removeItem('atif_practice_total_answers');
}

function checkPracticeResume() {
    const queueIdsStr = localStorage.getItem('atif_practice_queue_ids');
    const startBtn = document.getElementById('start-practice-btn');
    const resumeBtn = document.getElementById('resume-practice-btn');
    
    if (queueIdsStr) {
        try {
            const ids = JSON.parse(queueIdsStr);
            if (Array.isArray(ids) && ids.length > 0) {
                resumeBtn.classList.remove('hidden');
                startBtn.textContent = "Rozpocznij Nowy Trening";
                return;
            }
        } catch (e) {
            console.error("Error parsing practice queue from LocalStorage:", e);
        }
    }
    
    // If no valid saved progress
    resumeBtn.classList.add('hidden');
    startBtn.textContent = "Rozpocznij Trening";
}

function startPractice() {
    // Clear any previous saved progress first
    clearPracticeLocalStorage();
    
    // Shuffled pool of all questions
    practiceQueue = [...QUESTIONS_POOL].sort(() => 0.5 - Math.random());
    practiceDoneCount = 0;
    practiceCorrectCount = 0;
    practiceTotalAnswers = 0;
    
    // Save initial state to LocalStorage
    savePracticeToLocalStorage();
    
    // Toggle screens
    document.getElementById('practice-start-screen').classList.add('hidden');
    document.getElementById('practice-results-screen').classList.add('hidden');
    document.getElementById('practice-active-screen').classList.remove('hidden');
    
    renderPracticeQuestion();
}

function resumePractice() {
    const queueIdsStr = localStorage.getItem('atif_practice_queue_ids');
    if (!queueIdsStr) {
        startPractice();
        return;
    }
    
    try {
        const ids = JSON.parse(queueIdsStr);
        // Map saved IDs back to QUESTIONS_POOL objects
        practiceQueue = ids.map(id => QUESTIONS_POOL.find(q => q.id === id)).filter(Boolean);
        
        practiceDoneCount = parseInt(localStorage.getItem('atif_practice_done_count')) || 0;
        practiceCorrectCount = parseInt(localStorage.getItem('atif_practice_correct_count')) || 0;
        practiceTotalAnswers = parseInt(localStorage.getItem('atif_practice_total_answers')) || 0;
        
        if (practiceQueue.length === 0) {
            startPractice();
            return;
        }
        
        // Toggle screens
        document.getElementById('practice-start-screen').classList.add('hidden');
        document.getElementById('practice-results-screen').classList.add('hidden');
        document.getElementById('practice-active-screen').classList.remove('hidden');
        
        renderPracticeQuestion();
    } catch (e) {
        console.error("Failed to resume practice, starting fresh:", e);
        startPractice();
    }
}

function renderPracticeQuestion() {
    if (practiceQueue.length === 0) {
        finishPractice();
        return;
    }
    
    practiceCurrentQuestion = practiceQueue[0];
    practiceHasAnswered = false;
    
    // Update stats display
    document.getElementById('practice-stat-done').textContent = practiceDoneCount;
    document.getElementById('practice-stat-remaining').textContent = practiceQueue.length;
    
    const accuracy = practiceTotalAnswers > 0 
        ? Math.round((practiceCorrectCount / practiceTotalAnswers) * 100) 
        : 0;
    document.getElementById('practice-stat-accuracy').textContent = `${accuracy}%`;
    
    // Lecture tag & Question text
    document.getElementById('practice-lecture-tag').textContent = `Wykład ${practiceCurrentQuestion.lecture}`;
    document.getElementById('practice-question-text').textContent = practiceCurrentQuestion.question;
    
    // Options
    const container = document.getElementById('practice-options-container');
    container.innerHTML = '';
    
    practiceCurrentQuestion.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        
        const letters = ['A', 'B', 'C', 'D'];
        btn.innerHTML = `
            <span class="option-marker">${letters[idx]}</span>
            <span>${opt}</span>
        `;
        
        btn.addEventListener('click', () => {
            selectPracticeOption(idx);
        });
        
        container.appendChild(btn);
    });
    
    // Hide explanation and next button
    document.getElementById('practice-explanation-box').classList.add('hidden');
    document.getElementById('practice-next-btn').classList.add('hidden');
}

function selectPracticeOption(idx) {
    if (practiceHasAnswered) return;
    practiceHasAnswered = true;
    practiceTotalAnswers++;
    
    const correctIdx = practiceCurrentQuestion.answer;
    const isCorrect = (idx === correctIdx);
    
    const buttons = document.querySelectorAll('#practice-options-container .option-btn');
    const expBox = document.getElementById('practice-explanation-box');
    const fbTitle = document.getElementById('practice-feedback-title');
    const expText = document.getElementById('practice-explanation-text');
    
    // Visual feedback for buttons
    buttons.forEach((btn, buttonIdx) => {
        if (buttonIdx === correctIdx) {
            btn.classList.add('correct-option');
        } else if (buttonIdx === idx) {
            btn.classList.add('incorrect-option');
        }
    });
    
    // Explanation box styling
    expBox.classList.remove('hidden', 'correct-box', 'incorrect-box');
    expText.innerHTML = practiceCurrentQuestion.explanation;
    
    if (isCorrect) {
        practiceCorrectCount++;
        practiceDoneCount++;
        
        expBox.classList.add('correct-box');
        fbTitle.textContent = "Poprawnie!";
        
        // Remove from queue
        practiceQueue.shift();
    } else {
        expBox.classList.add('incorrect-box');
        fbTitle.textContent = "Błędna odpowiedź!";
        
        // Move to the end of the queue
        const currentQ = practiceQueue.shift();
        practiceQueue.push(currentQ);
    }
    
    // Save updated state to LocalStorage
    savePracticeToLocalStorage();
    
    // Update active stats immediately (like remaining count after correct answer)
    document.getElementById('practice-stat-remaining').textContent = practiceQueue.length;
    const accuracy = Math.round((practiceCorrectCount / practiceTotalAnswers) * 100);
    document.getElementById('practice-stat-accuracy').textContent = `${accuracy}%`;
    
    // Show next button
    document.getElementById('practice-next-btn').classList.remove('hidden');
}

function nextPracticeQuestion() {
    renderPracticeQuestion();
}

function quitPractice() {
    // Check/update resume button visibility when going back to start screen
    checkPracticeResume();
    
    // Toggle screens back to start screen
    document.getElementById('practice-active-screen').classList.add('hidden');
    document.getElementById('practice-start-screen').classList.remove('hidden');
}

function finishPractice() {
    // Clear saved progress since the session is completed successfully!
    clearPracticeLocalStorage();
    
    document.getElementById('practice-active-screen').classList.add('hidden');
    document.getElementById('practice-results-screen').classList.remove('hidden');
    document.getElementById('practice-results-total').textContent = `${practiceDoneCount} pytań`;
}

function restartPractice() {
    startPractice();
}


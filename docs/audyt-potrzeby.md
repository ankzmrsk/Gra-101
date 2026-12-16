# Audyt: czy gra i posty odpowiadają na potrzeby kandydatów

Stan: 16.12.2026. Audyt, nie zmiany: żadnego pliku gry nie ruszałem.

Na czym się opieram:
- kod: `index.html` (zakładka „Przyszłość”: `renderPrz()`, `finalBox()`, `calcPts()`; postaci `PEOPLE`; wiadomości Liska `MSGS`), `tresci-nowe.js`, `zatwierdzone.js`, `dla-doroslych.html`;
- grę uruchomioną lokalnie (Playwright, emulacja iPhone 13, `file://`, Supabase odcięty): ekran startowy, zakładka „Przyszłość” u nowego gracza i finał po wymuszeniu `S.gens.kosmos = 1`;
- `docs/research-kandydaci.md` (oznaczenia ✔/◐/✖ biorę stamtąd), `docs/research-motywacja.md`, `CLAUDE.md`, `docs/plan-publikacji.md`;
- opis czterech postów od autorki (samych filmów nie widziałem).

Oznaczenia w tym dokumencie: [kod] – sprawdziłem w kodzie albo w uruchomionej grze; [research] – stoi w researchu (z jego oceną ✔/◐); ✖ – mój wniosek albo domysł.

## Streszczenie

Dobrze pokryta jest warstwa „zasady i punkty”: kalkulator liczy dokładnie tak jak rekrutacja, gra mówi, że egzaminu nie da się oblać, że progi z zeszłego roku są publiczne i jak ich szukać, a trzy drogi opisuje bez wartościowania. Dobrze pokryte jest też to, co research nazywa „elastycznym planowaniem”: Pan Synapsa, opcja „Jeszcze nie wiem”, przycisk „zmień plan” i zdanie „masz czas na zmiany”. Posty 3 i 4 trafiają w realne luki (progi, różnice między szkołami), a posty 1 i 2 – w naukę i w trend fałszywych „przecieków”.

Najbardziej brakuje trzech rzeczy. Po pierwsze, jednego zdania o liście szkół: wybiera się zwykle trzy, w kolejności, i warto mieć wśród nich szkołę „na pewno” – to odpowiedź na tysiące kandydatów bez miejsca po pierwszym etapie, a w grze ani w postach tego nie ma [kod]. Po drugie, czegokolwiek o poznaniu siebie („co cię kręci”), czyli trudności, którą doradcy wskazują najczęściej obok samej decyzji (46%, ✔ IBE 2026). Po trzecie, branżówki i technikum jako wyboru konkretnego zawodu, a nie „szkoły, która została” – opis jest uczciwy, ale nie podsuwa, jak wybrać zawód. Finał, który zmusza do konkretu (jedna szkoła, próg, dzień otwarty), otwiera się dopiero przy ostatniej maszynie [kod], więc ✖ duża część dzieci może do niego nie dojść przed marcem.

## Potrzeby z researchu a gra i posty

| Potrzeba lub luka (research) | Co robią gra i posty | Ocena | Propozycja |
|---|---|---|---|
| Zasady punktów: egzamin + świadectwo, mnożniki, oceny (✔ IBE 2024) | Kalkulator liczy 0,35/0,35/0,3, oceny 18/17/14/8/2, pasek +7, wolontariat +3; Pani Progowska powtarza zasady [kod]. Post 3 pokazuje to na liczbach (rachunek 24,5 − 3 − 3 − 7 = 11,5 się zgadza). | pokryte | Bez zmian. |
| Egzamin bez progu zdawalności (✔ CKE 2026) | Bożenka: „Tego egzaminu nie da się oblać” [kod]. W postach brak. | częściowo | Temat posta (prosty). |
| Progi z zeszłego roku: skąd je wziąć (✔ IBE; ◐ Radio Kraków o niedopasowaniu do progów) | Lisek przy Kuratorium, Pani Kompas, krok 2 finału („wpisz w wyszukiwarkę »progi punktowe« i nazwę miasta”), pole „Twój cel” od początku gry [kod]. Post 3 ma planszę o szukaniu progów. | pokryte | Dopisać, że próg dotyczy konkretnej klasy (oddziału), nie całej szkoły – w grze to jest w jednym zdaniu na górze zakładki [kod], w poście 3 warto to powtórzyć. |
| Lista szkół: kilka w kolejności, szkoła „na pewno” (✔ IBE 2024; ✖ research: „typowy błąd to lista z samych marzeń”) | Nie ma nigdzie: ani w grze, ani w postach [kod]. Finał prowadzi do jednej szkoły. | brak | Jedno zdanie (postać albo krok finału) i osobny post. Najważniejsza propozycja. |
| Terminy rekrutacji (wniosek, wyniki, potwierdzenie woli) | Gra ma daty egzaminu i wyników (Bożenka) [kod], terminów rekrutacji nie ma. | brak | ✖ Terminy ogłasza każde kuratorium osobno – w grze tylko metoda: „terminy rekrutacji publikuje kuratorium w twoim województwie, zwykle w styczniu–lutym” (◐ – do sprawdzenia przed użyciem). Post w lutym. |
| Samodzielna decyzja – trudność nr 1 (66%, ✔ IBE 2026) | Finał rozbija decyzję na trzy małe kroki, każdy można zmienić [kod]. | częściowo | Finał otwierać wcześniej (patrz propozycje). Rozmowy gra nie zastąpi i nie powinna. |
| Poznanie siebie, predyspozycje (46%, ✔ IBE 2026; dzieci robią „szybkie testy na telefonie”) | Nic. Krok 1 finału pyta o drogę, nie o to, co dziecko lubi [kod]. | brak | Mały quiz „co cię kręci” – wymaga decyzji autorki, łatwo o ścianę tekstu. |
| Za wysokie albo za niskie ambicje (48%) | Kalkulator pokazuje „brakuje X pkt” / „masz X pkt zapasu” [kod]. | częściowo | Łączy się z listą szkół: marzenie + realna + pewna. |
| Wybór jednej z kilku podobnych szkół (43%) | Dzień otwarty: „popatrz, czy ludzie tam ze sobą gadają”, „zapytaj uczniów, jak im się uczy” [kod]. | częściowo | Ewentualnie 2–3 pytania na dzień otwarty jako kwestie postaci (jedno zdanie każda). |
| Elastyczne planowanie, „z każdej drogi można zawrócić” (✔ IBE 2026; K2 w `research-motywacja.md`) | Synapsa („Masz czas na zmiany”), „Jeszcze nie wiem”, „zmień plan”, Kompas („Rada jest po to, żeby złożyć z niej własny plan”) [kod]. Post 4 tego nie mówi. | pokryte w grze, częściowo w postach | Slajd w poście 4. |
| Branżówka z wyboru, nie „bo zostało” (✔ IBE 2026, s. 53–55) | Opis bez wartościowania, droga do matury przez branżową II stopnia [kod]. Post 4 to samo. Brak podpowiedzi, jak wybrać zawód. | częściowo | Zdanie: „W branżówce wybierasz zawód, nie budynek. Najpierw zawód, potem szkoła.” (✖ propozycja, do oceny autorki). |
| Kontakt z zawodem, ludzie, którzy daną pracę wykonują (✔ IBE 2015) | Komisja: „Zapytaj kogoś starszego, jak jest w jego szkole” [kod]. O zawodach nic. | częściowo | Kwestia w stylu „Zapytaj kogoś, kto to robi, co robi w poniedziałek rano”. Posty: krótkie „dzień z życia” technika/elektryka – wymaga ludzi, decyzja autorki. |
| Za późny start: decyzja w 2. semestrze 8. klasy (✔ IBE 2026, s. 80) | Kalkulator i pole „Twój cel” od pierwszej minuty; Lisek kieruje do „Przyszłości” po 6 pojęciach [kod]. Finał dopiero przy Rakiecie albo 100% [kod]. Gra jest pisana pod 8. klasę (licznik dni do egzaminu). | częściowo | Otworzyć finał wcześniej. ✖ 7. klasa: gra działa, ale kanały i teksty są ustawione na 8. klasę – to decyzja o grupie docelowej, nie o kodzie. |
| Wieś i małe miasta: autoselekcja, dalsza szkoła nawet nie jest brana pod uwagę (✔ Dolata i in. 2025) | Lisek przy balonie: szkoła „godzinę autobusem dalej. Albo ma internat. Nie musisz jej wybrać.” [kod] – dokładnie w duchu researchu. Ale to 11. maszyna, ✖ późno. | częściowo | Tę samą myśl dać wcześniej (postać albo krok 2 finału). Stypendiów i dojazdów gra nie rozwiąże – i nie powinna obiecywać. |
| Presja rodziców (41–53%) | `dla-doroslych.html` istnieje; decyzja autorki: rodzice nie są kanałem (`plan-publikacji.md`). | częściowo, świadomie | Bez zmian w grze. ✖ Kalkulator z planem może być punktem wyjścia do rozmowy z rodzicem – to dziecko decyduje, czy go pokaże. |
| Stres (◐ różne raporty; K11 ✔CH) | Zła odpowiedź nic nie kosztuje, przerwa co 45 min, kwestie komisji i Synapsy o stresie [kod]. | pokryte | Bez zmian. Patrz uwaga o liczniku dni niżej. |
| Fałszywe „przecieki” na TikToku (◐ Eska 2026) | Fabuła gry („przeciek” = cke.gov.pl) i post 1. | pokryte | Dobry, powtarzalny motyw postów. |
| Doradztwo: 10 h w roku, uczniowie nie wiedzą, po co (✔ IBE 2026) | Kompas: „Doradztwo zawodowe masz w 7. i 8. klasie po 10 godzin w roku” [kod]. Doradcy jako kanał w `plan-publikacji.md`. | częściowo | ✖ Kwestia mówiąca, z czym na takie zajęcia przyjść (np. z wynikiem z kalkulatora), zamiast samej liczby godzin. |

## Sprzeczności z założeniami z CLAUDE.md

1. Suwaki kalkulatora „startują od twojego opanowania w grze” [kod]. CLAUDE.md mówi, że opanowanie nie jest przewidywanym wynikiem egzaminu i tak go nie nazywamy. Gra tak go nie nazywa, ale używa go jak wyniku. Skutek widziałem w uruchomionej grze: nowy gracz widzi „egzamin: 0 / 100” i łącznie 56 / 200 pkt. ✖ To może zniechęcić i działa jak etykieta, której research każe unikać. Wymaga decyzji autorki (propozycja 3).
2. Lisek („probne”): „Badania mówią, że takie małe próby zmniejszają stres przed prawdziwym. Serio.” [kod]. Tej tezy nie ma w `research-motywacja.md` ani w `research-kandydaci.md`, a CLAUDE.md wpuszcza do gry tylko tezy ✔. ✖ Z mojej wiedzy (bez sprawdzania źródła w tej sesji) są badania o „retrieval practice” i lęku przed testem, ale wyniki opierają się głównie na deklaracjach uczniów. Albo sprawdzić źródło, albo złagodzić do „mały próbny egzamin, tylko bez stresu”.
3. Licznik „do egzaminu N dni” jest stale w nagłówku [kod]. CLAUDE.md zakazuje „odliczania pod presją”. Licznik niczego nie odbiera i nic nie wymusza, a smaczek 67 jest decyzją autorki, więc ✖ to raczej napięcie niż złamanie zasady. Do zapytania grupy testowej, czy ten licznik ich stresuje.
4. Lisek przy „Dronie”: „Inni ósmoklasiści nie zabierają ci punktów z arkusza” [kod]. To prawda o egzaminie, ale w rekrutacji progi zależą od innych kandydatów. ✖ Nie jest to sprzeczność z CLAUDE.md (raczej zgodne z zakazem porównań), tylko ryzyko nieporozumienia, gdy dziecko połączy to z progami. Nie zmieniałbym, ewentualnie dopisać „z arkusza” mocniej.
5. Poza tematem, ale znalezione: komentarz w `zatwierdzone.js` mówi, że zadania „trafią na koniec EXTRA, a ta lista zniknie”, a CLAUDE.md: „NOWE nie przenosimy już do EXTRA”. Komentarz jest nieaktualny.

Posty: nie znalazłem sprzeczności z zasadami. Post 1 nie straszy, post 2 nie mierzy czasu ani nie ocenia wyniku („Ile masz dobrze?” jest pytaniem do siebie), post 3 nie utożsamia punktów z wartością, post 4 powtarza „żadna nie jest dla gorszych”. Dwie uwagi: w poście 3 punkty pojawiają się bez zdania „punkty to przepustka do konkretnej szkoły” – ✖ warto je dodać, bo pytanie „120 punktów to dużo?” zaprasza do oceniania siebie. Termin próbnego (14–16.12) jest w `plan-publikacji.md` oznaczony ◐ – nie sprawdzałem, czy angielski był 16.12.

## Propozycje, od najważniejszych

1. Lista szkół i szkoła „na pewno”. W grze jedno zdanie, np. u Pani Progowskiej: „Wpisujesz kilka szkół po kolei. Jedna niech będzie taka, do której wejdziesz na pewno.” Do tego post (luty–marzec, przed wnioskami): „Dlaczego trzecia szkoła na liście jest najważniejsza”. Prosta. Decyzja autorki: czy kwestia ma podawać liczbę szkół – IBE pisze „zwykle 3” (✔ IBE 2024), ale systemy różnią się między miastami, więc bezpieczniej „kilka”.
2. Finał wcześniej. Teraz otwiera go pierwsza Rakieta albo 100% opanowania [kod]. ✖ Wystarczyłby warunek czasowy (np. po zatrudnieniu Pani Kompas albo od lutego), bo dzień otwarty i progi są potrzebne przed marcem, a nie po przejściu gry. Prosta zmiana warunku `finalOpen()`, ale zmienia rytm fabuły („101%” jako nagroda na końcu) – decyzja autorki. Alternatywa bez ruszania fabuły: kroki 2 i 3 dostępne wcześniej jako zwykłe pola w „Przyszłości” (pole „Twój cel” już tak działa), a „101%” dalej dopiero na końcu.
3. Kalkulator bez opanowania na starcie. Suwaki od 50% albo od średniej krajowej z CKE, z dopiskiem „przesuń na swój wynik z próbnego”. ✖ Lepsze niż „egzamin 0 / 100” u nowego gracza i zgodne z CLAUDE.md. Prosta. Wymaga decyzji autorki, bo teraz suwaki łączą kalkulator z postępem w grze (to też ma sens: „widzisz, że nauka coś daje”). Pasuje do stycznia, gdy dzieci dostaną wyniki próbnego.
4. Branżówka i technikum: najpierw zawód. Jedno zdanie w opisie branżówki albo u Pani Kompas: „W branżówce i technikum wybierasz zawód. Najpierw zawód, potem szkoła, która go uczy.” Prosta. Treść do oceny autorki pod kątem wartościowania (✖ nie powinno brzmieć jak „uważaj, bo się zamkniesz”).
5. Ta sama myśl co przy balonie, ale wcześniej: „Sprawdź też szkoły w sąsiednim mieście. Czasem jest tam to, czego szukasz.” Kwestia postaci albo dopisek w kroku 2 finału. Prosta. Odpowiada na najmocniejszy wynik researchu (autoselekcja poza dużymi miastami, ✔ Dolata i in. 2025), bez obiecywania dojazdów.
6. Poznanie siebie – mały quiz „co cię kręci” (3–5 pytań z obrazkami, wynik: dwie–trzy przykładowe ścieżki w każdej z trzech dróg, z dopiskiem, że to podpowiedź, nie diagnoza). Nieprosta: łatwo o ścianę tekstu i o udawanie testu predyspozycji. Wynik zostaje w telefonie, nic nie idzie na serwer. Decyzja autorki, czy w ogóle. ✖ Tańsza wersja: krok 1 finału z czterema przyciskami „lubię: ręce / ludzi / liczby / tworzyć”, prowadzącymi do przykładów zawodów.
7. Pytania na dzień otwarty jako kwestie postaci (np. „Zapytaj, ile godzin praktyk mają w tygodniu”, „Zapytaj, ile osób zdaje maturę”). Jedno zdanie naraz, bez listy. Prosta. Druga połowa – rozmowa z kimś, kto zna dziecko – zostaje poza grą, i dobrze.
8. Kwestia Liska o badaniach: sprawdzić źródło albo zmienić tekst (sprzeczność 2). Prosta.
9. Licznik dni: zapytać grupę testową, zanim cokolwiek zmienić (sprzeczność 3). Decyzja autorki.

Tematy postów (od najważniejszych; każdy jest prosty w produkcji, bo opiera się na tym, co już jest w grze albo w researchu):

1. „Trzy szkoły na liście. Ta trzecia jest najważniejsza.” Lista, kolejność, szkoła „na pewno”. Luty–marzec. Wymaga sprawdzenia zasad w swoim województwie przed publikacją (◐).
2. „Egzaminu ósmoklasisty nie da się oblać.” Brak progu zdawalności (✔ CKE 2026), wynik w procentach, punkty liczą się dopiero w rekrutacji. Dobry po wynikach próbnego (styczeń), łagodzi stres.
3. „Zmieniasz zdanie co tydzień? To normalne.” Elastyczne planowanie (✔ IBE 2026) i przebudowa mózgu (✔ K1–K2). Bez nazwisk badaczy. Pasuje jako dopowiedzenie do posta 4 albo jako slajd w nim.
4. „Najpierw zawód, potem szkoła.” Dla przyszłych uczniów technikum i branżówki: wybór zawodu, a nie budynku. Wymaga decyzji autorki co do tonu.
5. „Dobra szkoła może być w sąsiednim mieście.” Krótko, bez „wyjedź koniecznie”: sprawdź, nie musisz wybierać. Pod dzieci spoza dużych miast.
6. „Dzień otwarty: 3 pytania, które warto zadać.” Marzec, razem z przypomnieniem o kroku 3 finału.
7. „Po co ci te 10 godzin doradztwa?” Z czym przyjść do doradcy (np. z wynikiem z kalkulatora). ✖ Może pomóc też w kanale „doradcy” z `plan-publikacji.md`.

Uwagi do zaplanowanych postów: w poście 3 dodać zdanie, że próg dotyczy konkretnej klasy i zmienia się co roku, oraz że punkty to przepustka, nie ocena człowieka. W poście 4 dodać slajd „wybór nie jest na zawsze” i, jeśli autorka się zgodzi, zdanie o wyborze zawodu przy branżówce.

Czego nie proponuję, choć research to wskazuje: zastępowania rozmowy z doradcą lub rodzicem, wpisywania przez dziecko konkretnej szkoły albo miasta na serwer, realnych progów w grze (zmieniają się co rok i zależą od miasta – wystarczy metoda), przypomnień wysyłanych przez grę.

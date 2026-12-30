# Ludzie w fabryce – postacie, relacje, wątki (propozycja, 30.12.2026)

Dokument roboczy: scenariusz postaci z tablicy `PEOPLE` w `index.html`. Gry nie zmieniałem. Wszystko poniżej, łącznie z nowymi kwestiami, czeka na decyzję autorki.

Oznaczenia przy faktach:

- ✔ – fakt sprawdzony w oficjalnym źródle w sesji z 13–14.12.2026 (`docs/fakty-2027.md`, tam numery stron) albo w researchu (`docs/research-kandydaci.md`, `docs/research-motywacja.md`). W tej sesji źródeł nie otwierałem ponownie – opieram się na tamtych sprawdzeniach.
- ◐ – źródło wtórne, dane lokalne albo moja wiedza. Przed wpisaniem do gry trzeba sprawdzić.
- ✖ – mój domysł, wniosek albo pomysł scenariuszowy (nie fakt).

Skróty źródeł jak w `docs/fakty-2027.md`: [H] harmonogram CKE 2027, [I] informacja CKE o organizacji egzaminu 2027, [P] komunikat CKE o przyborach 2027, [O] informator – część ogólna, [IP] / [IM] / [IA] informatory z polskiego, matematyki i angielskiego, [R] rozporządzenie o rekrutacji (Dz.U. 2025 poz. 464), [PO] Prawo oświatowe (Dz.U. 2026 poz. 820), [RPN] ramowe plany nauczania (Dz.U. 2026 poz. 1028). Z `docs/research-kandydaci.md`: IBE 2024 (monitoring karier, absolwenci 2023), Kamieniecka 2015.

Kwestie bez oznaczenia to żarty, charakter postaci albo rady bez twardego faktu.

## 1. Kilka zasad, z których wynikają postacie

To są moje założenia scenariuszowe i psychologiczne (✖, z wiedzy ogólnej o pisaniu postaci i o nastolatkach, chyba że podaję tezę z `research-motywacja.md`).

1. Każda postać ma jedną słabostkę, która jest dorosła i niegroźna: Bożenka chce wyjść o 15:00, Pani Nawias musi domykać nawiasy, Ministra mówi hasłami. Nikt nie ma wady w rodzaju „słaby z matmy” ani „nie zdał”. Dorosły, który ma śmieszną wadę i o niej wie, jest dla 14-latka bezpieczniejszy niż dorosły idealny: pokazuje, że niedoskonałość to normalny stan człowieka. Etykiet nie przyklejamy nawet postaciom (K4).
2. Wiedza wynika z charakteru, nie z funkcji. Pani Bożenka podaje daty, bo jest zmęczona pytaniami w okienku i chce mieć to z głowy, a nie dlatego, że „jest od dat”. Wtedy fakt brzmi jak trik, a nie jak komunikat.
3. Autoironia zamiast moralizowania. Nastolatki szybko wyczuwają dorosłego, który „wie lepiej” (✖). Postacie śmieją się z siebie i z systemu, nigdy z gracza ani z nauczycieli.
4. Rada zostawia wybór (K6: nastolatek pyta o radę, żeby złożyć z niej własny plan). Tryb rozkazujący zostaje (decyzja autorki z 14.12.2026), ale postać może od razu ustąpić: „Tak bym zrobiła. Ty zrób po swojemu.”
5. Żadna postać nie mówi slangiem. Smaczki zostają tam, gdzie są (CLAUDE.md: dorosły na siłę mówiący slangiem to cringe). Wyjątek: postać może slangu nie rozumieć, to bezpieczny żart.
6. Running gag działa, gdy powtarza się w różnych sytuacjach i raz się łamie. Każda postać ma jeden.
7. Gracz nigdy nie jest oceniany przez postać. Postacie mówią o arkuszu, o szkole, o sobie – nie o tym, ile gracz umie.

Jedna uwaga do obecnego kodu, zanim dorysujemy wygląd: `personIcon()` koloruje ubranie według płci (Pan – niebieski, Pani – różowy). ✖ To stereotyp kolorystyczny, a do tego przy dziesięciu postaciach wszystkie panie wyglądają podobnie. Proponuję kolor ubrania przypisany postaci (niżej, w „Wygląd”), a płeć tylko w fryzurze.

## 2. Postacie

Kolejność jak w grze. Postacie przychodzą po minutach gry (`min`), zawsze w tej samej kolejności, więc późniejsze mogą nawiązywać do wcześniejszych.

### Pani Bożenka Stempel – z okienka (3 min)

Kim jest i skąd jest w fabryce. Pracuje w okienku sekretariatu. Do fabryki trafiła przypadkiem: ktoś pomylił drzwi i wpisał „okienko” na listę maszyn. Uznała, że jak już tu jest, to przynajmniej usiądzie. Jest pierwszą osobą, którą gracz spotyka, i pierwszą, do której wszyscy przychodzą z pytaniem.

Czego chce. Spokoju i wyjścia o 15:00. Żeby ludzie przestali pytać o to samo.

Słabostka. Udaje, że nic jej nie obchodzi („Nie dziś”), a wie wszystko, bo przez okienko przechodzi każda sprawa. Nie znosi zmian („Nowy system? Trzeci w mojej karierze.”).

Co w tym śmiesznego. Kubek „Nie dziś”, prawdziwa godzina w jej kwestii (już jest w grze), i to, że mówi o egzaminie tonem, jakim mówi się o kolejce do lekarza.

Jak mówi. Krótko, sucho, bez wykrzykników. Zdanie z faktem, zdanie o sobie.

- „Egzamin? W maju. Trzy dni. A teraz daj mi spokój.” (jest w grze)
- „Pytasz o to samo co wszyscy. Dobrze, że pytasz. Ale i tak powiem raz.”
- „Kawa stygnie, egzamin się nie zmienia. Jedno i drugie jest przewidywalne.”

Czego uczy. Logistyki: daty, godziny, czas trwania, wyniki, śniadanie, sen. I tego, że egzaminu nie da się oblać ✔ [O]. Mechanizm psychologiczny (✖): Bożenka jest jedynym dorosłym, na którym egzamin nie robi wrażenia. Jej nuda działa jak zimny prysznic dla katastrofizowania – skoro ona się nie przejmuje, to może nie jest tak strasznie. Do tego przewidywalność (znane daty, znany czas) zmniejsza niepokój bardziej niż pocieszanie (✖ ogólna wiedza o lęku).

Jak to wynika z charakteru. Chce mieć spokój, więc mówi rzeczy raz, konkretnie, i odsyła z tym gracza. Nie motywuje, bo jej się nie chce – i właśnie dlatego jej się wierzy.

Wygląd. Sylwetka okrągła, szeroka, siedzi (widać ją zza blatu okienka). Ciepły sweter w kolorze musztardowym, okulary na łańcuszku. Rekwizyt: kubek z napisem „Nie dziś”. Opcjonalnie pieczątka w drugiej ręce (nazwisko Stempel).

### Pan Marian Cichoń – z komisji w sali egzaminacyjnej (15 min)

Kim jest i skąd jest w fabryce. Nauczyciel z innej szkoły, który w maju siedzi w komisji. Do fabryki przyszedł, bo jest tu cicho, kiedy maszyny śpią. Z zasady zawsze jest „z innej szkoły” ✔ [I] – nigdzie nie jest u siebie, więc nikogo nie zna i nikt go nie zna.

Czego chce. Ciszy. Żeby wszystko poszło według instrukcji i żeby nikt nie musiał pisać drugi raz w czerwcu.

Słabostka. Boi się hałasu: skrzypiących butów, dzwoniącego telefonu, szelestu folii od kanapki. Mówi szeptem nawet tam, gdzie nie trzeba.

Co w tym śmiesznego. Miękkie buty, szept, pantomima. Jest bardziej zestresowany egzaminem niż uczniowie, choć on niczego nie pisze.

Jak mówi. Szeptem, w nawiasie didaskaliów albo bez nich, bardzo krótko.

- „Telefon zostaje za drzwiami. Smartwatch też.” (jest w grze)
- „(szeptem) Ja też się stresuję. A niczego nie piszę.”
- „Mogę ci powiedzieć, która jest godzina. Nic więcej. Takie zasady.”

Czego uczy. Zasad sali: telefon, woda, stolik, przybory, wyjście, instrukcja na pierwszej stronie, i oddechu przed otwarciem arkusza. Mechanizm (✖): sala egzaminacyjna to dla 14-latka nieznane miejsce z obcym dorosłym. Kiedy ten obcy dorosły okazuje się kimś, kto sam się trochę boi i pilnuje zasad, żeby nikt nie miał kłopotu, sala przestaje być wrogim terenem. To „próba generalna” sali w głowie.

Jak to wynika z charakteru. Lubi przewidywalność, więc zna zasady na pamięć. Nie może nic tłumaczyć w zadaniach ✔ [I], więc jego troskę widać tylko w drobiazgach: zegar, woda, oddech.

Wygląd. Wysoki, chudy, lekko przygarbiony, szary sweter z łatami na łokciach. Rekwizyt: palec na ustach albo wielkie miękkie kapcie (lepiej czytelne w małej ikonie: duże, jasne buty).

### Pani Kamila Kratka – układa zadania A, B, C, D (35 min)

Kim jest i skąd jest w fabryce. Układa zadania zamknięte. W fabryce sprawdza, czy maszyny mają cztery przyciski. Krzyżówki rozwiązuje długopisem, bez ołówka (jest w grze; pasuje do zasady, że na egzaminie piszesz długopisem ✔ [P]).

Czego chce. Żeby nikt nie zostawił pustej kratki. Puste pole boli ją fizycznie.

Słabostka. Na każde pytanie w życiu odpowiada w formie testu: A, B, C, D. Nie umie zostawić niczego bez odpowiedzi – nawet w rozmowie.

Co w tym śmiesznego. Running gag z opcjami: „Kawa czy herbata? A – kawa, B – herbata, C – obie, D – nie teraz.” Raz go łamie (niżej, w wątkach).

Jak mówi. Szybko, rzeczowo, w punktach. Lubi słowo „skreśl”.

- „Za złą odpowiedź 0, za pustą też 0. Strzał nic nie kosztuje.” (wersja z `przeglad-tekstow.md`)
- „Jak minął dzień? A – dobrze, B – źle, C – zależy, D – nie twoja sprawa. Ja: C.”
- „Skreśl dwie złe. Zostają dwie. To już nie zgadywanie, to rachunek.”

Czego uczy. Strategii przy zamkniętych: puste = zero ✔ [IM][IA][IP], skreślanie złych, „wróć na koniec”, czytanie polecenia do końca (pytania z „NIE”), zadania za 1 punkt albo 0 ✔ [IM][IA]. Mechanizm (✖): zadania zamknięte to miejsce, gdzie dziecko najczęściej czuje bezradność („nie wiem, więc nic”). Kratka zamienia bezradność w procedurę: nie musisz wiedzieć, wystarczy, że skreślisz. Mała sprawczość zamiast wielkiego „umiem/nie umiem”.

Jak to wynika z charakteru. Pusta kratka to jej wróg, więc jej rady są o tym, żeby nie zostawiać pustych – i żeby się nie zawiesić na jednym zadaniu.

Wygląd. Niska, drobna, sylwetka trójkątna (szeroka spódnica albo sukienka w kratkę). Czerwone włosy (w grze `hair:'#d6362f'`). Rekwizyt: czarny długopis za uchem i gazeta z krzyżówką.

### Pan Witold Synapsa – biolog od mózgu (45 min)

Kim jest i skąd jest w fabryce. Biolog, fikcyjny (CLAUDE.md: nie wzorowany wprost na żadnym badaczu). Przyszedł sprawdzić, czy fabryka wiedzy nie przegrzewa gracza. Nosi w plecaku gumowy mózg Zenka (jest w grze).

Czego chce. Żeby gracz przestał myśleć o sobie „jestem zepsuty”. To jego jedyna misja.

Słabostka. Wszystko tłumaczy mózgiem. Pozostali mu to wytykają i on to przyjmuje. To ważne, bo CLAUDE.md zabrania tłumaczenia wszystkiego „hormonami” – postać sama pilnuje tej granicy.

Co w tym śmiesznego. Rozmawia z Zenkiem jak z kolegą, przeprasza go, przedstawia innym. Zenek nigdy nie odpowiada.

Jak mówi. Spokojnie, ciekawie, jak ktoś, kto się zachwyca. Liczby wieku zamiast metafor (uwaga autorki: konkret zamiast obrazka).

- „Między 12. a 17. rokiem mózg mocno się przebudowuje. Stąd chaos w głowie i planach.” (jest w grze, K1 ✔)
- „Zenek mówi, że nie wszystko to mózg. Zenek jest mózgiem, więc to coś znaczy.”
- „Pani Bożenka twierdzi, że kolejka w okienku to nie biologia. Muszę jej przyznać rację.”

Czego uczy. Że chaos, zmiana zdania, gorszy rok w 7. klasie i „nie umiem matmy” to w dużej mierze etap, nie charakter (K1–K4 ✔), że pustka w głowie na egzaminie nie znaczy, że wiedza znikła (K11, ◐ – opis redakcji), że zła odpowiedź uczy (K7 ✔). Mechanizm (✖): to postać od „normalizacji”. Najmocniej działa nie pocieszenie, tylko wyjaśnienie, skąd się bierze to, co dziecko czuje – bo wtedy odczucie przestaje być dowodem na to, że coś z nim nie tak.

Jak to wynika z charakteru. Jest zachwycony mózgiem, więc mówi o nim z ciekawością, a nie z troską. To odróżnia go od tonu poradni.

Wygląd. Sylwetka gruszkowata, zielony sweter (zgodnie z `hair:'#6b8e23'` – może zielony szalik). Plecak, z którego wystaje różowy gumowy mózg. Rekwizyt: Zenek.

### Pani Kurator Elżbieta Progowska – od szkół w województwie (60 min)

Kim jest i skąd jest w fabryce. Pracuje w kuratorium. Przyszła, bo fabryka produkuje wiedzę, a wiedza to punkty, a punkty to jej działka. Liczy szybciej niż kalkulator (jest w grze).

Czego chce. Żeby każdy znał zasady liczenia punktów, zanim zacznie się nimi martwić.

Słabostka. Przelicza na punkty wszystko: zupę, pogodę, ludzi przy stole. Wie, że to jej skrzywienie, i sama pilnuje, żeby nie liczyć gracza.

Co w tym śmiesznego. „Ta zupa ma u mnie 14 punktów. Dobra, nie celująca.” Jej kalkulator jest zakurzony, bo nigdy go nie używa.

Jak mówi. Liczbami, dokładnie, z nutą dumy, kiedy coś się zgadza.

- „Polski i matma razy 0,35, angielski razy 0,3. Sprawdzałam trzy razy. Zgadza się.” (fakt jest w grze ✔ [R] § 3)
- „Przeliczam wszystko na punkty. Ciebie nie. Punkty to przepustka do szkoły, nie ocena człowieka.”
- „Pogoda dziś na 8 punktów. Dostateczna.” (8 pkt za ocenę dostateczną ✔ [R] § 4)

Czego uczy. Rekrutacji: 200 punktów, połowa egzamin, połowa świadectwo, oceny 18/17/14/8/2, pasek, wolontariat, lista szkół, szkoła „na pewno”. Mechanizm (✖): dla dziecka punkty są mglistym straszakiem („liczy się wszystko”). Progowska zamienia mgłę w rachunek, który da się zrobić na kartce. To odbiera punktom moc straszenia. Jej zdanie o „przepustce, nie ocenie człowieka” jest wprost z zasady CLAUDE.md, a w jej ustach jest wiarygodne, bo ona jedna naprawdę lubi punkty.

Jak to wynika z charakteru. Ktoś, kto kocha liczby, chce, żeby liczby były dobrze rozumiane – i najbardziej go irytuje, kiedy ktoś myli liczbę z człowiekiem.

Wygląd. Sylwetka prosta, prostokątna, brązowy kostium z dużymi guzikami. Kok. Rekwizyt: zakurzony kalkulator, który trzyma „na wszelki wypadek”.

### Pani Izabela Kompas – doradczyni zawodowa (80 min)

Kim jest i skąd jest w fabryce. Doradczyni zawodowa. Na biurku ma kompas i mówi, że to nie żart (jest w grze). Przyszła do fabryki, bo „fabryka bez kierunku to tylko hałas”.

Czego chce. Żeby gracz wybierał świadomie, zamiast trafiać przypadkiem. Nie żeby wybrał „dobrze” – żeby wiedział, co wybiera.

Słabostka. Na pytania odpowiada pytaniami. Wszystkich to męczy, ją też.

Co w tym śmiesznego. Jej kompas zawsze pokazuje drzwi. Każde drzwi, w każdym pokoju. Ona uznała, że to znak (to główny wątek, niżej).

Jak mówi. Ciepło, z pytaniem na końcu. Sama łapie się na tym, że znowu pyta.

- „A ty co o tym myślisz? Przepraszam. Zawodowe.”
- „Mój kompas znowu pokazuje drzwi. Codziennie. Zaczynam mu wierzyć.”
- „Rada jest po to, żeby złożyć z niej własny plan. Nie musisz jej kopiować.” (jest w grze, K6 ✔)

Czego uczy. Trzech dróg, dnia otwartego, pytań, które warto zadać, i rady „sprawdź konkretną szkołę i zawód, nie średnią” (CLAUDE.md, ten sam standard dla wszystkich dróg). Mechanizm (✖): doradcy najczęściej widzą u uczniów trudność w samodzielnej decyzji ✔ (IBE 2026, za `research-kandydaci.md`). Kompas nie decyduje za gracza i nawet z tego żartuje. Pytania zamiast odpowiedzi to jej wada, ale też dokładnie to, czego dziecko potrzebuje: ktoś, kto oddaje mu decyzję.

Jak to wynika z charakteru. Kompas nie mówi, dokąd iść – pokazuje kierunek. Ona też.

Wygląd. Średni wzrost, długi fioletowy szal (`hair:'#7a4fa0'`). Rekwizyt: kompas na łańcuszku albo na dłoni, igła pokazuje w bok (na drzwi).

### Pan Tadeusz Akapitowski – egzaminator, sprawdza wypracowania (100 min)

Kim jest i skąd jest w fabryce. Sprawdza wypracowania. „Tadeusz, ale nie Pan Tadeusz” (jest w grze). Do fabryki przyszedł z czerwonym długopisem i od razu podzielił regulamin na akapity.

Czego chce. Żeby każdy tekst dało się przeczytać. Kocha akapity, bo akapit to wdech dla czytelnika.

Słabostka. Pedant. Robi akapity w mowie: przerwę, potem „Enter.”, potem dalej. Poprawia kwestie innych postaci.

Co w tym śmiesznego. Mówi „Enter” na głos. Pilnuje, żeby w grze nie było ścian tekstu – jest strażnikiem zasady autorki. Martwi go, że jego nazwisko ma dużo liter.

Jak mówi. Krótkie zdania, wyraźne przerwy, czasem „Enter.” jako osobne słowo.

- „Akapity to punkty za kompozycję. Enter jest za darmo.” (jest w grze ✔ [IP])
- „Pani Ministra powiedziała trzy zdania bez akapitu. Wybaczyłem. Raz.”
- „Ten długopis jest czerwony z przyzwyczajenia. Ja jestem miły.”

Czego uczy. Kryteriów wypracowania: lektura, 200 słów, forma zgodna z poleceniem, akapity, ortografia, funkcjonalne użycie lektury ✔ [IP]. Mechanizm (✖): wypracowanie to dla wielu dzieci najbardziej uznaniowa część egzaminu – „pani i tak oceni, jak chce”. Akapitowski pokazuje, że egzaminator ma listę kryteriów, jednakową w całym kraju ✔ [O], i że punkty da się zdobywać kawałkami. Uznaniowość, której dziecko się boi, zamienia się w listę do odhaczenia. To bezpośrednio „przechytrzanie systemu” z motywu gry.

Jak to wynika z charakteru. Pedant lubi kryteria, więc chętnie je zdradza. Gdyby każdy pisał zgodnie z zasadami, miałby łatwiejsze życie.

Wygląd. Wysoki, siwy (`hair:'#999'`), długi szalik, kamizelka. Rekwizyt: czerwony długopis nauczyciela (motyw z wyglądu gry), trzymany jak batuta.

### Pani Lucyna Nawias – egzaminatorka z matematyki (125 min)

Kim jest i skąd jest w fabryce. Sprawdza zadania otwarte z matmy. Zawsze domyka nawiasy, także w rozmowie (jest w grze). Przyszła, bo w fabryce ktoś zostawił otwarty nawias na tablicy i nie mogła spać.

Czego chce. Żeby gracz zapisywał obliczenia – bo wtedy ona może dać punkt.

Słabostka. Nie znosi rzeczy niedomkniętych: nawiasów, rozmów, planów. Musi wszystko zakończyć teraz. To jej łuk: uczy się od Pana Synapsy, że niektóre sprawy domyka się później (wątek niżej).

Co w tym śmiesznego. Nawias na końcu każdej kwestii (serio). Kłóci się z Panią Kratką, które zadania są lepsze.

Jak mówi. Rzeczowo, ciepło, z nawiasem z komentarzem.

- „Za istotny postęp w zadaniu już jest punkt (serio).” (jest w grze ✔ [IM])
- „Pani Kratka mówi, że zamknięte są lepsze. Pani Kratka nie widziała pięknego rachunku (zapisanego).”
- „Pusta kartka to dla mnie zero. Zapisany pomysł to już coś (często punkt).”

Czego uczy. Oceniania zadań otwartych: punkt za istotny postęp, pełne punkty za inną poprawną metodę, zapisywanie obliczeń, brak kalkulatora ✔ [IM][P]. Mechanizm (✖): w matmie dziecko często myśli „albo umiem całe, albo nic”. Nawias pokazuje, że egzaminator szuka punktu, a nie błędu. To odwraca relację: egzaminator przestaje być łowcą błędów i staje się kimś, kto chce dać punkt, jeśli tylko zobaczy rachunek.

Jak to wynika z charakteru. Domknięcie to dla niej porządek, a zapisany rachunek to porządek, który da się ocenić.

Wygląd. Średnia, okrągła twarz, niebieski sweter (`hair:'#3a7bd5'`). Okulary z oprawkami w kształcie nawiasów ( ). Rekwizyt: dwie spinki we włosach w kształcie nawiasów albo kreda.

### Pani Monika Słówko – egzaminatorka z angielskiego (150 min)

Kim jest i skąd jest w fabryce. Sprawdza e-maile z angielskiego. Kubek „Keep calm and count words” (jest w grze). Przyszła do fabryki, bo usłyszała, że Pan Akapitowski mówi za długo.

Czego chce. Żeby każde zdanie coś mówiło. „Very nice” nic nie mówi.

Słabostka. Liczy słowa wszystkim. Odruchowo, w głowie, w każdej rozmowie. Przerywa, gdy ktoś przekroczy 120.

Co w tym śmiesznego. Ma w ręku klikacz do liczenia (jak bramkarz na koncercie) – i stuka nim przy każdym słowie. To rymuje się z clickerem gry: ona też klika.

Jak mówi. Krótko, po polsku, z pojedynczym angielskim słowem tam, gdzie pasuje. Liczy swoje słowa na końcu.

- „„Very nice” nic mi nie mówi. „Big screen and soft seats” – to rozumiem.” (jest w grze ✔ [IA])
- „Pan Akapitowski powiedział dziś 214 słów naraz. Mógł w e-mailu. Za długo.”
- „To zdanie ma osiem słów. Mieszczę się w normie.” (żart; norma e-maila to 50–120 słów ✔ [IA])

Czego uczy. E-maila: 50–120 słów, poniżej 40 tylko treść, trzy podpunkty, rozwinięcie konkretem, punktacja 4+2+2+2 ✔ [IA]. Mechanizm (✖): angielski to przedmiot, w którym różnice w dostępie do korepetycji i wyjazdów widać najbardziej, a dziecko z małego miasta łatwo myśli „inni mówią lepiej”. Słówko nie ocenia akcentu ani płynności – liczy słowa i konkrety. Pokazuje, że e-mail na egzaminie to zadanie z przepisu, a nie test z „bycia dobrym w angielskim”.

Jak to wynika z charakteru. Liczenie słów to jej wada i jej narzędzie pracy naraz. Gracz dostaje od niej to, co ona robi odruchowo.

Wygląd. Szczupła, żółty sweter albo żakiet (`hair:'#ffd23f'` – może żółte włosy, jeśli zostaje kolor włosów). Rekwizyt: klikacz do liczenia w dłoni, kubek w drugiej.

### Pani Ministra Agata Setna – edukacji, całkiem zmyślona (220 min)

Kim jest i skąd jest w fabryce. Fikcyjna ministra. Przychodzi ostatnia, bo „sprawdzała, czy fabryka spełnia standardy”. Zawsze ma zeszyt w kratkę (jest w grze). Zaangażowana na 101%.

Czego chce. Żeby ją lubiano. I żeby egzamin wypadł dobrze w statystykach – co przyznaje z rozbrajającą szczerością.

Słabostka. Mówi hasłami z plakatów. Sama to słyszy i się poprawia. To jej łuk: od plakatu do człowieka (wątek niżej). Rozwiązuje też problem z `przeglad-tekstow.md`, że jej rady brzmią jak plakat z gabinetu – teraz to cecha postaci, z której ona sama się śmieje.

Co w tym śmiesznego. Zaczyna od hasła, kończy po ludzku. „Edukacja to inwestycja w przyszłość. To znaczy: wyśpij się.”

Jak mówi. Pierwsze zdanie oficjalne, drugie normalne.

- „Egzamin to drzwi, nie cel. To akurat nie jest hasło. To prawda.”
- „Stoję na mównicy i mówię „kluczowe kompetencje”. W domu mówię „zjedz coś”.”
- „Chciałam powiedzieć coś mądrego. Pani Bożenka powiedziała: „Wyśpij się”. Lepsze.”

Czego uczy. Tego, co łączy wszystko: arkusze i zasady oceniania są jawne ✔ [O], doradztwo jest w 7. i 8. klasie ✔ [RPN], 100% to sufit arkusza, a 101. procent to własny plan (finał gry). Mechanizm (✖): najwyższy rangą dorosły w grze przyznaje, że system ma swoje interesy i że ona też gada hasłami. Dla nastolatka to sygnał lojalności: gra nie udaje, że system jest idealny, ale nie każe się na niego obrażać (cynizm narratora z CLAUDE.md). Hasło „Egzamin to drzwi, nie cel” na końcu jej łuku jest jedynym hasłem, za którym ona naprawdę stoi.

Jak to wynika z charakteru. Ktoś, kto mówi hasłami, ma jedno hasło, w które wierzy. Kiedy w końcu mówi po ludzku, gracz słucha.

Wygląd. Wysoka, kanciaste ramiona żakietu, ciemnozielony kostium (`hair:'#2e5e46'`). Przypinka „101%”. Rekwizyt: zeszyt w kratkę pod pachą.

## 3. Relacje między postaciami

✖ Wszystko poniżej to pomysły scenariuszowe. Relacje mają być lekkie – nikt nikogo nie wyśmiewa, kłótnie są o sprawy, nie o ludzi.

| Kto | Z kim | Jaka relacja | Skąd się bierze |
|---|---|---|---|
| Pani Kratka | Pani Nawias | przyjacielska kłótnia: zamknięte czy otwarte? | Kratka kocha szybkie ABCD, Nawias – rachunek. Remis rozstrzyga fakt: w matmie zamknięte to ok. połowa punktów ✔ [IM], czyli obie mają rację. |
| Pan Akapitowski | Pani Słówko | rywalizacja liczących: akapity kontra słowa | On mówi długo i w akapitach, ona liczy mu słowa. Szanują się, bo oboje mają kryteria. |
| Pan Synapsa | Pani Bożenka | ona go sprowadza na ziemię | On tłumaczy wszystko mózgiem, ona: „A kolejka w okienku to też mózg?”. On przyznaje jej rację – chroni to przed tłumaczeniem wszystkiego biologią. |
| Pani Bożenka | Pan Cichoń | jedyna, która z nim rozmawia | On jest wszędzie „z innej szkoły”, ona zna wszystkich z okienka. Mówi do niego normalnym głosem, on jej odpowiada szeptem. |
| Pani Progowska | Pani Kompas | liczby kontra kierunek | Progowska: „Ile masz punktów?”, Kompas: „A dokąd chcesz iść?”. Razem dają listę szkół: marzenie, realna, pewna (pomysł z audytu, ✔ zasada listy z IBE 2024). |
| Pani Nawias | Pan Synapsa | ona uczy się od niego | Ona domyka wszystko teraz, on mówi, że plany w tym wieku się zmieniają (K2 ✔). Jej łuk. |
| Pani Ministra | wszyscy | podziw z dystansem | Wszyscy ją lubią i wszyscy wytykają jej hasła. Akapitowski poprawia jej przemówienia, Bożenka podsuwa prostsze zdania. |
| Pani Kompas | Pani Ministra | kompas pokazuje na nią… a potem na drzwi | Payoff głównego wątku. |
| Pan Cichoń | Pani Słówko | cisza i klikacz | Klikacz Słówka stuka. Cichoń cierpi w milczeniu. Jedna kwestia wystarczy. |

Kto kogo podziwia (✖): Bożenka po cichu podziwia Panią Kompas („Ona przynajmniej wie, po co tu jest”). Pani Kratka podziwia Pana Cichonia, bo nigdy nie zostawił pustej rubryki w protokole. Pan Synapsa podziwia wszystkich, bo „każdy mózg jest inny”.

## 4. Wątki, które rosną z zatrudnianiem

Oba wątki opierają się na tym, że postacie przychodzą w stałej kolejności. Nie wymagają nowych mechanik poza jedną (patrz „Jak to wdrożyć”).

### Wątek 1: „Kompas pokazuje drzwi” (od Pani Kompas do Pani Ministry)

Sens: motto gry, „Egzamin to drzwi, nie cel.”, nie pada jako hasło na początku, tylko wyrasta z running gagu i domyka się w finale.

1. Pani Kompas (80 min): „Mój kompas pokazuje drzwi. Każde. Mówię, że to nie żart.”
2. Pan Akapitowski (100 min), jeśli Kompas zatrudniona: „Pani Kompas twierdzi, że kompas pokazuje drzwi. Sprawdziłem. Pokazuje.”
3. Pani Nawias (125 min): „Zmierzyłam kąt igły Pani Kompas. Drzwi (za każdym razem).”
4. Pani Słówko (150 min): „Kompas pokazuje drzwi. Trzy słowa. Najkrótsza rada w tej fabryce.”
5. Pani Ministra (220 min), kwestia z payoffem: „Pani Kompas mówi, że kompas pokazuje drzwi. Bo egzamin to drzwi, nie cel.”
6. Pani Kompas, po zatrudnieniu Ministry: „Pani Ministra wreszcie powiedziała coś, co nie jest hasłem. Kompas się zgadza.”

✖ Dlaczego to działa na nastolatka: motto, które dorosły ogłasza, jest hasłem. Motto, które dziecko samo poskłada z kilku żartów, jest jego odkryciem. Mózg pamięta opowieść i zaskoczenie (K12 ✔CH w `research-motywacja.md`).

### Wątek 2: „Ministra mówi jak człowiek” (od Bożenki do Ministry)

Sens: rozwiązuje znany problem z tonem Pani Ministry, a przy okazji pokazuje, że dorośli też uczą się od siebie nawzajem, i że prosto znaczy mądrze.

1. Ministra przychodzi z hasłami. Pierwsze kwestie po zatrudnieniu: „Edukacja to inwestycja w przyszłość. To znaczy: wyśpij się.”
2. Bożenka, jeśli Ministra zatrudniona: „Pani Ministra przyszła z przemówieniem. Powiedziałam: „Krócej”. Posłuchała.”
3. Akapitowski: „Podzieliłem przemówienie Pani Ministry na akapity. Został jeden. Dobry.”
4. Słówko: „Przemówienie Pani Ministry: 1200 słów. Po poprawkach: siedem. Lepiej.”
5. Ministra, ostatnia kwestia w cyklu: „100% to sufit arkusza. 101. procent to twój własny plan. Tyle. Bez przemówienia.”

✖ Wątek uczy pośrednio tego, co gra robi sama: krótko, konkretnie, bez nadęcia.

### Mniejsze running gagi (do rozsiania w zwykłych kwestiach)

- Bożenka i 15:00 – już działa z prawdziwą godziną. Złamanie gagu: w dniu, w którym gracz zatrudnia Ministrę, Bożenka mówi: „Zostanę dziś dłużej. Żartuję. 15:00.” ✖ Nie zostaje po godzinach naprawdę – nie promujemy pracy po godzinach nawet w żarcie o dorosłych.
- Kratka i ABCD – złamanie: „Co teraz czuję? Nie ma odpowiedzi D. Czasem nie ma.” (przyznanie, że nie wszystko jest testem).
- Synapsa i Zenek – Zenek jest „przedstawiany” każdej nowej postaci.
- Nawias i nawiasy – złamanie w jej łuku (niżej): pierwszy raz zostawia nawias otwarty.

### Łuk Pani Nawias (opcjonalny trzeci wątek, krótki)

1. „Nie znoszę niedomkniętych spraw (wszystko domykam od razu).”
2. Po zatrudnieniu Synapsy: „Pan Synapsa mówi, że plany w tym wieku się zmieniają. Niewygodne (ale prawdziwe).”
3. Ostatnia: „Wybór szkoły to nawias, który domyka się później (i to jest w porządku”

Ostatnia kwestia celowo nie ma zamykającego nawiasu – to żart dla uważnych. ✖ Ryzyko: autorka albo sprawdzarka może uznać to za literówkę. Do decyzji. Zgodne z K2 ✔ (zmiana planów jest normalna) i z opcją „nie wiem” w finale.

## 5. Nowe kwestie – propozycje

Każda ma 1–2 zdania, do ok. 15 słów. Fakty mają źródło. Kwestie oznaczone „[po: X]” mają sens dopiero, gdy postać X jest zatrudniona (patrz „Jak to wdrożyć”). Kwestie istniejące, które dobrze trzymają charakter, zostawiłbym bez zmian – tu są tylko nowe albo poprawione.

### Pani Bożenka Stempel

1. „Pytasz o to samo co wszyscy. Dobrze. Powiem raz: 10, 11 i 12 maja.” – daty ✔ [H]
2. „Nowy system? Trzeci w mojej karierze. Egzamin i tak jest o dziewiątej.” – 9:00 ✔ [H]
3. „Na głodnego głowa myśli wolniej. Kanapka, banan, nawet batonik.” – wersja z `przeglad-tekstow.md` zamiast obecnej „Zjedz śniadanie…”, bez faktu twardego
4. „Na wyniku jest też centyl, czyli porównanie z innymi. Szkoły liczą punkty, nie centyl.” – zamiast „Ciekawe, co?” (`przeglad-tekstow.md`); centyl ✔ [O], do rekrutacji liczy się wynik w procentach mnożony przez współczynniki ✔ [R] § 3
5. „Wynik przydaje się w lipcu, do rekrutacji. Potem pamięta go już tylko kartka.” – charakter, łączy się z kwestią o jej własnym egzaminie; wyniki 6.07 ✔ [H], ◐ to, że rekrutacja z wynikami trwa w lipcu, zależy od harmonogramu kuratorium. ✖ Wersja bez „w lipcu, do rekrutacji” brzmiałaby jak „wynik jest bez znaczenia” – a ma znaczenie przy rekrutacji
6. [po: Synapsa] „Pan Synapsa mówi, że kolejka w okienku to biologia. Nie. To poniedziałek.”
7. [po: Ministra] „Pani Ministra przyszła z przemówieniem. Powiedziałam: „Krócej”. Posłuchała.”
8. [po: Ministra] „Zostanę dziś dłużej. Żartuję. Piętnasta.”

### Pan Marian Cichoń

1. „(szeptem) Ja też się stresuję. A niczego nie piszę.”
2. „Długopis z czarnym tuszem. Taki, którego nie da się zmazać.” – ✔ [P] s. 2
3. „Na matmę jeszcze linijka. Nic więcej nie trzeba nosić.” – długopis i linijka ✔ [P] s. 2–3 (kalkulator tylko w szczególnych przypadkach – „Kalkulatora nie ma” mówi już Pani Nawias)
4. „Chory w maju? Jest termin dodatkowy, 9–11 czerwca.” – daty ✔ [H] s. 3; ◐ to, że choroba jest powodem do terminu dodatkowego, jest zgodne z moją wiedzą o przepisach, ale w `fakty-2027.md` sprawdzono tylko daty – do sprawdzenia w [I] przed wdrożeniem
5. „Mogę powiedzieć, która godzina. Nic więcej. Takie zasady.” – ✔ [I] s. 30 (nie udziela wyjaśnień do zadań); ◐ to, że komisja podaje czas, wynika z mojej wiedzy (zwykle zapisuje go na tablicy) – do sprawdzenia
6. [po: Bożenka] „Pani Bożenka jako jedyna mówi do mnie normalnym głosem. Odpowiadam szeptem. Z przyzwyczajenia.”
7. [po: Słówko] „Pani Słówko ma klikacz. W maju zostawi go za drzwiami. Prosiłem.”

### Pani Kamila Kratka

1. „Za złą odpowiedź 0, za pustą też 0. Strzał nic nie kosztuje.” – zamiast kwestii 1 (`przeglad-tekstow.md`); ✔ [IM][IA][IP]
2. „Jak minął dzień? A – dobrze, B – źle, C – zależy, D – nie twoja sprawa. Ja: C.”
3. „Skreśl dwie złe. Zostają dwie. To już nie zgadywanie, to rachunek.”
4. „Na polskim bywa zamknięte za 2 punkty. Tam też czytaj polecenie do końca.” – ✔ [IP] s. 9
5. „Co teraz czuję? Nie ma odpowiedzi D. Czasem po prostu nie ma.” – złamanie gagu
6. [po: Nawias] „Pani Nawias mówi, że otwarte są piękniejsze. Ja mówię: B – szybsze.”
7. [po: Cichoń] „Pan Cichoń nigdy nie zostawił pustej rubryki. Podziwiam. Po cichu.”

### Pan Witold Synapsa

1. „Zenek mówi, że nie wszystko to mózg. Zenek jest mózgiem, więc coś w tym jest.”
2. „Pamiętasz to, o czym wiesz, do czego się przyda. Dlatego jest zakładka „Przyszłość”.” – K12 ✔CH; zdanie 10 z sekcji 4 `research-motywacja.md`
3. „Nicnierobienie też jest dla mózgu robotą. Serio. Zenek właśnie odpoczywa.” – K19 ✔CH (nuda i nicnierobienie jako kompetencje)
4. „Zrozumieć, czemu zła odpowiedź jest zła, to połowa roboty.” – D2 ✔CH; zdanie 5 z sekcji 4
5. „Emocje w tym wieku są naprawdę silniejsze. To nie przesada.” – K19 ✔ (już jest podobna, ta jest krótsza – do wyboru jedna)
6. [po: Bożenka] „Pani Bożenka twierdzi, że kolejka w okienku to nie biologia. Muszę przyznać jej rację.”
7. [po: Nawias] „Pani Nawias chce wszystko domknąć teraz. Plany w tym wieku się zmieniają. To normalne.” – K2 ✔

### Pani Kurator Elżbieta Progowska

1. „Przeliczam wszystko na punkty. Ciebie nie. Punkty to przepustka do szkoły, nie ocena człowieka.” – zasada z CLAUDE.md
2. „Ta zupa ma u mnie 14 punktów. Dobra, nie celująca.” – 14 pkt = dobry ✔ [R] § 4
3. „Laureaci olimpiad wchodzą do szkoły poza kolejką punktów. To mało osób, ale tak jest.” – ✔ [PO] art. 132 (`fakty-2027.md`: laureaci i finaliści olimpiad oraz laureaci konkursów wojewódzkich są przyjmowani w pierwszej kolejności); ✖ „mało osób” to mój wniosek, bez liczby
4. „Próg to wynik ostatniej osoby przyjętej rok temu. W tym roku może być inny.” – najniższa liczba punktów na liście przyjętych ✔ [PO] art. 158 ust. 4; „może być inny” ✖ wniosek (oczywisty, ale bez danych)
5. „Zwykle wpisujesz trzy szkoły po kolei. Druga i trzecia też mają ci pasować.” – „zwykle 3 w kolejności” ✔ IBE 2024 (za `research-kandydaci.md`), ◐ liczba szkół różni się między miastami i województwami – przed wdrożeniem raczej „kilka” niż „trzy”
6. [po: Kompas] „Pani Kompas pyta: dokąd? Ja pytam: ile punktów? Razem wychodzi lista szkół.”

### Pani Izabela Kompas

1. „A ty co o tym myślisz? Przepraszam. Zawodowe.”
2. „Mój kompas zawsze pokazuje drzwi. Każde. Mówię, że to nie żart.” – początek wątku 1
3. „Po liceum 9 na 10 osób ma maturę, po technikum 7 na 10. Zapytaj, jak w twojej szkole.” – ✔ IBE 2024 (absolwenci 2023: 92% i 70%), za `audyt-potrzeby.md`; mianownik: absolwenci, nie wszyscy, którzy zaczęli
4. „Dyplom zawodowy ma 78 na 100 po technikum i 66 na 100 po branżówce. Sprawdź swój zawód.” – ✔ IBE 2024, osoby uczące się zawodu w szkole; ten sam standard dla obu szkół zawodowych. ✖ Para do kwestii 3, żeby trudne liczby nie dotyczyły jednej drogi
5. „Ten sam typ szkoły, różne wyniki. Między zawodami różnice są większe niż między szkołami.” – ✔ IBE 2022 i 2024 (np. w technikum dyplom ma 84% techników obsługi turystycznej i 53% informatyków), za `audyt-potrzeby.md`
6. „Z technikum też idzie się na studia. Mniej więcej 4–5 osób na 10.” – ✔ IBE 2024, rocznik 2022 (po liceum ok. 8 na 10)
7. „Na dniu otwartym zapytaj, czy twoja klasa na pewno powstanie.” – ✔ Kamieniecka 2015, s. 38 (informacje, których uczniom zabrakło)
8. „Zapytaj też, kto załatwia praktyki. I czy są płatne.” – ✔ Kamieniecka 2015, s. 38
9. „W branżówce i technikum wybierasz zawód. Najpierw zawód, potem szkoła.” – ✖ rada z `audyt-potrzeby.md` (zasada, że w tych szkołach uczysz się konkretnego zawodu, wynika z [PO] art. 19)
10. „W dużym mieście szkół jest dużo i progi bywają wysokie. W małym – mniej szkół, ważny dojazd.” – ✖ uogólnienie; dojazd ✔ UNICEF 2024 (16% bierze pod uwagę tylko najbliższą szkołę, w małych miastach 24%), „progi bywają wysokie” ◐ z prasy. Dla dzieci z obu środowisk
11. [po: Ministra] „Pani Ministra wreszcie powiedziała coś, co nie jest hasłem. Kompas się zgadza.”

### Pan Tadeusz Akapitowski

1. „Ten długopis jest czerwony z przyzwyczajenia. Ja jestem miły.”
2. „Wypracowanie ma co najmniej 200 słów. Liczę. Pani Słówko też liczy.” – ✔ [IP] s. 8
3. „Zasady oceniania są jednakowe w całym kraju. Nie oceniam „na oko”.” – ✔ [O] s. 8 („jednolite dla całego kraju zasady oceniania”)
4. „Do arkuszy CKE są zasady oceniania: co do punktu, za co jest punkt.” – zamiast „…nie tylko z kluczem” (`przeglad-tekstow.md`)
5. [po: Kompas] „Pani Kompas twierdzi, że kompas pokazuje drzwi. Sprawdziłem. Pokazuje.” – wątek 1
6. [po: Ministra] „Podzieliłem przemówienie Pani Ministry na akapity. Został jeden. Dobry.” – wątek 2
7. [po: Słówko] „Pani Słówko twierdzi, że mówię za długo. Enter. Może.”

### Pani Lucyna Nawias

1. „Pusta kartka to dla mnie zero. Zapisany pomysł to już coś (często punkt).” – 0 za brak rozwiązania, punkt za istotny postęp ✔ [IM] s. 7; ✖ „często” to złagodzenie, bo nie każdy pomysł jest istotnym postępem
2. „Zadanie za 3 punkty: punkt za postęp, dwa za pokonanie trudności, trzy za całość.” – ✔ [IM] s. 7 (skala 3/2/1/0)
3. „Nie znoszę niedomkniętych spraw (wszystko domykam od razu).” – początek łuku
4. [po: Kratka] „Pani Kratka mówi, że zamknięte są lepsze. Nie widziała pięknego rachunku (zapisanego).”
5. [po: Kratka] „W matmie zamknięte to połowa punktów, otwarte – druga połowa. Remis (z Panią Kratką).” – ok. 50% ✔ [IM] s. 6
6. [po: Synapsa] „Pan Synapsa mówi, że plany w tym wieku się zmieniają. Niewygodne (ale prawdziwe).”
7. [po: Synapsa] „Wybór szkoły to nawias, który domyka się później (i to jest w porządku” – koniec łuku, bez nawiasu celowo
8. [po: Kompas] „Zmierzyłam kąt igły Pani Kompas. Drzwi (za każdym razem).” – wątek 1

### Pani Monika Słówko

1. „To zdanie ma osiem słów. Mieszczę się w normie.”
2. „Na egzaminie nikt nie ocenia akcentu. W e-mailu liczę konkrety.” – kryteria e-maila: treść, spójność, zakres środków, poprawność ✔ [IA] s. 11; ◐ egzamin z angielskiego jest tylko pisemny (z nagraniami do słuchania, bez części ustnej) – z mojej wiedzy, w `fakty-2027.md` nie ma tego wprost
3. „Każdy z trzech podpunktów to osobna szansa na punkt.” – ✔ [IA] s. 11 (treść 0–4 według liczby podpunktów, do których się odniesiono i które rozwinięto)
4. „Angielski 12 maja o dziewiątej. 110 minut. Liczę je razem z panem Cichoniem.” – ✔ [H] s. 3
5. [po: Akapitowski] „Pan Akapitowski powiedział dziś 214 słów naraz. W e-mailu – za długo.” – limit 120 ✔ [IA]
6. [po: Kompas] „Kompas pokazuje drzwi. Trzy słowa. Najkrótsza rada w tej fabryce.” – wątek 1
7. [po: Ministra] „Przemówienie Pani Ministry: 1200 słów. Po poprawkach: siedem. Lepiej.” – wątek 2

### Pani Ministra Agata Setna

Proponuję zastąpić część obecnych rad w trybie rozkazującym kwestiami w jej nowym stylu (najpierw hasło, potem po ludzku). Obecne kwestie z faktami (jawne arkusze, doradztwo, 101. procent) zostają.

1. „Edukacja to inwestycja w przyszłość. To znaczy: wyśpij się.” – zastępuje „Ostatni tydzień: więcej snu…”
2. „Stoję na mównicy i mówię „kluczowe kompetencje”. W domu mówię „zjedz coś”.”
3. „Wypoczęta głowa liczy szybciej. Nawet ministra robi przerwy.” – wersja z `przeglad-tekstow.md`
4. „Twój procent zależy tylko od twoich odpowiedzi. Cudze nic tu nie zmieniają.” – wersja z `przeglad-tekstow.md`; wynik w procentach to odsetek własnych punktów ✔ [O] s. 9
5. „Przyznaję: lubię dobre statystyki. Ale ty nie jesteś statystyką.” – ✖ cynizm wobec systemu, lojalność wobec gracza
6. [po: Bożenka] „Chciałam powiedzieć coś mądrego. Pani Bożenka powiedziała: „Wyśpij się”. Lepsze.”
7. [po: Kompas] „Pani Kompas mówi, że kompas pokazuje drzwi. Bo egzamin to drzwi, nie cel.” – payoff wątku 1, motto z CLAUDE.md
8. „100% to sufit arkusza. 101. procent to twój własny plan. Tyle. Bez przemówienia.” – istniejąca kwestia z dopiskiem, koniec wątku 2

## 6. Czego unikałem (i dlaczego)

- Żadna kwestia nie wspomina innych graczy ani wyników „średnio w Polsce” w odniesieniu do gracza. Liczby z IBE dotyczą szkół i absolwentów, nie gracza.
- Trudne liczby są parami: matura w liceum i technikum, dyplom w technikum i branżówce (zasada „ten sam standard” z CLAUDE.md). Nie użyłem liczby „25% bez dokumentu w branżówce” – `audyt-potrzeby.md` wstrzymuje ją do sprawdzenia przepisów przejściowych.
- Nie użyłem zdania o zmianie szkoły po wyborze, choć pasowałoby do Pani Kompas – research każe najpierw sprawdzić przepisy (`research-kandydaci.md`, pkt 4).
- Nie użyłem liczby „co czwarty nie trafia do szkoły z pierwszego miejsca” – to dane lokalne ◐.
- Postacie nie krytykują nauczycieli. Akapitowski i Nawias są egzaminatorami – i w grze, i w realiach to zwykle nauczyciele (✖), więc ich życzliwość działa na plus dla obrazu nauczycieli.
- Pani Kratka zostaje przy trybie rozkazującym tam, gdzie był (decyzja autorki z 14.12.2026), ale jej „Nigdy nie zostawiaj pustych” proponuję zastąpić „Strzał nic nie kosztuje”, bo „nigdy” to presja, a nie rada.
- Pan Synapsa nie mówi o hormonach i ma kwestię, w której przyznaje, że nie wszystko to mózg.

## 7. Jak to wdrożyć (do decyzji autorki, bez zmian w grze na tej gałęzi)

1. Kwestie z oznaczeniem „[po: X]”: w `PEOPLE` można zapisać je jako funkcje, które zwracają tekst tylko wtedy, gdy X jest zatrudniony, a inaczej przechodzą do następnej kwestii. To mała zmiana w `personTap()`: pętla, która pomija kwestię, gdy funkcja zwraca pustkę. Bez nowych danych w zapisie (`st.line` zostaje). ✖ Szacuję kilkanaście linijek kodu.
2. Kwestie lecą po kolei (`st.line % p.lines.length`). Kwestie z wątków najlepiej dopisać na końcu listy danej postaci – wtedy pojawią się po pierwszym obejściu, czyli wtedy, gdy gracz zna już postać.
3. Zamiana kwestii w miejscu (np. Bożenka i centyl) nie psuje zapisu – `st.line` to licznik, nie identyfikator kwestii. Gracz najwyżej usłyszy którąś kwestię wcześniej albo później.
4. Wygląd: `personIcon()` ma dziś jedną sylwetkę dla wszystkich. Najprościej dodać do każdej postaci pole z kolorem ubrania i jednym rekwizytem rysowanym w SVG obok głowy (kubek, kapcie, długopis, Zenek, kalkulator, kompas, czerwony długopis, nawiasy-okulary, klikacz, zeszyt). Przy ikonie 48 × 48 rozpoznawalny jest raczej kolor i jeden kształt niż szczegóły twarzy (✖).
5. Kolejność wdrożenia, jeśli autorka zechce iść etapami: najpierw poprawki istniejących kwestii (Bożenka – centyl, Kratka – „Strzał nic nie kosztuje”, Ministra – hasła), potem kwestie bez „[po: X]”, na końcu wątki.

## 8. Otwarte pytania do autorki

1. Czy wątek „Kompas pokazuje drzwi” nie jest zbyt „dorosły”? Pytanie do grupy testowej: czy ktoś zauważył, że kilka postaci mówi o tym samym.
2. Ministra od haseł do człowieka – czy to nie za ostro wobec prawdziwych ministrów? Postać jest fikcyjna i sympatyczna, ale ✖ dorośli czytający `dla-doroslych.html` mogą to odebrać politycznie.
3. Pani Nawias i nawias bez domknięcia – żart czy ryzyko literówki?
4. Liczby z IBE u Pani Kompas – wszystkie cztery naraz czy na start jedna para (matura liceum/technikum)?
5. Czy postacie mają się „znać” od razu (kwestie „[po: X]”), czy zostajemy przy prostocie: każda mówi tylko o sobie i egzaminie?

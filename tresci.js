/* =========================================================
   101% – TREŚCI. Wspólne dla gry (index.html) i sprawdzarki.
   Pierwsza odpowiedź w „o” jest zawsze poprawna (gra tasuje).
   UWAGA: identyfikatory wynikają z kolejności (mat1, mat2…,
   x0, x1…) i są zapisane w postępach graczy. Nowe zadania
   DOPISUJ NA KOŃCU listy, nie wstawiaj w środek i nie usuwaj –
   błędne zadanie popraw w miejscu.
   ========================================================= */
/* ---------- treści: pojęcia (pierwsza odpowiedź = poprawna) ---------- */
const CARDS_RAW = {
mat:[
 {t:"Kolejność działań", x:"Najpierw nawiasy, potem potęgi i pierwiastki, potem mnożenie i dzielenie, na końcu dodawanie i odejmowanie. Kalkulator to wie. Człowiek w pośpiechu – nie zawsze.", q:"Ile to 2 + 3 · 4?", o:["14","20","24","9"], w:"Najpierw 3 · 4 = 12, potem 2 + 12 = 14."},
 {t:"Procenty w pamięci", x:"10% to jedna dziesiąta – przesuwasz przecinek o jedno miejsce w lewo. 10% ze 150 to 15. Z tego zbudujesz resztę: 20% to dwa razy 10%, a 5% to połowa 10%.", q:"Ile to 20% ze 150?", o:["30","15","20","35"], w:"10% ze 150 to 15, a 20% to 2 · 15 = 30."},
 {t:"Ułamki: wspólny mianownik", x:"Ułamki dodajesz dopiero wtedy, gdy mają ten sam mianownik (liczbę na dole). 1/2 to tyle samo co 3/6, a 1/3 to 2/6.", q:"Ile to 1/2 + 1/3?", o:["5/6","2/5","2/6","1/6"], w:"3/6 + 2/6 = 5/6. Dodawanie osobno góry i dołu (2/5) to najczęstsza pułapka."},
 {t:"Średnia", x:"Średnia arytmetyczna: dodajesz wszystkie liczby i dzielisz przez to, ile ich jest.", q:"Oceny: 4, 5, 3, 6, 2. Jaka jest średnia?", o:["4","5","3,5","20"], w:"Suma to 20, liczb jest 5, a 20 : 5 = 4."},
 {t:"Kąty w trójkącie", x:"Suma kątów wewnętrznych każdego trójkąta to 180°. Każdego. Zawsze.", q:"Dwa kąty trójkąta mają 50° i 60°. Ile ma trzeci?", o:["70°","90°","110°","80°"], w:"180 − 50 − 60 = 70."},
 {t:"Pole trójkąta", x:"P = a · h : 2. Trójkąt to połowa prostokąta o tej samej podstawie i wysokości – dlatego dzielimy przez 2.", q:"Trójkąt ma podstawę 10 cm i wysokość opuszczoną na nią 6 cm. Jakie jest jego pole?", o:["30 cm²","60 cm²","16 cm²","32 cm²"], w:"10 · 6 = 60, połowa to 30 cm²."},
 {t:"Prędkość", x:"Prędkość = droga : czas. Zadania z prędkością to po prostu dzielenie w przebraniu.", q:"Autobus przejechał 120 km w 1,5 godziny. Jaka była jego średnia prędkość?", o:["80 km/h","180 km/h","60 km/h","90 km/h"], w:"120 : 1,5 = 80."},
 {t:"Potęgi", x:"Mnożysz potęgi o tej samej podstawie? Dodaj wykładniki: aⁿ · aᵐ = aⁿ⁺ᵐ. Dzielisz? Odejmij je.", q:"Ile to 2³ · 2²?", o:["2⁵","2⁶","4⁵","2¹"], w:"3 + 2 = 5, więc 2⁵, czyli 32."},
 {t:"Pierwiastki", x:"√49 to nieujemna liczba, która podniesiona do kwadratu daje 49 – czyli 7. Uwaga: √(a + b) to nie to samo co √a + √b.", q:"Ile to √49 + √16?", o:["11","√65","13","9"], w:"7 + 4 = 11."},
 {t:"Równania", x:"Równanie to waga. Co zrobisz z jedną stroną, zrób z drugą – wtedy waga zostaje w równowadze.", q:"Rozwiąż: 3x − 5 = 10.", o:["x = 5","x = 15","x = 3","x = 25"], w:"Dodaj 5 do obu stron: 3x = 15. Podziel przez 3: x = 5."},
 {t:"Twierdzenie Pitagorasa", x:"W trójkącie prostokątnym a² + b² = c², gdzie c to najdłuższy bok, leżący naprzeciw kąta prostego (przeciwprostokątna).", q:"Przyprostokątne mają 6 i 8. Ile ma przeciwprostokątna?", o:["10","14","12","48"], w:"36 + 64 = 100, a √100 = 10."},
 {t:"Prawdopodobieństwo", x:"Prawdopodobieństwo = liczba wyników, które ci pasują : liczba wszystkich możliwych wyników.", q:"Rzucasz zwykłą kostką. Jakie jest prawdopodobieństwo wyrzucenia liczby parzystej?", o:["1/2","1/6","1/3","2/3"], w:"Parzyste to 2, 4 i 6, czyli 3 z 6. A 3/6 = 1/2."},
],
pol:[
 {t:"Ó wymienne", x:"Piszesz „ó”, gdy w innej formie wyrazu słychać „o”: mróz – mrozy, wóz – wozy, stół – stoły. Ten test robisz w głowie w sekundę.", q:"Jak poprawnie zapisać?", o:["mróz","mruz","mrós","mrus"], w:"Mróz – bo mrozy."},
 {t:"Rz po spółgłoskach", x:"Po b, p, d, t, g, k, ch, j, w zwykle piszemy „rz”: brzeg, przed, drzewo, trzy, grzyb, krzesło. Wyjątki da się policzyć na palcach, np. pszenica, kształt.", q:"Wybierz poprawny zapis.", o:["krzesło","kżesło","kszesło"], w:"Po „k” piszemy „rz”: krzesło."},
 {t:"„Nie” z czasownikami", x:"„Nie” z czasownikami piszemy osobno: nie wiem, nie lubię, nie mogę. Wyjątki to czasowniki, które bez „nie” nie istnieją: nienawidzić, niepokoić się.", q:"Który zapis jest poprawny?", o:["nie lubię","nielubię","nie-lubię"], w:"Czasownik + „nie” = osobno."},
 {t:"Części mowy: czasownik", x:"Czasownik mówi, co ktoś robi albo co się dzieje. Odmienia się przez osoby: biegnę, biegniesz, biegnie.", q:"Jaką częścią mowy jest „biegniesz”?", o:["czasownik","rzeczownik","przymiotnik","przysłówek"], w:"Odpowiada na pytanie „co robisz?”."},
 {t:"Epitet", x:"Epitet to określenie rzeczownika, które opisuje jego cechę: zielony las, smutny wieczór. Najczęściej jest przymiotnikiem.", q:"Czym jest słowo „zielony” w wyrażeniu „zielony las”?", o:["epitetem","porównaniem","uosobieniem","wykrzyknieniem"], w:"Opisuje cechę lasu, więc to epitet."},
 {t:"Przecinek przed „że”", x:"Przecinek stawiamy przed spójnikami, które otwierają nową część zdania: że, bo, ponieważ, który, gdy, aby. To szew między dwoma zdaniami.", q:"Gdzie brakuje przecinka: „Wiem że jutro jest sprawdzian.”?", o:["przed „że”","po „że”","przed „jest”","nigdzie"], w:"Wiem, że jutro jest sprawdzian."},
 {t:"„Nie” z przymiotnikami", x:"„Nie” z przymiotnikami i przysłówkami w stopniu równym piszemy razem: nieładny, niedobry, niedaleko. W stopniu wyższym i najwyższym – osobno: nie lepszy, nie najgorszy.", q:"Który zapis jest poprawny?", o:["nieładny obrazek","nie ładny obrazek","nie-ładny obrazek"], w:"Przymiotnik w stopniu równym – razem."},
 {t:"Porównanie", x:"Porównanie zestawia dwie rzeczy za pomocą słów: jak, niczym, jakby, podobny do. „Oczy jak gwiazdy” – to porównanie.", q:"Jaki środek stylistyczny jest w zwrocie „biały jak śnieg”?", o:["porównanie","epitet","uosobienie","neologizm"], w:"Jest słowo „jak” – porównanie."},
 {t:"Podmiot", x:"Podmiot to ten, kto wykonuje czynność. Pytasz: kto? co? – i odpowiedź musi pasować do orzeczenia.", q:"Co jest podmiotem w zdaniu „Lisek szybko przeskoczył płot.”?", o:["Lisek","płot","przeskoczył","szybko"], w:"Kto przeskoczył? Lisek."},
 {t:"Przecinek a „i”", x:"Przed pojedynczym „i”, „oraz”, „lub” zwykle NIE stawiamy przecinka. Wyjątek: gdy „i” się powtarza (i ty, i ja) albo przecinek zamyka wtrącenie.", q:"Które zdanie jest zapisane poprawnie?", o:["Kupiliśmy chleb i mleko.","Kupiliśmy chleb, i mleko.","Kupiliśmy, chleb i mleko."], w:"Przed pojedynczym „i” nie ma przecinka."},
 {t:"Uosobienie", x:"Uosobienie nadaje rzeczom, zjawiskom albo zwierzętom cechy ludzkie: „wiatr śpiewał”, „miasto zasnęło”.", q:"Co jest w zdaniu „Deszcz płakał za oknem.”?", o:["uosobienie","porównanie","epitet","pytanie retoryczne"], w:"Płacz to ludzka czynność, a deszcz to zjawisko."},
 {t:"Zdanie złożone", x:"Ile orzeczeń, tyle zdań składowych. Jedno orzeczenie – zdanie pojedyncze. Dwa albo więcej – zdanie złożone.", q:"Jakie jest zdanie „Gdy zadzwonił dzwonek, wybiegliśmy z klasy.”?", o:["złożone","pojedyncze","równoważnik zdania"], w:"Dwa orzeczenia: zadzwonił, wybiegliśmy."},
],
ang:[
 {t:"Present Simple: he/she/it", x:"W Present Simple (rzeczy, które robisz regularnie) przy he, she, it dodajesz -s albo -es: I go → she goes, I watch → he watches.", q:"She ___ to school every day.", o:["goes","go","going","is go"], w:"She → goes."},
 {t:"there is / there are", x:"There is + jedna rzecz. There are + kilka rzeczy.", q:"There ___ two cats in the garden.", o:["are","is","be","am"], w:"Dwa koty, więc there are."},
 {t:"Przyimki czasu", x:"ON z dniami i datami: on Monday. IN z miesiącami, latami, porami roku: in May, in 2027. AT z godzinami: at 7 o'clock.", q:"The exam is ___ Monday.", o:["on","in","at","by"], w:"Dzień tygodnia → on."},
 {t:"Present Continuous", x:"Present Continuous to „właśnie teraz”: am/is/are + czasownik z -ing. Słówka-sygnały: now, look!, listen!", q:"Look! It ___.", o:["is raining","rains","rain","raining"], w:"Look! = teraz, więc is raining."},
 {t:"some / any", x:"Some w zdaniach twierdzących, any w pytaniach i przeczeniach: I have some apples. / Do you have any apples?", q:"Are there ___ apples in the fridge?", o:["any","some","a","much"], w:"Pytanie → any."},
 {t:"Past Simple: nieregularne", x:"Część czasowników ma w przeszłości własną formę, której nie da się wyliczyć: go → went, buy → bought, see → saw. Na egzaminie wraca kilkadziesiąt tych samych.", q:"Yesterday I ___ to the cinema.", o:["went","goed","go","gone"], w:"go → went."},
 {t:"Stopień wyższy", x:"Krótkie przymiotniki dostają -er: big → bigger, cheap → cheaper. Długie dostają more: more interesting.", q:"An elephant is ___ than a dog.", o:["bigger","more big","biggest","big"], w:"big → bigger (podwajamy „g”)."},
 {t:"much / many", x:"Many – z rzeczami, które da się policzyć (many books). Much – z niepoliczalnymi (much money, much water).", q:"How ___ money do you have?", o:["much","many","lot","few"], w:"Pieniędzy (money) nie liczymy po sztuce → much."},
 {t:"Pytanie o drogę", x:"Na egzaminie są zadania typu „co powiesz w tej sytuacji”. Pytanie o drogę: How can I get to…? albo Could you tell me the way to…?", q:"Chcesz zapytać o drogę na dworzec. Co powiesz?", o:["How can I get to the station?","Where do you live?","How much is the station?","What time is the station?"], w:"How can I get to…? = Jak dotrę do…?"},
 {t:"Stopień najwyższy: wyjątki", x:"Kilka przymiotników odmienia się po swojemu: good → better → the best, bad → worse → the worst.", q:"This is ___ pizza in town!", o:["the best","the goodest","the better","best"], w:"good → better → the best."},
 {t:"be going to", x:"Be going to + czasownik – mówisz o planach i zamiarach: I'm going to visit my grandma.", q:"Tomorrow I ___ visit my grandma. It's my plan.", o:["am going to","going to","am go to","will going"], w:"Plan → am going to."},
 {t:"Present Perfect", x:"Present Perfect: have/has + trzecia forma czasownika. Używasz go, gdy mówisz o doświadczeniach (ever, never) albo o czymś, co ma skutek teraz.", q:"I have never ___ sushi.", o:["eaten","ate","eat","eating"], w:"have + 3. forma: eat → ate → eaten."},
]};

/* ---------- treści: luźne zadania do złotych arkuszy ---------- */
const EXTRA = [
 {s:"mat", q:"Ile to 0,25 jako ułamek zwykły?", o:["1/4","1/25","2/5","25/10"], w:"0,25 = 25/100 = 1/4."},
 {s:"mat", q:"Kwadrat ma bok 7 cm. Jaki ma obwód?", o:["28 cm","49 cm","14 cm","21 cm"], w:"4 · 7 = 28. Liczba 49 to pole."},
 {s:"mat", q:"Bluza kosztowała 80 zł i potaniała o 25%. Ile kosztuje teraz?", o:["60 zł","55 zł","20 zł","75 zł"], w:"25% z 80 to 20, a 80 − 20 = 60."},
 {s:"mat", q:"Ile to (−3) · (−4)?", o:["12","−12","−7","7"], w:"Minus razy minus daje plus."},
 {s:"mat", q:"Jaka jest objętość sześcianu o krawędzi 3 cm?", o:["27 cm³","9 cm³","18 cm³","12 cm³"], w:"3 · 3 · 3 = 27."},
 {s:"mat", q:"Ile minut to 2,5 godziny?", o:["150","250","130","25"], w:"2 · 60 + 30 = 150."},
 {s:"mat", q:"Jaką liczbę oznacza XIV?", o:["14","16","9","104"], w:"X = 10, IV = 4."},
 {s:"mat", q:"Zaokrąglij 3,46 do części dziesiątych.", o:["3,5","3,4","3,0","4"], w:"Cyfra setnych to 6, więc zaokrąglamy w górę."},
 {s:"mat", q:"Który ułamek jest największy?", o:["3/4","2/3","3/5","1/2"], w:"0,75 > 0,67 > 0,6 > 0,5."},
 {s:"pol", q:"Kto jest autorem „Zemsty”?", o:["Aleksander Fredro","Adam Mickiewicz","Juliusz Słowacki","Henryk Sienkiewicz"], w:"„Zemsta” to komedia Aleksandra Fredry."},
 {s:"pol", q:"Kto napisał „Opowieść wigilijną”?", o:["Charles Dickens","Antoine de Saint-Exupéry","J.R.R. Tolkien","Mark Twain"], w:"Charles Dickens, Anglik, XIX wiek."},
 {s:"pol", q:"Kto napisał „Kamienie na szaniec”?", o:["Aleksander Kamiński","Bolesław Prus","Stefan Żeromski","Henryk Sienkiewicz"], w:"Aleksander Kamiński."},
 {s:"pol", q:"Jak zapisać zdrobnienie od „droga”?", o:["dróżka","drórzka","drużka"], w:"droga → dróżka: „o” zmienia się w „ó”, a „g” w „ż”."},
 {s:"pol", q:"Co znaczy „wziąć nogi za pas”?", o:["uciec","zacząć ćwiczyć","kupić nowe buty","zasnąć"], w:"To frazeologizm – znaczy „uciec”."},
 {s:"pol", q:"Ile sylab ma wyraz „szkoła”?", o:["2","3","1","6"], w:"szko-ła."},
 {s:"pol", q:"Jaką częścią mowy jest „szybko”?", o:["przysłówek","przymiotnik","czasownik","rzeczownik"], w:"Odpowiada na pytanie „jak?” i określa czasownik."},
 {s:"pol", q:"Który wyraz jest zapisany poprawnie?", o:["bohater","bochater","bohatyr"], w:"Bohater – przez „h”. To trzeba po prostu zapamiętać."},
 {s:"pol", q:"Jakie to zdanie: „Zamknij okno!”?", o:["rozkazujące","pytające","oznajmujące"], w:"Wydaje polecenie, więc jest rozkazujące."},
 {s:"ang", q:"Jaka jest forma przeszła czasownika „buy”?", o:["bought","buyed","brought","buy"], w:"buy → bought. Uwaga: brought to forma od bring."},
 {s:"ang", q:"He ___ like fish.", o:["doesn't","don't","isn't","not"], w:"He/she/it → doesn't."},
 {s:"ang", q:"If it rains, we ___ at home.", o:["will stay","stayed","stays","would stayed"], w:"If + Present Simple, potem will + czasownik."},
 {s:"ang", q:"Co znaczy „expensive”?", o:["drogi","tani","wygodny","ciężki"], w:"expensive = drogi, cheap = tani."},
 {s:"ang", q:"Ktoś mówi „Thank you!”. Co odpowiesz?", o:["You're welcome.","Me too.","Yes, please.","Excuse me."], w:"You're welcome = Nie ma za co."},
 {s:"ang", q:"I usually get up ___ 7 o'clock.", o:["at","on","in","to"], w:"Godzina → at."},
 {s:"ang", q:"Jak po angielsku jest „kuchnia”?", o:["kitchen","chicken","kitten","bathroom"], w:"kitchen = kuchnia, chicken = kurczak, kitten = kociak."},
 {s:"ang", q:"She is good ___ maths.", o:["at","in","on","with"], w:"good at = dobry w czymś."},
 {s:"ang", q:"Jak zapytasz o cenę?", o:["How much is it?","How many is it?","What cost?","How is it?"], w:"How much is it? = Ile to kosztuje?"},
];

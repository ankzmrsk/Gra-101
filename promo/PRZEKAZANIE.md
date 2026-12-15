# Przekazanie: montaż pionowych rolek z gry „101%”

Dla asystenta AI, który będzie montował krótkie pionowe rolki (TikTok, YouTube Shorts, ewentualnie Instagram Reels) ze zrzutów i nagrań gry. Stan na 14.12.2026, wieczór. Odbiorca nie widział rozmowy, w której to powstało – wszystko potrzebne jest tu albo w plikach, do których prowadzą odnośniki.

Oznaczenia pewności: ✔ – sprawdzone w źródle albo w kodzie gry; ◐ – z drugiej ręki; ✎ – domysł albo ogólna praktyka.

---

## 1. O co chodzi w grze (minimum, żeby montować sensownie)

„101%” to darmowa gra w przeglądarce dla ósmoklasistów (13–15 lat) przed egzaminem ósmoklasisty (dzieci mówią na niego „E8”). Gracz stuka długopisem w zeszyt, zbiera „wiedzę”, kupuje maszyny (od zeszytu po rakietę) i rozwiązuje krótkie zadania z polskiego, matematyki i angielskiego. Co jakiś czas przelatuje „złoty arkusz” – dobra odpowiedź daje „Przeciek ×7” (wszystko 7 razy szybciej przez 67 s). Fabuła: anonimowy „przeciek” arkuszy w połowie gry okazuje się stroną CKE (cke.gov.pl) – egzamin jest jawny, a „hackiem” jest znajomość jego publicznych zasad. W zakładce „Przyszłość” jest kalkulator punktów rekrutacyjnych i opis trzech dróg (liceum, technikum, szkoła branżowa) bez wartościowania.

Adres gry: **gra101.app** (stary adres ankzmrsk.github.io/Gra-101 przekierowuje). Bez reklam, bez płatności, bez analityki, można grać bez konta.

Autorka: graficzka, projekt prowadzi prywatnie, ma mało czasu i pracuje głównie na telefonie. Ma pełny pakiet Adobe. **Nie chce podawać swojego imienia, nazwiska ani twarzy** w promocji (decyzja z 14.12.2026).

---

## 2. Gdzie jest projekt i co w nim jest

Repozytorium GitHub: `ankzmrsk/Gra-101`, gałąź **`plan-publikacji`** (tu są materiały promocyjne; gałąź `main` to gra publikowana na GitHub Pages – materiałów promocyjnych tam nie wrzucaj bez zgody autorki).

Ścieżka w kontenerze, w którym to przygotowano: `/home/user/Gra-101` (kontener jest tymczasowy – na innym komputerze ścieżka będzie inna; liczy się układ katalogów względem korzenia repozytorium).

```
Gra-101/
├─ index.html              gra (jeden plik, vanilla JS); tu są kolory, SVG, teksty fabuły
├─ tresci.js               treści: pojęcia i zadania (pytania złotego arkusza)
├─ fonts/                  czcionka Patrick Hand (woff2) + OFL.txt (licencja)
├─ icon-192.png, icon-512.png   ikona gry (lis) – jedyny „logotyp”, jaki istnieje
├─ dla-doroslych.html      opis gry dla dorosłych (gra101.app/dla-doroslych.html)
├─ CLAUDE.md               zasady projektu (ton, styl, czego nie robić) – PRZECZYTAJ
├─ docs/
│  ├─ plan-publikacji.md   plan promocji: kanały, gotowe teksty, scenariusze postów,
│  │                       wyniki przeglądu TikToka i YouTube’a (sekcje 2.3, 2.5–2.8)
│  └─ research-motywacja.md  research o nastolatkach – źródło zasad tonu
└─ promo/
   ├─ PRZEKAZANIE.md       ten plik
   ├─ narzedzia/
   │  ├─ nagraj-przeciek.js     nagrywa kadry 01–10 (post 1)
   │  ├─ nagraj-kalkulator.js   nagrywa kadry 11–18 (posty 2 i 3)
   │  └─ pstryk.js              renderuje dźwięk pstryknięcia z gry do WAV
   ├─ dzwieki/              pstryk_1.wav … pstryk_5.wav
   └─ kadry/
      ├─ przeciek/          zrzuty 01–07 + filmy 08–10 + CZYTAJ.txt
      └─ kalkulator/        zrzuty 11–17 + film 18 + CZYTAJ.txt
```

Pełne wyniki przeglądu TikToka i YouTube’a (tabele 35 i 29 postów, komentarze) są w dwóch dokumentach Google na dysku autorki: „101% – przegląd TikTok” i „101% – przegląd YouTube”. Streszczenie: `docs/plan-publikacji.md`, sekcja 2.7.

---

## 3. Gotowe pliki źródłowe

### 3.1. Zrzuty ekranu (PNG, 1170 × 2079 px, proporcje 9:16, gra w emulacji iPhone’a, skala 3×)

`promo/kadry/przeciek/`:

| Plik | Co pokazuje |
|---|---|
| 01_wiadomosc_mam_przeciek.png | początek gry: wiadomość od „???”: „Hej. Mam przeciek. Arkusze egzaminu ósmoklasisty. Prawdziwe zadania…” |
| 02_fabryka_w_toku.png | gra w toku: zielona tablica, lis za zeszytem, lista maszyn |
| 03_zloty_arkusz_leci.png | złoty arkusz (żółta kartka z napisem „E8”) przelatuje nad listą maszyn, po prawej |
| 04_zloty_arkusz_pytanie.png | okno „Złoty arkusz”: „Ile to 0,25 jako ułamek zwykły?”, 4 odpowiedzi |
| 05_przeciek_zadzialal.png | dobra odpowiedź podświetlona na zielono + „Przeciek zadziałał: ×7 przez 67 sekund!” |
| 06_pasek_przeciek_x7.png | żółty pasek „Przeciek ×7 · 64 s” nad zeszytem |
| 07_SPOILER_prawda_o_przecieku.png | wiadomość: „Dobra, czas na prawdę o przecieku… cke.gov.pl…” – **zdradza zwrot akcji, nie używać bez decyzji autorki** |

`promo/kadry/kalkulator/`:

| Plik | Co pokazuje |
|---|---|
| 11_kalkulator_115_pkt.png | kalkulator: suwaki polski 60%, matematyka 50%, angielski 70% |
| 12_kalkulator_cel_140_brakuje.png | cel 140 pkt, wynik „115,5 / 200 pkt”, „brakuje 24,5 pkt” |
| 13_kalkulator_po_zmianach.png | matematyka 70%, ocena z matematyki „bardzo dobry”, wolontariat ✓ → „128,5 / 200 pkt”, „brakuje 11,5 pkt” |
| 14_trzy_drogi.png | nagłówek „Trzy drogi”, zdanie „Żadna nie jest »dla gorszych«…”, ramka liceum |
| 15_droga_liceum.png | sama ramka: liceum (4 lata, matura) – wycięty element, inny rozmiar niż 9:16 |
| 16_droga_technikum.png | ramka: technikum (5 lat, matura + zawód) |
| 17_droga_branzowka.png | ramka: szkoła branżowa I stopnia (3 lata, zawód) |

Wspólne cechy zrzutów: licznik „do egzaminu 147 dni” to prawdziwa liczba z 14.12.2026. Oceny „dobry (14 pkt)” z przedmiotów dodatkowych są przykładowe. Brak paska stanu telefonu i ramki urządzenia (to emulator w przeglądarce, nie prawdziwy telefon).

### 3.2. Nagrania (MP4, H.264, 1080 × 1920, 30 kl./s, bez dźwięku)

| Plik | Długość | Co się dzieje |
|---|---|---|
| przeciek/08_film_stukanie_w_zeszyt.mp4 | 9,6 s | gra od zera: 30 stuknięć w zeszyt, ślady długopisu, licznik rośnie |
| przeciek/09_film_zloty_arkusz_przeciek_x7.mp4 | 13,9 s | złoty arkusz przelatuje → stuknięcie → pytanie → dobra odpowiedź → „Dalej” → pasek ×7 |
| przeciek/10_film_SPOILER_prawda_o_przecieku.mp4 | 7,8 s | pojawia się wiadomość o cke.gov.pl – **spoiler** |
| kalkulator/18_film_kalkulator_czy_wystarczy.mp4 | 13,2 s | suwaki 0→60/50/70% → wpisanie celu 140 → „bardzo dobry” z matematyki → wolontariat → matematyka 50→70% → „brakuje 11,5 pkt” |

Nagrania są płynne (nagrane w zwolnionym czasie gry i przyspieszone – szczegóły w 5.2). Brak dźwięku: Playwright nie nagrywa audio.

### 3.3. Czego NIE ma (nie szukaj)

- **Muzyki** – nie ma żadnej. Ustalenie: tylko muzyka z biblioteki dźwięków TikToka/YouTube’a dodawana w aplikacji przy publikacji albo brak muzyki (prawa autorskie). Do pliku można dodać jedynie dźwięk pstryknięcia długopisu (patrz niżej).
- **Logotypu** – nie istnieje. Jest tylko ikona gry `icon-512.png` (lis) i napis „101%” pisany czcionką Patrick Hand.
- **Ujęć „realnych”** (dłonie, zeszyt, telefon) – autorka ma je nagrać sama (patrz 7).
- **Okładek/plansz** – do zaprojektowania (autorka jest graficzką; może je zrobić sama w Photoshopie/Illustratorze).

### 3.3a. Dźwięk pstryknięcia (dodane 14.12.2026)

`promo/dzwieki/pstryk_1.wav` … `pstryk_5.wav` – WAV, 48 kHz, mono, 16 bit, 60 ms (25 ms dźwięku + wybrzmienie), szczyt −9,2 dB. To dokładnie ten dźwięk, który gra odtwarza przy stuknięciu w zeszyt: funkcja `pstryk()` z `index.html` wyrenderowana w przeglądarce przez `OfflineAudioContext` (skrypt `promo/narzedzia/pstryk.js`). W grze każde pstryknięcie jest trochę inne (losowy szum), dlatego jest 5 wariantów – warto je przeplatać, żeby seria stuknięć nie brzmiała jak jeden zapętlony plik.

Gdzie go podłożyć: w filmie `08_film_stukanie_w_zeszyt.mp4` – w klatce, w której na zeszycie pojawia się nowy ślad długopisu (ptaszek, kropka, zawijas). Momenty stuknięć nie zostały zapisane przy nagrywaniu – trzeba je znaleźć po obrazie. W `09_…mp4` – przy stuknięciu w złoty arkusz i przy kliknięciu odpowiedzi (w grze kliknięcie odpowiedzi nie pstryka, więc to licentia poetica; można pominąć).

### 3.4. Czcionka

Patrick Hand, pliki `fonts/patrick-hand-latin.woff2` i `fonts/patrick-hand-latin-ext.woff2` (latin-ext = polskie znaki), licencja SIL OFL (`fonts/OFL.txt`) – wolno jej używać w materiałach. Do programów graficznych lepszy jest TTF z Google Fonts (ta sama czcionka); woff2 działa w przeglądarce.

---

## 4. Styl – wszystkie ustalenia

### 4.1. Wygląd

- Grafika gry: prosta 2D, czarna, lekko krzywa kreska, zeszyt w kratkę, zielona tablica, czerwony długopis nauczyciela; klimat rysunków z Painta i retro gier. Gra ma wyglądać, jakby zrobił ją kujon z klasy, który sam szykuje się do egzaminu.
- Kolory (zmienne CSS z `index.html`, ✔):

| Nazwa | Kolor | Użycie w grze |
|---|---|---|
| ink | #1a1a1a | kreska, tekst |
| paper | #fdf6e3 | tło (papier) |
| grid | #d5e3ee | linie kratki, co 22 px w grze |
| fox | #f28c28 | lis, główne przyciski |
| fox-d | #c4621a | ciemniejszy pomarańcz |
| board | #2e5e46 | zielona tablica |
| red | #d6362f | czerwony długopis, licznik dni |
| gold | #ffd23f | złoty arkusz, pasek „Przeciek ×7” |
| green | #2e8b57 | dobra odpowiedź |
| blue | #3a7bd5 | długopis, akcenty |

- Czcionka napisów w rolkach: Patrick Hand (jak w grze).
- Ramki w grze mają czarny obrys ok. 3 px i twardy cień przesunięty 3 px w prawo i w dół, bez rozmycia.

### 4.2. Format i długość

- Pion 9:16, eksport 1080 × 1920. Ten sam plik idzie na TikTok i YouTube Shorts (oryginał z dysku – **nie** pobrany z TikToka, bo ma znak wodny, a YouTube podobno obniża zasięg takim filmom ✎).
- Filmy: 7–20 s. W przeglądzie TikToka najlepsze filmy „do zapisania” miały 7–10 s (lista „co powtórzyć”, 9 s), a filmy z kalkulatorem 39–46 s (od dużych kont). Dla nas: jak najkrócej, byle napisy dało się przeczytać.
- Karuzele (pokazy zdjęć na TikToku): 5–7 slajdów. Na zrzutach autorki z TikToka duża część popularnych postów to właśnie karuzele; dla autorki to tańszy format.

### 4.3. Napisy

- Najważniejsze są pierwsze 2 sekundy: na okładce/pierwszej klatce zdanie w formie pytania, które uczeń sam by zadał („120 punktów to dużo?”, „Liceum, technikum czy branżówka?”). Tak działały najlepiej zapisywane posty w przeglądzie.
- Jedno zdanie na ekran, krótko, duże litery czcionki Patrick Hand.
- Słownictwo dzieci: „E8”, „próbny”, „matma”. Ale **bez udawania młodzieżowego slangu w głosie narratora** (dorosły mówiący slangiem = żenujące; zasada z CLAUDE.md). Smaczki typu „67”, „aura”, „sigma” są w grze do odkrycia – **nie** w napisach rolek.
- Teksty do dziecka neutralne płciowo: 2. osoba, czas teraźniejszy („masz”, „łapiesz”), bez „zrobiłeś/zrobiłaś”.
- Polska typografia: cudzysłowy „…”, półpauza –, przecinek dziesiętny (24,5 pkt).
- Słowo „przeciek” tylko z dopowiedzeniem i nie samo wielkimi literami (np. „Przeciek E8, który nie każe pisać na pv”). Samo „PRZECIEKI” na okładce to konwencja oszustów kierujących dzieci do prywatnych wiadomości.
- Hasztagi (w podpisie, nie w filmie): #e8 #egzaminósmoklasisty #próbne #8klasa #dc (+ #liceum #technikum #rekrutacja2027 przy poście 3).
- Adres w filmie: „gra101.app” bez „https://”, czytelnie na planszy końcowej. Na TikToku link w opisie profilu nie jest klikalny do 1000 obserwujących ◐, więc adres musi być na ekranie.

### 4.4. Przejścia i tempo

- Ustalonego zestawu przejść nie ma. Zalecenie: zwykłe cięcia, ewentualnie jedno przybliżenie na kluczowej liczbie („brakuje 24,5 pkt”). Bez efektownych przejść – „nie za ładnie”: najlepiej działające posty w przeglądzie były surowe (okładka arkusza z krzywym napisem, zdjęcia z jednym hasłem); dopracowany montaż może wyglądać jak reklama ✎ (domysł do przetestowania: wersja surowa vs dopracowana).
- Tempo: cięcie co 1–2 s w częściach z grą; napis zostaje na ekranie tak długo, żeby dało się go przeczytać dwa razy.
- Narzędzia autorki: karuzele – Photoshop/Illustrator; film – Premiere (pionowa sekwencja 1080 × 1920). After Effects tylko do ewentualnych animacji (licznik punktów), na start niepotrzebny.

---

## 5. Co zrobiono i jak

### 5.1. Kadry nagrane skryptami (Playwright + Chromium + ffmpeg)

Uruchomienie (z korzenia repozytorium lub skądkolwiek):

```
node promo/narzedzia/nagraj-przeciek.js      # → promo/kadry/przeciek/
node promo/narzedzia/nagraj-kalkulator.js    # → promo/kadry/kalkulator/
```

Wymagania: Node.js, pakiet `playwright` z Chromium, `ffmpeg` w PATH. Gra otwierana jest lokalnie z `index.html` (file://), połączenia z Supabase są blokowane (`ctx.route(/supabase\.co/, r => r.abort())`), więc gra działa offline i nic nie wysyła.

Jak skrypty ustawiają scenę (warto wiedzieć przy dogrywaniu nowych ujęć):

- Emulacja: `devices['iPhone 13']` z widokiem zmienionym na **390 × 693** CSS px (proporcje 9:16), skala 3× → zrzuty 1170 × 2079.
- Stan gry wstrzykiwany do `localStorage` pod kluczem `gra101_v1` przed załadowaniem strony (`addInitScript`): wiedza, maszyny (`gens`), `accAsked: true` (żeby nie wyskakiwało okno logowania), `msgs` (lista przeczytanych wiadomości – wypełniona, żeby nie wyskakiwały dymki).
- Złoty arkusz wywoływany ręcznie: `spawnGold()`; pytanie ustalone przez podmianę `goldPool` na funkcję zwracającą jedno krótkie zadanie z `EXTRA_Q`. Dobra odpowiedź = pierwsza pozycja `q.o[0]` (gra tasuje kolejność, skrypt klika po tekście).
- Wiadomość ze spoilerem: `S.allTime = 1.2e5` + `checkMsgs()`.
- Kalkulator: zakładka „Przyszłość”, suwaki `[data-sl="pol|mat|ang"]` (zdarzenie `input`), oceny `[data-grade=…]`, wolontariat `[data-chk="wol"]`, cel `#calcCel`.

### 5.2. Nagrywanie płynnych filmów

- Wbudowane nagrywanie wideo Playwrighta i CDP `Page.startScreencast` dają obraz tylko w rozdzielczości CSS (390 px szerokości) – odrzucone (patrz 6).
- Zamiast tego: pętla `Page.captureScreenshot` (JPEG, jakość 93, `clip` ze `scale: 3`) – ok. 9 klatek/s w czasie rzeczywistym.
- Żeby było płynnie, gra jest **spowolniona 4×** (`SC = 0.25`): podmienione `performance.now`, `Date.now`, `requestAnimationFrame`, `setTimeout`, `setInterval`; animacje CSS spowolnione przez CDP `Animation.setPlaybackRate(0.25)`. Klatki dostają czasy trwania pomnożone przez 0,25, więc wynikowy film ma normalne tempo i ok. 30–35 kl./s.
- Składanie: plik `list.txt` dla demuxera concat (każda klatka + jej czas), potem:

```
ffmpeg -f concat -safe 0 -i list.txt \
  -vf "fps=30,scale=1080:1920:flags=lanczos,format=yuv420p" \
  -c:v libx264 -crf 17 -movflags +faststart wynik.mp4
```

(Źródłowe klatki mają 1170 × 2079; skalowanie do 1080 × 1920 zmienia proporcje o ok. 0,05% – niewidoczne.)

### 5.3. Ustalenia dotyczące publikacji (ważne dla eksportu)

- Konta: osobne konto gry na TikToku i kanał na YouTube (mail projektu), komentarze do ręcznej akceptacji, wiadomości prywatne wyłączone. Instrukcja: `docs/plan-publikacji.md`, sekcja 2.5. **Stan: nie wiem, czy konta już założono.**
- Publikacja 17:00–19:00 (po lekcjach; od 21:00 konta 13–15 lat na TikToku domyślnie nie dostają powiadomień ◐).
- Ocena po 48–72 h: na YouTube wskaźnik „Obejrzane (vs przesunięte)” ✔; na TikToku średni czas oglądania, odsetek obejrzeń do końca ◐; porównujemy zapisania/polubienia i udostępnienia/polubienia z liczbami z przeglądu (informacyjne karuzele: zapisania ok. 60% polubień).

---

## 6. Co próbowano i odrzucono (i dlaczego)

| Co | Dlaczego odrzucone |
|---|---|
| Nagrywanie wideo wbudowane w Playwright (`recordVideo`) | nagrywa w rozdzielczości CSS (390 × 664) i wkleja obraz w lewy górny róg większej klatki – za niska jakość |
| CDP `Page.startScreencast` | ta sama rozdzielczość CSS (390 px) |
| Zrzuty `page.screenshot` w pętli | ok. 115 ms na klatkę – za wolno; `Page.captureScreenshot` przez CDP: ok. 32 ms |
| Nagrywanie bez spowolnienia gry | tylko ok. 9 kl./s przy skali 3× – przelot złotego arkusza był szarpany |
| Widok 390 × 664 (domyślny iPhone 13 w Playwright) | proporcje nie 9:16; zmienione na 390 × 693 |
| Okno logowania na ekranie | wyskakuje 1,2 s po starcie; wyłączone flagą `accAsked: true` w zapisie |
| After Effects z „skillami” z GitHuba obsługiwanymi przez Claude | sesja Claude działała w chmurze na Linuksie, bez dostępu do After Effects i komputera autorki; montaż robi autorka albo asystent działający na jej komputerze |
| Skracacze linków (bit.ly itp.) | obca firma liczy kliknięcia – sprzeczne z „bez analityki”; jest własna domena gra101.app |
| Okładki arkuszy CKE z logo CKE | nie sugerujemy współpracy z CKE; inni twórcy ich używają, my nie |
| Samo słowo „PRZECIEKI” dużymi literami | konwencja kont, które ściągają dzieci do prywatnych wiadomości („pisz pv”) |
| Gadająca głowa autorki | autorka nie pokazuje twarzy ani nazwiska; pod takimi filmami bywają docinki |
| Klipy z cudzych filmów i seriali w memach | ryzyko praw autorskich dla dorosłego twórcy |
| Twarze i głosy dzieci, nazwy kont uczniów | zasada projektu – nigdy |
| Muzyka spoza bibliotek aplikacji | prawa autorskie |
| Instagram Reels na start | trzecie miejsce do pilnowania komentarzy; na razie TikTok + YouTube |
| Wezwania „skomentuj hasło, wyślę ci na pv” | opierają się na wysyłaniu prywatnych wiadomości do dzieci |
| Obietnice wyniku („zdasz na 100%”, „gra podnosi wynik o X%”), straszenie („ostatnia szansa”), porównania z innymi | sprzeczne z zasadami tonu (CLAUDE.md, `docs/research-motywacja.md`) |

---

## 7. Co zostało do zrobienia

Pierwsze trzy posty (pełne scenariusze: `docs/plan-publikacji.md`, sekcje 2.3 i 2.8):

1. **Post 1 – karuzela „Przeciek E8, który nie każe pisać na pv”** (7 slajdów). Termin: **wtorek 15.12.2026 ok. 18:00** (wieczór przed próbnym z angielskiego), zapasowo środa 16.12 po 14:00. Slajdy: okładka z hasłem → 01 („Tak zaczyna się gra.”) → 03 („Łapiesz złoty arkusz…”) → 04 („…odpowiadasz na zadanie w stylu E8…”) → 06 („…i fabryka pracuje 7 razy szybciej. Zła odpowiedź nic nie kosztuje.”) → „Skąd ten przeciek? Gra mówi to w połowie.” → plansza „gra101.app · za darmo · bez reklam · bez pisania na pv”. Podpis: „Gra o E8. Przeciek w środku – legalny, za darmo, bez reklam. gra101.app #e8 #egzaminósmoklasisty #próbne #dc”.
2. **Post 2 – „120 punktów to dużo?”** (film 15–20 s z `18_film…mp4` + napisy, albo karuzela 11–13). Termin: **czwartek 17.12 ok. 17:00**; powtórka z nową okładką w styczniu (wyniki próbnego). Napisy po kolei: „120 punktów to dużo?” → „Zależy od jednej liczby: progu twojej szkoły.” → (kalkulator, cel 140, brakuje 24,5) → „Czwórka → piątka z matmy: +3. Wolontariat (na świadectwie): +3. Matma na egzaminie 50 → 70%: +7.” → (brakuje 11,5) → „Liczą się: polski, matma i dwa przedmioty, które wskazuje szkoła.” → „Progi z zeszłego roku są publiczne. Wpisz: progi punktowe + twoje miasto.” → „Kalkulator jest w grze: gra101.app – zakładka Przyszłość”. Bez „za mało” i „nie dostaniesz się”.
3. **Post 3 – karuzela „Liceum, technikum czy branżówka? Różnice w 3 slajdach.”** (6 slajdów: okładka → 14 → 15 → 16 → 17 → „Wybierasz świadomie, a nie przypadkiem. Więcej w grze: gra101.app”). Termin: **poniedziałek 28.12 ok. 17:00**, zapasowo niedziela 3.01.2027. Podpis: „Zapisz na luty, kiedy przyjdzie czas wyboru.” #e8 #liceum #technikum #rekrutacja2027 #8klasa

Inne zadania:

- Okładki i plansze końcowe (projekt autorki): tło papier + kratka, Patrick Hand, ewentualnie odręczne „101%” czerwonym długopisem.
- Ujęcia „realne” do przeplatania ze zrzutami (autorka uznała, że same zrzuty mogą wyglądać sztucznie; jak algorytm traktuje same nagrania ekranu – nie wiadomo ✎): dłonie bez twarzy z telefonem nad prawdziwym zeszytem w kratkę (nagranie z góry), odręczne „101%” na kartce w kratkę, ewentualnie lista starych arkuszy na ekranie laptopa kadrowana **bez logo CKE** (tylko do wersji ze spoilerem).
- Test „surowo vs dopracowanie”: ten sam materiał w dwóch wersjach.
- Ewentualny post „Sprawdziliśmy przeciek E8 z TikToka”: porównanie posta z 30.11 (rzekomy przeciek próbnego z matematyki) z arkuszem CKE z 15.12 – bez nazw i linków do kont (to zwykle konta dzieci).

---

## 8. Otwarte pytania (decyzje autorki)

1. Czy w rolkach zdradzamy zwrot akcji (przeciek = cke.gov.pl; kadry 07 i 10), czy zostawiamy go do odkrycia w grze? Na razie: zapowiedź bez spoilera.
2. Czy post 1 powstaje na wtorek 15.12, czy przesuwamy na środę 16.12?
3. Czy konta na TikToku i YouTube są już założone (z wstrzymywaniem komentarzy)?
4. Post 2: film czy karuzela?
5. Czy filmy mają, oprócz pstrykania (pliki są w `promo/dzwieki/`), muzykę z biblioteki aplikacji?
6. Napis w starszym scenariuszu filmu z kalkulatorem: „Policz swoje.” czy coś mocniejszego (bez straszenia)?
7. Czy dodać Instagram Reels później?

---

## 9. Zasady, których nie wolno złamać (skrót z CLAUDE.md i planu)

- Żadnych twarzy, głosów, imion ani nazw kont dzieci; żadnych danych autorki.
- Żadnego logo CKE i sugerowania współpracy z CKE; nazwa „egzamin ósmoklasisty” tylko opisowo.
- Żadnych obietnic wyniku, straszenia, porównań z innymi, utożsamiania punktów z wartością człowieka („Punkty to przepustka do konkretnej szkoły. Nie mówią nic o twojej wartości.” – zdanie z gry).
- Liceum, technikum i branżówka bez wartościowania.
- Bez slangu w głosie narratora, bez trybu rozkazującego w radach.
- Nauczyciele nie są przedstawiani jako ci, którzy „się nie znają”.
- Żadnego kierowania dzieci do prywatnych wiadomości.

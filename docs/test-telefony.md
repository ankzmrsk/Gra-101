# Test na telefonach – 13.12.2026

Gałąź `test-telefony`, do decyzji autorki. Na `main` nic nie zmieniłem.

## Jak testowałem

Playwright + Chromium na `file://…/index.html`, Supabase zablokowany (`page.route(/supabase/, r => r.abort())`), zrzuty w skali 1 (poza repozytorium). Urządzenia (emulacja Playwright):

| urządzenie | okno |
|---|---|
| iPhone SE | 320 × 568 |
| Galaxy S8 | 360 × 740 |
| Pixel 7 | 412 × 839 |
| iPhone 13 | 390 × 664 |
| iPad Mini | 768 × 1024 |
| komputer | 1280 × 800 |

Na każdym: start gry, 15 stuknięć w zeszyt, zakładki Fabryka/Pojęcia/Przyszłość/Lisek, okno pojęcia z pytaniem (i zamykanie ×), złoty arkusz (`spawnGold()`, stuknięcie, odpowiedź), próbny egzamin (`S.gens.cke = 1`, 9 pytań do końca, próba zamknięcia stuknięciem w tło), finał (`S.gens.kosmos = 1`, 3 kroki → licznik 101%), formularz konta (pusty i z błędem), logowanie z błędem, wybór zwierzątka, `S.wiedza = 1e15` przy 120 sztukach każdej maszyny, długi dymek Liska. Skrypt mierzył: poziome przewijanie, elementy poza ekranem, ucięty tekst, nakładanie się elementów sceny i dymka z nawigacją, przyciski i pola mniejsze niż 40 px, błędy w konsoli.

Ograniczenia: to Chromium, nie Safari. Nie sprawdziłem prawdziwego iPhone'a (paski Safari, wcięcie na dole, natywne okienka daty i listy), polskiego formatu daty (emulacja ma angielski: „mm/dd/yyyy”) ani Supabase.

## Co działa

Bez błędów w konsoli na żadnym urządzeniu. Nigdzie nie ma poziomego przewijania ani elementów wychodzących poza ekran. Każde okienko da się zamknąć (× albo stuknięcie w tło); próbny egzamin celowo nie zamyka się w trakcie (patrz pkt 7). Złoty arkusz ma 64 × 76 px – łatwo trafić. Finał przechodzi 3 kroki i licznik pokazuje 101%. Duże liczby mieszczą się w nagłówku („1 bld”, „592,5 mld wiedzy/s”). Formularz konta na iPhonie SE jest wyższy niż ekran, ale przewija się w okienku, a przycisk „Załóż konto” jest osiągalny.

## Problemy (najważniejsze pierwsze)

1. **Kalkulator ucina punkty za oceny** – iPhone SE, Galaxy S8 (każdy ekran węższy niż ok. 400 px), zakładka Przyszłość → Świadectwo. Dwie listy obok siebie mają po 123 px (SE) / 143 px (S8), a „bardzo dobry (17 pkt)” potrzebuje 149 px. Widać „bardzo dobry” albo „dobry (14 pk” – znika akurat liczba punktów, czyli to, czego dziecko szuka. **Poprawione:** poniżej 400 px listy są w jednej kolumnie.

2. **Pola „próg” i „data” w finale oraz „Twój cel” w kalkulatorze miały czcionkę 13 px i 21 px wysokości** – wszystkie urządzenia, Przyszłość. Styl pól obejmował tylko `text`/`password`, a te są `number`/`date`. Skutki: za małe na palec i inna czcionka niż reszta gry. Safari zwykle powiększa stronę po stuknięciu w pole z czcionką mniejszą niż 16 px; `maximum-scale=1` w gotowym kodzie prawdopodobnie temu zapobiega, ale tego nie sprawdziłem na iPhonie. **Poprawione:** te pola dostały ten sam styl co reszta (19 px, ramka, 34–38 px wysokości).

3. **Za małe przyciski na palec** (cel: ok. 40 px):
   - „×” w okienkach: 21 × 26 px. **Poprawione:** pole trafienia 37 × 44 px, × stoi w tym samym miejscu.
   - „dźwięk: wł.” na scenie: 74 × 22 px. **Poprawione:** niewidoczne powiększenie pola trafienia (o 9 px w górę i w dół), wygląd bez zmian.
   - „zmień”, „zmień plan”, „zacznij od zera”, „To zadanie ma błąd? Zgłoś”: 31 px wysokości, „zmień” ma 33 px szerokości. **Poprawione** tak samo (niewidoczne powiększenie).
   - Suwaki w kalkulatorze: 16 px wysokości. **Poprawione:** 36 px.
   - Pola wyboru (czerwony pasek, wolontariat, „pokaż hasło”): 13 × 13 px. **Poprawione:** 22 × 22 px w kolorze liska; i tak da się stuknąć w cały napis obok.
   - Nie ruszałem: linki „prywatność”, „regulamin”, „Więcej o prywatności” (22 px). Są w tekście, rzadko używane. Do decyzji, czy dać im osobne przyciski.

4. **Wcięcie na dole iPhone'a (pasek „home”)** – iPhone z Face ID, gra dodana do ekranu głównego albo Safari ze zwiniętym paskiem. Strona ma `viewport-fit=cover`, a nawigacja dolicza `env(safe-area-inset-bottom)` (ok. 34 px), ale dymek Liska stał zawsze 72 px od dołu, a panel miał stały margines 90 px. Skutek: dymek wchodzi na zakładki na ok. 28 px, a ostatni element listy chowa się pod nawigacją. **Poprawione** (dymek i panel doliczają ten sam odstęp), ale **niesprawdzone na prawdziwym iPhonie** – Chromium nie umie zasymulować wcięcia. Do sprawdzenia na zrzucie od autorki.

5. **Okienko na iPhonie może wchodzić pod pasek Safari** – `max-height: 92vh`; w Safari `vh` liczy wysokość ze schowanym paskiem adresu, więc przy widocznym pasku góra okienka może być pod nim. **Poprawione:** dodane `92dvh` (wysokość faktycznie widoczna), stare przeglądarki biorą `92vh`. Niesprawdzone na prawdziwym iPhonie.

6. **Dymek Liska na iPhonie SE zasłania prawie cały panel** – SE, każda zakładka. Scena ma 200 px (minimum), panel ok. 280 px, a dłuższa wiadomość fabularna (np. o próbnym egzaminie) zajmuje 180 px, czyli ok. 82% panelu, przez 8–15 s. Działa (stuknięcie zamyka), ale przy kilku wiadomościach z rzędu na początku gry dziecko na małym telefonie głównie czyta dymki. Nie poprawiałem, bo to decyzja o treści: propozycje – na niskich ekranach (`max-height: 620px`) mniejsza czcionka dymka (16 px) i mniejszy lisek, albo krótsze pierwsze wiadomości.

7. **Próbnego egzaminu nie da się przerwać** – wszystkie urządzenia. W trakcie 9 pytań nie ma ×, a stuknięcie w tło nic nie robi (`noClose`). To chyba celowe (żeby nie uciekać przed wynikiem, a próbny niczego nie odbiera przed decyzją „Nowy rocznik”), ale jeśli ktoś stuknie „Zaczynam” przypadkiem, jedynym wyjściem jest odpowiedzieć 9 razy albo zamknąć kartę. Do decyzji autorki: można dodać „przerwij” (wynik się nie liczy, nic nie przepada).

8. **Napisy na scenie nachodzą na zeszyt przy złotym arkuszu** – drobne, wszystkie telefony. Pasek „Przeciek ×7 · 60 s” (lewy dół sceny) przykrywa róg zeszytu; na iPhonie 13 i SE prostokąt zeszytu sięga też pod „dźwięk” i „opanowanie”. Nie zasłania nic ważnego, ale stuknięcie w ten róg zeszytu trafia w pasek i nie liczy się jako klik (pasek leży wyżej i nie ma `pointer-events: none`). Jeśli to przeszkadza: `#buff{pointer-events:none}`. Zostawiłem do decyzji.

9. **Komputer i iPad** – gra jest kolumną 520 px na środku, działa poprawnie. Złoty arkusz przelatuje przez całe okno, także poza kolumną gry; to raczej plus (łatwiej zauważyć). Bez zmian.

## Poprawki w commicie „Poprawki CSS na małe ekrany i dotyk”

Tylko CSS w `index.html`, bez zmian w treściach i logice:

- `.grid2` – jedna kolumna poniżej 400 px (pkt 1);
- `input[type=number]`, `input[type=date]` dopisane do stylu pól (pkt 2);
- `.close` – większy padding z ujemnym marginesem, × w tym samym miejscu (pkt 3);
- `#mute::after`, `.report::after` – niewidoczne powiększenie pola trafienia (pkt 3);
- suwaki 36 px, pola wyboru 22 px w kolorze `--fox` (pkt 3);
- `#toast` i `#panel` doliczają `env(safe-area-inset-bottom)` (pkt 4);
- `.sheet` – `max-height: 92dvh` po `92vh` (pkt 5).

Po poprawkach przeszedłem cały test jeszcze raz na wszystkich sześciu urządzeniach: bez błędów w konsoli i bez poziomego przewijania; listy ocen mają 260 px (SE) i mieszczą cały tekst; stuknięcie 6 px pod „dźwięk” i 4 px pod „zmień” trafia w przycisk.

Do sprawdzenia przez autorkę na prawdziwym iPhonie: pkt 4 i 5 oraz okienko wyboru daty w finale.

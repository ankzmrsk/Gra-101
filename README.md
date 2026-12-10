# 101%

Gra przeglądarkowa do przygotowania do egzaminu ósmoklasisty (matematyka, polski, angielski).
Klikasz, budujesz fabrykę wiedzy od szkolnej ławki do stacji orbitalnej, a po drodze zbierasz pojęcia z egzaminu.

Prototyp: jeden plik `index.html`, bez serwera, postęp zapisuje się w przeglądarce.

## Konta (Supabase)

1. W Supabase: SQL Editor → wklej `supabase/schema.sql` → Run, potem tak samo `supabase/002_login_haslo.sql`. Powstają tabele, funkcje i grupa testowa `LIS-4827`.
2. Przydatne zapytania (uwagi od dzieci, reset obrazków, nowa grupa) są w `supabase/admin.sql`.

Gra nie ma bezpośredniego dostępu do tabel – tylko przez funkcje. W bazie nie ma imion, maili ani adresów IP.

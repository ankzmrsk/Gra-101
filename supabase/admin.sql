-- 101% – przydatne zapytania dla dorosłego prowadzącego grupę.
-- Uruchamiasz je w Supabase: SQL Editor. Zaznacz jedno zapytanie i kliknij Run.

-- 1. Uwagi od dzieci, najnowsze na górze
select created_at, nick, text, meta from public.feedback order by created_at desc limit 100;

-- 2. Gracze w grupie i ich postęp
select login, round(all_time) as wiedza_lacznie,
       jsonb_array_length(coalesce(save->'msgs', '[]')) as wiadomosci,
       (select count(*) from jsonb_object_keys(coalesce(save->'cards', '{}'))) as pojecia,
       updated_at as ostatni_zapis
from public.players where group_code = 'LIS-4827' order by updated_at desc;

-- 3. Dziecko zapomniało hasła: reset. Przy następnym logowaniu
--    hasło, które wpisze, stanie się jego nowym hasłem. Wpisz login dziecka.
update public.players set pass_hash = null, fails = 0, locked_until = null
where lower(login) = lower('KosmicznyJeż47');

-- 4. Nowa grupa (np. druga klasa)
insert into public.groups(code, name) values ('SOWA-1590', 'Druga grupa');

-- 5. Usunięcie konta (razem z postępem)
delete from public.players where lower(login) = lower('KosmicznyJeż47');

-- 6. Werdykty ze sprawdzarki zadań (sprawdzarka.html): ostatni werdykt dla każdego zadania
select distinct on (meta->>'id') meta->>'id' as zadanie, meta->>'verdict' as werdykt, text, created_at
from public.feedback where meta->>'review' = 'true'
order by meta->>'id', created_at desc;

-- 7. Sprzątanie zgodne z polityką prywatności (uruchamiaj np. raz na kwartał):
--    konta bez gry od 12 miesięcy i uwagi starsze niż 2 lata.
delete from public.players  where updated_at < now() - interval '12 months';
delete from public.feedback where created_at < now() - interval '2 years';

-- 101% – przydatne zapytania dla dorosłego prowadzącego grupę.
-- Uruchamiasz je w Supabase: SQL Editor. Zaznacz jedno zapytanie i kliknij Run.

-- 1. Uwagi od dzieci, najnowsze na górze
select created_at, nick, text, meta from public.feedback order by created_at desc limit 100;

-- 2. Gracze w grupie i ich postęp
select nick, round(all_time) as wiedza_lacznie,
       jsonb_array_length(coalesce(save->'msgs', '[]')) as wiadomosci,
       (select count(*) from jsonb_object_keys(coalesce(save->'cards', '{}'))) as pojecia,
       updated_at as ostatni_zapis
from public.players where group_code = 'LIS-4827' order by updated_at desc;

-- 3. Dziecko zapomniało obrazków: reset (przy następnym logowaniu ustawi nowe)
--    Wpisz dokładny pseudonim i kod grupy.
update public.players set pic_hash = null, fails = 0, locked_until = null
where group_code = 'LIS-4827' and nick = 'Kosmiczny Jeż 7';

-- 4. Nowa grupa (np. druga klasa)
insert into public.groups(code, name) values ('SOWA-1590', 'Druga grupa');

-- 5. Usunięcie konta (razem z postępem)
delete from public.players where group_code = 'LIS-4827' and nick = 'Kosmiczny Jeż 7';

-- 101% – zmiana: otwarta rejestracja (kod grupy nieobowiązkowy).
-- Wklej całość w Supabase: SQL Editor → New query → Run.
-- Wymaga wcześniejszego uruchomienia schema.sql i 002_login_haslo.sql. Można uruchomić ponownie.
--
-- Bez kodu konto trafia do grupy OTWARTA. Ochrona przed masowym zakładaniem kont
-- BEZ zbierania adresów IP: ogólny limit nowych kont na godzinę i na dobę
-- (liczony z kolumny players.created_at, która już istnieje).
-- Do tego filtr wulgaryzmów w loginie: login z przekleństwem dostaje odpowiedź
-- „zajęty” (gra prosi wtedy o inny albo wylosowanie) – bez podpowiadania, co blokujemy.

-- Normalizacja: małe litery, bez ogonków, cyfry i znaki jak litery (k0rw4 → korwa),
-- bez kropek i myślników, bez powtórzeń liter (kuuurwa → kurwa).
create or replace function public._bad_login(p text) returns boolean
language sql immutable as $$
  select regexp_replace(regexp_replace(
           translate(lower(coalesce(p, '')), 'ąćęłńóśźż01345789@$!', 'acelnoszzoieastbgasi'),
           '[^a-z]', '', 'g'), '(.)\1+', '\1', 'g')
       ~ ('(kurw|kurv|kurf|huj|jeb|pierd|pizd|cipa|cipk|cipe|cipy|kutas|fiut|dziwk|szmat|sukin|pedal|cwel|ciota|'
          'dupa|dupe|dupy|dupk|gowno|gowna|srac|sraj|debil|kretyn|idiot|'
          'fuck|fuk|shit|bitch|dick|cunt|niga|niger|nazi|hitler|porn|seks|sex|penis|cock|whore|slut|fag)')
$$;
revoke execute on function public._bad_login(text) from public, anon, authenticated;

insert into public.groups(code, name) values ('OTWARTA', 'Otwarta rejestracja') on conflict do nothing;

create or replace function public.register(p_group text, p_login text, p_pass text, p_save jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare g text := upper(trim(coalesce(p_group, ''))); l text := trim(coalesce(p_login, '')); pid uuid;
begin
  if g = '' then g := 'OTWARTA'; end if;
  if not exists (select 1 from public.groups where code = g) then
    return jsonb_build_object('ok', false, 'err', 'group');
  end if;
  if l !~ '^[A-Za-z0-9ĄĆĘŁŃÓŚŹŻąćęłńóśźż_.-]{3,24}$' then
    return jsonb_build_object('ok', false, 'err', 'login');
  end if;
  if p_pass is null or char_length(p_pass) < 6 or octet_length(p_pass) > 72 then
    return jsonb_build_object('ok', false, 'err', 'pass');
  end if;
  -- limit ogólny: chroni bazę przed skryptem zakładającym tysiące kont
  if (select count(*) from public.players where created_at > now() - interval '1 hour') >= 120
     or (select count(*) from public.players where created_at > now() - interval '1 day') >= 1000 then
    return jsonb_build_object('ok', false, 'err', 'busy');
  end if;
  if public._bad_login(l)
     or exists (select 1 from public.players where lower(login) = lower(l) or (group_code = g and nick = l)) then
    return jsonb_build_object('ok', false, 'err', 'taken');
  end if;
  if g <> 'OTWARTA' and (select count(*) from public.players where group_code = g) >= 300 then
    return jsonb_build_object('ok', false, 'err', 'full');
  end if;
  if p_save is not null and octet_length(p_save::text) > 200000 then
    return jsonb_build_object('ok', false, 'err', 'size');
  end if;
  insert into public.players(group_code, nick, login, pass_hash, save, all_time)
  values (g, l, l, extensions.crypt(p_pass, extensions.gen_salt('bf', 8)), p_save,
          coalesce((p_save->>'allTime')::double precision, 0))
  returning id into pid;
  return jsonb_build_object('ok', true, 'id', pid, 'nick', l, 'group', g, 'token', public._new_session(pid));
end $$;

grant execute on function public.register(text, text, text, jsonb) to anon, authenticated;

-- Sprawdzenie (powinno zwrócić true):
select exists (select 1 from public.groups where code = 'OTWARTA') and public._bad_login('Kuuurw4') as otwarta_gotowa;

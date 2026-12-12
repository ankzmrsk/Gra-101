-- 101% – zmiana: proof-of-work przy zakładaniu konta.
-- Wklej całość w Supabase: SQL Editor → New query → Run.
-- Wymaga wcześniejszego uruchomienia 003_otwarta_rejestracja.sql. Można uruchomić ponownie.
--
-- Telefon przed założeniem konta szuka liczby n, dla której sha256('101:' || login || ':' || n)
-- zaczyna się od 0000 (ułamek sekundy w telefonie). Baza tylko to sprawdza. Stara wersja register
-- (bez p_pow) jest usuwana, żeby nie dało się jej obejść.

drop function if exists public.register(text, text, text, jsonb);

create or replace function public.register(p_group text, p_login text, p_pass text, p_save jsonb, p_pow text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare g text := upper(trim(coalesce(p_group, ''))); l text := trim(coalesce(p_login, '')); pid uuid;
begin
  if g = '' then g := 'OTWARTA'; end if;
  -- proof-of-work: gra liczy zagadkę w telefonie, baza tylko sprawdza
  if coalesce(p_pow, '') !~ '^[0-9]{1,12}$'
     or encode(extensions.digest(convert_to('101:' || l || ':' || p_pow, 'UTF8'), 'sha256'), 'hex') not like '0000%' then
    return jsonb_build_object('ok', false, 'err', 'pow');
  end if;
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

grant execute on function public.register(text, text, text, jsonb, text) to anon, authenticated;

-- Sprawdzenie (powinno zwrócić true): stara wersja usunięta, nowa jest
select not exists (select 1 from pg_proc where proname = 'register' and pronargs = 4)
   and exists (select 1 from pg_proc where proname = 'register' and pronargs = 5) as pow_gotowe;

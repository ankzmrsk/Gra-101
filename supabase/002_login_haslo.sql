-- 101% – zmiana: zwykłe konta (login + hasło) zamiast obrazków.
-- Wklej całość w Supabase: SQL Editor → New query → Run.
-- Wymaga wcześniejszego uruchomienia schema.sql. Można uruchomić ponownie.

alter table public.players add column if not exists login text;
alter table public.players add column if not exists pass_hash text;
create unique index if not exists players_login_lower on public.players (lower(login));

-- nowe konto
create or replace function public.register(p_group text, p_login text, p_pass text, p_save jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare g text := upper(trim(coalesce(p_group, ''))); l text := trim(coalesce(p_login, '')); pid uuid;
begin
  if not exists (select 1 from public.groups where code = g) then
    return jsonb_build_object('ok', false, 'err', 'group');
  end if;
  if l !~ '^[A-Za-z0-9ĄĆĘŁŃÓŚŹŻąćęłńóśźż_.-]{3,24}$' then
    return jsonb_build_object('ok', false, 'err', 'login');
  end if;
  if p_pass is null or char_length(p_pass) < 6 or octet_length(p_pass) > 72 then
    return jsonb_build_object('ok', false, 'err', 'pass');
  end if;
  if exists (select 1 from public.players where lower(login) = lower(l) or (group_code = g and nick = l)) then
    return jsonb_build_object('ok', false, 'err', 'taken');
  end if;
  if (select count(*) from public.players where group_code = g) >= 300 then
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

-- logowanie (10 błędnych haseł = 5 minut przerwy)
create or replace function public.sign_in(p_login text, p_pass text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare r public.players%rowtype;
begin
  select * into r from public.players where lower(login) = lower(trim(coalesce(p_login, ''))) for update;
  if not found then return jsonb_build_object('ok', false, 'err', 'cred'); end if;
  if r.locked_until is not null and r.locked_until > now() then
    return jsonb_build_object('ok', false, 'err', 'locked',
      'wait', ceil(extract(epoch from (r.locked_until - now()))));
  end if;
  if p_pass is null or char_length(p_pass) < 6 or octet_length(p_pass) > 72 then
    return jsonb_build_object('ok', false, 'err', 'cred');
  end if;
  if r.pass_hash is null then
    -- hasło zresetowane przez dorosłego: to, które teraz wpisano, staje się nowym
    update public.players set pass_hash = extensions.crypt(p_pass, extensions.gen_salt('bf', 8)) where id = r.id;
  elsif r.pass_hash <> extensions.crypt(p_pass, r.pass_hash) then
    update public.players set
      fails = case when r.fails + 1 >= 10 then 0 else r.fails + 1 end,
      locked_until = case when r.fails + 1 >= 10 then now() + interval '5 minutes' else null end
    where id = r.id;
    return jsonb_build_object('ok', false, 'err', 'cred');
  end if;
  update public.players set fails = 0, locked_until = null where id = r.id;
  return jsonb_build_object('ok', true, 'id', r.id, 'nick', r.nick, 'group', r.group_code,
    'save', r.save, 'token', public._new_session(r.id));
end $$;

grant execute on function public.register(text, text, text, jsonb) to anon, authenticated;
grant execute on function public.sign_in(text, text)               to anon, authenticated;

-- stare logowanie obrazkami wyłączamy
revoke execute on function public.create_player(text, text, text, jsonb) from public, anon, authenticated;
revoke execute on function public.login(uuid, text)                      from public, anon, authenticated;
revoke execute on function public.group_players(text)                    from public, anon, authenticated;

-- konta testowe z obrazkami (bez loginu) usuwamy
delete from public.players where login is null;

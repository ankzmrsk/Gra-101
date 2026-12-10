-- 101% – baza kont i uwag.
-- Wklej całość w Supabase: SQL Editor → New query → Run.
-- Skrypt można uruchomić ponownie, niczego nie kasuje.
--
-- Zasada: gra NIE ma dostępu do tabel. Rozmawia z bazą tylko przez
-- funkcje poniżej, które pilnują, kto co może zrobić.

create extension if not exists pgcrypto with schema extensions;

-- ---------- tabele ----------
create table if not exists public.groups (
  code       text primary key,
  name       text,
  created_at timestamptz not null default now()
);

create table if not exists public.players (
  id           uuid primary key default gen_random_uuid(),
  group_code   text not null references public.groups(code) on delete cascade,
  nick         text not null,
  pic_hash     text,                         -- hasło obrazkowe (zahashowane); null = do ustawienia
  save         jsonb,
  all_time     double precision not null default 0,
  fails        int not null default 0,
  locked_until timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (group_code, nick)
);

create table if not exists public.sessions (
  token_hash text primary key,
  player_id  uuid not null references public.players(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id         bigint generated always as identity primary key,
  player_id  uuid references public.players(id) on delete set null,
  nick       text,
  text       text not null,
  meta       jsonb,
  created_at timestamptz not null default now()
);

alter table public.groups   enable row level security;
alter table public.players  enable row level security;
alter table public.sessions enable row level security;
alter table public.feedback enable row level security;
revoke all on public.groups, public.players, public.sessions, public.feedback from anon, authenticated;

-- ---------- funkcje pomocnicze (niedostępne dla gry) ----------
create or replace function public._player_from_token(p_token text) returns uuid
language sql stable security definer set search_path = public, extensions as $$
  select player_id from public.sessions
  where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex')
$$;

create or replace function public._new_session(p_player uuid) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare t text := encode(extensions.gen_random_bytes(24), 'hex');
begin
  insert into public.sessions(token_hash, player_id)
  values (encode(extensions.digest(t, 'sha256'), 'hex'), p_player);
  return t;
end $$;

revoke execute on function public._player_from_token(text) from public, anon, authenticated;
revoke execute on function public._new_session(uuid) from public, anon, authenticated;

-- ---------- funkcje dla gry ----------

-- lista graczy w grupie (same pseudonimy)
create or replace function public.group_players(p_group text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare g text := upper(trim(coalesce(p_group, '')));
begin
  if not exists (select 1 from public.groups where code = g) then
    return jsonb_build_object('ok', false, 'err', 'group');
  end if;
  return jsonb_build_object('ok', true, 'group', g, 'players', coalesce((
    select jsonb_agg(jsonb_build_object('id', id, 'nick', nick, 'pic', pic_hash is not null) order by nick)
    from public.players where group_code = g), '[]'::jsonb));
end $$;

-- nowe konto
create or replace function public.create_player(p_group text, p_nick text, p_pic text, p_save jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare g text := upper(trim(coalesce(p_group, ''))); pid uuid;
begin
  if not exists (select 1 from public.groups where code = g) then
    return jsonb_build_object('ok', false, 'err', 'group');
  end if;
  if p_nick is null or char_length(p_nick) not between 3 and 40 then
    return jsonb_build_object('ok', false, 'err', 'nick');
  end if;
  if p_pic is null or p_pic !~ '^[0-9]{1,2}(-[0-9]{1,2}){3}$' then
    return jsonb_build_object('ok', false, 'err', 'pic');
  end if;
  if exists (select 1 from public.players where group_code = g and nick = p_nick) then
    return jsonb_build_object('ok', false, 'err', 'taken');
  end if;
  if (select count(*) from public.players where group_code = g) >= 300 then
    return jsonb_build_object('ok', false, 'err', 'full');
  end if;
  if p_save is not null and octet_length(p_save::text) > 200000 then
    return jsonb_build_object('ok', false, 'err', 'size');
  end if;
  insert into public.players(group_code, nick, pic_hash, save, all_time)
  values (g, p_nick, extensions.crypt(p_pic, extensions.gen_salt('bf', 8)), p_save,
          coalesce((p_save->>'allTime')::double precision, 0))
  returning id into pid;
  return jsonb_build_object('ok', true, 'id', pid, 'nick', p_nick, 'group', g, 'token', public._new_session(pid));
end $$;

-- logowanie obrazkami (5 błędnych prób = 5 minut przerwy)
create or replace function public.login(p_id uuid, p_pic text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare r public.players%rowtype;
begin
  select * into r from public.players where id = p_id for update;
  if not found then return jsonb_build_object('ok', false, 'err', 'nf'); end if;
  if r.locked_until is not null and r.locked_until > now() then
    return jsonb_build_object('ok', false, 'err', 'locked',
      'wait', ceil(extract(epoch from (r.locked_until - now()))));
  end if;
  if p_pic is null or p_pic !~ '^[0-9]{1,2}(-[0-9]{1,2}){3}$' then
    return jsonb_build_object('ok', false, 'err', 'pic');
  end if;
  if r.pic_hash is null then
    -- obrazki zresetowane przez dorosłego: ustawiamy nowe
    update public.players set pic_hash = extensions.crypt(p_pic, extensions.gen_salt('bf', 8)) where id = p_id;
  elsif r.pic_hash <> extensions.crypt(p_pic, r.pic_hash) then
    update public.players set
      fails = case when r.fails + 1 >= 5 then 0 else r.fails + 1 end,
      locked_until = case when r.fails + 1 >= 5 then now() + interval '5 minutes' else null end
    where id = p_id;
    return jsonb_build_object('ok', false, 'err', 'pic', 'left', greatest(0, 4 - r.fails));
  end if;
  update public.players set fails = 0, locked_until = null where id = p_id;
  return jsonb_build_object('ok', true, 'id', r.id, 'nick', r.nick, 'group', r.group_code,
    'save', r.save, 'token', public._new_session(r.id));
end $$;

-- zapis postępu: nigdy nie nadpisuje lepszego zapisu (z innego urządzenia)
create or replace function public.save_game(p_token text, p_save jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare pid uuid := public._player_from_token(p_token);
        a double precision := coalesce((p_save->>'allTime')::double precision, 0);
        s jsonb;
begin
  if pid is null then return jsonb_build_object('ok', false, 'err', 'auth'); end if;
  if p_save is null or octet_length(p_save::text) > 200000 then
    return jsonb_build_object('ok', false, 'err', 'size');
  end if;
  update public.players set save = p_save, all_time = a, updated_at = now()
  where id = pid and all_time <= a;
  if found then return jsonb_build_object('ok', true, 'stored', true); end if;
  select save into s from public.players where id = pid;
  return jsonb_build_object('ok', true, 'stored', false, 'save', s);
end $$;

create or replace function public.load_game(p_token text) returns jsonb
language plpgsql stable security definer set search_path = public, extensions as $$
declare pid uuid := public._player_from_token(p_token); r public.players%rowtype;
begin
  if pid is null then return jsonb_build_object('ok', false, 'err', 'auth'); end if;
  select * into r from public.players where id = pid;
  return jsonb_build_object('ok', true, 'nick', r.nick, 'group', r.group_code, 'save', r.save);
end $$;

create or replace function public.logout(p_token text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  delete from public.sessions where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex');
  return jsonb_build_object('ok', true);
end $$;

-- uwagi „co nie gra?” i zgłoszenia błędnych zadań
create or replace function public.send_feedback(p_token text, p_text text, p_meta jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare pid uuid := public._player_from_token(p_token); n text;
begin
  if p_text is null or char_length(trim(p_text)) = 0 or char_length(p_text) > 1000 then
    return jsonb_build_object('ok', false, 'err', 'text');
  end if;
  if (select count(*) from public.feedback
      where created_at > now() - interval '1 hour'
        and (player_id = pid or (pid is null and player_id is null))) >= 40 then
    return jsonb_build_object('ok', false, 'err', 'limit');
  end if;
  if pid is not null then select nick into n from public.players where id = pid; end if;
  insert into public.feedback(player_id, nick, text, meta) values (pid, n, trim(p_text), p_meta);
  return jsonb_build_object('ok', true);
end $$;

grant execute on function public.group_players(text)                    to anon, authenticated;
grant execute on function public.create_player(text, text, text, jsonb) to anon, authenticated;
grant execute on function public.login(uuid, text)                      to anon, authenticated;
grant execute on function public.save_game(text, jsonb)                 to anon, authenticated;
grant execute on function public.load_game(text)                        to anon, authenticated;
grant execute on function public.logout(text)                           to anon, authenticated;
grant execute on function public.send_feedback(text, text, jsonb)       to anon, authenticated;

-- ---------- pierwsza grupa testowa ----------
-- Zmień kod na własny, jeśli chcesz. Wielkość liter nie ma znaczenia.
insert into public.groups(code, name) values ('LIS-4827', 'Testerzy') on conflict do nothing;

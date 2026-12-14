-- 101% – zmiana: czytanie uwag od dzieci z telefonu (strona uwagi.html).
-- Wklej całość w Supabase: SQL Editor → New query → Run. Można uruchomić ponownie.
--
-- Strona uwagi.html pyta o hasło dorosłego. Baza trzyma tylko jego hash (bcrypt).
-- 5 złych haseł = 15 minut blokady. Hasło ustawiasz OSOBNYM zapytaniem (na dole),
-- nie wpisuj go do żadnego czatu.

create table if not exists public.admin_key (
  id           int primary key default 1 check (id = 1),
  hash         text not null,
  fails        int not null default 0,
  locked_until timestamptz
);
alter table public.admin_key enable row level security;
revoke all on public.admin_key from anon, authenticated;

-- ustawienie / zmiana hasła (tylko z SQL Editora, strona tego nie umie)
create or replace function public.set_admin_key(p_key text) returns text
language plpgsql security definer set search_path = public, extensions as $$
begin
  if p_key is null or char_length(p_key) < 10 then return 'Hasło musi mieć co najmniej 10 znaków.'; end if;
  insert into public.admin_key(id, hash) values (1, extensions.crypt(p_key, extensions.gen_salt('bf', 10)))
  on conflict (id) do update set hash = excluded.hash, fails = 0, locked_until = null;
  return 'Hasło ustawione.';
end $$;
revoke execute on function public.set_admin_key(text) from public, anon, authenticated;

-- lista uwag dla strony uwagi.html (bez werdyktów ze sprawdzarki)
create or replace function public.admin_feedback(p_key text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare k public.admin_key;
begin
  select * into k from public.admin_key where id = 1 for update;
  if not found then return jsonb_build_object('ok', false, 'err', 'nokey'); end if;
  if k.locked_until is not null and k.locked_until > now() then
    return jsonb_build_object('ok', false, 'err', 'locked', 'wait', ceil(extract(epoch from k.locked_until - now())));
  end if;
  if p_key is null or extensions.crypt(p_key, k.hash) <> k.hash then
    update public.admin_key
      set locked_until = case when fails + 1 >= 5 then now() + interval '15 minutes' else null end,
          fails = case when fails + 1 >= 5 then 0 else fails + 1 end
    where id = 1;
    return jsonb_build_object('ok', false, 'err', 'auth');
  end if;
  update public.admin_key set fails = 0, locked_until = null where id = 1;
  return jsonb_build_object('ok', true, 'items', coalesce((
    select jsonb_agg(jsonb_build_object('at', f.created_at, 'nick', f.nick, 'text', f.text, 'meta', f.meta) order by f.created_at desc)
    from (select * from public.feedback
          where coalesce(meta->>'review', '') <> 'true'
          order by created_at desc limit 300) f), '[]'::jsonb));
end $$;
grant execute on function public.admin_feedback(text) to anon, authenticated;

-- Sprawdzenie (powinno zwrócić true):
select exists (select 1 from pg_proc where proname = 'admin_feedback') as uwagi_gotowe;

-- POTEM, osobno: ustaw hasło (min. 10 znaków; wymyśl własne, zapisz w menedżerze haseł):
-- select public.set_admin_key('tu-wpisz-swoje-haslo');

-- Litteraria: NÍVEL ESTIMADO POR IDIOMA PARA OS AMIGOS (v1.108). Rode DEPOIS de jardim.sql. Pode rodar mais de uma vez.
-- O que faz: quem quiser (opção DESLIGADA por padrão) mostra aos amigos aceitos a estimativa de nível de cada idioma, por exemplo {"it":"A1"}.
-- Só o nível, nunca as palavras nem os erros. Desligar apaga do servidor. O antigo nível por pontos («Nív. 27») sai: o que estava guardado é apagado.
-- Se um dia rodar jardim.sql de novo, rode este arquivo logo depois (os dois definem friends_me e friends_list).

alter table public.friend_profiles add column if not exists share_cefr boolean not null default false;
alter table public.friend_profiles add column if not exists cefr jsonb;
update public.friend_profiles set level = null where level is not null;

create or replace function public.friends_share4(p_cefr boolean) returns void language sql security definer set search_path = '' as $$
  update public.friend_profiles set share_cefr = coalesce(p_cefr, false), cefr = case when coalesce(p_cefr, false) then cefr end
  where user_id = (select auth.uid());
$$;

-- o app envia {"idioma":"faixa"}; só fica o que tem idioma e faixa válidos, e só se a pessoa deixou marcado
create or replace function public.friends_cefr(p_cefr jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare clean jsonb;
begin
  if jsonb_typeof(p_cefr) is distinct from 'object' then return; end if;
  select jsonb_object_agg(key, value) into clean from jsonb_each_text(p_cefr)
    where key in ('fr', 'it', 'en', 'de') and value in ('<A1', 'A1', 'A1/A2', 'A2', 'A2/B1', 'B1', 'B1/B2', 'B2');
  update public.friend_profiles set cefr = case when share_cefr then clean end where user_id = (select auth.uid());
end $$;

-- minha ficha (todas as escolhas)
create or replace function public.friends_me() returns jsonb language sql security definer set search_path = '' as $$
  select coalesce((select jsonb_build_object('code', code, 'nick', nick, 'share_streak', share_streak, 'share_words', share_words,
                          'poke_ok', poke_ok, 'share_profile', share_profile, 'share_langs', share_langs,
                          'share_garden', share_garden, 'cheeky', cheeky, 'share_cefr', share_cefr)
                   from public.friend_profiles where user_id = (select auth.uid())), 'null'::jsonb);
$$;

-- lista de amigos: ganha 'cefr' (só se o amigo deixou) e perde 'level' (o nível por pontos não existe mais)
create or replace function public.friends_list() returns jsonb language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); sw date := date_trunc('week', now() at time zone 'America/Sao_Paulo')::date; d date := (now() at time zone 'America/Sao_Paulo')::date;
begin
  return jsonb_build_object(
    'friends', coalesce((select jsonb_agg(jsonb_build_object('uid', p.user_id, 'nick', p.nick,
        'streak', case when p.share_streak then p.streak end, 'words', case when p.share_words then p.words end,
        'week', case when p.share_words then p.week end, 'at', p.stats_at,
        'avatar', case when p.share_profile then p.avatar end, 'motto', case when p.share_profile then p.motto end,
        'langs', case when p.share_langs then p.langs end,
        'garden', case when p.share_garden then p.garden end, 'sg', p.share_garden, 'cefr', case when p.share_cefr then p.cefr end,
        'wby', exists (select 1 from public.waterings w where w.sender = me and w.receiver = p.user_id and w.day = d),
        'wme', exists (select 1 from public.waterings w where w.sender = p.user_id and w.receiver = me and w.day = d),
        'ch', (select case when c.status = 'on' then jsonb_build_object('st', 'on',
                  'mine', public.ch_cur(mp.ch_week, mp.ch_pages, sw), 'theirs', public.ch_cur(p.ch_week, p.ch_pages, sw),
                  'mine_prev', public.ch_prev(mp.ch_week, mp.ch_pages, mp.ch_prev_week, mp.ch_prev_pages, sw),
                  'theirs_prev', public.ch_prev(p.ch_week, p.ch_pages, p.ch_prev_week, p.ch_prev_pages, sw))
                else jsonb_build_object('st', case when c.a = me then 'sent' else 'recv' end) end
               from public.friend_challenges c, public.friend_profiles mp
               where mp.user_id = me and ((c.a = me and c.b = p.user_id) or (c.b = me and c.a = p.user_id)))) order by p.nick)
      from public.friendships f join public.friend_profiles p on p.user_id = case when f.a = me then f.b else f.a end
      where (f.a = me or f.b = me) and f.status = 'ok'
        and not exists (select 1 from public.friend_blocks k where (k.blocker = me and k.blocked = p.user_id) or (k.blocker = p.user_id and k.blocked = me))), '[]'::jsonb),
    'incoming', coalesce((select jsonb_agg(jsonb_build_object('uid', p.user_id, 'nick', p.nick) order by f.created_at)
      from public.friendships f join public.friend_profiles p on p.user_id = f.a
      where f.b = me and f.status = 'pending'
        and not exists (select 1 from public.friend_blocks k where (k.blocker = me and k.blocked = p.user_id) or (k.blocker = p.user_id and k.blocked = me))), '[]'::jsonb),
    'outgoing', coalesce((select jsonb_agg(jsonb_build_object('uid', p.user_id, 'nick', p.nick) order by f.created_at)
      from public.friendships f join public.friend_profiles p on p.user_id = f.b
      where f.a = me and f.status = 'pending'), '[]'::jsonb),
    'blocked', coalesce((select jsonb_agg(jsonb_build_object('uid', k.blocked, 'nick', coalesce(p.nick, 'pessoa')) order by k.at)
      from public.friend_blocks k left join public.friend_profiles p on p.user_id = k.blocked where k.blocker = me), '[]'::jsonb));
end $$;

revoke all on function public.friends_share4(boolean), public.friends_cefr(jsonb), public.friends_me(), public.friends_list() from public, anon;
grant execute on function public.friends_share4(boolean), public.friends_cefr(jsonb), public.friends_me(), public.friends_list() to authenticated;

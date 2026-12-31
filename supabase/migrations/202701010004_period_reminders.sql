create extension if not exists pg_cron;
create extension if not exists pg_net;
create table angeda_service.period_sends(
 device uuid not null, starts bigint not null, ticket uuid not null,
 attempted timestamptz not null default now(), claimed boolean not null default false,
 status int, primary key(device,starts)
);
alter table angeda_service.period_sends enable row level security;
revoke all on angeda_service.period_sends from public,anon,authenticated;

-- Only current, non-sample classes and uniquely linked active teachers qualify.
create function angeda_service.period_due(at_time timestamptz)
returns table(device uuid, starts bigint)
language sql stable set search_path='' as $$
 with clock as (select date_trunc('minute',at_time at time zone 'Africa/Kampala') as local_now),
 settings as (select body from angeda_private.records where kind='settings' and not is_sample limit 1),
 slots as (select local_now+make_interval(mins=>n) as begins,
    (select body from settings) as config from clock cross join generate_series(13,15) n)
 select distinct d.id,(extract(epoch from (s.begins at time zone 'Africa/Kampala'))*1000)::bigint
 from slots s join angeda_private.records t on t.kind='timetable' and not t.is_sample
   and t.body->>'start'=to_char(s.begins,'HH24:MI')
   and t.body->>'year'=coalesce(s.config->>'year',to_char(s.begins,'YYYY'))
   and t.body->>'year'=to_char(s.begins,'YYYY')
   and t.body->>'term'=coalesce(s.config->>'term','Term '||ceil(extract(month from s.begins)/4)::int)
   and case when coalesce(t.body->>'date','')<>'' then t.body->>'date'=to_char(s.begins,'YYYY-MM-DD')
     else t.body->>'day'=(array['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'])[extract(isodow from s.begins)::int] end
 join angeda_private.records c on c.kind='classes' and c.item_id=t.body->>'classId' and not c.is_sample
 join angeda_private.records tr on tr.kind='teachers' and not tr.is_sample and tr.item_id=t.body->>'teacherId'
   and tr.body->>'status'='Active' and tr.body->>'role'='Teacher'
 join auth.users u on lower(u.email)=lower(btrim(tr.body->>'email')) and u.deleted_at is null
   and u.email_confirmed_at is not null and (u.banned_until is null or u.banned_until<=at_time)
 join angeda_private.members m on m.user_id=u.id and m.enabled and m.school_role='teacher'
 join angeda_service.devices d on d.owner_id=m.user_id
 where not exists(select from angeda_private.records other where other.kind='teachers' and not other.is_sample
   and other.item_id<>tr.item_id and other.body->>'status'='Active' and other.body->>'role'='Teacher'
   and lower(btrim(other.body->>'email'))=lower(u.email))
$$;
revoke all on function angeda_service.period_due(timestamptz) from public,anon,authenticated;

create function angeda_service.run_period_alerts() returns void language plpgsql security definer set search_path='' as $$
declare token uuid:=gen_random_uuid();
begin
 delete from angeda_service.period_sends where attempted<now()-interval '2 days';
 insert into angeda_service.period_sends as p(device,starts,ticket)
 select d.device,d.starts,token from angeda_service.period_due(now()) d
 on conflict(device,starts) do update set ticket=excluded.ticket,attempted=now(),claimed=false,status=null
 where (not p.claimed or p.status in (429,500,502,503,504)) and p.attempted<now()-interval '50 seconds';
 if found then
   perform net.http_post(url:='https://pzbqyhcmmilirwbqufry.supabase.co/functions/v1/angeda-periods',
     headers:=jsonb_build_object('Content-Type','application/json','x-period-ticket',token),body:='{}'::jsonb,timeout_milliseconds:=20000);
 end if;
end $$;
revoke all on function angeda_service.run_period_alerts() from public,anon,authenticated;

create function public.angeda_period_jobs(ticket uuid,results jsonb default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare batch jsonb; pair jsonb;
begin
 if results is not null then
   update angeda_service.period_sends s set status=r.status
    from jsonb_to_recordset(results) r(device uuid,starts bigint,status int)
    where s.ticket=$1 and s.device=r.device and s.starts=r.starts and s.claimed and s.status is null;
   return 'true'::jsonb;
 end if;
 with picked as (
   update angeda_service.period_sends s set claimed=true
   from angeda_service.devices d join angeda_service.period_due(now()) due on due.device=d.id
   where s.ticket=$1 and not s.claimed and s.attempted>now()-interval '50 seconds'
     and s.device=d.id and s.starts=due.starts
   returning s.device,s.starts,d.subscription
 ) select jsonb_agg(to_jsonb(picked)) into batch from picked;
 if batch is null then return '{}'::jsonb; end if;
 select jsonb_build_object('publicKey',v.public_key,'privateKey',sec.decrypted_secret) into strict pair
   from angeda_service.vapid v join vault.decrypted_secrets sec on sec.id=v.vault_id;
 return jsonb_build_object('pair',pair,'jobs',batch);
end $$;
revoke all on function public.angeda_period_jobs(uuid,jsonb) from public,anon,authenticated;
grant execute on function public.angeda_period_jobs(uuid,jsonb) to service_role;
select cron.schedule('angeda-period-reminders','* * * * *','select angeda_service.run_period_alerts()');

-- Send only personal periods during foreground refreshes.
do $migration$
declare src text:=pg_get_functiondef('angeda_private.workspace(text,jsonb)'::regprocedure);
 anchor text:=$a$  if p_action='bells-read' and m.school_role='teacher' and not sample_user_ then$a$;
begin
 if strpos(src,anchor)=0 then raise exception 'Review timetable reader';end if;
 execute replace(src,anchor,anchor||$personal$
    if p_changes->0->>'personal'='true' then
      select case when count(*)=1 then min(tr.item_id) end into id_
      from angeda_private.records tr where tr.kind='teachers' and not tr.is_sample
       and tr.body->>'status'='Active' and tr.body->>'role'='Teacher'
       and lower(btrim(tr.body->>'email'))=lower(email_);
      return jsonb_build_object('mine',id_,'classes','[]'::jsonb,'week',(
        select coalesce(jsonb_agg(angeda_private.project_row('parent','timetable',tt.body)
          ||jsonb_build_object('group',cl.body->>'name')),'[]'::jsonb)
        from angeda_private.records tt join angeda_private.records cl on cl.kind='classes'
         and cl.item_id=tt.body->>'classId' and not cl.is_sample
        where tt.kind='timetable' and not tt.is_sample and tt.body->>'teacherId'=id_
        and (tt.body->>'year')||'/'||(tt.body->>'term')=p_changes->0->>'term'));
    end if;
$personal$);
end $migration$;

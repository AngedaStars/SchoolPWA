-- Same unique staff email and class teacher link as report cards.
create or replace function angeda_private.register_classes(m angeda_private.members)
returns text[] language sql stable set search_path='' as $$
 select coalesce(array_agg(c.item_id order by c.item_id),'{}'::text[])
 from angeda_private.records c
 where m.enabled and m.school_role='teacher' and c.kind='classes' and not c.is_sample
 and c.item_id=any(m.class_ids) and c.body->>'teacherId'=(
   select case when count(*)=1 and bool_and(coalesce(tr.body->>'status'='Active'
      and tr.body->>'role' in ('Teacher','Head Teacher','Deputy Head Teacher'),false))
     then min(tr.item_id) end
   from auth.users u join angeda_private.records tr
     on tr.kind='teachers' and not tr.is_sample and lower(btrim(tr.body->>'email'))=lower(u.email)
   where u.id=m.user_id and nullif(btrim(u.email),'') is not null)
$$;
revoke all on function angeda_private.register_classes(angeda_private.members) from public,anon,authenticated;

do $migration$
declare src text; anchor text;
begin
 src:=pg_get_functiondef('angeda_private.workspace(text,jsonb)'::regprocedure);
 anchor:='  writes_ := angeda_private.scope_for(m.school_role,true);';
 if strpos(src,anchor)=0 or strpos(src,'  writes_ text[];')=0
    or strpos(src,'    b := angeda_private.validate_row(m,k,prior,b,del);')=0
    or strpos(src,'''classIds'',m.class_ids')=0 then raise exception 'Review workspace changes'; end if;
 src:=replace(src,'  writes_ text[];','  writes_ text[]; register_ids_ text[] := array[]::text[];');
 src:=replace(src,anchor,anchor || $insert$
  if m.school_role='teacher' and not sample_user_ then
    register_ids_:=angeda_private.register_classes(m);
  end if;
  if m.school_role is distinct from 'admin' and cardinality(register_ids_)=0 then
    writes_:=array_remove(writes_,'attendance');
  end if;
  if p_action='open-checkin' and p_changes->0->>'kind'='attendance'
    and m.school_role is distinct from 'admin' and
    ((p_changes->0->>'classId')=any(register_ids_)) is not true then
    raise sqlstate 'PT400' using message='Only the admin or assigned class teacher can open this register.';
  end if;
$insert$);
 src:=replace(src,'''classIds'',m.class_ids','''registerClassIds'',register_ids_,''classIds'',m.class_ids');
 src:=replace(src,'to_jsonb(m),email_,sample_user_,reads_,writes_,','to_jsonb(m),email_,sample_user_,reads_,writes_,register_ids_,');
 anchor:='    b := angeda_private.validate_row(m,k,prior,b,del);';
 src:=replace(src,anchor,$check$
    if k='attendance' and m.school_role is distinct from 'admin' and
       (m.school_role is distinct from 'teacher' or sample_row_
        or ((b->>'classId')=any(register_ids_)) is not true
        or (prior.item_id is not null and ((prior.body->>'classId')=any(register_ids_)) is not true)) then
      raise sqlstate 'PT400' using message='Only the admin or assigned class teacher can change this register.';
    end if;
$check$ || anchor);
 execute src;
 -- A code stops working immediately when its issuer loses the class.
 src:=pg_get_functiondef('angeda_service.key_action(text,jsonb)'::regprocedure);
 anchor:='and (a.school_role<>''teacher'' or w.class_id=any(a.class_ids)) for share of w;';
 if strpos(src,anchor)=0 then raise exception 'Review check-in issuer rules'; end if;
 execute replace(src,anchor,$issuer$and (w.kind<>'attendance' or a.school_role='admin'
       or w.class_id=any(angeda_private.register_classes(a)))
     $issuer$ || anchor);
end
$migration$;

-- Guard class edits from every client, including earlier app versions.
do $migration$
declare src text; anchor text;
begin
 src:=pg_get_functiondef('angeda_private.validate_row(angeda_private.members,text,angeda_private.records,jsonb,boolean)'::regprocedure);
 anchor:=$orig$  if k='marks' and m.school_role='teacher' and prior.item_id is not null and$orig$;
 if strpos(src,anchor)=0 then raise exception 'Review class validation'; end if;
 execute replace(src,anchor,$body$
  if k='classes' and (case when del then '' else coalesce(b->>'teacherId','') end)
       is distinct from coalesce(prior.body->>'teacherId','') then
    if m.school_role is distinct from 'admin' then
      raise sqlstate 'PT400' using message='Only the administrator can change class teacher assignments.';
    end if;
    if not del and coalesce(b->>'teacherId','')<>'' and not exists(
      select from angeda_private.records tr where tr.kind='teachers'
       and tr.item_id=b->>'teacherId' and tr.body->>'status'='Active'
       and tr.body->>'role' in ('Teacher','Head Teacher','Deputy Head Teacher')
    ) then raise sqlstate 'PT400' using message='Select an active teacher.'; end if;
  end if;
$body$||anchor);
 src:=pg_get_functiondef('angeda_private.workspace(text,jsonb)'::regprocedure);
 anchor:=$orig$  writes_ := angeda_private.scope_for(m.school_role,true);$orig$;
 if strpos(src,anchor)=0 then raise exception 'Review workspace permissions'; end if;
 execute replace(src,anchor,anchor||$body$
  if p_action='class-teacher-access' then
    if m.school_role is distinct from 'admin' or sample_user_ then
      raise sqlstate 'PT400' using message='Only the administrator can review class assignments.';
    end if;
    return (select coalesce(jsonb_agg(jsonb_build_object('id',tr.item_id,'classes',tm.class_ids)),'[]'::jsonb)
      from angeda_private.records tr
      join auth.users au on lower(au.email)=lower(btrim(tr.body->>'email')) and au.deleted_at is null
      join angeda_private.members tm on tm.user_id=au.id and tm.enabled and tm.school_role='teacher'
      where tr.kind='teachers' and not tr.is_sample and tr.body->>'status'='Active'
       and not exists(select from angeda_private.records dup where dup.kind='teachers' and not dup.is_sample
         and dup.item_id<>tr.item_id and lower(btrim(dup.body->>'email'))=lower(au.email)));
  end if;
$body$);
end
$migration$;

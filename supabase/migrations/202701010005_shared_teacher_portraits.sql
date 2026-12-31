-- Share only portraits published by a verified teacher. Existing office-only
-- photos remain restricted until the teacher explicitly replaces them.
create or replace function angeda_private.teacher_portraits(m angeda_private.members, req jsonb)
returns jsonb language plpgsql stable set search_path='' as $$
declare result jsonb;
begin
 if jsonb_typeof(req) is distinct from 'object' or length(req::text)>12000
   or (select count(*) from jsonb_object_keys(req))>24 then
   raise sqlstate 'PT400' using message='Check the portrait request.';
 end if;
 if ('teachers'=any(angeda_private.scope_for(m.school_role,false))) is not true then return '{}'::jsonb;end if;
 with allowed as (
   select t.item_id id,t.body->>'photo' photo
   from angeda_private.records t join jsonb_object_keys(req) ids(key) on key=t.item_id
   where t.kind='teachers' and not t.is_sample and angeda_private.visible_row(m,'teachers',t.body)
    and (m.school_role in ('admin','director','head','deputy') or
       (t.body->>'sharedPortrait'='true' and t.body->>'status'='Active' and t.body->>'role'='Teacher'))
    and coalesce(t.body->>'photo','')<>''
 ), changes as (
   select e.key id,a.photo,md5(a.photo) tag
   from jsonb_each_text(req) e left join allowed a on a.id=e.key
   where coalesce(md5(a.photo),'') is distinct from e.value
 )
 select coalesce(jsonb_object_agg(id,case when photo is null then 'null'::jsonb
    else jsonb_build_array(tag,photo) end),'{}'::jsonb) into result from changes;
 return result;
end $$;
revoke all on function angeda_private.teacher_portraits(angeda_private.members,jsonb) from public,anon,authenticated;

do $migration$
declare src text:=pg_get_functiondef('angeda_private.workspace(text,jsonb)'::regprocedure);
 anchor text:=$a$  writes_ := angeda_private.scope_for(m.school_role,true);$a$;
begin
 if strpos(src,anchor)=0 or strpos(src,$a$    b := b - '_sample' - '_hasPhoto';$a$)=0
   or strpos(src,$a$k,id_,prior.body,case when del then null else b end$a$)=0 then raise exception 'Review workspace changes';end if;
 src:=replace(src,anchor,anchor||$card$
  if p_action='teacher-portraits' then
    if sample_user_ then return '{}'::jsonb; end if;
    return angeda_private.teacher_portraits(m,p_changes->0);
  end if;
  if m.school_role='teacher' and not sample_user_ and p_action in ('card-read','card-save') then
    if p_action='card-save' then perform pg_advisory_xact_lock(72881321,592);end if;
    select case when count(*)=1 and bool_and(coalesce(tr.body->>'role'='Teacher' and tr.body->>'status'='Active',false))
      then min(tr.item_id) end into id_
    from angeda_private.records tr where tr.kind='teachers' and not tr.is_sample
      and lower(btrim(tr.body->>'email'))=lower(email_) and nullif(btrim(email_),'') is not null;
    if id_ is not null then
      select * into strict prior from angeda_private.records tr where tr.kind='teachers' and tr.item_id=id_;
      if p_action='card-read' then
        return (angeda_private.school_tools('card-read','{}'::jsonb,uid_,m.school_role,false)-'photo')
          ||jsonb_build_object('teacherId',id_,'portraitRev',prior.revision);
      end if;
      req_:=p_changes->0;
      if req_->>'teacherId' is distinct from id_ then
        raise sqlstate 'PT409' using message='Your staff link changed. Reopen My account.';
      end if;
      out_:=angeda_private.school_tools('card-save',req_||jsonb_build_object('photo',''),uid_,m.school_role,false);
      if req_?'photo' then
        if req_->>'portraitRev' is distinct from prior.revision::text then
          raise sqlstate 'PT409' using message='Your staff record changed. Reopen My account.';
        end if;
        if jsonb_typeof(req_->'photo') is distinct from 'string' or length(req_->>'photo')>16407
          or (req_->>'photo'<>'' and (req_->>'photo'!~'^data:image/jpeg;base64,/9j/[A-Za-z0-9+/]+=*$'
           or octet_length(decode(substr(req_->>'photo',24),'base64'))>12288)) then
          raise sqlstate 'PT400' using message='Choose a compressed JPEG portrait of up to 12 KB.';
        end if;
        b:=prior.body-'photo'-'sharedPortrait';
        if req_->>'photo'<>'' then
          b:=b||jsonb_build_object('photo',req_->>'photo','sharedPortrait',true);
        end if;
        if b is distinct from prior.body then
          insert into angeda_private.history(actor,actor_name,action,kind,item_id,old_value,new_value)
          values(uid_,m.display_name,'Updated','teachers',id_,prior.body-'photo',b-'photo') returning seq into revnext_;
          update angeda_private.records set body=b,revision=revnext_,updated_by=uid_,updated_at=clock_timestamp()
          where kind='teachers' and item_id=id_ and revision=prior.revision;
          if not found then raise sqlstate 'PT409' using message='Refresh your staff record.';end if;
        end if;
      end if;
      return jsonb_build_object('rev',out_,'tag',case when coalesce(req_->>'photo','')<>'' then md5(req_->>'photo') else '' end);
    elsif p_action='card-save' and p_changes->0->>'teacherId' is not null then
      raise sqlstate 'PT409' using message='Your staff link changed. Reopen My account.';
    end if;
  end if;
$card$);
 src:=replace(src,$a$    b := b - '_sample' - '_hasPhoto';$a$,$body$
    b := b - '_sample' - '_hasPhoto';
    if k='teachers' and not del then
      b:=b-'sharedPortrait';
      if prior.body->>'sharedPortrait'='true' and (not b?'photo' or b->>'photo'=prior.body->>'photo')
        and lower(btrim(b->>'email'))=lower(btrim(prior.body->>'email')) and b->>'role'='Teacher' then
        b:=b||jsonb_build_object('sharedPortrait',true);
      end if;
    end if;
$body$);
 src:=replace(src,$a$k,id_,prior.body,case when del then null else b end$a$,
    $a$k,id_,case when k='teachers' then prior.body-'photo' else prior.body end,
       case when del then null when k='teachers' then b-'photo' else b end$a$);
 execute src;
end $migration$;

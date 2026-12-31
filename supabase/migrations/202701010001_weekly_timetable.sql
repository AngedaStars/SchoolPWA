-- Preserve current role permissions for every other module.
do $migration$
declare
  src text;
  anchor text := $anchor$  writes_ := angeda_private.scope_for(m.school_role,true);$anchor$;
begin
  src:=pg_get_functiondef('angeda_private.scope_for(text,boolean)'::regprocedure);
  if strpos(src,'when ''admin'',''director'' then return all_;')=0 or strpos(src,'if writing then return edit_;')=0 then
    raise exception 'Review scope changes first';
  end if;
  execute replace(replace(src,'when ''admin'',''director'' then return all_;',
    'when ''admin'' then return all_; when ''director'' then return array_remove(all_,''timetable'');'),
    'if writing then return edit_;','if writing then return array_remove(edit_,''timetable'');');

  src:=pg_get_functiondef('angeda_private.workspace(text,jsonb)'::regprocedure);
  if strpos(src,anchor)=0 then raise exception 'Review workspace changes first'; end if;
  -- Limit the general schedule to lesson details and class labels.
  -- Never expand the regular register or expose staff contact details.
  execute replace(src,anchor,anchor || $new$
  if p_action='bells-read' and m.school_role='teacher' and not sample_user_ then
    return angeda_private.school_tools(p_action,p_changes->0,uid_,m.school_role,false)
      || jsonb_build_object(
       'mine',(select case when count(*)=1 then min(tr.item_id) end
         from angeda_private.records tr where tr.kind='teachers' and not tr.is_sample
         and tr.body->>'status'='Active' and tr.body->>'role'='Teacher'
         and lower(btrim(tr.body->>'email'))=lower(email_)),
       'classes',(select coalesce(jsonb_agg(jsonb_build_object('id',cl.item_id,'name',cl.body->>'name',
           'levelName',cl.body->>'levelName','subjects',cl.body->>'subjects') order by cl.body->>'name'),'[]'::jsonb)
         from angeda_private.records cl where cl.kind='classes' and not cl.is_sample),
       'week',(select coalesce(jsonb_agg(angeda_private.project_row('parent','timetable',tt.body)),'[]'::jsonb)
         from angeda_private.records tt where tt.kind='timetable' and not tt.is_sample
         and (tt.body->>'year')||'/'||(tt.body->>'term')=p_changes->0->>'term'));
  end if;
$new$);
end
$migration$;

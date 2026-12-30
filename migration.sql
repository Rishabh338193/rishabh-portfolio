begin;
create table admin_users(id uuid primary key references auth.users on delete cascade);
alter table admin_users enable row level security;
grant select on admin_users to authenticated;
create policy own on admin_users for select to authenticated using(id=auth.uid());
do $$
declare t text;
begin
foreach t in array array['profiles','skills','projects','publications','certifications','achievements','leadership','intellectual_property','site_settings'] loop
execute format('create table %I(id uuid primary key default gen_random_uuid(), payload jsonb not null, published boolean default false, position integer default 0)',t);
execute format('alter table %I enable row level security',t);
execute format('grant select on %I to anon, authenticated',t);
execute format('grant insert,update,delete on %I to authenticated',t);
execute format('create policy visible on %I for select using(published)',t);
execute format('create policy editor on %I for all to authenticated using(exists(select from admin_users where id=auth.uid()))',t);
end loop;
end $$;
create unique index project_slug on projects((payload->>'slug'));
create table contact_messages(id uuid primary key default gen_random_uuid(), fields jsonb not null,sender_hash text,created_at timestamptz default now());
alter table contact_messages enable row level security;
grant select,delete on contact_messages to authenticated;
grant all on contact_messages to service_role;
create policy inbox on contact_messages for all to authenticated using(exists(select from admin_users where id=auth.uid()));
create function submit_message(fields jsonb,sender text) returns void language plpgsql as $$
begin
perform pg_advisory_xact_lock(hashtext(sender));
if (select count(*) from contact_messages where sender_hash=sender and created_at>now()-interval '10 minutes')>=3 then raise exception 'Rate limit'; end if;
insert into contact_messages(fields,sender_hash) values($1,$2);
end $$;
revoke execute on function submit_message(jsonb,text) from public,anon,authenticated;
grant execute on function submit_message(jsonb,text) to service_role;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('files','files',false,10485760,array['image/jpeg','image/png','application/pdf']);
create policy portfolio_upload on storage.objects for insert to authenticated with check(bucket_id='files' and exists(select from public.admin_users where id=auth.uid()));
commit;

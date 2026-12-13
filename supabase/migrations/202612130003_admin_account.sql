-- Ustawia rolę administratora dla konta o podanym adresie e-mail.
-- Uruchom migrację w SQL Editor Supabase przed rejestracją albo po niej.

create or replace function public.assign_nova_detail_admin()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if lower(coalesce(new.email, '')) = 'ostry3584@gmail.com' then
    new.raw_app_meta_data :=
      coalesce(new.raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb;
  end if;

  return new;
end;
$$;

drop trigger if exists nova_detail_admin_role_trigger on auth.users;

create trigger nova_detail_admin_role_trigger
before insert on auth.users
for each row
execute function public.assign_nova_detail_admin();

update auth.users
set raw_app_meta_data =
  coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where lower(email) = 'ostry3584@gmail.com';

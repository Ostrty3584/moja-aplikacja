-- Ten blok przypisuje rolę administratora podanemu e-mailowi.
-- Uruchom po utworzeniu lub rejestracji konta.

update auth.users
set raw_app_meta_data =
  coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where lower(email) = 'ostry3584@gmail.com';

select id, email, raw_app_meta_data
from auth.users
where lower(email) = 'ostry3584@gmail.com';

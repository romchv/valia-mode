-- RSVPs from the shared form on the website (design option A).
create table if not exists public.rsvps (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  full_name    text not null check (char_length(full_name) between 1 and 200),
  attending    boolean not null,
  other_guests text check (char_length(other_guests) <= 2000),
  dietary      text check (char_length(dietary) <= 2000),
  locale       text check (locale in ('en', 'es', 'lt'))
);

-- Row Level Security on, with no policies: the public (anon) key can neither read
-- nor write. Only the website's server, using the secret key, can insert rows.
alter table public.rsvps enable row level security;

-- Explicit grants, so this works when the project doesn't grant API access to new
-- tables automatically. Only the server's secret key (service_role) gets access;
-- select and delete are for the admin page.
revoke all on table public.rsvps from anon, authenticated;
grant select, insert, delete on table public.rsvps to service_role;

create table wishes (
  id bigint generated always as identity primary key,
  slug text not null check (char_length(slug) <= 80),
  name text not null check (char_length(trim(name)) between 1 and 60),
  message text not null check (char_length(trim(message)) between 1 and 300),
  created_at timestamptz not null default now(),
  unique (slug, name, message)
);
alter table wishes enable row level security;
create policy "baca" on wishes for select to anon using (true);
create policy "tulis" on wishes for insert to anon with check (true);

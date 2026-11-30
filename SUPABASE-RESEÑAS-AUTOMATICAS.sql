-- LeTwelve: permitir que las reseñas nuevas se publiquen automáticamente.
-- Ejecuta este archivo en Supabase > SQL Editor > New query > Run.
-- No contiene claves privadas.

grant usage on schema public to anon, authenticated;
grant select, insert on table public.reviews to anon, authenticated;

alter table public.reviews enable row level security;

drop policy if exists "Anyone can read approved reviews" on public.reviews;
drop policy if exists "Anyone can submit reviews" on public.reviews;
drop policy if exists "Los visitantes pueden leer reseñas aprobadas" on public.reviews;
drop policy if exists "Los visitantes pueden enviar reseñas pendientes" on public.reviews;
drop policy if exists "Public can read reviews" on public.reviews;
drop policy if exists "Public can submit reviews" on public.reviews;

-- Todos pueden leer las reseñas publicadas.
create policy "Public can read published reviews"
on public.reviews
for select
to anon, authenticated
using (approved = true);

-- El formulario puede insertar reseñas que se publican automáticamente.
create policy "Public can publish submitted reviews"
on public.reviews
for insert
to anon, authenticated
with check (
  approved = true
  and char_length(name) between 1 and 60
  and rating between 1 and 5
  and char_length(review) between 1 and 1000
);

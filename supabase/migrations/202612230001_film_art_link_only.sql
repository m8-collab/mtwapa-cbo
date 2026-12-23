alter table public.film_art_items
  alter column src drop not null,
  alter column cloudinary_public_id drop not null;

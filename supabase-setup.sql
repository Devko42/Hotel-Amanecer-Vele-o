-- ============================================================
-- CONFIGURACIÓN DE SUPABASE PARA HOTEL ÁGATA
-- Copia y pega todo este archivo en: Supabase -> SQL Editor -> Run
-- ============================================================

-- 1. Crear tabla de habitaciones
create table if not exists public.habitaciones (
  id text primary key,
  nombre text not null,
  precio integer not null,
  capacidad text not null,
  descripcion text not null,
  descripcion_larga text not null,
  amenidades jsonb not null default '[]'::jsonb,
  imagen text not null,
  galeria jsonb not null default '[]'::jsonb,
  orden integer not null default 1
);

-- 2. Insertar habitaciones iniciales (si no existen)
insert into public.habitaciones (id, nombre, precio, capacidad, descripcion, descripcion_larga, amenidades, imagen, galeria, orden)
values
(
  'estandar',
  'Habitación Estándar',
  120000,
  '1 - 2 Personas',
  'Cama doble, baño privado, Wi-Fi de alta velocidad, TV y ventilación natural.',
  'Pensada para viajeros de negocios o escapadas cortas en Vélez. Ofrece un ambiente tranquilo, ropa de cama de alta calidad, baño privado con agua caliente y todo lo necesario para un descanso reparador.',
  '["Cama doble","Baño privado con agua caliente","Wi-Fi de alta velocidad","Televisor Smart TV","Ventilación natural","Servicio de aseo diario"]'::jsonb,
  'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80',
  '["https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"]'::jsonb,
  1
),
(
  'superior',
  'Habitación Superior',
  165000,
  '2 Personas',
  'Cama Queen, balcón con vista a Vélez, escritorio de trabajo y desayuno incluido.',
  'Ideal para parejas o estadías prolongadas. Cuenta con un espacio más amplio, balcón privado para disfrutar el clima de Vélez, zona de trabajo cómoda y desayuno incluido cada mañana.',
  '["Cama Queen Size","Balcón privado","Desayuno incluido","Escritorio de trabajo","Baño privado con agua caliente","Wi-Fi de alta velocidad y Smart TV"]'::jsonb,
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
  '["https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80"]'::jsonb,
  2
),
(
  'familiar',
  'Suite Familiar Ágata',
  240000,
  'Hasta 4 Personas',
  'Dos camas dobles, sala de estar privada, agua caliente y desayuno típico santandereano.',
  'Nuestra habitación más amplia, diseñada para familias o grupos pequeños. Incluye dos camas dobles, sala de estar independiente, baño amplio y desayuno típico santandereano para todos los huéspedes.',
  '["Dos camas dobles","Sala de estar privada","Desayuno santandereano incluido","Baño amplio con agua caliente","Wi-Fi de alta velocidad y Smart TV","Espacio para equipaje familiar"]'::jsonb,
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
  '["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80"]'::jsonb,
  3
)
on conflict (id) do nothing;

-- 3. Seguridad (RLS): cualquiera puede leer, solo el usuario autenticado puede editar
alter table public.habitaciones enable row level security;

drop policy if exists "Lectura publica de habitaciones" on public.habitaciones;
create policy "Lectura publica de habitaciones"
  on public.habitaciones for select
  using (true);

drop policy if exists "Solo admin modifica habitaciones" on public.habitaciones;
create policy "Solo admin modifica habitaciones"
  on public.habitaciones for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- 4. Bucket de almacenamiento público para las fotos
insert into storage.buckets (id, name, public)
values ('habitaciones', 'habitaciones', true)
on conflict (id) do nothing;

drop policy if exists "Fotos publicas" on storage.objects;
create policy "Fotos publicas"
  on storage.objects for select
  using (bucket_id = 'habitaciones');

drop policy if exists "Solo admin sube fotos" on storage.objects;
create policy "Solo admin sube fotos"
  on storage.objects for insert
  with check (bucket_id = 'habitaciones' and auth.role() = 'authenticated');

drop policy if exists "Solo admin borra fotos" on storage.objects;
create policy "Solo admin borra fotos"
  on storage.objects for delete
  using (bucket_id = 'habitaciones' and auth.role() = 'authenticated');

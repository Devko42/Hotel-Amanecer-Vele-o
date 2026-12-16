# Hotel Ágata — Vélez, Santander (con Panel `/admin`)

Proyecto web en **Astro + Tailwind CSS + Supabase** con:
- Calendario interactivo de reservas con envío directo a WhatsApp (`+57 311 567 1610`).
- Páginas individuales de galería para cada habitación (`/habitaciones/estandar`, `/superior`, `/familiar`).
- Footer con enlace *Desarrollado por DCR Studios* hacia tu WhatsApp.
- Panel `/admin` con inicio de sesión para editar precios, textos y subir/borrar fotos en vivo.

## 1. Ejecutar en tu PC

```bash
npm install
npm run dev
```

## 2. Activar el panel `/admin` (Supabase gratis)

1. Crea una cuenta en **supabase.com** y crea un nuevo proyecto (plan Free).
2. Ve a **SQL Editor**, pega todo el contenido de `supabase-setup.sql` y haz clic en **Run**.
3. Ve a **Authentication → Users → Add user → Create new user** y crea el correo y contraseña con los que entrará el dueño del hotel.
4. Ve a **Project Settings → API** y copia:
   - `Project URL`
   - `anon public` key
5. Duplica `.env.example`, renómbralo a `.env` y pega esos dos valores.
6. En **Vercel** (cuando subas el proyecto), agrega esas mismas dos variables en **Settings → Environment Variables** (`PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_ANON_KEY`) y haz un redeploy.

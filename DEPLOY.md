# Guía de Despliegue a Costo Fijo $0 — Boca me desprolija

## 1. Base de Datos y Login con Google (Supabase — Plan Free $0)
1. Creá un proyecto gratuito en https://supabase.com.
2. En **SQL Editor**, pegá y ejecutá el contenido de `supabase/schema.sql`.
3. En **Authentication → Providers → Google**, activá el proveedor Google.
4. Copiá `Project URL`, `anon key` y `service_role key`.

## 2. Asistente IA (Google Gemini — Capa Gratuita $0)
1. Ingresá a https://aistudio.google.com y generá tu `GEMINI_API_KEY` gratuita.

## 3. Pagos Argentina y Exterior (Costo fijo $0)
* **Argentina (Mercado Pago):** Suscripción fija (\$18.000) conectada a `https://mpago.li/1pAwLor` (`NEXT_PUBLIC_MERCADOPAGO_SUBSCRIPTION_LINK`) y Donación libre a `https://link.mercadopago.com.ar/bocamedesprolija` (`NEXT_PUBLIC_MERCADOPAGO_LINK`). Opcional: sumá `MERCADOPAGO_ACCESS_TOKEN` para activar el webhook automático en `/api/webhooks/mercadopago`.
* **Exterior (Ko-fi + PayPal — USD):** Ya conectado por defecto a `https://ko-fi.com/bocamedesprolija` (`NEXT_PUBLIC_KOFI_LINK`).

## 4. Despliegue en Vercel (Plan Hobby $0)
1. Subí este repositorio a GitHub.
2. Importalo en https://vercel.com.
3. Cargá todas las variables de `.env.example` en **Settings → Environment Variables**.
4. Hacé clic en **Deploy** y conectá tu dominio (ej. `.com.ar` o `.com`).

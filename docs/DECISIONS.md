# MenúYA · Week 13 — DECISIONS

## 2026-11-02 — Feature 1: scaffold + landing + Deploy 1

**Decisions**
- Next.js 16.4 (App Router, TypeScript, Tailwind v4, `src/` dir) generated with `create-next-app`.
- Mobile-first layout: single column, `max-w-md`, warm green (#2f7d4f) on off-white (#fbf8f1), as in the PACKET mockup prompt.
- `.gitignore` covers `.env*`, `node_modules`, `.vercel`, `supabase/.temp`.
- UI language: `es-MX`.
- Private repo: https://github.com/Josep-builds/menuya · Vercel project `menuya` (team josepbuilds), linked to the repo.
- Production URL: https://menuya-theta.vercel.app (`menuya.vercel.app` belongs to another account). Real domain: pending.

## 2026-11-02 — Shared Supabase project (owner's rules)

Owner stays on the free plan (2 active projects max). Paused `peldano-venture`, reactivated `quien-rompe-paga`. **MenúYA does NOT get its own Supabase project: it uses `mapa-tandeo` (`icohpikxtlqhkpvmvtuv`).**

Rules for working inside `mapa-tandeo`:
1. Every new MenúYA table has the prefix `menuya_` (`menuya_profiles`, `menuya_baseline_orders`, `menuya_waste_logs`, `menuya_impulse_logs`, `menuya_events`).
2. Never modify or delete anything that already exists (mapa-tandeo tables, policies, functions, triggers, migration history).
3. Do not change Auth **Site URL**. Only **add** MenúYA URLs to Auth → Redirect URLs.
4. Google is already enabled as a provider → reuse it as-is, do not change its configuration.

What mapa-tandeo had before MenúYA (read-only check, 2026-11-02):
- Tables (`public`): `block_week_stats`, `blocks`, `devices`, `flags`, `readings` (all RLS on) + view `readings_public`. Migration history: `0001 init`, `0002 street_label`.
- No triggers on `auth.users`, no functions in `public`.
- Auth providers enabled: `google`, `email`. 1 existing Google identity.

Consequences / how we work with it:
- MenúYA migrations live in `db/migrations/` and are applied with `supabase db query --linked -f …`. They are **not** written to `supabase_migrations.schema_migrations` (that history is mapa-tandeo's). Do not run `supabase db push` from this repo.
- No trigger on `auth.users` (that would touch a shared table): the `menuya_profiles` row is created by the app in `/auth/callback` (RLS: own row only).
- Since Site URL points to mapa-tandeo, every OAuth call passes an explicit `redirectTo` to `<origin>/auth/callback`; if that URL is not in Redirect URLs, Supabase would fall back to mapa-tandeo's Site URL.
- The Google consent screen will show mapa-tandeo's OAuth app name (we can't change it without touching its config). Logged for the persona test.
- "Borrar mis datos" deletes MenúYA rows only. The `auth.users` row is shared with mapa-tandeo and can only be deleted from the dashboard on request (no service role key in the app).
- ⚠️ Cross-app risk (not changed, rule 2), re-checked read-only 2026-11-02:
  - mapa-tandeo has **no** triggers on any `auth` table, no event triggers, no triggers in `public`, and no functions that reference `auth.users`. So signing in to MenúYA creates **no** rows in mapa-tandeo tables by itself (only the shared `auth.users` / `auth.identities` / `auth.sessions` rows).
  - But a signed-in MenúYA user *could* write to mapa-tandeo on purpose with the public anon key + their session: `authenticated` has full grants, `devices` policy is `ALL` with `owner = auth.uid()` (`owner` defaults to `auth.uid()`, `blocks` is publicly readable), and once they own a device they can insert `readings`, insert `flags` and insert/update `block_week_stats` for that block. MenúYA's code never touches those tables. Owner decides whether to tighten mapa-tandeo's policies.
  - **Known risk, accepted by owner (2026-11-03): do NOT change mapa-tandeo's policies yet. Fix after Week 11 is graded.**
- Stray: the Supabase CLI's `db query --linked` initialises a temporary CLI login role on each run (Supabase-managed, not a schema change).

## 2026-11-02 — Feature 2: Google sign-in + consent + RLS

**Decisions**
- `@supabase/ssr` + `@supabase/supabase-js`, anon key only (browser and server). No service role key anywhere.
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` and in Vercel (production, preview, development). `NEXT_PUBLIC_PAY_LINK` placeholder only in `.env.local` for now.
- `cacheComponents` turned off: almost every screen depends on the session cookie.
- `src/proxy.ts` (Next 16's name for middleware) refreshes the session and sends signed-out users to `/entrar`. Real checks happen on the server: the `(app)` route group layout calls `requireConsent()`, so no app screen is reachable without sign-in **and** `consent_at`.
- `menuya_profiles`: `user_id` pk → `auth.users` (on delete cascade), `city` (2–60 chars), `grocery_band` check in `('<2500','2500-3500','>3500')`, `consent_at`, `created_at`. RLS on, select/insert/update/delete only where `auth.uid() = user_id`; no grants to `anon`.
- Consent screen asks city + monthly grocery band (zod, Spanish messages) + "Acepto" checkbox → stores `consent_at`.
- Privacy notice: plain Spanish, cites the 2025 LFPDPPP, no mention of INAI; says what is stored, why, that ELCSA answers never leave the phone, and how to delete data (Perfil → Borrar mis datos). ARCO requests / consent withdrawal: josepferre.g@icloud.com.
- `signed_in` / `consent_given` events will be written once `menuya_events` exists (Feature 5).

## 2026-11-02 — Deploy fix + Session Close

**What happened today**
- Feature 1 done (scaffold, landing, private repo, Deploy 1). Feature 2 done in code (Google sign-in, consent, `menuya_profiles` with RLS) and live.
- Vercel blocked the Feature 2 deploys twice: "couldn't find a Git account for the commit author" (`dulcefg@hotmail.com` is not linked to GitHub Josep-builds). Fix (owner chose option B): rewrote the author of every commit to `Josep-builds <315989793+Josep-builds@users.noreply.github.com>`, set that as this repo's local git identity, `git push --force-with-lease`. The next deploy came out Ready.
- No domain yet → continue with https://menuya-theta.vercel.app as the URL of record.
- Privacy notice ARCO contact: josepferre.g@icloud.com.

**Pending**
- Owner: add to mapa-tandeo → Authentication → URL Configuration → **Redirect URLs** (do not touch Site URL): `https://menuya-theta.vercel.app/**`, `https://menuya-*-josepbuilds.vercel.app/**`, `http://localhost:3000/**`. Until then Google sign-in lands on mapa-tandeo's Site URL.
- End-to-end sign-in test with a real Google account (not done yet: needs the Redirect URLs).
- Owner decision on mapa-tandeo's permissive `devices`/`readings`/`flags` policies (see above).
- Real domain (not bought yet).
- Features 3–6 of BUILD_PROMPT (ELCSA, logs, saving screen + events, mechanical test pass).

**Tomorrow's first move**
- Confirm the Redirect URLs are in, sign in end-to-end on https://menuya-theta.vercel.app (profile row created, consent required), then start Feature 3 (on-device ELCSA + comedores referral).

## 2026-11-03 — Domain, Supabase Pro, grants, Google branding check, Feature 3

**Domain**
- `menuyamx.xyz` bought in Vercel (Vercel DNS, expires 2027-11-03), attached to project `menuya`. Verified it serves the latest production deploy (`menuya-qqaalb76v…`, commit `e3ef780`). **URL of record: https://menuyamx.xyz.** `www.menuyamx.xyz` is not configured.
- Owner added MenúYA's Redirect URLs in mapa-tandeo (incl. `https://menuyamx.xyz/**`).

**Supabase Pro**
- Owner is on Pro. Asked to reactivate only `peldano`, `mi-total`, `peldano-venture`. Not done by Claude: the CLI has no restore command and the Management API token lives in the macOS keychain (access denied). Owner restores them from the dashboard.

**Grants (Supabase Data API change, enforced on existing projects from 2026-10-30)**
- New tables in `public` need explicit `GRANT`s. MenúYA tables: `authenticated` gets only `select, insert, update, delete` (events: no update), `anon` gets nothing, `service_role` full, RLS on.
- Found and fixed: `menuya_profiles` had inherited `TRUNCATE/TRIGGER/REFERENCES` for `authenticated` from the project's default privileges (`TRUNCATE` ignores RLS) → `db/migrations/002_menuya_grants.sql`. Default privileges and mapa-tandeo tables untouched (mapa-tandeo tables still grant everything to `anon` and `authenticated`, part of the known risk above).
- Every future `menuya_` migration starts with `revoke all … from anon, authenticated` + explicit grants.

**Google login check (read-only)** — see the session summary for the per-project table. Two Google Cloud projects identified by Client ID prefix (project number): `703858706779` (quien-rompe-paga), `1092950307708` (mapa-tandeo, also used by MenúYA). peldano / mi-total / peldano-venture could not be read while paused. Only peldano.xyz has a public `/privacidad` page.

**Feature 3 — on-device ELCSA + comedores referral**
- `menuya_events` created early (it's Feature 5's table) because Feature 3 must log `elcsa_completed`. RLS: insert/select/delete own rows; `name` 1–40 chars; `props` must be an object ≤ 2 KB. Also logging `signed_in` (callback) and `consent_given` (consent).
- Flow: consent → `/preguntas` (ELCSA) → `/inicio`. `/inicio` redirects to `/preguntas` until an `elcsa_completed` event exists.
- ELCSA: FAO/ELCSA adult-household version, 8 yes/no, last 3 months. Answers live only in React state; cleared as soon as the level is computed. Scoring 0 seguridad / 1–3 leve / 4–6 moderada / 7–8 severa (tested 0–8).
- Server learns only "completed": the server action takes **no arguments**. Both outcomes call the same action and end with the same "Continuar" → `/inicio`; the comedores screen is rendered inside the same client component (no route change), so URLs, requests and server logs don't reveal the result.
- The level lives in a React context (`ElcsaProvider`) in tab memory only. `useCanShowPay()` is true **only** if ELCSA was answered in this tab with seguridad/leve. Default (reload, new tab, not answered) = no price, no pay button. Feature 5 must use `useCanShowPay()` for every price/pay element; if hidden, offer "answer the 8 questions again".
- Comedores screen: no prices. SIBISO comedores sociales/comunitarios, Locatel 55 5658 1111, Red BAMX, with "verifica en los sitios oficiales".
- "Borrar mis datos" now also deletes `menuya_events`.

**Pending**
- Owner: restore `peldano`, `mi-total`, `peldano-venture` in the Supabase dashboard; then re-read their Google Client IDs.
- End-to-end sign-in test with a real Google account on https://menuyamx.xyz.
- Google branding fixes per project (privacy policy pages missing on 4 sites; weeks 8–12 code must not change → owner decides).

**Tomorrow's first move**
- Sign in end-to-end on https://menuyamx.xyz (profile row, `signed_in`, `consent_given`, `elcsa_completed` with empty props), then Feature 4 (baseline + daily logs).

## 2026-11-03 — Public privacy page + Feature 4

**Public privacy page**
- https://menuyamx.xyz/privacidad, no sign-in (added to the proxy's public paths). Same text as the consent screen (`src/components/PrivacyNotice.tsx`, single source). Linked from the landing and the consent screen. This is MenúYA's privacy policy URL for Google Branding. Nothing changed in Google for any older project (owner's rule).

**Feature 4 — baseline + daily logs**
- Tables (migration `004`): `menuya_baseline_orders`, `menuya_waste_logs`, `menuya_impulse_logs`. `user_id default auth.uid()`, the check constraints from BUILD_PROMPT, RLS select/insert/delete own rows, explicit GRANTs (authenticated: select/insert/delete; no anon; no update: a wrong entry is deleted and re-entered).
- Flow: consent → ELCSA → `/linea-base` → `/inicio`. Guards in `src/lib/onboarding.ts`. ELCSA "Continuar" goes to `/linea-base` for every outcome.
- Baseline: 10 rows (label + amount). Accepts 1–10 filled rows ("si tienes menos de 10, llena los que tengas"), so nobody gets stuck. Saved only once; logs `baseline_done` with `{orders: n}`.
- **14-day test window: day 1 = the CDMX date the baseline was saved.** Days 1–7 = week 1, 8–14 = week 2. `week` is computed on the server, never sent by the client. Logs outside the window are rejected.
- All dates use America/Mexico_City (not the server's UTC), so a log at 11 pm CDMX lands on the right day.
- Log forms: "🗑 Tiré comida" (item 1–60 chars + amount) and "🛵 Pedí algo / compra no planeada" (delivery / OXXO / otro + amount), each for "hoy" or "ayer".
- Added "✅ Hoy no tiré nada ni compré de más": stores a $0 waste row ("Nada hoy") so a clean day counts toward "X de 7 días registrados". Without it, the adherence bar would punish people who didn't waste anything.
- Amounts: whole pesos 0–2000. "$150" and "1,500" are accepted (the `$` and commas are stripped); "-5", "abc", "12.5", "999999" are rejected with Spanish messages. Item > 60 chars rejected. The DB checks back up the same limits.
- Home: "Tu semana N · X de 7 días registrados", "Día N de 14", progress bar, "Registrar hoy" banner when nothing is logged today, the two big buttons, today's list with "Borrar".
- "Borrar mis datos" now covers all 5 `menuya_` tables.

**Tomorrow's first move**
- Feature 5 (saving screen, Mi lista, pay button gated by `useCanShowPay()`).

## 2026-11-03 — Feature 5: saving screen + price trust + event log (Deploy 2)

**Decisions**
- `menuya_events` already existed (created in Feature 3). Events now written: `signed_in`, `consent_given`, `elcsa_completed`, `baseline_done`, `log_added` (`{type: waste|impulse|nothing, week}`), `saving_viewed`, `pay_link_clicked`. Names are a fixed zod enum on the server; the client can't pick what gets logged. `saving_viewed` fires once per screen visit from a client effect (a ref guard stops duplicates), not on render, so prefetching can't log it.
- Saving math is a pure function (`src/lib/saving.ts`) with unit tests (`npm test`). Saving = week 1 total − week 2 total (waste + impulse). **During week 2 it compares only the same number of days from both weeks**, so an early, half-empty week 2 can't fake a big saving. The final number appears from day 15.
- Honest copy: ≥ $60 "¡Pasaste la meta!"; below $60 "Te faltaron $X…"; negative "gastaste $X más…". The bar never goes below 0.
- Alcohol/tabaco: count + amount from the baseline orders labeled `alcohol_tabaco`, shown in its own card ("Lo que un plan de comidas no arregla") and never counted as possible saving.
- Mi lista: static, whitelisted basics only (frijol, tortilla, huevo, arroz, jitomate, calabacita, cebolla, naranja and guayaba as seasonal produce). No NOM-051 sealed products. Each item shows a price range + "captura: dic 2025". Bottom line is "Máximo esperado: $X" (sum of the maximums), never one exact total. Labeled "Precio de referencia (demo)". Prices are **invented**.
- Pay button: "Apoyar MenúYA · $149 por semestre, sin renovación automática" → `NEXT_PUBLIC_PAY_LINK` (set in `.env.local` + Vercel for all environments to the placeholder https://menuyamx.xyz/pago-pendiente, which is public and says "no se te cobró nada"). Owner swaps in the Mercado Pago link later with `vercel env add NEXT_PUBLIC_PAY_LINK … --force` + redeploy.
- Pay button gating (`useCanShowPay()`):
  - Shown only if this tab's memory holds an ELCSA result of seguridad/leve.
  - Moderada/severa in this session: nothing at all (no price, no button, no hint).
  - No result in memory (reload, new day): a link "contesta otra vez las 8 preguntas" instead of the price.
- ⚠️ Interpretation for the owner to confirm: "no price anywhere" for moderate/severe is read as **no MenúYA price ($149) and no pay button**. Reference grocery price ranges in Mi lista stay visible to everyone (they sell nothing and help a tight budget). If you want them hidden too, it's a one-line change in `lista/page.tsx`.
- Bottom nav (Inicio, Lista, Ahorro, Perfil) only on those 4 screens, not during onboarding or the forms. "Plan" from the mockup is left out: no plan feature this week (scope cut).

**Tomorrow's first move**
- Feature 6: mechanical test pass → `docs/TEST_RESULTS.md`, fix ≥ 1 bug, Deploy 3.

## 2026-11-04 — Feature 6: mechanical test pass (Deploy 3) + Session Close

**Done**
- Fix committed after the laptop went to sleep: `da05a70 fix: DB accepted any event name/props…` (migration `005`: whitelist of the 7 event names + `props` keys, strict zod on the server). Found by the two-user RLS test.
- **Deploy 3:** `1f568ea` on https://menuyamx.xyz (Ready).
- Mockup: `docs/mockup.png` (from Downloads), embedded in `docs/PACKET.md` §4.
- `docs/TEST_RESULTS.md`:
  - PACKET 11A: 1, 2, 3, 6 ✅. 4, 5, 7 ✅ by static checks + DB. 8 manual.
  - 21/21 unit/static tests, 31 RLS/constraint checks with 0 failures, 33/33 production smoke checks.
- Test assets in the repo: `npm test` (tsx + node:test), `tests/rls_test.sql` (always rolled back: leaves 0 rows, 0 test users), `tests/smoke.sh`.
- Owner signed in for real on menuyamx.xyz: 1 profile with consent and exactly 1 `signed_in` / `consent_given` / `elcsa_completed`, all with empty props.
- Owner reactivated `peldano` and `mi-total` (Supabase Pro).

**Pending**
- Manual tests: ELCSA with DevTools → Network; moderada/severa end to end (no $149 anywhere); menuyamx.xyz on mobile data; a second real Google account.
- 🎭 Persona test (PACKET 11B) with the screen list. Fix the worst hesitation → `fix:` commit → Deploy 4.
- Swap `NEXT_PUBLIC_PAY_LINK` for the real Mercado Pago link (`vercel env add NEXT_PUBLIC_PAY_LINK production --force`, then redeploy).
- Confirm the "no price" reading (Mi lista reference prices stay visible for moderada/severa).
- The Google consent screen shows mapa-tandeo's OAuth app name. Older projects' Google branding: owner's rule is to not touch it.
- Known risks (see TEST_RESULTS): mapa-tandeo policies (fix after Week 11 is graded); users can write their own logs with any `week` through the API.
- `www.menuyamx.xyz` not configured.

**Tomorrow's first move**
- Run the persona test (Rubén) on https://menuyamx.xyz with the screen list, log every hesitation, fix the worst one, Deploy 4.

## 2026-11-04 — Demo data for persona-test screenshots

- Owner asked for invented demo data in the founder account (josep.builds@gmail.com) so `/ahorro` shows a saving in pesos. Script: `db/seeds/demo_josep.sql`. It refuses to run if the account already has data, and it creates no events.
- 2026-11-04 = day 14. Week 1 (Oct 22–28): waste $118 + unplanned $247 = $365. Week 2 (Oct 29–Nov 4, today left empty): waste $52 + unplanned $239 = $291. Saving **$74** → "¡Pasaste la meta!". Baseline: 10 orders, 2 of them alcohol/tabaco ($315). Waste items carry "(demo)".
- Only valid for screenshots on 2026-11-04. From Nov 5 the account shows "Terminaste tus 14 días".
- Cleanup (back to `/linea-base`): `db/seeds/demo_josep_cleanup.sql`. **Run it before using the account for real logging.**
- `/ahorro` shows "Semana 2 vs. semana 1" once 7 days are compared (it used to say "Primeros 7 días…").
- 2026-11-04: screenshots taken; cleanup ran. Founder account has 0 baseline, 0 waste, 0 impulse rows (back to `/linea-base`); profile and consent kept. The events from the screenshot session are still there (`log_added` 1, `saving_viewed` 3, `pay_link_clicked` 1, `elcsa_completed` 2, plus `signed_in`/`consent_given`). Exclude the founder account when counting real-user metrics.
- 2026-11-04: on owner's request, all `menuya_events` rows of the founder account were deleted too (0 left, 0 in the whole table). Profile + consent kept. Since `elcsa_completed` is gone, the founder account goes through `/preguntas` again before `/linea-base`. Metrics no longer need to exclude past founder test events.

## 2026-11-05 · Fix del persona test: línea base más corta y opcional

- **Hallazgo (persona test, 11B):** la confusión más grave fue `/linea-base`. Llenar 10 pedidos se sentía como tarea, sin saber para qué ni poder saltarla.
- **Cambio de protocolo:** la línea base pasa de **10 pedidos obligatorios** a **mínimo 0 / sugeridos 3 / máximo 10**.
- **Pantalla:**
  - Arriba dice para qué sirve: "Esto nos deja comparar después cuánto ahorraste. Pon solo los que recuerdes."
  - Muestra 3 renglones; "+ Agregar otro" agrega uno más, hasta 10.
  - Botón secundario "Saltar por ahora", que lleva a `/inicio`.
- **Inicio:** muestra el aviso "Completa tu línea base →" hasta que haya al menos un pedido guardado.
- **Validación:** igual con zod (`baselineSchema`, 1–10 filas con etiqueta válida y monto válido). Guardar con 0 filas da el error "Llena al menos un pedido, o toca «Saltar por ahora»". "Mínimo 0" se cumple con el botón de saltar, no guardando un formulario vacío.
- **Día 1 de la prueba:** ahora es la fecha del primer `baseline_done` (al guardar o al saltar) o del primer pedido de línea base, la que sea más antigua. Saltar registra `baseline_done` con `orders: 0`.
- **Migración 006** (`db/migrations/006_menuya_baseline_skip.sql`): el check `menuya_events_props_allowed` acepta `orders` 0–10. Solo toca `menuya_events`; mapa-tandeo no se tocó. El zod de `src/lib/events.ts` cambió igual (0–10).
- **Efecto en el análisis:** quien salta no tiene línea base. Ese usuario no ve la tarjeta de alcohol/tabaco, y el ahorro (semana 1 vs. semana 2) no depende de la línea base, así que no cambia. En métricas, contar `baseline_done` con `orders = 0` como "saltó".

## 2026-11-08 · Session Close

**Hecho esta sesión**
- Fix del persona test en `/linea-base` (commit `d631420`, ya en menuyamx.xyz): explica para qué sirve, abre con 3 renglones y "+ Agregar otro" (hasta 10), y tiene "Saltar por ahora". El inicio muestra "Completa tu línea base →" hasta que haya al menos un pedido. Migración 006 aplicada (`orders` 0–10). Pasan 21/21 pruebas unitarias y 33/33 del smoke test.
- Exportamos la conversación de construcción de la semana a `docs/BUILDCHAT_josepferre.pdf`: completa y en orden, desde mover PACKET a `docs/` hasta el fix de línea base. Incluye mensajes, comandos y resultados; no incluye el razonamiento interno del modelo. Revisamos que no tuviera llaves ni tokens: no apareció ninguno real (solo se tapó una plantilla de `.env` como `[REDACTADO]`).

**Pendiente**
- Captura "después" de `/linea-base` (dueño). Tu cuenta vuelve a pasar por las 8 preguntas antes de llegar ahí.
- Pruebas manuales: ELCSA viendo la pestaña Network de DevTools; casos moderado/severo de principio a fin; con datos móviles; con una segunda cuenta real de Google.
- Poner la liga real de Mercado Pago en `NEXT_PUBLIC_PAY_LINK`.
- Confirmar la interpretación de "sin precio" en Mi lista.
- Configurar `www.menuyamx.xyz`.
- peldano-venture sigue sin reactivar.
- Riesgo conocido: las políticas de mapa-tandeo se corrigen después de que califiquen la semana 11.

**Primer paso de la próxima sesión**
- Entrar a menuyamx.xyz con la cuenta del fundador, pasar ELCSA, sacar la captura "después" de `/linea-base` y probar "Saltar por ahora" → aviso en el inicio → llenar 1 pedido → el aviso desaparece.

## 2026-11-09 · Semana 14: Pricing (rama `semana-14`, no en producción)

- **Rama aparte:** la Semana 13 aún no está calificada, así que menuyamx.xyz (producción, rama `main`) no cambia. Todo lo de la Semana 14 vive en la rama `semana-14` y se revisa en su URL de preview de Vercel. Se mezcla a `main` solo cuando el dueño lo diga.
- **Páginas públicas nuevas** (sin login ni base de datos, agregadas a `PUBLIC_PATHS` en `src/proxy.ts`): `/pricing` (Free $0 / Student $49 MXN al mes, "¿Para quién es?", simulador, límites) y `/about` (memo 10:1: un pedido de $610.11 vs. ~$60 de comida planeada → ≈ 11:1 contra $49).
- **Precio viejo (actualizado el mismo día):** el cambio del botón "$149 por semestre" → "Ver planes", el nuevo texto de `/pago-pendiente` y la prueba 11A.5 nueva se movieron a la rama `post-semana-13`, que se aplica después de calificar la Semana 13. En `semana-14` esos 3 archivos quedan idénticos a `main` (`2f61acb`). Mientras tanto, $149 (en `/ahorro`) y $49 (en `/pricing`) conviven.
- **No cobramos:** no hay checkout ni datos de tarjeta. `NEXT_PUBLIC_PAY_LINK` sigue igual que en `main`.
- **Simulador** (`src/lib/pricing.ts`, con pruebas en `tests/pricing.test.ts`):
  - Usuarios que pagan = free × conversión × (1 − haircut), redondeado hacia abajo.
  - Comisión = (% × precio + fijo) × 1.16 (IVA sobre la comisión). El procesador no está decidido.
  - Los usuarios necesarios siempre se redondean hacia arriba.
  - A $49: neto $43.47, equilibrio v1 ($480) = 12, v2 ($1,179) = **28** (no 27: con 27 faltan ~$5), meta $9,343 = 215.
  - El ingreso no depende de cuánto gasta el usuario.
- **Precios frescos:** `docs/precios-frescos-2026-11-09.md`. Vistos en walmart.com.mx sin elegir sucursal; la revisión a mano en Santa Fe sigue pendiente. Se guardan con rango de ±15%.
- La prueba 11A.5 que busca "$149" solo en `src/` está en `post-semana-13`; en `semana-14` sigue la original de `main`.

**URL de entrega y Deployment Protection (2026-11-09)**
- URL de entrega de la Semana 14: **https://semana14.menuyamx.xyz/pricing** (y `/about`). Es un dominio de Vercel DNS ligado a la rama `semana-14`; cada push a esa rama lo actualiza. Producción (menuyamx.xyz, `main`, commit `2f61acb`) no cambió.
- **Vercel Authentication se apagó el 9 nov 2026 en el proyecto `menuya`** (solo este proyecto) para que el profe abra la entrega de la Semana 14 sin cuenta de Vercel. Antes estaba en "Standard Protection" (`all_except_custom_domains`), que también protege los dominios propios de ramas que no son producción. Por eso un subdominio solo no bastó.
- Mientras esté apagada, todos los previews de `menuya` son públicos. El riesgo es bajo: es el mismo código que ya es público en producción, y los datos siguen protegidos por RLS.
- **Se puede volver a prender después de la calificación:** Vercel → menuya → Settings → Deployment Protection → Vercel Authentication → Standard Protection. Al prenderla, semana14.menuyamx.xyz vuelve a pedir login.

## 2026-11-09 · Session Close (Semana 14)

**Cambio de plan:** la Semana 14 se entrega en menuyamx.xyz, pero la Semana 13 no está calificada. Por eso `semana-14` **solo agrega** cosas: páginas nuevas, `src/proxy.ts` y `docs/`. No se mezcla a `main` hasta que el dueño lo diga.

**Hecho hoy (rama `semana-14`)**
- `/pricing` (pública):
  - Promesa, Free $0 / Student $49 MXN al mes, "¿Para quién es?" y límites.
  - La tarjeta de papás dice quién paga: "el papá o la mamá · $69 MXN/mes (hipótesis, aún no a la venta)".
  - "Apartar mi lugar" lleva a `/apartar`.
- **Simulador:**
  - Escenarios Conservador / Base / Optimista.
  - "Guardar escenario" en localStorage (solo números y un nombre automático, con try/catch, máximo 10), con lista para cargar y borrar.
  - Cada campo tiene mínimo, máximo, decimales y largo máximo (9 caracteres). Un valor fuera de rango se corrige y muestra aviso.
  - Las cuentas a $49 cuadran: neto $43.47, equilibrio v1 = 12, v2 = 28, meta = 215.
- `/apartar` (pública):
  - Student $49 al mes, o $69 con `?p=69`.
  - "Apartar mi lugar para diciembre" muestra el aviso "Todavía no cobramos. No se te cargó nada. Estamos midiendo interés."
  - Luego hay un botón a WhatsApp (+52 55 4502 2101) con el mensaje armado. No hay tarjeta, datos bancarios ni base de datos.
- `/about`: memo 10:1. El costo está en dinero, tiempo y riesgo.
- `docs/precios-frescos-2026-11-09.md` y `docs/TESTS.md` (pasada mecánica con 3 bugs corregidos).
- Pruebas: 49/49 (`npm test`).
- **Entrega:** https://semana14.menuyamx.xyz/pricing (`/about`, `/apartar`). Es el subdominio ligado a `semana-14`, y Vercel Authentication está apagada en el proyecto `menuya` (ver arriba).

**$149 y $49 conviven temporalmente**
- Hasta que califiquen la Semana 13, `/ahorro` sigue mostrando "Apoyar MenúYA · $149 por semestre" (igual que en `main`), y `/pricing` dice $49 al mes.
- El cambio que los une está guardado en la rama local `post-semana-13`:
  - El botón cambia a "Ver planes" → `/pricing`.
  - `/pago-pendiente` se alinea a $49 al mes.
  - La prueba 11A.5 busca "$149" solo en `src/`.
- Se aplica después de la calificación.

**Pendiente**
- Mezclar `semana-14` a `main` (producción) cuando el dueño lo diga. Después, aplicar `post-semana-13`.
- Volver a prender Vercel Authentication después de la calificación.
- Revisión a mano de los precios en el Walmart de Santa Fe.
- Agregar `/pricing`, `/about` y `/apartar` a `tests/smoke.sh` cuando lleguen a producción.

**Primer paso de mañana:** persona test + conversación de precio real.

## 2026-11-10 · Session Close (persona test de la Semana 14)

**Hecho hoy (rama `semana-14`; `main` y producción sin tocar)**
- Persona test con Andrés (19, foráneo de Hermosillo), en un chat nuevo de Claude con 7 capturas de semana14.menuyamx.xyz tomadas en iPad (Safari, navegación privada) → `docs/PERSONA_semana14.md`.
- **Arreglo principal:** cada beneficio de Student se explica en lenguaje simple, igual en `/pricing` y `/apartar`. Los textos están en un solo lugar (`src/lib/planes.ts`, componente `BeneficiosStudent`).
  - El beneficio del depósito aclara "Nunca tocamos tu cuenta".
  - Free dice "Te damos la lista; tú la sigues solo".
  - La tarjeta de foráneos dice qué resuelve.
- **Simulador:** queda en `/pricing`, dentro de un `<details>` "Para el curso: ¿cuándo se sostiene MenúYA?", cerrado y después de los límites. Las cuentas y las pruebas no cambiaron.
- **`/apartar`:**
  - "Para el primer grupo" en lugar de "para diciembre", también en el mensaje de WhatsApp.
  - Confirmación "Listo, quedaste en la lista" con el último paso y el botón "Confirmar por WhatsApp".
  - Aviso de cobro: "Antes de cobrar te preguntamos; si no dices que sí, no se te cobra nada. Cancelas mandando BAJA."
  - Se quitó "Estamos midiendo interés".
- `docs/TESTS.md` tiene la sección del persona test. Pasan 65/65 pruebas.
- **Siguen conviviendo $149 (en `/ahorro`) y $49 (en `/pricing`)** hasta que califiquen la Semana 13. El cambio que los une está en `post-semana-13`, ya respaldada en GitHub.

**Pendiente**
- ~~De este persona test, sin arreglar~~ → **arreglado el mismo día** (commit `06ce7fa`):
  - La tarjeta de papás dice "Próximamente · únete a la lista de espera".
  - Abajo del precio de Student: "Cancelas cuando quieras mandando BAJA por WhatsApp. Antes de cobrar te preguntamos."
  - El aviso "no pide tarjeta" ahora es más grande. Ver `docs/TESTS.md`.
- **El precio de $69 para papás sigue siendo hipótesis:** no se ha probado con ningún papá. La página ya no dice "hipótesis" porque hacía pensar que la app no existe, pero el dato no ha cambiado.
- **Persona test con una persona real** (no un chat) y la conversación de precio real con un desconocido.
- **Merge de `semana-14` a `main`: NO espera a la calificación de la 13** (corregido el 10 nov).
  - `semana-14` solo agrega archivos nuevos, más `src/proxy.ts` (3 rutas públicas nuevas) y `docs/`. No cambia ninguna pantalla de la Semana 13.
  - Se hace cuando el dueño lo diga. Después del merge: agregar `/pricing`, `/about` y `/apartar` a `tests/smoke.sh`.
- **Lo que sí espera a la calificación de la 13:**
  - Aplicar `post-semana-13`: botón "$149 por semestre" → "Ver planes", `/pago-pendiente` a $49 al mes y la prueba 11A.5 nueva.
  - Volver a prender Vercel Authentication.
- Revisión a mano de precios en el Walmart de Santa Fe.

**Primer paso de mañana:** volver a pasar las 7 pantallas por el mismo persona test para ver si ya entiende qué hace el plan de $49. Después, la conversación de precio real con un desconocido.

## 2026-11-10 · Session Close (merge de la Semana 14 a producción)

**Merge hecho el 10 nov 2026:** `semana-14` → `main` con merge normal, sin squash (commit `ebf3d39`). Producción (https://menuyamx.xyz) quedó desplegada en `ebf3d39`.
- **Antes del merge:**
  - `git diff --name-status main semana-14` mostró solo archivos nuevos, más `src/proxy.ts` (3 rutas públicas) y `docs/DECISIONS.md` (solo líneas agregadas).
  - `PayButton.tsx`, `src/app/pago-pendiente/page.tsx`, `tests/elcsa.test.ts` y `docs/PACKET.md` sin cambios.
  - 69/69 pruebas y build sin errores.
- **Después del merge, en menuyamx.xyz:**
  - `/pricing`, `/about` y `/apartar` (y `?p=69`) abren sin login, con los textos del persona test.
  - `/`, `/privacidad`, `/entrar` y `/pago-pendiente` tienen **el mismo texto visible que antes** (comparado antes y después); `/pago-pendiente` sigue diciendo "Volver".
  - Las pantallas con sesión siguen mandando a `/entrar`.
- **`/ahorro`:** no se pudo ver sin sesión. Se construyó desde `ebf3d39`, donde `PayButton.tsx` es idéntico al de `2f61acb` (sigue el botón "$149 por semestre"). Pendiente que el dueño lo confirme con su cuenta.
- **Nuevo en `/pricing`:** "únete a la lista de espera" de papás abre WhatsApp con el mensaje "Hola, soy papá/mamá de un estudiante foráneo y quiero estar en la lista de espera de MenúYA."
- **URL de entrega de la Semana 14:** https://menuyamx.xyz/pricing (y `/about`, `/apartar`). semana14.menuyamx.xyz sigue ligado a la rama `semana-14`.

**Pendiente (después de la calificación de la Semana 13)**
- **Aplicar `post-semana-13`** (botón "Ver planes" → `/pricing`, `/pago-pendiente` a $49 al mes y la prueba 11A.5 nueva).
  - ⚠️ **No se aplica con `git merge post-semana-13`**: su commit (`8c7fce1`) ya está en el historial de `main`, así que el merge no haría nada.
  - Esos cambios están en `a094444` y se deshicieron en `29f717d`. Para aplicarlos: `git revert 29f717d` en una rama, pruebas y merge a `main`.
- ~~Volver a prender Vercel Authentication~~ → hecho el 10 nov (ver abajo).
- Agregar `/pricing`, `/about` y `/apartar` a `tests/smoke.sh`.
- Confirmar `/ahorro` con la cuenta del fundador.
- Revisión a mano de precios en el Walmart de Santa Fe.

**Primer paso de mañana:** persona test con una persona real y la conversación de precio real con un desconocido. Anotar cada contacto como dijo → abrió → apartó.

## 2026-11-10 · Tags y Vercel Authentication

**Tags (anotados, ya en GitHub)**
- `semana-13` → `2f61acb`: el estado de la Semana 13 tal como está para calificar.
- `entrega-semana-14` → `2142a0d`: la Semana 14 en producción (merge `ebf3d39` + Session Close).
- El tag de la 14 no se llama `semana-14` porque ya hay una **rama** con ese nombre, y git usaría el tag en lugar de la rama en comandos como `git diff main semana-14`. Las ramas `semana-14` y `post-semana-13` se quedan.

**Vercel Authentication prendida otra vez (10 nov 2026)**
- Proyecto `menuya`: Standard Protection (`all_except_custom_domains`).
- Verificado sin login: https://menuyamx.xyz, `/pricing`, `/about` y `/apartar` → 200, sin la pantalla de Vercel. La protección estándar no aplica a los dominios propios de producción.
- semana14.menuyamx.xyz y las URLs `*.vercel.app` de los previews vuelven a pedir login de Vercel.
- **Entrega de la Semana 14: https://menuyamx.xyz/pricing**, ya no semana14.menuyamx.xyz.

## 2026-11-10 · Repo `menuya` público

- **El repo https://github.com/Josep-builds/menuya se hizo público el 10 nov 2026**, igual que los repos de semanas anteriores (peldano, mi-total, quien-rompe-paga, ruta-segura). Así el profe puede abrir el código y los tags sin cuenta.
- **Antes se revisó todo el historial** (43 commits, ramas `main`, `semana-14` y `post-semana-13`, incluidos diffs y lo que se borró después):
  - Sin llaves secretas: ni `service_role`, ni `sb_secret`, ni JWT, ni tokens de Vercel o GitHub.
  - Nunca se subió un `.env*`; `.env*`, `.vercel` y `supabase/.temp` están en `.gitignore`.
  - `tests/smoke.sh` lee la llave anónima de `.env.local` al correr; no la trae escrita.
  - En el PDF del BUILDCHAT de la Semana 13, la llave anónima aparece como `[REDACTADO]`.
- **Datos personales que quedaron públicos (decisión del dueño):** correos y nombre de la computadora en `docs/DECISIONS.md`, `db/seeds/` y `docs/BUILDCHAT_josepferre.pdf`. No se reescribió el historial, para no cambiar el commit del tag `semana-13`. No hay correos de usuarios reales; los de `tests/` son de prueba.
- **Verificado sin login:** el repo, `/tree/semana-13` y `/tree/entrega-semana-14` responden 200.

## 2026-11-17 · Semana 15 (Distribution · OPERATOR): `/quincena` y canales separados

- **Canales separados (decisión del dueño, 17 nov):** el post neutral de entrevistas va solo a los 4 grupos del brief (sin nombrar el problema, para no sesgar el criterio 1). Las 2 piezas de MenúYA van a **otros** grupos de foráneos, fuera de la muestra.
  - Pieza 1 (estudiantes, imagen + texto) → `menuyamx.xyz/quincena?g=est`
  - Pieza 2 (trabajadores, solo texto) → `menuyamx.xyz/quincena?g=trab`
- **`/quincena`** (rama `semana-15`, commits `102ac31` y `836983b`): página pública con 3 pasos, ejemplo real entrada → salida (precios Walmart 9 nov, rango; planeamos con el máximo, $389) y un único siguiente paso: WhatsApp con mensaje escrito y etiqueta `[Q-EST]`/`[Q-TRAB]`/`[Q-WEB]`.
  - Sin formulario y sin base de datos: no se guardan datos personales. El conteo es por etiqueta en los mensajes que lleguen.
  - Promesa que no hacemos: ni cuánto vas a ahorrar ni precios exactos (el ±15% sigue sin medir).
- **Verificado por el dueño en el preview (17 nov):** `?g=est` y `?g=trab` cambian el título; el botón abre WhatsApp con `[Q-EST]` y `[Q-TRAB]`. Mensajes de prueba borrados sin enviar.
- **Merge a `main`:** solo agrega `/quincena` y una ruta pública en `src/proxy.ts`. No cambia `/pricing`, `/about` ni `/apartar` (entrega de la Semana 14). 74/74 pruebas.
- **Resultado esperado vs. real:** se anota después de publicar (jueves 19 nov, 8 pm). Cero respuestas también es resultado.

## 2026-11-17 · Cambio de canal y persona test

- **Canal (decisión del dueño, 17 nov):** no uso Facebook ni publico en WhatsApp. Entrevistas y prueba de distribución pasan a **en persona**: foráneos en la Ibero (QR `?g=est`) y trabajadores de mi edificio (QR `?g=trab`).
  - Orden: primero las preguntas neutrales, al final la pieza y el QR, para no sesgar el criterio 1.
  - Consentimiento verbal, sin nombres (U3, U4…). Con los trabajadores del edificio: dejar claro que pueden decir que no.
  - Límite honesto: en la Ibero solo hay estudiantes, y los trabajadores del edificio quizá no son el perfil (20–30, roomies, Walmart). Se reporta así; la decisión del 30 nov queda más débil.
- **Persona test (Karla, SIMULACIÓN):** ronda 1 no le picó; ronda 2 sí. Detalle en `docs/PERSONA_semana15.md`.
- **Sin decidir:** si $49 al mes incluye una lista por cada quincena (2 al mes) o una sola.

## 2026-11-22 · Cierre de la Semana 15 y siguiente paso

- **Resultado honesto:** no hice las entrevistas ni enseñé los QR. **0 piezas frente a la audiencia, 0 escaneos, 0 mensajes.** Es un cero de ejecución, no de demanda. Es la segunda semana seguida sin contacto con desconocidos (10 nov y 19–22 nov).
- **Lo que sí se probó:** `/quincena` en producción (sin login, celular, iPad), 77/77 pruebas, y el persona test con Karla (SIMULACIÓN): ronda 1 no le picó; rondas 2 y 3 sí.
- **El proceso por roles** quedó diseñado en el PACKET (7 y 8). En la práctica, solo la revisión con usuario corrió en un chat aparte.
- **La regla del 30 nov** (3 desconocidos por grupo) sigue sin datos. Si al 30 nov no hay entrevistas, la decisión de audiencia se pospone y se etiqueta "sin evidencia". No se elige por intuición.
- **Siguiente paso:** 3 entrevistas en persona con lugar y fecha fijos (Ibero), QR al final. Antes de prometer el reparto completo de los $1,500: comparar 1 lista con 1 ticket real (antes del 5 dic).

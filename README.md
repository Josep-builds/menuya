# MenúYA

Lista del súper con presupuesto que te alcanza hasta tu siguiente depósito, para estudiantes foráneos en CDMX. v1 es concierge: la lista llega por WhatsApp con precios de Walmart revisados a mano y deja un 15% de colchón.

**Sitio:** https://menuyamx.xyz · Versión de prueba con datos de demostración.

## Dónde está cada cosa (Demo Day, Semana 17)

| Qué | Dónde |
|---|---|
| Inicio | [`/`](https://menuyamx.xyz) |
| Producto + WhatsApp para apartar (canal de captura opt-in) | [`/quincena`](https://menuyamx.xyz/quincena) · [`/apartar`](https://menuyamx.xyz/apartar) |
| Precios y simulador | [`/pricing`](https://menuyamx.xyz/pricing) |
| Memo 10:1 y objeciones del equipo | [`/about`](https://menuyamx.xyz/about) |
| Demo de la app (Google sign-in, datos de demostración) | [`/entrar`](https://menuyamx.xyz/entrar) |
| Tablero honesto: usuarios reales, fechas, siguiente prueba | [`/tablero`](https://menuyamx.xyz/tablero) |
| Shadow clause, transferencia, roadmap V2 | [`/docs`](https://menuyamx.xyz/docs) |
| Packet final Demo Day | [`docs/PACKET_josepferre.pdf`](docs/PACKET_josepferre.pdf) · [`docs/PACKET-semana-17.md`](docs/PACKET-semana-17.md) |
| Persona (simulada) | [`docs/PERSONA_josepferre.pdf`](docs/PERSONA_josepferre.pdf) |
| Packets anteriores (semanas 13–15) | [`docs/PACKET.md`](docs/PACKET.md) · [`docs/PACKET-semana-14.md`](docs/PACKET-semana-14.md) · [`docs/PACKET-semana-15.md`](docs/PACKET-semana-15.md) |
| Decisiones | [`docs/DECISIONS.md`](docs/DECISIONS.md) |
| Biblioteca de prompts | [`docs/BUILD_PROMPT.md`](docs/BUILD_PROMPT.md) |
| Sesiones con usuarios (sin nombres) | [`docs/SESSIONS.md`](docs/SESSIONS.md) |
| Persona tests (simulados, etiquetados) | [`docs/PERSONA_semana14.md`](docs/PERSONA_semana14.md) · [`docs/PERSONA_semana15.md`](docs/PERSONA_semana15.md) |
| Pruebas y resultados | [`docs/TESTS.md`](docs/TESTS.md) · [`docs/TEST_RESULTS.md`](docs/TEST_RESULTS.md) |
| Conversación de build | [`docs/BUILDCHAT_josepferre.pdf`](docs/BUILDCHAT_josepferre.pdf) |

## Usuarios reales (al 2 dic 2026, conteo honesto)

0 desconocidos contactados · 2 amigos con uso observado (cota superior) · 0 uso repetido · 2 «sí, si…» hipotéticos · 0 pagos. Meta: 10. Detalle y siguiente prueba en `/tablero`.

## Seguridad

- Sin llaves en el código: variables de entorno de Vercel; `.env*` en `.gitignore`.
- Supabase Auth (Google) para todo lo personal; RLS activado en cada tabla con datos de usuario (`db/migrations`), probado con dos cuentas (`tests/rls_test.sql`).
- Validación con Zod (tipo y longitud) antes de la base de datos, más `check` constraints.
- Datos de demostración inventados y etiquetados (`db/seeds`).

## Correr local

```
npm install
npm run dev
npm test
```

Necesita `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en `.env.local`.

# PACKET — Semana 17 · Demo Day · MenúYA

> **Nota de honestidad:** este packet **organiza** la evidencia que ya existe; no reinicia el packet ni agrega pruebas nuevas. Lo que no cambia se queda en los packets anteriores, que van como anexos en este mismo PDF (Semana 13, 14 y 15). Escrito el 3 dic 2026. Sin nombres de usuarios ni teléfonos.

**Venture:** MenúYA, lista del súper con presupuesto que te alcanza hasta tu siguiente depósito  
**Autor:** Josep Ferré Gil (lente OPERATOR) · Equipo 7  
**Sitio:** https://menuyamx.xyz · **Repo:** https://github.com/Josep-builds/menuya  
**Fuentes:** BRIEF Semana 17 (Operator), packets y DECISIONS de las Semanas 13–15, `SESSIONS.md`, persona tests de las Semanas 14 y 15.

---

## 1. Dónde está cada cosa

| Función | Dónde |
|---|---|
| Inicio | `menuyamx.xyz` |
| Producto + canal de captura (WhatsApp opt-in, apartar gratis) | `/quincena` · `/apartar` |
| Precios y simulador | `/pricing` |
| Memo 10:1 + objeciones del equipo (defensa del precio) | `/about` |
| Demo de la app (Google sign-in, datos de demostración) | `/entrar` |
| Tablero con actividad registrada honestamente | `/tablero` |
| Shadow clause, transferencia, roadmap V2, links a docs | `/docs` |
| Biblioteca de prompts / bitácora de decisiones | `docs/BUILD_PROMPT.md` · `docs/DECISIONS.md` |
| Pruebas (RLS, validación, smoke test) | `docs/TESTS.md` · `docs/TEST_RESULTS.md` |
| Persona tests (simulados, etiquetados) | `PERSONA_josepferre.pdf` |

## 2. Un recorrido de usuario

Es el recorrido que hace hoy cualquier persona en el sitio. **Ningún desconocido lo ha completado todavía** (ver §4).

1. Llega a `menuyamx.xyz`: "Tu súper que te alcanza hasta tu siguiente depósito". Toca **Empezar**.
2. En `/quincena` ve los 3 pasos (te llega el dinero → te mandamos tu lista → a media quincena revisamos), un ejemplo con precios reales de Walmart del 9 nov y "lo que no prometemos".
3. Toca **Anotarme para enero (gratis)**: se abre un WhatsApp 1 a 1 con un mensaje ya escrito y una etiqueta ("soy estudiante" / "trabajo y cobro por quincena"). Nadie más ve su número.
4. Josep responde a mano y registra: abrió → escribió → apartó → pagó → mes 2. Apartar no es pagar.
5. En v1 (concierge): pregunta del depósito, lista con 85% de (depósito − $49) y 15% de colchón, chequeo del día 9, recálculo del día 13. Todo lo hace Josep a mano (~80 min/usuario/mes + ~4 h fijas).

## 3. Una decisión que cambié y una que defendí

**Cambié (Semana 13 → 14/15):** empecé midiendo comida tirada con un Contador de Ahorro (barra de $60/semana, 10:1 sobre $149 por semestre). Las entrevistas mostraron que el momento de la necesidad son los días antes del siguiente depósito (U2: "normalmente pido más entre el 12 y el 15") y que lo que cuesta es el delivery sin plan, no solo lo que se tira. La promesa pasó a "que el súper te alcance hasta el siguiente depósito" a $49/mes. El 2 dic la portada todavía decía lo de la comida tirada; la alineé con la promesa actual.

**Defendí (3 dic):** apliqué mi regla de la Semana 16 tal como la escribí. Con menos de 3 entrevistas, la distribución sigue siendo la falla #1, los foráneos no quedan probados ni descartados, los trabajadores siguen fuera, y **el grupo de 10 no arranca en enero**: arranca cuando se cumpla la regla, probablemente en febrero. No moví la fecha otra vez.

## 4. Usuarios reales externos (acumulado, honesto)

| | Cuenta | Nota |
|---|---|---|
| Desconocidos contactados (outreach) | **0** | Meta: 10. Es un objetivo, no un mínimo |
| Uso observado | **2** | U1 y U2, amigos (cota superior). Entrevista en persona, 2 nov, concepto + mockup |
| Uso repetido | **0** | Nadie ha recibido dos listas |
| Disposición a pagar | **2 "sí, si…"** | Hipotético, de amigos. No cuenta: ningún "sí" cuenta hasta que un desconocido paga |
| Pagos | **0** | Sin RFC ni link de Mercado Pago |
| Pruebas sintéticas | Andrés (Sem 14), Karla (Sem 15, 3 rondas) | Simuladas y etiquetadas como simulación |

**Fechas que me puse:** 10 nov posts (no se hizo, evitable) · 19 nov posts (no se hizo, evitable) · 30 nov 3 desconocidos por grupo (0, evitable) · 2 dic 3 entrevistas en persona (0, justificado: estaba fuera de México) · prueba del ticket con U2 (fallada dos veces, evitable: no requería desconocidos).

**Limitación:** estos ceros dicen que MenúYA no se ha probado con desconocidos, no que el mercado lo rechazó. Pero "no probado" no puede ser la respuesta para siempre.

**Siguiente movimiento:** ver §6.

## 5. Distribución y canal de captura

- **Canal:** WhatsApp 1 a 1 (el que sí uso). Facebook falló porque no lo uso.
- **Captura:** `/quincena` → WhatsApp con etiqueta → registro manual por etapa. `/apartar` confirma "quedaste en la lista" y no pide tarjeta.
- **Siguiente canal:** referidos. U1, U2 y 3 amigos más me presentan cada uno a un foráneo que yo no conozca.

## 6. La siguiente prueba

1. **Prueba del ticket con U2** antes de que la lista vaya a cualquiera: comparar la lista contra un ticket real de Walmart. Regla escrita antes (Semana 16): ≤ +5% y ≤ 1 fresco fuera → el riesgo baja; +5–10% → el colchón lo absorbe, se repite en enero; > +10% o ≥ 3 frescos fuera → v1 no arranca hasta que el colchón cubra el error. Fecha por confirmar con U2; una vez agendada, no la cancelo solo.
2. **3 conversaciones con desconocidos referidos** en las semanas 2–3 de clases (cuando el depósito empieza a no alcanzar). Pregunta: "Cuéntame los últimos 5 días antes de tu depósito pasado: ¿qué comiste y cómo lo pagaste?" Cuenta como "sí" un episodio concreto en los últimos 2 ciclos.
3. **Qué me haría cambiar de opinión:** ≥ 3 desconocidos y 0–1 "sí" → el problema es la audiencia, no mi ejecución. Si los amigos ni reenvían la presentación, MenúYA no vale la pena mencionarlo, y eso también es mercado. ≥ 2 de 3 "sí" → corren las reglas de la Semana 16 (ciclo 1 gratis; link #1: ≥ 5 pagan → seguir).

## 7. Shadow clause y condiciones del Blueprint

Las 6 condiciones del Blueprint siguen como están en el Packet de la Semana 14 (§12, anexo). Lo nuevo de esta semana, desde Operator:

| Daño | Decisión de diseño |
|---|---|
| v1 depende de mí y fallo fechas. Si no hago el chequeo del día 9, alguien que confió en el plan se queda sin recálculo en su peor momento, y aun así se le cobraría | La lista del día 0 ya trae 15% sin asignar: fallar el día 9 nunca deja un plan que gasta el 100%. **Si fallo un chequeo, ese ciclo es gratis**: no se manda link de un ciclo en el que no cumplí |

Se mantienen: $49 sale antes del 85%; link el día del depósito, nunca el día 9; sin renovación automática; no se cobra por debajo de 1.18× la canasta alimentaria de INEGI; aviso de privacidad y "acepto" primero; sin referidos de bancos; nada con sellos NOM-051.

## 8. Lo que transfiere a otra audiencia

Corrí mi proceso creativo (Packet Semana 15, §8: investigación → redacción → visual → verificación de claims → estilo → aprobación humana) pensando en **trabajadores que cobran por quincena** en lugar de foráneos.

- **Reuso:** la pregunta filtro ("¿Cada cuándo te llega tu dinero y de dónde?"), el 15% de colchón, la verificación de claims (ningún número sin fuente, ninguna promesa de ahorro) y la aprobación humana al final. La página `/quincena?g=trab` ya existe y Karla (simulada) la probó en 3 rondas.
- **Cambio:** el canal (referidos del trabajo, no de la universidad), el ciclo (15 días fijos en vez de depósitos irregulares) y el tono.
- **Sigue necesitando mi juicio:** decidir si un "sí" es real, si a alguien le alcanza para pagar o se le debe dar gratis, y si la persona simulada se parece a alguien real. Ninguna IA decide eso.

## 9. Roadmap V2 (no se construye ahora)

| # | Qué | Dolor o necesidad |
|---|---|---|
| 1 | Recordatorio automático del día 9 | El chequeo de mitad de ciclo es lo que más falla cuando depende de mí |
| 2 | Precios de Walmart sin captura a mano | Hoy actualizo precios a mano y la precisión de la lista no está verificada |
| 3 | Link de pago por SPEI/OXXO en cada depósito | Mis usuarios no pagan con tarjeta; hoy cada cobro es un link que mando yo |

## 10. Security floor (sin cambios)

- Sin llaves en el código: variables de entorno de Vercel; `.env*` en `.gitignore`.
- Supabase Auth (Google) para todo lo personal. RLS activado en cada tabla con datos de usuario, probado con dos cuentas (31 checks, 0 fallas).
- Validación con Zod (tipo y longitud) antes de la base de datos, más `check` constraints.
- Demo y seeds con datos inventados y etiquetados. El sitio no pide el monto del depósito: eso solo pasa por WhatsApp.

## 11. Qué cambió y qué sigue limitado

**Cambió:** la promesa (de comida tirada a súper que alcanza), el canal (de Facebook a WhatsApp y referidos), el precio ($149/semestre → $49/mes), la portada alineada, y una regla nueva: las pruebas se agendan con otra persona y, si cambian las condiciones, re-planeo el mismo día por escrito.

**Sigue limitado:** 0 desconocidos y 0 pagos; precisión de la lista sin verificar; el colchón del 85% y el ahorro de $100–200 son hipótesis; v1 es 100% concierge y depende de mí.

---

*Anexos en este PDF: A. Packet Semana 15 · B. Packet Semana 14 · C. Packet Semana 13 (original, en inglés).*

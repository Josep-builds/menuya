import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Docs y bitácora · MenúYA",
  description: "Packet, shadow clause, condiciones del Blueprint, biblioteca de prompts, pruebas, transferencia y roadmap V2.",
};

const REPO = "https://github.com/Josep-builds/menuya/blob/main/docs";

const DOCS = [
  { f: "PACKET_josepferre.pdf", t: "Packet final Demo Day (PDF, con anexos)" },
  { f: "PACKET-semana-17.md", t: "Packet Semana 17 · Demo Day" },
  { f: "PERSONA_josepferre.pdf", t: "Persona tests (PDF, simulados)" },
  { f: "PACKET.md", t: "Packet original (Semana 13)" },
  { f: "PACKET-semana-14.md", t: "Packet Semana 14 · precios y Blueprint" },
  { f: "PACKET-semana-15.md", t: "Packet Semana 15 · distribución y proceso creativo" },
  { f: "DECISIONS.md", t: "Bitácora de decisiones" },
  { f: "BUILD_PROMPT.md", t: "Biblioteca de prompts" },
  { f: "SESSIONS.md", t: "Sesiones con usuarios reales (sin nombres)" },
  { f: "PERSONA_semana15.md", t: "Persona test (sintético, etiquetado)" },
  { f: "TESTS.md", t: "Plan de pruebas" },
  { f: "TEST_RESULTS.md", t: "Resultados: RLS, validación, smoke test" },
  { f: "BUILDCHAT_josepferre.pdf", t: "Conversación de build completa" },
];

const SOMBRA = [
  { d: "v1 depende de mí, y fallo fechas. Si no hago el chequeo del día 9, el usuario se queda sin recálculo.", r: "La lista del día 0 ya trae 15% sin asignar. Si fallo un chequeo, ese ciclo es gratis." },
  { d: "Un optimizador de costo empuja a calorías ultraprocesadas.", r: "Solo básicos de una lista blanca; nada con sellos NOM-051." },
  { d: "Cobrarle a quien no le alcanza para comer.", r: "No se cobra por debajo de 1.18× la canasta alimentaria de INEGI." },
  { d: "Datos sensibles de personas vulnerables.", r: "Aviso de privacidad y «acepto» primero; el monto del depósito solo por WhatsApp; RLS en cada tabla." },
  { d: "El ingreso crece si el usuario gasta más.", r: "Solo suscripción: sin productos patrocinados, sin % del ticket, sin venta de datos." },
];

const V2 = [
  { t: "Recordatorio automático del día 9", p: "El chequeo de mitad de ciclo es lo que más falla cuando depende de mí." },
  { t: "Precios de Walmart sin captura a mano", p: "Hoy actualizo precios a mano y la precisión de la lista no está verificada." },
  { t: "Link de pago por SPEI/OXXO por depósito", p: "Mis usuarios no pagan con tarjeta; hoy cada cobro es un link que mando yo." },
];

export default function DocsPage() {
  return (
    <main className="flex flex-col gap-8 py-10">
      <header className="flex flex-col gap-2">
        <Link href="/" className="text-sm font-semibold uppercase tracking-wide text-brand">
          MenúYA
        </Link>
        <h1 className="text-3xl font-bold leading-tight">Docs y bitácora</h1>
        <p className="text-neutral-700">Toda la evidencia en un lugar. Lo simulado está marcado como simulado.</p>
      </header>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Archivos</h2>
        <ul className="flex flex-col gap-1">
          {DOCS.map((x) => (
            <li key={x.f}>
              <a href={`${REPO}/${x.f}`} className="text-brand underline" target="_blank" rel="noopener noreferrer">
                {x.t}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Shadow clause: daño → decisión</h2>
        {SOMBRA.map((x) => (
          <div key={x.d} className="rounded-2xl border border-neutral-200 bg-white p-4 text-sm">
            <p className="text-neutral-900">{x.d}</p>
            <p className="mt-1 text-brand-dark">→ {x.r}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Lo que transfiere a otra audiencia</h2>
        <p className="text-sm text-neutral-600">Prueba: trabajadores que cobran por quincena en vez de foráneos.</p>
        <ul className="flex flex-col gap-1 text-neutral-700">
          <li>• <b>Reuso:</b> la pregunta filtro («¿Cada cuándo te llega tu dinero y de dónde?»), el 15% de colchón y los roles del proceso creativo con revisión humana al final.</li>
          <li>• <b>Cambio:</b> el canal (referidos del trabajo, no de la universidad), el ciclo (15 días fijos, no depósitos irregulares) y el tono.</li>
          <li>• <b>Sigue necesitando mi juicio:</b> si un «sí» es real, y si a alguien le alcanza para pagar o se le debe dar gratis.</li>
        </ul>
      </section>

      <section className="rounded-2xl border-2 border-brand bg-white p-5">
        <h2 className="text-lg font-semibold">Roadmap V2 (no construido)</h2>
        <ol className="mt-2 flex list-decimal flex-col gap-2 pl-5 text-neutral-700">
          {V2.map((x) => (
            <li key={x.t}>
              <b>{x.t}.</b> <span className="text-sm">{x.p}</span>
            </li>
          ))}
        </ol>
      </section>

      <footer className="flex flex-col items-center gap-2 text-sm text-neutral-600">
        <Link href="/tablero" className="font-semibold text-brand underline">
          Ver tablero honesto
        </Link>
      </footer>
    </main>
  );
}

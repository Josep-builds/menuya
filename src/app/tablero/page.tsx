import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tablero honesto · MenúYA",
  description: "Usuarios reales, fechas cumplidas y falladas, y la siguiente prueba de MenúYA.",
};

// Conteo manual, sin datos personales. Fuente: briefs Semana 13–17 y docs/SESSIONS.md.
const EMBUDO = [
  { t: "Desconocidos contactados", v: "0", n: "Meta: 10. Nadie fuera de mis amigos ha visto MenúYA." },
  { t: "Uso observado (entrevistas)", v: "2", n: "U1 y U2, amigos (cota superior). 2 nov, en persona, concepto + mockup." },
  { t: "Uso repetido", v: "0", n: "Nadie ha recibido dos listas." },
  { t: "Dispuestos a pagar", v: "2 «sí, si…»", n: "Respuesta hipotética de amigos. No cuenta (condición 5 del Blueprint)." },
  { t: "Pagos", v: "0", n: "Sin RFC ni link de Mercado Pago todavía." },
  { t: "Pruebas sintéticas", v: "3 rondas", n: "Persona «Karla», simulada. Etiquetada como simulación, no como usuario." },
];

const FECHAS = [
  { f: "10 nov", q: "Posts en grupos", r: "No se hizo", e: "Evitable" },
  { f: "19 nov", q: "Posts en grupos", r: "No se hizo", e: "Evitable" },
  { f: "30 nov", q: "3 desconocidos por grupo", r: "0", e: "Evitable" },
  { f: "2 dic", q: "3 entrevistas en persona", r: "0", e: "Justificado: estaba fuera de México" },
  { f: "5 dic / 2 dic", q: "Prueba del ticket con U2", r: "No se hizo (2 veces)", e: "Evitable: no requería desconocidos" },
];

export default function TableroPage() {
  return (
    <main className="flex flex-col gap-8 py-10">
      <header className="flex flex-col gap-2">
        <Link href="/" className="text-sm font-semibold uppercase tracking-wide text-brand">
          MenúYA
        </Link>
        <p className="text-sm text-neutral-500">Conteo manual · actualizado el 2 de diciembre de 2026</p>
        <h1 className="text-3xl font-bold leading-tight">Tablero honesto</h1>
        <p className="text-neutral-700">
          Lo que de verdad pasó, sin nombres. Los ceros son evidencia: dicen que no he probado MenúYA con
          desconocidos, no que el mercado lo rechazó.
        </p>
      </header>

      <section aria-label="Usuarios" className="grid grid-cols-2 gap-3">
        {EMBUDO.map((x) => (
          <div key={x.t} className="rounded-2xl border border-neutral-200 bg-white p-4">
            <p className="text-xs text-neutral-500">{x.t}</p>
            <p className="mt-1 text-2xl font-bold text-neutral-900">{x.v}</p>
            <p className="mt-1 text-xs text-neutral-600">{x.n}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Fechas que me puse</h2>
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white text-sm">
          {FECHAS.map((x) => (
            <div key={x.f + x.q} className="grid grid-cols-[4.5rem_1fr] gap-2 border-b border-neutral-100 p-3 last:border-0">
              <span className="font-semibold">{x.f}</span>
              <span>
                {x.q}: <b>{x.r}</b>
                <span className="block text-xs text-neutral-500">{x.e}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">La decisión que defendí (3 dic)</h2>
        <p className="text-neutral-700">
          Apliqué mi regla de la Semana 16 tal como la escribí: con menos de 3 entrevistas, la distribución sigue siendo
          la falla #1 y el grupo de 10 no arranca en enero. Arranca cuando se cumpla la regla, probablemente en febrero.
          No moví la fecha otra vez.
        </p>
      </section>

      <section className="rounded-2xl border-2 border-brand bg-white p-5">
        <h2 className="text-lg font-semibold">Siguiente prueba</h2>
        <ol className="mt-2 flex list-decimal flex-col gap-1 pl-5 text-neutral-700">
          <li>Prueba del ticket en Walmart con U2: comparar la lista contra un ticket real (±15%). Fecha por confirmar con U2; una vez agendada, no la cancelo solo.</li>
          <li>U1, U2 y 3 amigos más me presentan cada uno a un foráneo que yo no conozca.</li>
          <li>3 conversaciones en las semanas 2–3 de clases. Cuenta como «sí» un episodio real en los últimos 2 depósitos.</li>
        </ol>
        <p className="mt-3 text-sm text-neutral-600">
          Cambio de opinión: si llego a 3 desconocidos y 0–1 cuentan como «sí», el problema es la audiencia, no mi ejecución.
        </p>
      </section>

      <footer className="flex flex-col items-center gap-2 text-sm text-neutral-600">
        <Link href="/docs" className="font-semibold text-brand underline">
          Docs, shadow clause y V2
        </Link>
      </footer>
    </main>
  );
}

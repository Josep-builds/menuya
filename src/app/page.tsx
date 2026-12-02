import Link from "next/link";

const SECCIONES = [
  { href: "/quincena", t: "Producto", d: "Cómo funciona y el WhatsApp para apartar" },
  { href: "/pricing", t: "Precios y simulador", d: "Free $0 · Student $49 al mes" },
  { href: "/about", t: "Por qué $49", d: "Memo 10:1" },
  { href: "/entrar", t: "Demo de la app", d: "Entra con Google · datos de demostración" },
  { href: "/tablero", t: "Tablero honesto", d: "Usuarios reales, fechas cumplidas y falladas" },
  { href: "/docs", t: "Docs y bitácora", d: "Packet, shadow clause, prompts, pruebas, V2" },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col justify-center gap-8 py-12">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand">MenúYA</p>
      <h1 className="text-3xl font-bold leading-tight">
        Tu súper que te alcanza hasta tu siguiente depósito
      </h1>
      <p className="text-lg text-neutral-700">
        Dinos cuánto te llega y cada cuándo. Te mandamos por WhatsApp una lista con precios
        de Walmart que deja un 15% de colchón, para que no te quedes sin comida antes del
        siguiente depósito.
      </p>
      <Link
        href="/quincena"
        className="block w-full rounded-2xl bg-brand py-4 text-center text-lg font-semibold text-white hover:bg-brand-dark"
      >
        Empezar
      </Link>

      <nav aria-label="Todo MenúYA" className="grid grid-cols-2 gap-3">
        {SECCIONES.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="rounded-2xl border border-neutral-200 bg-white p-3 hover:border-brand"
          >
            <span className="block font-semibold text-neutral-900">{s.t}</span>
            <span className="block text-xs text-neutral-500">{s.d}</span>
          </Link>
        ))}
      </nav>

      <p className="text-center text-sm text-neutral-500">
        Versión de prueba · datos de demostración
      </p>
      <Link href="/privacidad" className="text-center text-sm text-neutral-600 underline">
        Aviso de privacidad
      </Link>
    </main>
  );
}

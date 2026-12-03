import { Link } from 'react-router'

function AboutPage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-lg shadow-slate-900/10">
      <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
        Página de prueba
      </p>
      <h1 className="mt-2 text-3xl font-bold">Acerca de</h1>
      <p className="mt-4 text-slate-600">
        Esta página solo sirve para comprobar que la navegación con React Router
        funciona. No contiene funcionalidades financieras.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
      >
        Volver al inicio
      </Link>
    </section>
  )
}

export default AboutPage

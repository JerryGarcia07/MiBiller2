import { Link } from 'react-router'

function HomePage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-lg shadow-slate-900/10">
      <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
        Personal Finance Manager
      </p>
      <h1 className="mt-2 text-3xl font-bold">Frontend listo</h1>
      <p className="mt-4 text-slate-600">
        React, TypeScript, Tailwind CSS y React Router están funcionando
        correctamente.
      </p>
      <p className="mt-2 text-sm text-slate-500">
        En las siguientes etapas construiremos aquí la interfaz del gestor
        financiero.
      </p>
      <Link
        to="/about"
        className="mt-6 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        Ir a la página de prueba
      </Link>
    </section>
  )
}

export default HomePage

import { NavLink, Outlet } from 'react-router'

function MainLayout() {
  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-50 text-blue-700'
        : 'text-slate-600 hover:bg-slate-100'
    }`

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-4">
          <NavLink
            to="/"
            className="text-xs font-semibold uppercase tracking-widest text-blue-600"
          >
            Personal Finance Manager
          </NavLink>
          <nav className="flex gap-1">
            <NavLink to="/" end className={linkClassName}>
              Inicio
            </NavLink>
            <NavLink to="/about" className={linkClassName}>
              Acerca de
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-12">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout

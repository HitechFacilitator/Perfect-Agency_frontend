import { Link } from 'react-router-dom'

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-[70svh] items-center justify-center px-6 py-16">
      <section className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Access Denied</p>
        <h1 className="mb-3 text-3xl font-extrabold text-slate-900">Unauthorized</h1>
        <p className="mb-8 text-sm leading-relaxed text-slate-500">
          This section is only available for authenticated client accounts.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            Go Home
          </Link>
          <Link
            to="/login"
            className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-100"
          >
            Login
          </Link>
        </div>
      </section>
    </main>
  )
}

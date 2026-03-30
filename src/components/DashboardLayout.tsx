import { motion } from 'motion/react'
import { useState, useEffect } from 'react'
import {
  BarChart3,
  Bell,
  CircleDollarSign,
  CreditCard,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Rocket,
  Search,
  ShoppingBag,
  User,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

const API_BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:4000'

type AuthUser = {
  name?: string
}

type NavigationItem = {
  label: string
  to: string
  icon: LucideIcon
  matchPrefixes: string[]
}

const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    label: 'Tableau de bord',
    to: '/client/dashboard',
    icon: LayoutDashboard,
    matchPrefixes: ['/client/dashboard', '/dashboard'],
  },
  {
    label: 'Campagnes',
    to: '/client/campaigns',
    icon: Rocket,
    matchPrefixes: ['/client/campaigns'],
  },
  {
    label: 'Formations',
    to: '/client/training-marketplace',
    icon: GraduationCap,
    matchPrefixes: ['/client/training-marketplace'],
  },
  {
    label: 'Services',
    to: '/client/marketplace',
    icon: ShoppingBag,
    matchPrefixes: ['/client/marketplace'],
  },
  {
    label: 'Analytique',
    to: '/client/analytics',
    icon: BarChart3,
    matchPrefixes: ['/client/analytics'],
  },
  {
    label: 'Finances',
    to: '/client/finance',
    icon: CircleDollarSign,
    matchPrefixes: ['/client/finance', '/client/billing'],
  },
  {
    label: 'Paiements',
    to: '/client/paiement',
    icon: CreditCard,
    matchPrefixes: ['/client/paiement', '/client/payment', '/client/payement'],
  },
  {
    label: 'Profil',
    to: '/client/profile',
    icon: User,
    matchPrefixes: ['/client/profile', '/client/account-settings'],
  },
]

function getStoredUser(): AuthUser | null {
  const rawUser = localStorage.getItem('auth_user') ?? sessionStorage.getItem('auth_user')

  if (!rawUser) {
    return null
  }

  try {
    return JSON.parse(rawUser) as AuthUser
  } catch {
    return null
  }
}

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/client/dashboard') || pathname.startsWith('/dashboard')) {
    return 'Tableau de bord client'
  }

  if (pathname.startsWith('/client/campaigns/new')) {
    return 'Création de campagne'
  }

  if (pathname.startsWith('/client/campaigns')) {
    return 'Gestion des campagnes'
  }

  if (pathname.startsWith('/client/marketplace')) {
    return 'Place de services'
  }

  if (pathname.startsWith('/client/training-marketplace')) {
    return 'Place de formation'
  }

  if (pathname.startsWith('/client/analytics')) {
    return 'Analytique'
  }

  if (pathname.startsWith('/client/finance') || pathname.startsWith('/client/billing')) {
    return 'Finances'
  }

  if (pathname.startsWith('/client/paiement') || pathname.startsWith('/client/payment') || pathname.startsWith('/client/payement')) {
    return 'Paiements'
  }

  if (pathname.startsWith('/client/profile') || pathname.startsWith('/client/account-settings')) {
    return 'Paramètres du compte'
  }

  return 'Espace client'
}

function getPageDescription(pathname: string): string {
  if (pathname.startsWith('/client/dashboard') || pathname.startsWith('/dashboard')) {
    return 'Suivez vos performances, campagnes et recommandations en temps réel.'
  }

  if (pathname.startsWith('/client/campaigns/new')) {
    return 'Configurez votre prochaine campagne en quelques étapes guidées.'
  }

  if (pathname.startsWith('/client/campaigns')) {
    return 'Pilotez vos campagnes actives, leur progression et leurs statuts.'
  }

  if (pathname.startsWith('/client/marketplace')) {
    return 'Parcourez et activez des services à la carte pour accélérer votre croissance.'
  }

  if (pathname.startsWith('/client/training-marketplace')) {
    return 'Développez les compétences de vos équipes avec nos parcours premium.'
  }

  if (pathname.startsWith('/client/analytics')) {
    return 'Visualisez vos KPI, performances média et services individuels.'
  }

  if (pathname.startsWith('/client/finance') || pathname.startsWith('/client/billing')) {
    return 'Consultez vos dépenses, transactions et documents financiers.'
  }

  if (pathname.startsWith('/client/paiement') || pathname.startsWith('/client/payment') || pathname.startsWith('/client/payement')) {
    return 'Finalisez vos paiements de manière sécurisée selon la méthode souhaitée.'
  }

  if (pathname.startsWith('/client/profile') || pathname.startsWith('/client/account-settings')) {
    return 'Mettez à jour votre profil, votre type de compte et votre sécurité.'
  }

  return 'Accédez à vos espaces de pilotage client.'
}

function isActivePath(pathname: string, prefixes: string[]): boolean {
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

export default function DashboardLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const user = getStoredUser()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const currentDateLabel = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      })
    } catch {
      // L'état local est supprimé même si l'API n'est pas disponible.
    } finally {
      localStorage.removeItem('auth_user')
      sessionStorage.removeItem('auth_user')
      navigate('/auth', { replace: true })
    }
  }

  return (
    <div className="flex min-h-screen bg-[#F5F7FA]">
      <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
        <div className="px-6 py-8">
          <div className="mb-2 flex items-center gap-3">
            <img
              src="/perfect-agency_logo.png"
              alt="Perfect Agency"
              className="h-9 w-9 rounded-lg bg-slate-100 object-cover"
            />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-900">Perfect Agency</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Espace client</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-2 pb-8">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon
            const active = isActivePath(location.pathname, item.matchPrefixes)

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-orange-50 text-brand-orange shadow-sm'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-slate-100 px-4 py-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-900"
          >
            <LogOut size={18} />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col relative">
        <header className="relative sticky top-0 z-20 overflow-hidden border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-8">
          <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-brand-orange/10 blur-2xl" />
          <div className="flex flex-wrap items-start justify-between gap-4">
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Espace client</p>
                <span className="rounded-full bg-orange-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-orange">Rôle client</span>
              </div>
              <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">{getPageTitle(location.pathname)}</h1>
              <p className="text-sm text-slate-500">{getPageDescription(location.pathname)}</p>
              <p className="text-[11px] font-semibold capitalize text-slate-400">{currentDateLabel}</p>
            </motion.div>

            <div className="flex items-center gap-3 sm:gap-4">
              <label className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="w-64 rounded-xl bg-slate-100 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none ring-brand-orange/20 transition focus:ring-2"
                />
              </label>

              <button
                type="button"
                className="rounded-lg p-2 text-slate-500 transition-all hover:bg-slate-100 hover:text-brand-orange"
              >
                <Bell size={18} />
              </button>
              <button
                type="button"
                className="rounded-lg p-2 text-slate-500 transition-all hover:bg-slate-100 hover:text-brand-orange"
              >
                <HelpCircle size={18} />
              </button>

              <Link
                to="/client/campaigns/new"
                className="hidden items-center gap-2 rounded-xl bg-brand-orange px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:scale-[1.02] hover:shadow-lg md:flex"
              >
                <Plus size={16} />
                Demander une campagne
              </Link>

              <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-1.5">
                <img
                  src="https://picsum.photos/seed/client-user/80/80"
                  alt="Profil client"
                  className="h-8 w-8 rounded-lg object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="hidden sm:block">
                  <p className="text-xs font-bold text-slate-900">{user?.name ?? 'Utilisateur client'}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Client</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="flex-1 p-4 sm:p-8">
          <Outlet />
        </section>

        {/* Mobile Sidebar Menu */}
        <button className="md:hidden fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl hover:shadow-primary/30 active:scale-95 transition-all" onClick={() => setMobileMenuOpen(true)}>
          <Menu size={24} />
        </button>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <>
            <div className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
            <motion.aside 
              initial={{ x: '100%' }}
              animate={mobileMenuOpen ? { x: 0 } : { x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="md:hidden fixed right-0 top-0 z-50 h-full w-80 bg-white shadow-2xl border-l border-slate-200"
            >
              <div className="flex items-center justify-between p-6 border-b border-slate-200">
                <h2 className="text-xl font-bold">Menu</h2>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
                {NAVIGATION_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className="flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-slate-50"
                      onClick={() => setMobileMenuOpen(false)}
                      style={({ isActive }) => ({
                        backgroundColor: isActive ? '#fef3c7' : 'transparent',
                        borderLeft: isActive ? '4px solid #f97316' : 'none',
                      })}
                    >
                      <Icon size={24} className="flex-shrink-0 text-slate-600" />
                      <span className="text-lg font-semibold text-slate-900">{item.label}</span>
                    </NavLink>
                  )
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </main>
    </div>
  )
}

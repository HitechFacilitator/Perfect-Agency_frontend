import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, BarChart3, Menu, Rocket, Sparkles, Target, TrendingUp, X } from 'lucide-react'
import { Search } from './Icons'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'text-orange-600 font-bold border-b-2 border-orange-600 transition-colors py-1'
    : 'text-zinc-500 font-medium hover:text-orange-600 transition-colors py-1'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false)
  const location = useLocation()
  const mobileNavItems = useMemo(
    () => [
      { to: '/', label: 'Accueil', subtitle: 'Vision globale', icon: Rocket, end: true },
      { to: '/services', label: 'Services', subtitle: 'Nos expertises', icon: BarChart3 },
      { to: '/why-us', label: 'Pourquoi nous', subtitle: 'Notre différence', icon: TrendingUp },
      { to: '/success-stories', label: 'Cas clients', subtitle: 'Résultats obtenus', icon: Target },
    ],
    [],
  )

  useEffect(() => {
    setMobileMenuOpen(false)
    setDesktopMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileMenuOpen && !desktopMenuOpen) {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen, desktopMenuOpen])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        setDesktopMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <header className="relative bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-zinc-200/50">
      <nav className="flex justify-between items-center w-full px-4 sm:px-6 py-4 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/perfect-agency_logo.png"
            alt="Logo Perfect Agency"
            className="h-10 w-auto object-contain"
          />
          <span className="hidden sm:block text-2xl font-black tracking-tight text-zinc-950 uppercase font-headline">
            Perfect Agency
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-4">
          <button
            type="button"
            onClick={() => setDesktopMenuOpen((previous) => !previous)}
            className={`group inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 border transition-all duration-300 ${
              desktopMenuOpen
                ? 'bg-zinc-900 text-white border-zinc-900 shadow-lg'
                : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300 hover:shadow-md'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-bold">Explorer</span>
            <ArrowRight
              className={`w-4 h-4 transition-transform duration-300 ${
                desktopMenuOpen ? 'rotate-90 translate-x-0.5' : 'group-hover:translate-x-0.5'
              }`}
            />
          </button>
          <NavLink to="/" end className={navLinkClass}>
            Accueil
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          <Search className="hidden md:block text-zinc-500 cursor-pointer w-5 h-5" />
          <Link
            to="/auth"
            className="hidden sm:inline-flex bg-zinc-950 text-white px-6 py-2 rounded-xl font-bold text-sm hover:translate-y-[-1px] hover:shadow-lg transition-all active:scale-95 duration-200"
          >
            Se Connecter
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((previous) => !previous)}
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 text-zinc-700 hover:bg-zinc-100 transition-colors shadow-sm"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {desktopMenuOpen && (
          <motion.div
            key="desktop-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="hidden md:block fixed inset-0 top-[81px] z-40 bg-zinc-950/35 backdrop-blur-sm"
            onClick={() => setDesktopMenuOpen(false)}
          >
            <motion.div
              initial={{ y: -14, opacity: 0, scale: 0.99 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -10, opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="max-w-6xl mx-auto px-6 pt-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative rounded-[30px] overflow-hidden border border-white/35 shadow-2xl bg-gradient-to-b from-zinc-50 via-white to-orange-50">
                <div className="absolute -top-20 -right-12 w-52 h-52 rounded-full bg-orange-200/60 blur-3xl" />
                <div className="absolute -bottom-20 -left-14 w-48 h-48 rounded-full bg-zinc-300/35 blur-3xl" />

                <div className="relative px-7 pt-6 pb-5 border-b border-zinc-200/70 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] font-black text-primary">Navigation premium</p>
                    <p className="text-zinc-600 text-sm mt-1">Accédez rapidement à chaque espace de la plateforme</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDesktopMenuOpen(false)}
                    className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 text-zinc-600 hover:bg-zinc-100 transition-colors"
                    aria-label="Fermer le menu desktop"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="relative p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {mobileNavItems.map((item, index) => (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.03 * index, duration: 0.22 }}
                      >
                        <NavLink
                          to={item.to}
                          end={item.end}
                          className={({ isActive }) =>
                            `group block rounded-2xl border transition-all ${
                              isActive
                                ? 'border-orange-300 bg-orange-50/70 shadow-sm'
                                : 'border-zinc-200/80 bg-white/85 hover:bg-white hover:shadow-md'
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <div className="flex items-center gap-4 px-5 py-4">
                              <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                  isActive ? 'kinetic-gradient text-white' : 'bg-zinc-100 text-zinc-600'
                                }`}
                              >
                                <item.icon className="w-5 h-5" />
                              </div>
                              <div className="flex-1">
                                <p className="text-base font-extrabold text-zinc-900">{item.label}</p>
                                <p className="text-sm text-zinc-500">{item.subtitle}</p>
                              </div>
                              <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                            </div>
                          )}
                        </NavLink>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14, duration: 0.2 }}
                    className="mt-5 rounded-2xl bg-zinc-900 text-white px-5 py-4 flex items-center justify-between"
                  >
                    <p className="text-sm text-zinc-200">
                      Besoin d'un accès client pour suivre vos performances en temps réel ?
                    </p>
                    <Link
                      to="/auth"
                      className="ml-4 kinetic-gradient px-5 py-2.5 rounded-xl font-extrabold text-sm whitespace-nowrap"
                    >
                      Se Connecter
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute inset-x-0 top-full z-40 bg-zinc-950/45 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ y: -18, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -12, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="h-[calc(100svh-76px)] overflow-y-auto px-4 py-4"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative mx-auto max-w-md rounded-3xl overflow-hidden border border-white/40 shadow-2xl bg-gradient-to-b from-zinc-50 via-white to-orange-50">
                <div className="absolute -top-20 -right-16 w-44 h-44 rounded-full bg-orange-200/60 blur-3xl" />
                <div className="absolute -bottom-24 -left-8 w-40 h-40 rounded-full bg-zinc-300/40 blur-3xl" />

                <div className="relative px-5 pt-5 pb-4 border-b border-zinc-200/70">
                  <p className="text-[10px] uppercase tracking-[0.24em] font-black text-primary">Navigation rapide</p>
                  <p className="text-zinc-600 text-sm mt-1">Choisissez votre prochaine destination</p>
                </div>

                <div className="relative p-4 space-y-3">
                  {mobileNavItems.map((item, index) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * index, duration: 0.22 }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          `group block rounded-2xl border transition-all ${
                            isActive
                              ? 'border-orange-300 bg-orange-50/70 shadow-sm'
                              : 'border-zinc-200/80 bg-white/80 hover:bg-white'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <div className="flex items-center gap-3 px-4 py-3">
                            <div
                              className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                                isActive ? 'kinetic-gradient text-white' : 'bg-zinc-100 text-zinc-600'
                              }`}
                            >
                              <item.icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-extrabold text-zinc-900">{item.label}</p>
                              <p className="text-xs text-zinc-500">{item.subtitle}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-primary transition-colors" />
                          </div>
                        )}
                      </NavLink>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16, duration: 0.22 }}
                    className="pt-1"
                  >
                    <Link
                      to="/auth"
                      className="block text-center kinetic-gradient text-white px-4 py-3 rounded-2xl font-extrabold tracking-wide shadow-lg shadow-primary/25"
                    >
                      Se Connecter
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

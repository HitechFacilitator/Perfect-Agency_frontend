import { motion } from 'motion/react'
import {
  ArrowRight,
  ChevronRight,
  DollarSign,
  ExternalLink,
  Plus,
  Rocket,
  Target,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type MetricCardProps = {
  title: string
  value: string
  change?: string
  icon: LucideIcon
  trend?: 'up' | 'down'
}

type ActivityRowProps = {
  name: string
  type: string
  status: 'ACTIF' | 'EN_PAUSE'
  budget: string
  progress: number
  icon: LucideIcon
}

function MetricCard({ title, value, change, icon: Icon, trend }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
    >
      <div className="absolute -bottom-4 -right-4 text-slate-900 opacity-5">
        <Icon size={120} />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{title}</span>
        <h3 className="text-4xl font-bold text-slate-900">{value}</h3>
      </div>
      {change ? (
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 text-[11px] font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-slate-400'}`}>
            {trend === 'up' ? <ArrowRight className="-rotate-45" size={12} /> : <Zap size={12} />}
            {change}
          </div>
        </div>
      ) : null}
    </motion.div>
  )
}

function ActivityRow({ name, type, status, budget, progress, icon: Icon }: ActivityRowProps) {
  const isActive = status === 'ACTIF'

  return (
    <tr className="border-b border-slate-50 transition-colors last:border-0 hover:bg-slate-50/50">
      <td className="px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
            <Icon size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-900">{name}</span>
            <span className="text-xs text-slate-400">{type}</span>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${isActive ? 'bg-orange-100 text-brand-orange' : 'bg-slate-100 text-slate-400'}`}>
          • {isActive ? 'ACTIF' : 'EN PAUSE'}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-col">
          <span className="text-sm font-bold text-slate-900">{budget}</span>
          <span className="text-[10px] uppercase tracking-tight text-slate-400">Budget mensuel</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex w-32 flex-col gap-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div className={`h-full rounded-full ${isActive ? 'bg-brand-orange' : 'bg-slate-300'}`} style={{ width: `${progress}%` }} />
          </div>
          <span className="text-[10px] font-bold text-slate-400">{progress}% livré</span>
        </div>
      </td>
      <td className="px-6 py-4 text-right">
        <button className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-bold text-slate-900 transition-colors hover:bg-slate-200">
          Voir détails
        </button>
      </td>
    </tr>
  )
}

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex w-full max-w-7xl flex-col gap-6 sm:gap-8">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Suivi de performance</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900">Dynamique de croissance</h2>
        </div>
        <Link
          to="/client/campaigns/new"
          className="flex items-center gap-3 rounded-xl bg-brand-orange px-6 py-4 font-bold text-white shadow-lg shadow-brand-orange/20 transition-transform hover:scale-105 active:scale-95"
        >
          <Plus size={20} />
          Demander une campagne
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <MetricCard title="Campagnes suivies" value="12" change="+2 vs le mois dernier" icon={Target} trend="up" />
        <MetricCard title="Campagnes actives" value="4" change="Diffusion en cours" icon={Zap} />
        <MetricCard title="Budget total alloué" value="9 120 000 XAF" change="ROAS moyen x4,2" icon={DollarSign} trend="up" />
      </div>

      <section className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
        <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-between border-b border-slate-50 p-4 sm:py-6">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">Activités suivies</h3>
          <button className="text-xs sm:text-sm font-bold text-brand-orange hover:underline h-10 px-4 min-w-[120px]">Voir toute l'activité</button>
        </div>
        {/* Mobile Cards */}
        <div className="sm:hidden p-4 space-y-4">
          <motion.div className="rounded-xl border bg-white/50 p-4 shadow-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-start gap-3 mb-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-100 text-slate-400">
                <Rocket size={18} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900 text-base mb-1">Solstice d'été 2024</h4>
                <p className="text-xs text-slate-400 mb-2">Notoriété de marque globale</p>
                <span className="rounded-full px-2 py-1 text-[10px] font-bold bg-orange-100 text-brand-orange">• ACTIF</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs mb-3">
              <div>
                <span className="font-bold text-slate-900">2 700 000 XAF</span>
                <p className="uppercase tracking-tight text-slate-400 text-[10px]">Budget mensuel</p>
              </div>
              <div className="flex flex-col gap-1">
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-orange rounded-full" style={{width: '65%'}}></div>
                </div>
                <span className="font-bold text-slate-400 text-[10px]">65% livré</span>
              </div>
            </div>
            <button className="w-full h-11 rounded-lg bg-slate-100 px-4 text-xs font-bold text-slate-900 transition-colors hover:bg-slate-200">
              Voir détails
            </button>
          </motion.div>
          <motion.div className="rounded-xl border bg-white/50 p-4 shadow-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{delay: 0.1}}>
            <div className="flex items-start gap-3 mb-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-100 text-slate-400">
                <Target size={18} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900 text-base mb-1">Retargeting: collection automne</h4>
                <p className="text-xs text-slate-400 mb-2">Génération de leads</p>
                <span className="rounded-full px-2 py-1 text-[10px] font-bold bg-slate-100 text-slate-400">• EN PAUSE</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs mb-3">
              <div>
                <span className="font-bold text-slate-900">1 320 000 XAF</span>
                <p className="uppercase tracking-tight text-slate-400 text-[10px]">Budget mensuel</p>
              </div>
              <div className="flex flex-col gap-1">
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-300 rounded-full" style={{width: '100%'}}></div>
                </div>
                <span className="font-bold text-slate-400 text-[10px]">100% livré</span>
              </div>
            </div>
            <button className="w-full h-11 rounded-lg bg-slate-100 px-4 text-xs font-bold text-slate-900 transition-colors hover:bg-slate-200">
              Voir détails
            </button>
          </motion.div>
        </div>
        {/* Desktop Table */}
        <div className="hidden sm:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-slate-900 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-white">
                  <th className="px-4 sm:px-6 py-3 text-left">Campagne</th>
                  <th className="px-4 sm:px-6 py-3 text-left">Statut</th>
                  <th className="px-4 sm:px-6 py-3 text-left">Budget</th>
                  <th className="px-4 sm:px-6 py-3 text-left">Progression</th>
                  <th className="px-4 sm:px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <ActivityRow
                  name="Solstice d'été 2024"
                  type="Notoriété de marque globale"
                  status="ACTIF"
                  budget="2 700 000 XAF"
                  progress={65}
                  icon={Rocket}
                />
                <ActivityRow
                  name="Retargeting: collection automne"
                  type="Génération de leads"
                  status="EN_PAUSE"
                  budget="1 320 000 XAF"
                  progress={100}
                  icon={Target}
                />
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <motion.div whileHover={{ y: -5 }} className="relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-brand-dark p-8 text-white">
          <div className="flex flex-col gap-2">
            <h3 className="text-3xl font-bold">Recommandation stratégique</h3>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Notre analyse recommande de déplacer 15% du budget &quot;Solstice d'été&quot; vers Instagram Reels pour améliorer l'engagement de près de 22%.
            </p>
          </div>
          <button className="w-fit rounded-xl border border-slate-700 px-6 py-3 text-sm font-bold transition-all hover:bg-white hover:text-brand-dark">
            Consulter la stratégie <ArrowRight className="ml-2 inline" size={16} />
          </button>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="flex flex-col gap-6 rounded-3xl bg-brand-orange p-8 text-white">
          <h3 className="text-3xl font-bold">Support agence</h3>
          <div className="flex items-center gap-4">
            <img
              src="https://picsum.photos/seed/sarah/100/100"
              alt="Sarah Jenkins"
              className="h-12 w-12 rounded-full border-2 border-white/20"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="font-bold">Sarah Jenkins</span>
              <span className="text-xs text-white/70">Votre partenaire stratégique dédié</span>
            </div>
          </div>
          <p className="text-sm italic leading-relaxed">
            &quot;Bonjour Alex. Vos campagnes progressent bien. Souhaitez-vous planifier un point pour le cadrage Q3 ?&quot;
          </p>
          <button className="w-fit rounded-xl bg-brand-dark px-8 py-3 font-bold text-white transition-transform hover:scale-105">
            Planifier un appel
          </button>
        </motion.div>
      </div>

      <footer className="mt-6 border-t border-slate-200 bg-white p-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <img
                src="/perfect-agency_logo.png"
                alt="Logo Perfect Agency"
                className="h-6 w-6 rounded bg-slate-100 object-cover"
              />
              <span className="font-bold text-slate-900">PERFECT AGENCY</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Un espace unifié pour suivre la croissance de votre marque avec des données claires et des recommandations concrètes.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Plateforme</span>
            <ul className="flex flex-col gap-2 text-xs font-medium text-slate-500">
              <li className="cursor-pointer hover:text-brand-orange">Hub de suivi</li>
              <li className="cursor-pointer hover:text-brand-orange">Analytique</li>
              <li className="cursor-pointer hover:text-brand-orange">Intégrations</li>
              <li className="cursor-pointer hover:text-brand-orange">Documentation technique</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Support</span>
            <ul className="flex flex-col gap-2 text-xs font-medium text-slate-500">
              <li className="cursor-pointer hover:text-brand-orange">Centre d'aide</li>
              <li className="cursor-pointer hover:text-brand-orange">Contacter le support</li>
              <li className="cursor-pointer hover:text-brand-orange">Communauté</li>
              <li className="cursor-pointer hover:text-brand-orange">Statut</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Légal</span>
            <ul className="flex flex-col gap-2 text-xs font-medium text-slate-500">
              <li className="cursor-pointer hover:text-brand-orange">Politique de confidentialité</li>
              <li className="cursor-pointer hover:text-brand-orange">Conditions d'utilisation</li>
              <li className="cursor-pointer hover:text-brand-orange">Sécurité</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl items-center justify-between border-t border-slate-100 pt-8 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <span>© 2026 Perfect Agency. Interface Espace Client.</span>
          <div className="flex items-center gap-4">
            <ExternalLink size={14} className="cursor-pointer hover:text-brand-orange" />
            <ChevronRight size={14} className="cursor-pointer hover:text-brand-orange" />
          </div>
        </div>
      </footer>
    </div>
  )
}

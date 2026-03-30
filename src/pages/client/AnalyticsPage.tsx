import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Eye,
  Image as ImageIcon,
  Info,
  MousePointerClick,
  Network,
  PlayCircle,
  Search,
  Share2,
  TrendingDown,
  TrendingUp,
  Type,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type TrendDirection = 'up' | 'down'
type ActiveTab = 'daily' | 'weekly' | 'monthly'
type ViewMode = 'campaign' | 'service'

type MetricCardProps = {
  icon: LucideIcon
  label: string
  value: string
  trend?: TrendDirection
  trendValue?: string
  isNegative?: boolean
}

const CHART_DATA = [
  { name: '1', value: 40 },
  { name: '2', value: 55 },
  { name: '3', value: 45 },
  { name: '4', value: 70 },
  { name: '5', value: 85 },
  { name: '6', value: 65 },
  { name: '7', value: 90 },
  { name: '8', value: 75 },
  { name: '9', value: 60 },
  { name: '10', value: 50 },
  { name: '11', value: 80 },
  { name: '12', value: 95 },
  { name: '13', value: 100 },
]

const TAB_OPTIONS: Array<{ key: ActiveTab; label: string }> = [
  { key: 'daily', label: 'Quotidien' },
  { key: 'weekly', label: 'Hebdomadaire' },
  { key: 'monthly', label: 'Mensuel' },
]

function classNames(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(' ')
}

function MetricCard({ icon: Icon, label, value, trend, trendValue, isNegative = false }: MetricCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-on-surface-variant/5 bg-surface-container-lowest p-6 shadow-sm">
      <div className="absolute -bottom-4 -right-4 opacity-5 transition-opacity group-hover:opacity-10">
        <Icon size={96} className="text-primary" />
      </div>
      <div className="mb-4 flex items-start justify-between">
        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <Icon size={20} />
        </div>
        {trendValue ? (
          <span
            className={classNames(
              'flex items-center rounded-full px-2 py-1 text-xs font-bold',
              isNegative ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600',
            )}
          >
            {trend === 'up' ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
            {trendValue}
          </span>
        ) : (
          <span className="rounded-full bg-surface-container px-2 py-1 text-xs font-bold text-on-surface-variant">Stable</span>
        )}
      </div>
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-on-surface-variant">{label}</p>
      <h3 className="text-3xl font-black font-headline">{value}</h3>
    </div>
  )
}

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('daily')
  const [viewMode, setViewMode] = useState<ViewMode>('campaign')

  const performanceData = useMemo(() => {
    const multiplier = activeTab === 'daily' ? 1 : activeTab === 'weekly' ? 0.78 : 0.62
    return CHART_DATA.map((item) => ({
      ...item,
      value: Math.max(8, Math.round(item.value * multiplier)),
    }))
  }, [activeTab])

  return (
    <section className="mx-auto w-full max-w-[1600px] space-y-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Pilotage performance</span>
          <h2 className="text-4xl font-extrabold leading-none tracking-tight text-on-surface font-headline">Centre analytique</h2>
        </div>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="flex rounded-xl border border-on-surface-variant/10 bg-surface-container-lowest p-1 shadow-sm">
            <button
              onClick={() => setViewMode('campaign')}
              className={`rounded-lg px-6 py-2.5 text-sm font-bold transition-all ${
                viewMode === 'campaign' ? 'bg-on-surface text-white' : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              Vue campagne
            </button>
            <button
              onClick={() => setViewMode('service')}
              className={`rounded-lg px-6 py-2.5 text-sm font-bold transition-all ${
                viewMode === 'service' ? 'bg-on-surface text-white' : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              Services individuels
            </button>
          </div>
          <div className="relative">
            <select className="min-w-[240px] appearance-none rounded-xl border-none bg-surface-container-lowest py-3.5 pl-5 pr-12 text-sm font-bold text-on-surface shadow-sm focus:ring-2 focus:ring-primary">
              <option>Master Hypercroissance T4</option>
              <option>Notoriété été</option>
              <option>Blitz Black Friday</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon={Eye} label="Impressions" value="2 840 122" trend="up" trendValue="12,5%" />
        <MetricCard icon={MousePointerClick} label="Clics" value="94 205" trend="up" trendValue="8,2%" />
        <MetricCard icon={CheckCircle2} label="Conversions" value="4 120" trend="down" trendValue="1,4%" isNegative />
        <MetricCard icon={CreditCard} label="Dépenses média" value="$54 820,00" />
      </div>

      <div className="rounded-xl border border-on-surface-variant/5 bg-surface-container-lowest p-8 shadow-sm">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h4 className="text-xl font-bold font-headline">Vélocité de performance</h4>
            <p className="text-sm text-on-surface-variant">Suivi consolidé des performances sur 4 canaux.</p>
          </div>
          <div className="flex gap-2 rounded-lg bg-surface-container-low p-1">
            {TAB_OPTIONS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={classNames(
                  'rounded-md px-4 py-1.5 text-xs font-bold transition-all',
                  activeTab === tab.key ? 'bg-white text-on-surface shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-[320px] w-full rounded-2xl border border-on-surface-variant/10 bg-surface p-4">
          <div className="flex h-full items-end gap-2">
            {performanceData.map((point, index) => {
              const isLast = index === performanceData.length - 1

              return (
                <div key={point.name} className="flex h-full flex-1 flex-col justify-end gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${point.value}%` }}
                    transition={{ duration: 0.5, delay: index * 0.02 }}
                    className={classNames('w-full rounded-t-md', isLast ? 'bg-primary' : 'bg-primary/25')}
                  />
                  <span className="text-center text-[10px] font-semibold text-on-surface-variant">{point.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {viewMode === 'campaign' ? (
        <>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <h3 className="text-2xl font-black font-headline">Services de la campagne</h3>
              <div className="h-px flex-grow bg-on-surface-variant/10"></div>
              <span className="rounded-full bg-surface-container px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                Lecture seule
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl bg-surface-container-low p-4">
                  <div className="flex items-center gap-3">
                    <div className="vibrant-gradient flex h-10 w-10 items-center justify-center rounded-lg text-white">
                      <Search size={20} />
                    </div>
                    <div>
                      <h5 className="text-lg font-bold">Domination SEO</h5>
                      <p className="text-xs font-medium text-on-surface-variant">8 mots-clés prioritaires suivis</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-surface-container-high px-2 py-1 text-[10px] font-bold uppercase text-on-surface-variant">
                      Aucun asset lié
                    </span>
                    <button className="flex items-center gap-1 text-sm font-bold text-primary hover:underline">
                      Détails
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-on-surface-variant/20 bg-surface-container-lowest/50 p-8">
                  <ImageIcon className="mb-2 h-8 w-8 text-on-surface-variant/40" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Mode monitoring : aucun asset public</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border-l-4 border-primary bg-surface-container-low p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="vibrant-gradient flex h-10 w-10 items-center justify-center rounded-lg text-white">
                      <Share2 size={20} />
                    </div>
                    <div>
                      <h5 className="text-lg font-bold">Commande social media</h5>
                      <p className="text-xs font-medium text-on-surface-variant">Budget Meta & LinkedIn consolidé</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-primary/10 px-2 py-1 text-[10px] font-bold uppercase text-primary">4 contenus actifs</span>
                    <button className="flex items-center gap-1 text-sm font-bold text-primary hover:underline">
                      Détails
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="group relative aspect-square overflow-hidden rounded-xl border border-on-surface-variant/10 shadow-sm">
                    <img
                      src="https://picsum.photos/seed/social/400/400"
                      alt="Publicité sociale"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/0"></div>
                    <div className="absolute left-2 top-2">
                      <span className="flex items-center gap-1 rounded bg-black/60 px-2 py-1 text-[9px] font-bold uppercase tracking-tighter text-white backdrop-blur-md">
                        <PlayCircle size={12} />
                        VIDÉO
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white">Meta-Vid-01</span>
                        <span className="rounded-full bg-green-500 px-2 py-0.5 text-[8px] font-black uppercase text-white">Actif</span>
                      </div>
                    </div>
                  </div>

                  <div className="group relative aspect-square overflow-hidden rounded-xl border border-on-surface-variant/10 shadow-sm">
                    <img
                      src="https://picsum.photos/seed/design/400/400"
                      alt="Création visuelle"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/0"></div>
                    <div className="absolute left-2 top-2">
                      <span className="flex items-center gap-1 rounded bg-black/60 px-2 py-1 text-[9px] font-bold uppercase tracking-tighter text-white backdrop-blur-md">
                        <ImageIcon size={12} />
                        IMAGE
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white">Static-B-04</span>
                        <span className="rounded-full bg-primary-container px-2 py-0.5 text-[8px] font-black uppercase text-white">Brouillon</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-xl border border-on-surface-variant/10 bg-surface-container-lowest p-4 shadow-sm">
                    <div className="absolute left-2 top-2">
                      <span className="flex items-center gap-1 rounded bg-surface-container-high px-2 py-1 text-[9px] font-bold uppercase tracking-tighter text-on-surface-variant">
                        <Type size={12} />
                        TEXTE
                      </span>
                    </div>
                    <div className="mt-6">
                      <p className="line-clamp-4 text-[11px] italic leading-relaxed text-on-surface">
                        &quot;Accélérez votre croissance T4 avec une activation intelligente des audiences à forte intention...&quot;
                      </p>
                    </div>
                    <div className="border-t border-on-surface-variant/10 pt-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Copy-Var-03</span>
                        <span className="rounded-full bg-green-500 px-2 py-0.5 text-[8px] font-black uppercase text-white">Actif</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-3xl border border-on-surface-variant/5 bg-surface-container-low p-8">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-on-surface p-3 text-white">
                  <Network size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-black tracking-tight font-headline">Nœuds de services externes</h4>
                  <p className="text-sm text-on-surface-variant">Services actifs hors périmètre de la campagne principale.</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 shadow-sm">
                <Info size={14} className="text-primary" />
                <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Accès client lecture seule</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-surface-container-lowest shadow-sm">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-on-surface text-[10px] font-bold uppercase tracking-widest text-white">
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Statut</th>
                    <th className="px-6 py-4">ROI</th>
                    <th className="px-6 py-4">Santé</th>
                    <th className="px-6 py-4 text-right">Détails</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-on-surface-variant/10">
                  <tr className="transition-colors hover:bg-surface-container-low">
                    <td className="px-6 py-5 font-bold text-on-surface">Automation e-mail</td>
                    <td className="px-6 py-5">
                      <span className="rounded-full bg-primary-container/20 px-3 py-1 text-[10px] font-black uppercase text-primary">En scaling</span>
                    </td>
                    <td className="px-6 py-5 font-bold font-headline">14,2x</td>
                    <td className="px-6 py-5">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-container">
                        <div className="h-full w-[92%] bg-green-500"></div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button className="rounded-lg p-2 text-primary transition-colors hover:bg-primary/10">
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-surface-container-low">
                    <td className="px-6 py-5 font-bold text-on-surface">Pack autorité de contenu</td>
                    <td className="px-6 py-5">
                      <span className="rounded-full bg-on-surface-variant/10 px-3 py-1 text-[10px] font-black uppercase text-on-surface-variant">En pause</span>
                    </td>
                    <td className="px-6 py-5 font-bold font-headline">--</td>
                    <td className="px-6 py-5">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-container">
                        <div className="h-full w-[0%] bg-on-surface-variant/30"></div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button className="rounded-lg p-2 text-primary transition-colors hover:bg-primary/10">
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="rounded-3xl border border-on-surface-variant/5 bg-surface-container-lowest p-8 shadow-sm">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="text-2xl font-black font-headline">Interface services individuels</h3>
              <p className="text-sm text-on-surface-variant">Suivez la performance de chaque service hors campagne globale.</p>
            </div>
            <Link
              to="/client/campaigns/new"
              className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]"
            >
              Demander une campagne liée
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl border border-surface-container bg-surface p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Service</p>
              <h4 className="mt-2 text-xl font-extrabold font-headline">Audit SEO technique</h4>
              <p className="mt-2 text-sm text-on-surface-variant">ROI moyen: <span className="font-bold text-green-600">6,8x</span></p>
            </div>
            <div className="rounded-xl border border-surface-container bg-surface p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Service</p>
              <h4 className="mt-2 text-xl font-extrabold font-headline">Pack contenu vidéo</h4>
              <p className="mt-2 text-sm text-on-surface-variant">ROI moyen: <span className="font-bold text-green-600">4,2x</span></p>
            </div>
            <div className="rounded-xl border border-surface-container bg-surface p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Service</p>
              <h4 className="mt-2 text-xl font-extrabold font-headline">Sprint CRO</h4>
              <p className="mt-2 text-sm text-on-surface-variant">ROI moyen: <span className="font-bold text-green-600">5,1x</span></p>
            </div>
            <div className="rounded-xl border border-surface-container bg-surface p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Service</p>
              <h4 className="mt-2 text-xl font-extrabold font-headline">Influence micro</h4>
              <p className="mt-2 text-sm text-on-surface-variant">ROI moyen: <span className="font-bold text-green-600">3,9x</span></p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-on-surface-variant/10">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-on-surface text-[10px] font-bold uppercase tracking-widest text-white">
                  <th className="px-6 py-4">Service individuel</th>
                  <th className="px-6 py-4">Canal</th>
                  <th className="px-6 py-4">ROI actuel</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-on-surface-variant/10 bg-white">
                {[
                  { service: 'Audit SEO technique', canal: 'Recherche', roi: '6,8x', statut: 'Actif' },
                  { service: 'Pack contenu vidéo', canal: 'Réseaux sociaux', roi: '4,2x', statut: 'Actif' },
                  { service: 'Sprint CRO', canal: 'Site web', roi: '5,1x', statut: 'En cours' },
                  { service: 'Pack influence', canal: 'Réseaux sociaux', roi: '3,9x', statut: 'En pause' },
                ].map((row) => (
                  <tr key={row.service} className="transition-colors hover:bg-surface-container-low/40">
                    <td className="px-6 py-5 font-bold text-on-surface">{row.service}</td>
                    <td className="px-6 py-5 text-sm text-on-surface-variant">{row.canal}</td>
                    <td className="px-6 py-5 font-black font-headline text-on-surface">{row.roi}</td>
                    <td className="px-6 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase ${
                          row.statut === 'Actif'
                            ? 'bg-green-100 text-green-700'
                            : row.statut === 'En cours'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-zinc-200 text-zinc-600'
                        }`}
                      >
                        {row.statut}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <Link
                        to="/client/campaigns/new"
                        className="rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white transition-all hover:bg-primary/90"
                      >
                        Créer campagne
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}

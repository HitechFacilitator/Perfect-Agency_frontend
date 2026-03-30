import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  MoreVertical,
  Plus,
  TrendingUp,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type CampaignStatus = 'active' | 'in_progress' | 'paid' | 'approved' | 'pending'
type CampaignFilter = 'all' | CampaignStatus

type Campaign = {
  id: string
  name: string
  description: string
  image: string
  startDate: string
  endDate: string
  remainingDays: string
  status: CampaignStatus
  performance: number
}

type StatsCardProps = {
  label: string
  value: string
  subtext?: string
  icon: LucideIcon
  trend?: string
  colorClass?: string
}

const CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    name: 'Pulse Été 2026',
    description: 'Notoriété omnicanale',
    image: 'https://picsum.photos/seed/summer/200/200',
    startDate: '15 juin',
    endDate: '30 août',
    remainingDays: '45 jours restants',
    status: 'active',
    performance: 78,
  },
  {
    id: '2',
    name: 'Refonte de marque Zenith',
    description: 'Phase de production de contenu',
    image: 'https://picsum.photos/seed/brand/200/200',
    startDate: '01 juillet',
    endDate: '15 septembre',
    remainingDays: 'Lancement imminent',
    status: 'in_progress',
    performance: 34,
  },
  {
    id: '3',
    name: 'Accélérateur FinTech',
    description: 'Génération de leads LinkedIn',
    image: 'https://picsum.photos/seed/fintech/200/200',
    startDate: '10 mai',
    endDate: '30 juin',
    remainingDays: 'Archivage dans 5 jours',
    status: 'paid',
    performance: 100,
  },
  {
    id: '4',
    name: 'Prospection Enterprise',
    description: 'Clients logistiques Tier 1',
    image: 'https://picsum.photos/seed/enterprise/200/200',
    startDate: '01 août',
    endDate: '31 octobre',
    remainingDays: 'Planifiée',
    status: 'approved',
    performance: 0,
  },
  {
    id: '5',
    name: 'Lancement Velocity X',
    description: 'Stratégie de préinscription',
    image: 'https://picsum.photos/seed/velocity/200/200',
    startDate: 'À définir',
    endDate: '',
    remainingDays: 'En revue',
    status: 'pending',
    performance: 0,
  },
]

const STATUS_STYLES: Record<CampaignStatus, string> = {
  active: 'bg-green-100 text-green-700',
  in_progress: 'bg-purple-100 text-purple-700',
  paid: 'bg-orange-100 text-orange-700',
  approved: 'bg-blue-100 text-blue-700',
  pending: 'bg-neutral-200 text-neutral-600',
}

const STATUS_LABELS: Record<CampaignStatus, string> = {
  active: 'Actif',
  in_progress: 'En cours',
  paid: 'Payée',
  approved: 'Approuvée',
  pending: 'En attente',
}

const FILTERS: Array<{ key: CampaignFilter; label: string }> = [
  { key: 'all', label: 'Toutes' },
  { key: 'active', label: 'Actives' },
  { key: 'in_progress', label: 'En cours' },
  { key: 'approved', label: 'Approuvées' },
  { key: 'pending', label: 'En attente' },
  { key: 'paid', label: 'Payées' },
]

function StatsCard({ label, value, subtext, icon: Icon, trend, colorClass }: StatsCardProps) {
  return (
    <div className={`group relative overflow-hidden rounded-xl bg-surface-container-lowest p-8 shadow-sm ${colorClass ?? ''}`}>
      <div className="relative z-10">
        <p className={`mb-1 text-xs font-bold uppercase tracking-widest ${trend ? 'text-primary' : 'text-neutral-400'}`}>
          {label}
        </p>
        <h3 className="mb-2 text-4xl font-extrabold text-on-surface">{value}</h3>
        {trend ? (
          <p className="flex items-center gap-1 text-xs font-bold text-primary">
            <TrendingUp size={12} />
            {trend}
          </p>
        ) : (
          <p className="text-xs font-bold text-neutral-400">{subtext}</p>
        )}
      </div>
      <div className="absolute -bottom-4 -right-4 opacity-5 transition-opacity group-hover:opacity-10">
        <Icon size={120} className="text-primary" />
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: CampaignStatus }) {
  return (
    <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-tighter ${STATUS_STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  )
}

export default function CampaignManagementPage() {
  const [activeFilter, setActiveFilter] = useState<CampaignFilter>('all')

  const filteredCampaigns = useMemo(() => {
    if (activeFilter === 'all') {
      return CAMPAIGNS
    }

    return CAMPAIGNS.filter((campaign) => campaign.status === activeFilter)
  }, [activeFilter])

  return (
    <section className="space-y-12">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-on-surface">Campagnes</h2>
          <p className="max-w-md font-medium text-on-surface-variant">
            Gérez et suivez vos campagnes actives pour piloter votre croissance avec précision.
          </p>
        </motion.div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-xl bg-surface-container-high px-6 py-3 font-bold text-on-surface transition-colors hover:bg-neutral-300">
            <BarChart3 size={16} />
            Filtrer
          </button>
          <Link
            to="/client/campaigns/new"
            className="flex items-center gap-2 rounded-xl bg-gradient-to-br from-primary to-primary-container px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:opacity-90">
            <Plus size={16} />
            Nouvelle campagne
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard label="Portée active" value="2,4M" trend="+12% vs mois dernier" icon={TrendingUp} />
        <StatsCard label="Montant dépensé" value="$142,8k" subtext="Allocation budget T3" icon={DollarSign} />
        <StatsCard
          label="Vitesse de conversion"
          value="4,2%"
          subtext="Tendance optimisée"
          icon={Zap}
          colorClass="border-l-4 border-primary"
        />
      </div>

        <div className="overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm">
        <div className="flex flex-col gap-4 border-b border-neutral-50 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:flex-row lg:items-center lg:justify-between">
          <h3 className="text-lg font-bold text-on-surface">Pipelines actifs</h3>
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`min-h-[38px] rounded-lg px-3 py-1 text-xs font-bold transition-all md:min-h-[44px] lg:px-4 ${
                  activeFilter === filter.key
                    ? 'bg-white text-on-surface shadow-sm'
                    : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden p-4 space-y-4">
          {filteredCampaigns.length === 0 ? (
            <div className="text-center py-12 text-sm font-semibold text-neutral-500">
              Aucune campagne ne correspond à ce filtre.
            </div>
          ) : (
            filteredCampaigns.map((campaign) => (
              <motion.div key={campaign.id} className="rounded-lg border bg-white p-6 shadow-sm hover:shadow-md transition-shadow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-neutral-100 overflow-hidden">
                    <img src={campaign.image} alt={campaign.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-on-surface text-lg mb-1 truncate">{campaign.name}</h4>
                    <p className="text-xs text-neutral-500 mb-3 line-clamp-2">{campaign.description}</p>
                    <StatusBadge status={campaign.status} />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 text-sm mb-4 p-3 bg-surface-container-low rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-500">Période:</span>
                    <span className="font-medium">{campaign.startDate} {campaign.endDate ? `- ${campaign.endDate}` : ''}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-500">Performance:</span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 bg-neutral-200 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${campaign.performance}%` }}></div>
                      </div>
                      <span className="font-bold text-xs">{campaign.performance}%</span>
                    </div>
                  </div>
                  <div className="text-xs text-neutral-400">{campaign.remainingDays}</div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 h-12 rounded-lg bg-surface-container px-4 text-sm font-bold text-on-surface transition-colors hover:bg-outline/10">
                    Détails
                  </button>
                  <button className="flex items-center gap-1 h-12 px-4 rounded-lg text-neutral-400 hover:bg-neutral-100 transition-colors">
                    <MoreVertical size={18} />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden sm:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-surface-container-low/50">
                  <th className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-on-surface">Détails campagne</th>
                  <th className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-on-surface">Période</th>
                  <th className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-on-surface">Statut</th>
                  <th className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-on-surface">Performance</th>
                  <th className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 text-right text-[10px] sm:text-xs font-bold uppercase tracking-wider text-on-surface">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="transition-colors hover:bg-neutral-50/50">
                    <td className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                          <img
                            src={campaign.image}
                            alt={campaign.name}
                            className="h-full w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-on-surface truncate">{campaign.name}</p>
                          <p className="text-xs text-neutral-500 line-clamp-2">{campaign.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
                      <p className="text-sm font-medium text-on-surface">
                        {campaign.startDate} {campaign.endDate ? `- ${campaign.endDate}` : ''}
                      </p>
                      <p className="text-[10px] text-neutral-400">{campaign.remainingDays}</p>
                    </td>
                    <td className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
                      <StatusBadge status={campaign.status} />
                    </td>
                    <td className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 max-w-[100px] flex-grow overflow-hidden rounded-full bg-neutral-100">
                          <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${campaign.performance}%` }}></div>
                        </div>
                        <span className="text-xs font-bold text-on-surface">{campaign.performance}%</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-right">
                      <button className="min-h-[38px] rounded-lg p-2 text-neutral-400 transition-colors hover:bg-neutral-100 flex items-center justify-center">
                        <MoreVertical size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-neutral-50 bg-surface-container-low/30 px-8 py-4">
          <p className="text-xs font-medium text-neutral-500">
            Affichage de {filteredCampaigns.length} sur {CAMPAIGNS.length} campagnes
          </p>
          <div className="flex items-center gap-2">
            <button className="rounded-lg p-2 transition-colors hover:bg-neutral-100 disabled:opacity-30" disabled>
              <ChevronLeft size={16} />
            </button>
            <span className="rounded-md bg-white px-3 py-1 text-xs font-bold shadow-sm">1</span>
            <button className="rounded-lg p-2 transition-colors hover:bg-neutral-100">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-12 border-t border-neutral-100 pt-12 md:flex-row">
        <div className="md:w-1/3">
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary">Vue stratégique</h4>
          <p className="text-sm leading-relaxed text-on-surface-variant">
            La vélocité de campagne a augmenté de 14% depuis l'activation du dernier lot d'optimisations. Toutes les campagnes actives restent dans les seuils budgétaires.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3 md:w-2/3">
          <div>
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-neutral-400">Support agence</p>
            <a href="#" className="mb-1 block text-xs font-bold text-on-surface transition-colors hover:text-primary">
              Guides de pilotage
            </a>
            <a href="#" className="block text-xs font-bold text-on-surface transition-colors hover:text-primary">
              Documentation technique
            </a>
          </div>
          <div>
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-neutral-400">Statut plateforme</p>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
              <span className="text-xs font-bold text-on-surface">Tous les systèmes sont opérationnels</span>
            </div>
          </div>
        </div>
      </div>

      <Link
        to="/client/campaigns/new"
        className="fixed bottom-8 right-8 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl transition-all hover:scale-110 active:scale-95"
      >
        <Plus size={28} />
      </Link>
    </section>
  )
}

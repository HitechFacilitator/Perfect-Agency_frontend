import { motion } from 'motion/react'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Download,
  Filter,
  GraduationCap,
  Hourglass,
  Megaphone,
  MoreVertical,
  MousePointer2,
  Palette,
  RefreshCw,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type TransactionType = 'campaign' | 'training' | 'service' | 'failed'
type TransactionStatus = 'completed' | 'pending' | 'failed'
type TransactionMethod = 'carte' | 'momo'

type MetricCardProps = {
  title: string
  value: string
  trend: string
  trendIcon?: LucideIcon
  colorClass?: string
  bgIcon?: LucideIcon
}

type TransactionRowProps = {
  date: string
  item: string
  type: TransactionType
  icon: LucideIcon
  amount: string
  method: TransactionMethod
  refCode: string
  status: TransactionStatus
  actionIcon: LucideIcon
  isAlternate?: boolean
}

const STATUS_LABEL: Record<TransactionStatus, string> = {
  completed: 'Validée',
  pending: 'En attente',
  failed: 'Échouée',
}

const METHOD_LABEL: Record<TransactionMethod, string> = {
  carte: 'Carte',
  momo: 'MoMo',
}

function MetricCard({ title, value, trend, trendIcon: TrendIcon, colorClass, bgIcon: BgIcon }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative overflow-hidden rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-8 shadow-sm"
    >
      <div className="relative z-10">
        <p className={`mb-4 text-[10px] font-bold uppercase tracking-widest ${colorClass ?? 'text-on-surface-variant'}`}>{title}</p>
        <h3 className="mb-2 text-4xl font-extrabold tracking-tight text-on-primary-fixed">{value}</h3>
        <div className={`flex items-center text-sm font-bold ${colorClass ?? 'text-primary'}`}>
          {TrendIcon ? <TrendIcon className="mr-1 h-4 w-4" /> : null}
          {trend}
        </div>
      </div>
      {BgIcon ? <BgIcon className="pointer-events-none absolute -bottom-4 -right-4 h-32 w-32 text-primary/5" /> : null}
    </motion.div>
  )
}

function TransactionRow({
  date,
  item,
  type,
  icon: Icon,
  amount,
  method,
  refCode,
  status,
  actionIcon: ActionIcon,
  isAlternate = false,
}: TransactionRowProps) {
  return (
    <tr className={`group transition-colors ${isAlternate ? 'bg-surface-container-low/50' : 'hover:bg-surface-container-low/30'}`}>
      <td className="px-8 py-6 text-sm font-medium text-on-surface">{date}</td>
      <td className="px-8 py-6">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
              type === 'campaign'
                ? 'bg-primary/10 text-primary'
                : type === 'training'
                  ? 'bg-tertiary/10 text-tertiary'
                  : type === 'service'
                    ? 'bg-secondary/10 text-secondary'
                    : 'bg-error/10 text-error'
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold">{item}</span>
        </div>
      </td>
      <td className="px-8 py-6 text-sm font-bold text-on-primary-fixed">{amount}</td>
      <td className="px-8 py-6">
        <div className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant">
          <CreditCard className="h-3.5 w-3.5" />
          {METHOD_LABEL[method]}
        </div>
      </td>
      <td className="px-8 py-6 font-mono text-xs text-outline-variant">{refCode}</td>
      <td className="px-8 py-6">
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
            status === 'completed'
              ? 'bg-primary-container/20 text-primary'
              : status === 'pending'
                ? 'bg-tertiary-container/30 text-tertiary'
                : 'bg-error-container/20 text-error'
          }`}
        >
          {STATUS_LABEL[status]}
        </span>
      </td>
      <td className="px-8 py-6 text-right">
        <button
          className={`${
            status === 'failed' ? 'text-error' : status === 'pending' ? 'cursor-not-allowed text-outline-variant' : 'text-primary'
          } transition-opacity hover:opacity-80`}
        >
          <ActionIcon className="h-5 w-5" />
        </button>
      </td>
    </tr>
  )
}

export default function FinancePage() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 w-full max-w-7xl space-y-8 sm:space-y-12">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="mb-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-on-primary-fixed">Finance & facturation</h2>
          <p className="font-medium text-sm sm:text-base text-on-surface-variant">Suivez vos dépenses, vos paiements et l'historique complet des transactions.</p>
        </div>
        <div className="flex gap-4">
          <button className="rounded-xl bg-surface-container-high px-6 py-2.5 text-sm font-semibold text-on-primary-fixed transition-opacity hover:opacity-80">
            Exporter le rapport
          </button>
          <Link
            to="/client/paiement"
            className="flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-xl shadow-primary/20 transition-opacity hover:opacity-90"
          >
            <CreditCard className="h-4 w-4" />
            Ouvrir la page de paiement
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <MetricCard
          title="Dépenses totales"
          value="81 325 000 FCFA"
          trend="+12,5% vs mois dernier"
          trendIcon={TrendingUp}
          bgIcon={TrendingUp}
        />
        <MetricCard
          title="Paiements en attente"
          value="7 060 000 FCFA"
          trend="3 factures à valider"
          trendIcon={Clock}
          colorClass="text-tertiary"
        />
        <MetricCard
          title="Transactions échouées"
          value="0 FCFA"
          trend="Aucun échec sur les 30 derniers jours"
          trendIcon={CheckCircle2}
          colorClass="text-on-surface-variant"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-outline-variant/10 bg-surface-container-lowest shadow-sm">
        <div className="flex items-center justify-between border-b border-outline-variant/5 px-8 py-6">
          <h3 className="text-xl font-bold tracking-tight">Historique des transactions</h3>
          <button className="rounded-lg p-2 transition-colors hover:bg-surface-container-low">
            <Filter className="h-5 w-5 text-on-surface-variant" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-on-primary-fixed text-[10px] font-bold uppercase tracking-widest text-white">
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Prestation</th>
                <th className="px-8 py-4">Montant</th>
                <th className="px-8 py-4">Méthode</th>
                <th className="px-8 py-4">Référence</th>
                <th className="px-8 py-4">Statut</th>
                <th className="px-8 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              <TransactionRow
                date="24 oct. 2025"
                item="Campagne : Croissance T4"
                type="campaign"
                icon={MousePointer2}
                amount="2 560 000 FCFA"
                method="carte"
                refCode="TXN-882190-X"
                status="completed"
                actionIcon={Download}
              />
              <TransactionRow
                date="22 oct. 2025"
                item="Formation : SEO Masterclass"
                type="training"
                icon={GraduationCap}
                amount="685 000 FCFA"
                method="momo"
                refCode="TXN-551023-P"
                status="pending"
                actionIcon={Hourglass}
                isAlternate
              />
              <TransactionRow
                date="20 oct. 2025"
                item="Service : Audit de marque"
                type="service"
                icon={Palette}
                amount="1 620 000 FCFA"
                method="carte"
                refCode="TXN-990124-C"
                status="completed"
                actionIcon={Download}
              />
              <TransactionRow
                date="18 oct. 2025"
                item="Campagne : TikTok Pulse"
                type="failed"
                icon={Megaphone}
                amount="290 000 FCFA"
                method="momo"
                refCode="TXN-112233-F"
                status="failed"
                actionIcon={RefreshCw}
                isAlternate
              />
              <TransactionRow
                date="15 oct. 2025"
                item="Campagne : Retargeting Meta"
                type="campaign"
                icon={MousePointer2}
                amount="5 080 000 FCFA"
                method="carte"
                refCode="TXN-442291-M"
                status="completed"
                actionIcon={Download}
              />
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between bg-surface-container-low/30 px-8 py-4 text-xs font-medium text-on-surface-variant">
          <span>Affichage de 5 transactions sur 124</span>
          <div className="flex gap-4">
            <button className="flex items-center gap-1 font-bold uppercase tracking-wider transition-colors hover:text-primary">
              <ChevronLeft className="h-4 w-4" /> Précédent
            </button>
            <button className="flex items-center gap-1 font-bold uppercase tracking-wider transition-colors hover:text-primary">
              Suivant <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-xl border border-outline-variant/10 bg-surface-container-lowest p-8 shadow-sm">
          <div className="mb-8 flex items-center justify-between">
            <h4 className="text-lg font-bold tracking-tight">Moyens de paiement enregistrés</h4>
            <button className="text-sm font-bold text-primary transition-opacity hover:opacity-80">+ Ajouter</button>
          </div>
          <div className="space-y-4">
            <div className="group flex cursor-pointer items-center justify-between rounded-xl border border-outline-variant/10 p-4 transition-colors hover:bg-surface-container-low">
              <div className="flex items-center gap-4">
                <div className="flex h-8 w-12 items-center justify-center rounded bg-on-primary-fixed text-[10px] font-bold text-white">
                  VISA
                </div>
                <div>
                  <p className="text-sm font-bold">•••• •••• •••• 4242</p>
                  <p className="text-xs text-on-surface-variant">Expire le 12/25</p>
                </div>
              </div>
              <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase text-primary">Principale</span>
            </div>
            <div className="group flex cursor-pointer items-center justify-between rounded-xl border border-outline-variant/10 p-4 transition-colors hover:bg-surface-container-low">
              <div className="flex items-center gap-4">
                <div className="flex h-8 w-12 items-center justify-center rounded bg-primary text-[10px] font-bold text-white">MOMO</div>
                <div>
                  <p className="text-sm font-bold">+237 ••• ••• 8822</p>
                  <p className="text-xs text-on-surface-variant">Enregistré au nom de John Doe</p>
                </div>
              </div>
              <button className="text-on-surface-variant transition-colors hover:text-on-surface">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-on-primary-fixed p-8 text-white shadow-xl">
          <div className="relative z-10 flex h-full flex-col">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary-container">Forfait en cours</p>
                <h4 className="text-2xl font-extrabold tracking-tight">Agence Entreprise</h4>
              </div>
              <span className="rounded-lg bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest">Actif</span>
            </div>

            <div className="mb-auto py-4">
              <p className="mb-1 text-4xl font-extrabold">
                745 000 FCFA<span className="ml-1 text-sm font-normal text-outline-variant">/mois</span>
              </p>
              <p className="text-sm text-outline-variant">Prochain cycle de facturation : 12 nov. 2025</p>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-6">
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest transition-colors hover:text-primary-container">
                Changer de forfait
              </a>
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest transition-colors hover:text-primary-container">
                Gérer les options
              </a>
            </div>
          </div>

          <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-primary opacity-20 blur-3xl"></div>
        </div>
      </div>
    </section>
  )
}

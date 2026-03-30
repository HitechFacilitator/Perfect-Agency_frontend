import { type ReactNode, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Info,
  Mail,
  MousePointerClick,
  Newspaper,
  Search,
  Share2,
} from 'lucide-react'

type Service = {
  id: string
  title: string
  description: string
  icon: ReactNode
  tags: string[]
}

const SERVICES: Service[] = [
  {
    id: 'seo',
    title: 'Optimisation SEO',
    description: 'Dominez la première page grâce à un SEO technique orienté intention et des clusters de contenu.',
    icon: <Search className="h-6 w-6" />,
    tags: ['Technique', 'Liens entrants'],
  },
  {
    id: 'social',
    title: 'Pilotage social media',
    description: 'Stratégie de contenu à fort engagement sur LinkedIn, Instagram et X/Twitter.',
    icon: <Share2 className="h-6 w-6" />,
    tags: ['Croissance virale'],
  },
  {
    id: 'ppc',
    title: 'Performance publicitaire',
    description: 'Accélération via Meta, Google Ads et placements programmatiques.',
    icon: <MousePointerClick className="h-6 w-6" />,
    tags: ['Conversion'],
  },
  {
    id: 'email',
    title: 'Cycle de vie marketing',
    description: 'Séquences automatisées de nurturing pour transformer vos leads en ambassadeurs.',
    icon: <Mail className="h-6 w-6" />,
    tags: ['Rétention'],
  },
  {
    id: 'content',
    title: 'Moteur de contenu',
    description: 'Articles premium, livres blancs et scripts pensés pour renforcer votre autorité.',
    icon: <FileText className="h-6 w-6" />,
    tags: ['Éditorial'],
  },
  {
    id: 'pr',
    title: 'Relations publiques',
    description: 'Placement média stratégique et gestion de réputation pour leaders de marché.',
    icon: <Newspaper className="h-6 w-6" />,
    tags: ['Autorité'],
  },
]

function Step({
  number,
  label,
  active = false,
  disabled = false,
}: {
  number: string
  label: string
  active?: boolean
  disabled?: boolean
}) {
  return (
    <div className={`flex items-center gap-2 ${disabled ? 'opacity-40' : ''}`}>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
          active ? 'bg-primary text-white' : 'bg-neutral-200 text-neutral-600'
        }`}
      >
        {number}
      </span>
      <span className={`text-sm font-bold ${active ? 'text-neutral-900' : 'text-neutral-400'}`}>{label}</span>
    </div>
  )
}

function ServiceCard({
  service,
  selected,
  onClick,
  index,
}: {
  service: Service
  selected: boolean
  onClick: () => void
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className={`group relative cursor-pointer overflow-hidden rounded-xl border-2 bg-surface-container-lowest p-8 transition-all duration-300 ${
        selected ? 'orange-glow scale-[1.02] border-primary' : 'border-transparent hover:border-outline-variant'
      }`}
    >
      <div className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 opacity-5 transition-transform group-hover:scale-110">
        {service.icon}
      </div>

      <div className="mb-6 flex items-start justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-lg transition-colors ${
            selected ? 'bg-primary-container/20 text-primary' : 'bg-surface-container-high text-on-surface-variant'
          }`}
        >
          {service.icon}
        </div>
        <div
          className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all ${
            selected ? 'border-primary bg-primary' : 'border-outline-variant'
          }`}
        >
          {selected && <Check className="h-4 w-4 text-white" />}
        </div>
      </div>

      <h3 className="mb-2 text-xl font-bold font-headline">{service.title}</h3>
      <p className="mb-6 text-sm leading-relaxed text-on-surface-variant">{service.description}</p>

      <div className="flex items-center gap-2">
        {service.tags.map((tag) => (
          <span key={tag} className="rounded bg-surface-container px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function CampaignBuilderPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>(['seo'])

  const toggleService = (id: string) => {
    setSelectedServices((previous) =>
      previous.includes(id) ? previous.filter((serviceId) => serviceId !== id) : [...previous, id],
    )
  }

  const isComplete = selectedServices.length >= 2

  return (
    <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-4 sm:py-6 lg:py-8">
      <div className="mb-12">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary">Créateur de campagne</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-neutral-900 font-headline">Configuration de croissance</h2>
          </div>
          <div className="flex items-center gap-4">
            <Step number="01" label="Informations" />
            <div className="h-px w-8 bg-neutral-200" />
            <Step number="02" label="Services" active />
            <div className="h-px w-8 bg-neutral-200" />
            <Step number="03" label="Validation" disabled />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-4 rounded-xl border-l-4 border-primary-container bg-primary-container/10 p-6"
        >
          <Info className="shrink-0 text-primary-container" size={24} />
          <div>
            <p className="font-bold text-primary">Définissez votre mix de croissance</p>
            <p className="text-sm text-on-surface-variant">
              Sélectionnez au moins 2 services pour continuer. Les campagnes multi-canales génèrent en moyenne 40% de ROI en plus.
            </p>
          </div>
        </motion.div>
      </div>

      <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            selected={selectedServices.includes(service.id)}
            onClick={() => toggleService(service.id)}
            index={index}
          />
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-neutral-200 pt-12">
        <button className="flex items-center gap-2 rounded-xl px-6 py-3 font-bold text-neutral-600 transition-all hover:bg-neutral-100">
          <ArrowLeft size={18} />
          Étape précédente
        </button>
        <div className="flex items-center gap-6">
          <div className="hidden text-right sm:block">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Sélection</p>
            <p className="text-sm font-bold">{selectedServices.length} / 2 requis</p>
          </div>
          <button
            disabled={!isComplete}
            className={`flex items-center gap-2 rounded-xl px-10 py-4 font-extrabold transition-all ${
              isComplete
                ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]'
                : 'cursor-not-allowed bg-surface-container-high text-neutral-400'
            }`}
          >
            Finaliser la configuration
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="pointer-events-none fixed bottom-0 right-0 z-0 p-12 opacity-10">
        <svg width="400" height="200" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 200C50 180 100 120 150 140C200 160 250 80 300 100C350 120 400 0 400 0"
            stroke="url(#campaign-builder-gradient)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="campaign-builder-gradient" x1="0" y1="200" x2="400" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9E3C00" />
              <stop offset="1" stopColor="#FF7936" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  )
}

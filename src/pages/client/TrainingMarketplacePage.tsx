import { motion } from 'motion/react'
import {
  ArrowRight,
  BarChart,
  Clock,
  Compass,
  GraduationCap,
  Play,
  Rocket,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type CourseLevel = 'intermediaire' | 'expert' | 'avance' | 'executive'

type Course = {
  id: string
  title: string
  price: number
  description: string
  image: string
  badge: string
  hours: number
  hasCertificate: boolean
  level: CourseLevel
  statsLabel?: string
}

type Enrollment = {
  id: string
  title: string
  progress: number
  moduleInfo: string
  icon: 'rocket' | 'chart'
  color: 'orange' | 'primary'
}

const LEVEL_LABEL: Record<CourseLevel, string> = {
  intermediaire: 'Intermédiaire',
  expert: 'Expert',
  avance: 'Avancé',
  executive: 'Exécutif',
}

const ACTIVE_ENROLLMENTS: Enrollment[] = [
  {
    id: '1',
    title: 'Fondamentaux du Growth Hacking',
    progress: 35,
    moduleInfo: 'Module 4 sur 12',
    icon: 'rocket',
    color: 'orange',
  },
  {
    id: '2',
    title: 'Visualisation de données avancée',
    progress: 82,
    moduleInfo: 'Module 8 sur 10',
    icon: 'chart',
    color: 'primary',
  },
]

const COURSES: Course[] = [
  {
    id: '1',
    title: 'Domination Meta Ads',
    price: 499,
    description: 'Maîtrisez les campagnes social ads orientées conversion pour accélérer la croissance de vos comptes clients.',
    image: 'https://picsum.photos/seed/meta-ads/600/400',
    badge: 'Exclusif',
    hours: 14,
    hasCertificate: true,
    level: 'expert',
  },
  {
    id: '2',
    title: 'Maîtrise SEO pour décideurs',
    price: 899,
    description: 'Apprenez à piloter une stratégie SEO à l’échelle de l’entreprise et à structurer vos équipes de performance organique.',
    image: 'https://picsum.photos/seed/seo/600/400',
    badge: 'Direction',
    hours: 8,
    hasCertificate: false,
    level: 'executive',
    statsLabel: 'Coaching 1:1',
  },
  {
    id: '3',
    title: 'Accélération ventes B2B',
    price: 1250,
    description: 'Réduisez votre cycle commercial avec des méthodes concrètes pour structurer l’acquisition de comptes à forte valeur.',
    image: 'https://picsum.photos/seed/sales/600/400',
    badge: 'Vente',
    hours: 20,
    hasCertificate: true,
    level: 'avance',
    statsLabel: 'Atelier',
  },
]

function EnrollmentCard({ enrollment }: { enrollment: Enrollment }) {
  const Icon = enrollment.icon === 'rocket' ? Rocket : BarChart

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-6 rounded-xl border-l-4 bg-white p-6 shadow-sm ${enrollment.color === 'primary' ? 'border-primary' : 'border-transparent'}`}
    >
      <div
        className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-lg ${
          enrollment.color === 'primary' ? 'bg-surface-container-high text-primary' : 'bg-primary-container text-white'
        }`}
      >
        <Icon className="h-10 w-10" />
      </div>

      <div className="flex-1">
        <h4 className="mb-1 text-lg font-bold">{enrollment.title}</h4>
        <div className="mb-2 flex justify-between text-xs font-semibold">
          <span className="text-on-surface-variant">{enrollment.moduleInfo}</span>
          <span className="text-primary">{enrollment.progress}% terminé</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-high">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${enrollment.progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-primary"
          />
        </div>
      </div>

      <button
        className={`rounded-full p-3 transition-colors ${
          enrollment.color === 'primary' ? 'bg-primary text-white hover:opacity-90' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
        }`}
      >
        <Play className="h-5 w-5 fill-current" />
      </button>
    </motion.div>
  )
}

function CourseCard({ course }: { course: Course }) {
  const StatsIcon: LucideIcon = course.statsLabel === 'Atelier' ? Users : course.level === 'avance' ? Zap : TrendingUp

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:shadow-md"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
          {course.badge}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h4 className="text-xl font-bold leading-tight font-headline">{course.title}</h4>
          <span className="text-xl font-black text-primary">{course.price}€</span>
        </div>

        <p className="mb-6 flex-1 text-sm leading-relaxed text-on-surface-variant">{course.description}</p>

        <div className="mb-6 flex items-center gap-4 border-y border-surface-container py-4">
          <div className="flex items-center text-xs font-semibold text-on-surface">
            <Clock className="mr-1 h-4 w-4 text-primary" />
            {course.hours} heures
          </div>
          <div className="flex items-center text-xs font-semibold text-on-surface">
            <GraduationCap className="mr-1 h-4 w-4 text-primary" />
            {course.statsLabel || (course.hasCertificate ? 'Certificat' : 'Sans certificat')}
          </div>
          <div className="flex items-center text-xs font-semibold text-on-surface">
            <StatsIcon className="mr-1 h-4 w-4 text-primary" />
            {LEVEL_LABEL[course.level]}
          </div>
        </div>

        <button className="w-full rounded-lg bg-gradient-to-r from-primary to-primary-container py-3 font-bold text-white transition-all hover:opacity-90 hover:shadow-lg">
          S'inscrire maintenant
        </button>
      </div>
    </motion.div>
  )
}

function CTASection() {
  return (
    <section className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
      <div className="group relative overflow-hidden rounded-xl bg-surface-container p-10 md:col-span-2">
        <div className="relative z-10">
          <h4 className="mb-4 text-3xl font-extrabold font-headline">Demander un parcours sur mesure</h4>
          <p className="mb-8 max-w-md text-on-surface-variant">
            Besoin d'un programme spécifique pour une équipe entière ? Nous créons des parcours personnalisés pour les agences en croissance.
          </p>
          <Link
            to="/client/campaigns/new"
            className="inline-flex rounded-lg bg-on-surface px-8 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            Demander une campagne de formation
          </Link>
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 opacity-10 transition-opacity group-hover:opacity-20">
          <Compass className="h-[200px] w-[200px]" />
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl bg-primary-container p-10 text-white">
        <div>
          <Sparkles className="mb-4 h-10 w-10" />
          <h4 className="text-2xl font-extrabold leading-tight font-headline">Assistant IA de formation</h4>
        </div>
        <p className="mt-4 text-sm font-medium text-white/80">
          L'assistant recommande les prochains modules à lancer selon vos lacunes de performance observées.
        </p>
        <Link to="/client/campaigns/new" className="group mt-6 inline-flex items-center text-sm font-bold">
          Créer une campagne recommandée
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}

export default function TrainingMarketplacePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <section className="relative mb-12 overflow-hidden rounded-xl bg-black p-6 sm:p-8 lg:p-12 text-white">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-20">
          <svg className="h-full w-full fill-primary" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path d="M44.7,-76.4C58.3,-69.2,70,-57.9,78.5,-44.5C87.1,-31.1,92.5,-15.5,91.2,-0.7C90,14.1,82.1,28.2,72.4,40.4C62.7,52.6,51.3,62.8,38.3,70.9C25.4,79.1,10.7,85.2,-4.1,92.3C-18.9,99.3,-33.7,107.4,-46.8,104.5C-59.8,101.5,-71,87.6,-79,72.9C-87,58.3,-91.7,42.9,-93.6,27.5C-95.6,12.1,-94.7,-3.3,-91,-18.2C-87.3,-33.1,-80.7,-47.5,-70.5,-59C-60.2,-70.5,-46.3,-79.1,-32,-85.8C-17.7,-92.4,-3,-97.2,11.3,-95.3C25.6,-93.4,44.7,-76.4,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        <div className="relative z-10 max-w-2xl">
          <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-primary-container">Écosystème de compétences</span>
          <h2 className="mb-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight font-headline">Formation professionnelle & montée en puissance</h2>
          <p className="text-base sm:text-lg leading-relaxed text-white/70">
            Développez vos équipes avec des parcours conçus par des experts terrain, du SEO tactique à la stratégie exécutive.
          </p>
        </div>
      </section>

      <section className="mb-16">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-headline">Formations en cours</h3>
          <div className="w-full h-px flex-1 bg-surface-container-high lg:flex-none lg:w-auto lg:h-auto lg:invisible"></div>
          <span className="text-sm font-bold text-primary">2 programmes actifs</span>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACTIVE_ENROLLMENTS.map((enrollment) => (
            <EnrollmentCard key={enrollment.id} enrollment={enrollment} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-10 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl lg:text-3xl font-extrabold font-headline">Place de marché formation</h3>
            <p className="mt-1 text-sm text-on-surface-variant">Renforcez vos compétences pour accélérer vos résultats business.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="min-h-[38px] rounded-lg bg-surface-container-highest px-3 py-2 text-xs font-bold uppercase tracking-wider md:px-4">Toutes les catégories</button>
            <button className="min-h-[38px] rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant transition-colors hover:bg-surface-container-low md:px-4">
              Stratégie
            </button>
            <button className="min-h-[38px] rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant transition-colors hover:bg-surface-container-low md:px-4">
              Marketing
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <CTASection />

      <footer className="mt-12 border-t border-surface-container bg-surface-container-low px-8 py-12 text-on-surface-variant">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col gap-2">
            <span className="text-xl font-black tracking-tight text-black font-headline">Perfect Agency</span>
            <p className="text-xs font-medium">© 2026 Perfect Agency Growth Systems. Tous droits réservés.</p>
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="transition-colors hover:text-primary">Confidentialité</a>
            <a href="#" className="transition-colors hover:text-primary">Conditions d'utilisation</a>
            <a href="#" className="transition-colors hover:text-primary">Programme partenaire</a>
            <a href="#" className="transition-colors hover:text-primary">Assistance</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

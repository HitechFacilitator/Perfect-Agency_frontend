import { useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowRight,
  CheckCircle2,
  Filter,
  Grid2X2,
  Layout,
  List,
  Mail,
  MousePointerClick,
  Palette,
  SearchCode,
  Share2,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Video,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type ServiceCardProps = {
  icon: LucideIcon
  title: string
  description: string
  price: string
}

function ServiceCard({ icon: Icon, title, description, price }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group flex h-full flex-col rounded-xl border border-transparent bg-surface-container-lowest p-4 sm:p-6 md:p-8 shadow-sm transition-all hover:border-primary-container"
    >
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container-low transition-colors group-hover:bg-primary-container">
        <Icon className="text-primary transition-colors group-hover:text-white" size={24} />
      </div>
      <h5 className="mb-2 text-lg font-bold font-headline">{title}</h5>
      <p className="mb-6 line-clamp-2 text-xs text-on-surface-variant">{description}</p>
      <div className="mt-auto flex items-center justify-between">
        <span className="text-lg font-bold font-headline">{price}</span>
        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-100 text-primary transition-all hover:bg-primary hover:text-white">
          <ShoppingCart size={18} />
        </button>
      </div>
    </motion.div>
  )
}

export default function ServiceMarketplacePage() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 w-full max-w-7xl pb-6 sm:pb-8 lg:pb-12">
      <div className="mb-12 flex flex-col items-end justify-between gap-6 md:flex-row">
        <div className="max-w-2xl">
          <span className="mb-2 block text-[10px] sm:text-sm font-bold uppercase tracking-[0.2em] text-primary">Place de services</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-neutral-900 font-headline">
            Accélérez votre <br className="hidden sm:block" />
            <span className="italic text-primary">trajectoire de croissance.</span>
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-on-surface-variant">
            Sélectionnez des services individuels à haute valeur ou activez un pack complet pour gagner en vitesse.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 rounded-xl border border-neutral-100 bg-white px-6 py-3 text-sm font-bold shadow-sm transition-all hover:shadow-md">
            <Filter size={18} />
            Filtres
          </button>
          <button className="flex items-center gap-2 rounded-xl border-none bg-neutral-900 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-neutral-800">
            <ShoppingBag size={18} />
            Panier ({cartCount})
          </button>
        </div>
      </div>

      <section className="mb-16">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-xl font-bold font-headline">Packs de croissance</h3>
          <div className="mx-6 h-[2px] flex-1 bg-surface-container-high"></div>
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Efficacité à l'échelle</span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative col-span-1 flex min-h-[400px] flex-col justify-between overflow-hidden rounded-xl bg-neutral-900 p-10 text-white md:col-span-8"
          >
            <div className="pointer-events-none absolute right-0 top-0 h-full w-2/3 opacity-20">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLtvnrOq3G28XbIHqxDih-_uFiZ1P-WJTHkVNF1yVT_kc-3q69ST5FmjUqm-bcQPrBi5e-LAMSJfsZec6pvbwBrXgZ0RrUr1nTCgNMkLSvRLkhr9qOIcjWM4VDB5xgkb368lEG1lncwhYDk5H3k_Q4usAvFG2rae2sP_Z8XtNc0BrU0RAblG4H4s6Wz2Ae4eoW_gLkEA959s3tom42YAeak_X3bIJQs2FPlccNWWh_8DB5m2_6aEsGWEgmyMdL_b7IUGaAK9UpsYDJ"
                alt="Courbe de croissance"
                className="h-full w-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10">
              <span className="mb-6 inline-block rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase">Le plus demandé</span>
              <h4 className="mb-4 text-4xl font-extrabold font-headline">Le moteur omnicanal</h4>
              <p className="max-w-md text-lg text-neutral-400">
                Une approche complète combinant référencement payant, social ads et SEO pour dominer votre segment.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-y-3 sm:grid-cols-2">
                {[
                  'Ciblage d’audience précis',
                  'Production créative',
                  'Synchronisation analytique hebdomadaire',
                  'Tests A/B de performance',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-neutral-300">
                    <CheckCircle2 className="text-primary" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-10 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">Forfait mensuel</p>
                <p className="text-3xl font-bold font-headline">
                  $4,999<span className="text-sm font-normal text-neutral-400">/mo</span>
                </p>
              </div>
              <Link
                to="/client/campaigns/new"
                className="kinetic-gradient rounded-xl px-8 py-4 font-bold shadow-lg shadow-primary/20 transition-transform hover:scale-105"
              >
                Demander cette campagne
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded-xl bg-primary-container p-8 md:col-span-4"
          >
            <div className="absolute -bottom-10 -right-10 text-on-primary-container opacity-10">
              <TrendingUp size={160} />
            </div>
            <div className="relative z-10">
              <h4 className="text-2xl font-extrabold leading-tight text-on-primary-container font-headline">
                Rétention & <br /> hausse LTV
              </h4>
              <p className="mt-4 text-sm text-on-primary-container/80">
                Scénarios e-mail automatisés et logique de fidélisation pour transformer vos clients en ambassadeurs.
              </p>
            </div>
            <div className="relative z-10 mt-12">
              <p className="mb-4 text-2xl font-bold text-on-primary-container font-headline">
                $1,450<span className="text-xs font-normal opacity-70">/mise en place</span>
              </p>
              <button
                onClick={() => setCartCount((previous) => previous + 1)}
                className="w-full rounded-xl bg-on-primary-container py-3 text-sm font-bold text-white shadow-lg shadow-black/10 transition-opacity hover:opacity-90"
              >
                Ajouter au panier
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section>
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-xl font-bold font-headline">Services individuels</h3>
          <div className="flex gap-2">
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-400 transition-colors hover:text-primary">
              <Grid2X2 size={20} />
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-400 transition-colors hover:text-primary">
              <List size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ServiceCard
            icon={SearchCode}
            title="Audit SEO technique"
            description="Analyse complète de votre écosystème digital avec plan d'actions priorisé."
            price="$850"
          />
          <ServiceCard
            icon={Video}
            title="Contenus courts vidéo"
            description="5 vidéos verticales optimisées conversion pour TikTok, Reels et YouTube Shorts."
            price="$1,200"
          />
          <ServiceCard
            icon={MousePointerClick}
            title="Pack lancement PPC"
            description="Paramétrage expert Google Ads ou Meta Ads avec première campagne prête à diffuser."
            price="$600"
          />
          <ServiceCard
            icon={Palette}
            title="Refonte de marque légère"
            description="Modernisation de votre logo, palette et guide de style digital."
            price="$2,500"
          />
          <ServiceCard
            icon={Mail}
            title="Pack rédaction e-mail"
            description="10 templates e-mail à fort impact pour vos séquences commerciales et newsletters."
            price="$450"
          />
          <ServiceCard
            icon={Zap}
            title="Sprint CRO"
            description="Optimisation rapide de votre tunnel d'achat ou page d'atterrissage pour augmenter la conversion."
            price="$1,100"
          />
          <ServiceCard
            icon={Share2}
            title="Pack influence"
            description="Liste de 25 micro-influenceurs ciblés avec stratégie d'approche prête à exécuter."
            price="$750"
          />
          <ServiceCard
            icon={Layout}
            title="Tableau de bord sur mesure"
            description="Tableau Looker Studio centralisé connecté à l'ensemble de vos sources de données."
            price="$1,800"
          />
        </div>
      </section>

      <section className="mt-20">
        <div className="relative flex flex-col items-center gap-12 overflow-hidden rounded-2xl bg-surface-container-high p-12 md:flex-row">
          <div className="relative z-10 flex-1">
            <h4 className="mb-4 text-3xl font-extrabold font-headline">Besoin d'une stratégie sur mesure ?</h4>
            <p className="mb-8 max-w-lg text-on-surface-variant">
              Si nos packs standards ne correspondent pas à votre contexte, nos directeurs conçoivent une feuille de route personnalisée.
            </p>
            <Link
              to="/client/campaigns/new"
              className="flex items-center gap-3 rounded-xl bg-neutral-900 px-10 py-4 font-bold text-white shadow-xl shadow-black/10 transition-transform hover:scale-105"
            >
              Parler à un expert
              <ArrowRight size={20} />
            </Link>
          </div>
          <div className="relative z-10 w-full flex-1 md:w-auto">
            <div className="aspect-video overflow-hidden rounded-xl shadow-2xl">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3R58H3xym2_3uowKdb_mPCR62hBTAXPY7RrjZ9dwywaMjexRn2tCYNuSaY199YgtJNDV-Gv6ETDjRw25Vr2gwcyA3re2-xzGnfV_8U91iRI3x0Lsc7WNC-zLZYQh0JN3OIFlIOCgcHWABcQKQxOXqqiSl-K81BMGMnUoFwbN1utqm2fnjg8Uif8jDJjpqGXhsYBDUEZArO03PmK5Sorrojpf-4laTMeMlfaUpUg0d4duZD_9ocs5A6ucS3lZQAzuh7t6OM7mMQTIl"
                alt="Collaboration d'équipe"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5"></div>
        </div>
      </section>

      <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 px-2 py-8 md:flex-row">
        <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
          © 2026 Perfect Agency. Tous droits réservés.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-xs text-neutral-500 transition-colors hover:text-primary">Conditions d'utilisation</a>
          <a href="#" className="text-xs text-neutral-500 transition-colors hover:text-primary">Politique de confidentialité</a>
          <a href="#" className="text-xs text-neutral-500 transition-colors hover:text-primary">Gérer l'abonnement</a>
        </div>
      </footer>
    </section>
  )
}

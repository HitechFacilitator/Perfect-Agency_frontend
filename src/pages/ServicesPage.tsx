import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { 
  TrendingUp, 
  MousePointer2, 
  Mail, 
  CheckCircle2, 
  ArrowRight, 
  Calendar
} from "lucide-react";

export default function ServicesPage() {
  const navigate = useNavigate();
  const redirectToAuth = () => navigate("/auth");

  return (
    <div className="min-h-screen">
      <main className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
        {/* Hero Section */}
        <section className="mb-24 flex flex-col md:flex-row items-center md:items-end justify-between gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4 block">Nos expertises</span>
            <h1 className="text-5xl md:text-7xl font-extrabold font-headline text-on-primary-fixed leading-none tracking-tighter mb-8">
              Des solutions <span className="text-primary-fixed">premium</span> pour accélérer votre croissance.
            </h1>
            <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed">
              Nos experts transforment des années d'expérience en services clairs, efficaces et adaptés à votre niveau de maturité.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden relative shadow-2xl"
          >
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIT6uaX2HGhv4ku3gnl-laZV9RBBNJvURy6nQn01KLXJTsJe1rUjZodia1kaqKd0zYj7MGUV7krlwqSP8YZtP7RPjmAFnGDhOP9SymuhbR1Hrq18HTHZPuYrGJ1fpZpy9-kn0SGhWXSHo5VCBwtYMgbs0RaV8Wn-O3CJxyWLEFXAP0JAeR2DXz2H6mQMOvnI5RZENBMdWaHuzq-2HxSVeObQPax4TRX5jqNpm222CII5edvfVUUc6RWefDLfPHZlEYrnQURneT6HEn"
              alt="Espace de travail moderne et minimaliste"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
          </motion.div>
        </section>

        {/* Section 1: Individual Services */}
        <section className="mb-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-on-primary-fixed tracking-tight">Services à la carte</h2>
            <div className="h-px flex-grow mx-8 bg-on-surface/10 hidden md:block"></div>
            <p className="text-sm font-bold uppercase tracking-widest text-on-surface-variant/60">Solutions ciblées</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              icon={<TrendingUp className="w-6 h-6" />}
              title="Optimisation SEO"
              description="Améliorez votre visibilité sur Google avec un site optimisé et des contenus qui répondent aux vraies recherches."
              price="1 450 000"
              onCtaClick={redirectToAuth}
            />
            <ServiceCard 
              icon={<MousePointer2 className="w-6 h-6" />}
              title="Gestion Facebook Ads"
              description="Des campagnes Meta Ads mieux ciblées pour attirer les bons prospects et réduire votre coût d'acquisition."
              price="2 000 000"
              onCtaClick={redirectToAuth}
            />
            <ServiceCard 
              icon={<Mail className="w-6 h-6" />}
              title="Email marketing"
              description="Des séquences email automatisées pour convertir, fidéliser et augmenter la valeur de chaque client."
              price="1 100 000"
              onCtaClick={redirectToAuth}
            />
          </div>
        </section>

        {/* Section 2: Service Packs */}
        <section className="mb-32">
          <div className="flex items-center justify-between mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-on-surface-variant/60">Croissance globale</p>
            <div className="h-px flex-grow mx-8 bg-on-surface/10 hidden md:block"></div>
            <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-on-primary-fixed tracking-tight text-right">Packs de services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Large Featured Pack */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-8 bg-on-primary-fixed rounded-2xl p-8 md:p-12 text-white flex flex-col md:flex-row gap-8 relative overflow-hidden"
            >
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="flex-1 z-10">
                <span className="bg-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">Le plus demandé</span>
                <h3 className="text-3xl md:text-4xl font-extrabold font-headline mb-4">Pack Signature Croissance</h3>
                <p className="text-white/60 mb-8 text-lg max-w-md">Notre accompagnement complet pour les marques qui veulent structurer, accélérer et stabiliser leur croissance.</p>
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-primary-fixed" /> 
                    Gestion complète des campagnes social ads et search
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-primary-fixed" /> 
                    Direction créative et production de contenus
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-primary-fixed" /> 
                    SEO technique et stratégie éditoriale
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-primary-fixed" /> 
                    Optimisation de conversion et landing pages
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
                  <button
                    onClick={redirectToAuth}
                    className="kinetic-gradient text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all"
                  >
                    Souscrire maintenant
                  </button>
                  <span className="text-3xl font-black font-headline">5 250 000 <span className="text-sm font-normal text-white/40">XAF/mois</span></span>
                </div>
              </div>
              <div className="hidden md:block w-1/3 z-10">
                <img 
                  className="rounded-xl shadow-xl h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmkxZZuBtxlaWqVmXeEz03tmoTIzmDXosWC7iz-9_Grmjt5nA1Iq0svomuOjUtApYVENlXwX_qj6b2LlKaJ3ejRLrlxi2yQM17YywG04XK44PT7lnw80QyKUj94UFegw59blV-jpN5S0yAt0asxCbh-qTb07zOr-gO3j5s80CoBO-easSQIGT-3bUqJgCJ-0W-WRiBin8UIFHK_lWT80YtFHAj2SbD4QK6ua3195SvYr-rt9Z4nfsIIVDylaGrIkrFJR-jiDvuptcu"
                  alt="Graphiques de données"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            {/* Secondary Pack */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-4 bg-surface-container-high rounded-2xl p-8 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-extrabold font-headline mb-3">Rampe de lancement</h3>
                <p className="text-on-surface-variant text-sm mb-6">Idéal pour lancer votre acquisition avec une base solide et des résultats rapides.</p>
                <div className="space-y-3 mb-8">
                  <div className="text-xs font-bold py-3 border-b border-on-surface/5 flex items-center justify-between">
                    <span>SEO essentiel</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-bold py-3 border-b border-on-surface/5 flex items-center justify-between">
                    <span>Lancement des campagnes</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-bold py-3 flex items-center justify-between">
                    <span>Tableau de suivi mensuel</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div>
                <div className="text-2xl font-black font-headline mb-4">2 200 000 <span className="text-xs font-medium text-on-surface-variant/60">XAF/mois</span></div>
                <button
                  onClick={redirectToAuth}
                  className="w-full bg-on-primary-fixed text-white py-3 rounded-xl font-bold hover:bg-on-surface transition-all"
                >
                  Commencer
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 3: Training Programs */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold font-headline text-on-primary-fixed tracking-tight">Programmes de formation</h2>
            <div className="h-px flex-grow mx-8 bg-on-surface/10 hidden md:block"></div>
            <p className="text-sm font-bold uppercase tracking-widest text-on-surface-variant/60">Montée en compétence</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <TrainingCard 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuDiM1XDm1Tf9gNty_v9Xp3vsKr3DDMyNzHkgvSGnH83UB0FGOENkyqopVwWHny9jQ7BHn6h7UB_m7jDgafyRyE_kgaQ8oK-s9h6sR31JZTHbOOT82oBeVtnMOCLLegn4EvXDPA-V6paq7gDjBXtQAsQLkUORwLzZCzfcvGJtDUBVh7jf5A0Lx2hZDgLxqOqgFS06Sjm5IeAZzw0lq9UM8o5b0Avdfea1kAwiRSv3ZcuYzBGCdJXoyYXOxxfWfMtG3VS8JLi7iuP2aA7"
              tag="Intensif"
              date="15 sept — 15 nov"
              title="Masterclass Lead Growth"
              description="Apprenez notre méthode pas à pas: suivi des performances, création de campagnes et optimisation continue."
              duration="8 semaines"
              price="1 850 000"
              onCtaClick={redirectToAuth}
            />
            <TrainingCard 
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuAVXdL-AU4p2g-5BKjO3VW-85jrCEQgHNVq9HtKd9pFm-OkSexfYvxmKiYLw336piW_qd9Rn9RJ247jmbTiTK6Rb-OfZxJJTW4hyDkVKqrshEtpwrxN0TOHzW28nfKWAEuxFLx5HkxkAmcwZyle5JWEDcpWs8zT7BPJ2W4uWGVKJCdHmV3X9z24V2uwZ56C0AfikP1l6HYi1CueWUNRhVEMF0SrSDKRcRmV2vtWquehQsJ_gG4pwIat2d_fBCdDORkt1_CRhxHNB-xd"
              tag="À la demande"
              date="Début à tout moment"
              title="Domination Meta Ads"
              description="Une formation complète pour maîtriser Meta Ads: ciblage, budget, tests créatifs et montée en performance."
              duration="À votre rythme"
              price="925 000"
              onCtaClick={redirectToAuth}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

function ServiceCard({ icon, title, description, price, onCtaClick }: { icon: ReactNode, title: string, description: string, price: string, onCtaClick: () => void }) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group bg-surface-container-lowest p-8 rounded-2xl transition-all duration-300 border border-on-surface/5 shadow-sm hover:shadow-xl hover:shadow-primary/5"
    >
      <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center mb-6 text-primary group-hover:kinetic-gradient group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-headline mb-3 text-on-surface">{title}</h3>
      <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{description}</p>
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-on-surface/5">
        <span className="text-2xl font-black font-headline text-on-surface">{price} <span className="text-xs font-medium text-on-surface-variant/40">XAF/mois</span></span>
        <button
          onClick={onCtaClick}
          className="text-sm font-bold text-primary flex items-center gap-1 group-hover:gap-2 transition-all"
        >
          Commencer <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

type TrainingCardProps = {
  image: string;
  tag: string;
  date: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  onCtaClick: () => void;
};

function TrainingCard({ image, tag, date, title, description, duration, price, onCtaClick }: TrainingCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="flex flex-col md:flex-row bg-surface-container-lowest rounded-2xl overflow-hidden group border border-on-surface/5 shadow-sm"
    >
      <div className="md:w-2/5 relative overflow-hidden">
        <img 
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" 
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase text-on-surface shadow-sm">
          {tag}
        </div>
      </div>
      <div className="p-8 flex flex-col justify-between md:w-3/5">
        <div>
          <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase mb-3">
            <Calendar className="w-3 h-3" />
            {date}
          </div>
          <h3 className="text-2xl font-extrabold font-headline mb-3 text-on-surface">{title}</h3>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{description}</p>
        </div>
        <div className="flex items-center justify-between pt-6 border-t border-on-surface/5">
          <div>
            <span className="text-[10px] text-on-surface-variant/40 uppercase font-bold tracking-widest block mb-1">Durée</span>
            <span className="font-bold text-sm">{duration}</span>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black font-headline text-on-surface">{price} XAF</span>
            <button onClick={onCtaClick} className="block text-primary font-bold text-xs mt-1 hover:underline">S'inscrire maintenant</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

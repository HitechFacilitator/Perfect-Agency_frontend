/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowForward, 
  TrendingUp, 
  SearchInsights, 
  Hub, 
  AutoAwesome, 
  AdsClick, 
  ArrowOutward, 
  QueryStats, 
  CheckCircle, 
  FormatQuote 
} from "../components/Icons";

const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDixcDQS14Sy81L4d6ps9b5xwmNhPSPVZRw5-sf6PNz_nvzMVUb5djWiOpPsAXibve991hAFjWnoPAEkkc0VjLJ-HRLpkxa70V52agrSU3ttRfB52bY0uGPikOtIShcjuJfyLvhUN8QK_vJV2i9176_zdqXWW45OeYBmbpuDevIvbInJR1aNHRHofhHI1eKgFdz0N9HGOwsTc4-nvD6IMFcP3JzRUgXo_gkvuSMt3pN4wXbRuo8bApJ1hKINgdEmbMr6MeK8YDvTRii",
  dashboard: "https://lh3.googleusercontent.com/aida-public/AB6AXuBP7cpgZFJ7hftCyg8Yf45oOww5RgmoD9w3HZXbQf1wEwYZIY0QRUoSut2LlWE8IE2bSMEePkka0338wWUzHT50AvPK3FgYf_rLxTeY-tKx6qFnfUsdw3PE0XJMWKE7OufuBV7ziVq-NBWuwiCAVB_tzn5PuR07um4OFE8JsCFtBfgc4Dh8kkJJi1hVm3hjj44Cyt08JvawXMxM7F8Gpl63vEGAKKqO5JBqJ1z6jl_umqLRvhH_0fQ-DmaWfofZVXbp7AZ3PIhpYNXY",
  team: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7r9kpglzjFI1WvlwcS8j6ffg5ww_GrnvR6X0q05wWsk4mvqibQ8-S02I4GMYh4ApNG63aWzF5kwsV5DkvCp9vG2CoYNdlxv2whZnXqv5N69txErTvWE5mUNXpIDoLTuE66uWmaLWamnOGJQGq5z4fjk2t_FsFc-d_XZo72he6JiwCymxBP2sXHR0B48slqor6lMHzzThe2hefarad4nfX1pJmpiOTM9dlAO6TTHTjLpOybp4Kwvf-NVRVyqwD-k_4ix-oZ2gL9nes",
  testimonial: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa5P_BQ3zYQCwf5It78A9wBy50oHRaB5bGI5uOcbc32nzStr7mV_4KevpPCyyo9GnDEQ_w5j0QL3Fxa-RUP_GbNdrADqMG_r0kWzjmP_Hg71wR3P3wepOkO2ksLdos1PTOW8sEh5A1_apBP3BvMhTUCr9lploHM-oJ22RUQM7-oyEUlcm9dEVSQw-XWzWdl1vG7A6MZMmP75HIHOBV_N4DOLjaNv2UJcSFA9OLnvOpBR1HFFXb-vutZ86HBOV7w_J_GhEsldUnokxy"
};

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-surface pt-8 pb-14 lg:pt-10 lg:pb-20">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 z-10"
            >
              <h1 className="font-headline text-5xl lg:text-7xl font-extrabold text-zinc-950 leading-[1.1] tracking-tight mb-8">
                Nous <span className="hero-highlight">faisons grandir les marques</span> avec une stratégie claire et rapide.
              </h1>
              <p className="text-zinc-600 text-lg lg:text-xl max-w-xl mb-10 leading-relaxed">
                Nous combinons méthode, créativité et pilotage précis pour vous aider à gagner en visibilité, en clients et en chiffre d'affaires.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate("/auth")}
                  className="kinetic-gradient text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group transition-all"
                >
                  Parler à un expert
                  <ArrowForward className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => navigate("/success-stories")}
                  className="bg-zinc-200 text-zinc-950 px-8 py-4 rounded-xl font-bold text-lg hover:bg-zinc-300 transition-colors"
                >
                  Voir nos résultats
                </button>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative w-full aspect-square bg-zinc-200 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  alt="Professionnel en costume" 
                  className="w-full h-full object-cover grayscale opacity-80" 
                  src={IMAGES.hero}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                {/* Floating Scale-Up Metric Card */}
                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute bottom-6 right-6 glass-panel p-6 rounded-xl border border-white/20 shadow-2xl max-w-[240px]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Indice de croissance</span>
                    <TrendingUp className="text-primary w-4 h-4" />
                  </div>
                  <div className="text-4xl font-black font-headline text-zinc-950 mb-1">+248%</div>
                  <p className="text-xs text-zinc-500">Progression moyenne du chiffre d'affaires chez nos clients au T3 2024.</p>
                </motion.div>
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-orange-200/20 blur-3xl rounded-full -z-10"></div>
            </motion.div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="font-headline text-4xl lg:text-5xl font-extrabold text-zinc-950 mb-4">Outils de précision pour la performance</h2>
                <p className="text-zinc-600 text-lg">Quatre leviers concrets pour renforcer votre présence et accélérer vos ventes.</p>
              </div>
              <a className="text-primary font-bold flex items-center gap-2 group" href="/auth">
                Explorer tous les services
                <ArrowOutward className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <ServiceCard 
                  icon={<SearchInsights className="w-6 h-6" />} 
                  title="Référencement naturel (SEO)" 
                  description="Gagnez des positions sur Google avec une base technique solide et du contenu utile à forte valeur." 
                />
                <ServiceCard 
                  icon={<Hub className="w-6 h-6" />} 
                  title="Réseaux sociaux" 
                  description="Des campagnes sociales pensées pour attirer les bons prospects et transformer l'attention en action." 
                />
                <ServiceCard 
                  icon={<AutoAwesome className="w-6 h-6" />} 
                  title="Contenu de marque" 
                  description="Un contenu premium et cohérent qui valorise votre image et rassure vos futurs clients." 
                />
                <ServiceCard 
                  icon={<AdsClick className="w-6 h-6" />} 
                  title="SEM performance" 
                  description="Des campagnes Google Ads optimisées pour générer plus de demandes, avec un budget mieux maîtrisé." 
                />
              </div>
            </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-surface overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-64 rounded-xl overflow-hidden shadow-lg">
                    <img alt="Tableau de bord" className="w-full h-full object-cover" src={IMAGES.dashboard} referrerPolicy="no-referrer" />
                  </div>
                  <div className="bg-orange-500 p-8 rounded-xl text-white shadow-lg">
                    <div className="text-3xl font-black font-headline mb-1">98%</div>
                    <div className="text-xs font-bold uppercase tracking-widest">Fidélisation clients</div>
                  </div>
                </div>
                <div className="space-y-4 pt-12">
                  <div className="bg-zinc-950 p-8 rounded-xl text-white shadow-lg">
                    <QueryStats className="text-primary w-10 h-10 mb-4" />
                    <h4 className="font-headline font-bold text-lg mb-2">Suivi en temps réel</h4>
                    <p className="text-zinc-400 text-xs leading-relaxed">Des tableaux de bord en direct alignés sur vos KPI métier.</p>
                  </div>
                  <div className="h-64 rounded-xl overflow-hidden shadow-lg">
                    <img alt="Équipe" className="w-full h-full object-cover" src={IMAGES.team} referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="w-12 h-1 bg-primary mb-8"></div>
              <h2 className="font-headline text-4xl lg:text-5xl font-extrabold text-zinc-950 mb-8">Pensé pour une croissance durable</h2>
              <p className="text-zinc-600 text-lg mb-10 leading-relaxed">
                Nous ne nous contentons pas d'exécuter. Nous construisons avec vous une stratégie durable, adaptée à votre marché et à vos objectifs.
              </p>
              <ul className="space-y-6 mb-12">
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="text-primary w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-950">Pilotage budgétaire intelligent</h4>
                    <p className="text-zinc-500 text-sm">Vos budgets sont ajustés en continu vers les actions qui performent le mieux.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="text-primary w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-950">Méthode et outils propriétaires</h4>
                    <p className="text-zinc-500 text-sm">Des outils internes pour lire les tendances plus vite et prendre de meilleures décisions.</p>
                  </div>
                </li>
              </ul>
              <button
                onClick={() => navigate("/why-us/#/")}
                className="bg-zinc-950 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 hover:bg-zinc-800 transition-colors shadow-lg"
              >
                Découvrir notre approche
                <TrendingUp className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-white border-y border-zinc-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <p className="text-primary font-bold uppercase tracking-widest text-xs mb-4">Le verdict</p>
              <h2 className="font-headline text-4xl font-extrabold text-zinc-950">Des marques qui nous font confiance</h2>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale mb-20">
              <div className="text-xl font-black font-headline">VOLTAIC</div>
              <div className="text-xl font-black font-headline italic tracking-tighter">ZENITH.CO</div>
              <div className="text-xl font-black font-headline tracking-widest">AETHER</div>
              <div className="text-xl font-black font-headline uppercase border-2 border-black px-2">Nexus</div>
              <div className="text-xl font-black font-headline">LUMINA</div>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="relative p-12 bg-zinc-50 rounded-3xl text-center shadow-sm">
                <FormatQuote className="w-16 h-16 text-primary/10 absolute top-8 left-8" />
                <p className="text-2xl lg:text-3xl font-medium text-zinc-950 italic mb-8 relative z-10 leading-relaxed">
                  "Perfect Agency n'a pas seulement géré nos publicités. L'équipe a restructuré notre acquisition et nos contenus. En six mois, notre ROI a été multiplié par 4."
                </p>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-white shadow-lg">
                    <img alt="Marcus Chen" className="w-full h-full object-cover" src={IMAGES.testimonial} referrerPolicy="no-referrer" />
                  </div>
                  <h5 className="font-headline font-bold text-zinc-950">Marcus Chen</h5>
                  <p className="text-zinc-500 text-sm">PDG, Voltaic Systems</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-zinc-950 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full kinetic-gradient skew-x-12 translate-x-32 opacity-10"></div>
          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <h2 className="font-headline text-5xl lg:text-7xl font-extrabold text-white mb-8">Prêt à passer un cap ?</h2>
            <p className="text-zinc-400 text-xl max-w-2xl mx-auto mb-12">
              Bénéficiez d'un accompagnement stratégique premium pour structurer votre croissance et prendre une vraie longueur d'avance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button
                onClick={() => navigate("/auth")}
                className="kinetic-gradient text-white px-12 py-5 rounded-xl font-extrabold text-xl shadow-2xl hover:scale-105 transition-transform"
              >
                Réserver un audit stratégique
              </button>
              <button
                onClick={() => navigate("/auth")}
                className="bg-transparent border-2 border-zinc-700 text-white px-12 py-5 rounded-xl font-extrabold text-xl hover:bg-zinc-800 transition-colors"
              >
                Espace client
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group bg-zinc-50 p-8 rounded-xl hover:bg-zinc-950 transition-all duration-300 shadow-sm hover:shadow-xl"
    >
      <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
        <div className="text-primary group-hover:text-white transition-colors">
          {icon}
        </div>
      </div>
      <h3 className="font-headline text-xl font-bold mb-3 group-hover:text-white transition-colors">{title}</h3>
      <p className="text-zinc-500 text-sm group-hover:text-zinc-400 transition-colors leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

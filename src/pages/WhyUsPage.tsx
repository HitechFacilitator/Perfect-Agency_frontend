/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { 
  BarChart3, 
  Zap, 
  TrendingUp, 
  Globe, 
  ArrowRight
} from "lucide-react";

export default function WhyUsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <main>
        {/* Hero Section */}
        <section className="relative pt-8 pb-14 lg:pt-10 lg:pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-8">
                Une agence Camerounaise, orientée performance
              </span>
              <h1 className="text-6xl lg:text-8xl font-extrabold text-on-primary-fixed leading-[0.9] tracking-tighter font-headline mb-10">
                La méthode derrière <span className="text-primary">votre croissance.</span>
              </h1>
              <p className="text-xl text-on-surface/70 max-w-xl leading-relaxed mb-10">
                Nous combinons stratégie, création et suivi de performance pour faire grandir votre marque de façon durable et mesurable.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate("/auth")}
                  className="bg-on-primary-fixed text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-primary transition-all"
                >
                  Parlons de votre projet <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="aspect-[4/5] bg-surface-container rounded-2xl overflow-hidden shadow-2xl relative group">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAOrGPefYAoXiVdO40si4Gf6Lp3_Z3w5jhN9exK0vdejWOjFfVM2aaqa6IHkv9qhxC82NRwSEMy4HOccmVXLqiSrKac9eYk5_X6HpulA6h9der7UqJRWxxGPCJEfIj20bK-mJ7eNyknEABDlC1Kt69cIiCKDzatskx06VMooeP2x3_7Zybh94zAb9_uSPiUX-cCtC8xbUtnK_jT4Ajah0AtqcxuhaJ6Glh7NY3pdAoMfVRg9eFuHjyHdx73sL95HWmHtdwhb-8LoPm" 
                  alt="Bureau moderne"
                  className="w-full h-full object-cover grayscale-0 md:grayscale md:group-hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -bottom-8 -left-12 glass-panel p-8 rounded-2xl shadow-2xl border border-white/40 hidden md:block"
              >
                <div className="relative">
                  <span className="text-5xl font-extrabold text-on-primary-fixed font-headline">+314%</span>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-primary mt-2">Croissance moyenne des revenus</p>
                  <TrendingUp className="absolute -right-6 top-0 w-12 h-12 opacity-10 text-primary" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="bg-surface-container/30 py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
              <h2 className="text-4xl lg:text-5xl font-extrabold font-headline tracking-tight">Notre philosophie</h2>
              <p className="text-xs font-bold text-on-surface/50 max-w-xs uppercase tracking-[0.2em]">
                Une croissance solide repose sur une vision claire et une exécution régulière.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <PhilosophyCard 
                icon={<BarChart3 />} 
                title="Précision pilotée par la data"
                description="Chaque décision s'appuie sur vos données réelles pour investir au bon endroit et au bon moment."
              />
              <PhilosophyCard 
                icon={<Zap />} 
                title="Agilité créative"
                description="Nous créons, testons et améliorons rapidement vos contenus pour rester en avance sur votre marché."
                className="md:translate-y-12"
              />
              <PhilosophyCard 
                icon={<TrendingUp />} 
                title="Intention cinétique"
                description="Votre croissance est pilotée par une feuille de route claire, avec des objectifs précis et des actions suivies."
                isDark
              />
            </div>
          </div>
        </section>

        {/* Global Impact Section */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-4xl lg:text-5xl font-extrabold font-headline tracking-tight mb-16">Impact global</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[280px]">
              <div className="md:col-span-2 md:row-span-2 bg-on-primary-fixed rounded-3xl p-12 flex flex-col justify-between overflow-hidden relative group">
                <div className="relative z-10">
                  <h4 className="text-primary font-bold uppercase tracking-widest text-[10px] mb-6">Portée mondiale</h4>
                  <p className="text-4xl lg:text-5xl text-white font-extrabold font-headline leading-tight tracking-tighter">
                    Des marques accompagnées dans 42 pays, sur 6 continents.
                  </p>
                </div>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAcUt3NlIeCptwq6X4eCvhkyO8VHzysilwJkFhpNJMYriT2NTXbTkXsl9hSXVLD9iD1fxWqf_daXbdKQfwJwTl-wK0fez4OdyE-0814o2etDsqaFwCU1I1ui-UMmBDUFBuy5oLIMIXgQX0kYebXCXgdhkJReNuG8v1tBe5qCdPb87bcp8fOJ5a9Wn5eEnzfdyf_3GIOecQ7GIL1dbBAqyB10g7I9nw9JLPPEoTPvBnAeackSo_WFpvgMLykm2pQSYe8ueT7gNaQl5o" 
                  alt="Carte du monde"
                  className="absolute bottom-0 right-0 w-full opacity-20 md:grayscale md:invert group-hover:opacity-40 transition-opacity duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:col-span-1 bg-surface-container rounded-3xl p-10 flex flex-col justify-center">
                <span className="text-5xl font-extrabold font-headline tracking-tighter">1 500 Md XAF</span>
                <p className="text-[10px] font-bold text-on-surface/50 uppercase tracking-widest mt-4">Budget média géré</p>
              </div>

              <div className="md:col-span-1 bg-primary rounded-3xl p-10 flex flex-col justify-center text-white">
                <span className="text-5xl font-extrabold font-headline tracking-tighter">120+</span>
                <p className="text-[10px] font-bold uppercase tracking-widest mt-4 opacity-70">Marques accélérées</p>
              </div>

              <div className="md:col-span-2 bg-white rounded-3xl p-10 ghost-border flex items-center gap-10">
                <div className="flex-1">
                  <h4 className="text-2xl font-bold font-headline mb-3">Avantage concurrentiel durable</h4>
                  <p className="text-sm text-on-surface/60 leading-relaxed">
                    En moyenne, nos partenaires dépassent les performances de leur secteur par un facteur de 2,4.
                  </p>
                </div>
                <div className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center shrink-0">
                  <Globe className="text-primary w-10 h-10" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experts Section */}
        <section className="bg-surface-container/30 py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-4xl lg:text-5xl font-extrabold font-headline tracking-tight mb-8">Rencontrez les experts</h2>
                <p className="text-on-surface/60 leading-relaxed mb-10 text-lg">
                  Une équipe de stratèges, créatifs et experts marketing unie autour d'un objectif: votre croissance.
                </p>
                <div className="h-1.5 w-20 bg-primary rounded-full"></div>
              </div>

              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <ExpertCard 
                    name="Sarah Chen"
                    role="Responsable stratégie data"
                    image="https://lh3.googleusercontent.com/aida-public/AB6AXuCfVKABCdvgDOTgfdqizbSqbP0mzgqdMLrwXKCDMiiXwk_RCdVFh-i0hX_tzMoPSi4zunk13-KjtDLDSZyEYfvIfSPAQjH15ZO4JBAU28act9gm1wQbdWvDD0obpQlcYMROaVOjtck89JbwELd7zS0Te9nlBLhnZCV_2xlEAp4b1Vnai26Hy3E1W23Ae-QD91vNn9jl97NRp4mgDJT0njgNSZ8_xQNxGxYUOdyaXKLPvKzTOmgwDoE3liRf-V_GOiVpu5p-AlEGowwD"
                  />
                  <ExpertCard 
                    name="Marcus Thorne"
                    role="Directeur créatif"
                    image="https://lh3.googleusercontent.com/aida-public/AB6AXuCxALCLu5OCVpYRpScPdHejkqYQq_a8rSlV577B7JOswFjXz8Z2p3itj0pIkav8LTXl0flZp7o_naF40Z7b5kz5Kqd-2nuyrkeshiqeprwAKpIpdHoP24iBV-UZd9xxuwYUO7UyXs0anU7WvuvjJYcBhHxgGfZHUxfs_71IUQ_uObHUhk3E4voUof75dbyYwUZOcurmUrqXmSBdSqbfz8l1tCn3HF2KXfEJypFe_reK9kUo0VvPi5wHr0zIG4_ktm-R_PxBqyTUDfe3"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="bg-on-primary-fixed text-white py-24 px-10 lg:px-20 rounded-[40px] overflow-hidden relative text-center"
            >
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative z-10">
                <h2 className="text-5xl lg:text-8xl font-extrabold font-headline tracking-tighter mb-10 leading-[0.9]">
                  Prêt à lancer <span className="text-primary">l'élan&nbsp;?</span>
                </h2>
                <p className="text-white/50 max-w-2xl mx-auto text-xl mb-14 font-medium">
                  Passez d'une croissance incertaine à une stratégie claire, pilotée et rentable.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <button
                    onClick={() => navigate("/auth")}
                    className="kinetic-gradient text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-primary/40 active:scale-95 transition-all"
                  >
                    Démarrer votre accompagnement
                  </button>
                  <button
                    onClick={() => navigate("/auth")}
                    className="bg-white/10 backdrop-blur-md text-white border border-white/10 px-12 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
                  >
                    Réserver un appel découverte
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}

function PhilosophyCard({ icon, title, description, className = "", isDark = false }: { icon: ReactNode, title: string, description: string, className?: string, isDark?: boolean }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`p-12 rounded-3xl transition-all duration-500 group ${className} ${
        isDark 
          ? "bg-primary text-white shadow-2xl shadow-primary/30" 
          : "bg-white ghost-border hover:shadow-2xl hover:shadow-black/5"
      }`}
    >
      <div className={`w-14 h-14 flex items-center justify-center rounded-2xl mb-10 transition-colors duration-500 ${
        isDark 
          ? "bg-white text-primary" 
          : "bg-on-primary-fixed text-white group-hover:bg-primary"
      }`}>
        {icon}
      </div>
      <h3 className="text-3xl font-bold font-headline mb-6 tracking-tight">{title}</h3>
      <p className={`leading-relaxed text-lg ${isDark ? "text-white/80" : "text-on-surface/60"}`}>
        {description}
      </p>
    </motion.div>
  );
}

function ExpertCard({ name, role, image }: { name: string, role: string, image: string }) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-[4/5] overflow-hidden rounded-3xl mb-8 relative">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-0 md:grayscale md:group-hover:grayscale-0"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      <h4 className="text-2xl font-bold font-headline tracking-tight">{name}</h4>
      <p className="text-primary font-bold text-[10px] uppercase tracking-[0.2em] mt-2">{role}</p>
    </div>
  );
}

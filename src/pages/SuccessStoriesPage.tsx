/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, 
  TrendingUp, 
  Quote, 
  Rocket, 
  Zap 
} from "lucide-react";

const IMAGES = {
  voltaic: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7GoAUkZjUBOqpKiDkT2jNDGP-t1p_rzbEXmbfviYbcMjQBwtPXEHuRe4u5ZqmOUncba-bnqb4PgQHkMwGnXJazEW_1r733W6ilQUROUrsPTFRv-2ieNm-bTlxICJEDx0kWOMfDS45zqSccI6xR4qjXp2QMLQy8rigYQApK30sjtJ3jA5Uph85Wp59uZFHPtYuJIXhsMYOZtkNhtP_FMHl1JArI4dBhxNenJtLfVHdwChJQGfWsV1DJEEZKr07TWN15ZmcSWQZNaWU",
  marcus: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOmCSVetJpXodIJiLAU8MSMsuQDcU-yQ4GXjz0Sxb-eQt-9xFX2a3Y8oEAXmSfu4w-vXfKLLygkT0ljlli25qzo7QWfCFxsgxFbTbjV2dnO9E4SNd1qxlKd8Z4hvQ85WMWjaqQc7naKz5DRJhvwK2UO3bfmNtEGfw_c8uxHb3kgi1B66zH2GdnB7zL9KxSgP_5s0BYIvZnsKSyWHO8UmzUYWF5cTqE8YlKR7qVv8aaGmAAO9UeAkWuHY3Cx7mM2lPcQJP1hSpKpzRG",
  lumina: "https://lh3.googleusercontent.com/aida-public/AB6AXuCh3wcBe61Mv-jz1w0WrjiovN6buRQWMgh3nRIau78byib4WyDyx-CHUgmTPtRPKcLjGpjkigdoT211O4zKcQjpa-Ke6RnZnpbwg_5r97gBMbqfDAaY0027T8588GhogaJC94zKujeam3jQW1CPJH79cGvmoDKivKyCJzNUEO_cXHmZ59Qnbz2KVawKzJwXd_U5uhuTgBiyBIfrVuzncqCd2-rZcBClkNpA0DQeVccvRHO6TRJkMrgPbIcc6yOxQrT092I_D90S9U6U",
  symmetry: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjziZLW1MrO62MNTz6bfKaVJGepy2Yf9B2I-qlRvX_qVLrzyJVkJyhL5fNySCqVO27RQUr57FywkacXzqGOOVIgWBmEPEpmHcNdwbd6GsSs9mVl0_s3cgbX8L8N9Ddo99Qd4daQTAW9uUX6Za9rpRGNzQg0ds1szCWhCbYL87Xm13qiBzZteKFdJShcu8NlZbWayQvXJ2y3fV5872gyVxEDP6oTSOkYVwucJ16uvJj-dPRC_eKE3Jszi1L0NbNajksBDituP8-MVvY"
};

export default function SuccessStoriesPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen font-inter selection:bg-primary/20">
      <main className="max-w-7xl mx-auto px-6 md:px-8 pt-8 pb-16 md:pt-10 md:pb-24">
        {/* Hero Section */}
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 flex flex-col md:flex-row items-start md:items-end justify-between gap-8"
        >
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-[0.2em] text-[10px] uppercase mb-4 block">
              Notre portfolio
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold font-manrope leading-[1.1] tracking-tighter">
              Des résultats concrets, <br/>racontés simplement.
            </h1>
          </div>
          <p className="text-zinc-500 max-w-sm text-lg font-medium border-l-4 border-primary pl-6 leading-relaxed">
            Nous ne livrons pas juste des rapports. Nous construisons des plans d'action qui produisent des résultats mesurables.
          </p>
        </motion.header>

        {/* Featured Case Study */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-40">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative group"
          >
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-200 shadow-2xl">
              <img 
                src={IMAGES.voltaic} 
                alt="Siège de Voltaic" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Metric Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 glass-card p-6 md:p-10 rounded-2xl shadow-2xl border border-white/40 max-w-[240px] md:max-w-[280px]"
            >
              <div className="flex items-center gap-2 text-primary mb-3">
                <TrendingUp size={16} strokeWidth={3} />
                <span className="font-bold text-[10px] uppercase tracking-widest">KPI de performance</span>
              </div>
              <div className="text-4xl md:text-6xl font-black font-manrope mb-1 tracking-tighter">284%</div>
              <div className="text-zinc-500 font-bold text-[10px] uppercase tracking-wider">Hausse annuelle du CA</div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="bg-zinc-200 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-zinc-700">E-Commerce</span>
              <span className="bg-zinc-200 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-zinc-700">Scale-up</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold font-manrope mb-8 tracking-tight">
              Voltaic : +284 % de chiffre d'affaires
            </h2>
            
            <div className="space-y-8 mb-10">
              <div>
                <h4 className="text-[10px] font-black uppercase text-primary mb-3 tracking-[0.2em]">Le défi</h4>
                <p className="text-zinc-600 leading-relaxed">
                  Une croissance ralentie, des coûts d'acquisition élevés et une concurrence forte sur un marché saturé.
                </p>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase text-primary mb-3 tracking-[0.2em]">L'approche</h4>
                <p className="text-zinc-600 leading-relaxed">
                  Refonte du parcours d'acquisition, optimisation des campagnes et tests créatifs réguliers pilotés par la data.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-zinc-200">
              <button
                onClick={() => navigate("/auth")}
                className="group flex items-center gap-3 text-zinc-900 font-bold text-xs uppercase tracking-[0.2em] transition-all hover:text-primary"
              >
                Voir l'étude de cas complète 
                <ArrowRight size={18} className="text-primary transition-transform group-hover:translate-x-2" />
              </button>
            </div>
          </motion.div>
        </section>

        {/* Testimonial Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-zinc-100 rounded-3xl p-10 md:p-20 relative overflow-hidden mb-40"
        >
          <div className="absolute -top-10 -right-10 text-primary/5 select-none pointer-events-none">
            <Quote size={320} fill="currentColor" />
          </div>
          
          <div className="max-w-3xl relative z-10">
            <p className="text-2xl md:text-4xl font-bold font-manrope leading-tight text-zinc-900 mb-12 tracking-tight">
              "Perfect Agency nous a aidés à reprendre le contrôle de notre acquisition. En 6 mois, nous avons dépassé les résultats cumulés des 3 années précédentes."
            </p>
            
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-xl">
                <img 
                  src={IMAGES.marcus} 
                  alt="Marcus Thorne" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-bold text-zinc-900 text-lg">Marcus Thorne</p>
                <p className="text-sm font-medium text-zinc-500">PDG, Voltaic Industries</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Lumina Bio Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-xl shadow-zinc-200/50 flex flex-col border border-zinc-100 group"
          >
            <div className="mb-8 overflow-hidden rounded-2xl aspect-video bg-zinc-100">
              <img 
                src={IMAGES.lumina} 
                alt="Lumina Bio" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-grow">
              <h3 className="text-2xl font-bold font-manrope text-zinc-900 mb-4 tracking-tight">Lumina Bio: 420% ROI</h3>
              <p className="text-zinc-500 text-sm mb-8 leading-relaxed">
                Optimisation d'une acquisition B2B complexe grâce à un ciblage précis et à une stratégie éditoriale mieux structurée.
              </p>
              <div className="flex items-center justify-between py-5 bg-zinc-50 rounded-2xl px-6 mb-8">
                <div>
                  <p className="text-[9px] font-black uppercase text-primary tracking-widest mb-1">Conversions</p>
                  <p className="text-xl font-bold text-zinc-900">+82%</p>
                </div>
                <div className="h-8 w-px bg-zinc-200"></div>
                <div>
                  <p className="text-[9px] font-black uppercase text-primary tracking-widest mb-1">ROI</p>
                  <p className="text-xl font-bold text-zinc-900">4.2x</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => navigate("/auth")}
              className="w-full py-4 bg-zinc-100 text-zinc-900 font-bold text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-primary hover:text-white transition-all active:scale-95"
            >
              Voir l'étude de cas complète
            </button>
          </motion.div>

          {/* Symmetry Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-xl shadow-zinc-200/50 flex flex-col border border-zinc-100 group"
          >
            <div className="mb-8 overflow-hidden rounded-2xl aspect-video bg-zinc-100">
              <img 
                src={IMAGES.symmetry} 
                alt="Symmetry" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-grow">
              <h3 className="text-2xl font-bold font-manrope text-zinc-900 mb-4 tracking-tight">Symmetry : expansion internationale</h3>
              <p className="text-zinc-500 text-sm mb-8 leading-relaxed">
                Déploiement en zone EMEA avec des campagnes localisées et un positionnement de marque adapté à chaque marché.
              </p>
              <div className="flex items-center justify-between py-5 bg-zinc-50 rounded-2xl px-6 mb-8">
                <div>
                  <p className="text-[9px] font-black uppercase text-primary tracking-widest mb-1">Marchés</p>
                  <p className="text-xl font-bold text-zinc-900">12</p>
                </div>
                <div className="h-8 w-px bg-zinc-200"></div>
                <div>
                  <p className="text-[9px] font-black uppercase text-primary tracking-widest mb-1">Croissance</p>
                  <p className="text-xl font-bold text-zinc-900">156%</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => navigate("/auth")}
              className="w-full py-4 bg-zinc-100 text-zinc-900 font-bold text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-primary hover:text-white transition-all active:scale-95"
            >
              Voir l'étude de cas complète
            </button>
          </motion.div>

          {/* CTA Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="kinetic-gradient p-10 rounded-3xl shadow-2xl shadow-primary/30 flex flex-col justify-between text-white"
          >
            <div>
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                <Rocket size={32} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-extrabold font-manrope leading-tight mb-4 tracking-tight">
                Votre marque peut être la prochaine réussite.
              </h3>
              <p className="text-white/70 text-sm mb-8 leading-relaxed">
                Vous voulez des résultats comparables ? Construisons ensemble un plan de croissance clair et réaliste.
              </p>
            </div>
            
            <div className="space-y-5">
              <div className="flex items-center gap-3 bg-white/10 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
                <Zap size={18} className="text-white fill-white" />
                <span className="text-[10px] font-bold uppercase tracking-widest">ROI moyen x3,5 chez nos clients</span>
              </div>
              <button
                onClick={() => navigate("/auth")}
                className="w-full py-5 bg-white text-primary font-black text-xs uppercase tracking-[0.2em] rounded-xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
              >
                Demander un audit
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

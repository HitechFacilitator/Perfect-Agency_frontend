import { type ReactNode, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Banknote,
  ChevronRight,
  CreditCard,
  Info,
  LineChart,
  Lock,
  MousePointerClick,
  PenTool,
  ReceiptText,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type PaymentMethod = 'momo' | 'orange' | 'card'

function SummaryItem({ icon, title, subtitle, price }: { icon: ReactNode; title: string; subtitle: string; price: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-100 bg-zinc-50 text-zinc-500 transition-colors hover:bg-primary/10 hover:text-primary">
          {icon}
        </div>
        <div>
          <p className="text-sm font-bold text-zinc-900">{title}</p>
          <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">{subtitle}</p>
        </div>
      </div>
      <span className="font-headline text-sm font-extrabold text-zinc-900">{price}</span>
    </div>
  )
}

function PaymentTab({
  active,
  onClick,
  icon,
  label,
  color,
}: {
  active: boolean
  onClick: () => void
  icon: ReactNode
  label: string
  color: string
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center rounded-2xl border-2 p-5 transition-all ${
        active ? 'border-primary bg-white ring-4 ring-primary/5 shadow-md shadow-primary/10' : 'border-transparent bg-white/60 hover:border-zinc-300'
      }`}
    >
      <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl text-white ${color}`}>{icon}</div>
      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-800">{label}</span>
      {active ? <motion.div layoutId="payment-tab-active" className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" /> : null}
    </button>
  )
}

export default function PaymentPage() {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('momo')
  const [phoneNumber, setPhoneNumber] = useState('')

  return (
    <section className="mx-auto w-full max-w-7xl space-y-10">
      <div className="space-y-3">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block text-xs font-bold uppercase tracking-widest text-primary"
        >
          Paiement sécurisé
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold tracking-tight text-zinc-900 lg:text-5xl"
        >
          Finaliser votre investissement
        </motion.h2>
        <p className="max-w-3xl text-sm text-zinc-500">
          Validez votre campagne et choisissez la méthode de règlement adaptée à votre entreprise.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <motion.section
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative overflow-hidden rounded-2xl border border-zinc-100 bg-white p-8 shadow-[0_24px_48px_-18px_rgba(46,47,47,0.14)]"
          >
            <div className="pointer-events-none absolute -bottom-14 -right-12 rotate-12 opacity-[0.04]">
              <ReceiptText size={220} className="text-primary" />
            </div>

            <h3 className="mb-8 flex items-center gap-2 text-xl font-bold text-zinc-800">
              <ReceiptText className="text-primary" size={22} />
              Récapitulatif
            </h3>

            <div className="space-y-8">
              <div>
                <label className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-zinc-400">Campagne active</label>
                <p className="text-2xl font-extrabold text-zinc-900">Phase de croissance globale T4</p>
              </div>

              <div className="space-y-6 border-t border-zinc-100 pt-6">
                <SummaryItem
                  icon={<MousePointerClick size={20} />}
                  title="Marketing à la performance"
                  subtitle="Gestion Google & Meta Ads"
                  price="2 560 000 FCFA"
                />
                <SummaryItem
                  icon={<PenTool size={20} />}
                  title="Production créative"
                  subtitle="4 motions, 10 visuels fixes"
                  price="1 280 000 FCFA"
                />
                <SummaryItem
                  icon={<LineChart size={20} />}
                  title="Pilotage analytique"
                  subtitle="Tableau de bord temps réel"
                  price="685 000 FCFA"
                />
              </div>

              <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-zinc-500">Sous-total</span>
                  <span className="text-sm font-semibold text-zinc-800">4 525 000 FCFA</span>
                </div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-zinc-500">TVA (5%)</span>
                  <span className="text-sm font-semibold text-zinc-800">226 250 FCFA</span>
                </div>
                <div className="flex items-center justify-between border-t border-zinc-200 pt-4">
                  <span className="text-lg font-bold text-zinc-800">Total à payer</span>
                  <span className="text-3xl font-black text-primary">4 751 250 FCFA</span>
                </div>
              </div>
            </div>
          </motion.section>

          <div className="flex flex-wrap items-center gap-6 px-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} />
              PCI DSS
            </div>
            <div className="flex items-center gap-2">
              <Lock size={16} />
              SSL 256 bits
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-3xl border border-zinc-200/60 bg-zinc-100/50 p-4 md:p-8"
          >
            <h3 className="mb-8 px-3 text-2xl font-extrabold text-zinc-800 md:px-0">Mode de paiement</h3>

            <div className="mb-8 grid grid-cols-1 gap-4 px-3 md:grid-cols-3 md:px-0">
              <PaymentTab
                active={selectedMethod === 'momo'}
                onClick={() => setSelectedMethod('momo')}
                icon={<Smartphone size={24} />}
                label="MTN MoMo"
                color="bg-amber-400"
              />
              <PaymentTab
                active={selectedMethod === 'orange'}
                onClick={() => setSelectedMethod('orange')}
                icon={<Banknote size={24} />}
                label="Orange Money"
                color="bg-orange-500"
              />
              <PaymentTab
                active={selectedMethod === 'card'}
                onClick={() => setSelectedMethod('card')}
                icon={<CreditCard size={24} />}
                label="Carte"
                color="bg-zinc-800"
              />
            </div>

            <motion.div layout className="rounded-3xl border border-zinc-100 bg-white p-7 shadow-[0_18px_42px_-20px_rgba(46,47,47,0.24)]">
              <AnimatePresence mode="wait">
                {selectedMethod === 'momo' || selectedMethod === 'orange' ? (
                  <motion.div
                    key="mobile-money"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="mb-3 block text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                        Numéro {selectedMethod === 'momo' ? 'MoMo' : 'Orange Money'}
                      </label>
                      <div className="group relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5">
                          <span className="text-sm font-bold text-zinc-400">+237</span>
                        </div>
                        <input
                          type="text"
                          value={phoneNumber}
                          onChange={(event) => setPhoneNumber(event.target.value)}
                          className="w-full rounded-2xl border-2 border-transparent bg-zinc-50 py-4 pl-16 pr-5 font-semibold text-zinc-900 transition-all placeholder:text-zinc-300 focus:border-primary/20 focus:bg-white focus:ring-0"
                          placeholder="6XX XXX XXX"
                        />
                      </div>
                      <p className="mt-3 flex items-center gap-1 text-[10px] italic text-zinc-400">
                        <Info size={12} />
                        Une demande de validation sera envoyée sur votre téléphone.
                      </p>
                    </div>

                    <div className="flex gap-3 rounded-2xl border border-primary/10 bg-primary/5 p-4">
                      <Info className="shrink-0 text-primary" size={18} />
                      <p className="text-xs leading-relaxed text-primary/80">
                        En cliquant sur « Payer maintenant », vous autorisez Perfect Agency à initier une transaction unique via notre passerelle sécurisée.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="card"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Numéro de carte</label>
                        <input
                          className="w-full rounded-2xl border-2 border-transparent bg-zinc-50 px-5 py-4 transition-all focus:border-primary/20 focus:bg-white focus:ring-0"
                          placeholder="0000 0000 0000 0000"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Expiration</label>
                        <input
                          className="w-full rounded-2xl border-2 border-transparent bg-zinc-50 px-5 py-4 transition-all focus:border-primary/20 focus:bg-white focus:ring-0"
                          placeholder="MM/AA"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-zinc-500">CVC</label>
                        <input
                          className="w-full rounded-2xl border-2 border-transparent bg-zinc-50 px-5 py-4 transition-all focus:border-primary/20 focus:bg-white focus:ring-0"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 space-y-4">
                <button className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-primary to-primary-container py-5 text-lg font-black tracking-wide text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.98]">
                  <span>Payer maintenant</span>
                  <ChevronRight className="transition-transform group-hover:translate-x-1" size={20} />
                </button>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Transaction sécurisée propulsée par AgencyPay</p>
                  <Link
                    to="/client/campaigns/new"
                    className="text-[11px] font-bold text-primary transition-colors hover:text-primary/80"
                  >
                    Retour au créateur de campagne
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

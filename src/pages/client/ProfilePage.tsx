import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Building2, Check, User } from 'lucide-react'

type FormData = {
  fullName: string
  phone: string
  email: string
  businessName: string
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

type AccountType = 'individual' | 'business'

type InputFieldProps = {
  label: string
  value: string
  type?: 'text' | 'password' | 'email'
  placeholder?: string
  onChange?: (value: string) => void
}

function InputField({ label, value, type = 'text', placeholder, onChange }: InputFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold uppercase tracking-widest text-outline">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange?.(event.target.value)}
        className="w-full rounded-xl border-none bg-white p-4 text-on-surface shadow-sm transition-all placeholder:text-outline/50 focus:ring-2 focus:ring-primary"
      />
    </div>
  )
}

export default function ProfilePage() {
  const [accountType, setAccountType] = useState<AccountType>('business')
  const [formData, setFormData] = useState<FormData>({
    fullName: 'Alex Sterling',
    phone: '+237 6 90 00 12 34',
    email: 'alex@perfectagency.co',
    businessName: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }))
  }

  return (
    <section className="mx-auto w-full max-w-5xl selection:bg-primary/20">
      <div className="mb-16">
        <h2 className="mb-3 text-4xl font-extrabold tracking-tight text-on-surface">Paramètres du compte</h2>
        <p className="max-w-xl leading-relaxed text-on-surface-variant">
          Mettez à jour votre profil, vos préférences de facturation et la sécurité de votre compte client.
        </p>
      </div>

      <form className="space-y-20" onSubmit={(event) => event.preventDefault()}>
        <section className="grid grid-cols-1 gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-on-surface">Identité principale</h3>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
              Ces informations sont utilisées pour la communication opérationnelle et la facturation.
            </p>
          </div>
          <div className="space-y-6 md:col-span-3">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <InputField label="Nom complet" value={formData.fullName} onChange={(value) => updateField('fullName', value)} />
              <InputField label="Numéro de téléphone" value={formData.phone} onChange={(value) => updateField('phone', value)} />
            </div>
            <InputField label="Adresse e-mail" value={formData.email} onChange={(value) => updateField('email', value)} />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-12 border-t border-outline/10 pt-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-on-surface">Type de compte</h3>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
              Choisissez votre mode d'utilisation. Le compte entreprise active les options d'équipe et la facturation multi-utilisateur.
            </p>
          </div>
          <div className="space-y-8 md:col-span-3">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setAccountType('individual')}
                className={`relative rounded-2xl border-2 p-6 text-left transition-all ${
                  accountType === 'individual'
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-transparent bg-white hover:border-outline/20'
                }`}
              >
                <User className={`mb-4 h-6 w-6 ${accountType === 'individual' ? 'text-primary' : 'text-outline'}`} />
                <p className="font-bold text-on-surface">Individuel</p>
                <p className="mt-1 text-xs text-outline">Usage personnel ou freelance.</p>
                {accountType === 'individual' ? (
                  <div className="absolute right-4 top-4 rounded-full bg-primary p-1 text-white">
                    <Check className="h-3 w-3" />
                  </div>
                ) : null}
              </button>

              <button
                type="button"
                onClick={() => setAccountType('business')}
                className={`relative rounded-2xl border-2 p-6 text-left transition-all ${
                  accountType === 'business'
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-transparent bg-white hover:border-outline/20'
                }`}
              >
                <Building2 className={`mb-4 h-6 w-6 ${accountType === 'business' ? 'text-primary' : 'text-outline'}`} />
                <p className="font-bold text-on-surface">Entreprise</p>
                <p className="mt-1 text-xs text-outline">Accès complet équipe et pilotage agence.</p>
                {accountType === 'business' ? (
                  <div className="absolute right-4 top-4 rounded-full bg-primary p-1 text-white">
                    <Check className="h-3 w-3" />
                  </div>
                ) : null}
              </button>
            </div>

            <AnimatePresence>
              {accountType === 'business' ? (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <InputField
                    label="Nom de l'entreprise"
                    placeholder="Ex. Sterling Creative SARL"
                    value={formData.businessName}
                    onChange={(value) => updateField('businessName', value)}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-12 border-t border-outline/10 pt-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-on-surface">Sécurité</h3>
            <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
              Changez votre mot de passe régulièrement pour protéger vos données de campagnes.
            </p>
          </div>
          <div className="space-y-6 md:col-span-3">
            <InputField
              label="Mot de passe actuel"
              type="password"
              placeholder="••••••••"
              value={formData.currentPassword}
              onChange={(value) => updateField('currentPassword', value)}
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <InputField
                label="Nouveau mot de passe"
                type="password"
                placeholder="Minimum 8 caractères"
                value={formData.newPassword}
                onChange={(value) => updateField('newPassword', value)}
              />
              <InputField
                label="Confirmer le mot de passe"
                type="password"
                placeholder="Minimum 8 caractères"
                value={formData.confirmPassword}
                onChange={(value) => updateField('confirmPassword', value)}
              />
            </div>
          </div>
        </section>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-outline/10 pb-20 pt-12 sm:flex-row">
          <button type="button" className="text-sm font-medium text-on-surface-variant transition-colors hover:text-red-600">
            Désactiver le compte
          </button>
          <div className="flex w-full gap-4 sm:w-auto">
            <button
              type="button"
              className="flex-1 rounded-xl bg-surface-container px-8 py-3.5 text-sm font-bold text-on-surface transition-all hover:bg-outline/10 sm:flex-none"
            >
              Annuler
            </button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="flex-1 rounded-xl bg-gradient-to-br from-primary to-primary-container px-10 py-3.5 text-sm font-bold text-white shadow-xl shadow-primary/20 sm:flex-none"
            >
              Enregistrer les modifications
            </motion.button>
          </div>
        </div>
      </form>
    </section>
  )
}

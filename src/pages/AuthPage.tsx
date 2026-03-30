import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowRight,
  TrendingUp,
  Rocket,
  Chrome,
  Slack,
  Phone,
  Building2,
  User,
  Mail,
  Lock,
} from 'lucide-react'

type AuthMode = 'login' | 'signup'
type AccountType = 'individual' | 'business'
type FeedbackType = 'error' | 'success'

const API_BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:4000'

type Feedback = {
  type: FeedbackType
  message: string
}

type AuthUser = {
  id: string
  name: string
  email: string
  role: string
}

async function requestAuth<T>(path: string, payload: Record<string, unknown>): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(payload),
  })

  const data = (await response.json().catch(() => null)) as { message?: string } | null

  if (!response.ok) {
    const fallbackMessage = path === '/auth/login'
      ? 'Connexion impossible. Vérifiez vos identifiants.'
      : 'Inscription impossible. Merci de réessayer.'
    throw new Error(data?.message ?? fallbackMessage)
  }

  return data as T
}

function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '')
}

export default function AuthPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<AuthMode>('login')
  const [accountType, setAccountType] = useState<AccountType>('individual')
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [loading, setLoading] = useState<AuthMode | null>(null)

  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [signupPhone, setSignupPhone] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [companyName, setCompanyName] = useState('')

  const isLoginLoading = loading === 'login'
  const isSignupLoading = loading === 'signup'

  const toggleMode = () => {
    setMode((previousMode) => (previousMode === 'login' ? 'signup' : 'login'))
    setFeedback(null)
  }

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback(null)

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setFeedback({ type: 'error', message: 'Veuillez entrer votre e-mail et votre mot de passe.' })
      return
    }

    try {
      setLoading('login')
      const user = await requestAuth<AuthUser>('/auth/login', {
        email: loginEmail.trim().toLowerCase(),
        password: loginPassword,
      })

      if (rememberMe) {
        localStorage.setItem('auth_user', JSON.stringify(user))
      } else {
        sessionStorage.setItem('auth_user', JSON.stringify(user))
      }

      navigate('/dashboard')
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'Erreur inattendue pendant la connexion.',
      })
    } finally {
      setLoading(null)
    }
  }

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback(null)

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim()
    const cleanPhone = normalizePhone(signupPhone)

    if (!firstName.trim() || !lastName.trim() || !signupEmail.trim() || !signupPassword.trim() || !cleanPhone) {
      setFeedback({ type: 'error', message: 'Veuillez renseigner tous les champs obligatoires.' })
      return
    }

    if (cleanPhone.length < 9) {
      setFeedback({ type: 'error', message: 'Le numéro doit contenir au moins 9 chiffres.' })
      return
    }

    if (accountType === 'business' && !companyName.trim()) {
      setFeedback({ type: 'error', message: "Veuillez renseigner le nom de votre entreprise." })
      return
    }

    try {
      setLoading('signup')
      await requestAuth<AuthUser>('/auth/register', {
        name: fullName,
        email: signupEmail.trim().toLowerCase(),
        password: signupPassword,
        phone: cleanPhone,
        role: 'client',
        account_type: accountType,
        business_name: accountType === 'business' ? companyName.trim() : '',
      })

      setMode('login')
      setLoginEmail(signupEmail.trim().toLowerCase())
      setLoginPassword('')
      setFeedback({
        type: 'success',
        message: 'Compte créé. Vérifiez votre e-mail avant de vous connecter.',
      })

      setFirstName('')
      setLastName('')
      setSignupEmail('')
      setSignupPhone('')
      setSignupPassword('')
      setCompanyName('')
      setAccountType('individual')
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : "Erreur inattendue pendant l'inscription.",
      })
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="max-w-xl w-full">
          <AnimatePresence mode="wait">
            {mode === 'login' ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-surface rounded-2xl shadow-2xl shadow-black/5 overflow-hidden border border-gray-100"
              >
                <div className="p-8 md:p-12">
                  <div className="mb-10">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-2 block">Espace client</span>
                    <h1 className="text-4xl font-extrabold text-ink font-headline tracking-tight mb-4">Bon retour</h1>
                    <p className="text-ink-muted text-sm leading-relaxed max-w-xs">
                      Retrouvez vos performances, vos campagnes et vos prochains leviers de croissance.
                    </p>
                  </div>

                  {feedback && (
                    <div
                      className={`mb-6 rounded-xl border px-4 py-3 text-sm ${
                        feedback.type === 'error'
                          ? 'border-red-200 bg-red-50 text-red-700'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {feedback.message}
                    </div>
                  )}

                  <form className="space-y-6" onSubmit={handleLogin}>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-ink" htmlFor="email">Adresse e-mail</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
                        <input
                          type="email"
                          id="email"
                          value={loginEmail}
                          onChange={(event) => setLoginEmail(event.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border-0 bg-surface-alt focus:ring-2 focus:ring-primary transition-all text-sm font-medium outline-none"
                          placeholder="nom@entreprise.com"
                          autoComplete="email"
                          disabled={isLoginLoading}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-ink" htmlFor="password">Mot de passe</label>
                        <button type="button" className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">
                          Mot de passe oublié ?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
                        <input
                          type="password"
                          id="password"
                          value={loginPassword}
                          onChange={(event) => setLoginPassword(event.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border-0 bg-surface-alt focus:ring-2 focus:ring-primary transition-all text-sm font-medium outline-none"
                          placeholder="••••••••"
                          autoComplete="current-password"
                          disabled={isLoginLoading}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 py-1">
                      <input
                        type="checkbox"
                        id="remember"
                        checked={rememberMe}
                        onChange={(event) => setRememberMe(event.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                        disabled={isLoginLoading}
                      />
                      <label htmlFor="remember" className="text-xs font-medium text-ink-muted">
                        Rester connecté pendant 30 jours
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoginLoading}
                      className="w-full vibrant-gradient text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isLoginLoading ? 'Connexion...' : 'Accéder à mon espace'}
                      {!isLoginLoading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                  </form>

                  <div className="mt-10 pt-8 border-t border-gray-100">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-ink-muted mb-4">Ou se connecter avec</p>
                    <div className="grid grid-cols-2 gap-4">
                      <button type="button" className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface-alt text-ink text-sm font-bold hover:bg-gray-200 transition-colors">
                        <Chrome size={18} />
                        Google
                      </button>
                      <button type="button" className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface-alt text-ink text-sm font-bold hover:bg-gray-200 transition-colors">
                        <Slack size={18} />
                        Slack
                      </button>
                    </div>
                  </div>

                  <div className="mt-8 text-center">
                    <p className="text-sm text-ink-muted">
                      Nouveau chez Perfect Agency ?{' '}
                      <button onClick={toggleMode} className="text-primary font-bold hover:underline">
                        Créer votre compte
                      </button>
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-surface-alt rounded-2xl shadow-2xl shadow-black/5 overflow-hidden border border-gray-100 relative"
              >
                <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none overflow-hidden">
                  <svg className="w-full h-full fill-primary" viewBox="0 0 100 100">
                    <path d="M0 100 L50 20 L100 100 Z" />
                  </svg>
                </div>

                <div className="p-8 md:p-12 relative z-10">
                  <div className="mb-10">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-2 block">Bienvenue</span>
                    <h2 className="text-4xl font-extrabold text-ink font-headline tracking-tight mb-4">Créez votre compte en quelques étapes</h2>
                    <p className="text-ink-muted text-sm leading-relaxed max-w-xs">
                      Lancez votre accompagnement avec une équipe experte, locale et orientée résultats.
                    </p>
                  </div>

                  {feedback && (
                    <div
                      className={`mb-6 rounded-xl border px-4 py-3 text-sm ${
                        feedback.type === 'error'
                          ? 'border-red-200 bg-red-50 text-red-700'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {feedback.message}
                    </div>
                  )}

                  <form className="space-y-5" onSubmit={handleSignup}>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-ink" htmlFor="firstName">Prénom</label>
                        <input
                          type="text"
                          id="firstName"
                          value={firstName}
                          onChange={(event) => setFirstName(event.target.value)}
                          className="w-full px-4 py-3 rounded-xl border-0 bg-surface focus:ring-2 focus:ring-primary transition-all text-sm font-medium outline-none"
                          disabled={isSignupLoading}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-ink" htmlFor="lastName">Nom</label>
                        <input
                          type="text"
                          id="lastName"
                          value={lastName}
                          onChange={(event) => setLastName(event.target.value)}
                          className="w-full px-4 py-3 rounded-xl border-0 bg-surface focus:ring-2 focus:ring-primary transition-all text-sm font-medium outline-none"
                          disabled={isSignupLoading}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-ink" htmlFor="signupEmail">E-mail professionnel</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
                        <input
                          type="email"
                          id="signupEmail"
                          value={signupEmail}
                          onChange={(event) => setSignupEmail(event.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border-0 bg-surface focus:ring-2 focus:ring-primary transition-all text-sm font-medium outline-none"
                          placeholder="nom@entreprise.com"
                          autoComplete="email"
                          disabled={isSignupLoading}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-ink" htmlFor="phone">Numéro de téléphone</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
                        <input
                          type="tel"
                          id="phone"
                          value={signupPhone}
                          onChange={(event) => setSignupPhone(event.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border-0 bg-surface focus:ring-2 focus:ring-primary transition-all text-sm font-medium outline-none"
                          placeholder="+237 6XX XX XX XX"
                          autoComplete="tel"
                          disabled={isSignupLoading}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-ink" htmlFor="signupPassword">Mot de passe</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" size={16} />
                        <input
                          type="password"
                          id="signupPassword"
                          value={signupPassword}
                          onChange={(event) => setSignupPassword(event.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border-0 bg-surface focus:ring-2 focus:ring-primary transition-all text-sm font-medium outline-none"
                          placeholder="Créez un mot de passe"
                          autoComplete="new-password"
                          disabled={isSignupLoading}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-ink">Type de compte</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setAccountType('individual')}
                          disabled={isSignupLoading}
                          className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all border-2 ${
                            accountType === 'individual'
                              ? 'bg-primary border-primary text-white shadow-md'
                              : 'bg-surface border-transparent text-ink-muted hover:border-primary/30'
                          }`}
                        >
                          <User size={14} />
                          Particulier
                        </button>
                        <button
                          type="button"
                          onClick={() => setAccountType('business')}
                          disabled={isSignupLoading}
                          className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all border-2 ${
                            accountType === 'business'
                              ? 'bg-primary border-primary text-white shadow-md'
                              : 'bg-surface border-transparent text-ink-muted hover:border-primary/30'
                          }`}
                        >
                          <Building2 size={14} />
                          Marque / entreprise
                        </button>
                      </div>
                    </div>

                    <AnimatePresence>
                      {accountType === 'business' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-2 overflow-hidden"
                        >
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-ink" htmlFor="company">Nom de l'entreprise</label>
                          <input
                            type="text"
                            id="company"
                            value={companyName}
                            onChange={(event) => setCompanyName(event.target.value)}
                            className="w-full px-4 py-3 rounded-xl border-0 bg-surface focus:ring-2 focus:ring-primary transition-all text-sm font-medium outline-none"
                            placeholder="Nom de votre entreprise"
                            disabled={isSignupLoading}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSignupLoading}
                        className="w-full bg-ink text-white font-bold py-4 rounded-xl shadow-xl hover:bg-black active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSignupLoading ? 'Création du compte...' : 'Créer mon compte'}
                        {!isSignupLoading && <Rocket size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />}
                      </button>
                    </div>

                    <p className="text-[10px] text-center text-ink-muted uppercase tracking-widest font-medium px-4 leading-relaxed">
                      En vous inscrivant, vous acceptez nos{' '}
                      <button type="button" className="text-primary hover:underline">conditions d'utilisation</button>{' '}
                      ainsi que notre{' '}
                      <button type="button" className="text-primary hover:underline">politique de confidentialité</button>.
                    </p>
                  </form>

                  <div className="mt-10 p-6 rounded-2xl bg-surface/50 border border-gray-200/50 relative overflow-hidden">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl vibrant-gradient flex items-center justify-center text-white shadow-lg shadow-primary/20">
                        <TrendingUp size={24} />
                      </div>
                      <div>
                        <div className="text-xl font-bold font-headline text-ink">142%</div>
                        <div className="text-[10px] uppercase font-bold tracking-widest text-ink-muted">Croissance moyenne observée</div>
                      </div>
                    </div>
                    <div className="absolute bottom-0 right-0 w-32 opacity-10">
                      <svg className="stroke-primary fill-none stroke-[2]" viewBox="0 0 100 40">
                        <path d="M0 40 Q 25 35, 50 20 T 100 0" />
                      </svg>
                    </div>
                  </div>

                  <div className="mt-8 text-center">
                    <p className="text-sm text-ink-muted">
                      Vous avez déjà un compte ?{' '}
                      <button onClick={toggleMode} className="text-primary font-bold hover:underline">
                        Accéder à mon espace
                      </button>
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { AlternateEmail, Public, Rocket, Send } from './Icons'

export default function Footer() {
  return (
    <footer className="bg-zinc-50 py-12 px-6 border-t border-zinc-200">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/perfect-agency_logo.png"
              alt="Logo Perfect Agency"
              className="h-10 w-auto object-contain"
            />
            <div className="font-headline font-bold text-zinc-950 text-xl">Perfect Agency</div>
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed max-w-xs">
            Agence digitale premium basée au Cameroun, nous accompagnons les marques ambitieuses avec une approche claire, moderne et orientée résultats.
          </p>
          <div className="flex gap-4">
            <Public className="w-5 h-5 text-zinc-400 hover:text-primary transition-colors cursor-pointer" />
            <AlternateEmail className="w-5 h-5 text-zinc-400 hover:text-primary transition-colors cursor-pointer" />
            <Rocket className="w-5 h-5 text-zinc-400 hover:text-primary transition-colors cursor-pointer" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="font-bold text-sm uppercase tracking-widest text-zinc-950">Pages</div>
          <ul className="space-y-2">
            <li>
              <Link className="text-xs text-zinc-500 hover:text-primary transition-colors" to="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className="text-xs text-zinc-500 hover:text-primary transition-colors" to="/why-us">
                Pourquoi nous
              </Link>
            </li>
            <li>
              <Link className="text-xs text-zinc-500 hover:text-primary transition-colors" to="/success-stories">
                Cas clients
              </Link>
            </li>
            <li>
              <Link className="text-xs text-zinc-500 hover:text-primary transition-colors" to="/auth">
                Espace client
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <div className="font-bold text-sm uppercase tracking-widest text-zinc-950">Ressources</div>
          <ul className="space-y-2">
            <li><span className="text-xs text-zinc-500">Politique de confidentialité</span></li>
            <li><span className="text-xs text-zinc-500">Conditions d'utilisation</span></li>
            <li><span className="text-xs text-zinc-500">Support</span></li>
            <li><span className="text-xs text-zinc-500">Documentation API</span></li>
          </ul>
        </div>

        <div className="space-y-4">
          <div className="font-bold text-sm uppercase tracking-widest text-zinc-950">S'abonner</div>
          <p className="text-xs text-zinc-500">Recevez des conseils simples et premium pour faire grandir votre marque au Cameroun et à l'international.</p>
          <form className="flex" onSubmit={(event) => event.preventDefault()}>
            <input
              className="w-full bg-zinc-200 border-none rounded-l-xl text-xs px-4 focus:ring-1 focus:ring-primary outline-none"
              placeholder="Adresse e-mail"
              type="email"
            />
            <button className="bg-primary text-white px-4 py-2 rounded-r-xl" type="submit">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-xs text-zinc-500">© 2026 Perfect Agency. Tous droits réservés.</div>
        <div className="flex gap-6">
          <span className="text-xs text-zinc-500">LinkedIn</span>
          <span className="text-xs text-zinc-500">Twitter</span>
          <span className="text-xs text-zinc-500">Instagram</span>
        </div>
      </div>
    </footer>
  )
}

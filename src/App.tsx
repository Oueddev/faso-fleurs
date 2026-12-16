import React, { useState } from 'react'
import { Phone, Truck, Sparkles, Mail, MapPin, Clock, Instagram, Facebook, WhatsApp as WhatsAppIcon } from 'lucide-react'

const SERVICES = [
  {
    icon: Sparkles,
    title: 'Bouquets de fleurs',
    description: 'Des compositions fraîches et élégantes pour toutes les occasions, réalisées avec des fleurs du Burkina Faso.',
  },
  {
    icon: Truck,
    title: 'Livraison rapide',
    description: 'Nous livrons vos bouquets à Ouagadougou et ses environs avec soin et ponctualité.',
  },
  {
    icon: Clock,
    title: 'Décoration d\'événements',
    description: 'Mariages, anniversaires et événements corporatifs : nous sublimons vos espaces avec des arrangements floraux.',
  },
]

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1504742489030-a5d7d5a8c0f9?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1557804506-65ed2a8d2c84?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1533817807890-c28cf8003d7f?w=800&auto=format&fit=crop&q=80',
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => setFormSubmitted(false), 4000)
  }

  return (
    <div className="min-h-screen bg-deepgreen-950 text-white selection:bg-gold-500 selection:text-deepgreen-950">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-deepgreen-900/90 backdrop-blur-md border-b border-deepgreen-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gold-300 hover:text-white focus:outline-none"
              aria-label="Ouvrir le menu"
            >
              <span className="sr-only">Ouvrir le menu principal</span>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-deepgreen-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 8.988 9.246 9 6.253 9 3.253 9 1 11.253 1 15c0 3.737 2.253 5.737 5.253 5.737h4.5C20.747 15 23 12.753 23 9c0-3.737-2.253-5.737-5.253-5.737-2.993 0-4.579.012-6.253 1" />
                </svg>
              </div>
              <span className="font-bold text-xl tracking-tight text-gold-300">Faso Fleurs</span>
            </div>
            <nav className="hidden lg:flex items-center gap-6">
              <a href="#services" className="text-deepgreen-200 hover:text-gold-400 transition-colors">Nos services</a>
              <a href="#gallery" className="text-deepgreen-200 hover:text-gold-400 transition-colors">Galerie</a>
              <a href="#contact" className="text-deepgreen-200 hover:text-gold-400 transition-colors">Contact</a>
            </nav>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-deepgreen-900 border-b border-deepgreen-800">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
              <a href="#services" className="block text-deepgreen-200 hover:text-gold-400 py-2 transition-colors">Nos services</a>
              <a href="#gallery" className="block text-deepgreen-200 hover:text-gold-400 py-2 transition-colors">Galerie</a>
              <a href="#contact" className="block text-deepgreen-200 hover:text-gold-400 py-2 transition-colors">Contact</a>
              <a href="https://wa.me/22670000000" className="block bg-gold-500 text-deepgreen-900 font-semibold py-2 px-4 rounded-lg text-center hover:bg-gold-400 transition-colors">Commander sur WhatsApp</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1600&auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/30 bg-deepgreen-800/50 backdrop-blur-sm text-gold-300 text-sm font-medium uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            Ouagadougou, Burkina Faso
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
            Des fleurs qui racontent<br />
            <span className="text-gold-400 italic">votre histoire</span>
          </h1>
          <p className="text-lg sm:text-xl text-deepgreen-200 max-w-2xl mx-auto mb-10">
            Faso Fleurs vous propose des compositions fraîches, élégantes et créatives pour toutes vos occasions spéciales à Ouagadougou.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/22670000000"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 text-deepgreen-900 font-bold rounded-xl text-lg hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/25"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Commander sur WhatsApp
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 px-8 py-4 border border-gold-500/50 bg-deepgreen-800/50 text-gold-300 font-medium rounded-xl text-lg hover:bg-gold-500/20 transition-all backdrop-blur-sm"
            >
              Découvrir nos services
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-deepgreen-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Nos services</h2>
            <div className="w-16 h-1 bg-gold-500 mx-auto rounded-full" />
            <p className="text-deepgreen-300 mt-4 max-w-xl mx-auto">Des solutions florales pour chaque moment de votre vie</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl border border-deepgreen-800 bg-deepgreen-850/50 hover:border-gold-500/50 hover:bg-deepgreen-800 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-deepgreen-950 transition-colors">
                  <service.icon className="w-6 h-6 text-gold-400 group-hover:text-deepgreen-950" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-400 transition-colors">{service.title}</h3>
                <p className="text-deepgreen-300 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-deepgreen-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Notre galerie</h2>
            <div className="w-16 h-1 bg-gold-500 mx-auto rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((src, index) => (
              <div key={index} className="aspect-square rounded-xl overflow-hidden border border-deepgreen-800 group cursor-pointer">
                <img
                  src={src}
                  alt={`Composition florale ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-deepgreen-900/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-gold-300 text-sm font-medium uppercase tracking-wider">Voir plus</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-deepgreen-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Contactez-nous</h2>
            <p className="text-deepgreen-300 max-w-xl mx-auto">
              Une question ? Une commande ? Écrivez-nous, nous vous répondrons dans les plus brefs délais.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-deepgreen-200 mb-2">
                  Votre nom
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-deepgreen-800 border border-deepgreen-700 text-white focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent placeholder:text-deepgreen-500"
                  placeholder="Jean Kaboré"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-deepgreen-200 mb-2">
                  Adresse email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-deepgreen-800 border border-deepgreen-700 text-white focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent placeholder:text-deepgreen-500"
                  placeholder="jean@example.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-deepgreen-200 mb-2">
              Message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                className="w-full px-4 py-3 rounded-xl bg-deepgreen-800 border border-deepgreen-700 text-white focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent placeholder:text-deepgreen-500"
                placeholder="Dites-nous ce dont vous avez besoin..."
              />
            </div>
            <button
              type="submit"
              className="w-full px-8 py-4 bg-gold-500 text-deepgreen-900 font-bold rounded-xl hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/25"
            >
              Envoyer le message
            </button>
          </form>

          {formSubmitted && (
            <div className="mt-6 p-4 rounded-xl bg-gold-500/10 border border-gold-500/30 text-gold-300">
              Merci ! Votre message a été envoyé. Nous vous contacterons bientôt.
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-deepgreen-800 bg-deepgreen-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gold-500 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-deepgreen-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 8.988 9.246 9 6.253 9 3.253 9 1 11.253 1 15c0 3.737 2.253 5.737 5.253 5.737h4.5C20.747 15 23 12.753 23 9c0-3.737-2.253-5.737-5.253-5.737-2.993 0-4.579.012-6.253 1" />
                </svg>
              </div>
              <span className="font-bold text-lg tracking-tight text-gold-300">Faso Fleurs</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 text-sm text-deepgreen-300">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-500" />
                Ouagadougou, Burkina Faso
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-500" />
                +226 70 00 00 00
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold-500" />
                contact@fasofleurs.bf
              </p>
            </div>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-lg bg-deepgreen-800 flex items-center justify-center text-deepgreen-200 hover:text-white hover:bg-deepgreen-700 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-deepgreen-800 flex items-center justify-center text-deepgreen-200 hover:text-white hover:bg-deepgreen-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://wa.me/22670000000" className="w-8 h-8 rounded-lg bg-deepgreen-800 flex items-center justify-center text-deepgreen-200 hover:text-white hover:bg-deepgreen-700 transition-colors">
                <WhatsAppIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-deepgreen-800 text-center text-deepgreen-500 text-sm">
            &copy; 2025 Faso Fleurs — Tous droits réservés
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

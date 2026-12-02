import { FaEnvelope, FaLocationDot, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-[#0F1E3D] text-white pt-16 md:pt-20">
      {/* Top border accent */}
      <div className="h-1 bg-gradient-to-r from-transparent via-accent to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-12">
          {/* Column 1 - Brand */}
          <div>
            <div className="mb-6">
              <div className="mb-4">
                <span className="inline-block bg-white rounded-2xl px-3 py-1 shadow-md"><Logo size="lg" /></span>
              </div>
              <p className="text-gray-300 text-sm font-light">
                Votre partenaire de confiance pour un nettoyage professionnel de qualité supérieure.
              </p>
            </div>
            {/* Social Links */}
            <div className="flex gap-3">
              <a href="https://wa.me/2290196849437" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-accent hover:bg-orange-600 text-white flex items-center justify-center transition-all duration-200 cursor-pointer" title="WhatsApp">
                <FaWhatsapp className="w-5 h-5" />
              </a>
              <a href="tel:+2290196849437" className="w-10 h-10 rounded-lg bg-accent hover:bg-orange-600 text-white flex items-center justify-center transition-all duration-200 cursor-pointer" title="Appel téléphonique">
                <FaPhone className="w-4 h-4" />
              </a>
              <a href="mailto:contact@djeservices.bj" className="w-10 h-10 rounded-lg bg-accent hover:bg-orange-600 text-white flex items-center justify-center transition-all duration-200 cursor-pointer" title="Email">
                <FaEnvelope className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 - Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <li><a href="#services" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">Nettoyage professionnel</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">Hygiène et désinfection</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">Assainissement</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">Lutte antiparasitaire</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">Protection durable des bâtiments</a></li>
            </ul>
          </div>

          {/* Column 3 - Liens */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Liens</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">Accueil</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">À propos</a></li>
              <li><a href="#testimonials" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">Témoignages</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-accent transition-colors cursor-pointer text-sm">Politique de confidentialité</a></li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact</h3>
            <div className="space-y-4">
              <a href="tel:+2290196849437" className="flex items-center gap-3 text-gray-300 hover:text-accent transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-accent/10 group-hover:bg-accent flex items-center justify-center text-gray-400 group-hover:text-white">
                  <FaPhone className="w-4 h-4" />
                </div>
                <span className="text-sm">+229 01 96 84 94 37</span>
              </a>
              <a href="https://wa.me/2290196849437" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-accent transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-accent/10 group-hover:bg-[#25D366] flex items-center justify-center text-[#25D366] group-hover:text-white">
                  <FaWhatsapp className="w-5 h-5" />
                </div>
                <span className="text-sm">+229 01 96 84 94 37</span>
              </a>
              <a href="mailto:contact@djeservices.bj" className="flex items-center gap-3 text-gray-300 hover:text-accent transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-accent/10 group-hover:bg-accent flex items-center justify-center text-gray-400 group-hover:text-white">
                  <FaEnvelope className="w-4 h-4" />
                </div>
                <span className="text-sm">contact@djeservices.bj</span>
              </a>
              <div className="flex items-start gap-3 text-gray-300 pt-2">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-gray-400 flex-shrink-0 mt-0.5">
                  <FaLocationDot className="w-4 h-4" />
                </div>
                <span className="text-sm">Dèkoungbé, Bénin<br />Zone 1, Rue Principale</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="border-t border-gray-700 my-12"></div>

        {/* Bottom Section */}
        <div className="grid md:grid-cols-3 gap-6 py-8 text-center md:text-left">
          <div>
            <p className="text-gray-300 text-sm font-light">
              © 2026 DJÊ SERVICES - Tous droits réservés
            </p>
          </div>
          <div className="flex justify-center gap-6 text-sm text-gray-300">
            <a href="#" className="hover:text-accent transition-colors cursor-pointer">Légal</a>
            <a href="#" className="hover:text-accent transition-colors cursor-pointer">Confidentialité</a>
            <a href="#" className="hover:text-accent transition-colors cursor-pointer">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

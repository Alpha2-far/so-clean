import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-text text-white/80 pt-16 md:pt-24 pb-8">
      <div className="container-padding grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* About */}
        <div>
          <img src="https://res.cloudinary.com/dpknc20k0/image/upload/v1777114720/cxm7xehcxux81k7hf4vj.png" alt="So Clean Logo" className="h-12 object-contain bg-white p-2 rounded mb-6" />
          <p className="mb-6 leading-relaxed">
            So Clean... Votre bien-être, notre priorité. Nous proposons un service de nettoyage professionnel pour sublimer vos espaces de vie et de travail, ainsi qu'une blanchisserie de qualité.
          </p>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/socleanonline" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@soclean_bj" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
              {/* TikTok placeholder icon */}
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-bold text-white mb-6">Liens Rapides</h4>
          <ul className="space-y-3">
            <li><Link to="/" className="hover:text-accent transition-colors">Accueil</Link></li>
            <li><Link to="/about" className="hover:text-accent transition-colors">À Propos</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Services</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-xl font-bold text-white mb-6">Nos Services</h4>
          <ul className="space-y-3">
            <li><Link to="/services" className="hover:text-accent transition-colors">Collecte et Livraison</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Lavage & Repassage</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Nettoyage Professionnel</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Service Express 24h</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-bold text-white mb-6">Nos Coordonnées</h4>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin className="w-6 h-6 text-accent shrink-0" />
              <span>Cotonou, AKPAKPA, Avotrou</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-6 h-6 text-accent shrink-0" />
              <span>+229 01.61.339.000<br/>WhatsApp: 61 33 90 00</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-6 h-6 text-accent shrink-0" />
              <span>socleanonline@gmail.com</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="container-padding pt-8 border-t border-white/10 text-center text-sm">
        <p>© {new Date().getFullYear()} So Clean. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

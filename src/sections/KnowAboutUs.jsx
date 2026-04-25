import React from 'react';
import { motion } from 'framer-motion';
import { Info, CheckCircle2 } from 'lucide-react';
import SectionBadge from '../components/SectionBadge';
import { Link } from 'react-router-dom';

export default function KnowAboutUs() {
  const checkItems = [
    "Qualité garantie sur chaque article",
    "Livraison rapide en 48h (ou Express 24h)",
    "Plus de 5 ans d'expérience",
    "Service client à votre écoute"
  ];

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://res.cloudinary.com/dpknc20k0/image/upload/v1777120059/hgztnkl11ggmipfkbetn.png" 
                alt="So Clean Team" 
                className="w-full h-[600px] object-cover"
              />
            </div>
            
            {/* Overlapping Badge */}
            <div className="absolute -bottom-8 -right-8 md:-right-12 bg-accent p-8 rounded-2xl shadow-strong z-20 text-white w-48 text-center hidden md:block">
              <p className="text-5xl font-extrabold mb-2">5+</p>
              <p className="font-semibold uppercase tracking-wider text-sm">Années<br/>d'expérience</p>
            </div>
            
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-bg-secondary rounded-full blur-3xl opacity-50 -z-10"></div>
          </motion.div>

          {/* Right: Content */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <SectionBadge text="À propos de nous" icon={Info} />
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 mt-4">
              Des experts dédiés à votre <span className="text-accent">bien-être</span>.
            </h2>
            
            <p className="text-text-muted text-lg mb-8 leading-relaxed">
              Chez So Clean, nous comprenons que votre temps est précieux et que votre environnement influence votre bien-être. C'est pourquoi nous proposons des services de blanchisserie de qualité supérieure et un nettoyage professionnel d'espaces.
            </p>

            <ul className="space-y-4 mb-10">
              {checkItems.map((item, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1), duration: 0.4 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-semibold text-text">{item}</span>
                </motion.li>
              ))}
            </ul>

            <Link to="/about" className="btn-primary">
              Découvrir So Clean
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

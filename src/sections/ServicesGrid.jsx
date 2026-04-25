import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'classik',
    title: 'Linge Classique',
    description: 'Vestes, pantalons, chemises, cravates et manteaux. Entretien délicat de vos vêtements de tous les jours.',
    image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2039&auto=format&fit=crop',
    icon: CheckCircle2
  },
  {
    id: 'tradi',
    title: 'Tenues Traditionnelles',
    description: 'Agbada, Bomba, Bazin, Lessi. Un traitement spécial pour préserver l\'éclat et les couleurs de vos tenues.',
    image: 'https://i.pinimg.com/736x/b8/4b/94/b84b94c8506f8da8619216953291b9a8.jpg',
    icon: CheckCircle2
  },
  {
    id: 'luxe',
    title: 'Vêtements de Luxe & Mariage',
    description: 'Robes de mariée, smokings, costumes 3 pièces. Expertise haut de gamme pour vos plus beaux vêtements.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2070&auto=format&fit=crop',
    icon: CheckCircle2
  },
  {
    id: 'literie',
    title: 'Literie & Linge de maison',
    description: 'Draps, couettes, couvertures, rideaux et tapis. Assurez l\'hygiène de votre intérieur.',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1974&auto=format&fit=crop',
    icon: CheckCircle2
  },
  {
    id: 'forfaits',
    title: 'Forfaits Abonnements',
    description: 'Forfait Mini (10 pièces) ou Maxi (19 pièces) valables 20 à 30 jours pour un budget maîtrisé.',
    image: 'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?q=80&w=2070&auto=format&fit=crop',
    icon: CheckCircle2
  },
  {
    id: 'cleaning',
    title: 'Nettoyage d\'Espaces',
    description: 'Nettoyage professionnel d\'espaces de vie et de travail pour un environnement sain et agréable.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop',
    icon: CheckCircle2
  }
];

export default function ServicesGrid({ showHeading = false }) {
  return (
    <section className="section-padding bg-bg">
      <div className="container-padding">
        {showHeading && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-accent/10 text-accent px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wider mb-4 inline-block">
              Nos Services
            </span>
            <h2 className="heading-2 mb-6">Des solutions sur mesure pour votre linge et vos espaces</h2>
            <p className="text-text-muted text-lg">
              So Clean propose une gamme complète de services de nettoyage professionnel pour répondre à tous vos besoins.
            </p>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-card overflow-hidden shadow-sm hover:shadow-strong transition-all duration-300 border border-border"
            >
              {/* Image Header */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-text/80 to-transparent"></div>

                {/* Overlapping Icon */}
                <div className="absolute -bottom-6 right-8 w-14 h-14 bg-accent rounded-full flex items-center justify-center shadow-lg border-4 border-white z-10 transition-transform duration-300 group-hover:scale-110">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-8 pt-10">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
                <p className="text-text-muted mb-6 line-clamp-3">
                  {service.description}
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 font-bold text-text group-hover:text-accent transition-colors"
                >
                  Demander ce service
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

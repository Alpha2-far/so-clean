import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Shirt, Sparkles, Timer, ThumbsUp } from 'lucide-react';
import SectionBadge from '../components/SectionBadge';

const features = [
  {
    icon: Truck,
    title: 'Collecte & Livraison',
    description: 'Nous récupérons votre linge chez vous et vous le ramenons sous 48h.',
  },
  {
    icon: Shirt,
    title: 'Lavage & Repassage',
    description: 'Votre linge est lavé, repassé, plié et emballé avec le plus grand soin.',
  },
  {
    icon: Sparkles,
    title: 'Nettoyage Professionnel',
    description: 'Nous sublimons vos espaces de vie et de travail avec expertise.',
  },
  {
    icon: Timer,
    title: 'Service Express 24h',
    description: 'Besoin urgent ? Profitez de notre livraison express en moins de 24h.',
  },
];

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section className="section-padding bg-bg-secondary">
      <div className="container-padding">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionBadge text="Pourquoi nous choisir" icon={ThumbsUp} />
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Notre Engagement Qualité</h2>
            <p className="text-text-muted text-lg">
              Découvrez pourquoi de nombreux clients nous font confiance pour l'entretien de leur linge et de leurs espaces.
            </p>
          </motion.div>
        </div>

        {/* Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white p-8 rounded-card shadow-sm hover:shadow-strong transition-all duration-300"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                <feature.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import SectionBadge from '../components/SectionBadge';

const faqData = [
  {
    question: "Quels sont vos délais de livraison ?",
    answer: "Pour le service classique, la livraison est effectuée sous 48h. Nous proposons également un Service Express avec livraison en moins de 24h pour les urgences, moyennant une majoration tarifaire."
  },
  {
    question: "Comment fonctionnent les forfaits abonnements ?",
    answer: "Nous avons deux forfaits : Mini (10 pièces) et Maxi (19 pièces), valables respectivement 20 et 30 jours. Le paiement intégral est requis à la première collecte. Si vous ne consommez pas toutes vos pièces avant l'expiration, vous pouvez activer un nouveau forfait pour les conserver."
  },
  {
    question: "Les frais de collecte et de livraison sont-ils inclus ?",
    answer: "À Cotonou, la collecte et la livraison sont gratuites pour toute commande à partir de 5.000 FCFA. En dessous de ce montant, des frais forfaitaires de 500 FCFA s'appliquent. À Abomey-Calavi et Porto-Novo, la gratuité s'applique à partir de 10.000 FCFA (sinon 1.000 FCFA)."
  },
  {
    question: "Traitez-vous les vêtements de luxe et les robes de mariée ?",
    answer: "Absolument. Nous disposons d'une expertise spécifique pour le nettoyage des vêtements de luxe, smokings, et robes de mariée, qu'elles soient simples ou complexes (avec traîne, voile, etc.). Vos tenues les plus précieuses sont entre de bonnes mains."
  },
  {
    question: "Faites-vous également le nettoyage de domicile ou de bureau ?",
    answer: "Oui ! En plus de la blanchisserie, nous proposons des services de nettoyage professionnel pour vos espaces de vie et de travail. Contactez-nous pour un devis personnalisé."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-bg" id="faq">
      <div className="container-padding">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionBadge text="Foire Aux Questions" icon={MessageCircleQuestion} />
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Questions Fréquentes</h2>
            <p className="text-text-muted text-lg">
              Trouvez rapidement des réponses aux questions les plus courantes sur nos services, tarifs et conditions.
            </p>
          </motion.div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqData.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="text-lg font-bold text-text pr-8">{faq.question}</span>
                <div 
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                    openIndex === index ? 'bg-accent text-white' : 'bg-bg-secondary text-text-muted'
                  }`}
                >
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-2 text-text-muted leading-relaxed border-t border-bg-secondary mx-6">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

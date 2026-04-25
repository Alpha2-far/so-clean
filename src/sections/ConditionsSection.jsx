import React from 'react';
import { AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ConditionsSection() {
  const conditions = [
    "Pour les vêtements facturés à la pièce (tarif normal), le client doit payer au moins la moitié de la facture au moment de la collecte et le solde à la livraison.",
    "Le client peut payer la totalité à la collecte pour bénéficier d'une remise de 5% (non valable pour les forfaits).",
    "Pour les forfaits : paiement intégral à la collecte obligatoire.",
    "À Cotonou : collecte et livraison gratuites dès 5.000 FCFA / en dessous : 500 FCFA forfaitaires.",
    "À Abomey-Calavi et Porto-Novo : gratuites dès 10.000 FCFA / en dessous : 1.000 FCFA forfaitaires.",
    "Vêtements enfants (moins de 14 ans) : facturés moitié prix.",
    "Clients fidèles : remise de 10% à la 3ème commande (non valable pour les forfaits).",
    "Commandes express (livraison 24h) : facture normale majorée de la moitié."
  ];

  return (
    <section className="section-padding bg-white" id="conditions">
      <div className="container-padding">
        <div className="max-w-4xl mx-auto bg-bg-secondary rounded-3xl p-8 md:p-12 shadow-soft">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-highlight/10 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-highlight" />
            </div>
            <h2 className="text-3xl font-extrabold">Conditions Générales</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {conditions.map((condition, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-border"
              >
                <p className="text-text-muted">{condition}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center text-accent font-bold text-lg">
            "Merci de nous aider à mieux vous servir en respectant l'ensemble de ces conditions."
          </div>
        </div>
      </div>
    </section>
  );
}

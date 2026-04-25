import React from 'react';
import { Check, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PackagesSection() {
  const packages = [
    {
      name: 'Forfait Mini',
      price: '4.999 FCFA',
      pieces: '10 pièces lavées, repassées, pliées et emballées',
      items: 'T-shirts, polos, chemises / Culottes, pantalons, jupes / Bomba, goodluck, bazin, lessi / Robes simples / Draps simples, taies d\'oreillers / Serviettes',
      conditions: [
        'Durée de validité : 20 jours',
        'Paiement intégral à la 1ère collecte',
        'À Cotonou : 1ère collecte gratuite / 2ème collecte : 500 FCFA',
        'Autres villes : collecte à 1 000 FCFA',
        'Articles volumineux/précieux exclus',
        'Option cintre : 5.999 FCFA',
      ]
    },
    {
      name: 'Forfait Maxi',
      price: '9.999 FCFA',
      pieces: '19 pièces lavées, repassées, pliées et emballées',
      items: 'Bazin, bomba, lessi, goodluck / Chemise, t-shirt, polo, pullover / Pantalon, jupe, robe simple / Culotte, débardeur / Drap simple, taie d\'oreiller / Petite serviette',
      conditions: [
        'Durée de validité : 30 jours',
        'Paiement intégral à la 1ère collecte',
        'À Cotonou : 2 premières collectes gratuites / 3ème collecte : 500 FCFA',
        'Autres villes : 1ère collecte gratuite / collectes suivantes : 1 000 FCFA',
        'Articles volumineux/précieux exclus',
        'Option cintre : 11.999 FCFA',
      ],
      popular: true
    }
  ];

  return (
    <section className="section-padding bg-bg-secondary" id="packages">
      <div className="container-padding">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Nos Forfaits</h2>
          <p className="text-text-muted text-lg">
            Optez pour nos forfaits avantageux et gagnez du temps tout en faisant des économies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative bg-white rounded-3xl p-8 shadow-soft border-2 ${
                pkg.popular ? 'border-accent' : 'border-transparent'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-8 transform -translate-y-1/2">
                  <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                    Le Plus Populaire
                  </span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <div className="text-4xl font-extrabold text-accent mb-4">{pkg.price}</div>
                <p className="font-bold text-text mb-2">{pkg.pieces}</p>
                <p className="text-sm text-text-muted mb-4">{pkg.items}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.conditions.map((condition, cIdx) => (
                  <li key={cIdx} className="flex items-start text-text-muted">
                    <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-bg-secondary/50 p-4 rounded-2xl flex items-start gap-3">
                <Info className="w-5 h-5 text-highlight flex-shrink-0 mt-0.5" />
                <p className="text-sm text-text-muted">
                  <strong>Important :</strong> Forfait non consommé avant expiration : pièces restantes perdues. Possibilité d'activer un nouveau forfait avant expiration pour conserver les pièces. Moins de pièces : remise du disponible, reste avant expiration. Plus de pièces : plusieurs forfaits ou surplus au tarif normal.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const pricingData = {
  "CLASSIK": [
    { name: 'Cravates', price: 400 },
    { name: 'Bretelles', price: 600 },
    { name: 'Gilets blancs', price: 1200 },
    { name: 'Gilets couleur', price: 1000 },
    { name: 'Noeud papillon', price: 400 },
    { name: 'Vestes couleur', price: 2000 },
    { name: 'Vestes blanches', price: 2500 },
    { name: 'Manteaux blancs', price: 5000 },
    { name: 'Manteaux couleur', price: 4000 },
    { name: 'Costumes 2 pièces blancs', price: 3500 },
    { name: 'Costumes 2 pièces couleur', price: 2500 },
    { name: 'Costumes 3 pièces blancs', price: 5000 },
    { name: 'Costumes 3 pièces couleur', price: 3500 },
  ],
  "TRADI": [
    { name: 'Pagne Bomba', price: 600 },
    { name: 'Agbada Bomba', price: 1000 },
    { name: 'Pantalon Bomba', price: 800 },
    { name: 'Haut Bomba Homme/Dame', price: 700 },
    { name: 'Bomba 2 pièces Homme/Dame', price: 1200 },
    { name: 'Bomba 3 pièces Homme/Dame', price: '2000 / 1500' },
    { name: 'Pagne Bazin', price: 700 },
    { name: 'Agbada Bazin', price: 1200 },
    { name: 'Pantalon Bazin', price: 1000 },
    { name: 'Haut Bazin Homme/Dame', price: 800 },
    { name: 'Bazin 2 pièces Homme/Dame', price: 1500 },
    { name: 'Bazin 3 pièces Homme/Dame', price: '2500 / 2000' },
    { name: 'Pagne Lessi/Guipure', price: 700 },
    { name: 'Agbada Lessi/Guipure', price: 1200 },
    { name: 'Pantalon Lessi/Guipure', price: 1000 },
    { name: 'Haut Lessi/Guipure Homme/Dame', price: 800 },
    { name: 'Lessi/Guipure 2 pièces Homme/Dame', price: 1500 },
    { name: 'Lessi/Guipure 3 pièces Homme/Dame', price: '2500 / 2000' },
    { name: 'Goodluck simple 2 pièces', price: 1500 },
    { name: 'Goodluck simple 3 pièces', price: 2500 },
  ],
  "HOMMES": [
    { name: 'Jelaba', price: 1500 },
    { name: 'Boxers', price: 500 },
    { name: 'Débardeurs', price: 500 },
    { name: 'Shorts cargo', price: 700 },
    { name: 'Shorts Jeans/lin', price: 700 },
    { name: 'Pantalon cargo', price: 1000 },
    { name: 'Shorts simples', price: 600 },
    { name: 'Pull-over simple', price: 1000 },
    { name: 'Pantalon Jeans/lin', price: 1000 },
    { name: 'Jogging pantalon', price: 1000 },
    { name: 'Pantalons simples', price: 800 },
    { name: 'Pull-over à capuche', price: 1500 },
    { name: 'Jogging Haut + Short', price: 1500 },
    { name: 'Jogging Haut + Pantalon', price: 2000 },
    { name: 'T-shirts/Polos manches courtes', price: 600 },
    { name: 'T-shirts/Polos manches longues', price: 700 },
    { name: 'Chemises simples manches courtes', price: 700 },
    { name: 'Chemises simples manches longues', price: 750 },
    { name: 'Chemises Jeans/lin manches courtes', price: 750 },
    { name: 'Chemises Jeans/lin manches longues', price: 800 },
  ],
  "DAMES": [
    { name: 'Collants', price: 600 },
    { name: 'Bodysuits', price: 700 },
    { name: 'Robes en soie', price: 2000 },
    { name: 'Robes garnies', price: 2500 },
    { name: 'Robes simples', price: 1000 },
    { name: 'Robes longues', price: 1500 },
    { name: 'Soutiens-gorge', price: 600 },
    { name: 'Voiles/Foulards', price: 600 },
    { name: 'Boubous simples', price: 2000 },
    { name: 'Boubous complexes', price: 2500 },
    { name: 'Hauts sans manche', price: 500 },
    { name: 'Hauts manches courtes', price: 600 },
    { name: 'Hauts manches longues', price: 800 },
    { name: 'Jupes courtes simples', price: 600 },
    { name: 'Jupes longues simples', price: 800 },
    { name: 'Jupes courtes en Jeans/lin', price: 800 },
    { name: 'Jupes longues en Jeans/lin', price: 1000 },
    { name: 'Combinaisons simples', price: 1500 },
    { name: 'Combinaisons complexes', price: 2000 },
    { name: 'Ensembles 2 pièces/3 pièces', price: '2000 / 2500' },
  ],
  "LUXE": [
    { name: 'Blazers', price: 2000 },
    { name: 'Smoking', price: 5000 },
    { name: 'Cerceaux', price: 5000 },
    { name: 'Traîne amovible', price: 5000 },
    { name: 'Corsets/Bustiers', price: 3000 },
    { name: 'Voiles de mariage', price: 3000 },
    { name: 'Veste de smoking', price: 3500 },
    { name: 'Jupons de mariée', price: 2000 },
    { name: 'Pantalons de smoking', price: 1500 },
    { name: 'Robes de soirée garnie', price: 5000 },
    { name: 'Robes filles d\'honneur', price: 4000 },
    { name: 'Robes de mariée simple', price: 7000 },
    { name: 'Robes de soirée simple', price: 4000 },
    { name: 'Robes de soirée à traîne', price: 6000 },
    { name: 'Robes de mariée complexe', price: 12000 },
    { name: 'Robes de mariée simple avec voile', price: 10000 },
    { name: 'Costumes de marié 2 pièces', price: 4000 },
    { name: 'Robes de mariée tradi simple', price: 5000 },
    { name: 'Costumes de marié 3 pièces', price: 5000 },
    { name: 'Robes de mariée tradi complexe', price: 7000 },
    { name: 'Robes de mariée simple avec voile et traîne', price: 15000 },
  ],
  "LITERIE": [
    { name: 'Oreiller', price: 2000 },
    { name: 'Traversin Petit/Grand', price: '2000 / 3000' },
    { name: 'Drap 1 place', price: 1000 },
    { name: 'Drap 2 places', price: 1500 },
    { name: 'Drap 3 places', price: 2000 },
    { name: 'Taie d\'oreiller', price: 500 },
    { name: 'Couette 1 place', price: 3000 },
    { name: 'Couette 2 places', price: 4000 },
    { name: 'Couette 3 places', price: 5000 },
    { name: 'Protège-matelas', price: 2000 },
    { name: 'Couverture 1 place', price: 2000 },
    { name: 'Couverture 2 places', price: 3000 },
    { name: 'Couverture 3 places', price: 4000 },
    { name: 'Housse de couette/matelas 1 place', price: 1500 },
    { name: 'Housse de couette/matelas 2 places', price: 2000 },
    { name: 'Housse de couette/matelas 3 places', price: 3000 },
  ],
  "LINGE DE MAISON": [
    { name: 'Stores', price: 3000 },
    { name: 'Nappes Petites/Grandes', price: '1000 / 1500' },
    { name: 'Peignoir', price: 2000 },
    { name: 'Torchons', price: 500 },
    { name: 'Petit tapis', price: 5000 },
    { name: 'Grands tapis', price: 10000 },
    { name: 'Sets de table', price: 2000 },
    { name: 'Tapis moyens', price: 7000 },
    { name: 'Tapis de prière', price: 1500 },
    { name: 'Tablier de cuisine', price: 1000 },
    { name: 'Serviettes de table', price: 500 },
    { name: 'Voilage petit format', price: 1500 },
    { name: 'Voilage grand format', price: 3000 },
    { name: 'Voilage format moyen', price: 2000 },
    { name: 'Serviettes de bain moyen', price: 700 },
    { name: 'Serviettes de bain larges', price: 1500 },
    { name: 'Grandes serviettes de bain', price: 1000 },
    { name: 'Rideaux simple petit format', price: 1000 },
    { name: 'Rideaux double petit format', price: 2000 },
    { name: 'Rideaux double grand format', price: 4000 },
    { name: 'Rideaux double format moyen', price: 3000 },
    { name: 'Rideaux simples grand format', price: 3000 },
    { name: 'Rideaux simples format moyen', price: 2000 },
  ],
  "AUTRES": [
    { name: 'Hijab', price: 1000 },
    { name: 'Bonnet', price: 500 },
    { name: 'Écharpe', price: 500 },
    { name: 'Chapeaux', price: 1000 },
    { name: 'Bandeaux', price: 500 },
    { name: 'Ceintures', price: 1000 },
    { name: 'Petits sacs', price: 1000 },
    { name: 'Grands sacs', price: 4000 },
    { name: 'Sacs moyens', price: 2000 },
    { name: 'Moustiquaire', price: 1500 },
    { name: 'Baskets couleur', price: 1200 },
    { name: 'Baskets blanches', price: 1500 },
    { name: 'Doudoune simple', price: 2500 },
    { name: 'Chaussons blancs', price: 1500 },
    { name: 'Chaussons couleur', price: 1000 },
    { name: 'Chaussettes couleur', price: 400 },
    { name: 'Chaussettes blanches', price: 500 },
    { name: 'Doudoune avec capuche', price: 3000 },
    { name: 'Hauts dames complexes', price: 2000 },
    { name: 'Robe lessi/bazin/kanvo simple', price: 1500 },
    { name: 'Robe lessi/bazin/kanvo complexe', price: 2000 },
  ]
};

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState("CLASSIK");

  return (
    <section className="section-padding bg-white" id="pricing">
      <div className="container-padding">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Grille Tarifaire</h2>
          <p className="text-text-muted text-lg">
            Découvrez nos tarifs détaillés par catégorie. Des prix transparents pour un service irréprochable.
          </p>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {Object.keys(pricingData).map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${
                activeTab === category
                  ? "bg-accent text-white shadow-md"
                  : "bg-bg-secondary text-text-muted hover:bg-bg-secondary/80 hover:text-text"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Pricing Table */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-4xl mx-auto bg-white rounded-3xl shadow-soft overflow-hidden border border-border"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-secondary text-text">
                <th className="py-4 px-6 font-bold text-lg">Article</th>
                <th className="py-4 px-6 font-bold text-lg text-right">Prix (FCFA)</th>
              </tr>
            </thead>
            <tbody>
              {pricingData[activeTab].map((item, idx) => (
                <tr
                  key={idx}
                  className={`border-t border-border hover:bg-bg-secondary/50 transition-colors ${
                    idx % 2 === 0 ? "bg-white" : "bg-bg-secondary/20"
                  }`}
                >
                  <td className="py-4 px-6 text-text font-medium">{item.name}</td>
                  <td className="py-4 px-6 text-highlight font-bold text-right">
                    {item.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

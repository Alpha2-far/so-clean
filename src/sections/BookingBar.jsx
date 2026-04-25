import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock } from 'lucide-react';

export default function BookingBar() {
  const [location, setLocation] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location || !service || !date) {
      alert("Veuillez remplir tous les champs.");
      return;
    }
    
    const message = `Bonjour So Clean, je souhaite réserver un service.\n\n*Service:* ${service}\n*Lieu:* ${location}\n*Date souhaitée:* ${date}\n\nMerci.`;
    const whatsappUrl = `https://wa.me/22961339000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="container-padding relative z-20 -mt-16 mb-16 md:-mt-24 md:mb-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="bg-white rounded-2xl shadow-strong p-6 md:p-8"
      >
        <form 
          className="flex flex-col md:flex-row gap-6 md:gap-4 items-end"
          onSubmit={handleSubmit}
        >
          {/* Location */}
          <div className="w-full md:flex-1">
            <label className="block text-sm font-bold text-text mb-2">Lieu</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
              <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Cotonou, Akpakpa" 
                list="locations"
                className="w-full pl-12 pr-4 py-3 bg-bg-secondary rounded-xl border border-transparent focus:border-accent focus:bg-white transition-colors outline-none"
              />
              <datalist id="locations">
                <option value="Cotonou - Akpakpa" />
                <option value="Cotonou - Fidjrossè" />
                <option value="Cotonou - Haie Vive" />
                <option value="Cotonou - Cadjèhoun" />
                <option value="Cotonou - Agla" />
                <option value="Cotonou - Gbégamey" />
                <option value="Cotonou - Sainte-Rita" />
                <option value="Abomey-Calavi - Godomey" />
                <option value="Abomey-Calavi - Centre" />
                <option value="Porto-Novo" />
              </datalist>
            </div>
          </div>

          {/* Service */}
          <div className="w-full md:flex-1">
            <label className="block text-sm font-bold text-text mb-2">Service</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
              <select 
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-bg-secondary rounded-xl border border-transparent focus:border-accent focus:bg-white transition-colors outline-none appearance-none"
              >
                <option value="">Sélectionner un service</option>
                <option value="Blanchisserie">Blanchisserie</option>
                <option value="Nettoyage pro">Nettoyage pro</option>
                <option value="Service Express 24h">Service Express 24h</option>
              </select>
            </div>
          </div>

          {/* Date */}
          <div className="w-full md:flex-1">
            <label className="block text-sm font-bold text-text mb-2">Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent" />
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-bg-secondary rounded-xl border border-transparent focus:border-accent focus:bg-white transition-colors outline-none"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="w-full md:w-auto">
            <button type="submit" className="btn-primary w-full md:w-auto md:px-8 py-3">
              Réserver
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

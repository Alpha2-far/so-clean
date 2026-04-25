import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Téléphone & WhatsApp",
      details: "+229 01 61 33 90 00\nWA: 61 33 90 00"
    },
    {
      icon: Mail,
      title: "Adresse Email",
      details: "socleanonline@gmail.com\nAssistance 24/7"
    },
    {
      icon: MapPin,
      title: "Notre Adresse",
      details: "Cotonou, AKPAKPA\nAvotrou, Bénin"
    }
  ];

  return (
    <section className="section-padding bg-bg-secondary">
      <div className="container-padding">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          
          {/* Left: Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <h2 className="text-4xl font-extrabold mb-6">Contactez-nous</h2>
            <p className="text-text-muted mb-12 text-lg">
              Une question ? Un besoin spécifique ? N'hésitez pas à nous contacter. Notre équipe est à votre disposition pour vous répondre dans les plus brefs délais.
            </p>

            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                    <info.icon className="w-8 h-8 text-highlight" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{info.title}</h3>
                    <p className="text-text-muted whitespace-pre-line">{info.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="lg:col-span-3 bg-white p-8 md:p-12 rounded-3xl shadow-strong"
          >
            <h3 className="text-3xl font-bold mb-8">Envoyer un message</h3>
            
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const name = formData.get('name');
                const email = formData.get('email');
                const subject = formData.get('subject');
                const message = formData.get('message');
                
                const text = `Nouveau message de: ${name} (${email})\nSujet: ${subject}\n\nMessage:\n${message}`;
                const whatsappUrl = `https://wa.me/22961339000?text=${encodeURIComponent(text)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Votre nom" 
                    required
                    className="w-full px-6 py-4 bg-bg-secondary border border-transparent rounded-xl focus:border-accent focus:bg-white transition-colors outline-none"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Votre email" 
                    required
                    className="w-full px-6 py-4 bg-bg-secondary border border-transparent rounded-xl focus:border-accent focus:bg-white transition-colors outline-none"
                  />
                </div>
              </div>
              
              <div>
                <input 
                  type="text" 
                  name="subject"
                  placeholder="Sujet" 
                  required
                  className="w-full px-6 py-4 bg-bg-secondary border border-transparent rounded-xl focus:border-accent focus:bg-white transition-colors outline-none"
                />
              </div>
              
              <div>
                <textarea 
                  name="message"
                  placeholder="Votre message..." 
                  rows="5"
                  required
                  className="w-full px-6 py-4 bg-bg-secondary border border-transparent rounded-xl focus:border-accent focus:bg-white transition-colors outline-none resize-none"
                ></textarea>
              </div>
              
              <button type="submit" className="btn-primary w-full py-4 text-lg gap-2">
                Envoyer le message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

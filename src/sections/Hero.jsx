import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import SectionBadge from '../components/SectionBadge';
import { Link } from 'react-router-dom';

export default function Hero() {
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 bg-white overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-bg-secondary rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl opacity-60"></div>

      <div className="container-padding relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          <motion.div variants={fadeUp}>
            <SectionBadge text="Bienvenue chez So Clean" icon={Sparkles} />
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-[64px] font-extrabold text-text leading-[1.1] mb-6">
            Votre bien-être, <br/>
            <span className="text-accent">notre priorité.</span>
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-lg text-text-muted mb-8 leading-relaxed">
            Nous récupérons votre linge sale chez vous et vous le ramenons sous 48h lavé, repassé et emballé. Nous proposons également un service de nettoyage professionnel pour sublimer vos espaces.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <Link to="/services" className="btn-primary">
              Découvrir nos services
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contactez-nous
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop" 
              alt="Professional Cleaning" 
              className="w-full h-[500px] object-cover"
            />
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute -bottom-8 -left-8 md:-left-12 bg-white p-6 rounded-2xl shadow-strong z-20 flex items-center gap-4"
          >
            <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-8 h-8 text-accent" />
            </div>
            <div>
              <p className="text-3xl font-extrabold text-text">5+</p>
              <p className="text-text-muted font-medium">Années d'expérience</p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

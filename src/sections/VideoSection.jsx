import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Video } from 'lucide-react';
import SectionBadge from '../components/SectionBadge';

export default function VideoSection() {
  useEffect(() => {
    // Load TikTok embed script
    const script = document.createElement("script");
    script.src = "https://www.tiktok.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="section-padding bg-bg-secondary" id="videos">
      <div className="container-padding">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionBadge text="En Action" icon={Video} />
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">So Clean en Vidéo</h2>
            <p className="text-text-muted text-lg">
              Découvrez comment nous redonnons vie à vos vêtements et admirez nos résultats avant/après.
            </p>
          </motion.div>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Main Video */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <h3 className="text-xl font-bold mb-6 text-center text-accent">Comment So Clean fait</h3>
            <div className="w-full bg-white rounded-2xl shadow-strong overflow-hidden flex justify-center p-2">
              <blockquote 
                className="tiktok-embed" 
                cite="https://www.tiktok.com/@soclean_bj/video/7498784843745086727" 
                data-video-id="7498784843745086727" 
                style={{ maxWidth: '605px', minWidth: '325px', margin: 0 }}
              > 
                <section></section> 
              </blockquote>
            </div>
          </motion.div>

          {/* Secondary Video 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <h3 className="text-xl font-bold mb-6 text-center text-text">Avant / Après</h3>
            <div className="w-full bg-white rounded-2xl shadow-strong overflow-hidden flex justify-center p-2">
              <blockquote 
                className="tiktok-embed" 
                cite="https://www.tiktok.com/@soclean_bj/video/7576677011192564999" 
                data-video-id="7576677011192564999" 
                style={{ maxWidth: '605px', minWidth: '325px', margin: 0 }}
              > 
                <section></section> 
              </blockquote>
            </div>
          </motion.div>

          {/* Secondary Video 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center"
          >
            <h3 className="text-xl font-bold mb-6 text-center text-text">Services Professionnels</h3>
            <div className="w-full bg-white rounded-2xl shadow-strong overflow-hidden flex justify-center p-2">
              <blockquote 
                className="tiktok-embed" 
                cite="https://www.tiktok.com/@soclean_bj/video/7459801068101258501" 
                data-video-id="7459801068101258501" 
                style={{ maxWidth: '605px', minWidth: '325px', margin: 0 }}
              > 
                <section></section> 
              </blockquote>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

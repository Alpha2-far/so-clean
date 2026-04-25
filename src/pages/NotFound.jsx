import React from 'react';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  React.useEffect(() => {
    document.title = "Page introuvable — So Clean";
  }, []);

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-bg-secondary section-padding">
      <div className="container-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto bg-white p-12 rounded-3xl shadow-soft"
        >
          <h1 className="text-8xl font-extrabold text-accent mb-4">404</h1>
          <h2 className="text-3xl font-bold mb-6 text-text">Page introuvable</h2>
          <p className="text-text-muted mb-8 text-lg">
            Oups ! La page que vous recherchez semble avoir été déplacée ou n'existe plus. 
            Mais ne vous inquiétez pas, notre service de nettoyage est toujours là pour vous.
          </p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2 px-8 py-4">
            <Home className="w-5 h-5" />
            Retour à l'accueil
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

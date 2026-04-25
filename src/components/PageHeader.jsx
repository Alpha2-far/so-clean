import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHeader({ title, breadcrumb }) {
  return (
    <section className="relative py-24 md:py-32 bg-text flex items-center justify-center overflow-hidden">
      {/* Background overlay could be an image, using solid color with pattern for now */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
      
      <div className="relative z-10 text-center flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl text-white mb-4">{title}</h1>
        <div className="flex items-center gap-2 text-white/80 font-medium">
          <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
          <ChevronRight className="w-4 h-4 text-highlight" />
          <span className="text-highlight">{breadcrumb || title}</span>
        </div>
      </div>
    </section>
  );
}

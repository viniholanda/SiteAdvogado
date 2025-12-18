import React from 'react';
import ScrollReveal from './ScrollReveal';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-surface-dark border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <ScrollReveal>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-6">Seu futuro merece a melhor defesa.</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Agende uma consulta confidencial e descubra como podemos proteger seus interesses e os da sua família.
          </p>
        </ScrollReveal>
        
        <ScrollReveal delay={200}>
          <form className="max-w-md mx-auto space-y-4 mb-10 text-left">
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input 
                type="email" 
                id="email" 
                placeholder="Seu melhor e-mail" 
                className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
            <button type="button" className="w-full bg-primary hover:bg-primary-hover text-background-dark font-bold text-lg py-4 rounded-lg shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-all transform hover:-translate-y-1">
              Iniciar Atendimento
            </button>
          </form>
        </ScrollReveal>
        
        <ScrollReveal delay={400}>
          <div className="flex items-center justify-center gap-8 text-gray-500 text-sm">
            <span className="flex items-center gap-2"><span className="material-symbols-outlined text-lg">check_circle</span> Atendimento Online</span>
            <span className="flex items-center gap-2"><span className="material-symbols-outlined text-lg">check_circle</span> Sigilo Garantido</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
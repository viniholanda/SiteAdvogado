import React from 'react';
import ScrollReveal from './ScrollReveal';

const Team: React.FC = () => {
  return (
    <section id="equipe" className="py-24 bg-background-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="relative h-[500px] lg:h-auto">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaocM5j0GSv4DVJjfWY7rS0dWOJV_3giqDsvRq8YiiSLmKTu66gRigD2de6mZXqAP6bQxciAfR3ea5_aUTrvD9j-sa81N9tEA5IWK8qs6wrAMmN5eMs8o9wi89LSF0qG5UvmLKpj88k0ImD34_eQP6EgOmH2LsdeuDIzHfhjnaVYdWh_9XkMoKxoGtV9GALc7wD7vLICpEkKLMLZAJa1hMwMIJrnPqwnpPg6-kvaRSDPxDtL6OpKznUV8w2r-Mq94ceSGLMYTwpERg" 
                alt="Professional portrait of a male lawyer in a dark suit standing confidently" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent lg:bg-gradient-to-r"></div>
            </div>
            
            <div className="p-10 lg:p-16 flex flex-col justify-center bg-[#151A25]">
              <ScrollReveal>
                <span className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block">Sócio Fundador</span>
                <h2 className="font-display text-4xl text-white mb-6">Dr. Carlos Mendes</h2>
              </ScrollReveal>
              
              <ScrollReveal delay={200}>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  Com mais de 20 anos de atuação exclusiva em Direito de Família, Dr. Carlos é reconhecido por sua habilidade em resolver litígios de alta complexidade financeira e emocional.
                </p>
              </ScrollReveal>
              
              <ScrollReveal delay={300}>
                <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                  Membro do IBDFAM (Instituto Brasileiro de Direito de Família) e autor de diversas obras sobre sucessão patrimonial. Sua abordagem combina rigor técnico com uma visão humanizada das relações familiares.
                </p>
              </ScrollReveal>
              
              <ScrollReveal delay={400}>
                <div className="flex gap-4">
                  <button className="text-white border border-white/20 hover:bg-white/5 py-3 px-6 rounded-lg text-sm font-medium transition-colors">
                    Ver Perfil Completo
                  </button>
                  <button className="text-white hover:text-primary transition-colors p-3">
                    <span className="material-symbols-outlined">mail</span>
                  </button>
                  <button className="text-white hover:text-primary transition-colors p-3">
                    <span className="material-symbols-outlined text-[20px]">call</span>
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
import React from 'react';
import ScrollReveal from './ScrollReveal';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-surface-dark relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <ScrollReveal>
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB9NnOyKD5-s5tC3lIuf6H8I0a3vb42Pj8B1KjJ86aMpnjI5-jCZLPcupayo52EgPQtE2OaPCyYmi-OHpKK3P6Gwgb9sMsct234SSUO0N8_FuECu12ERHou2e-3g2IvSXQMNWwXL_n3g1XDAvhDbRiMu-yODGSMzXCht0jNZsomKIR0yJqT739BqqBYMJkLMcrAYbRS7qCI9fw3flIkLvfa19wOlpUb0yUQ28OPZ6MbiM2tMg4rRLeJuXOEUv190yhGJjBOF4ws0nx" 
                  alt="Elegant meeting room detail with leather chairs and warm lighting" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="font-display text-2xl text-white italic">"A verdadeira justiça começa com a empatia."</p>
                  <p className="mt-4 text-text-gold font-medium">— Dra. Helena Vasconcelos, Sócia Fundadora</p>
                </div>
              </div>
              {/* Decorative border */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-primary/20 rounded-lg -z-10"></div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <ScrollReveal delay={200}>
              <h2 className="font-display text-4xl text-white">Luxo Empático: Uma Nova Era na Advocacia</h2>
            </ScrollReveal>
            
            <ScrollReveal delay={300}>
              <p className="text-gray-400 leading-relaxed text-lg">
                Entendemos que por trás de cada processo existe uma história, uma família e um futuro a ser preservado. Nossa filosofia combina a precisão técnica da advocacia de alto nível com um acolhimento genuíno e humano.
              </p>
            </ScrollReveal>
            
            <div className="grid sm:grid-cols-2 gap-8 pt-4">
              <ScrollReveal delay={400}>
                <div className="flex flex-col gap-3">
                  <span className="material-symbols-outlined text-primary text-[32px]">lock</span>
                  <h3 className="text-white text-xl font-display font-medium">Discrição Absoluta</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Seus assuntos privados permanecem privados. Mantemos os mais rigorosos protocolos de confidencialidade.
                  </p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={500}>
                <div className="flex flex-col gap-3">
                  <span className="material-symbols-outlined text-primary text-[32px]">diamond</span>
                  <h3 className="text-white text-xl font-display font-medium">Atendimento Premium</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Disponibilidade total e comunicação direta. Você não é apenas um caso, é nossa prioridade.
                  </p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={600}>
                <div className="flex flex-col gap-3">
                  <span className="material-symbols-outlined text-primary text-[32px]">balance</span>
                  <h3 className="text-white text-xl font-display font-medium">Estratégia Personalizada</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Soluções jurídicas desenhadas sob medida para a complexidade do seu patrimônio e dinâmica familiar.
                  </p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={700}>
                <div className="flex flex-col gap-3">
                  <span className="material-symbols-outlined text-primary text-[32px]">handshake</span>
                  <h3 className="text-white text-xl font-display font-medium">Resolução Consensual</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Priorizamos a negociação e o acordo para minimizar o desgaste emocional e financeiro.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
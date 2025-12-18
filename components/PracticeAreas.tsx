import React from 'react';
import ScrollReveal from './ScrollReveal';

const areas = [
  {
    icon: 'heart_broken',
    title: 'Divórcio e Separação',
    description: 'Condução estratégica de divórcios consensuais e litigiosos, focando na proteção patrimonial e minimização de danos emocionais.'
  },
  {
    icon: 'child_care',
    title: 'Guarda e Tutela',
    description: 'Priorizamos o bem-estar dos filhos, estruturando acordos de convivência equilibrados e regimes de guarda sustentáveis.'
  },
  {
    icon: 'real_estate_agent',
    title: 'Partilha de Bens',
    description: 'Auditoria e divisão justa de patrimônios complexos, incluindo empresas familiares, investimentos e imóveis no exterior.'
  },
  {
    icon: 'history_edu',
    title: 'Planejamento Sucessório',
    description: 'Organização antecipada da herança através de testamentos e holdings, garantindo segurança para as próximas gerações.'
  },
  {
    icon: 'campaign',
    title: 'Pensão Alimentícia',
    description: 'Cálculo e revisão de valores justos, considerando as reais necessidades e possibilidades financeiras das partes.'
  }
];

const PracticeAreas: React.FC = () => {
  return (
    <section id="areas" className="py-24 bg-background-dark relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-blue-900/10 rounded-full blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="text-primary text-sm font-bold tracking-widest uppercase mb-2 block">Nossa Expertise</span>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-6">Áreas de Atuação</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Especialistas em resolver conflitos complexos com sofisticação jurídica e sensibilidade humana.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="glass-card p-8 rounded-xl group hover:bg-surface-dark transition-colors h-full">
                <div className="w-12 h-12 bg-surface-dark group-hover:bg-primary/20 rounded-lg flex items-center justify-center mb-6 transition-colors border border-white/5">
                  <span className="material-symbols-outlined text-white group-hover:text-primary transition-colors text-[28px]">{area.icon}</span>
                </div>
                <h3 className="font-display text-2xl text-white mb-3">{area.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {area.description}
                </p>
                <a href="#" className="inline-flex items-center text-primary text-sm font-bold hover:gap-2 transition-all">
                  Saiba mais <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
                </a>
              </div>
            </ScrollReveal>
          ))}

          {/* Special "More" Card */}
          <ScrollReveal delay={areas.length * 100}>
            <div className="glass-card p-8 rounded-xl group hover:bg-surface-dark transition-colors border-dashed border-2 border-white/10 flex flex-col items-center justify-center text-center h-full">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-gray-400">add</span>
              </div>
              <h3 className="font-display text-xl text-white mb-2">Outras Necessidades?</h3>
              <p className="text-gray-400 text-sm mb-4">Agende uma consulta para avaliarmos seu caso específico.</p>
              <button className="text-primary font-bold text-sm border-b border-primary pb-0.5 hover:text-primary-hover">Fale Conosco</button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
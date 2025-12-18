import React from 'react';
import ScrollReveal from './ScrollReveal';

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-24 bg-surface-dark">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="flex items-center justify-center mb-12">
            <span className="material-symbols-outlined text-primary text-[48px] opacity-50">format_quote</span>
          </div>
        </ScrollReveal>
        
        <div className="relative">
          {/* Single Testimonial Item */}
          <div className="text-center space-y-8">
            <ScrollReveal delay={200}>
              <h3 className="font-display text-2xl md:text-4xl text-white leading-normal">
                "Em um momento de total desespero, a equipe me trouxe clareza e paz. A competência técnica é indiscutível, mas o acolhimento humano foi o que realmente fez a diferença na minha vida e na dos meus filhos."
              </h3>
            </ScrollReveal>
            
            <ScrollReveal delay={400}>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary mb-2">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGLUA8XIqfqOPksFsdSrguXH-wxj53AA_uwJu4L_ptkb98tglUU4RLy9J1_Bda1b2FdVitajaPsObyV4LMcl8RYbbNaSLx7phoiASz-luUBw86IFQDzgN3-m2iV-nmDFbiuQhEbUQ8Xa2eIAT360kql-5ygDnl_YS_GanZVktW23zJ9qU1-6BnCAeW0nLxRsrNF501ukyaKAUeLa5NTOJbOg-LajX08xMuYNbAI2TWLj84GY5pGfKROUwgGhZ8lBaZgxBbPtj59mjQ" 
                    alt="Portrait of a satisfied female client" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-white font-bold text-lg">Mariana S.</p>
                <p className="text-gray-400 text-sm">Empresária | Caso de Divórcio e Partilha</p>
              </div>
            </ScrollReveal>
          </div>
          
          {/* Navigation Dots */}
          <ScrollReveal delay={600}>
            <div className="flex justify-center gap-3 mt-12">
              <button className="w-3 h-3 rounded-full bg-primary"></button>
              <button className="w-3 h-3 rounded-full bg-white/20 hover:bg-white/40 transition-colors"></button>
              <button className="w-3 h-3 rounded-full bg-white/20 hover:bg-white/40 transition-colors"></button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
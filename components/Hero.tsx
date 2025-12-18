import React, { useState, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';

const AnimatedCounter: React.FC<{ end: number; duration?: number; suffix?: string }> = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Ease Out Expo: 1 - pow(2, -10 * x)
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(ease * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    const timer = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(timer);
  }, [end, duration]);

  return <>{count}{suffix}</>;
};

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-HuOvNzj_82tfyQxk1kdLWi4lBJh3MeCqXZxpSrbVk0vBFJrOa-85XbPBm1hQFEASY4jKt6K22RHk5i99rWbnmDpWSvxozP1gVl0nzMElCFF_VsJqrRyN2BfUM7o9YZsjEkgbYfCzO8nmWJcOIaX3s39F3Vf48hHZkKtN4-LnYYL0sPOwb-vy9xOtlhGIUhi63fpXYGbmQVtA13xDKbX8Sv8LFgjwTHm8CwrxL1FgPs9vISIHIgsbQ0bVQcXFdAp6VZM_eJMQCXJq" 
          alt="Close-up of comforting hands representing unity and trust in a dark, warm setting" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark/80 via-background-dark/60 to-background-dark"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-transparent to-transparent opacity-90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-medium tracking-widest uppercase text-text-gold">Excelência em Direito de Família</span>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] text-white tracking-tight">
              Protegendo o <br />
              <span className="text-gradient-gold italic pr-2">Legado</span> e o <br />
              Futuro da sua Família.
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={400}>
            <p className="text-lg text-gray-300 font-light max-w-xl leading-relaxed border-l-2 border-primary/30 pl-6">
              Advocacia de elite com uma abordagem humana, estratégica e absolutamente discreta para os momentos mais delicados da vida.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={600}>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <button className="bg-primary hover:bg-primary-hover text-background-dark font-bold text-base py-4 px-8 rounded-lg transition-all transform hover:scale-[1.02] shadow-[0_4px_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2">
                <span>Fale com um Especialista</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
              <button className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white font-medium text-base py-4 px-8 rounded-lg transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-text-gold">play_circle</span>
                <span>Conheça nossa História</span>
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Abstract Visual Element / Stats */}
        <div className="hidden lg:flex justify-end">
          <ScrollReveal delay={800} className="w-full max-w-sm">
            <div className="glass-panel p-8 rounded-2xl w-full relative">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-[60px]"></div>
              <h3 className="font-display text-2xl text-white mb-6">Resultados que importam</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 pb-6 border-b border-white/10">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <span className="material-symbols-outlined">diversity_1</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white font-display">
                      <AnimatedCounter end={500} suffix="+" />
                    </p>
                    <p className="text-sm text-gray-400">Famílias Reestruturadas</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 pb-6 border-b border-white/10">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <span className="material-symbols-outlined">gavel</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white font-display">
                      <AnimatedCounter end={98} suffix="%" />
                    </p>
                    <p className="text-sm text-gray-400">Taxa de Sucesso em Litígios</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <span className="material-symbols-outlined">verified_user</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white font-display">
                      <AnimatedCounter end={25} />
                    </p>
                    <p className="text-sm text-gray-400">Anos de Experiência</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 animate-bounce">
        <span className="text-xs uppercase tracking-widest text-gray-400">Role para baixo</span>
        <span className="material-symbols-outlined text-white">keyboard_arrow_down</span>
      </div>
    </section>
  );
};

export default Hero;
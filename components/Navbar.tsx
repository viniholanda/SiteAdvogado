import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 border-b border-white/5 ${isScrolled ? 'glass-panel bg-background-dark/80' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8C7323] flex items-center justify-center text-white shadow-lg shadow-yellow-900/20">
              <span className="material-symbols-outlined text-[24px]">balance</span>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold tracking-wide text-white">
                ADVOCACIA <span className="text-text-gold">ELITE</span>
              </h1>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-sm font-medium text-gray-300 hover:text-text-gold transition-colors">Sobre Nós</a>
            <a href="#areas" className="text-sm font-medium text-gray-300 hover:text-text-gold transition-colors">Áreas de Atuação</a>
            <a href="#equipe" className="text-sm font-medium text-gray-300 hover:text-text-gold transition-colors">Nossa Equipe</a>
            <a href="#depoimentos" className="text-sm font-medium text-gray-300 hover:text-text-gold transition-colors">Depoimentos</a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-primary hover:bg-primary-hover text-background-dark text-sm font-bold py-2.5 px-6 rounded-lg transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              Agendar Consulta
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-white/5 absolute w-full">
          <div className="flex flex-col p-6 gap-4">
            <a href="#sobre" className="text-gray-300 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Sobre Nós</a>
            <a href="#areas" className="text-gray-300 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Áreas de Atuação</a>
            <a href="#equipe" className="text-gray-300 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Nossa Equipe</a>
            <a href="#depoimentos" className="text-gray-300 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Depoimentos</a>
            <button className="bg-primary text-background-dark font-bold py-3 rounded-lg mt-2">
              Agendar Consulta
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
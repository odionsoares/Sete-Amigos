import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogIn, ChevronDown } from 'lucide-react';
import { EXTERNAL_SYSTEM_URL, CATEGORIES } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCatOpen, setIsCatOpen] = useState(false);
  const [isMobileCatOpen, setIsMobileCatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const catMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (catMenuRef.current && !catMenuRef.current.contains(event.target as Node)) {
        setIsCatOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    setIsCatOpen(false);
    setIsMobileCatOpen(false);
    if (location.pathname !== '/') {
      navigate('/#' + id);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleCategoryClick = (category: string) => {
    setIsCatOpen(false);
    setIsMobileCatOpen(false);
    setIsOpen(false);
    navigate(`/produtos?categoria=${encodeURIComponent(category)}`);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/95 backdrop-blur-md border-b border-gray-800 shadow-lg' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 cursor-pointer flex items-center gap-2" onClick={() => window.scrollTo(0,0)}>
             <span className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
               Sete<span className="logo-gradient-text">Amigos</span>
             </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <button onClick={() => handleNavClick('como-funciona')} className="text-gray-300 hover:text-brand-cyan px-3 py-2 text-sm font-medium transition-colors uppercase tracking-wide">Como Funciona</button>
              
              {/* Categorias Dropdown */}
              <div className="relative" ref={catMenuRef}>
                <button 
                  onClick={() => setIsCatOpen(!isCatOpen)}
                  className="flex items-center gap-1 text-gray-300 hover:text-brand-cyan px-3 py-2 text-sm font-medium transition-colors uppercase tracking-wide"
                >
                  Categorias
                  <ChevronDown className={`w-4 h-4 transition-transform ${isCatOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isCatOpen && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-brand-card border border-gray-800 rounded-xl shadow-2xl overflow-hidden py-2 z-50">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => handleCategoryClick(cat)}
                        className="w-full text-left px-4 py-2.5 text-sm text-gray-400 hover:bg-brand-primary hover:text-white transition-colors"
                      >
                        {cat}
                      </button>
                    ))}
                    <div className="border-t border-gray-800 mt-2 pt-2">
                      <Link 
                        to="/produtos" 
                        onClick={() => setIsCatOpen(false)}
                        className="block px-4 py-2.5 text-sm font-bold text-brand-cyan hover:bg-brand-primary hover:text-white transition-colors"
                      >
                        VER TODOS
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <button onClick={() => handleNavClick('oportunidade')} className="text-gray-300 hover:text-brand-cyan px-3 py-2 text-sm font-medium transition-colors uppercase tracking-wide">Oportunidade</button>
              <button onClick={() => handleNavClick('faq')} className="text-gray-300 hover:text-brand-cyan px-3 py-2 text-sm font-medium transition-colors uppercase tracking-wide">Dúvidas</button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-cyan hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-dark/98 backdrop-blur-xl border-b border-gray-800 max-h-[80vh] overflow-y-auto">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <button onClick={() => handleNavClick('como-funciona')} className="text-gray-200 hover:text-brand-cyan block px-3 py-3 rounded-md text-base font-bold w-full text-left border-b border-gray-800">COMO FUNCIONA</button>
            
            <div className="border-b border-gray-800">
              <button 
                onClick={() => setIsMobileCatOpen(!isMobileCatOpen)}
                className="flex items-center justify-between text-gray-200 hover:text-brand-cyan block px-3 py-3 rounded-md text-base font-bold w-full text-left"
              >
                CATEGORIAS
                <ChevronDown className={`w-5 h-5 transition-transform ${isMobileCatOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isMobileCatOpen && (
                <div className="pl-6 pb-3 space-y-1 bg-brand-card/50 rounded-lg mb-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryClick(cat)}
                      className="block w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-brand-primary"
                    >
                      {cat}
                    </button>
                  ))}
                  <Link 
                    to="/produtos" 
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-left px-3 py-2 text-sm font-bold text-brand-cyan"
                  >
                    VER TODOS
                  </Link>
                </div>
              )}
            </div>

            <button onClick={() => handleNavClick('oportunidade')} className="text-gray-200 hover:text-brand-cyan block px-3 py-3 rounded-md text-base font-bold w-full text-left border-b border-gray-800">OPORTUNIDADE</button>
            <button onClick={() => handleNavClick('faq')} className="text-gray-200 hover:text-brand-cyan block px-3 py-3 rounded-md text-base font-bold w-full text-left border-b border-gray-800">DÚVIDAS</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
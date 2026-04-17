import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, EXTERNAL_SYSTEM_URL, CATEGORIES } from '../constants';
import { Check, ArrowRight, Users, Search, Filter } from 'lucide-react';

const ALL_CATEGORIES = ['Todos', ...CATEGORIES];

const Catalog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('categoria');
    if (catParam && ALL_CATEGORIES.includes(catParam)) {
      setSelectedCategory(catParam);
    }
  }, [location]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-4"
          >
            Catálogo <span className="logo-gradient-text">Completo</span>
          </motion.h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore todos os produtos disponíveis em nossa plataforma de compra colaborativa.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input 
              type="text"
              placeholder="Buscar produto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-card border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-brand-primary transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            <Filter className="text-brand-primary w-5 h-5 mr-2 shrink-0" />
            {ALL_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category 
                    ? 'bg-brand-primary text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]' 
                    : 'bg-brand-card text-gray-400 border border-gray-800 hover:border-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const savingsPercent = Math.round(100 - (product.ourPrice / product.marketPrice * 100));
              
              return (
                <motion.div 
                  layout
                  key={product.id} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-brand-dark border border-brand-gray rounded-2xl overflow-hidden hover:border-brand-primary/50 transition-all duration-300 group flex flex-col"
                >
                  <div className="h-56 overflow-hidden relative bg-white flex items-center justify-center p-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-0 right-0 bg-gradient-to-bl from-brand-primary to-brand-purple text-white font-black text-xs px-4 py-2 rounded-bl-xl uppercase tracking-wider z-10">
                      {savingsPercent}% OFF
                    </div>
                    <div className="absolute top-0 left-0 bg-brand-dark/80 text-brand-cyan text-[10px] font-bold px-3 py-1 rounded-br-xl uppercase tracking-tighter">
                      {product.category}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-white mb-4 leading-tight font-display h-12 line-clamp-2">{product.name}</h3>
                    
                    <div className="flex flex-col mb-6 bg-brand-card p-4 rounded-xl border border-gray-800">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-500 text-[10px] uppercase">Mercado</span>
                        <span className="text-gray-500 text-xs line-through decoration-red-500 whitespace-nowrap">R$ {product.marketPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex flex-col">
                         <span className="text-brand-cyan text-[10px] uppercase font-bold mb-1">Seu Preço</span>
                         <span className="text-xl font-bold text-white whitespace-nowrap">R$ {product.ourPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-6 flex-1">
                      {product.features.slice(0, 2).map((feature, idx) => (
                        <div key={idx} className="flex items-center text-xs text-gray-400">
                          <Check className="w-3 h-3 text-brand-primary mr-2 shrink-0" />
                          {feature}
                        </div>
                      ))}
                      <div className="flex items-center text-xs text-brand-purple/80 font-medium pt-2 border-t border-gray-800 mt-2">
                        <Users className="w-3 h-3 mr-2 shrink-0" />
                        Grupo de 7
                      </div>
                    </div>

                    <a 
                      href={EXTERNAL_SYSTEM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-lg bg-brand-card border border-brand-gray text-white text-sm font-semibold hover:bg-brand-primary hover:border-brand-primary transition-all text-center flex items-center justify-center gap-2 group-hover:bg-brand-primary group-hover:border-brand-primary"
                    >
                      Escolher
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-gray-500 text-xl">Nenhum produto encontrado nesta categoria ou busca.</p>
            <button 
              onClick={() => {setSelectedCategory('Todos'); setSearchQuery('');}}
              className="mt-4 text-brand-primary hover:underline"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;

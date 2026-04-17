import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { PRODUCTS, EXTERNAL_SYSTEM_URL } from '../constants';
import { Check, ArrowRight, Users } from 'lucide-react';

const ProductShowcase: React.FC = () => {
  return (
    <section id="produtos" className="py-24 bg-brand-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-cyan font-bold tracking-widest uppercase text-sm"
          >
            Estoque Limitado
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mt-2 mb-6"
          >
            Escolha Seu <span className="logo-gradient-text">Prêmio</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Estes produtos estão disponíveis para retirada imediata após a conclusão do seu ciclo de 7 indicações.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.filter(p => ['17pm-256', '7', '6'].includes(p.id)).map((product, idx) => {
            const savingsPercent = Math.round(100 - (product.ourPrice / product.marketPrice * 100));
            
            return (
              <motion.div 
                key={product.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="bg-brand-dark border border-brand-gray rounded-2xl overflow-hidden hover:border-brand-primary/50 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col"
              >
                <div className="h-64 overflow-hidden relative bg-white flex items-center justify-center p-4">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-0 right-0 bg-gradient-to-bl from-brand-primary to-brand-purple text-white font-black text-xs px-4 py-2 rounded-bl-xl uppercase tracking-wider z-10">
                    {savingsPercent}% OFF
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-4 leading-tight font-display">{product.name}</h3>
                  
                  <div className="flex flex-col mb-6 bg-brand-card p-4 rounded-xl border border-gray-800">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-500 text-xs uppercase">Valor de Mercado</span>
                      <span className="text-gray-500 text-sm line-through decoration-red-500 whitespace-nowrap">R$ {product.marketPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex flex-col">
                       <span className="text-brand-cyan text-xs uppercase font-bold mb-1">Seu Preço</span>
                       <span className="text-2xl font-bold text-white whitespace-nowrap">R$ {product.ourPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-8 flex-1">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-400">
                        <Check className="w-4 h-4 text-brand-primary mr-2 shrink-0" />
                        {feature}
                      </div>
                    ))}
                    <div className="flex items-center text-sm text-brand-purple/80 font-medium pt-2 border-t border-gray-800 mt-2">
                      <Users className="w-4 h-4 mr-2 shrink-0" />
                      Necessário formar grupo de 7
                    </div>
                  </div>

                  <a 
                    href={EXTERNAL_SYSTEM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-lg bg-brand-card border border-brand-gray text-white font-semibold hover:bg-brand-primary hover:border-brand-primary transition-all text-center flex items-center justify-center gap-2 group-hover:bg-brand-primary group-hover:border-brand-primary"
                  >
                    Escolher Produto
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-16 text-center">
          <Link 
            to="/produtos"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all bg-brand-primary rounded-xl hover:bg-brand-primary/90 hover:scale-105 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          >
            Explorar Catálogo Completo
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;

import React from 'react';
import { motion } from 'motion/react';
import { X, Check, ShoppingCart, Users, TrendingDown, ShieldCheck } from 'lucide-react';

const ComparisonSection: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Por que custa <span className="logo-gradient-text">tão menos?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Não é mágica, é economia colaborativa estruturada. Removemos os custos desnecessários do varejo tradicional para beneficiar você.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Traditional Retail */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-brand-card/30 border border-gray-800 rounded-3xl p-8 opacity-60"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                <ShoppingCart size={20} />
              </div>
              <h3 className="text-xl font-bold text-white">Varejo Tradicional</h3>
            </div>

            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Margens de lucro de até 40% para manter lojas físicas.</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Custos altíssimos com marketing de massa e TV.</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Estoque parado que gera custo de armazenamento.</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Intermediários que encarecem o produto final.</span>
              </li>
            </ul>

            <div className="mt-12 pt-8 border-t border-gray-800">
              <div className="text-gray-500 text-sm uppercase mb-1">Preço Final Estimado</div>
              <div className="text-3xl font-bold text-gray-400">R$ 10.500,00</div>
            </div>
          </motion.div>

          {/* Sete Amigos */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-brand-card border-2 border-brand-primary rounded-3xl p-8 relative shadow-[0_0_50px_rgba(59,130,246,0.15)]"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1 rounded-full">
              Modelo Inteligente
            </div>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <Users size={20} />
              </div>
              <h3 className="text-xl font-bold text-white">Sete Amigos</h3>
            </div>

            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">Compra coletiva direto com fornecedores globais.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">Marketing orgânico baseado em indicações (Custo Zero).</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">Sem lojas físicas ou vitrines caras para manter.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">Foco total no benefício do membro final.</span>
              </li>
            </ul>

            <div className="mt-12 pt-8 border-t border-gray-800">
              <div className="text-brand-cyan text-sm uppercase font-bold mb-1 flex items-center gap-2">
                <TrendingDown size={14} /> Economia de 70%
              </div>
              <div className="text-4xl font-bold text-white">R$ 2.999,90</div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-brand-primary w-6 h-6" />
            <span className="text-gray-400 text-sm">Produtos Lacrados com NF</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-gray-800"></div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-brand-primary w-6 h-6" />
            <span className="text-gray-400 text-sm">Garantia Oficial do Fabricante</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;

import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Users, Gift, CreditCard } from 'lucide-react';
import { STEPS } from '../constants';

const icons = {
  ShoppingBag,
  CreditCard,
  Users,
  Gift
};

const HowItWorks: React.FC = () => {
  return (
    <section id="como-funciona" className="py-24 bg-brand-dark relative border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Como Funciona?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Nosso modelo é transparente e direto. Siga os 4 passos para conquistar seu eletrônico premium.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-14 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent -z-10"></div>

          {STEPS.map((step, idx) => {
            // @ts-ignore
            const Icon = icons[step.icon] || Gift;
            
            return (
              <motion.div 
                key={step.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="bg-brand-card border border-brand-gray p-8 rounded-3xl hover:border-brand-primary/50 transition-all duration-300 h-full flex flex-col items-center text-center hover:transform hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(0,0,0,0.4)]">
                  
                  <div className="w-24 h-24 bg-brand-dark rounded-full flex items-center justify-center mb-6 border-4 border-brand-card group-hover:border-brand-primary transition-colors z-10 relative shadow-xl">
                    <Icon className="w-10 h-10 text-brand-cyan group-hover:text-brand-primary transition-colors" />
                    <div className="absolute -top-1 -right-1 w-8 h-8 bg-gradient-to-br from-brand-cyan to-brand-primary text-white font-bold text-base rounded-full flex items-center justify-center border-4 border-brand-card">
                      {step.id}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 font-display">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-brand-card/30 border border-brand-gray rounded-2xl p-8 max-w-4xl mx-auto"
        >
          <h3 className="text-white font-bold text-xl mb-4 text-center">Informações Importantes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-400">
            <div className="bg-brand-dark/50 p-4 rounded-xl border border-brand-gray/50">
              <strong className="block text-brand-cyan mb-2">Estrutura Organizada</strong>
              O sistema organiza automaticamente as adesões por níveis, garantindo a sustentabilidade do modelo.
            </div>
            <div className="bg-brand-dark/50 p-4 rounded-xl border border-brand-gray/50">
              <strong className="block text-brand-cyan mb-2">Prazo de 12 Meses</strong>
              Você tem até 1 ano para completar seu grupo. Se não conseguir, consulte as opções de reembolso no regulamento.
            </div>
            <div className="bg-brand-dark/50 p-4 rounded-xl border border-brand-gray/50">
              <strong className="block text-brand-cyan mb-2">Liberação Automática</strong>
              Assim que a 7ª pessoa do seu grupo pagar a adesão, seu produto entra em processo de envio imediato.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, ShieldCheck, Cpu } from 'lucide-react';
import { EXTERNAL_SYSTEM_URL } from '../constants';

const SpotlightSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-black overflow-hidden py-24">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <span className="text-brand-primary font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Destaque da Temporada</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 leading-[1.1]">
              iPhone 17 <br />
              <span className="logo-gradient-text">Pro Max</span>
            </h2>
            
            <p className="text-gray-400 text-xl mb-10 max-w-lg leading-relaxed">
              O ápice da tecnologia mobile. Titanium design, chip A19 Pro e o sistema de câmera mais avançado do mundo. 
              <span className="text-white block mt-4 font-semibold">Pela metade do preço através da nossa compra colaborativa.</span>
            </p>

            <div className="grid grid-cols-2 gap-6 mb-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-card border border-gray-800 flex items-center justify-center text-brand-cyan">
                  <Cpu size={20} />
                </div>
                <span className="text-gray-300 font-medium">Chip A19 Pro</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-card border border-gray-800 flex items-center justify-center text-brand-primary">
                  <Zap size={20} />
                </div>
                <span className="text-gray-300 font-medium">Carga Ultra-Rápida</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-card border border-gray-800 flex items-center justify-center text-brand-purple">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-gray-300 font-medium">Garantia Apple</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={EXTERNAL_SYSTEM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-brand-primary hover:text-white transition-all flex items-center justify-center gap-2 group"
              >
                Garantir o Meu
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-xs uppercase tracking-wider">Preço Sete Amigos</span>
                  <span className="text-white font-bold text-2xl whitespace-nowrap">R$ 2.999,90</span>
                </div>
                <span className="text-gray-500 text-[10px] mt-1 leading-tight">Liberação do produto após formação completa do grupo de 7 participantes.</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-brand-primary/20 blur-[100px] rounded-full"></div>
            <img 
              src="https://i.imgur.com/DmtbHGG.png" 
              alt="iPhone 17 Pro Max" 
              className="relative z-10 w-full h-auto object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)]"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 md:top-20 md:right-0 bg-brand-card border border-brand-primary/30 backdrop-blur-xl p-6 rounded-2xl z-20 shadow-2xl"
            >
              <div className="text-brand-primary font-black text-4xl mb-1">70%</div>
              <div className="text-white font-bold text-sm uppercase tracking-tighter">De Economia Real</div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default SpotlightSection;

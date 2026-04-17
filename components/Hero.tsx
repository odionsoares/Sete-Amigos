import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Zap, ShieldCheck, FileText, Truck } from 'lucide-react';
import { EXTERNAL_SYSTEM_URL } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-brand-dark">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[60%] h-[60%] bg-brand-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[20%] w-[50%] h-[50%] bg-brand-purple/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-card border border-brand-purple/30 mb-8"
        >
          <Zap className="w-4 h-4 text-brand-cyan fill-brand-cyan" />
          <span className="text-sm font-semibold text-brand-cyan uppercase tracking-wider">Compra Colaborativa Inteligente</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-8 leading-[1.1] font-display"
        >
          Eletrônicos Premium <br />
          <span className="logo-gradient-text">Até 70% OFF via compra colaborativa</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 max-w-3xl mx-auto text-xl md:text-2xl text-gray-400 leading-relaxed"
        >
          Escolha seu produto, forme seu grupo de 7 pessoas e receba com <strong>garantia</strong>, <strong>nota fiscal</strong> e total <strong>transparência</strong>.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <a 
            href={EXTERNAL_SYSTEM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-12 py-5 cta-gradient text-white text-xl font-bold rounded-full shadow-[0_0_30px_rgba(59,130,246,0.4)] flex items-center justify-center gap-3 transform hover:scale-105 transition-all"
          >
            Quero Participar
            <ArrowRight className="w-6 h-6" />
          </a>
          <button 
            onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-12 py-5 bg-brand-card border border-brand-gray hover:border-brand-primary text-white text-xl font-bold rounded-full transition-all"
          >
            Entender Como Funciona
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-400 justify-center max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 bg-brand-card/50 px-4 py-2 rounded-lg border border-brand-gray/50">
            <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
            <span>Produtos Originais</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-brand-card/50 px-4 py-2 rounded-lg border border-brand-gray/50">
            <FileText className="w-4 h-4 text-brand-cyan" />
            <span>Nota Fiscal</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-brand-card/50 px-4 py-2 rounded-lg border border-brand-gray/50">
            <ShieldCheck className="w-4 h-4 text-brand-cyan" />
            <span>Garantia Fabricante</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-brand-card/50 px-4 py-2 rounded-lg border border-brand-gray/50">
            <Truck className="w-4 h-4 text-brand-cyan" />
            <span>Entrega Segura</span>
          </div>
        </motion.div>
        
        <p className="mt-6 text-xs text-gray-600">
          * Modelo estruturado com regras claras e regulamento disponível.
        </p>

      </div>
    </div>
  );
};

export default Hero;

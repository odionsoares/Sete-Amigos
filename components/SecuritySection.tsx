import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileCheck, FileText, Lock } from 'lucide-react';

const SecuritySection: React.FC = () => {
  const features = [
    {
      icon: Lock,
      title: "Pagamento Seguro",
      description: "Transações 100% criptografadas e processadas por gateway certificado."
    },
    {
      icon: FileCheck,
      title: "Nota Fiscal Emitida",
      description: "Todos os produtos acompanham NF em seu nome, garantindo a procedência."
    },
    {
      icon: ShieldCheck,
      title: "Garantia do Fabricante",
      description: "Produtos originais e lacrados com garantia oficial de 1 ano."
    },
    {
      icon: FileText,
      title: "Regulamento Claro",
      description: "Todas as regras e prazos estão disponíveis em nosso regulamento e termos de uso."
    }
  ];

  return (
    <section className="py-16 bg-brand-dark border-t border-brand-gray relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-brand-primary/5 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group p-6 rounded-2xl hover:bg-brand-card/50 transition-all duration-300 border border-transparent hover:border-brand-gray/50"
            >
              <div className="w-16 h-16 rounded-full bg-brand-card border border-brand-gray flex items-center justify-center mb-4 group-hover:border-brand-cyan/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all duration-300">
                <feature.icon className="w-7 h-7 text-gray-400 group-hover:text-brand-cyan transition-colors" />
              </div>
              <h3 className="text-white font-display font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;

import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, PlayCircle } from 'lucide-react';

const testimonials = [
  {
    name: "Ricardo Silva",
    content: "No começo achei que era bom demais pra ser verdade. Mas quando meu grupo fechou e o iPhone chegou com nota fiscal, vi que o sistema é sério. Recomendo pra todo mundo!",
    avatar: "https://i.imgur.com/kSACg5B.jpeg",
    product: "iPhone 15 Pro"
  },
  {
    name: "Mariana Costa",
    content: "O suporte é excelente. Tive dúvidas no começo, mas me explicaram tudo. Já recebi meu PS5 e agora estou ajudando meus amigos a fecharem os grupos deles também.",
    avatar: "https://i.imgur.com/VpUwxDI.jpeg",
    product: "PlayStation 5"
  },
  {
    name: "André Oliveira",
    content: "Já fiz duas compras aqui, um celular e uma TV, e tudo chegou certinho com nota fiscal e garantia. A transparência do sistema me deu a segurança que eu precisava para indicar para meus amigos.",
    avatar: "https://i.imgur.com/krrTv4h.jpeg",
    product: "iPhone & Smart TV"
  }
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-brand-card relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-purple font-bold tracking-widest uppercase text-sm">Comunidade Real</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-2 mb-6">
            Quem já <span className="logo-gradient-text">recebeu</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Milhares de membros já transformaram o sonho do eletrônico premium em realidade através da nossa plataforma.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-brand-dark border border-brand-gray p-8 rounded-3xl relative group hover:border-brand-primary/50 transition-all"
            >
              <Quote className="absolute top-6 right-8 text-brand-primary/10 w-12 h-12 group-hover:text-brand-primary/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-primary text-brand-primary" />
                ))}
              </div>

              <p className="text-gray-300 mb-8 italic leading-relaxed">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-brand-primary/30" />
                <div>
                  <h4 className="text-white font-bold text-sm">{t.name}</h4>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center">
                <span className="text-brand-cyan text-xs font-bold uppercase tracking-wider">{t.product}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Unboxing Gallery Preview */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
           {[1, 2, 3, 4].map((i) => (
             <motion.div 
               key={i}
               whileHover={{ scale: 1.05 }}
               className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer"
             >
               <img 
                 src={`https://picsum.photos/seed/unboxing${i}/600/600`} 
                 alt="Unboxing" 
                 className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-transparent transition-all">
                  <PlayCircle className="text-white w-12 h-12 opacity-80 group-hover:scale-125 transition-transform" />
               </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, DollarSign, BarChart3 } from 'lucide-react';

const OpportunitySection: React.FC = () => {
  return (
    <section id="oportunidade" className="py-24 bg-brand-dark border-t border-gray-800 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-primary/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-card border border-brand-purple/30 mb-6">
              <DollarSign className="w-4 h-4 text-brand-purple" />
              <span className="text-sm font-semibold text-brand-purple uppercase tracking-wider">Renda Extra Opcional</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Transforme sua rede em <span className="text-brand-purple">Lucro Real</span>
            </h2>
            
            <p className="text-gray-400 text-lg mb-4 leading-relaxed">
              Além de adquirir produtos com descontos incríveis, você pode atuar como um <strong>Consultor Sete Amigos</strong>. O programa é totalmente opcional e recompensa você por expandir nossa comunidade.
            </p>

            <p className="text-brand-purple/60 text-sm italic mb-8">
              "Ganhos proporcionais ao crescimento da rede, conforme regulamento."
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-card border border-brand-gray flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-brand-cyan" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">Comissões em 7 Níveis</h3>
                  <p className="text-gray-400">Ganhe sobre as adesões da sua rede até a 7ª profundidade. Quanto mais sua rede cresce, mais você ganha.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-card border border-brand-gray flex items-center justify-center shrink-0">
                  <BarChart3 className="w-6 h-6 text-brand-purple" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">Escalabilidade</h3>
                  <p className="text-gray-400">Não há limite de ganhos. Construa uma equipe sólida e receba bonificações recorrentes conforme o desempenho.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-brand-card border border-brand-gray rounded-3xl p-8 relative"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <h3 className="text-2xl font-display font-bold text-white mb-8 text-center">Estrutura de Comissões</h3>
            
            <div className="space-y-3">
              {/* Level 1 */}
              <div className="flex items-center justify-between p-3 bg-brand-dark/50 rounded-xl border border-brand-purple/30">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-brand-purple text-white flex items-center justify-center font-bold text-xs">1º</div>
                  <span className="text-white font-medium text-sm">Nível (Diretos)</span>
                </div>
                <span className="text-brand-cyan font-bold text-lg">7%</span>
              </div>
              
              {/* Level 2 */}
              <div className="flex items-center justify-between p-3 bg-brand-dark/50 rounded-xl border border-brand-gray">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-brand-card border border-brand-gray text-gray-400 flex items-center justify-center font-bold text-xs">2º</div>
                  <span className="text-gray-300 text-sm">Nível</span>
                </div>
                <span className="text-brand-cyan font-bold text-base">4%</span>
              </div>
              
              {/* Level 3 */}
              <div className="flex items-center justify-between p-3 bg-brand-dark/50 rounded-xl border border-brand-gray">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-brand-card border border-brand-gray text-gray-400 flex items-center justify-center font-bold text-xs">3º</div>
                  <span className="text-gray-300 text-sm">Nível</span>
                </div>
                <span className="text-brand-cyan font-bold text-base">3%</span>
              </div>

              {/* Level 4 */}
              <div className="flex items-center justify-between p-3 bg-brand-dark/50 rounded-xl border border-brand-gray">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-brand-card border border-brand-gray text-gray-400 flex items-center justify-center font-bold text-xs">4º</div>
                  <span className="text-gray-300 text-sm">Nível</span>
                </div>
                <span className="text-brand-cyan font-bold text-base">2%</span>
              </div>

              {/* Level 5 */}
              <div className="flex items-center justify-between p-3 bg-brand-dark/50 rounded-xl border border-brand-gray">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-brand-card border border-brand-gray text-gray-400 flex items-center justify-center font-bold text-xs">5º</div>
                  <span className="text-gray-300 text-sm">Nível</span>
                </div>
                <span className="text-brand-cyan font-bold text-base">1%</span>
              </div>

              {/* Level 6 */}
              <div className="flex items-center justify-between p-3 bg-brand-dark/50 rounded-xl border border-brand-gray">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-brand-card border border-brand-gray text-gray-400 flex items-center justify-center font-bold text-xs">6º</div>
                  <span className="text-gray-300 text-sm">Nível</span>
                </div>
                <span className="text-brand-cyan font-bold text-base">1%</span>
              </div>

              {/* Level 7 */}
              <div className="flex items-center justify-between p-3 bg-brand-dark/50 rounded-xl border border-brand-gray">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-brand-card border border-brand-gray text-gray-400 flex items-center justify-center font-bold text-xs">7º</div>
                  <span className="text-gray-300 text-sm">Nível</span>
                </div>
                <span className="text-brand-cyan font-bold text-base">1%</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-800 text-center">
              <p className="text-gray-500 text-sm">
                * Os valores de comissão são calculados sobre a taxa de adesão paga pelos novos membros. Consulte o regulamento completo para mais detalhes.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default OpportunitySection;

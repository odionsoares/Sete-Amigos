import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, ShieldCheck, Lock, FileText, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark border-t border-gray-800 pt-16 pb-8 relative overflow-hidden">
      {/* Footer Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-48 bg-brand-primary/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Link to="/" className="flex items-center gap-2">
                <span className="text-2xl font-display font-bold text-white">Sete<span className="text-brand-primary">Amigos</span></span>
              </Link>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Nossa missão é democratizar o acesso a bens de consumo de luxo através da economia compartilhada, com transparência e segurança para todos os membros.
            </p>
            <div className="flex items-center gap-2 text-brand-cyan text-xs font-bold uppercase tracking-widest border border-brand-cyan/20 px-3 py-1 rounded w-fit">
               <ShieldCheck size={14} /> Compra Segura
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider border-b border-brand-primary/30 inline-block pb-1">Institucional</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/sobre-nos" className="hover:text-brand-primary transition-colors">Sobre Nós</Link></li>
              <li><a href="/#como-funciona" className="hover:text-brand-primary transition-colors">Como Funciona</a></li>
              <li><Link to="/produtos" className="hover:text-brand-primary transition-colors">Produtos</Link></li>
              <li><Link to="/regulamento" className="hover:text-brand-primary transition-colors">Regulamento</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider border-b border-brand-primary/30 inline-block pb-1">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/termos" className="hover:text-brand-primary transition-colors flex items-center gap-2"><FileText size={14}/> Termos de Uso</Link></li>
              <li><Link to="/privacidade" className="hover:text-brand-primary transition-colors">Política de Privacidade</Link></li>
              <li><Link to="/cancelamento" className="hover:text-brand-primary transition-colors">Política de Cancelamento</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider border-b border-brand-primary/30 inline-block pb-1">Contato</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-card flex items-center justify-center text-brand-primary">
                  <Mail size={16} />
                </div>
                <span>contato@seteamigos.com.br</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-card flex items-center justify-center text-brand-primary">
                  <Phone size={16} />
                </div>
                <span>(11) 99999-9999</span>
              </li>
            </ul>
            
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-card border border-brand-gray flex items-center justify-center text-gray-400 hover:border-brand-primary hover:text-brand-primary transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-card border border-brand-gray flex items-center justify-center text-gray-400 hover:border-brand-primary hover:text-brand-primary transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Sete Amigos. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
             <Lock className="w-4 h-4 text-gray-600" />
             <span className="text-gray-600 text-xs">Site Seguro com SSL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

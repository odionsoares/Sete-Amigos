import React from 'react';
import { motion } from 'motion/react';

interface PageLayoutProps {
  title: string;
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ title, children }) => {
  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-12 border-b border-brand-primary/30 pb-6">
            {title}
          </h1>
          <div className="prose prose-invert prose-brand max-w-none text-gray-400 leading-relaxed space-y-6">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PageLayout;

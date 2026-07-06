import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export default function Card({ children, className = '', hover = true, gradient = false }: CardProps) {
  const baseStyles = 'bg-[#1A1A1A] rounded-2xl backdrop-blur-xl border border-white/5';
  const hoverStyles = hover ? 'hover:border-[#FF6A00]/30 hover:-translate-y-1' : '';
  const gradientStyles = gradient ? 'bg-gradient-to-br from-[#1A1A1A] to-[#121212]' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${baseStyles} ${hoverStyles} ${gradientStyles} ${className} transition-all duration-300 shadow-xl`}
    >
      {children}
    </motion.div>
  );
}

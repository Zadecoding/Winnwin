'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function HoverLiftCard({
  children,
  className = '',
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`glass-card transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(255,215,0,0.15)] ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function Float({
  children,
  className = '',
  delay = 0,
  yOffset = [0, -15, 0],
  duration = 4,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number[];
  duration?: number;
}) {
  return (
    <motion.div
      animate={{ y: yOffset }}
      transition={{
        duration,
        ease: 'easeInOut',
        repeat: Infinity,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedHeroProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  backgroundImage?: string;
}

const AnimatedHero = ({ title, subtitle, children, backgroundImage }: AnimatedHeroProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      className={`relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden pt-20`}
      style={
        backgroundImage
          ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
          : {}
      }
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-eco-green/80 to-eco-brown/80" />

      {/* Animated background shapes */}
      <motion.div
        className="absolute top-10 left-10 w-72 h-72 bg-green-400/10 rounded-full blur-3xl"
        animate={{
          y: [0, 50, 0],
          x: [0, 30, 0],
        }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl"
        animate={{
          y: [0, -50, 0],
          x: [0, -30, 0],
        }}
        transition={{ repeat: Infinity, duration: 10, delay: 1 }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-2xl text-green-100 mb-8 max-w-3xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}

        {children && <motion.div variants={itemVariants}>{children}</motion.div>}
      </motion.div>

      {/* Floating leaves animation */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-24 opacity-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
      >
        <div className="flex justify-around text-6xl">
          <span>🍃</span>
          <span>🍃</span>
          <span>🍃</span>
          <span>🍃</span>
        </div>
      </motion.div>
    </section>
  );
};

export default AnimatedHero;

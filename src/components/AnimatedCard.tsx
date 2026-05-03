'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  icon?: ReactNode;
  title: string;
  description: string;
  image?: string;
  onClick?: () => void;
  hoverable?: boolean;
  delay?: number;
}

const AnimatedCard = ({
  icon,
  title,
  description,
  image,
  onClick,
  hoverable = true,
  delay = 0,
}: AnimatedCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={hoverable ? { y: -10 } : {}}
      viewport={{ once: true }}
      onClick={onClick}
      className={`rounded-2xl overflow-hidden bg-white shadow-lg hover-lift ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Image */}
      {image && (
        <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-eco">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={hoverable ? { scale: 1.1 } : {}}
            transition={{ duration: 0.4 }}
          />
        </div>
      )}

      {/* Content */}
      <div className="p-6 md:p-8">
        {/* Icon */}
        {icon && (
          <motion.div
            className="inline-block mb-4 text-4xl"
            whileHover={hoverable ? { scale: 1.2, rotate: 10 } : {}}
            transition={{ duration: 0.3 }}
          >
            {icon}
          </motion.div>
        )}

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
          {description}
        </p>

        {/* Interactive element */}
        {hoverable && (
          <motion.div
            className="flex items-center text-green-600 font-semibold mt-4"
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
          >
            Learn More
            <motion.span
              className="ml-2"
              animate={{ x: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default AnimatedCard;

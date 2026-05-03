'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

interface AnimatedCounterProps {
  end: number;
  label: string;
  suffix?: string;
  prefix?: string;
}

const AnimatedCounter = ({ end, label, suffix = '', prefix = '' }: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let animationFrame: NodeJS.Timeout;
    const increment = end / 50;

    const updateCount = () => {
      setCount((prevCount) => {
        const newCount = prevCount + increment;
        return newCount >= end ? end : newCount;
      });
    };

    animationFrame = setInterval(updateCount, 30);
    return () => clearInterval(animationFrame);
  }, [isInView, end]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center p-6"
    >
      <p className="text-4xl md:text-5xl font-bold text-gradient mb-2">
        {prefix}
        {Math.floor(count)}
        {suffix}
      </p>
      <p className="text-gray-600 font-medium">{label}</p>
    </motion.div>
  );
};

export default AnimatedCounter;

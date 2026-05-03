'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import AnimatedHero from '@/components/AnimatedHero';
import AnimatedCard from '@/components/AnimatedCard';
import AnimatedCounter from '@/components/AnimatedCounter';

export default function Home() {
  const features = [
    {
      icon: '🌱',
      title: '100% Biodegradable',
      description: 'Completely natural and eco-friendly, safely decomposes in 30-60 days.',
    },
    {
      icon: '♻️',
      title: 'Sustainable',
      description: 'Made from renewable areca palm leaves, reducing environmental impact.',
    },
    {
      icon: '🏭',
      title: 'High Quality',
      description: 'Manufactured with strict quality control standards for durability.',
    },
    {
      icon: '💪',
      title: 'Strong & Durable',
      description: 'Can hold hot and cold food items without leaking or degrading.',
    },
    {
      icon: '✨',
      title: 'Hygienic',
      description: 'Food-safe and chemical-free, perfect for direct food contact.',
    },
    {
      icon: '🎨',
      title: 'Natural Appeal',
      description: 'Beautiful natural finish that adds elegance to any dining experience.',
    },
  ];

  const testimonials = [
    {
      name: 'Rajesh Patel',
      role: 'Restaurant Owner',
      text: 'Sri Renuka Enterprises provides the best quality areca leaf plates. Our customers love the eco-friendly approach!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Catering Business',
      text: 'Reliable supplier with consistent quality. Their wholesale prices are very competitive and service is excellent.',
      rating: 5,
    },
    {
      name: 'Amit Verma',
      role: 'Event Organizer',
      text: 'Using their products for events has been a game-changer. Eco-conscious clients are very satisfied.',
      rating: 5,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <>
      {/* Hero Section */}
      <AnimatedHero
        title="Eco-Friendly Areca Leaf Plates"
        subtitle="Sustainable Solutions for Modern Dining | Wholesale & Retail"
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <motion.a
            href="tel:+919959196419"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-green-600 font-bold rounded-lg hover:shadow-xl transition-all duration-300 text-center"
          >
            📞 Call Now
          </motion.a>
          <motion.a
            href="https://wa.me/919959196419?text=Hello%20Sri%20Renuka%20Enterprises,%20I'm%20interested%20in%20your%20biodegradable%20areca%20leaf%20plates."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-green-400 text-white font-bold rounded-lg hover:bg-green-500 hover:shadow-xl transition-all duration-300 text-center"
          >
            💬 WhatsApp Now
          </motion.a>
        </div>
      </AnimatedHero>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the benefits of our premium biodegradable areca leaf plates
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <AnimatedCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-eco text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-lg text-green-100">
              Contributing to a sustainable future
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <AnimatedCounter end={5000} label="Happy Customers" suffix="+" />
            <AnimatedCounter end={50} label="Tonnes Produced Yearly" />
            <AnimatedCounter end={30} label="Years of Experience" />
            <AnimatedCounter end={98} label="Customer Satisfaction" suffix="%" />
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Our Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              High-quality biodegradable products for all your needs
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: '🍽️',
                title: 'Areca Leaf Plates',
                description: 'Durable and eco-friendly plates perfect for any meal',
                image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=Areca+Plates',
              },
              {
                icon: '🥣',
                title: 'Areca Leaf Bowls',
                description: 'Versatile bowls ideal for soups, curries, and desserts',
                image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=Areca+Bowls',
              },
              {
                icon: '🍲',
                title: 'Areca Leaf Trays',
                description: 'Premium trays for serving and presentation',
                image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=Areca+Trays',
              },
            ].map((product, index) => (
              <AnimatedCard
                key={index}
                icon={product.icon}
                title={product.title}
                description={product.description}
                image={product.image}
                delay={index * 0.1}
              />
            ))}
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-eco text-white font-bold rounded-lg hover:shadow-xl transition-all duration-300"
            >
              View All Products →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-eco-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real feedback from satisfied customers
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl p-8 shadow-lg hover-lift"
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-eco text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Go Green?
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses choosing sustainable solutions. Contact us today for bulk orders and wholesale pricing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-green-600 font-bold rounded-lg hover:shadow-xl transition-all duration-300"
              >
                Get in Touch
              </motion.a>
              <motion.a
                href="https://wa.me/919959196419?text=I%20would%20like%20to%20know%20more%20about%20your%20products%20and%20pricing"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-green-400 text-white font-bold rounded-lg hover:bg-green-500 hover:shadow-xl transition-all duration-300"
              >
                Chat on WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

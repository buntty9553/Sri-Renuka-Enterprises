'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import AnimatedHero from '@/components/AnimatedHero';
import AnimatedCard from '@/components/AnimatedCard';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'plates', label: '🍽️ Plates' },
    { id: 'bowls', label: '🥣 Bowls' },
    { id: 'trays', label: '🍲 Trays' },
  ];

  const products = [
    {
      id: 1,
      category: 'plates',
      name: '6" Round Areca Plates',
      price: '₹2.50/piece',
      description: 'Small round plates perfect for appetizers, salads, and desserts',
      image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=6inch+Plates',
      specs: ['6 inch diameter', '100% Biodegradable', 'Food Safe', 'Heat Resistant'],
    },
    {
      id: 2,
      category: 'plates',
      name: '9" Round Areca Plates',
      price: '₹4.00/piece',
      description: 'Medium round plates ideal for main courses and regular meals',
      image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=9inch+Plates',
      specs: ['9 inch diameter', 'Sturdy Build', 'Microwave Safe*', 'Eco-Friendly'],
    },
    {
      id: 3,
      category: 'plates',
      name: '10" Round Areca Plates',
      price: '₹5.50/piece',
      description: 'Large premium plates for grand presentations and buffet services',
      image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=10inch+Plates',
      specs: ['10 inch diameter', 'Premium Quality', 'No Chemical Coating', 'Compostable'],
    },
    {
      id: 4,
      category: 'bowls',
      name: '5" Areca Bowls',
      price: '₹3.50/piece',
      description: 'Small bowls perfect for soups, curries, and side dishes',
      image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=5inch+Bowls',
      specs: ['5 inch diameter', '2 inch depth', 'Leak Resistant', 'Natural Finish'],
    },
    {
      id: 5,
      category: 'bowls',
      name: '6.5" Areca Bowls',
      price: '₹5.00/piece',
      description: 'Medium bowls ideal for large portions of soups and curries',
      image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=6.5inch+Bowls',
      specs: ['6.5 inch diameter', '2.5 inch depth', 'Spill Proof', 'Biodegradable'],
    },
    {
      id: 6,
      category: 'bowls',
      name: '8" Areca Bowls',
      price: '₹7.00/piece',
      description: 'Large premium bowls for buffet and catering services',
      image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=8inch+Bowls',
      specs: ['8 inch diameter', '3 inch depth', 'Heavy Duty', '100% Compostable'],
    },
    {
      id: 7,
      category: 'trays',
      name: '12" x 8" Areca Trays',
      price: '₹8.50/piece',
      description: 'Compact trays ideal for serving snacks and appetizers',
      image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=12x8+Trays',
      specs: ['12 x 8 inch', 'Flat Design', 'Non-Toxic', 'Easy to Stack'],
    },
    {
      id: 8,
      category: 'trays',
      name: '14" x 10" Areca Trays',
      price: '₹12.00/piece',
      description: 'Medium trays perfect for serving main courses and presentations',
      image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=14x10+Trays',
      specs: ['14 x 10 inch', 'Premium Grade', 'Water Resistant', 'Eco-Certified'],
    },
    {
      id: 9,
      category: 'trays',
      name: '16" x 12" Areca Trays',
      price: '₹15.50/piece',
      description: 'Large premium trays for grand buffet displays and catering',
      image: 'https://via.placeholder.com/400x300/2d5016/ffffff?text=16x12+Trays',
      specs: ['16 x 12 inch', 'Heavy Duty', '100% Natural', 'Completely Biodegradable'],
    },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.2 },
    },
  };

  return (
    <>
      {/* Hero Section */}
      <AnimatedHero
        title="Our Products"
        subtitle="Premium biodegradable areca leaf plates, bowls, and trays for every occasion"
      />

      {/* Products Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Filter by Category</h2>
            <div className="flex flex-wrap gap-4">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-eco text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Products Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  variants={itemVariants}
                  className="rounded-2xl overflow-hidden bg-white shadow-lg hover-lift"
                >
                  {/* Image */}
                  <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-eco group">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2 bg-white text-green-600 font-semibold rounded-lg"
                      >
                        Quick View
                      </motion.button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-2xl font-bold text-green-600 mb-3">
                      {product.price}
                    </p>
                    <p className="text-gray-600 text-sm mb-4">{product.description}</p>

                    {/* Specifications */}
                    <div className="space-y-2 mb-6">
                      {product.specs.map((spec, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-700">
                          <span className="text-green-600 mr-2">✓</span>
                          {spec}
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-2 px-4 bg-gradient-eco text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                      >
                        Enquire Now
                      </motion.button>
                      <motion.a
                        href={`https://wa.me/919959196419?text=I'm%20interested%20in%20${product.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="py-2 px-4 bg-green-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                      >
                        WhatsApp
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-600 text-lg">No products found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Bulk Orders Section */}
      <section className="py-20 md:py-32 bg-gradient-eco text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Bulk Orders Welcome!
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Looking for large quantities? We offer special wholesale rates and flexible delivery options for bulk orders.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-green-600 font-bold rounded-lg hover:shadow-xl transition-all duration-300"
              >
                Request Quote
              </motion.a>
              <motion.a
                href="https://wa.me/919959196419?text=I%20would%20like%20to%20place%20a%20bulk%20order%20for%20your%20products"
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

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: 'Are your products truly biodegradable?',
                a: 'Yes, 100%! All our areca leaf products are completely natural and biodegradable, decomposing safely in 30-60 days.',
              },
              {
                q: 'Can these plates hold hot foods?',
                a: 'Absolutely! Our plates can withstand temperatures up to 80-90°C and are perfect for hot curries, soups, and beverages.',
              },
              {
                q: 'What is the minimum order quantity?',
                a: 'We accept orders starting from as low as 100 pieces. Bulk orders qualify for special wholesale pricing.',
              },
              {
                q: 'Do you offer customization?',
                a: 'We provide standard sizes for regular products. For custom sizes and bulk corporate orders, please contact us directly.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-light rounded-2xl p-6 md:p-8"
              >
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
                  {faq.q}
                </h3>
                <p className="text-gray-700">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

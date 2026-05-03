'use client';

import { motion } from 'framer-motion';
import AnimatedHero from '@/components/AnimatedHero';
import AnimatedCard from '@/components/AnimatedCard';

export default function About() {
  const owners = [
    {
      name: 'Ch. Renuka Reddy',
      phone: '+919959196419',
      role: 'Founder & Partner',
      description: 'Visionary leader with deep passion for sustainable business practices',
      image: 'https://via.placeholder.com/300x300/2d5016/ffffff?text=Renuka+Reddy',
    },
    {
      name: 'KPK Prasad',
      phone: '+918247375165',
      role: 'Co-Founder & Partner',
      description: 'Manufacturing expert with 20+ years of industry experience',
      image: 'https://via.placeholder.com/300x300/2d5016/ffffff?text=KPK+Prasad',
    },
  ];

  const milestones = [
    { year: '2000', title: 'Founded', description: 'Sri Renuka Enterprises established' },
    { year: '2008', title: 'Expansion', description: 'Scaled production and entered retail market' },
    { year: '2015', title: 'Eco-Focus', description: 'Shifted to 100% biodegradable products' },
    { year: '2024', title: 'Regional Leader', description: 'Become the trusted eco-friendly supplier' },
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
      <AnimatedHero title="About Sri Renuka Enterprises" subtitle="Leading the way in sustainable biodegradable packaging solutions" />

      {/* Company Story */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src="https://via.placeholder.com/500x400/2d5016/ffffff?text=Our+Facility"
                alt="Our Facility"
                className="w-full h-auto"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Founded in 2000, Sri Renuka Enterprises began with a simple vision: to provide quality areca leaf products to the community. Over the past two decades, we've grown from a small operation to a regional leader in eco-friendly disposable tableware.
              </p>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Our commitment to sustainability and quality has made us the preferred choice for restaurants, caterers, event organizers, and eco-conscious businesses across Hyderabad and beyond.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Today, we continue to innovate and expand our product range, always keeping sustainability and customer satisfaction at the forefront of everything we do.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-32 bg-gradient-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Mission */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🎯 Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide premium-quality, 100% biodegradable areca leaf products that help businesses reduce their environmental footprint while maintaining the highest standards of hygiene and quality.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">👁️ Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To become the most trusted and preferred supplier of eco-friendly disposable products across India, contributing significantly to environmental conservation and sustainable living.
              </p>
            </motion.div>

            {/* Values */}
            <motion.div variants={itemVariants} className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">💚 Our Values</h3>
              <p className="text-gray-700 leading-relaxed">
                Sustainability, Quality, Integrity, Customer Focus, and Innovation drive everything we do. We believe in creating value for our customers while respecting our planet.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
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
              Our Journey
            </h2>
            <p className="text-lg text-gray-600">Milestones that shaped our success</p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-eco"></div>

            {/* Timeline items */}
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex gap-8 items-center ${
                    index % 2 === 0 ? 'flex-col-reverse md:flex-row' : 'flex-col-reverse md:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1">
                    <div className={`bg-white p-6 rounded-2xl shadow-lg ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-eco text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Owners */}
      <section className="py-20 md:py-32 bg-gradient-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Meet Our Founders
            </h2>
            <p className="text-lg text-gray-600">The visionaries behind Sri Renuka Enterprises</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {owners.map((owner, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover-lift"
              >
                <div className="relative h-64 md:h-72 overflow-hidden bg-gradient-eco">
                  <img
                    src={owner.image}
                    alt={owner.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {owner.name}
                  </h3>
                  <p className="text-green-600 font-semibold mb-3">{owner.role}</p>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {owner.description}
                  </p>
                  <div className="flex gap-4">
                    <a
                      href={`tel:${owner.phone}`}
                      className="flex-1 py-2 px-4 bg-gradient-eco text-white rounded-lg text-center font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      Call Now
                    </a>
                    <a
                      href={`https://wa.me/${owner.phone.replace(/\D/g, '')}?text=Hello%20${owner.name},%20I%20would%20like%20to%20discuss%20your%20products.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-4 bg-green-500 text-white rounded-lg text-center font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Location */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-light rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">📍 Visit Us</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                <strong>Sri Renuka Enterprises</strong>
                <br />
                H.NO: 9-1/230/1
                <br />
                Near Rampally X Road
                <br />
                Dommaiguda, Hyderabad
                <br />
                Telangana, India - 500049
              </p>
              <div className="mt-6 h-64 bg-gray-200 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8547382843447!2d78.45234!3d17.39156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91c3d3d3d3d3%3A0x3d3d3d3d3d3d3d3d!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 } as React.CSSProperties}
                  allowFullScreen={true}
                  loading="lazy"
                ></iframe>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-gradient-light rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">📞 Contact Info</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-gray-900 mb-2">Ch. Renuka Reddy</p>
                    <a
                      href="tel:+919959196419"
                      className="text-green-600 hover:text-green-700 font-semibold text-lg"
                    >
                      +91 99591 96419
                    </a>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-2">KPK Prasad</p>
                    <a
                      href="tel:+918247375165"
                      className="text-green-600 hover:text-green-700 font-semibold text-lg"
                    >
                      +91 82473 75165
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-light rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">✨ Services</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span> Wholesale Supplies
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span> Retail Sales
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span> Bulk Orders
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span> Custom Packaging
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span> Competitive Pricing
                  </li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

'use client';

import { motion } from 'framer-motion';
import AnimatedHero from '@/components/AnimatedHero';
import AnimatedForm from '@/components/AnimatedForm';

export default function Contact() {
  const contactInfo = [
    {
      icon: '📍',
      title: 'Address',
      content: 'H.NO: 9-1/230/1, Near Rampally X Road, Dommaiguda, Hyderabad, Telangana, India',
    },
    {
      icon: '📞',
      title: 'Phone',
      content: (
        <div>
          <p>Ch. Renuka Reddy: <a href="tel:+919959196419" className="text-green-600 hover:text-green-700 font-semibold">+91 99591 96419</a></p>
          <p>KPK Prasad: <a href="tel:+918247375165" className="text-green-600 hover:text-green-700 font-semibold">+91 82473 75165</a></p>
        </div>
      ),
    },
    {
      icon: '✉️',
      title: 'Email',
      content: (
        <a href="mailto:info@srirenuka.com" className="text-green-600 hover:text-green-700 font-semibold">
          info@srirenuka.com
        </a>
      ),
    },
    {
      icon: '🕒',
      title: 'Business Hours',
      content: 'Monday - Saturday: 9:00 AM - 6:00 PM | Sunday: By Appointment',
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
        title="Get In Touch"
        subtitle="Have questions? We'd love to hear from you. Contact us today!"
      />

      {/* Contact Information */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gradient-light rounded-2xl p-6 text-center hover-lift"
              >
                <div className="text-5xl mb-4">{info.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
                <div className="text-gray-700 text-sm leading-relaxed">{info.content}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="rounded-2xl overflow-hidden shadow-lg h-96"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8547382843447!2d78.45234!3d17.39156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91c3d3d3d3d3%3A0x3d3d3d3d3d3d3d3d!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 } as React.CSSProperties}
              allowFullScreen={true}
              loading="lazy"
              title="Sri Renuka Enterprises Location"
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Send us a Message
            </h2>
            <p className="text-lg text-gray-600">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>
          </motion.div>

          <AnimatedForm />
        </div>
      </section>

      {/* Quick Contact Buttons */}
      <section className="py-20 md:py-32 bg-gradient-eco text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-12">
              Quick Contact Options
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Call Button */}
              <motion.a
                href="tel:+919959196419"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-8 bg-white/10 rounded-2xl hover:bg-white/20 transition-all duration-300 backdrop-blur-md border border-white/20"
              >
                <div className="text-5xl mb-4">📞</div>
                <h3 className="text-2xl font-bold mb-2">Call Now</h3>
                <p className="text-green-100 mb-4">Speak with our team directly</p>
                <p className="font-semibold">+91 9959196419</p>
              </motion.a>

              {/* WhatsApp Button */}
              <motion.a
                href="https://wa.me/919959196419?text=Hello%20Sri%20Renuka%20Enterprises,%20I%20would%20like%20to%20discuss%20about%20your%20products."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-8 bg-white/10 rounded-2xl hover:bg-white/20 transition-all duration-300 backdrop-blur-md border border-white/20"
              >
                <div className="text-5xl mb-4">💬</div>
                <h3 className="text-2xl font-bold mb-2">WhatsApp</h3>
                <p className="text-green-100 mb-4">Chat with us on WhatsApp</p>
                <p className="font-semibold">Quick Response</p>
              </motion.a>

              {/* Email Button */}
              <motion.a
                href="mailto:info@srirenuka.com"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-8 bg-white/10 rounded-2xl hover:bg-white/20 transition-all duration-300 backdrop-blur-md border border-white/20"
              >
                <div className="text-5xl mb-4">✉️</div>
                <h3 className="text-2xl font-bold mb-2">Email</h3>
                <p className="text-green-100 mb-4">Send us an email</p>
                <p className="font-semibold">info@srirenuka.com</p>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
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
              Have More Questions?
            </h2>
            <p className="text-lg text-gray-600">Check out our FAQ section or contact us directly</p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: 'What is your delivery timeline?',
                a: 'For local Hyderabad orders, delivery is typically 2-3 business days. Outstation orders may take 5-7 business days depending on location.',
              },
              {
                q: 'Do you offer payment plans for large orders?',
                a: 'Yes, for bulk orders, we offer flexible payment terms including advance deposit, partial payment at delivery, and credit terms for established businesses.',
              },
              {
                q: 'Can I visit your factory?',
                a: 'Absolutely! We welcome business visits to our manufacturing facility in Hyderabad. Please call or WhatsApp to schedule an appointment.',
              },
              {
                q: 'What packaging options do you provide?',
                a: 'Our products come in cartons and bags. For bulk orders, we can arrange custom packaging as per your requirements.',
              },
              {
                q: 'Are samples available?',
                a: 'Yes, we provide samples at a nominal cost or free for bulk order consultations. Contact us to request samples.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-light rounded-2xl p-6 md:p-8 hover-lift"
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

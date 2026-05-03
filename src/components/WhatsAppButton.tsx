'use client';

import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.a
        href="https://wa.me/919959196419?text=Hello%20Sri%20Renuka%20Enterprises,%20I'm%20interested%20in%20your%20biodegradable%20areca%20leaf%20plates."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-green-500 hover:bg-green-600 rounded-full shadow-lg text-white text-2xl md:text-3xl transition-all duration-300"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2, delay: 1 }}
      >
        <svg
          className="w-8 h-8 md:w-10 md:h-10"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-9.746 9.861 9.864 9.864 0 001.441 4.876L2.929 22.1l5.287-1.387a9.862 9.862 0 004.728 1.2h.009c5.468 0 9.922-4.453 9.924-9.922 0-2.646-.955-5.13-2.695-7.055A9.823 9.823 0 0011.514 2.468m8.076 18.718h-.27c-.601 0-5.592-1.062-6.571-4.583-.277-.975-.815-1.534-1.514-1.534-.219 0-.436.035-.649.108-1.579.417-2.664 1.645-2.664 3.255 0 1.933 1.568 3.637 3.686 3.637.779 0 1.51-.199 2.129-.574 1.579-.834 2.641-2.457 2.641-4.242 0-.81-.227-1.565-.601-2.22-1.062-1.939-3.331-3.273-5.704-3.273-3.385 0-6.148 2.762-6.148 6.148 0 3.385 2.764 6.149 6.149 6.149 3.384 0 6.147-2.764 6.147-6.149 0-.341-.028-.677-.083-1.008" />
        </svg>
      </motion.a>

      {/* Pulse effect background */}
      <motion.div
        className="absolute inset-0 rounded-full bg-green-500 opacity-25"
        animate={{ scale: [1, 1.5] }}
        transition={{ repeat: Infinity, duration: 2, delay: 1.2 }}
      />
    </motion.div>
  );
};

export default WhatsAppButton;

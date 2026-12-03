
import { motion } from 'framer-motion';
import { FiMail, FiPhone } from 'react-icons/fi';
import { FaWhatsapp, FaTelegram } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 ">
      <div className="w-12/13 mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
            <motion.h1 
   initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
     transition={{ duration: 0.8 }}
    viewport={{ once: true }}className='text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#b227c2] to-[#ea46ed]'>Get In Touch</motion.h1>
          <div className="w-25 h-1 bg-gradient-to-r from-[#c037f2] to-[#cf2a8d] mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Have a project in mind or want to connect? Reach out through any of these channels
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-[#14011b] backdrop-blur-sm p-6 rounded-xl border border-[#780d73] hover:border-[#f20fdf] hover:shadow-md hover:shadow-[#530f6c] transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-[#3b0151] to-[#31084e] text-[#e81c34]">
                <FiMail className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-white">Email</h3>
            </div>
            <a 
              href="mailto:sharminakter0sr@gmail.com" 
              className="text-gray-300 hover:text-[#c413bb] transition-colors break-all"
            >
          sharminakter0sr@gmail.com
            </a>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-[#14011b] backdrop-blur-sm p-6 rounded-xl border border-[#780d73] hover:border-[#f20fdf] hover:shadow-md hover:shadow-[#530f6c] transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-600/20 text-purple-400">
                <FiPhone className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-white">Phone</h3>
            </div>
            <a 
              href="tel:+1234567890" 
              className="text-gray-300 hover:text-[#c413bb] transition-colors"
            >
              +8801315770806
            </a>
          </motion.div>

          {/* WhatsApp Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-[#14011b] backdrop-blur-sm p-6 rounded-xl border border-[#780d73] hover:border-[#f20fdf] hover:shadow-md hover:shadow-[#530f6c] transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-600/20 text-green-400">
                <FaWhatsapp className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-white">WhatsApp</h3>
            </div>
            <a 
              href="https://wa.me/01315770806" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#c413bb] transition-colors"
            >
             +8801315770806
            </a>
          </motion.div>
        </div>

        {/* Additional Contact Options */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Other Ways to Connect</h3>
          <div className="flex justify-center gap-4">
            <motion.a
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="https://t.me/sharminakter0s"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-700 hover:bg-cyan-500/20 text-gray-300 hover:text-[#8a0ab8] transition-all"
              aria-label="Telegram"
            >
              <FaTelegram className="text-2xl" />
            </motion.a>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
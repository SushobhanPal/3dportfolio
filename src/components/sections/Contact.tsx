'use client';

import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { contactInfo } from '@/lib/data';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted');
  };

  return (
    <section 
      id="contact"
      className="py-20 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 neon-text">
              Let's Connect
            </h2>
            
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              Ready to build something amazing? Whether you have a project in mind, 
              want to collaborate, or just want to say hello, I'd love to hear from you.
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-6">
              <motion.div 
                className="glass-card rounded-xl p-6 border border-white/20"
                variants={itemVariants}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                  <span className="w-3 h-3 bg-neon-blue rounded-full mr-3" />
                  Email
                </h3>
                <a 
                  href={`mailto:${contactInfo.email}`}
                  className="text-neon-blue font-mono hover:underline transition-colors"
                >
                  {contactInfo.email}
                </a>
              </motion.div>

              <motion.div 
                className="glass-card rounded-xl p-6 border border-white/20"
                variants={itemVariants}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                  <span className="w-3 h-3 bg-neon-purple rounded-full mr-3" />
                  LinkedIn
                </h3>
                <a 
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-purple font-mono hover:underline transition-colors break-words"
                >
                  {contactInfo.linkedin}
                </a>
              </motion.div>

              <motion.div 
                className="glass-card rounded-xl p-6 border border-white/20"
                variants={itemVariants}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                  <span className="w-3 h-3 bg-neon-cyan rounded-full mr-3" />
                  Location
                </h3>
                <p className="text-gray-300 font-mono">{contactInfo.location}</p>
              </motion.div>
            </div>

            {/* Social Links */}
            <motion.div 
              className="mt-8 flex space-x-4"
              variants={itemVariants}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button variant="neon" size="md">
                View Resume
              </Button>
              <Button variant="secondary" size="md">
                Download CV
              </Button>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <motion.div 
              className="glass-card rounded-2xl p-8 border border-white/30 shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-white mb-6">Send me a message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Name"
                    name="name"
                    placeholder="Your name"
                    required
                    variant="neon"
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    required
                    variant="neon"
                  />
                </div>
                
                <Input
                  label="Subject"
                  name="subject"
                  placeholder="What's this about?"
                  required
                  variant="neon"
                />
                
                <div>
                  <label className="block text-sm font-mono text-gray-400 mb-2">Message</label>
                  <textarea
                    name="message"
                    rows={6}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 bg-transparent border-2 border-white/30 text-white placeholder-gray-400 font-mono rounded-lg focus:outline-none focus:border-neon-blue focus:shadow-neon-blue transition-all-custom resize-none"
                    required
                  />
                </div>

                <div className="flex justify-end">
                  <Button 
                    type="submit" 
                    variant="neon" 
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Send Message
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div 
          className="absolute -top-10 -right-10 w-40 h-40 border-2 border-neon-blue/20 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        <motion.div 
          className="absolute -bottom-10 -left-10 w-32 h-32 border-2 border-neon-purple/20 rounded-full"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>
    </section>
  );
};

export default Contact;
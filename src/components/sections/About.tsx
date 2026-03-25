'use client';

import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalInfo, experiences } from '@/lib/data';

const About = () => {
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

  return (
    <section 
      id="about"
      className="py-20 bg-gradient-to-b from-transparent to-black/50 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Left Column - 3D Floating Card */}
          <motion.div 
            className="relative"
            variants={itemVariants}
          >
            <div className="relative">
              {/* Floating Card */}
              <motion.div
                className="glass-card rounded-2xl p-8 backdrop-blur-xl border border-white/30 shadow-2xl"
                initial={{ opacity: 0, scale: 0.8, rotateY: 45, rotateX: -10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }}
                transition={{ 
                  duration: 1.5, 
                  ease: 'easeOut',
                  delay: 0.2 
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1000px',
                }}
              >
                {/* Card Content */}
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold text-white mb-6 neon-text">
                    About Me
                  </h2>
                  
                  <div className="space-y-4 text-gray-300 leading-relaxed">
                    <p>
                      I'm a passionate AI & ML engineering student with a strong foundation in deep learning, 
                      computer vision, and natural language processing. My journey in technology has been 
                      driven by curiosity and a desire to solve real-world problems using cutting-edge AI solutions.
                    </p>
                    
                    <p>
                      With hands-on experience in developing AI-powered applications and participating in 
                      prestigious hackathons, I've developed a keen eye for innovation and a commitment 
                      to excellence in every project I undertake.
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-neon-blue">9.56</div>
                      <div className="text-sm text-gray-400">CGPA</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-neon-purple">4</div>
                      <div className="text-sm text-gray-400">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-neon-cyan">3</div>
                      <div className="text-sm text-gray-400">Hackathons</div>
                    </div>
                  </div>
                </div>

                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-neon-blue rounded-full opacity-30"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -10, 0],
                        opacity: [0.3, 0.8, 0.3],
                      }}
                      transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Floating background elements */}
              <div className="absolute -top-4 -right-4 w-32 h-32 border-2 border-neon-blue/30 rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-neon-purple/30 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </motion.div>

          {/* Right Column - Experience & Info */}
          <motion.div variants={itemVariants}>
            <div className="space-y-8">
              {/* Personal Info */}
              <div className="glass-card rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-semibold text-white mb-4">Personal Info</h3>
                <div className="grid grid-cols-2 gap-4 text-gray-300">
                  <div>
                    <span className="text-gray-500">Email:</span>
                    <div className="font-mono text-neon-blue">{personalInfo.email}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">LinkedIn:</span>
                    <div className="font-mono text-neon-purple">{personalInfo.linkedin}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">CGPA:</span>
                    <div className="font-semibold text-white">{personalInfo.cgpa}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Location:</span>
                    <div className="font-semibold text-white">Odisha, India</div>
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div className="glass-card rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-semibold text-white mb-6">Leadership & Experience</h3>
                <div className="space-y-6">
                  {experiences.map((exp, index) => (
                    <motion.div
                      key={exp.id}
                      className="relative pl-8 border-l-2 border-neon-blue/30"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <div className="absolute -left-3 top-1 w-6 h-6 bg-neon-blue rounded-full border-2 border-white" />
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-white">{exp.title}</h4>
                        <span className="text-sm text-gray-400 font-mono">{exp.period}</span>
                      </div>
                      <p className="text-gray-300 text-sm mb-2">{exp.organization}</p>
                      <p className="text-gray-400 text-sm">{exp.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Skills Preview */}
              <motion.div 
                className="glass-card rounded-xl p-6 border border-white/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <h3 className="text-xl font-semibold text-white mb-4">Core Skills</h3>
                <div className="grid grid-cols-2 gap-3">
                  {['Python', 'TensorFlow', 'React', 'Node.js'].map((skill, index) => (
                    <div key={index} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                      <span className="text-white font-mono text-sm">{skill}</span>
                      <div className="w-16 bg-white/20 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                          style={{ width: `${80 + index * 5}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] opacity-50" />
    </section>
  );
};

export default About;
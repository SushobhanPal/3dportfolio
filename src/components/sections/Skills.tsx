'use client';

import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '@/lib/data';
import SkillSphere from '@/components/three/SkillSphere';
import CanvasWrapper from '@/components/three/CanvasWrapper';

const Skills = () => {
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

  // Group skills by category
  const skillCategories = {
    'Programming': skills.filter(s => s.category === 'Programming'),
    'AI/ML': skills.filter(s => s.category === 'AI/ML'),
    'Data Science': skills.filter(s => s.category === 'Data Science'),
    'Tools': skills.filter(s => s.category === 'Tools'),
    'Soft Skills': skills.filter(s => s.category === 'Soft Skills'),
  };

  return (
    <section 
      id="skills"
      className="py-20 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 neon-text"
            variants={itemVariants}
          >
            Skills & Expertise
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            A comprehensive overview of my technical skills and expertise across various domains of AI, ML, and software development.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 3D Skill Sphere */}
          <motion.div 
            className="relative h-96 lg:h-[500px] flex items-center justify-center"
            variants={itemVariants}
          >
            <CanvasWrapper 
              camera={{ position: [0, 0, 8], fov: 75 }}
              className="w-full h-full"
              performanceMode={false}
            >
              <SkillSphere 
                skills={skills.map(s => ({ name: s.name, color: s.color }))}
                radius={3.5}
                speed={0.3}
              />
            </CanvasWrapper>

            {/* Floating UI Elements */}
            <div className="absolute top-4 left-4 text-neon-blue font-mono text-sm opacity-75">
              AI/ML Sphere v2.1
            </div>
            <div className="absolute bottom-4 right-4 text-neon-purple font-mono text-sm opacity-75">
              Interactive 3D Visualization
            </div>
          </motion.div>

          {/* Skill Categories */}
          <motion.div 
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {Object.entries(skillCategories).map(([category, categorySkills], index) => (
              <motion.div
                key={category}
                className="glass-card rounded-xl p-6 border border-white/20"
                variants={itemVariants}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                  <div className="w-3 h-3 bg-neon-blue rounded-full mr-3" />
                  {category}
                </h3>
                
                <div className="space-y-4">
                  {categorySkills.map((skill, skillIndex) => (
                    <div key={skill.id} className="group">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-mono text-sm">{skill.name}</span>
                        <span className="text-gray-400 text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: inView ? `${skill.level}%` : 0 }}
                          transition={{ 
                            duration: 1, 
                            delay: 0.3 + index * 0.1 + skillIndex * 0.05,
                            ease: 'easeOut' 
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          className="absolute -top-10 -right-10 w-64 h-64 border-2 border-neon-blue/20 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        <motion.div 
          className="absolute -bottom-10 -left-10 w-48 h-48 border-2 border-neon-purple/20 rounded-full"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>
    </section>
  );
};

export default Skills;
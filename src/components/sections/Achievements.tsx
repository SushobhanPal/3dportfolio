'use client';

import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { achievements } from '@/lib/data';

const Achievements = () => {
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const achievementCategories = {
    'Hackathon': achievements.filter(a => a.type === 'Hackathon'),
    'Competition': achievements.filter(a => a.type === 'Competition'),
    'Leadership': achievements.filter(a => a.type === 'Leadership'),
    'Academic': achievements.filter(a => a.type === 'Academic'),
  };

  return (
    <section 
      id="achievements"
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
            Achievements & Recognition
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Celebrating milestones and accomplishments that showcase dedication, innovation, and excellence in technology and leadership.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Timeline */}
          <motion.div 
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <h3 className="text-2xl font-bold text-white mb-8">Timeline</h3>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-blue to-neon-purple opacity-50" />
              
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  className="relative pl-20 mb-8 group"
                  variants={itemVariants}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-neon-blue rounded-full border-4 border-white shadow-lg group-hover:scale-150 transition-transform duration-300" />
                  
                  {/* Content */}
                  <div className="glass-card rounded-xl p-6 border border-white/20 group-hover:border-white/40 transition-all-custom">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-white mb-2">
                          {achievement.title}
                        </h4>
                        <p className="text-gray-300 mb-2">{achievement.description}</p>
                        <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300 font-mono border border-white/20">
                          {achievement.type}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-neon-blue font-mono text-lg font-bold">{achievement.date}</div>
                      </div>
                    </div>
                    
                    {/* Floating Trophy Icon */}
                    <div className="absolute -top-2 -right-2 text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      🏆
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievement Stats */}
          <motion.div 
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <h3 className="text-2xl font-bold text-white mb-8">By Category</h3>
            
            <div className="space-y-6">
              {Object.entries(achievementCategories).map(([category, categoryAchievements], index) => (
                <motion.div
                  key={category}
                  className="glass-card rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all-custom group"
                  variants={itemVariants}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-semibold text-white group-hover:text-neon-purple transition-colors">
                      {category}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">🏆</span>
                      <span className="px-3 py-1 bg-neon-purple/20 text-neon-purple rounded-full text-sm font-mono">
                        {categoryAchievements.length}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {categoryAchievements.map((achievement, achievementIndex) => (
                      <div key={achievement.id} className="flex justify-between items-center py-2 border-b border-white/10 last:border-b-0">
                        <span className="text-gray-300">{achievement.title}</span>
                        <span className="text-sm text-gray-400 font-mono">{achievement.date}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary Stats */}
            <motion.div 
              className="glass-card rounded-xl p-6 border border-white/20"
              variants={itemVariants}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Summary</h4>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-neon-blue">{achievements.length}</div>
                  <div className="text-sm text-gray-400">Total Awards</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-neon-purple">3</div>
                  <div className="text-sm text-gray-400">Hackathons</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          className="absolute top-10 right-10 w-32 h-32 border-2 border-neon-gold/30 rounded-full"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        <motion.div 
          className="absolute bottom-10 left-10 w-24 h-24 border-2 border-neon-silver/30 rounded-full"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.4, 0.9, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
        />
      </div>
    </section>
  );
};

export default Achievements;
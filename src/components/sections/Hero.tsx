'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { motion, useAnimation, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalInfo } from '@/lib/data';
import Button from '@/components/ui/Button';
import NeuralNetwork from '@/components/three/NeuralNetwork';

const Hero = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const glitchTextVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: 'easeOut',
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: -1 }}
      >
        <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={0.8} />
          
          <NeuralNetwork count={80} radius={4} speed={0.8} color="#00f0ff" />
          
          <Environment preset="city" />
          
          {/* Cyberpunk lighting */}
          <group>
            <pointLight position={[-8, 8, -8]} color="#00f0ff" intensity={0.8} />
            <pointLight position={[8, -8, 8]} color="#a020f0" intensity={0.5} />
          </group>
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={glitchTextVariants}
          className="max-w-4xl mx-auto"
        >
          {/* Name with Enhanced Typewriter Effect */}
          <motion.h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 neon-text-pastel"
            variants={glitchTextVariants}
          >
            <TypewriterText 
              text={personalInfo.name}
              speed={120}
              backspaceSpeed={60}
              pauseDuration={1500}
              glitchEffect={true}
            />
          </motion.h1>

          {/* Dynamic Skills Typewriter */}
          <motion.p 
            className="text-xl sm:text-2xl lg:text-3xl text-pastel-blue mb-8 font-mono"
            variants={letterVariants}
          >
            <DynamicSkillsTypewriter />
          </motion.p>

          {/* Description */}
          <motion.p 
            className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
            variants={letterVariants}
          >
            {personalInfo.about}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={letterVariants}
          >
            <Button 
              variant="neon"
              size="lg"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
            <Button 
              variant="secondary"
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <div className="w-6 h-10 border-2 border-neon-blue rounded-full flex justify-center">
            <div className="w-1 h-3 bg-neon-blue rounded-full mt-2 animate-bounce" />
          </div>
        </motion.div>
      </div>

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Blue particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`blue-${i}`}
            className="absolute w-1 h-1 bg-neon-blue rounded-full opacity-40 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 4}s`,
            }}
          />
        ))}
        
        {/* Purple particles */}
        {[...Array(10)].map((_, i) => (
          <div
            key={`purple-${i}`}
            className="absolute w-2 h-2 bg-neon-purple rounded-full opacity-30 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
            }}
          />
        ))}
        
        {/* Grid lines */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent opacity-50 animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/20 to-transparent opacity-50 animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating code elements */}
        <div className="absolute top-10 left-10 text-neon-blue/30 font-mono text-sm animate-float">
          <div className="opacity-50">const AI = true;</div>
          <div className="opacity-30 mt-2">import &#123; ML &#125; from 'future';</div>
        </div>
        
        <div className="absolute bottom-10 right-10 text-neon-purple/30 font-mono text-sm animate-float" style={{ animationDelay: '2s' }}>
          <div className="opacity-50">def success():</div>
          <div className="opacity-30 mt-2">    return innovation</div>
        </div>
      </div>
    </section>
  );
};

// Typewriter Text Component
const TypewriterText = ({ 
  text, 
  speed = 100, 
  backspaceSpeed = 50, 
  pauseDuration = 1000,
  glitchEffect = false
}: { 
  text: string; 
  speed?: number; 
  backspaceSpeed?: number; 
  pauseDuration?: number; 
  glitchEffect?: boolean;
}) => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(speed);

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % text.length;
      const fullText = text;

      setDisplayText(prev => 
        isDeleting 
          ? fullText.substring(0, prev.length - 1)
          : fullText.substring(0, prev.length + 1)
      );

      setTypingSpeed(isDeleting ? backspaceSpeed : speed);

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setLoopNum(prev => prev + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, text, speed, backspaceSpeed, pauseDuration]);

  return (
    <span className="inline-block glitch-text" style={{ textShadow: '0 0 10px #00f0ff, 0 0 20px #00f0ff' }}>
      {displayText}
      <span className="cursor">|</span>
    </span>
  );
};

// Dynamic Skills Typewriter Component
const DynamicSkillsTypewriter = () => {
  const skills = ['AI & ML Engineer', 'Deep Learning Specialist', 'Python Developer', 'Data Scientist', 'TensorFlow Expert'];
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentSkill = skills[currentSkillIndex];
    const handleType = () => {
      setDisplayText(prev => 
        isDeleting 
          ? currentSkill.substring(0, prev.length - 1)
          : currentSkill.substring(0, prev.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 100);

      if (!isDeleting && displayText === currentSkill) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentSkillIndex(prev => (prev + 1) % skills.length);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentSkillIndex, typingSpeed, skills]);

  return (
    <span className="inline-block neon-text-pastel" style={{ textShadow: '0 0 15px rgba(165, 180, 252, 0.4), 0 0 30px rgba(165, 180, 252, 0.2)' }}>
      {displayText}
      <span className="cursor">|</span>
    </span>
  );
};

export default Hero;

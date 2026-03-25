'use client';

import { useEffect, useRef, useState } from 'react';

interface CursorTrailProps {
  enabled?: boolean;
}

export default function CursorTrail({ enabled = true }: CursorTrailProps) {
  const trailRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile devices
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!enabled || isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Check if cursor is over interactive elements
      const target = e.target as HTMLElement;
      const isInteractiveElement = target.closest('button, a, input, textarea, [role="button"], [data-interactive]');
      
      if (isInteractiveElement) {
        setIsActive(true);
        setIsInteractive(true);
      } else {
        setIsActive(false);
        setIsInteractive(false);
      }
    };

    const handleMouseLeave = () => {
      setIsActive(false);
      setIsInteractive(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, isMobile]);

  // Touch handling for mobile
  useEffect(() => {
    if (!enabled || !isMobile) return;

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        setPosition({ x: touch.clientX, y: touch.clientY });
        
        // Check if touch is over interactive elements
        const target = document.elementFromPoint(touch.clientX, touch.clientY);
        const isInteractiveElement = target?.closest('button, a, input, textarea, [role="button"], [data-interactive]');
        
        if (isInteractiveElement) {
          setIsActive(true);
          setIsInteractive(true);
        } else {
          setIsActive(false);
          setIsInteractive(false);
        }
      }
    };

    const handleTouchEnd = () => {
      setIsActive(false);
      setIsInteractive(false);
    };

    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [enabled, isMobile]);

  useEffect(() => {
    if (!trailRef.current) return;

    const trail = trailRef.current;
    
    // Smooth animation using requestAnimationFrame
    let animationId: number;
    let currentX = position.x;
    let currentY = position.y;

    const animate = () => {
      // Smooth interpolation with different speeds for mobile vs desktop
      const speed = isMobile ? 0.15 : 0.1;
      currentX += (position.x - currentX) * speed;
      currentY += (position.y - currentY) * speed;

      trail.style.transform = `translate(${currentX}px, ${currentY}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [position, isMobile]);

  if (!enabled || isMobile) return null;

  return (
    <div
      ref={trailRef}
      className={`cursor-trail ${isActive ? 'active' : ''}`}
      style={{
        opacity: isInteractive ? 0.8 : 0.3,
        mixBlendMode: isInteractive ? 'screen' : 'normal',
      }}
    />
  );
}

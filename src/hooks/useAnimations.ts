import { useEffect, useRef, useState } from 'react';
import { useInView, useAnimation, Variants } from 'framer-motion';

// Hook for scroll-triggered animations with intersection observer
export function useScrollAnimation(threshold = 0.1, triggerOnce = true) {
  const ref = useRef(null);
  const prefersReducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isInView = useInView(ref, {
    amount: threshold,
    once: triggerOnce,
  });

  return { ref, isInView: prefersReducedMotion ? true : isInView };
}

// Hook for scroll-triggered animations with controls and variants
export function useScrollAnimationWithControls() {
  const ref = useRef(null);
  const controls = useAnimation();

  const prefersReducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isInView = useInView(ref, {
    amount: 0.1,
    once: true,
  });

  useEffect(() => {
    if (isInView && !prefersReducedMotion) {
      controls.start('visible');
    } else if (prefersReducedMotion) {
      controls.set('visible');
    }
  }, [controls, isInView, prefersReducedMotion]);

  const variants: Variants = {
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

  const staggerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        staggerChildren: 0.1,
      },
    },
  };

  return {
    ref,
    controls,
    variants,
    staggerVariants,
    isInView,
  };
}

// Hook for micro-interactions with reduced motion support
export function useMicroInteraction() {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hoverProps = prefersReducedMotion ? {} : {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
  };

  const pressProps = prefersReducedMotion ? {} : {
    onMouseDown: () => setIsPressed(true),
    onMouseUp: () => setIsPressed(false),
    onMouseLeave: () => setIsPressed(false),
  };

  return {
    isHovered,
    isPressed,
    hoverProps,
    pressProps,
    prefersReducedMotion,
  };
}

// Hook for staggered animations
export function useStaggeredAnimation(itemCount: number, delay = 0.1) {
  const delays = Array.from({ length: itemCount }, (_, i) => i * delay);
  return delays;
}

// Hook for performance monitoring
export function useAnimationPerformance() {
  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const fpsRef = useRef(60);

  useEffect(() => {
    let animationId: number;

    const measureFPS = () => {
      const now = performance.now();
      frameCountRef.current++;

      if (now - lastTimeRef.current >= 1000) {
        fpsRef.current = Math.round((frameCountRef.current * 1000) / (now - lastTimeRef.current));
        frameCountRef.current = 0;
        lastTimeRef.current = now;
      }

      animationId = requestAnimationFrame(measureFPS);
    };

    animationId = requestAnimationFrame(measureFPS);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return { fps: fpsRef.current };
}

// Hook for loading states with animation
export function useLoadingAnimation(duration = 300) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const startLoading = () => {
    setIsLoading(true);
    setIsSuccess(false);
  };

  const stopLoading = (success = false) => {
    setIsLoading(false);
    if (success) {
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), duration);
    }
  };

  return {
    isLoading,
    isSuccess,
    startLoading,
    stopLoading,
  };
}

// Hook for touch-optimized interactions
export function useTouchInteraction() {
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const touchProps = {
    onTouchStart: (e: React.TouchEvent) => {
      const touch = e.touches[0];
      setTouchStart({ x: touch.clientX, y: touch.clientY });
    },
    onTouchMove: (e: React.TouchEvent) => {
      if (!touchStart) return;

      const touch = e.touches[0];
      const deltaX = Math.abs(touch.clientX - touchStart.x);
      const deltaY = Math.abs(touch.clientY - touchStart.y);

      if (deltaX > 10 || deltaY > 10) {
        setIsDragging(true);
      }
    },
    onTouchEnd: () => {
      setTouchStart(null);
      setIsDragging(false);
    },
  };

  return {
    isDragging,
    touchProps,
  };
}
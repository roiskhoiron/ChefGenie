// Animation performance monitoring utilities
import React from 'react';

export class AnimationPerformanceMonitor {
  private frameCount = 0;
  private lastTime = performance.now();
  private fps = 60;
  private animationId: number | null = null;
  private onFPSUpdate?: (fps: number) => void;

  startMonitoring(onFPSUpdate?: (fps: number) => void) {
    this.onFPSUpdate = onFPSUpdate;
    this.measureFPS();
  }

  stopMonitoring() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  private measureFPS = () => {
    const now = performance.now();
    this.frameCount++;

    if (now - this.lastTime >= 1000) {
      this.fps = Math.round((this.frameCount * 1000) / (now - this.lastTime));
      this.frameCount = 0;
      this.lastTime = now;

      if (this.onFPSUpdate) {
        this.onFPSUpdate(this.fps);
      }
    }

    this.animationId = requestAnimationFrame(this.measureFPS);
  };

  getCurrentFPS(): number {
    return this.fps;
  }

  isPerformingWell(): boolean {
    return this.fps >= 50; // Consider 50+ FPS as good performance
  }
}

// Utility for testing animation performance
export function testAnimationPerformance(
  animationFunction: () => void,
  duration = 5000
): Promise<{ averageFPS: number; minFPS: number; maxFPS: number }> {
  return new Promise((resolve) => {
    const monitor = new AnimationPerformanceMonitor();
    const fpsValues: number[] = [];

    monitor.startMonitoring((fps) => {
      fpsValues.push(fps);
    });

    // Run the animation
    animationFunction();

    setTimeout(() => {
      monitor.stopMonitoring();

      const averageFPS = fpsValues.reduce((sum, fps) => sum + fps, 0) / fpsValues.length;
      const minFPS = Math.min(...fpsValues);
      const maxFPS = Math.max(...fpsValues);

      resolve({ averageFPS, minFPS, maxFPS });
    }, duration);
  });
}

// Utility to check if device can handle complex animations
export function shouldUseComplexAnimations(): boolean {
  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }

  // Check device capabilities
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

  // Check for hardware acceleration
  const hasHardwareAcceleration = gl !== null;

  // Check for modern browser features
  const hasModernFeatures = 'requestAnimationFrame' in window &&
                           'IntersectionObserver' in window;

  return hasHardwareAcceleration && hasModernFeatures;
}

// Performance testing hook for React components
export function usePerformanceTest() {
  const [performanceData, setPerformanceData] = React.useState<{
    fps: number;
    isPerformingWell: boolean;
  } | null>(null);

  React.useEffect(() => {
    const monitor = new AnimationPerformanceMonitor();

    monitor.startMonitoring((fps) => {
      setPerformanceData({
        fps,
        isPerformingWell: monitor.isPerformingWell(),
      });
    });

    return () => monitor.stopMonitoring();
  }, []);

  return performanceData;
}
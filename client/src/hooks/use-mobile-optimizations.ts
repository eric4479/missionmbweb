import { useEffect, useState } from 'react';

interface MobileOptimizations {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  screenWidth: number;
  screenHeight: number;
  orientation: 'portrait' | 'landscape';
  touchEnabled: boolean;
  connectionSpeed: 'slow' | 'fast' | 'unknown';
}

export const useMobileOptimizations = (): MobileOptimizations => {
  const [state, setState] = useState<MobileOptimizations>({
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    screenWidth: 1920,
    screenHeight: 1080,
    orientation: 'landscape',
    touchEnabled: false,
    connectionSpeed: 'unknown'
  });

  useEffect(() => {
    const updateState = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setState({
        isMobile: width <= 768,
        isTablet: width > 768 && width <= 1024,
        isDesktop: width > 1024,
        screenWidth: width,
        screenHeight: height,
        orientation: width > height ? 'landscape' : 'portrait',
        touchEnabled: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
        connectionSpeed: getConnectionSpeed()
      });
    };

    const getConnectionSpeed = (): 'slow' | 'fast' | 'unknown' => {
      const connection = (navigator as any).connection || 
                        (navigator as any).mozConnection || 
                        (navigator as any).webkitConnection;
      
      if (!connection) return 'unknown';
      
      // Determine speed based on effective type or downlink
      if (connection.effectiveType) {
        return ['slow-2g', '2g', '3g'].includes(connection.effectiveType) ? 'slow' : 'fast';
      }
      
      if (connection.downlink !== undefined) {
        return connection.downlink < 1.5 ? 'slow' : 'fast';
      }
      
      return 'unknown';
    };

    updateState();
    
    window.addEventListener('resize', updateState);
    window.addEventListener('orientationchange', updateState);

    return () => {
      window.removeEventListener('resize', updateState);
      window.removeEventListener('orientationchange', updateState);
    };
  }, []);

  // Apply mobile-specific optimizations
  useEffect(() => {
    if (state.isMobile) {
      // Enable smooth scrolling
      document.documentElement.style.scrollBehavior = 'smooth';
      
      // Optimize for touch interactions
      document.body.style.touchAction = 'manipulation';
      
      // Reduce motion for better performance on mobile
      if (state.connectionSpeed === 'slow') {
        document.body.classList.add('reduced-motion');
      }
      
      // Set viewport height CSS custom property for mobile browsers
      const setVH = () => {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
      };
      
      setVH();
      window.addEventListener('resize', setVH);
      
      return () => {
        window.removeEventListener('resize', setVH);
      };
    }
  }, [state.isMobile, state.connectionSpeed]);

  return state;
};

export default useMobileOptimizations;
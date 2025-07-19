import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Button, ButtonProps } from '@/components/ui/button';
import { useMobileOptimizations } from '@/hooks/use-mobile-optimizations';

interface MobileOptimizedButtonProps extends ButtonProps {
  children: React.ReactNode;
  mobileSize?: 'sm' | 'md' | 'lg';
  touchOptimized?: boolean;
}

const MobileOptimizedButton = forwardRef<HTMLButtonElement, MobileOptimizedButtonProps>(
  ({ children, className, mobileSize = 'md', touchOptimized = true, ...props }, ref) => {
    const { isMobile, touchEnabled } = useMobileOptimizations();

    const getMobileClasses = () => {
      if (!isMobile && !touchEnabled) return '';
      
      const sizeClasses = {
        sm: 'min-h-[40px] min-w-[40px] text-sm px-3 py-2',
        md: 'min-h-[44px] min-w-[44px] text-base px-4 py-2.5',
        lg: 'min-h-[48px] min-w-[48px] text-lg px-6 py-3'
      };
      
      return cn(
        sizeClasses[mobileSize],
        touchOptimized && [
          'touch-manipulation',
          'tap-highlight-none',
          'active:scale-95',
          'transition-transform duration-100',
          'select-none',
          // Enhanced tap feedback
          'active:bg-opacity-80',
          // Better contrast for outdoor viewing
          'shadow-md',
          // Prevent double-tap zoom
          'user-select-none'
        ]
      );
    };

    return (
      <Button
        ref={ref}
        className={cn(
          getMobileClasses(),
          'focus-mobile',
          'btn-mobile',
          className
        )}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

MobileOptimizedButton.displayName = 'MobileOptimizedButton';

export default MobileOptimizedButton;
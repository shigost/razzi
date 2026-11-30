import React, { useState, useEffect } from 'react';
import { Camera, Sparkles, Circle, Zap } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import razziLogoDark from 'figma:asset/b7028c47a70d73ce32cc95c05b876c0c0e957de2.png';
import razziLogoLight from 'figma:asset/d8dd3308e1ab7887cec22c1e309110894e5d8b48.png';
import razziCircularLogo from 'figma:asset/41a6dfbc1d933ff073bf64222784c71b57614124.png';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const { resolvedTheme } = useTheme();
  const [isExiting, setIsExiting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const loadingSteps = [
    'Connecting to photographers...',
    'Preparing your camera...',
    'Optimizing image quality...',
    'Ready to capture moments!'
  ];

  const currentLogo = resolvedTheme === 'dark' ? razziLogoLight : razziLogoDark;

  useEffect(() => {
    // Progress animation
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 60);

    // Step progression
    const stepTimer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 900);

    // Exit animation
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        onLoadingComplete();
      }, 800);
    }, 4000);

    return () => {
      clearInterval(progressTimer);
      clearInterval(stepTimer);
      clearTimeout(exitTimer);
    };
  }, [onLoadingComplete]);

  return (
    <div className={`absolute inset-0 z-50 flex flex-col items-center justify-center transition-all duration-800 ${
      isExiting ? 'loading-fade-out' : 'loading-fade-in'
    }`} style={{ background: 'linear-gradient(135deg, var(--color-background) 0%, var(--color-muted) 100%)' }}>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Particles */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-olo rounded-full loading-sparkle opacity-30" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-32 right-16 w-3 h-3 bg-olo/60 rounded-full loading-float opacity-40" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-60 left-1/4 w-2 h-2 bg-olo rounded-full loading-breath opacity-50" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 right-20 w-3 h-3 bg-olo/40 rounded-full loading-sparkle opacity-35" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-32 left-8 w-2 h-2 bg-olo rounded-full loading-float opacity-45" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-40 right-1/3 w-1.5 h-1.5 bg-olo/70 rounded-full loading-sparkle opacity-60" style={{ animationDelay: '2.5s' }}></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-olo/5 via-transparent to-transparent opacity-60"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative flex flex-col items-center justify-center">
        
        {/* Logo with Pulse Rings */}
        <div className="relative mb-8">
          {/* Outer Pulse Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-olo/20 loading-pulse-ring" style={{ transform: 'scale(1.8)' }}></div>
          <div className="absolute inset-0 rounded-full border border-olo/30 loading-pulse-ring" style={{ animationDelay: '0.5s', transform: 'scale(1.5)' }}></div>
          <div className="absolute inset-0 rounded-full border border-olo/40 loading-pulse-ring" style={{ animationDelay: '1s', transform: 'scale(1.2)' }}></div>
          
          {/* Main Logo */}
          <div className="relative z-10">
            <img 
              src={currentLogo} 
              alt="Razzi" 
              className="loading-logo h-20 w-auto"
            />
          </div>
          
          {/* Floating Camera Icon */}
          <div className="absolute -top-6 -right-6 z-20">
            <div className="relative">
              <div className="w-12 h-12 bg-olo rounded-full flex items-center justify-center loading-float shadow-lg">
                <Camera className="text-black" size={24} />
              </div>
              <div className="absolute inset-0 bg-olo/30 rounded-full loading-glow"></div>
            </div>
          </div>
          
          {/* Sparkle Effects */}
          <div className="absolute -top-4 -left-4 z-20">
            <Sparkles className="text-olo loading-sparkle" size={24} />
          </div>
          <div className="absolute -bottom-4 -right-4 z-20">
            <Sparkles className="text-olo/60 loading-sparkle" size={20} style={{ animationDelay: '1s' }} />
          </div>
          <div className="absolute top-1/2 -left-10 z-20">
            <Zap className="text-olo loading-sparkle" size={18} style={{ animationDelay: '1.5s' }} />
          </div>
          <div className="absolute top-1/4 -right-10 z-20">
            <div className="w-3 h-3 bg-olo rounded-full loading-breath opacity-70" style={{ animationDelay: '2s' }}></div>
          </div>
        </div>

        {/* Loading Content */}
        <div className="text-center space-y-8 loading-slide-up">
          {/* Loading Message */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">
              {loadingSteps[currentStep]}
            </h2>
            <p className="text-muted-foreground">
              Preparing your photography experience
            </p>
          </div>

          {/* Animated Progress Bar */}
          <div className="w-80 space-y-3">
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-olo to-olo-light rounded-full transition-all duration-300 ease-out"
                style={{ 
                  width: `${progress}%`,
                  boxShadow: '0 0 20px rgba(0, 255, 204, 0.4)'
                }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Initializing...</span>
              <span>{Math.round(progress)}%</span>
            </div>
          </div>

          {/* Loading Dots */}
          <div className="flex items-center justify-center space-x-2">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="w-3 h-3 bg-olo rounded-full loading-dots"
                style={{ animationDelay: `${index * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Brand Elements */}
      <div className="absolute bottom-12 left-0 right-0 text-center">
        <div className="flex items-center justify-center space-x-2 opacity-60">
          <img 
            src={razziCircularLogo} 
            alt="Razzi" 
            className="w-8 h-8 rounded-full loading-pulse-ring"
          />
          <span className="text-sm text-muted-foreground font-medium tracking-wider">
            RAZZI
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-2 uppercase tracking-wider">
          Instant Photography • Anywhere
        </p>
      </div>

      {/* Corner Accents */}
      <div className="absolute top-8 left-8 opacity-30">
        <div className="w-8 h-8 border-l-2 border-t-2 border-olo loading-pulse-ring"></div>
      </div>
      <div className="absolute top-8 right-8 opacity-30">
        <div className="w-8 h-8 border-r-2 border-t-2 border-olo loading-pulse-ring" style={{ animationDelay: '0.5s' }}></div>
      </div>
      <div className="absolute bottom-8 left-8 opacity-30">
        <div className="w-8 h-8 border-l-2 border-b-2 border-olo loading-pulse-ring" style={{ animationDelay: '1s' }}></div>
      </div>
      <div className="absolute bottom-8 right-8 opacity-30">
        <div className="w-8 h-8 border-r-2 border-b-2 border-olo loading-pulse-ring" style={{ animationDelay: '1.5s' }}></div>
      </div>
    </div>
  );
}
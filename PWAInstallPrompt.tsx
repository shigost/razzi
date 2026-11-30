import React, { useState } from 'react';
import { Camera, Zap, Sparkles, Play } from 'lucide-react';
import { Button } from './ui/button';

interface CameraButtonProps {
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'floating' | 'capture';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export function CameraButton({ 
  onClick, 
  variant = 'primary', 
  size = 'lg',
  children, 
  disabled = false, 
  loading = false,
  className = ''
}: CameraButtonProps) {
  const [isClicked, setIsClicked] = useState(false);
  const [showFlash, setShowFlash] = useState(false);

  const handleClick = () => {
    if (disabled || loading) return;

    // Trigger camera shutter animation
    setIsClicked(true);
    setShowFlash(true);

    // Execute the onClick after animation starts
    setTimeout(() => onClick(), 150);

    // Reset animations
    setTimeout(() => {
      setIsClicked(false);
      setShowFlash(false);
    }, 600);
  };

  const getButtonStyles = () => {
    const base = "relative overflow-hidden transition-all duration-300 ease-out transform";
    const hover = "hover:scale-105 active:scale-95";
    
    switch (variant) {
      case 'primary':
        return `${base} ${hover} bg-olo hover:bg-olo/90 text-jet-black font-medium shadow-lg hover:shadow-xl`;
      
      case 'secondary':
        return `${base} ${hover} bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 hover:border-white/50 backdrop-blur-sm`;
      
      case 'floating':
        return `${base} ${hover} bg-olo hover:bg-olo/90 text-jet-black shadow-2xl hover:shadow-olo/25 fixed bottom-6 right-6 z-50 rounded-full`;
      
      case 'capture':
        return `${base} ${hover} bg-gradient-to-r from-olo to-aperture-gold hover:from-olo/90 hover:to-aperture-gold/90 text-jet-black font-bold shadow-2xl hover:shadow-olo/30`;
      
      default:
        return `${base} ${hover} bg-olo hover:bg-olo/90 text-jet-black`;
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return variant === 'floating' ? 'w-12 h-12' : 'px-4 py-2 text-sm rounded-lg';
      case 'md':
        return variant === 'floating' ? 'w-14 h-14' : 'px-6 py-3 text-base rounded-xl';
      case 'lg':
        return variant === 'floating' ? 'w-16 h-16' : 'px-8 py-4 text-lg rounded-xl';
      case 'xl':
        return variant === 'floating' ? 'w-20 h-20' : 'px-10 py-5 text-xl rounded-2xl';
      default:
        return variant === 'floating' ? 'w-16 h-16' : 'px-8 py-4 text-lg rounded-xl';
    }
  };

  const getIconSize = () => {
    switch (size) {
      case 'sm': return 16;
      case 'md': return 20;
      case 'lg': return 24;
      case 'xl': return 28;
      default: return 24;
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        disabled={disabled || loading}
        className={`
          ${getButtonStyles()} 
          ${getSizeStyles()} 
          ${isClicked ? 'camera-shutter-click' : ''} 
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          ${className}
        `}
      >
        {/* Camera flash overlay */}
        {showFlash && (
          <div className="absolute inset-0 bg-white camera-flash pointer-events-none z-10 rounded-inherit" />
        )}

        {/* Shutter aperture effect */}
        <div className={`absolute inset-0 rounded-inherit transition-all duration-300 ${
          isClicked ? 'camera-aperture-close' : ''
        }`} />

        {/* Sparkle effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className={`absolute top-1 left-1 w-2 h-2 ${isClicked ? 'camera-sparkle' : ''}`}>
            <Sparkles size={8} className="text-current opacity-60" />
          </div>
          <div className={`absolute top-1 right-1 w-2 h-2 ${isClicked ? 'camera-sparkle' : ''}`} style={{ animationDelay: '0.1s' }}>
            <Sparkles size={6} className="text-current opacity-40" />
          </div>
          <div className={`absolute bottom-1 left-1 w-2 h-2 ${isClicked ? 'camera-sparkle' : ''}`} style={{ animationDelay: '0.2s' }}>
            <Sparkles size={7} className="text-current opacity-50" />
          </div>
        </div>

        {/* Main content */}
        <div className={`relative z-20 flex items-center justify-center space-x-2 transition-all duration-200 ${
          isClicked ? 'scale-95' : ''
        }`}>
          {loading ? (
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
              <span>Capturing...</span>
            </div>
          ) : (
            <>
              {/* Camera icon with lens effect */}
              <div className={`relative transition-all duration-300 ${isClicked ? 'lens-zoom-effect' : ''}`}>
                <Camera 
                  size={getIconSize()} 
                  className={`transition-all duration-300 ${
                    isClicked ? 'scale-110 rotate-3' : ''
                  }`} 
                />
                
                {/* Lens reflection effect */}
                <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
                  isClicked ? 'lens-reflection' : ''
                }`} />
              </div>

              {children && <span>{children}</span>}

              {/* Lightning effect for instant capture feeling */}
              {variant === 'capture' && (
                <Zap 
                  size={getIconSize() - 4} 
                  className={`transition-all duration-200 ${
                    isClicked ? 'scale-125 text-yellow-300' : 'scale-100'
                  }`} 
                />
              )}
            </>
          )}
        </div>

        {/* Pulsing ring effect */}
        <div className={`absolute inset-0 rounded-inherit border-2 border-current opacity-0 ${
          isClicked ? 'camera-pulse-ring' : ''
        }`} />

        {/* Focus corners */}
        {(variant === 'capture' || variant === 'primary') && (
          <>
            <div className={`absolute top-1 left-1 w-3 h-3 border-l-2 border-t-2 border-current opacity-30 transition-all duration-300 ${
              isClicked ? 'opacity-80 scale-125' : ''
            }`} />
            <div className={`absolute top-1 right-1 w-3 h-3 border-r-2 border-t-2 border-current opacity-30 transition-all duration-300 ${
              isClicked ? 'opacity-80 scale-125' : ''
            }`} />
            <div className={`absolute bottom-1 left-1 w-3 h-3 border-l-2 border-b-2 border-current opacity-30 transition-all duration-300 ${
              isClicked ? 'opacity-80 scale-125' : ''
            }`} />
            <div className={`absolute bottom-1 right-1 w-3 h-3 border-r-2 border-b-2 border-current opacity-30 transition-all duration-300 ${
              isClicked ? 'opacity-80 scale-125' : ''
            }`} />
          </>
        )}

        {/* Floating variant specific elements */}
        {variant === 'floating' && (
          <>
            {/* Floating shadow */}
            <div className="absolute -inset-2 bg-olo/20 rounded-full blur-lg animate-pulse" />
            
            {/* Action indicator */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center animate-bounce">
              <Play size={10} className="text-white ml-0.5" />
            </div>
          </>
        )}
      </button>

      {/* Screen flash effect */}
      {showFlash && variant === 'capture' && (
        <div className="fixed inset-0 bg-white camera-screen-flash pointer-events-none z-50" />
      )}
    </>
  );
}
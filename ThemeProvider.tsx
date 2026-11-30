import React from 'react';
import { Home, Camera, MapPin, ImageIcon, Sparkles } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useDevice } from './DeviceContext';
import razziAppIconLight from 'figma:asset/207a53c1722b5ea841d9c2238650a703561b2bc3.png';
import razziAppIconDark from 'figma:asset/5d4d529e1ebd25261e17b8da091d401b844dcc8c.png';

interface NavigationProps {
  activeScreen: string;
  onScreenChange: (screen: string) => void;
}

export function Navigation({ activeScreen, onScreenChange }: NavigationProps) {
  const { resolvedTheme } = useTheme();
  const { deviceType } = useDevice();

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'booking', icon: Camera, label: 'Book' },
    { id: 'map', icon: MapPin, label: 'Map' },
    { id: 'gallery', icon: ImageIcon, label: 'Gallery' },
  ];

  const currentAppIcon = resolvedTheme === 'dark' ? razziAppIconDark : razziAppIconLight;
  const isDesktop = deviceType === 'desktop';

  return (
    <div className={`fixed ${isDesktop ? 'top-0 border-b' : 'bottom-0 border-t'} left-0 right-0 px-4 py-2 ${isDesktop ? '' : 'safe-area-pb'} theme-transition ${
      resolvedTheme === 'dark'
        ? 'bg-nav-themed border-sand-deep/30'
        : 'bg-nav-themed border-sand-medium/30'
    }`}>
      <div className="flex justify-around items-center max-w-sm mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onScreenChange(item.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 theme-transition ${
                isActive 
                  ? 'text-olo transform scale-105' 
                  : resolvedTheme === 'dark'
                    ? 'text-charcoal-gray hover:text-off-white'
                    : 'text-charcoal-gray hover:text-jet-black'
              }`}
            >
              <div className="relative">
                {item.id === 'booking' && isActive ? (
                  <div className="w-6 h-6 relative">
                    <img 
                      src={currentAppIcon} 
                      alt="Camera" 
                      className="w-6 h-6 theme-transition"
                    />
                  </div>
                ) : (
                  <Icon size={24} />
                )}
                {isActive && item.id !== 'booking' && (
                  <Sparkles 
                    size={12} 
                    className="absolute -top-1 -right-1 text-olo sparkle-animation"
                  />
                )}
              </div>
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
      
      {/* Razzi Brand Mark at Bottom */}
      <div className="flex justify-center mt-1">
        <div className="w-8 h-1 bg-gradient-to-r from-transparent via-olo to-transparent rounded-full opacity-30"></div>
      </div>
    </div>
  );
}
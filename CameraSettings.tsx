import React from 'react';
import { Sun, Moon, Clock, Sparkles } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { Button } from './ui/button';

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    if (theme === 'auto') {
      setTheme('light');
    } else if (theme === 'light') {
      setTheme('dark');
    } else {
      setTheme('auto');
    }
  };

  const getIcon = () => {
    if (theme === 'auto') {
      return <Clock size={16} className="transition-transform duration-300" />;
    } else if (theme === 'light') {
      return <Sun size={16} className="transition-transform duration-300" />;
    } else {
      return <Moon size={16} className="transition-transform duration-300" />;
    }
  };

  const getLabel = () => {
    if (theme === 'auto') return 'Auto';
    if (theme === 'light') return 'Light';
    return 'Dark';
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      className={`relative transition-all duration-300 border-2 ${
        resolvedTheme === 'dark'
          ? 'border-sand-deep/30 text-sand-light hover:border-olo/50 hover:text-off-white bg-charcoal-gray/50'
          : 'border-sand-medium/30 text-charcoal-gray hover:border-olo hover:text-jet-black bg-off-white/50'
      }`}
    >
      <div className="flex items-center space-x-2">
        {getIcon()}
        <span className="text-xs font-medium">{getLabel()}</span>
        {theme === 'auto' && (
          <Sparkles size={12} className="text-olo sparkle-animation" />
        )}
      </div>
      
      {/* Theme indicator dot */}
      <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 transition-all duration-300 ${
        resolvedTheme === 'dark'
          ? 'bg-olo border-jet-black'
          : 'bg-olo border-off-white'
      }`} />
    </Button>
  );
}